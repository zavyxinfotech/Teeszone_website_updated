<?php

declare(strict_types=1);

/**
 * Ensures the dedicated teeszone_product_enquiries database has the required
 * tables and columns without overwriting existing records or tables.
 */
function ensureProductEnquirySchema(PDO $pdo): void
{
    static $done = false;
    if ($done) {
        return;
    }
    $done = true;

    try {
        $check = $pdo->query("SHOW TABLES LIKE 'enquiries'")->fetchColumn();
        if (!$check) {
            $sqlPath = __DIR__ . '/../sql/schema_product_enquiries.sql';
            if (is_file($sqlPath)) {
                $sql = file_get_contents($sqlPath);
                if ($sql !== false) {
                    $statements = array_filter(array_map('trim', explode(';', $sql)));
                    foreach ($statements as $stmt) {
                        if ($stmt !== '' && !str_starts_with($stmt, '--')) {
                            $pdo->exec($stmt);
                        }
                    }
                }
            }
        }

        // Safely add missing columns on existing enquiries tables
        $cols = $pdo->query('SHOW COLUMNS FROM enquiries')->fetchAll(PDO::FETCH_COLUMN);
        if (!in_array('product_name', $cols, true)) {
            $pdo->exec('ALTER TABLE enquiries ADD COLUMN product_name VARCHAR(200) NULL AFTER category');
        }
        if (!in_array('enquiry_type', $cols, true)) {
            $pdo->exec("ALTER TABLE enquiries ADD COLUMN enquiry_type VARCHAR(100) NULL DEFAULT 'product_enquiry' AFTER product_name");
        }

        // Ensure category ENUM supports all product categories
        $catCol = $pdo->query("SHOW COLUMNS FROM enquiries LIKE 'category'")->fetch();
        $catType = strtolower((string) ($catCol['Type'] ?? ''));
        if ($catType !== '' && !str_contains($catType, 'corporate_polo')) {
            $pdo->exec(
                "ALTER TABLE enquiries MODIFY COLUMN category ENUM(
                    'school','corporate','corporate_polo','corporate_uniform',
                    'black_apparel','promotional_event','sportswear',
                    'custom_tshirt','bulk','quick_quote','general'
                ) NOT NULL DEFAULT 'general'"
            );
        }

        // Ensure supporting tables exist if enquiries was pre-existing
        foreach (['enquiry_notes', 'unified_email_logs', 'api_rate_limits'] as $tbl) {
            $exists = $pdo->query("SHOW TABLES LIKE '$tbl'")->fetchColumn();
            if (!$exists) {
                $sqlPath = __DIR__ . '/../sql/schema_product_enquiries.sql';
                if (is_file($sqlPath)) {
                    $sql = file_get_contents($sqlPath);
                    if ($sql !== false) {
                        $statements = array_filter(array_map('trim', explode(';', $sql)));
                        foreach ($statements as $stmt) {
                            if ($stmt !== '' && !str_starts_with($stmt, '--')) {
                                $pdo->exec($stmt);
                            }
                        }
                    }
                }
                break;
            }
        }
    } catch (Throwable $e) {
        error_log('[TeesZone ensureProductEnquirySchema] ' . $e->getMessage());
    }
}
