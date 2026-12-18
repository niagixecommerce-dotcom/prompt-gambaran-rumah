import { ArchitecturalSpec } from '@/types/model';

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function inferColor(text: string, fallback: string): string {
  const lower = text.toLowerCase();
  if (lower.includes('putih') || lower.includes('kapur') || lower.includes('marmar')) return '#e2e8f0';
  if (lower.includes('hitam') || lower.includes('arang')) return '#1e293b';
  if (lower.includes('kelabu') || lower.includes('konkrit') || lower.includes('batu')) return '#64748b';
  if (lower.includes('kayu') || lower.includes('merbau') || lower.includes('oak') || lower.includes('walnut') || lower.includes('jati')) return '#9a5b25';
  if (lower.includes('bata') || lower.includes('merah') || lower.includes('terakota')) return '#9f3a2e';
  if (lower.includes('krim') || lower.includes('beige') || lower.includes('pasir')) return '#d6c7b2';
  if (lower.includes('biru')) return '#2563eb';
  if (lower.includes('hijau')) return '#15803d';
  return fallback;
}

function shadeHex(hex: string, percent: number): string {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xff) + percent));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + percent));
  const b = Math.min(255, Math.max(0, (num & 0xff) + percent));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

// Project 3D (x, y, z) to 2D isometric coordinates
// x = length (right-down), y = width (left-down), z = height (up)
function iso(cx: number, cy: number, x: number, y: number, z: number): [number, number] {
  const px = cx + (x - y) * 0.866;
  const py = cy + (x + y) * 0.5 - z;
  return [Math.round(px), Math.round(py)];
}

function poly(pts: [number, number][], fill: string, stroke = '#0f172a', strokeWidth = 1.2): string {
  const p = pts.map(([x, y]) => `${x},${y}`).join(' ');
  return `<polygon points="${p}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>`;
}

export function generateIsometricModelSvgDataUrl(spec: ArchitecturalSpec): string {
  const W = 1280;
  const H = 720;
  const cx = 470;
  const cy = 430;

  const unit = spec.unit === 'ft' ? 'ka' : 'm';
  const area = (spec.panjang * spec.lebar).toFixed(0);
  const areaUnit = spec.unit === 'ft' ? 'ka²' : 'm²';

  // Extract material colors from user's sections
  const roofItem = spec.bahagianList.find((b) =>
    b.bahagian.toLowerCase().includes('bumbung') || b.bahagian.toLowerCase().includes('siling')
  );
  const wallItem = spec.bahagianList.find((b) =>
    b.bahagian.toLowerCase().includes('dinding') || b.bahagian.toLowerCase().includes('fasad')
  );
  const floorItem = spec.bahagianList.find((b) =>
    b.bahagian.toLowerCase().includes('lantai')
  );

  const wallColor = wallItem
    ? inferColor(`${wallItem.jenisBarangan} ${wallItem.kemasanWarna}`, '#e2e8f0')
    : '#e2e8f0';
  const roofColor = roofItem
    ? inferColor(`${roofItem.jenisBarangan} ${roofItem.kemasanWarna}`, '#334155')
    : '#334155';
  const floorColor = floorItem
    ? inferColor(`${floorItem.jenisBarangan} ${floorItem.kemasanWarna}`, '#9a5b25')
    : '#78716c';

  const wallLeft = shadeHex(wallColor, -15);
  const wallRight = shadeHex(wallColor, -42);
  const roofLight = shadeHex(roofColor, 18);
  const roofDark = shadeHex(roofColor, -22);

  // Normalize visual dimensions so model always fits nicely while reflecting aspect ratio
  const rawRatio = Math.min(Math.max(spec.panjang / Math.max(spec.lebar, 1), 0.55), 1.9);
  const L = 190 * Math.sqrt(rawRatio);
  const B = 190 / Math.sqrt(rawRatio);
  const stories = spec.kategori === 'ruangan' ? 1 : Math.min(Math.max(spec.bilanganTingkat || 1, 1), 3);
  const floorH = stories === 1 ? 105 : stories === 2 ? 78 : 62;
  const totalH = floorH * stories;

  let modelMarkup = '';

  if (spec.kategori === 'ruangan') {
    // 3D Isometric Cutaway Room
    const roomH = 145;
    // Floor slab
    modelMarkup += poly(
      [iso(cx, cy, 0, 0, 0), iso(cx, cy, L, 0, 0), iso(cx, cy, L, B, 0), iso(cx, cy, 0, B, 0)],
      floorColor,
      '#1e293b',
      1.5
    );
    // Floor thickness
    modelMarkup += poly(
      [iso(cx, cy, 0, B, 0), iso(cx, cy, L, B, 0), iso(cx, cy, L, B, -14), iso(cx, cy, 0, B, -14)],
      shadeHex(floorColor, -35)
    );
    modelMarkup += poly(
      [iso(cx, cy, L, 0, 0), iso(cx, cy, L, B, 0), iso(cx, cy, L, B, -14), iso(cx, cy, L, 0, -14)],
      shadeHex(floorColor, -55)
    );

    // Back-left wall (along y=0..B, x=0)
    modelMarkup += poly(
      [iso(cx, cy, 0, 0, 0), iso(cx, cy, 0, B, 0), iso(cx, cy, 0, B, roomH), iso(cx, cy, 0, 0, roomH)],
      wallLeft
    );
    // Back-right wall (along x=0..L, y=0)
    modelMarkup += poly(
      [iso(cx, cy, 0, 0, 0), iso(cx, cy, L, 0, 0), iso(cx, cy, L, 0, roomH), iso(cx, cy, 0, 0, roomH)],
      wallRight
    );

    // Window on back-right wall
    modelMarkup += poly(
      [
        iso(cx, cy, L * 0.28, 1, 45),
        iso(cx, cy, L * 0.72, 1, 45),
        iso(cx, cy, L * 0.72, 1, 110),
        iso(cx, cy, L * 0.28, 1, 110),
      ],
      '#38bdf8',
      '#0f172a',
      2
    );

    // 3D Sofa / Furniture block
    const sx = 28;
    const sy = 35;
    const sL = 88;
    const sB = 38;
    const sH = 28;
    modelMarkup += poly(
      [iso(cx, cy, sx, sy, sH), iso(cx, cy, sx + sL, sy, sH), iso(cx, cy, sx + sL, sy + sB, sH), iso(cx, cy, sx, sy + sB, sH)],
      '#cbd5e1'
    );
    modelMarkup += poly(
      [iso(cx, cy, sx, sy + sB, 0), iso(cx, cy, sx + sL, sy + sB, 0), iso(cx, cy, sx + sL, sy + sB, sH), iso(cx, cy, sx, sy + sB, sH)],
      '#94a3b8'
    );
    modelMarkup += poly(
      [iso(cx, cy, sx + sL, sy, 0), iso(cx, cy, sx + sL, sy + sB, 0), iso(cx, cy, sx + sL, sy + sB, sH), iso(cx, cy, sx + sL, sy, sH)],
      '#64748b'
    );
    // Coffee table
    modelMarkup += poly(
      [iso(cx, cy, 55, 95, 16), iso(cx, cy, 105, 95, 16), iso(cx, cy, 105, 130, 16), iso(cx, cy, 55, 130, 16)],
      '#b45309'
    );
  } else {
    // 3D Isometric House or Building
    // Lawn / Base Platform
    const pad = 34;
    modelMarkup += poly(
      [
        iso(cx, cy, -pad, -pad, 0),
        iso(cx, cy, L + pad, -pad, 0),
        iso(cx, cy, L + pad, B + pad, 0),
        iso(cx, cy, -pad, B + pad, 0),
      ],
      spec.kategori === 'bangunan' ? '#334155' : '#1e3a2f',
      '#0f172a',
      1.5
    );

    // Draw each floor stacked
    for (let s = 0; s < stories; s++) {
      const z0 = s * floorH;
      const z1 = (s + 1) * floorH;

      // Left-front wall (x=0..L, y=B)
      modelMarkup += poly(
        [iso(cx, cy, 0, B, z0), iso(cx, cy, L, B, z0), iso(cx, cy, L, B, z1), iso(cx, cy, 0, B, z1)],
        wallLeft
      );
      // Right-front wall (x=L, y=0..B)
      modelMarkup += poly(
        [iso(cx, cy, L, 0, z0), iso(cx, cy, L, B, z0), iso(cx, cy, L, B, z1), iso(cx, cy, L, 0, z1)],
        wallRight
      );

      // Floor divider band for multi-story
      if (s > 0) {
        modelMarkup += poly(
          [iso(cx, cy, 0, B, z0), iso(cx, cy, L, B, z0), iso(cx, cy, L, B, z0 + 6), iso(cx, cy, 0, B, z0 + 6)],
          '#475569'
        );
        modelMarkup += poly(
          [iso(cx, cy, L, 0, z0), iso(cx, cy, L, B, z0), iso(cx, cy, L, B, z0 + 6), iso(cx, cy, L, 0, z0 + 6)],
          '#334155'
        );
      }

      // Door on ground floor (left-front wall)
      if (s === 0) {
        modelMarkup += poly(
          [
            iso(cx, cy, L * 0.18, B + 0.5, z0),
            iso(cx, cy, L * 0.34, B + 0.5, z0),
            iso(cx, cy, L * 0.34, B + 0.5, z0 + floorH * 0.65),
            iso(cx, cy, L * 0.18, B + 0.5, z0 + floorH * 0.65),
          ],
          '#78350f',
          '#0f172a',
          1.5
        );
      } else {
        // Upper window instead of door
        modelMarkup += poly(
          [
            iso(cx, cy, L * 0.16, B + 0.5, z0 + floorH * 0.28),
            iso(cx, cy, L * 0.38, B + 0.5, z0 + floorH * 0.28),
            iso(cx, cy, L * 0.38, B + 0.5, z0 + floorH * 0.72),
            iso(cx, cy, L * 0.16, B + 0.5, z0 + floorH * 0.72),
          ],
          '#38bdf8',
          '#0f172a',
          1.5
        );
      }

      // Large window on left-front wall
      modelMarkup += poly(
        [
          iso(cx, cy, L * 0.52, B + 0.5, z0 + floorH * 0.28),
          iso(cx, cy, L * 0.84, B + 0.5, z0 + floorH * 0.28),
          iso(cx, cy, L * 0.84, B + 0.5, z0 + floorH * 0.74),
          iso(cx, cy, L * 0.52, B + 0.5, z0 + floorH * 0.74),
        ],
        spec.kategori === 'bangunan' ? '#0ea5e9' : '#7dd3fc',
        '#0f172a',
        1.5
      );

      // Side windows on right-front wall
      modelMarkup += poly(
        [
          iso(cx, cy, L + 0.5, B * 0.22, z0 + floorH * 0.3),
          iso(cx, cy, L + 0.5, B * 0.78, z0 + floorH * 0.3),
          iso(cx, cy, L + 0.5, B * 0.78, z0 + floorH * 0.72),
          iso(cx, cy, L + 0.5, B * 0.22, z0 + floorH * 0.72),
        ],
        '#38bdf8',
        '#0f172a',
        1.5
      );
    }

    // Roof
    const over = 14;
    if (spec.kategori === 'bangunan' || spec.gaya.toLowerCase().includes('minimalis')) {
      // Modern flat roof with parapet
      const rH = 14;
      modelMarkup += poly(
        [
          iso(cx, cy, -over, -over, totalH + rH),
          iso(cx, cy, L + over, -over, totalH + rH),
          iso(cx, cy, L + over, B + over, totalH + rH),
          iso(cx, cy, -over, B + over, totalH + rH),
        ],
        roofLight
      );
      modelMarkup += poly(
        [
          iso(cx, cy, -over, B + over, totalH),
          iso(cx, cy, L + over, B + over, totalH),
          iso(cx, cy, L + over, B + over, totalH + rH),
          iso(cx, cy, -over, B + over, totalH + rH),
        ],
        roofColor
      );
      modelMarkup += poly(
        [
          iso(cx, cy, L + over, -over, totalH),
          iso(cx, cy, L + over, B + over, totalH),
          iso(cx, cy, L + over, B + over, totalH + rH),
          iso(cx, cy, L + over, -over, totalH + rH),
        ],
        roofDark
      );
    } else {
      // Pitched Gable / Hip Roof
      const ridgeH = 62;
      const ridgeY = B / 2;
      const rStart = 20;
      const rEnd = L - 20;

      // Left-front roof slope
      modelMarkup += poly(
        [
          iso(cx, cy, -over, B + over, totalH),
          iso(cx, cy, L + over, B + over, totalH),
          iso(cx, cy, rEnd, ridgeY, totalH + ridgeH),
          iso(cx, cy, rStart, ridgeY, totalH + ridgeH),
        ],
        roofLight
      );
      // Right-front roof hip
      modelMarkup += poly(
        [
          iso(cx, cy, L + over, -over, totalH),
          iso(cx, cy, L + over, B + over, totalH),
          iso(cx, cy, rEnd, ridgeY, totalH + ridgeH),
        ],
        roofDark
      );
      // Back-top roof slope
      modelMarkup += poly(
        [
          iso(cx, cy, -over, -over, totalH),
          iso(cx, cy, L + over, -over, totalH),
          iso(cx, cy, rEnd, ridgeY, totalH + ridgeH),
          iso(cx, cy, rStart, ridgeY, totalH + ridgeH),
        ],
        roofColor
      );
    }
  }

  // Dimension labels on 3D model
  const [p1x, p1y] = iso(cx, cy, 0, B + 44, 0);
  const [p2x, p2y] = iso(cx, cy, L, B + 44, 0);
  const [w1x, w1y] = iso(cx, cy, L + 44, 0, 0);
  const [w2x, w2y] = iso(cx, cy, L + 44, B, 0);

  const specsCards = spec.bahagianList
    .slice(0, 5)
    .map((item, idx) => {
      const y = 175 + idx * 78;
      const swatch = inferColor(`${item.jenisBarangan} ${item.kemasanWarna}`, '#38bdf8');
      return `
        <g transform="translate(830, ${y})">
          <rect x="0" y="0" width="400" height="64" rx="10" fill="#0f172a" stroke="#1e293b" stroke-width="1.2"/>
          <rect x="14" y="16" width="10" height="32" rx="4" fill="${swatch}" stroke="#475569"/>
          <text x="36" y="26" fill="#38bdf8" font-family="monospace" font-size="12" font-weight="bold">${escapeXml(item.bahagian || `Bahagian ${idx + 1}`)}</text>
          <text x="36" y="46" fill="#f1f5f9" font-family="sans-serif" font-size="13">${escapeXml(item.jenisBarangan || '-')}${item.kemasanWarna ? ` · ${escapeXml(item.kemasanWarna)}` : ''}</text>
        </g>
      `;
    })
    .join('');

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="bgGrad" cx="38%" cy="50%" r="65%">
      <stop offset="0%" stop-color="#0f2942"/>
      <stop offset="100%" stop-color="#020617"/>
    </radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bgGrad)"/>

  <!-- Header -->
  <text x="48" y="54" fill="#38bdf8" font-family="monospace" font-size="13" font-weight="bold" letter-spacing="2">NIAGIX 3D PREVIEW · BENTUK MODEL BERDASARKAN SPESIFIKASI</text>
  <text x="48" y="92" fill="#f8fafc" font-family="sans-serif" font-size="28" font-weight="bold">${escapeXml(spec.namaProjek || 'Model NIAGIX')}</text>
  <text x="48" y="118" fill="#94a3b8" font-family="sans-serif" font-size="14">${escapeXml(spec.subKategori)} · ${escapeXml(spec.gaya)} · ${spec.panjang}×${spec.lebar}×${spec.tinggi} ${unit} (${area} ${areaUnit})</text>

  <!-- 3D Isometric Model -->
  ${modelMarkup}

  <!-- 3D Dimension Callouts -->
  <line x1="${p1x}" y1="${p1y}" x2="${p2x}" y2="${p2y}" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="${(p1x + p2x) / 2 - 20}" y="${(p1y + p2y) / 2 + 22}" fill="#fbbf24" font-family="monospace" font-size="13" font-weight="bold">Panjang: ${spec.panjang} ${unit}</text>

  <line x1="${w1x}" y1="${w1y}" x2="${w2x}" y2="${w2y}" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="${(w1x + w2x) / 2 + 12}" y="${(w1y + w2y) / 2 + 16}" fill="#fbbf24" font-family="monospace" font-size="13" font-weight="bold">Lebar: ${spec.lebar} ${unit}</text>

  <!-- Right Panel: Materials -->
  <text x="830" y="152" fill="#94a3b8" font-family="monospace" font-size="12" font-weight="bold" letter-spacing="1.5">BAHAN &amp; WARNA MODEL</text>
  ${specsCards}

  <!-- Footer Banner -->
  <rect x="48" y="646" width="1182" height="44" rx="10" fill="#0f172a" stroke="#334155"/>
  <text x="70" y="673" fill="#fbbf24" font-family="sans-serif" font-size="13" font-weight="bold">Pratonton 3D Demo — Untuk gambar fotorealistik AI sebenar, masukkan Google Gemini API Key anda di butang Tetapan.</text>
</svg>`.trim();

  const base64 = Buffer.from(svg, 'utf-8').toString('base64');
  return `data:image/svg+xml;base64,${base64}`;
}
