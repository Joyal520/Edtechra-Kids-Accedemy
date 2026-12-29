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
      manifestPromise = fetch(BASE + 'manifest.json')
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

  function paletteFor(item) {
    const list = [...(item.p || [])];
    for (const c of EXTRA) {
      if (!list.includes(c) && list.length < 10) list.push(c);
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
    EXTRA,
    loadManifest,
    loadImage,
    labelRegions,
    render,
    hitTest,
    paletteFor,
    itemsForLetter,
    resolveItemsForWords,
  };
})();
