/**
 * Migration script to convert .astro resource files to Content Collections markdown
 * Run with: node scripts/migrate-resources.js
 */

import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join, parse } from 'path';

const resourcesDir = 'src/pages/resources';
const outputDir = 'src/content/resources';

// Helper to parse date strings
function parseDate(dateStr) {
  const months = {
    'January': '01', 'February': '02', 'March': '03', 'April': '04',
    'May': '05', 'June': '06', 'July': '07', 'August': '08',
    'September': '09', 'October': '10', 'November': '11', 'December': '12'
  };
  
  // Format: "June 27, 2025" or "July 31, 2025"
  const match = dateStr.match(/(\w+)\s+(\d+),\s+(\d+)/);
  if (match) {
    const [, month, day, year] = match;
    return `${year}-${months[month]}-${day.padStart(2, '0')}`;
  }
  
  // Try ISO format
  try {
    return new Date(dateStr).toISOString().split('T')[0];
  } catch {
    return new Date().toISOString().split('T')[0];
  }
}

// Extract metadata from .astro file
function extractMetadata(filePath) {
  const content = readFileSync(filePath, 'utf-8');
  
  // Extract title from BaseLayout title prop
  const titleMatch = content.match(/title="([^"]+)"/);
  const title = titleMatch ? titleMatch[1] : '';
  
  // Extract description
  const descMatch = content.match(/description="([^"]+)"/);
  const description = descMatch ? descMatch[1] : '';
  
  // Extract readTime
  const readTimeMatch = content.match(/readTime="(\d+)"/);
  const readTime = readTimeMatch ? parseInt(readTimeMatch[1]) : undefined;
  
  // Extract publishDate
  const dateMatch = content.match(/publishDate="([^"]+)"/);
  const publishDate = dateMatch ? parseDate(dateMatch[1]) : new Date().toISOString().split('T')[0];
  
  // Extract thumbnailColor
  const colorMatch = content.match(/thumbnailColor="([^"]+)"/);
  const thumbnailColor = colorMatch ? colorMatch[1] : '#e32429';
  
  // Extract content HTML
  const contentMatch = content.match(/const content = `([\s\S]*?)`;/);
  const htmlContent = contentMatch ? contentMatch[1] : '';
  
  // Determine category from slug or content
  const slug = parse(filePath).name;
  let category = 'blog';
  if (slug.includes('news') || content.toLowerCase().includes('news')) {
    category = 'news';
  }
  
  // Extract tags (basic - you may need to enhance this)
  const tags = [];
  if (slug.includes('mvno')) tags.push('MVNO');
  if (slug.includes('oss') || slug.includes('bss')) tags.push('OSS/BSS');
  if (slug.includes('esim') || slug.includes('eSIM')) tags.push('eSim');
  if (slug.includes('5g') || slug.includes('5G')) tags.push('5G');
  if (slug.includes('iot')) tags.push('IoT');
  if (slug.includes('ai') || slug.includes('automation')) tags.push('Market trends');
  if (slug.includes('regulatory') || slug.includes('regulation')) tags.push('MNO');
  if (slug.includes('telecom')) tags.push('Telecom');
  if (tags.length === 0) tags.push('General');
  
  return {
    title,
    description,
    publishDate,
    readTime,
    tags,
    category,
    thumbnailColor,
    htmlContent
  };
}

// Convert HTML to markdown (basic conversion) - currently unused
// function htmlToMarkdown(html) {
//   // For now, we'll keep HTML as-is since markdown supports HTML
//   // You can enhance this with a proper HTML-to-markdown converter if needed
//   return html
//     .replace(/<h2>/g, '## ')
//     .replace(/<\/h2>/g, '\n\n')
//     .replace(/<h3>/g, '### ')
//     .replace(/<\/h3>/g, '\n\n')
//     .replace(/<p>/g, '')
//     .replace(/<\/p>/g, '\n\n')
//     .replace(/<strong>/g, '**')
//     .replace(/<\/strong>/g, '**')
//     .replace(/<em>/g, '*')
//     .replace(/<\/em>/g, '*')
//     .replace(/<ul[^>]*>/g, '')
//     .replace(/<\/ul>/g, '\n')
//     .replace(/<li[^>]*>/g, '- ')
//     .replace(/<\/li>/g, '\n')
//     .replace(/<br\s*\/?>/g, '\n')
//     .replace(/&amp;/g, '&')
//     .replace(/&lt;/g, '<')
//     .replace(/&gt;/g, '>')
//     .replace(/&quot;/g, '"')
//     .replace(/&#x27;/g, "'")
//     .trim();
// }

// Main migration function
function migrateResources() {
  const files = readdirSync(resourcesDir).filter(f => f.endsWith('.astro') && f !== '[...slug].astro');
  
  console.log(`Found ${files.length} resource files to migrate`);
  
  files.forEach(file => {
    const filePath = join(resourcesDir, file);
    const slug = parse(file).name;
    const metadata = extractMetadata(filePath);
    
    // Create markdown content
    const markdown = `---
title: "${metadata.title}"
description: "${metadata.description}"
publishDate: ${metadata.publishDate}
readTime: ${metadata.readTime || ''}
tags: ${JSON.stringify(metadata.tags)}
category: "${metadata.category}"
thumbnailColor: "${metadata.thumbnailColor}"
draft: false
---

${metadata.htmlContent}
`;
    
    // Write markdown file
    const outputPath = join(outputDir, `${slug}.md`);
    writeFileSync(outputPath, markdown, 'utf-8');
    console.log(`✓ Migrated: ${slug}`);
  });
  
  console.log(`\n✅ Migration complete! Migrated ${files.length} files.`);
}

// Run migration
migrateResources();

