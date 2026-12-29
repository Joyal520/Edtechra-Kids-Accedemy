/* EdTechra Kids Academy — Reusable SVG Magic Fill Artwork Library
 * Each artwork defines:
 *   viewBox: "0 0 320 320"
 *   palette: [[hex, label], ...]  (matched strictly to the sample picture!)
 *   regions: [{ id, tag, attrs, sample }]  (individually closed, fillable regions)
 *   lines:   SVG outline markup rendered ABOVE fills with pointer-events="none"
 */
(function () {
  window.MAGIC_FILL_ART = {
    dog: {
      viewBox: '0 0 320 320',
      palette: [
        ['#F4C66B', 'Golden yellow'],
        ['#D99A45', 'Golden brown'],
        ['#FFF0D2', 'Cream'],
        ['#DFA477', 'Light brown'],
        ['#F08088', 'Soft pink'],
        ['#38251D', 'Dark brown'],
        ['#F8E7C8', 'Warm cream'],
      ],
      regions: [
        /* Tail (behind body) */
        { id: 'tail', tag: 'path', attrs: { d: 'M218,188 C252,172 272,140 264,116 C258,100 242,102 238,118 C233,138 222,158 206,170 Z' }, sample: '#D99A45' },
        /* Back paws */
        { id: 'back_paw_l', tag: 'ellipse', attrs: { cx: '108', cy: '266', rx: '20', ry: '12' }, sample: '#F8E7C8' },
        { id: 'back_paw_r', tag: 'ellipse', attrs: { cx: '204', cy: '266', rx: '20', ry: '12' }, sample: '#F8E7C8' },
        /* Main body */
        { id: 'body', tag: 'path', attrs: { d: 'M102,162 C88,190 88,236 100,262 L212,262 C226,236 226,188 208,162 C192,140 122,140 102,162 Z' }, sample: '#F4C66B' },
        /* Darker saddle / back fur */
        { id: 'back_fur', tag: 'path', attrs: { d: 'M186,158 C210,174 218,210 212,240 C200,224 188,194 186,158 Z' }, sample: '#D99A45' },
        /* Chest cream patch */
        { id: 'chest', tag: 'path', attrs: { d: 'M126,162 C142,154 174,154 190,162 C194,196 184,234 158,244 C132,234 122,196 126,162 Z' }, sample: '#FFF0D2' },
        /* Front legs */
        { id: 'leg_l', tag: 'path', attrs: { d: 'M116,204 L116,262 C116,266 142,266 142,262 L142,204 C134,198 124,198 116,204 Z' }, sample: '#F4C66B' },
        { id: 'leg_r', tag: 'path', attrs: { d: 'M174,204 L174,262 C174,266 200,266 200,262 L200,204 C192,198 182,198 174,204 Z' }, sample: '#F4C66B' },
        /* Front paws */
        { id: 'paw_l', tag: 'ellipse', attrs: { cx: '129', cy: '268', rx: '19', ry: '11' }, sample: '#F8E7C8' },
        { id: 'paw_r', tag: 'ellipse', attrs: { cx: '187', cy: '268', rx: '19', ry: '11' }, sample: '#F8E7C8' },
        /* Outer floppy ears */
        { id: 'ear_l', tag: 'path', attrs: { d: 'M108,82 C76,82 56,118 60,152 C63,172 80,176 92,162 C102,150 106,120 112,96 Z' }, sample: '#D99A45' },
        { id: 'ear_r', tag: 'path', attrs: { d: 'M208,82 C240,82 260,118 256,152 C253,172 236,176 224,162 C214,150 210,120 204,96 Z' }, sample: '#D99A45' },
        /* Inner ears */
        { id: 'inner_ear_l', tag: 'path', attrs: { d: 'M100,100 C82,104 72,128 74,148 C76,156 84,158 90,150 C96,140 98,118 100,100 Z' }, sample: '#DFA477' },
        { id: 'inner_ear_r', tag: 'path', attrs: { d: 'M216,100 C234,104 244,128 242,148 C240,156 232,158 226,150 C220,140 218,118 216,100 Z' }, sample: '#DFA477' },
        /* Head */
        { id: 'head', tag: 'path', attrs: { d: 'M158,46 C118,46 92,76 92,114 C92,152 120,176 158,176 C196,176 224,152 224,114 C224,76 198,46 158,46 Z' }, sample: '#F4C66B' },
        /* Muzzle */
        { id: 'muzzle', tag: 'ellipse', attrs: { cx: '158', cy: '138', rx: '36', ry: '26' }, sample: '#FFF0D2' },
        /* Tongue */
        { id: 'tongue', tag: 'path', attrs: { d: 'M146,152 C146,166 151,176 158,176 C165,176 170,166 170,152 Z' }, sample: '#F08088' },
        /* Nose */
        { id: 'nose', tag: 'path', attrs: { d: 'M145,124 C145,116 171,116 171,124 C171,132 164,137 158,137 C152,137 145,132 145,124 Z' }, sample: '#38251D' },
        /* Eyes */
        { id: 'eye_l', tag: 'circle', attrs: { cx: '130', cy: '104', r: '10' }, sample: '#38251D' },
        { id: 'eye_r', tag: 'circle', attrs: { cx: '186', cy: '104', r: '10' }, sample: '#38251D' },
      ],
      lines: `
        <path d="M218,188 C252,172 272,140 264,116 C258,100 242,102 238,118 C233,138 222,158 206,170 Z" />
        <ellipse cx="108" cy="266" rx="20" ry="12" />
        <ellipse cx="204" cy="266" rx="20" ry="12" />
        <path d="M102,162 C88,190 88,236 100,262 L212,262 C226,236 226,188 208,162 C192,140 122,140 102,162 Z" />
        <path d="M186,158 C210,174 218,210 212,240 C200,224 188,194 186,158 Z" />
        <path d="M126,162 C142,154 174,154 190,162 C194,196 184,234 158,244 C132,234 122,196 126,162 Z" />
        <path d="M116,204 L116,262 C116,266 142,266 142,262 L142,204 C134,198 124,198 116,204 Z" />
        <path d="M174,204 L174,262 C174,266 200,266 200,262 L200,204 C192,198 182,198 174,204 Z" />
        <ellipse cx="129" cy="268" rx="19" ry="11" />
        <ellipse cx="187" cy="268" rx="19" ry="11" />
        <line x1="122" y1="264" x2="122" y2="275" /><line x1="136" y1="264" x2="136" y2="275" />
        <line x1="180" y1="264" x2="180" y2="275" /><line x1="194" y1="264" x2="194" y2="275" />
        <path d="M108,82 C76,82 56,118 60,152 C63,172 80,176 92,162 C102,150 106,120 112,96 Z" />
        <path d="M208,82 C240,82 260,118 256,152 C253,172 236,176 224,162 C214,150 210,120 204,96 Z" />
        <path d="M100,100 C82,104 72,128 74,148 C76,156 84,158 90,150 C96,140 98,118 100,100 Z" />
        <path d="M216,100 C234,104 244,128 242,148 C240,156 232,158 226,150 C220,140 218,118 216,100 Z" />
        <path d="M158,46 C118,46 92,76 92,114 C92,152 120,176 158,176 C196,176 224,152 224,114 C224,76 198,46 158,46 Z" />
        <ellipse cx="158" cy="138" rx="36" ry="26" />
        <path d="M146,152 C146,166 151,176 158,176 C165,176 170,166 170,152 Z" />
        <path d="M145,124 C145,116 171,116 171,124 C171,132 164,137 158,137 C152,137 145,132 145,124 Z" />
        <path d="M158,137 L158,146 M140,147 Q150,155 158,146 Q166,155 176,147" />
        <circle cx="130" cy="104" r="10" /><circle cx="186" cy="104" r="10" />
        <circle cx="133" cy="100" r="3" fill="#FFFFFF" stroke="none" />
        <circle cx="189" cy="100" r="3" fill="#FFFFFF" stroke="none" />
      `,
    },

    apple: {
      viewBox: '0 0 320 320',
      palette: [
        ['#E63946', 'Red'],
        ['#FF8FA3', 'Light pink'],
        ['#4CAF50', 'Leaf green'],
        ['#2E7D32', 'Dark green'],
        ['#795548', 'Stem brown'],
      ],
      regions: [
        { id: 'stem', tag: 'path', attrs: { d: 'M152,82 C150,58 158,36 174,30 C180,28 184,34 180,40 C170,48 166,64 166,84 Z' }, sample: '#795548' },
        { id: 'leaf', tag: 'path', attrs: { d: 'M168,66 C188,36 226,34 244,48 C236,78 202,94 170,80 Z' }, sample: '#4CAF50' },
        { id: 'leaf_vein', tag: 'path', attrs: { d: 'M172,76 C194,74 218,64 236,52 C226,72 198,86 172,78 Z' }, sample: '#2E7D32' },
        { id: 'body', tag: 'path', attrs: { d: 'M160,92 C142,74 96,76 74,114 C50,156 62,232 108,266 C126,278 148,274 160,264 C172,274 194,278 212,266 C258,232 270,156 246,114 C224,76 178,74 160,92 Z' }, sample: '#E63946' },
        { id: 'shine', tag: 'path', attrs: { d: 'M102,126 C88,144 86,174 96,192 C104,198 114,190 112,178 C108,162 110,144 118,132 C122,122 110,116 102,126 Z' }, sample: '#FF8FA3' },
      ],
      lines: `
        <path d="M152,82 C150,58 158,36 174,30 C180,28 184,34 180,40 C170,48 166,64 166,84 Z" />
        <path d="M168,66 C188,36 226,34 244,48 C236,78 202,94 170,80 Z" />
        <path d="M170,78 Q204,64 238,50" />
        <path d="M160,92 C142,74 96,76 74,114 C50,156 62,232 108,266 C126,278 148,274 160,264 C172,274 194,278 212,266 C258,232 270,156 246,114 C224,76 178,74 160,92 Z" />
        <path d="M102,126 C88,144 86,174 96,192 C104,198 114,190 112,178 C108,162 110,144 118,132 C122,122 110,116 102,126 Z" />
      `,
    },

    orange: {
      viewBox: '0 0 320 320',
      palette: [
        ['#FF8C00', 'Orange'],
        ['#FFB74D', 'Light orange'],
        ['#43A047', 'Leaf green'],
        ['#6D4C41', 'Stem brown'],
      ],
      regions: [
        { id: 'stem', tag: 'path', attrs: { d: 'M152,78 C152,58 158,44 170,38 L178,46 C168,54 166,64 166,78 Z' }, sample: '#6D4C41' },
        { id: 'leaf', tag: 'path', attrs: { d: 'M168,66 C188,38 228,36 246,54 C230,82 194,90 168,78 Z' }, sample: '#43A047' },
        { id: 'body', tag: 'circle', attrs: { cx: '160', cy: '176', r: '98' }, sample: '#FF8C00' },
        { id: 'shine', tag: 'path', attrs: { d: 'M106,136 C94,154 92,178 102,196 C110,202 120,194 118,182 C112,168 114,152 122,140 C126,130 114,126 106,136 Z' }, sample: '#FFB74D' },
      ],
      lines: `
        <path d="M152,78 C152,58 158,44 170,38 L178,46 C168,54 166,64 166,78 Z" />
        <path d="M168,66 C188,38 228,36 246,54 C230,82 194,90 168,78 Z" />
        <path d="M170,76 Q206,64 240,54" />
        <circle cx="160" cy="176" r="98" />
        <path d="M106,136 C94,154 92,178 102,196 C110,202 120,194 118,182 C112,168 114,152 122,140 C126,130 114,126 106,136 Z" />
        <circle cx="204" cy="156" r="3" fill="#2B1F16" stroke="none" />
        <circle cx="216" cy="174" r="3" fill="#2B1F16" stroke="none" />
        <circle cx="196" cy="186" r="2.6" fill="#2B1F16" stroke="none" />
      `,
    },

    banana: {
      viewBox: '0 0 320 320',
      palette: [
        ['#FFD600', 'Yellow'],
        ['#E6B800', 'Golden yellow'],
        ['#6D4C41', 'Brown'],
      ],
      regions: [
        { id: 'stem', tag: 'path', attrs: { d: 'M198,66 C206,50 220,44 230,52 L222,74 C214,76 204,74 198,66 Z' }, sample: '#6D4C41' },
        { id: 'tip', tag: 'path', attrs: { d: 'M62,216 C52,226 52,238 64,242 C72,244 80,236 78,226 Z' }, sample: '#6D4C41' },
        { id: 'body_main', tag: 'path', attrs: { d: 'M202,68 C222,118 206,192 152,226 C118,246 84,244 68,230 L74,214 C112,210 156,174 182,116 C188,98 192,80 198,68 Z' }, sample: '#FFD600' },
        { id: 'body_shade', tag: 'path', attrs: { d: 'M210,72 C240,124 224,206 162,242 C126,262 84,256 64,238 L68,230 C84,244 118,246 152,226 C206,192 222,118 202,68 Z' }, sample: '#E6B800' },
      ],
      lines: `
        <path d="M198,66 C206,50 220,44 230,52 L222,74 C214,76 204,74 198,66 Z" />
        <path d="M62,216 C52,226 52,238 64,242 C72,244 80,236 78,226 Z" />
        <path d="M202,68 C222,118 206,192 152,226 C118,246 84,244 68,230 L74,214 C112,210 156,174 182,116 C188,98 192,80 198,68 Z" />
        <path d="M210,72 C240,124 224,206 162,242 C126,262 84,256 64,238 L68,230 C84,244 118,246 152,226 C206,192 222,118 202,68 Z" />
      `,
    },

    ball: {
      viewBox: '0 0 320 320',
      palette: [
        ['#2563EB', 'Blue'],
        ['#FACC15', 'Yellow'],
        ['#EF4444', 'Red'],
        ['#22C55E', 'Green'],
      ],
      regions: [
        { id: 'top_l', tag: 'path', attrs: { d: 'M160,160 L160,56 A104,104 0 0,0 56,160 Z' }, sample: '#2563EB' },
        { id: 'top_r', tag: 'path', attrs: { d: 'M160,160 L264,160 A104,104 0 0,0 160,56 Z' }, sample: '#FACC15' },
        { id: 'bot_r', tag: 'path', attrs: { d: 'M160,160 L160,264 A104,104 0 0,0 264,160 Z' }, sample: '#EF4444' },
        { id: 'bot_l', tag: 'path', attrs: { d: 'M160,160 L56,160 A104,104 0 0,0 160,264 Z' }, sample: '#22C55E' },
        { id: 'center', tag: 'circle', attrs: { cx: '160', cy: '160', r: '28' }, sample: '#FACC15' },
      ],
      lines: `
        <circle cx="160" cy="160" r="104" />
        <line x1="160" y1="56" x2="160" y2="264" />
        <line x1="56" y1="160" x2="264" y2="160" />
        <circle cx="160" cy="160" r="28" />
      `,
    },

    leaf: {
      viewBox: '0 0 320 320',
      palette: [
        ['#4ADE80', 'Light green'],
        ['#16A34A', 'Green'],
        ['#166534', 'Dark green'],
        ['#78350F', 'Stem brown'],
      ],
      regions: [
        { id: 'stem', tag: 'path', attrs: { d: 'M152,248 L152,286 C152,292 168,292 168,286 L168,248 Z' }, sample: '#78350F' },
        { id: 'half_l', tag: 'path', attrs: { d: 'M160,36 C86,78 68,180 160,256 Z' }, sample: '#4ADE80' },
        { id: 'half_r', tag: 'path', attrs: { d: 'M160,36 C234,78 252,180 160,256 Z' }, sample: '#16A34A' },
        { id: 'rib', tag: 'path', attrs: { d: 'M156,74 L164,74 L166,256 L154,256 Z' }, sample: '#166534' },
      ],
      lines: `
        <path d="M152,248 L152,286 C152,292 168,292 168,286 L168,248 Z" />
        <path d="M160,36 C86,78 68,180 160,256 C252,180 234,78 160,36 Z" />
        <line x1="160" y1="68" x2="160" y2="256" />
        <path d="M160,118 L124,98 M160,158 L112,138 M160,198 L122,182" />
        <path d="M160,118 L196,98 M160,158 L208,138 M160,198 L198,182" />
      `,
    },

    cat: {
      viewBox: '0 0 320 320',
      palette: [
        ['#F59E0B', 'Orange'],
        ['#FEF3C7', 'Cream'],
        ['#F9A8D4', 'Pink'],
        ['#3B82F6', 'Blue'],
        ['#38251D', 'Dark brown'],
      ],
      regions: [
        { id: 'tail', tag: 'path', attrs: { d: 'M208,218 C252,218 266,174 246,154 C236,144 224,154 228,166 C234,184 226,202 204,202 Z' }, sample: '#F59E0B' },
        { id: 'body', tag: 'ellipse', attrs: { cx: '160', cy: '216', rx: '62', ry: '58' }, sample: '#F59E0B' },
        { id: 'belly', tag: 'ellipse', attrs: { cx: '160', cy: '226', rx: '34', ry: '38' }, sample: '#FEF3C7' },
        { id: 'collar', tag: 'rect', attrs: { x: '116', y: '160', width: '88', height: '16', rx: '8' }, sample: '#3B82F6' },
        { id: 'ear_l', tag: 'path', attrs: { d: 'M98,108 L108,46 L146,84 Z' }, sample: '#F59E0B' },
        { id: 'ear_r', tag: 'path', attrs: { d: 'M222,108 L212,46 L174,84 Z' }, sample: '#F59E0B' },
        { id: 'in_ear_l', tag: 'path', attrs: { d: 'M108,100 L114,62 L138,86 Z' }, sample: '#F9A8D4' },
        { id: 'in_ear_r', tag: 'path', attrs: { d: 'M212,100 L206,62 L182,86 Z' }, sample: '#F9A8D4' },
        { id: 'head', tag: 'ellipse', attrs: { cx: '160', cy: '118', rx: '66', ry: '52' }, sample: '#F59E0B' },
        { id: 'muzzle', tag: 'ellipse', attrs: { cx: '160', cy: '134', rx: '32', ry: '22' }, sample: '#FEF3C7' },
        { id: 'nose', tag: 'path', attrs: { d: 'M152,124 L168,124 L160,134 Z' }, sample: '#F9A8D4' },
        { id: 'eye_l', tag: 'circle', attrs: { cx: '132', cy: '108', r: '8' }, sample: '#38251D' },
        { id: 'eye_r', tag: 'circle', attrs: { cx: '188', cy: '108', r: '8' }, sample: '#38251D' },
      ],
      lines: `
        <path d="M208,218 C252,218 266,174 246,154 C236,144 224,154 228,166 C234,184 226,202 204,202 Z" />
        <ellipse cx="160" cy="216" rx="62" ry="58" />
        <ellipse cx="160" cy="226" rx="34" ry="38" />
        <rect x="116" y="160" width="88" height="16" rx="8" />
        <path d="M98,108 L108,46 L146,84 Z" /><path d="M222,108 L212,46 L174,84 Z" />
        <path d="M108,100 L114,62 L138,86 Z" /><path d="M212,100 L206,62 L182,86 Z" />
        <ellipse cx="160" cy="118" rx="66" ry="52" />
        <ellipse cx="160" cy="134" rx="32" ry="22" />
        <path d="M152,124 L168,124 L160,134 Z" />
        <circle cx="132" cy="108" r="8" /><circle cx="188" cy="108" r="8" />
        <path d="M114,132 L78,126 M114,142 L78,148 M206,132 L242,126 M206,142 L242,148" />
      `,
    },

    fish: {
      viewBox: '0 0 320 320',
      palette: [
        ['#38BDF8', 'Sky blue'],
        ['#FACC15', 'Yellow'],
        ['#FB7185', 'Coral pink'],
        ['#0D9488', 'Teal'],
        ['#1E293B', 'Dark navy'],
      ],
      regions: [
        { id: 'tail', tag: 'path', attrs: { d: 'M216,160 L278,104 C284,132 284,188 278,216 Z' }, sample: '#FB7185' },
        { id: 'fin_top', tag: 'path', attrs: { d: 'M116,104 C132,68 176,66 196,106 Z' }, sample: '#0D9488' },
        { id: 'fin_bot', tag: 'path', attrs: { d: 'M126,214 C140,248 178,248 192,212 Z' }, sample: '#0D9488' },
        { id: 'body', tag: 'ellipse', attrs: { cx: '146', cy: '160', rx: '96', ry: '62' }, sample: '#38BDF8' },
        { id: 'stripe', tag: 'path', attrs: { d: 'M152,99 C140,136 140,184 152,221 C168,220 180,216 188,210 C176,178 176,142 188,110 C178,104 166,100 152,99 Z' }, sample: '#FACC15' },
        { id: 'eye', tag: 'circle', attrs: { cx: '94', cy: '148', r: '10' }, sample: '#1E293B' },
      ],
      lines: `
        <path d="M216,160 L278,104 C284,132 284,188 278,216 Z" />
        <path d="M116,104 C132,68 176,66 196,106 Z" />
        <path d="M126,214 C140,248 178,248 192,212 Z" />
        <ellipse cx="146" cy="160" rx="96" ry="62" />
        <path d="M152,99 C140,136 140,184 152,221" /><path d="M188,110 C176,142 176,178 188,210" />
        <circle cx="94" cy="148" r="10" /><circle cx="97" cy="145" r="3" fill="#FFFFFF" stroke="none" />
      `,
    },

    flower: {
      viewBox: '0 0 320 320',
      palette: [
        ['#EC4899', 'Pink'],
        ['#FACC15', 'Yellow'],
        ['#22C55E', 'Green'],
        ['#16A34A', 'Dark green'],
      ],
      regions: [
        { id: 'stem', tag: 'rect', attrs: { x: '150', y: '164', width: '20', height: '124', rx: '8' }, sample: '#16A34A' },
        { id: 'leaf_l', tag: 'path', attrs: { d: 'M152,240 C110,218 92,238 98,262 C118,272 142,262 152,248 Z' }, sample: '#22C55E' },
        { id: 'leaf_r', tag: 'path', attrs: { d: 'M168,224 C210,202 228,222 222,246 C202,256 178,246 168,232 Z' }, sample: '#22C55E' },
        { id: 'p1', tag: 'circle', attrs: { cx: '160', cy: '70', r: '34' }, sample: '#EC4899' },
        { id: 'p2', tag: 'circle', attrs: { cx: '206', cy: '104', r: '34' }, sample: '#EC4899' },
        { id: 'p3', tag: 'circle', attrs: { cx: '190', cy: '156', r: '34' }, sample: '#EC4899' },
        { id: 'p4', tag: 'circle', attrs: { cx: '130', cy: '156', r: '34' }, sample: '#EC4899' },
        { id: 'p5', tag: 'circle', attrs: { cx: '114', cy: '104', r: '34' }, sample: '#EC4899' },
        { id: 'center', tag: 'circle', attrs: { cx: '160', cy: '120', r: '32' }, sample: '#FACC15' },
      ],
      lines: `
        <rect x="150" y="164" width="20" height="124" rx="8" />
        <path d="M152,240 C110,218 92,238 98,262 C118,272 142,262 152,248 Z" />
        <path d="M168,224 C210,202 228,222 222,246 C202,256 178,246 168,232 Z" />
        <circle cx="160" cy="70" r="34" /><circle cx="206" cy="104" r="34" />
        <circle cx="190" cy="156" r="34" /><circle cx="130" cy="156" r="34" />
        <circle cx="114" cy="104" r="34" /><circle cx="160" cy="120" r="32" />
      `,
    },
  };

  /* Word-specific matched palettes for any remaining raster colouring pages */
  window.WORD_PALETTES = {
    apple: [['#E63946', 'Red'], ['#4CAF50', 'Green'], ['#795548', 'Brown'], ['#FF8FA3', 'Pink']],
    ant: [['#92400E', 'Brown'], ['#DC2626', 'Red'], ['#1F2937', 'Black'], ['#FDE68A', 'Tan']],
    alligator: [['#16A34A', 'Green'], ['#4ADE80', 'Light green'], ['#FEF08A', 'Yellow'], ['#14532D', 'Dark green']],
    ball: [['#2563EB', 'Blue'], ['#FACC15', 'Yellow'], ['#EF4444', 'Red'], ['#22C55E', 'Green']],
    banana: [['#FFD600', 'Yellow'], ['#E6B800', 'Gold'], ['#6D4C41', 'Brown']],
    bird: [['#38BDF8', 'Sky blue'], ['#FACC15', 'Yellow'], ['#F97316', 'Orange'], ['#1E3A8A', 'Blue']],
    cake: [['#F9A8D4', 'Pink'], ['#FEF3C7', 'Cream'], ['#EF4444', 'Red'], ['#92400E', 'Chocolate']],
    car: [['#EF4444', 'Red'], ['#38BDF8', 'Blue'], ['#FACC15', 'Yellow'], ['#334155', 'Dark grey']],
    cat: [['#F59E0B', 'Orange'], ['#FEF3C7', 'Cream'], ['#F9A8D4', 'Pink'], ['#38251D', 'Brown']],
    dog: [['#F4C66B', 'Golden yellow'], ['#D99A45', 'Golden brown'], ['#FFF0D2', 'Cream'], ['#DFA477', 'Light brown'], ['#F08088', 'Soft pink'], ['#38251D', 'Dark brown']],
    drum: [['#EF4444', 'Red'], ['#FACC15', 'Yellow'], ['#2563EB', 'Blue'], ['#FEF3C7', 'Cream']],
    duck: [['#FACC15', 'Yellow'], ['#F97316', 'Orange'], ['#F59E0B', 'Gold']],
    eagle: [['#78350F', 'Brown'], ['#FEF3C7', 'Cream'], ['#FACC15', 'Yellow']],
    egg: [['#FEF3C7', 'Cream'], ['#FDE68A', 'Warm cream'], ['#D97706', 'Golden brown']],
    elephant: [['#94A3B8', 'Grey'], ['#64748B', 'Dark grey'], ['#F9A8D4', 'Pink']],
    fish: [['#38BDF8', 'Sky blue'], ['#FACC15', 'Yellow'], ['#FB7185', 'Pink'], ['#0D9488', 'Teal']],
    flower: [['#EC4899', 'Pink'], ['#FACC15', 'Yellow'], ['#22C55E', 'Green']],
    frog: [['#22C55E', 'Green'], ['#86EFAC', 'Light green'], ['#FEF08A', 'Yellow']],
    goat: [['#E5E7EB', 'Light grey'], ['#9CA3AF', 'Grey'], ['#78350F', 'Brown']],
    grapes: [['#7C3AED', 'Purple'], ['#A78BFA', 'Light purple'], ['#22C55E', 'Green']],
    guitar: [['#D97706', 'Gold brown'], ['#92400E', 'Brown'], ['#FEF3C7', 'Cream']],
    hat: [['#2563EB', 'Blue'], ['#EF4444', 'Red'], ['#FACC15', 'Yellow']],
    horse: [['#92400E', 'Brown'], ['#D97706', 'Light brown'], ['#38251D', 'Dark brown']],
    house: [['#EF4444', 'Red'], ['#FEF3C7', 'Cream'], ['#60A5FA', 'Blue'], ['#22C55E', 'Green'], ['#92400E', 'Brown']],
    orange: [['#FF8C00', 'Orange'], ['#FFB74D', 'Light orange'], ['#43A047', 'Green'], ['#6D4C41', 'Brown']],
    leaf: [['#4ADE80', 'Light green'], ['#16A34A', 'Green'], ['#166534', 'Dark green'], ['#78350F', 'Brown']],
    sun: [['#FACC15', 'Yellow'], ['#F59E0B', 'Orange'], ['#FDA4AF', 'Pink']],
    star: [['#FACC15', 'Yellow'], ['#F59E0B', 'Gold'], ['#FEF08A', 'Light yellow']],
    moon: [['#FDE047', 'Yellow'], ['#EAB308', 'Gold'], ['#FEF9C3', 'Cream']],
  };
})();
