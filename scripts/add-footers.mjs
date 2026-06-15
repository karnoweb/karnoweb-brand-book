#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const root = path.resolve(__dirname, '..');
const sampleFiles = process.argv.slice(2);

const destinations = [
  { label: 'برند', path: '00-brand/brand-overview.md' },
  { label: 'خدمات', path: '03-services/overview.md' },
  { label: 'محصولات', path: '04-products/overview.md' },
  { label: 'نمونه‌کارها', path: '07-portfolio/overview.md' },
  { label: 'آکادمی', path: '06-courses/overview.md' },
  { label: 'بلاگ', path: '05-blog/overview.md' },
  { label: 'درباره ما', path: '09-about/overview.md' },
  { label: 'تماس', path: '10-contact/contact-form.md' },
  { label: 'نقشه سایت', path: '01-global/sitemap.md' },
];

function getAllMarkdownFiles(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    const relative = path.relative(root, fullPath).replace(/\\/g, '/');

    if (entry.isDirectory()) {
      if (relative === 'docs' || relative.startsWith('docs/') || relative === 'mcps' || relative.startsWith('mcps/')) {
        continue;
      }
      getAllMarkdownFiles(fullPath, files);
      continue;
    }

    if (!entry.name.endsWith('.md')) continue;
    if (relative === 'README.md' || relative === 'AGENTS.md') continue;
    files.push(relative);
  }

  return files.sort();
}

function buildFooter(filePath) {
  const fromDir = path.dirname(filePath);
  const lines = ['---', '', '## فوتر (Footer Navigation)', ''];

  for (const dest of destinations) {
    const relative = path.relative(fromDir, dest.path).replace(/\\/g, '/');
    lines.push(`- [${dest.label}](${relative})`);
  }

  lines.push('');
  return lines.join('\n');
}

function shouldProcess(relativePath) {
  if (sampleFiles.length === 0) return true;
  return sampleFiles.includes(relativePath);
}

let updated = 0;
let skipped = 0;

for (const relativePath of getAllMarkdownFiles(root)) {
  if (!shouldProcess(relativePath)) continue;

  const fullPath = path.join(root, relativePath);
  const content = fs.readFileSync(fullPath, 'utf8');

  if (/^##\s*فوتر/m.test(content)) {
    skipped++;
    continue;
  }

  const footer = buildFooter(relativePath);
  const trimmed = content.replace(/\s+$/, '');
  const newContent = trimmed.length > 0 ? `${trimmed}\n\n${footer}` : footer;

  fs.writeFileSync(fullPath, newContent, 'utf8');
  updated++;
}

console.log(`Updated: ${updated}`);
console.log(`Skipped: ${skipped}`);
