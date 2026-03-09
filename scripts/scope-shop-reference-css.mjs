/**
 * Process reference CSS: remove @font-face, scope to .shop-layout, drop html/* global rules.
 * Reads src/styles/shop-reference-extract.css, writes src/styles/shop-reference.css
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const extractPath = path.join(root, 'src/styles/shop-reference-extract.css');
const outPath = path.join(root, 'src/styles/shop-reference.css');

let css = fs.readFileSync(extractPath, 'utf8');

// Remove @font-face blocks (we use Google Fonts)
css = css.replace(/@font-face\s*\{[^}]*\}/g, '');

// Remove multiple blank lines
css = css.replace(/\n{3,}/g, '\n\n');

// Scope :root variables to .shop-layout so they apply only on shop pages
css = css.replace(/\s*:root\s*,\s*/g, ' .shop-layout,\n');

// body .desktop-color-scheme -> .shop-layout .desktop-color-scheme
css = css.replace(/\bbody\s+\.desktop-color-scheme/g, '.shop-layout .desktop-color-scheme');
// body .mobile-color-scheme -> .shop-layout .mobile-color-scheme
css = css.replace(/\bbody\s+\.mobile-color-scheme/g, '.shop-layout .mobile-color-scheme');

// "body, .color-scheme-1" type rule -> ".shop-layout, .shop-layout .color-scheme-1"
css = css.replace(/\bbody\s*,\s*\.(color-scheme-[^\{]+)\s*\{/g, '.shop-layout, .shop-layout .$1 {');

// Standalone body { -> .shop-layout {
css = css.replace(/\n\s*body\s*\{/g, '\n.shop-layout {');

// Remove the global *, *::before, *::after and html rules (they would affect whole document)
css = css.replace(/\s*\*,\s*\*::before,\s*\*::after\s*\{\s*box-sizing:\s*inherit;\s*\}/g, '');
css = css.replace(/\s*html\s*\{\s*box-sizing:\s*border-box;[^}]*\}/g, '');

// Clean up any double blank lines again
css = css.replace(/\n{3,}/g, '\n\n');

const header = `/**
 * Reference theme CSS from docs/shop/shophome.html (Holstee theme).
 * Scoped to .shop-layout; @font-face removed (we use Google Fonts).
 * Loaded by ShopLayout after shop-theme.css.
 */\n\n`;

fs.writeFileSync(outPath, header + css.trim() + '\n');
console.log('Wrote', outPath);
