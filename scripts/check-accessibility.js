/**
 * Accessibility Checker Script
 * Checks for common accessibility issues in the codebase
 */

import { readFileSync, readdirSync, statSync } from 'fs';
import { join, extname } from 'path';

const issues = {
  missingAlt: [],
  missingH1: [],
  missingLabels: [],
  externalLinksNoNoopener: [],
};

function checkFile(filePath) {
  const content = readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');

  // Check for images without alt
  lines.forEach((line, index) => {
    if (line.includes('<img') && !line.includes('alt=') && !line.includes('aria-hidden="true"')) {
      issues.missingAlt.push(`${filePath}:${index + 1}`);
    }

    // Check for external links without noopener
    if (line.includes('target="_blank"') && !line.includes('rel=')) {
      issues.externalLinksNoNoopener.push(`${filePath}:${index + 1}`);
    }
  });

  // Check for H1 tags
  if (filePath.includes('/pages/') && extname(filePath) === '.astro') {
    const hasH1 = content.includes('<h1') || content.includes('heading-style-h1');
    if (!hasH1 && !filePath.includes('404.astro')) {
      issues.missingH1.push(filePath);
    }
  }
}

function walkDir(dir, fileList = []) {
  const files = readdirSync(dir);
  files.forEach(file => {
    const filePath = join(dir, file);
    const stat = statSync(filePath);
    if (stat.isDirectory() && !file.includes('node_modules') && !file.includes('dist')) {
      walkDir(filePath, fileList);
    } else if (filePath.endsWith('.astro') || filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
      try {
        checkFile(filePath);
      } catch (e) {
        // Skip files that can't be read
      }
    }
  });
  return fileList;
}

// Run checks
console.log('Checking accessibility issues...\n');
walkDir('./src');

// Report issues
if (issues.missingAlt.length > 0) {
  console.log('⚠️  Images missing alt text:');
  issues.missingAlt.slice(0, 10).forEach(issue => console.log(`  - ${issue}`));
  if (issues.missingAlt.length > 10) {
    console.log(`  ... and ${issues.missingAlt.length - 10} more`);
  }
  console.log();
}

if (issues.missingH1.length > 0) {
  console.log('⚠️  Pages potentially missing H1:');
  issues.missingH1.forEach(issue => console.log(`  - ${issue}`));
  console.log();
}

if (issues.externalLinksNoNoopener.length > 0) {
  console.log('⚠️  External links missing noopener:');
  issues.externalLinksNoNoopener.slice(0, 10).forEach(issue => console.log(`  - ${issue}`));
  if (issues.externalLinksNoNoopener.length > 10) {
    console.log(`  ... and ${issues.externalLinksNoNoopener.length - 10} more`);
  }
  console.log();
}

if (Object.values(issues).every(arr => arr.length === 0)) {
  console.log('✅ No accessibility issues found!');
} else {
  console.log('\nRun npm run check:accessibility to see this report');
}
