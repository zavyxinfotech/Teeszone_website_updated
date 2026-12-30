<?php

declare(strict_types=1);

const MAX_RASTER_DIMENSION = 6000;
const MAX_RASTER_PIXELS = 25000000; // 25 MP (~100 MB uncompressed RGBA in GD)

/**
 * Converts JPEG/JPG/PNG uploads to high-quality WebP while preserving:
 * - Original dimensions (within safe cPanel GD memory limits)
 * - PNG alpha transparency
 * - Animated GIFs (kept as GIF)
 * - WebP, SVG, and ICO files (kept unchanged)
 *
 * @throws InvalidArgumentException for malformed/corrupted or oversized raster images.
 */
function processUploadedImageForStorage(string $filePath, string $mime, int $quality = 86): array
{
    $raw = file_get_contents($filePath);
    if ($raw === false) {
        throw new InvalidArgumentException('Unable to read uploaded image file.');
    }

    $extMap = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
        'image/gif' => 'gif',
        'image/svg+xml' => 'svg',
        'image/x-icon' => 'ico',
    ];

    $origExt = $extMap[$mime] ?? 'bin';
    $dims = ($mime !== 'image/svg+xml') ? @getimagesize($filePath) : false;
    $width = is_array($dims) ? (int) $dims[0] : null;
    $height = is_array($dims) ? (int) $dims[1] : null;

    // Keep WebP, animated GIF, SVG, and ICO unchanged
    if (!in_array($mime, ['image/jpeg', 'image/png'], true)) {
        return [
            'data' => $raw,
            'ext' => $origExt,
            'mime' => $mime,
            'width' => $width,
            'height' => $height,
            'size' => strlen($raw),
            'converted' => false,
        ];
    }

    if (!is_array($dims) || $width === null || $height === null || $width <= 0 || $height <= 0) {
        throw new InvalidArgumentException('Invalid or corrupted JPEG/PNG image dimensions.');
    }

    if (
        $width > MAX_RASTER_DIMENSION ||
        $height > MAX_RASTER_DIMENSION ||
        ($width * $height) > MAX_RASTER_PIXELS
    ) {
        throw new InvalidArgumentException(
            'Image dimensions exceed the maximum allowed limit (6000x6000 px / 25 megapixels).'
        );
    }

    // Fallback gracefully only if GD or WebP support is unavailable on the server
    if (!extension_loaded('gd') || !function_exists('imagewebp')) {
        return [
            'data' => $raw,
            'ext' => $origExt,
            'mime' => $mime,
            'width' => $width,
            'height' => $height,
            'size' => strlen($raw),
            'converted' => false,
        ];
    }

    $image = $mime === 'image/png'
        ? @imagecreatefrompng($filePath)
        : @imagecreatefromjpeg($filePath);

    if (!$image) {
        throw new InvalidArgumentException('Malformed or corrupted JPEG/PNG image could not be decoded.');
    }

    // Preserve palette & alpha transparency for PNGs
    if ($mime === 'image/png') {
        if (function_exists('imagepalettetotruecolor') && !imageistruecolor($image)) {
            imagepalettetotruecolor($image);
        }
        imagealphablending($image, false);
        imagesavealpha($image, true);
    }

    ob_start();
    $ok = @imagewebp($image, null, $quality);
    $webpData = ob_get_clean();
    imagedestroy($image);

    if (!$ok || !is_string($webpData) || $webpData === '') {
        throw new InvalidArgumentException('Failed to encode uploaded image to WebP.');
    }

    return [
        'data' => $webpData,
        'ext' => 'webp',
        'mime' => 'image/webp',
        'width' => $width,
        'height' => $height,
        'size' => strlen($webpData),
        'converted' => true,
    ];
}
