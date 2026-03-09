import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';
import http from 'http';
import { URL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const assetsDir = path.join(srcDir, 'assets', 'images');

// Ensure directories exist
const dirs = {
  icons: path.join(assetsDir, 'icons'),
  logos: path.join(assetsDir, 'logos'),
  graphics: path.join(assetsDir, 'graphics'),
};

Object.values(dirs).forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Extract all external URLs from .astro files
function extractUrls(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const urls = new Set();
  
  // Match various URL patterns
  const patterns = [
    /https?:\/\/[^\s"'<>)]+/g,
    /src=["'](https?:\/\/[^"']+)["']/g,
    /href=["'](https?:\/\/[^"']+)["']/g,
    /url\(["']?(https?:\/\/[^"')]+)["']?\)/g,
  ];
  
  patterns.forEach(pattern => {
    const matches = content.matchAll(pattern);
    for (const match of matches) {
      const url = match[1] || match[0];
      // Filter out non-asset URLs
      if (url && (
        url.includes('wubflow-shield') ||
        url.includes('cdn.prod.website-files.com') ||
        url.includes('.svg') ||
        url.includes('.webp') ||
        url.includes('.avif') ||
        url.includes('.png') ||
        url.includes('.jpg') ||
        url.includes('.jpeg')
      )) {
        // Exclude meeting links and social media
        if (!url.includes('meetings-eu1.hubspot.com') &&
            !url.includes('x.com') &&
            !url.includes('linkedin.com') &&
            !url.includes('facebook.com')) {
          urls.add(url);
        }
      }
    }
  });
  
  return Array.from(urls);
}

// Find all .astro files
function findAstroFiles(dir) {
  const files = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== 'node_modules') {
      files.push(...findAstroFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.astro')) {
      files.push(fullPath);
    }
  }
  
  return files;
}

// Download a file with timeout
function downloadFile(url, destPath, timeout = 30000) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(url);
    const protocol = parsedUrl.protocol === 'https:' ? https : http;
    
    const file = fs.createWriteStream(destPath);
    let timeoutId = setTimeout(() => {
      file.close();
      if (fs.existsSync(destPath)) {
        fs.unlinkSync(destPath);
      }
      reject(new Error(`Timeout downloading ${url}`));
    }, timeout);
    
    protocol.get(url, (response) => {
      clearTimeout(timeoutId);
      
      if (response.statusCode === 301 || response.statusCode === 302) {
        file.close();
        if (fs.existsSync(destPath)) {
          fs.unlinkSync(destPath);
        }
        // Handle redirects
        return downloadFile(response.headers.location, destPath, timeout)
          .then(resolve)
          .catch(reject);
      }
      
      if (response.statusCode !== 200) {
        file.close();
        if (fs.existsSync(destPath)) {
          fs.unlinkSync(destPath);
        }
        reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
        return;
      }
      
      response.pipe(file);
      
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      clearTimeout(timeoutId);
      file.close();
      if (fs.existsSync(destPath)) {
        fs.unlinkSync(destPath);
      }
      reject(err);
    });
  });
}

// Determine file category based on filename or path
function categorizeFile(_url, filename) {
  const lower = filename.toLowerCase();
  if (lower.includes('logo') || lower.includes('brand')) {
    return 'logos';
  } else if (lower.includes('icon') || lower.endsWith('.svg')) {
    return 'icons';
  } else {
    return 'graphics';
  }
}

// Extract filename from URL
function getFilename(url) {
  try {
    const parsedUrl = new URL(url);
    const pathname = parsedUrl.pathname;
    const filename = path.basename(pathname);
    // Decode URL encoding
    return decodeURIComponent(filename);
  } catch (e) {
    // Fallback: extract from URL string
    const match = url.match(/\/([^\/\?]+)(\?|$)/);
    if (match) {
      return decodeURIComponent(match[1]);
    }
    return `image_${Date.now()}.${url.includes('.svg') ? 'svg' : 'webp'}`;
  }
}

// Main execution
async function main() {
  console.log('🔍 Scanning for external asset URLs...');
  
  const astroFiles = findAstroFiles(srcDir);
  console.log(`Found ${astroFiles.length} .astro files`);
  
  const allUrls = new Set();
  astroFiles.forEach(file => {
    const urls = extractUrls(file);
    urls.forEach(url => allUrls.add(url));
  });
  
  console.log(`Found ${allUrls.size} unique external asset URLs`);
  
  // Create mapping file
  const mapping = {};
  const failed = [];
  
  let downloaded = 0;
  let skipped = 0;
  
  // Process URLs in batches to avoid overwhelming the system
  const urlsArray = Array.from(allUrls);
  const batchSize = 5;
  
  for (let i = 0; i < urlsArray.length; i += batchSize) {
    const batch = urlsArray.slice(i, i + batchSize);
    console.log(`\n📦 Processing batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(urlsArray.length / batchSize)}...`);
    
    await Promise.allSettled(batch.map(async (url) => {
      try {
        const filename = getFilename(url);
        const category = categorizeFile(url, filename);
        const destDir = dirs[category];
        const destPath = path.join(destDir, filename);
        
        // Skip if already exists
        if (fs.existsSync(destPath)) {
          console.log(`⏭️  Skipping ${filename} (already exists)`);
          skipped++;
          mapping[url] = `/assets/images/${category}/${filename}`;
          return;
        }
        
        console.log(`⬇️  Downloading ${filename}...`);
        await downloadFile(url, destPath);
        downloaded++;
        mapping[url] = `/assets/images/${category}/${filename}`;
        console.log(`✅ Downloaded ${filename}`);
      } catch (error) {
        console.error(`❌ Failed to download ${url}:`, error.message);
        failed.push({ url, error: error.message });
      }
    }));
    
    // Small delay between batches
    if (i + batchSize < urlsArray.length) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }
  
  // Save mapping file
  const mappingPath = path.join(rootDir, 'asset-mapping.json');
  fs.writeFileSync(mappingPath, JSON.stringify(mapping, null, 2));
  console.log(`\n📝 Mapping saved to ${mappingPath}`);
  
  console.log(`\n📊 Summary:`);
  console.log(`   Downloaded: ${downloaded}`);
  console.log(`   Skipped: ${skipped}`);
  console.log(`   Failed: ${failed.length}`);
  
  if (failed.length > 0) {
    console.log(`\n❌ Failed downloads:`);
    failed.forEach(({ url, error }) => {
      console.log(`   ${url}: ${error}`);
    });
  }
}

main().catch(console.error);

