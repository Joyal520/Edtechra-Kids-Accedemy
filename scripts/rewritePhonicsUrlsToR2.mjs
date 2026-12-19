import fs from 'node:fs';
import path from 'node:path';

const R2_PUBLIC_URL = (
  process.env.VITE_R2_PUBLIC_URL ||
  process.env.R2_PUBLIC_URL ||
  'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev'
).replace(/\/+$/, '');
const CDN = `${R2_PUBLIC_URL}/edtechra-kids/phonics`;
const root = path.resolve(process.cwd(), 'phonic', 'src');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === '__tests__') continue;
      walk(full, out);
    } else if (/\.(ts|tsx)$/.test(e.name) && !full.endsWith(path.join('utils', 'mediaUrl.ts'))) {
      out.push(full);
    }
  }
  return out;
}

const files = walk(root);
let updatedFiles = 0;
let replacements = 0;
const re = /(['"`])\/(assets|audio|images)\//g;

for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  let count = 0;
  const next = src.replace(re, (_, q, dir) => {
    count++;
    return `${q}${CDN}/${dir}/`;
  });
  if (count > 0) {
    fs.writeFileSync(f, next, 'utf8');
    updatedFiles++;
    replacements += count;
  }
}

const cssPath = path.resolve(process.cwd(), 'src', 'styles', 'phonics-scoped.css');
const cssSrc = fs.readFileSync(cssPath, 'utf8');
let cssCount = 0;
const cssNext = cssSrc.replace(/url\((['"]?)\/(assets|audio|images)\//g, (_, q, dir) => {
  cssCount++;
  return `url(${q}${CDN}/${dir}/`;
});
fs.writeFileSync(cssPath, cssNext, 'utf8');

console.log({ cdnBase: CDN, updatedFiles, replacements, cssCount });
