import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, '..');
const mappingPath = path.join(rootDir, 'asset-mapping.json');

// Load mapping
const mapping = JSON.parse(fs.readFileSync(mappingPath, 'utf-8'));

// Find all .astro and .css files
function findFiles(dir, extensions = ['.astro', '.css']) {
  const files = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== 'node_modules' && entry.name !== 'assets') {
      files.push(...findFiles(fullPath, extensions));
    } else if (entry.isFile() && extensions.some(ext => entry.name.endsWith(ext))) {
      files.push(fullPath);
    }
  }
  
  return files;
}

// Replace URLs in file
function replaceUrls(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  let modified = false;
  
  // Sort URLs by length (longest first) to avoid partial replacements
  const sortedUrls = Object.keys(mapping).sort((a, b) => b.length - a.length);
  
  for (const url of sortedUrls) {
    const localPath = mapping[url];
    
    // Replace in various contexts
    const patterns = [
      // In src="..." or href="..."
      new RegExp(`(["'])${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\1`, 'g'),
      // In url(...)
      new RegExp(`url\\(["']?${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']?\\)`, 'g'),
      // In content="..."
      new RegExp(`(content=["'])${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\1`, 'g'),
      // In srcset (handle multiple URLs)
      new RegExp(url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'),
    ];
    
    patterns.forEach(pattern => {
      if (pattern.test(content)) {
        content = content.replace(pattern, (match) => {
          // Preserve quotes if present
          if (match.startsWith('"') || match.startsWith("'")) {
            return match[0] + localPath + match[0];
          }
          if (match.startsWith('url(')) {
            return `url(${localPath})`;
          }
          if (match.startsWith('content="')) {
            return `content="${localPath}"`;
          }
          return localPath;
        });
        modified = true;
      }
    });
  }
  
  if (modified) {
    fs.writeFileSync(filePath, content, 'utf-8');
    return true;
  }
  
  return false;
}

// Main execution
function main() {
  console.log('🔄 Updating image references...');
  
  const srcDir = path.join(rootDir, 'src');
  const files = findFiles(srcDir);
  
  console.log(`Found ${files.length} files to process`);
  
  let updated = 0;
  
  for (const file of files) {
    if (replaceUrls(file)) {
      updated++;
      console.log(`✅ Updated ${path.relative(rootDir, file)}`);
    }
  }
  
  console.log(`\n📊 Summary: Updated ${updated} files`);
}

main();

