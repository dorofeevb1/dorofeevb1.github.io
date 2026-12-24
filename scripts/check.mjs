#!/usr/bin/env node
// Static sanity checks for the resume site. No dependencies.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const errors = [];
const check = (cond, msg) => { if (!cond) errors.push(msg); };

const html = read('index.html');

const required = [
  /<meta charset="utf-8"/i,
  /<meta\s+name="viewport"/i,
  /<meta\s+name="description"/i,
  /<link rel="canonical" href="https:\/\/dorofeevb1\.github\.io\/"/i,
  /<meta property="og:title"/i,
  /<meta name="twitter:card"/i,
];
for (const re of required) check(re.test(html), `index.html: missing ${re}`);

const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
check(ld, 'index.html: missing JSON-LD block');
if (ld) {
  try { JSON.parse(ld[1]); } catch (e) { errors.push(`index.html: invalid JSON-LD: ${e.message}`); }
}

// all relative references must point at existing files
const refRe = /(?:src|href)="(\.\/[^"#?]+|(?![a-z]+:|\/\/)[^"#?]+\.(?:css|js|svg|png|jpg|jpeg|webp|woff2|pdf|docx))"/gi;
let m;
while ((m = refRe.exec(html)) !== null) {
  const ref = decodeURIComponent(m[1].replace(/^\.\//, ''));
  if (ref.includes(' ')) continue; // legacy name, ignored
  check(existsSync(join(root, ref)), `index.html: broken reference ${m[1]}`);
}

const robots = read('robots.txt');
check(/^Sitemap:\s*https:\/\/dorofeevb1\.github\.io\/sitemap\.xml\s*$/m.test(robots), 'robots.txt: Sitemap line missing');

const sitemap = read('sitemap.xml');
check(sitemap.includes('<urlset'), 'sitemap.xml: urlset missing');
check(sitemap.includes('https://dorofeevb1.github.io/'), 'sitemap.xml: site URL missing');

if (existsSync(join(root, '404.html'))) {
  check(read('404.html').includes('noindex'), '404.html: should be noindex');
}

if (errors.length) {
  console.error(`FAILED (${errors.length}):`);
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
}
console.log('All static checks passed.');
