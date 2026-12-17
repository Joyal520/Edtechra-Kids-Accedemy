import fs from 'node:fs';
import path from 'node:path';

const R2 = (
  process.env.R2_PUBLIC_URL || 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev'
).replace(/\/+$/, '');

const ROOT = process.cwd();

function replaceInFile(relPath, replacer) {
  const full = path.join(ROOT, relPath);
  const raw = fs.readFileSync(full, 'utf8');
  const next = replacer(raw);
  if (next !== raw) {
    fs.writeFileSync(full, next, 'utf8');
    console.log('Updated:', relPath);
  }
}

// 1. React data & components: replace /assets/{dir}/ and /audio/level-1/
const reactFiles = [
  'src/data/fallbackHomeContent.ts',
  'src/data/englishData.ts',
  'src/data/level1Vocabulary.ts',
  'seed/home_content_main.json',
  'src/components/Header.tsx',
  'src/components/HeroSection.tsx',
  'src/components/CategoriesSection.tsx',
  'src/components/StorybookModal.tsx',
  'src/components/EnglishDashboard.tsx',
  'src/vocabulary/level1/audioManager.ts',
];

for (const file of reactFiles) {
  replaceInFile(file, (txt) => {
    let out = txt;
    for (const dir of [
      'backgrounds',
      'banners',
      'characters',
      'decorations',
      'subjects',
      'english-categories',
    ]) {
      out = out.replaceAll(
        `/assets/${dir}/`,
        `${R2}/edtechra-kids/images/${dir}/`
      );
    }
    out = out.replaceAll(
      '/assets/vocabulary/level-1/',
      `${R2}/edtechra-kids/images/vocabulary/level-1/`
    );
    out = out.replaceAll(
      '/audio/level-1/words/',
      `${R2}/edtechra-kids/audio/words/`
    );
    out = out.replaceAll(
      '/audio/level-1/prompts/',
      `${R2}/edtechra-kids/audio/instructions/`
    );
    return out;
  });
}

// 2. Stories: ./audio/ -> R2/edtechra-kids/audio/stories/
replaceInFile('public/assets/stories/index.html', (txt) =>
  txt.replaceAll('./audio/', `${R2}/edtechra-kids/audio/stories/`)
);

// 3. Alphabet Adventure app.js
replaceInFile('public/assets/alphabets/app.js', (txt) => {
  let out = txt;
  out = out.replace(
    'const wordImg=(s,d=\'img\')=>IMGS?IMGS[d+\'/\'+s]:`${d}/${s}.jpg`;',
    `const wordImg=(s,d='img')=>IMGS?IMGS[d+'/'+s]:\`${R2}/edtechra-kids/images/alphabet/\${d}/\${s}.jpg\`;`
  );
  out = out.replaceAll(
    "'audio/n_A.mp3'",
    `'${R2}/edtechra-kids/audio/alphabet/n_A.mp3'`
  );
  out = out.replaceAll(
    '`audio/${ids[i]}.mp3`',
    `\`${R2}/edtechra-kids/audio/alphabet/\${ids[i]}.mp3\``
  );
  out = out.replaceAll(
    '/assets/characters/',
    `${R2}/edtechra-kids/images/characters/`
  );
  out = out.replaceAll(
    '/assets/decorations/',
    `${R2}/edtechra-kids/images/decorations/`
  );
  return out;
});

// 4. Phonics Adventures (index.html + assets/*.js + assets/*.css)
const phonicsDir = path.join(ROOT, 'public/assets/phonics');
for (const rel of [
  'public/assets/phonics/index.html',
  ...fs
    .readdirSync(path.join(phonicsDir, 'assets'))
    .filter((f) => f.endsWith('.js') || f.endsWith('.css'))
    .map((f) => `public/assets/phonics/assets/${f}`),
]) {
  replaceInFile(rel, (txt) => {
    let out = txt;
    out = out.replaceAll(
      '/assets/phonics/audio/',
      `${R2}/edtechra-kids/audio/phonics/audio/`
    );
    out = out.replaceAll(
      '/assets/phonics/images/',
      `${R2}/edtechra-kids/images/phonics/images/`
    );
    // For /assets/phonics/assets/*.mp3 and *.webp (keep .js and .css local!)
    out = out.replace(
      /\/assets\/phonics\/assets\/([^"'`\s)]+\.(mp3|wav|ogg))/gi,
      `${R2}/edtechra-kids/audio/phonics/assets/$1`
    );
    out = out.replace(
      /\/assets\/phonics\/assets\/([^"'`\s)]+\.(webp|png|jpg|jpeg|svg))/gi,
      `${R2}/edtechra-kids/images/phonics/assets/$1`
    );
    return out;
  });
}

// 5. Update public/sw.js to v3 without migrated heavy assets
replaceInFile('public/sw.js', () => `const CACHE_NAME = 'edtechra-kids-academy-v3';
const PRECACHE_URLS = [
  '/manifest.json',
  '/assets/icons/icon-192.png',
  '/assets/icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      });
    })
  );
});
`);

console.log('All references updated to R2:', R2);
