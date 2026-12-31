/* EdTechra Kids Academy — Dynamic A4 Landscape Certificate Generator
 * Renders the official certificate template artwork edge-to-edge (2970 x 2100 px, 297 x 210 mm A4 landscape)
 * with crisp dynamic typography inside the central cream area, plus offline PNG & A4 Landscape PDF export.
 */
(function () {
  const TEMPLATE_SRC = 'certificate/template.webp?v=1';
  const W = 2970; // 297 mm * 10 px/mm
  const H = 2100; // 210 mm * 10 px/mm
  const PDF_W = 841.89; // 297 mm in PDF points (72 pt/in)
  const PDF_H = 595.28; // 210 mm in PDF points

  let templatePromise = null;

  function loadTemplate() {
    if (templatePromise) return templatePromise;
    templatePromise = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = (err) => {
        templatePromise = null;
        reject(err);
      };
      img.src = TEMPLATE_SRC;
    });
    return templatePromise;
  }

  function formatDate(dateStr) {
    if (dateStr) {
      const m = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (m) {
        const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
        if (!Number.isNaN(d.getTime())) {
          return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
        }
      }
      return String(dateStr);
    }
    return new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function fitFont(ctx, text, maxW, startPx, minPx, fontBuilder) {
    let size = startPx;
    while (size > minPx) {
      ctx.font = fontBuilder(size);
      if (ctx.measureText(text).width <= maxW) break;
      size -= 2;
    }
    ctx.font = fontBuilder(size);
    return size;
  }

  function drawLetterSpaced(ctx, text, cx, y, spacing) {
    const chars = Array.from(text);
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const total = widths.reduce((a, b) => a + b, 0) + spacing * Math.max(0, chars.length - 1);
    let x = cx - total / 2;
    const prevAlign = ctx.textAlign;
    ctx.textAlign = 'left';
    for (let i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], x, y);
      x += widths[i] + spacing;
    }
    ctx.textAlign = prevAlign;
  }

  function drawDiamondRule(ctx, cx, y, halfLen) {
    ctx.save();
    ctx.strokeStyle = '#D4A12A';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - halfLen, y);
    ctx.lineTo(cx - 26, y);
    ctx.moveTo(cx + 26, y);
    ctx.lineTo(cx + halfLen, y);
    ctx.stroke();

    ctx.fillStyle = '#E5B23A';
    ctx.beginPath();
    ctx.moveTo(cx, y - 13);
    ctx.lineTo(cx + 13, y);
    ctx.lineTo(cx, y + 13);
    ctx.lineTo(cx - 13, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCertificate(canvas, opts) {
    const img = opts.templateImg;
    const studentName = (opts.name || '').trim() || 'Young Champion';
    const programme = opts.programme || 'My First Alphabet Workbook';
    const institution = opts.institution || 'EdTechra Kids Academy';
    const dateLabel = formatDate(opts.date);
    const score = typeof opts.score === 'number' ? opts.score : null;
    const maxScore = typeof opts.maxScore === 'number' ? opts.maxScore : 21;

    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // 1. Exact untouched background artwork edge-to-edge (zero crop/distortion/margins)
    ctx.drawImage(img, 0, 0, W, H);

    // 2. Dynamic text layer — strictly inside the central cream area (clear of logo, laurels, girl, fox & medal)
    const cx = W / 2;
    const safeMaxW = W * 0.54; // 23%–77% horizontal band stays clear of left/right laurel branches

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Heading: CERTIFICATE OF ACHIEVEMENT
    const heading = 'CERTIFICATE OF ACHIEVEMENT';
    ctx.fillStyle = '#092B67';
    const hSize = fitFont(
      ctx,
      heading,
      safeMaxW + 120,
      78,
      46,
      (s) => `800 ${s}px "Fredoka", "Nunito", Georgia, serif`
    );
    ctx.font = `800 ${hSize}px "Fredoka", "Nunito", Georgia, serif`;
    drawLetterSpaced(ctx, heading, cx, 665, 5);

    // Decorative gold divider rule below heading
    drawDiamondRule(ctx, cx, 738, 390);

    // Lead-in: This certifies that
    ctx.fillStyle = '#4A6082';
    ctx.font = '600 44px "Nunito", system-ui, sans-serif';
    ctx.fillText('This certifies that', cx, 825);

    // Student Name (prominent, bold, elegant navy blue, auto-scales cleanly for long names)
    ctx.fillStyle = '#0B357A';
    const nameSize = fitFont(
      ctx,
      studentName,
      safeMaxW,
      148,
      62,
      (s) => `700 ${s}px Georgia, "Times New Roman", "Fredoka", serif`
    );
    ctx.font = `700 ${nameSize}px Georgia, "Times New Roman", "Fredoka", serif`;
    ctx.fillText(studentName, cx, 975, safeMaxW + 40);

    // Elegant gold underline beneath student name
    const lineHalf = Math.min(safeMaxW * 0.48, Math.max(330, ctx.measureText(studentName).width * 0.54 + 40));
    ctx.save();
    ctx.strokeStyle = '#E0AE3B';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - lineHalf, 1058);
    ctx.lineTo(cx + lineHalf, 1058);
    ctx.stroke();
    ctx.restore();

    // Achievement statement
    ctx.fillStyle = '#334E78';
    ctx.font = '600 46px "Nunito", system-ui, sans-serif';
    ctx.fillText('has successfully completed', cx, 1148);

    // Programme name
    ctx.fillStyle = '#0E4A9E';
    fitFont(ctx, programme, safeMaxW, 82, 46, (s) => `700 ${s}px "Fredoka", "Nunito", sans-serif`);
    ctx.fillText(programme, cx, 1258);

    // Institution
    ctx.fillStyle = '#092B67';
    ctx.font = '700 48px "Nunito", system-ui, sans-serif';
    ctx.fillText(institution, cx, 1348);

    // Optional challenge achievement detail
    let dateY = 1488;
    if (score !== null) {
      ctx.fillStyle = '#B87B00';
      ctx.font = '700 38px "Nunito", system-ui, sans-serif';
      ctx.fillText(`Challenge Score: ${score} / ${maxScore}  •  Alphabet Champion`, cx, 1432);
      dateY = 1512;
    }

    // Completion date (subtle, centered above the gold medal)
    ctx.fillStyle = '#536A8D';
    ctx.font = '600 36px "Nunito", system-ui, sans-serif';
    ctx.fillText(`Awarded on ${dateLabel}`, cx, dateY);
  }

  async function renderToCanvas(canvas, opts) {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch (e) {}
    }
    const img = await loadTemplate();
    drawCertificate(canvas, { ...opts, templateImg: img });
    return canvas;
  }

  function safeFilename(name, ext) {
    const clean = String(name || 'Student')
      .trim()
      .replace(/[^a-zA-Z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 40) || 'Student';
    return `EdTechra_Certificate_${clean}.${ext}`;
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function buildSinglePagePdfFromJpeg(jpegBytes, imgW, imgH) {
    const enc = new TextEncoder();
    const parts = [];
    const offsets = [0];
    let pos = 0;

    function pushBytes(u8) {
      parts.push(u8);
      pos += u8.length;
    }
    function pushStr(s) {
      pushBytes(enc.encode(s));
    }

    pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

    // 1: Catalog
    offsets.push(pos);
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    // 2: Pages
    offsets.push(pos);
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

    // 3: Page (A4 Landscape: 297 x 210 mm = 841.89 x 595.28 pt, zero margins)
    offsets.push(pos);
    pushStr(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PDF_W} ${PDF_H}] ` +
        `/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
    );

    // 4: JPEG Image XObject
    offsets.push(pos);
    pushStr(
      `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
    );
    pushBytes(jpegBytes);
    pushStr('\nendstream\nendobj\n');

    // 5: Content stream placing image edge-to-edge
    const content = `q\n${PDF_W} 0 0 ${PDF_H} 0 0 cm\n/Im0 Do\nQ\n`;
    const contentBytes = enc.encode(content);
    offsets.push(pos);
    pushStr(`5 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
    pushBytes(contentBytes);
    pushStr('endstream\nendobj\n');

    // Cross-reference table
    const xrefPos = pos;
    pushStr(`xref\n0 ${offsets.length}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i < offsets.length; i++) {
      pushStr(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
    }

    pushStr(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' });
  }

  async function downloadPng(opts) {
    const off = document.createElement('canvas');
    await renderToCanvas(off, opts);
    return new Promise((resolve) => {
      off.toBlob((blob) => {
        if (blob) triggerDownload(blob, safeFilename(opts.name, 'png'));
        resolve(Boolean(blob));
      }, 'image/png');
    });
  }

  async function downloadPdf(opts) {
    const off = document.createElement('canvas');
    await renderToCanvas(off, opts);
    const dataUrl = off.toDataURL('image/jpeg', 0.94);
    const b64 = dataUrl.split(',')[1];
    const bin = atob(b64);
    const jpegBytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) jpegBytes[i] = bin.charCodeAt(i);
    const pdfBlob = buildSinglePagePdfFromJpeg(jpegBytes, W, H);
    triggerDownload(pdfBlob, safeFilename(opts.name, 'pdf'));
    return true;
  }

  window.CertificateGenerator = {
    W,
    H,
    PDF_W,
    PDF_H,
    loadTemplate,
    renderToCanvas,
    downloadPng,
    downloadPdf,
    formatDate,
  };
})();
