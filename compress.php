<?php
// Stateless endpoint: return JPEG bytes, never save an image in a public folder.
function fail(int $status, string $message): void
{
    http_response_code($status);
    header('Content-Type: text/plain; charset=UTF-8');
    header('Cache-Control: no-store');
    echo $message;
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    fail(405, 'Please submit an image using the upload form.');
}

if (!isset($_FILES['image_file'])) {
    fail(400, 'No image received. The upload may exceed the server POST limit.');
}
$file = $_FILES['image_file'];
if (
    !is_array($file) || !isset($file['error'], $file['tmp_name'], $file['size']) ||
    !is_int($file['error']) || !is_string($file['tmp_name']) || !is_int($file['size'])
) {
    fail(400, 'Invalid upload request.');
}

switch ($file['error']) {
    case UPLOAD_ERR_OK:
        break;
    case UPLOAD_ERR_INI_SIZE:
    case UPLOAD_ERR_FORM_SIZE:
        fail(413, 'Image exceeds the server upload limit. Try a smaller image.');
    case UPLOAD_ERR_NO_FILE:
        fail(400, 'Please select an image.');
    case UPLOAD_ERR_PARTIAL:
        fail(400, 'Image was only partially uploaded. Please try again.');
    default:
        fail(500, 'The server could not receive the image.');
}
if ($file['size'] <= 0 || $file['size'] > 20 * 1024 * 1024) {
    fail(413, 'Choose a non-empty image under the 20 MB application limit.');
}
if (!is_uploaded_file($file['tmp_name'])) {
    fail(400, 'Invalid uploaded file.');
}
if (!extension_loaded('gd') || !function_exists('imagejpeg')) {
    fail(500, 'The PHP GD extension with JPEG support is required.');
}
$quality = filter_var($_POST['quality'] ?? '70', FILTER_VALIDATE_INT, [
    'options' => ['min_range' => 10, 'max_range' => 100]
]);
if ($quality === false) {
    fail(400, 'JPEG quality must be between 10 and 100.');
}
$info = @getimagesize($file['tmp_name']);
if ($info === false || $info[0] <= 0 || $info[1] <= 0) {
    fail(415, 'Invalid or unsupported image.');
}
// Limit decoded pixels as well as uploaded bytes to reduce memory pressure.
$width = $info[0];
$height = $info[1];
if ($width > 12000000 / $height) {
    fail(413, 'Image exceeds the 12 megapixel limit. Try resizing it first.');
}
$loader = match ($info[2]) {
    IMAGETYPE_JPEG => 'imagecreatefromjpeg',
    IMAGETYPE_PNG => 'imagecreatefrompng',
    IMAGETYPE_GIF => 'imagecreatefromgif',
    default => null
};
if ($loader === null) {
    fail(415, 'Only JPG, PNG and GIF images are supported.');
}
if (!function_exists($loader)) {
    fail(500, 'The server does not support this image format.');
}
$source = @$loader($file['tmp_name']);
if ($source === false) {
    fail(415, 'Unable to decode this image.');
}
// Flatten transparency onto white and convert all supported formats to JPEG.
$canvas = @imagecreatetruecolor($width, $height);
if ($canvas === false) {
    fail(500, 'Unable to allocate image memory.');
}
imagefill($canvas, 0, 0, imagecolorallocate($canvas, 255, 255, 255));
imagealphablending($canvas, true);
if (!imagecopy($canvas, $source, 0, 0, 0, 0, $width, $height)) {
    fail(500, 'Unable to prepare the image.');
}
unset($source);

// Buffer the encoded image in memory so incomplete output is not sent as a download.
ob_start();
$ok = @imagejpeg($canvas, null, $quality);
$jpeg = ob_get_clean();
unset($canvas);
if (!$ok || !is_string($jpeg) || $jpeg === '') {
    fail(500, 'Unable to encode the image.');
}
header('Content-Type: image/jpeg');
header('Content-Disposition: attachment; filename="compressed.jpg"');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
echo $jpeg;
// PHP automatically removes the temporary upload at the end of the request.
