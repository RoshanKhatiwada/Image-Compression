# Image Compression Tool

A modern, responsive web application that allows users to compress images, adjust compression quality, compare original and compressed images, and download optimised files.

Built using PHP, the GD image processing library, HTML5, CSS3 and JavaScript, the application demonstrates both frontend and backend web development through a practical image optimisation solution.

## Live Demo

**[Launch Image Compression Tool](https://roshan-khatiwada.site.je/Image_Compression/)**

The application is hosted on InfinityFree to support server-side PHP image processing.

## Project Overview

Large image files consume storage space, increase bandwidth usage and affect website loading performance. This application provides a simple solution by allowing users to reduce image file sizes while controlling JPEG output quality.

The project was upgraded from a basic PHP image compression script into an interactive web application with a responsive interface, asynchronous image processing, detailed compression statistics and direct download functionality.

## Key Features

- Modern and responsive user interface
- Drag-and-drop image upload
- Traditional file selection
- JPG, JPEG, PNG and GIF input support
- Adjustable compression quality from 10% to 100%
- Original and compressed image previews
- File size comparison
- Compression percentage calculation
- Storage savings calculation
- Visual compression comparison bars
- Instant JPEG download
- Asynchronous image processing
- Server-side file validation
- Upload error handling
- No permanent application-level image storage
- Compress another image functionality
- Desktop and mobile compatibility

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure and upload interface |
| CSS3 | Responsive design and styling |
| JavaScript | User interactions and dynamic content |
| PHP | Backend image processing |
| GD Library | Image decoding, conversion and compression |
| Fetch API | Asynchronous frontend-to-backend communication |
| FormData API | Multipart image uploads |
| Blob API | Compressed image previews and downloads |
| Git | Version control |
| GitHub | Source code management |
| InfinityFree | PHP-enabled web hosting |

## How to Use

1. Open the live application.
2. Select an image or drag and drop it into the upload area.
3. Adjust the compression quality using the slider.
4. Click **Compress Image**.
5. Compare the original and compressed image previews.
6. Review the compression percentage and storage savings.
7. Download the compressed image.

Users can adjust the quality and process the image again to achieve their preferred balance between image quality and file size.

## Sample Compression Result

The original PHP compression functionality was tested locally using a MacBook screenshot.

| Metric | Result |
|---|---:|
| Original file size | 3.8 MB |
| Compressed file size | 406 KB |
| JPEG quality setting | 70% |
| File size reduction | Approximately 89.3% |
| Storage saved | Approximately 3.39 MB |

Actual compression results vary depending on image format, resolution, content and selected quality.

## System Architecture

The application follows a client-server architecture.

    User
      |
      v
    HTML and CSS Interface
      |
      v
    JavaScript and FormData
      |
      v
    Fetch API - HTTP POST Request
      |
      v
    PHP Backend (compress.php)
      |
      v
    File Validation
      |
      v
    GD Image Processing Library
      |
      v
    JPEG Binary Response
      |
      v
    Image Preview and Statistics
      |
      v
    Download Compressed Image

## Technical Implementation

### Frontend

The frontend is developed using HTML5, CSS3 and vanilla JavaScript without requiring an external JavaScript framework.

It handles:

- File selection and drag-and-drop events
- Original image previews
- Compression quality controls
- Client-side file validation
- Asynchronous HTTP requests
- Loading and error messages
- Dynamic compression statistics
- Compressed image downloads

### Backend

The PHP backend receives uploaded images through multipart form requests and processes them using the GD image processing library.

The backend performs:

- HTTP request method validation
- Upload error detection
- File size validation
- Image format verification
- Image resolution validation
- Compression quality validation
- Image decoding and JPEG encoding
- Binary image response generation
- HTTP error response handling

### Compression Process

The GD library decodes the uploaded image and prepares it for JPEG conversion. Transparent image backgrounds are flattened onto white before encoding.

The compressed image is returned directly to the browser without creating a permanent file in an uploads directory.

### Compression Calculation

The percentage reduction is calculated using the following formula:

    Size Reduction (%) =
    ((Original Size - Compressed Size) / Original Size) × 100

Storage savings are calculated by subtracting the compressed file size from the original file size.

If the processed image becomes larger than the original, the application displays a size increase instead of incorrectly reporting successful size reduction.

## Project Structure

    Image-Compression/
    ├── index.html
    ├── style.css
    ├── script.js
    ├── compress.php
    ├── .gitignore
    └── README.md

| File | Description |
|---|---|
| index.html | Application interface and upload controls |
| style.css | Responsive styling and layout |
| script.js | Image previews, API requests and statistics |
| compress.php | Server-side validation and compression |
| .gitignore | Excludes unnecessary local and temporary files |
| README.md | Project documentation |

## Installation and Local Setup

### Prerequisites

- PHP 8.0 or later
- PHP GD extension with JPEG, PNG and GIF support
- Modern web browser
- Visual Studio Code or another code editor
- Git (optional)

### Step 1: Download the Project

Clone this repository using its GitHub HTTPS URL or download the source code as a ZIP file.

Open the project directory in Visual Studio Code.

### Step 2: Verify PHP Installation

Run the following command:

    php -v

Verify that the GD extension is available:

    php -m | grep -i gd

### Step 3: Start the Development Server

    php -d upload_max_filesize=20M -d post_max_size=25M -d memory_limit=256M -S localhost:8000

### Step 4: Open the Application

Visit:

http://localhost:8000

Select an image and begin compressing.

To stop the development server, press Control + C in the terminal.

## Security and Privacy

The application implements several measures to improve upload safety and resource management:

- Server-side image format verification
- Client-side and server-side file size restrictions
- Maximum application upload size of 20 MiB
- Maximum image resolution of 12 megapixels
- Compression quality validation
- Verification of uploaded temporary files
- Structured HTTP error responses
- Cache prevention for processed image responses
- No permanent application-level storage of uploaded images

Uploaded images are processed temporarily, and compressed image data is returned directly to the browser.

A production deployment would require additional protection, including rate limiting, monitoring and server resource management.

## Deployment

The application is deployed using InfinityFree to support PHP and GD-based server-side image compression.

**Live application:**

https://roshan-khatiwada.site.je/Image_Compression/

GitHub is used for source code management and project documentation.

GitHub Pages can display the static frontend, but full compression functionality requires PHP-enabled hosting.

## Technical Skills Demonstrated

- Full-stack web development
- PHP backend programming
- Image processing and optimisation
- JavaScript programming
- DOM manipulation and event handling
- Asynchronous HTTP communication
- Client-server architecture
- HTTP request and response handling
- Binary data processing
- File upload handling
- Server-side input validation
- Responsive web design
- Error handling and debugging
- Git version control
- Web application deployment
- Security-conscious software development

## Challenges and Solutions

| Challenge | Solution |
|---|---|
| PHP upload size restrictions | Configured appropriate local upload and POST limits |
| Unsupported or invalid images | Implemented server-side image validation |
| Excessive image memory usage | Introduced image size and resolution limits |
| Limited compression feedback | Added image previews and compression statistics |
| Permanent uploaded file storage | Implemented direct binary image responses |
| Page reload during compression | Used asynchronous Fetch API requests |
| Static hosting limitations | Used PHP-enabled hosting through InfinityFree |

## Limitations

- Compressed images are exported in JPEG format.
- PNG transparency is replaced with a white background.
- Animated GIFs are converted into static images.
- Image metadata and EXIF orientation may not be preserved.
- Compression does not guarantee a smaller file in every case.
- Hosting upload and memory limits may be lower than application limits.
- The application currently processes one image at a time.

## Future Enhancements

- Batch image compression
- WebP and AVIF output support
- Multiple output format options
- Custom image resizing
- Client-side compression using the HTML5 Canvas API
- Image orientation correction
- Dark mode support
- Automated unit and integration testing
- Production-level rate limiting and monitoring

## Author

**Roshan Khatiwada**
GitHub: https://github.com/RoshanKhatiwada

## Project Purpose

This project was developed as part of my software development portfolio to demonstrate practical frontend and backend development, image processing, secure file handling, application optimisation and web deployment.

The project also demonstrates the modernisation of an existing application through improved functionality, user experience, maintainability and security.
