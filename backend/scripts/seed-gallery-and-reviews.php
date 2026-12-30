<?php
/**
 * CLI-only idempotent seeder for `gallery_categories`, `gallery_items`, and `client_reviews`
 * using the exact existing records from the TeesZone frontend.
 */

declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    fwrite(STDERR, "CLI only.\n");
    exit(1);
}

$root = dirname(__DIR__, 2);
require_once $root . '/backend/api/config/database.php';
require_once $root . '/backend/api/lib/bootstrapV2.php';

$pdo = getDbConnection();
ensureV2Schema($pdo);

$categories = [
    ['slug' => 'manufacturing', 'name' => 'Manufacturing & Facility', 'sort_order' => 1],
    ['slug' => 'customisation', 'name' => 'Customisation Capabilities', 'sort_order' => 2],
    ['slug' => 'client-showcase', 'name' => 'Client Apparel Showcase', 'sort_order' => 3],
];

$catInsert = $pdo->prepare(
    'INSERT INTO gallery_categories (slug, name, sort_order, is_visible)
     VALUES (:s, :n, :so, 1)
     ON DUPLICATE KEY UPDATE name = VALUES(name)'
);
foreach ($categories as $c) {
    $catInsert->execute([':s' => $c['slug'], ':n' => $c['name'], ':so' => $c['sort_order']]);
}

$galleryItems = [
    ['category_slug' => 'manufacturing', 'title' => 'Tiruppur Production Facility', 'description' => 'TeesZone custom apparel production facility and quality control floor.', 'image_url' => '/assets/images/gallery/gallery-hero-facility.webp', 'sort_order' => 1],
    ['category_slug' => 'customisation', 'title' => 'Custom Garment Colours', 'description' => "Select garment colours to complement your organisation's brand identity.", 'image_url' => '/assets/images/gallery/manufacturing-stitching.webp', 'sort_order' => 2],
    ['category_slug' => 'customisation', 'title' => 'Logo Printing', 'description' => 'Custom logo printing to showcase your brand across apparel.', 'image_url' => '/assets/images/gallery/manufacturing-screen-printing.webp', 'sort_order' => 3],
    ['category_slug' => 'customisation', 'title' => 'Embroidery', 'description' => 'Detailed embroidered branding for a refined and professional finish.', 'image_url' => '/assets/images/gallery/manufacturing-stitching.webp', 'sort_order' => 4],
    ['category_slug' => 'customisation', 'title' => 'Front & Back Branding', 'description' => 'Customised branding placements on the front and back of garments.', 'image_url' => '/assets/images/gallery/manufacturing-dtp-printing.webp', 'sort_order' => 5],
    ['category_slug' => 'customisation', 'title' => 'Customised Garment Designs', 'description' => 'Apparel designs tailored to your requirements and preferences.', 'image_url' => '/assets/images/gallery/manufacturing-dtp-printing.webp', 'sort_order' => 6],
    ['category_slug' => 'customisation', 'title' => 'Fabric & GSM Selection', 'description' => 'Choose suitable fabric options and GSM specifications based on product requirements.', 'image_url' => '/assets/images/products/aerosoft-wave-fabric.webp', 'sort_order' => 7],
    ['category_slug' => 'customisation', 'title' => 'Size & Colour Combinations', 'description' => 'Coordinate garment sizes and colours to accommodate different team requirements.', 'image_url' => '/assets/images/gallery/manufacturing-screen-printing.webp', 'sort_order' => 8],
    ['category_slug' => 'client-showcase', 'title' => 'RK Academy', 'description' => 'School Uniforms', 'image_url' => '/assets/images/client-reviews/review-4.webp', 'sort_order' => 9],
    ['category_slug' => 'client-showcase', 'title' => 'Vivekanandha Arts and Science College for Women', 'description' => 'College Uniforms', 'image_url' => '/assets/images/client-reviews/review-5.webp', 'sort_order' => 10],
    ['category_slug' => 'client-showcase', 'title' => 'Serwell Systems', 'description' => 'Corporate Uniforms', 'image_url' => '/assets/images/client-reviews/review-6.webp', 'sort_order' => 11],
    ['category_slug' => 'client-showcase', 'title' => 'Beyomo Salon Comes Home', 'description' => 'Salon Shop Uniforms', 'image_url' => '/assets/images/client-reviews/review-11.webp', 'sort_order' => 12],
    ['category_slug' => 'client-showcase', 'title' => 'Summit Annual Conclave', 'description' => 'Events Apparel', 'image_url' => '/assets/images/client-reviews/review-15.webp', 'sort_order' => 13],
    ['category_slug' => 'client-showcase', 'title' => 'Global Logistics Corporation', 'description' => 'Corporate Uniforms', 'image_url' => '/assets/images/client-reviews/review-18.webp', 'sort_order' => 14],
    ['category_slug' => 'client-showcase', 'title' => 'Hindu Global Athletic Academy', 'description' => 'Sports Uniforms', 'image_url' => '/assets/images/client-reviews/review-20.webp', 'sort_order' => 15],
    ['category_slug' => 'client-showcase', 'title' => 'Youth Fest Cultural Forum', 'description' => 'Events Apparel', 'image_url' => '/assets/images/client-reviews/review-25.webp', 'sort_order' => 16],
    ['category_slug' => 'client-showcase', 'title' => 'Tech Expo Annual Meet', 'description' => 'Events Apparel', 'image_url' => '/assets/images/client-reviews/review-27.webp', 'sort_order' => 17],
];

$existingGalleryCount = (int) $pdo->query('SELECT COUNT(*) FROM gallery_items')->fetchColumn();
$insertedGallery = 0;
if ($existingGalleryCount === 0) {
    $gStmt = $pdo->prepare(
        'INSERT INTO gallery_items (category_slug, title, description, image_url, is_enabled, sort_order)
         VALUES (:cs, :t, :d, :iu, 1, :so)'
    );
    foreach ($galleryItems as $g) {
        $gStmt->execute([
            ':cs' => $g['category_slug'],
            ':t' => $g['title'],
            ':d' => $g['description'],
            ':iu' => $g['image_url'],
            ':so' => $g['sort_order'],
        ]);
        $insertedGallery++;
    }
}

$reviews = [
    [
        'client_name' => 'maheswaran somasundaram',
        'organization' => 'Verified Client • Google Review',
        'rating' => 5,
        'review_text' => 'Great Quality fit and affordable Price. Very good team. Supported all the way through from start to finish. Thank you',
        'avatar_url' => '/assets/images/reviews/client-maheswaran.png',
        'sort_order' => 1,
    ],
    [
        'client_name' => 'R Ravikumar',
        'organization' => 'Verified Team Order • Google Review',
        'rating' => 5,
        'review_text' => 'Excellent Quality & Outstanding Service! We recently purchased T-shirts for our team from Tstone, and we are extremely happy with their service. The material quality was excellent, the pricing was very competitive, and most importantly, their commitment to timely delivery was outstanding! They delivered our entire order within just two days, providing exceptional support and ensuring complete customer satisfaction.',
        'avatar_url' => '/assets/images/reviews/client-ravikumar.png',
        'sort_order' => 2,
    ],
    [
        'client_name' => 'Prabhu Balaraman',
        'organization' => 'Verified Event Client • Google Review',
        'rating' => 5,
        'review_text' => 'I am writing to express our sincere appreciation for the outstanding apparel you supplied for our recent event. The feedback from participants has been overwhelmingly positive. Many specifically praised the quality of the fabric, noting that it was comfortable, durable, and well-suited for the activities during the event.',
        'avatar_url' => '/assets/images/reviews/client-prabhu.png',
        'sort_order' => 3,
    ],
    [
        'client_name' => 'Parthasarathi Majumdar',
        'organization' => 'Verified Client • Google Review',
        'rating' => 5,
        'review_text' => 'Just want to tell everyone, product quality, delivery timeline simply awesome.. Mr Shakti and viji maam along with Archana maam are so helpful in every step that I got my package on time... Shakti sir is truly genuine person who try to help us as much as he can and we will love to collaborate with them.',
        'avatar_url' => '/assets/images/reviews/client-parthasarathi.png',
        'sort_order' => 4,
    ],
    [
        'client_name' => 'Gurunathan J',
        'organization' => 'Verified Sports Team • Google Review',
        'rating' => 5,
        'review_text' => 'We had ordered around 35 Tshirts for out cricket team and iam very happy with the product that I got from Teeszone. We wanted a good customised T shirt that did the basics (fabric, color and stretch) and Teeszone recommended the one that ticked all the boxes. Team Players Happy and Sponsors happy.',
        'avatar_url' => '/assets/images/reviews/client-gurunathan.png',
        'sort_order' => 5,
    ],
    [
        'client_name' => 'Pravin Jaganathan',
        'organization' => 'Verified Buyer • Google Review',
        'rating' => 5,
        'review_text' => "Print came out really good, stitching is clean, and the material feels super light & breathable. Really happy with it! Can't wait to wear it for our next match Great work, thanks a lot!",
        'avatar_url' => '/assets/images/reviews/client-pravin.png',
        'sort_order' => 6,
    ],
];

$existingReviewCount = (int) $pdo->query('SELECT COUNT(*) FROM client_reviews')->fetchColumn();
$insertedReviews = 0;
if ($existingReviewCount === 0) {
    $rStmt = $pdo->prepare(
        'INSERT INTO client_reviews (client_name, organization, rating, review_text, avatar_url, is_enabled, sort_order)
         VALUES (:cn, :org, :rt, :txt, :av, 1, :so)'
    );
    foreach ($reviews as $r) {
        $rStmt->execute([
            ':cn' => $r['client_name'],
            ':org' => $r['organization'],
            ':rt' => $r['rating'],
            ':txt' => $r['review_text'],
            ':av' => $r['avatar_url'],
            ':so' => $r['sort_order'],
        ]);
        $insertedReviews++;
    }
}

echo "SEED_COMPLETE|gallery_inserted={$insertedGallery}|gallery_total=" . $pdo->query('SELECT COUNT(*) FROM gallery_items')->fetchColumn()
    . "|reviews_inserted={$insertedReviews}|reviews_total=" . $pdo->query('SELECT COUNT(*) FROM client_reviews')->fetchColumn() . "\n";
