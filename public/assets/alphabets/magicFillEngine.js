/* EdTechra Kids Academy — Reusable Pixel-Exact Magic Fill Engine
 * Adapted directly from the working flood-fill algorithm in EdTechra Alphabet Colouring.html.
 * Loads same-origin 768x768 matched sample + outline pairs from colouring/manifest.json (zero CORS).
 */
(function () {
  const N = 768;
  const EXTRA = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa', '#f48fb1', '#8d5a36', '#ffffff'];
  const BASE = 'colouring/';
  let manifestPromise = null;
  let manifestCache = null;
  const imgCache = new Map();

  function loadManifest() {
    if (manifestCache) return Promise.resolve(manifestCache);
    if (!manifestPromise) {
      manifestPromise = fetch(BASE + 'manifest.json?v=38')
        .then((r) => {
          if (!r.ok) throw new Error('Manifest load failed: ' + r.status);
          return r.json();
        })
        .then((data) => {
          manifestCache = data;
          return data;
        });
    }
    return manifestPromise;
  }

  function loadImage(src) {
    if (imgCache.has(src)) return imgCache.get(src);
    const p = new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = (e) => reject(e);
      im.src = src;
    });
    imgCache.set(src, p);
    return p;
  }

  function labelRegions(lineImg, sizeN = N) {
    const off = document.createElement('canvas');
    off.width = off.height = sizeN;
    const g = off.getContext('2d', { willReadFrequently: true });
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, sizeN, sizeN);
    g.drawImage(lineImg, 0, 0, sizeN, sizeN);
    const a = g.getImageData(0, 0, sizeN, sizeN).data;

    const total = sizeN * sizeN;
    const lab = new Int32Array(total);
    const sizes = [0];
    const q = new Int32Array(total);

    for (let s = 0; s < total; s++) {
      if (lab[s] || a[s * 4] < 128) continue;
      const id = sizes.length;
      let h = 0;
      let n = 1;
      q[0] = s;
      lab[s] = id;
      while (h < n) {
        const p = q[h++];
        const x = p % sizeN;
        const left = x > 0 ? p - 1 : -1;
        const right = x < sizeN - 1 ? p + 1 : -1;
        const up = p - sizeN;
        const down = p + sizeN;
        if (left >= 0 && !lab[left] && a[left * 4] >= 128) { lab[left] = id; q[n++] = left; }
        if (right >= 0 && !lab[right] && a[right * 4] >= 128) { lab[right] = id; q[n++] = right; }
        if (up >= 0 && !lab[up] && a[up * 4] >= 128) { lab[up] = id; q[n++] = up; }
        if (down < total && !lab[down] && a[down * 4] >= 128) { lab[down] = id; q[n++] = down; }
      }
      sizes.push(n);
    }

    // Spread each region under the soft anti-aliased edge of the black lines
    for (let r = 0; r < 3; r++) {
      const o = lab.slice();
      for (let p = sizeN; p < total - sizeN; p++) {
        if (!o[p]) lab[p] = o[p - 1] || o[p + 1] || o[p - sizeN] || o[p + sizeN];
      }
    }

    return { lab, sizes };
  }

  function render(canvas, lineImg, lab, fills, sizeN = N) {
    const ctx = canvas.getContext('2d');
    const im = ctx.createImageData(sizeN, sizeN);
    const a = im.data;
    const rgb = {};
    for (const k in fills) {
      const hex = fills[k];
      if (!hex || hex.length < 7) continue;
      rgb[k] = [
        parseInt(hex.substr(1, 2), 16),
        parseInt(hex.substr(3, 2), 16),
        parseInt(hex.substr(5, 2), 16),
      ];
    }
    const total = sizeN * sizeN;
    for (let p = 0; p < total; p++) {
      const c = rgb[lab[p]] || [255, 255, 255];
      const i = p * 4;
      a[i] = c[0];
      a[i + 1] = c[1];
      a[i + 2] = c[2];
      a[i + 3] = 255;
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.putImageData(im, 0, 0);
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(lineImg, 0, 0, sizeN, sizeN);
    ctx.globalCompositeOperation = 'source-over';
  }

  function hitTest(canvas, lab, clientX, clientY, sizeN = N) {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return 0;
    const x = Math.max(0, Math.min(sizeN - 1, Math.floor((clientX - r.left) * sizeN / r.width)));
    const y = Math.max(0, Math.min(sizeN - 1, Math.floor((clientY - r.top) * sizeN / r.height)));
    return lab[y * sizeN + x] || 0;
  }

  function normalizeHex(hex) {
    if (!hex || typeof hex !== 'string') return null;
    const h = hex.trim().toLowerCase();
    return /^#[0-9a-f]{6}$/.test(h) ? h : null;
  }

  function colorName(hex) {
    const h = normalizeHex(hex);
    if (!h) return String(hex || 'Colour');
    const r = parseInt(h.slice(1, 3), 16) / 255;
    const g = parseInt(h.slice(3, 5), 16) / 255;
    const b = parseInt(h.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    const d = max - min;
    if (l >= 0.94 && d < 0.08) return 'White';
    if (l <= 0.14 && d < 0.12) return 'Black';
    if (d < 0.09) return l > 0.65 ? 'Light grey' : l > 0.35 ? 'Grey' : 'Dark grey';
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let hue = 0;
    if (max === r) hue = ((g - b) / d + (g < b ? 6 : 0)) * 60;
    else if (max === g) hue = ((b - r) / d + 2) * 60;
    else hue = ((r - g) / d + 4) * 60;
    const prefix = l >= 0.72 ? 'Light ' : l <= 0.30 ? 'Dark ' : '';
    let base = 'colour';
    if (hue < 15 || hue >= 345) base = l > 0.66 ? 'pink' : 'red';
    else if (hue < 42) base = l < 0.45 && s < 0.78 ? 'brown' : 'orange';
    else if (hue < 66) base = l < 0.42 ? 'brown' : l > 0.75 ? 'cream' : 'yellow';
    else if (hue < 86) base = 'yellow-green';
    else if (hue < 165) base = 'green';
    else if (hue < 200) base = 'teal';
    else if (hue < 252) base = 'blue';
    else if (hue < 292) base = 'purple';
    else base = 'pink';
    const label = (base === 'cream' || (base === 'pink' && l > 0.66)) ? base : prefix + base;
    return label.charAt(0).toUpperCase() + label.slice(1);
  }

  function paletteFor(item) {
    const seen = new Set();
    const list = [];
    for (const raw of (item && item.p) || []) {
      const hex = normalizeHex(raw);
      if (hex && !seen.has(hex)) {
        seen.add(hex);
        list.push(hex);
      }
      if (list.length >= 12) break;
    }
    return list;
  }

  function itemsForLetter(letter) {
    if (!manifestCache) return [];
    const L = String(letter || '').toUpperCase();
    return manifestCache.filter((d) => d.l === L);
  }

  function resolveItemsForWords(words, letterHint) {
    if (!manifestCache || !manifestCache.length) return [];
    if (letterHint) {
      const byL = itemsForLetter(letterHint);
      if (byL.length) return byL;
    }
    if (words && words.length) {
      const firstChar = String(words[0][0] || '').trim().charAt(0).toUpperCase();
      if (/^[A-Z]$/.test(firstChar)) {
        const byL = itemsForLetter(firstChar);
        if (byL.length) return byL;
      }
    }
    return itemsForLetter('A');
  }

  window.MagicFillEngine = {
    N,
    BASE,
    loadManifest,
    loadImage,
    labelRegions,
    render,
    hitTest,
    paletteFor,
    colorName,
    itemsForLetter,
    resolveItemsForWords,
  };
})();
