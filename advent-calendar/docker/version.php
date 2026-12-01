<?php
header('Content-Type: application/json');
header('Cache-Control: no-store');
$files = [];
foreach (['public', 'docker'] as $directory) {
    $iterator = new RecursiveIteratorIterator(new RecursiveDirectoryIterator(
        dirname(__DIR__) . '/' . $directory,
        FilesystemIterator::SKIP_DOTS
    ));
    foreach ($iterator as $file) {
        if ($file->isFile() && !$file->isLink()) {
            $files[$file->getPathname()] = hash_file('sha256', $file->getPathname());
        }
    }
}
ksort($files);
echo json_encode(['version' => hash('sha256', serialize($files))]);
