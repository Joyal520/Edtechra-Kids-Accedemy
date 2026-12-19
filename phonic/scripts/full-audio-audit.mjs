import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = process.cwd();
const pub = path.join(root, 'public');
const src = path.join(root, 'src');

function walkFiles(dir, extRegex) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkFiles(full, extRegex));
    else if (!extRegex || extRegex.test(e.name)) out.push(full);
  }
  return out;
}

// 1. Load manifest.json
const manifestPath = path.join(pub, 'audio/phonics/manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const manifestItems = Object.values(manifest.items || {});

// 2. Inventory all MP3s on disk
const allMp3s = [
  ...walkFiles(path.join(pub, 'audio'), /\.mp3$/i),
  ...walkFiles(path.join(pub, 'assets/audio'), /\.mp3$/i),
];

const hashToFiles = new Map();
const fileDetails = new Map();
const smallOrCorrupt = [];

for (const abs of allMp3s) {
  const relUrl = '/' + path.relative(pub, abs).replace(/\\/g, '/');
  const buf = fs.readFileSync(abs);
  const sha = crypto.createHash('sha256').update(buf).digest('hex');
  const bytes = buf.length;
  fileDetails.set(relUrl, { abs, bytes, sha });
  if (bytes < 1000) {
    smallOrCorrupt.push({ url: relUrl, bytes });
  }
  if (!hashToFiles.has(sha)) hashToFiles.set(sha, []);
  hashToFiles.get(sha).push(relUrl);
}

// 3. Check 44 protected phoneme sounds
const purePhonemesInManifest = manifestItems.filter((i) => i.category === 'pure-phonemes');
const brokenPhonemes = [];
for (const item of purePhonemesInManifest) {
  const disk = path.join(pub, item.url.slice(1));
  if (!fs.existsSync(disk) || fs.statSync(disk).size < 200) {
    brokenPhonemes.push(item);
  }
}

// 4. Check all manifest items on disk
const brokenManifest = [];
const rejectedOrMissingManifest = [];
for (const item of manifestItems) {
  const disk = path.join(pub, item.url.slice(1));
  const exists = fs.existsSync(disk);
  const size = exists ? fs.statSync(disk).size : 0;
  if (!exists || size < 200) {
    brokenManifest.push({ id: item.id, url: item.url, exists, size });
  }
  if (item.status === 'REJECTED' || item.status === 'NOT GENERATED') {
    rejectedOrMissingManifest.push({ id: item.id, label: item.label, status: item.status, url: item.url });
  }
}

// 5. Collect all words used across curriculum & stages
const wordSet = new Set();

// Tricky words
const trickyPath = path.join(src, 'curriculum/tricky-words.json');
if (fs.existsSync(trickyPath)) {
  const tricky = JSON.parse(fs.readFileSync(trickyPath, 'utf8'));
  for (const list of Object.values(tricky)) {
    if (Array.isArray(list)) {
      for (const w of list) {
        if (typeof w === 'string' && w.trim()) wordSet.add(w.toLowerCase().trim());
      }
    }
  }
}

// Stage 1-6 curriculum JSONs
for (const file of walkFiles(path.join(src, 'curriculum'), /^stage-\d+\.json$/)) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const unit of data.units || []) {
    for (const mc of unit.meetCards || []) {
      if (mc.keyword) wordSet.add(mc.keyword.toLowerCase().trim());
    }
    for (const w of unit.blendWords || []) {
      if (w.word) wordSet.add(w.word.toLowerCase().trim());
    }
    for (const w of unit.dictationWords || []) {
      if (typeof w === 'string') wordSet.add(w.toLowerCase().trim());
    }
  }
}

// Check which words have a `words:<slug>` entry in manifest vs only in stage folders vs completely missing
const manifestWords = new Map();
for (const item of manifestItems) {
  if (item.category === 'words') {
    manifestWords.set(item.slug, item);
  }
}

// Map word -> any existing mp3 on disk
const wordOnDiskMap = new Map();
for (const [url] of fileDetails.entries()) {
  const m = url.match(/\/(?:words|stage2-words)\/([a-z0-9'-]+)\.mp3$/i);
  if (m) {
    const w = m[1].toLowerCase();
    if (!wordOnDiskMap.has(w)) wordOnDiskMap.set(w, []);
    wordOnDiskMap.get(w).push(url);
  }
}

const wordsInManifest = [];
const wordsOnDiskNotInManifest = [];
const wordsMissingEverywhere = [];

for (const w of Array.from(wordSet).sort()) {
  const slug = w.replace(/[^a-z0-9'-]/g, '');
  if (!slug) continue;
  if (manifestWords.has(slug)) {
    wordsInManifest.push(slug);
  } else if (wordOnDiskMap.has(slug)) {
    wordsOnDiskNotInManifest.push({ word: slug, urls: wordOnDiskMap.get(slug) });
  } else {
    wordsMissingEverywhere.push(slug);
  }
}

// 6. Duplicates
const duplicates = [];
for (const [sha, files] of hashToFiles.entries()) {
  if (files.length > 1) {
    duplicates.push({ sha: sha.slice(0, 10), files });
  }
}

console.log('=== AUDIO AUDIT SUMMARY ===');
console.log(`Total MP3 files on disk: ${allMp3s.length}`);
console.log(`Manifest items: ${manifestItems.length} (engine: ${manifest.engine}, voice: ${manifest.selectedVoice})`);
console.log(`Protected pure-phonemes in manifest: ${purePhonemesInManifest.length}, broken: ${brokenPhonemes.length}`);
console.log(`Broken/missing manifest URLs: ${brokenManifest.length}`);
console.log(`Rejected/Not Generated manifest items: ${rejectedOrMissingManifest.length}`);
console.log(`Suspiciously small MP3s (<1000 bytes): ${smallOrCorrupt.length}`);
console.log(`Exact duplicate MP3s (by SHA-256): ${duplicates.length} groups`);
console.log(`\nCurriculum vocabulary words audited: ${wordSet.size}`);
console.log(`  In manifest (words:*): ${wordsInManifest.length}`);
console.log(`  On disk in stage/poem folders but NOT in manifest (causes TTS fallback in speakWord!): ${wordsOnDiskNotInManifest.length}`);
console.log(`  Missing MP3 everywhere (robotic browser TTS fallback): ${wordsMissingEverywhere.length}`);

if (smallOrCorrupt.length > 0) {
  console.log('\nSmall MP3s (<1000 bytes):', smallOrCorrupt.slice(0, 15));
}
if (wordsOnDiskNotInManifest.length > 0) {
  console.log('\nWords on disk NOT in manifest (sample 30):');
  console.log(wordsOnDiskNotInManifest.slice(0, 30));
}
if (wordsMissingEverywhere.length > 0) {
  console.log('\nWords missing MP3 everywhere:');
  console.log(wordsMissingEverywhere.join(', '));
}
if (duplicates.length > 0) {
  console.log('\nDuplicate MP3 groups (sample 15):');
  console.log(duplicates.slice(0, 15));
}
