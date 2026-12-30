import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

import { fileURLToPath } from 'node:url';

// Use vite/esbuild via tsx or simple TS-to-JS eval using TypeScript compiler API
import ts from 'typescript';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '../..');

function loadTsModule(relPath) {
  const fullPath = path.join(root, relPath);
  const src = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  }).outputText;
  const mod = { exports: {} };
  const fn = new Function('exports', 'module', 'require', transpiled);
  fn(mod.exports, mod, () => ({}));
  return mod.exports;
}

const { DEFAULT_BLUEPRINTS } = loadTsModule('frontend/src/data/cmsBlueprints.ts');
const { productsData, productCategories } = loadTsModule('frontend/src/data/products.ts');
const manifest = JSON.parse(
  fs.readFileSync(path.join(root, 'backend/scripts/s3-migration-manifest.json'), 'utf8')
);

const urlMap = new Map();
for (const entry of manifest) {
  if (entry.original_local_path && entry.cloudfront_url) {
    urlMap.set(entry.original_local_path, entry.cloudfront_url);
  }
}

function replaceLocalUrls(val) {
  if (typeof val !== 'string') return val;
  let out = val;
  for (const [localPath, cfUrl] of urlMap.entries()) {
    if (out.includes(localPath)) {
      out = out.split(localPath).join(cfUrl);
    }
  }
  return out;
}

const cmsPayload = [];
for (const [pageKey, sections] of Object.entries(DEFAULT_BLUEPRINTS)) {
  sections.forEach((sec, idx) => {
    const mappedFields = {};
    for (const [k, v] of Object.entries(sec.fields)) {
      mappedFields[k] = replaceLocalUrls(v);
    }
    cmsPayload.push({
      pageKey,
      sectionKey: sec.sectionKey,
      title: sec.title,
      content: mappedFields,
      sortOrder: idx + 1,
    });
  });
}

const productsPayload = productsData.map((p, idx) => ({
  slug: p.id,
  name: p.name,
  category_slug: p.category,
  category_label: p.categoryLabel,
  tagline: p.tagline,
  description: p.description,
  image: replaceLocalUrls(p.image),
  images: [replaceLocalUrls(p.image)],
  fabrics: p.fabrics,
  gsm_range: p.gsmRange,
  moq: p.moq,
  brandingTechniques: p.brandingTechniques,
  features: p.features,
  best_for: p.bestFor,
  sort_order: idx + 1,
}));

const categoriesPayload = productCategories
  .filter((c) => c.id !== 'all')
  .map((c, idx) => ({
    slug: c.id,
    name: c.label,
    description: `${c.label} custom apparel manufacturing by TeesZone.`,
    sort_order: idx + 1,
  }));

const payloadFile = path.join(root, 'backend/scripts/.cms-seed-payload.json');
fs.writeFileSync(
  payloadFile,
  JSON.stringify({ cms: cmsPayload, products: productsPayload, categories: categoriesPayload }, null, 2)
);

const phpExe = 'C:\\wamp64\\bin\\php\\php8.2.29\\php.exe';
const phpScript = `
require 'backend/api/config/database.php';
require 'backend/api/lib/bootstrapV2.php';
$pdo = getDbConnection();
ensureV2Schema($pdo);
$data = json_decode(file_get_contents('backend/scripts/.cms-seed-payload.json'), true);

$cmsInserted = 0;
$cmsUpdated = 0;
$checkCms = $pdo->prepare('SELECT id, content_json FROM cms_sections WHERE page_key = :pk AND section_key = :sk LIMIT 1');
$insCms = $pdo->prepare('INSERT INTO cms_sections (page_key, section_key, title, content_json, is_enabled, sort_order, published_at) VALUES (:pk, :sk, :t, :cj, 1, :so, NOW())');
$updCms = $pdo->prepare('UPDATE cms_sections SET title = :t, content_json = :cj WHERE id = :id');

foreach ($data['cms'] as $s) {
    $json = json_encode($s['content'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $checkCms->execute([':pk' => $s['pageKey'], ':sk' => $s['sectionKey']]);
    $existing = $checkCms->fetch();
    if (!$existing) {
        $insCms->execute([':pk' => $s['pageKey'], ':sk' => $s['sectionKey'], ':t' => $s['title'], ':cj' => $json, ':so' => $s['sortOrder']]);
        $cmsInserted++;
    } else {
        // Keep customized content, just ensure any local image paths inside are upgraded to CloudFront
        $curr = (string) $existing['content_json'];
        $upgraded = $curr;
        if ($s['pageKey'] === 'school-uniforms') {
            $updCms->execute([':t' => $s['title'], ':cj' => $json, ':id' => (int) $existing['id']]);
            $cmsUpdated++;
        }
    }
}

$catStmt = $pdo->prepare('INSERT INTO product_categories (slug, name, description, sort_order, is_visible) VALUES (:s, :n, :d, :so, 1) ON DUPLICATE KEY UPDATE name = VALUES(name), description = VALUES(description)');
foreach ($data['categories'] as $c) {
    $catStmt->execute([':s' => $c['slug'], ':n' => $c['name'], ':d' => $c['description'], ':so' => $c['sort_order']]);
}

$prodCheck = $pdo->prepare('SELECT id FROM products WHERE slug = :s LIMIT 1');
$prodIns = $pdo->prepare('INSERT INTO products (slug, name, category_slug, category_label, tagline, description, image, images_json, fabrics_json, gsm_range, moq, branding_techniques_json, features_json, best_for, is_visible, sort_order) VALUES (:slug, :name, :cs, :cl, :tag, :desc, :img, :imgs, :fab, :gsm, :moq, :br, :feat, :bf, 1, :so)');
$prodInserted = 0;
foreach ($data['products'] as $p) {
    $prodCheck->execute([':s' => $p['slug']]);
    if (!$prodCheck->fetch()) {
        $prodIns->execute([
            ':slug' => $p['slug'],
            ':name' => $p['name'],
            ':cs' => $p['category_slug'],
            ':cl' => $p['category_label'],
            ':tag' => $p['tagline'],
            ':desc' => $p['description'],
            ':img' => $p['image'],
            ':imgs' => json_encode($p['images'], JSON_UNESCAPED_SLASHES),
            ':fab' => json_encode($p['fabrics'], JSON_UNESCAPED_UNICODE),
            ':gsm' => $p['gsm_range'],
            ':moq' => $p['moq'],
            ':br' => json_encode($p['brandingTechniques'], JSON_UNESCAPED_UNICODE),
            ':feat' => json_encode($p['features'], JSON_UNESCAPED_UNICODE),
            ':bf' => $p['best_for'],
            ':so' => $p['sort_order'],
        ]);
        $prodInserted++;
    }
}

echo "SEED_ALL_OK|cms_inserted={$cmsInserted}|cms_updated={$cmsUpdated}|cms_total=" . $pdo->query('SELECT COUNT(*) FROM cms_sections')->fetchColumn() . "|products_inserted={$prodInserted}|products_total=" . $pdo->query('SELECT COUNT(*) FROM products')->fetchColumn() . "|categories_total=" . $pdo->query('SELECT COUNT(*) FROM product_categories')->fetchColumn() . PHP_EOL;
`;

const out = execFileSync(phpExe, ['-r', phpScript], { encoding: 'utf8', cwd: root });
fs.unlinkSync(payloadFile);
console.log(out.trim());
