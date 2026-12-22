import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const distDir = resolve(process.cwd(), 'dist');

function walkHtml(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      walkHtml(full, out);
    } else if (entry.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

if (!existsSync(distDir)) {
  console.error('dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = walkHtml(distDir);
const broken = [];
let checkedImages = 0;

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(/<img[^>]+src="(\/assets\/[^"]+)"/g)) {
    checkedImages += 1;
    const assetPath = resolve(distDir, match[1].replace(/^\//, ''));
    if (!existsSync(assetPath)) {
      broken.push({ file, src: match[1] });
    }
  }
}

const enCount = readdirSync(resolve(distDir, 'en/articles')).filter((f) =>
  existsSync(resolve(distDir, 'en/articles', f, 'index.html'))
).length;
const ptCount = readdirSync(resolve(distDir, 'pt/articles')).filter((f) =>
  existsSync(resolve(distDir, 'pt/articles', f, 'index.html'))
).length;
const esCount = readdirSync(resolve(distDir, 'es/articles')).filter((f) =>
  existsSync(resolve(distDir, 'es/articles', f, 'index.html'))
).length;

const totalArticles = enCount + ptCount + esCount;
console.log(
  `Audited ${htmlFiles.length} HTML pages, ${totalArticles} articles (en=${enCount}, pt=${ptCount}, es=${esCount}), ${checkedImages} /assets/ img refs.`
);

if (totalArticles !== 56) {
  console.error(`Expected 56 built article pages, found ${totalArticles}.`);
  process.exit(1);
}

if (broken.length > 0) {
  console.error(`Found ${broken.length} broken /assets/ image reference(s):`);
  for (const item of broken.slice(0, 20)) {
    console.error(`  ${item.file} -> ${item.src}`);
  }
  process.exit(1);
}

if (!existsSync(resolve(distDir, '_redirects'))) {
  console.error('Missing dist/_redirects.');
  process.exit(1);
}

console.log('dist/ audit passed with 0 broken images.');
