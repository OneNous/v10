# Favicon Generation Guide

The site requires the following favicon files. Use the SVG source at `public/favicon.svg` to generate PNG versions.

## Required Favicon Files

1. **favicon-16x16.png** - 16x16 pixels
2. **favicon-32x32.png** - 32x32 pixels
3. **apple-touch-icon.png** - 180x180 pixels (no transparency, rounded corners handled by iOS)
4. **favicon-192x192.png** - 192x192 pixels (for Android)
5. **favicon-512x512.png** - 512x512 pixels (for Android)
6. **mstile-144x144.png** - 144x144 pixels (for Windows)
7. **mstile-150x150.png** - 150x150 pixels (for Windows)

## Generation Methods

### Option 1: Online Tools

- Use https://realfavicongenerator.net/ or similar
- Upload `public/favicon.svg`
- Configure settings and download generated files
- Place all files in `public/` directory

### Option 2: ImageMagick

```bash
# Convert SVG to PNG at various sizes
magick convert public/favicon.svg -resize 16x16 public/favicon-16x16.png
magick convert public/favicon.svg -resize 32x32 public/favicon-32x32.png
magick convert public/favicon.svg -resize 180x180 -background white -alpha remove public/apple-touch-icon.png
magick convert public/favicon.svg -resize 192x192 public/favicon-192x192.png
magick convert public/favicon.svg -resize 512x512 public/favicon-512x512.png
magick convert public/favicon.svg -resize 144x144 public/mstile-144x144.png
magick convert public/favicon.svg -resize 150x150 public/mstile-150x150.png
```

### Option 3: Node.js Script (using sharp)

```javascript
const sharp = require("sharp");
const fs = require("fs");

const sizes = [
  { name: "favicon-16x16.png", size: 16 },
  { name: "favicon-32x32.png", size: 32 },
  { name: "apple-touch-icon.png", size: 180 },
  { name: "favicon-192x192.png", size: 192 },
  { name: "favicon-512x512.png", size: 512 },
  { name: "mstile-144x144.png", size: 144 },
  { name: "mstile-150x150.png", size: 150 },
];

sizes.forEach(({ name, size }) => {
  sharp("public/favicon.svg")
    .resize(size, size)
    .png()
    .toFile(`public/${name}`)
    .then(() => console.log(`Generated ${name}`))
    .catch((err) => console.error(`Error generating ${name}:`, err));
});
```

## Notes

- Apple touch icons should not have transparency
- Windows tiles should use solid backgrounds
- All files should be optimized for web (compress PNGs)
