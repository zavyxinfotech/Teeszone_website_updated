<?php
/**
 * Copy this file to config.local.php on your cPanel server and fill in real credentials.
 * NEVER commit config.local.php or real secrets to GitHub.
 */

return [
    'db' => [
        'host' => 'localhost',
        'port' => '3306',
        'name' => 'your_cpanel_db_name',
        'user' => 'your_cpanel_db_user',
        'pass' => 'your_cpanel_db_password',
        'charset' => 'utf8mb4',
    ],
    'smtp' => [
        'host' => 'mail.teeszone.in',
        'port' => 465, // 465 for SSL, 587 for STARTTLS
        'encryption' => 'ssl', // 'ssl', 'tls', or 'none'
        'username' => 'noreply@teeszone.in',
        'password' => 'your_smtp_password',
        'from_email' => 'noreply@teeszone.in',
        'from_name' => 'TeesZone School Uniforms',
        'notify_to' => 'teeszoneoffice@gmail.com',
    ],
    'security' => [
        'allowed_origins' => [
            'https://teeszone.in',
            'https://www.teeszone.in',
        ],
        // Required once for HTTP initial admin creation via /admin/register; change or remove after setup.
        'admin_setup_secret' => 'CHANGE_ME_BEFORE_INITIAL_SETUP',
        'session_idle_timeout' => 1800, // 30 minutes
        'session_max_lifetime' => 28800, // 8 hours
    ],
    'aws' => [
        'use_s3' => false, // Set to true on cPanel after entering real IAM key/secret
        'region' => 'ap-southeast-2',
        'bucket' => 'teeszone-website-images-2026',
        'cloudfront_domain' => 'https://d1lymt5blgmc4h.cloudfront.net',
        'key' => 'YOUR_IAM_ACCESS_KEY_ID',
        'secret' => 'YOUR_IAM_SECRET_ACCESS_KEY',
    ],
];
