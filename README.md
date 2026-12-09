# Image Compression Tool

A responsive image compressor built with PHP, the GD image library, HTML, CSS and vanilla JavaScript. Users can upload an image, adjust JPEG quality, compare the original and compressed previews, and download the result.

## Features

- Drag-and-drop and file-picker uploads
- JPG, PNG and GIF input
- Adjustable JPEG quality (10–100, default 70)
- Before-and-after image previews and file size comparison
- Size reduction or increase statistics
- Direct JPEG download without permanently storing uploaded files
- Server-side file validation, upload error handling and size/resolution limits
- Responsive and keyboard-accessible interface

## Technology stack

PHP 8.0+, GD (JPEG/PNG/GIF support), HTML5, CSS3, JavaScript, Fetch API and FormData.

## Project structure

```text
index.html    # Interface
style.css     # Responsive styles
script.js     # Upload, previews, quality controls and downloads
compress.php  # PHP/GD compression endpoint
.gitignore    # Excludes old uploads and local files
```

## Local setup

1. Open the project directory in a terminal or VS Code.
2. Check PHP and GD with `php -v` and `php -m | grep -i gd`.
3. Start the server:

```bash
php -d upload_max_filesize=20M -d post_max_size=25M -d memory_limit=256M -S localhost:8000
```

4. Visit http://localhost:8000 and choose an image.
5. Adjust the quality slider, compress, compare and download.

Stop the server with Control+C.

## How it works

The browser submits the image and selected quality as multipart form data. PHP checks the upload status, file size, image format and decoded dimensions. GD decodes the image, flattens transparent areas onto white, and encodes it as JPEG. The server returns the JPEG directly; JavaScript calculates the size change and creates a temporary browser download link. PHP removes its temporary upload at request completion. The application does not write a permanent copy to an uploads directory.

## Limits and considerations

- Application limit: 20 MiB per image and 12 megapixels; hosting limits may be lower.
- Output is always lossy JPEG. PNG transparency and GIF animation are not preserved. EXIF metadata and orientation may not be preserved.
- Quality is an encoder setting, not a guaranteed percentage of size reduction. Some outputs may be larger than their inputs.
- Public hosting requires PHP 8.0+ and compatible GD support. The built-in PHP development server is for local testing only.
- Use non-sensitive images for public demonstrations. A public production deployment needs additional abuse prevention, such as request rate limiting, monitoring and appropriate hosting resource limits.

## Author

Roshan Khatiwada
