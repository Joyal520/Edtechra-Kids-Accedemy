import fs from 'node:fs';
import path from 'node:path';

const pub = path.resolve('public');
const src = path.resolve('src');

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx|json)$/.test(e.name)) out.push(full);
  }
  return out;
}

const refs = new Map();
const re = /['"`](\/(?:assets\/)?(?:audio|phonics)\/[^'"`\s]+\.mp3)['"`]/g;
for (const f of walk(src)) {
  const txt = fs.readFileSync(f, 'utf8');
  let m;
  while ((m = re.exec(txt)) !== null) {
    if (m[1].includes('${')) continue;
    if (!refs.has(m[1])) refs.set(m[1], []);
    refs.get(m[1]).push(path.relative(src, f));
  }
}

const missing = [];
for (const [url, files] of refs.entries()) {
  const disk = path.join(pub, url.slice(1));
  if (!fs.existsSync(disk) || fs.statSync(disk).size < 200) {
    missing.push({ url, files });
  }
}

console.log(`Static MP3 refs audited: ${refs.size}, Missing/empty: ${missing.length}`);
for (const m of missing) {
  console.log(`  MISSING: ${m.url} (referenced in ${m.files.join(', ')})`);
}

const s8 = [
  'cap', 'cape', 'kit', 'kite', 'hop', 'hope', 'cub', 'cube', 'tap', 'tape',
  'cake', 'cave', 'game', 'these', 'theme', 'scene', 'complete',
  'bike', 'hide', 'ride', 'home', 'note', 'hole', 'cute', 'tube', 'mule',
];
console.log('\nStage 8 word check:');
for (const w of s8) {
  const candidates = [
    `/audio/phonics/words/${w}.mp3`,
    `/audio/phonics/stage2-words/${w}.mp3`,
    `/assets/audio/phonics/stage-5/poems/words/${w}.mp3`,
    `/assets/audio/phonics/stage-6/poems/words/${w}.mp3`,
    `/assets/audio/phonics/stage-8/words/${w}.mp3`,
  ];
  const hit = candidates.find((c) => fs.existsSync(path.join(pub, c.slice(1))));
  console.log(`  ${w}: ${hit ?? 'NEEDS_GEN'}`);
}
