// Industrial PLC Function Icons matching FONG'S FC30EX / fong's 401.pdf program blocks
// Provides both crisp inline SVG (for HTML Main Step & Sub-Step UI) and Canvas 2D drawing (for the 3D Control Cabinet screen).

export const PLC_ICON_META = {
  start:      { color: '#22c55e', short: 'STR' },
  fill:       { color: '#38bdf8', short: 'FIL' },
  'pt-fill':  { color: '#14b8a6', short: 'PT'  },
  inject:     { color: '#f97316', short: 'INJ' },
  multidos:   { color: '#a855f7', short: 'DOS' },
  heat:       { color: '#ef4444', short: 'TMP' },
  runtime:    { color: '#60a5fa', short: 'RUN' },
  drain:      { color: '#64748b', short: 'DRN' },
  'ht-drain': { color: '#f43f5e', short: 'HTD' },
  sample:     { color: '#eab308', short: 'SMP' },
  ph:         { color: '#84cc16', short: 'pH'  },
  'sop-loop': { color: '#e11d48', short: 'SOP' },
  end:        { color: '#10b981', short: 'END' },
  // Sub-step icons
  'call-dt1': { color: '#f97316', short: 'DT1' },
  'call-pt':  { color: '#14b8a6', short: 'PT1' },
  ready:      { color: '#22c55e', short: 'RDY' },
  speed:      { color: '#ef4444', short: 'SPD' },
  mix:        { color: '#c084fc', short: 'MIX' },
  wait:       { color: '#94a3b8', short: 'WAI' },
  rinse:      { color: '#38bdf8', short: 'RNS' }
};

/**
 * Returns a crisp inline SVG string for HTML UI (Main Steps & Nested Sub-Steps).
 */
export function getPlcIconSvg(type, size = 18) {
  const stroke = 'currentColor';
  const paths = {
    start: `<polygon points="6,4 19,12 6,20" fill="${stroke}" />`,
    fill: `<path d="M12 3C12 3 6 10 6 14.5a6 6 0 0 0 12 0C18 10 12 3 12 3Z" fill="none" stroke="${stroke}" stroke-width="2" /><path d="M9 15h6" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`,
    'pt-fill': `<rect x="4" y="5" width="10" height="14" rx="2" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M14 12h6m-2-3 3 3-3 3" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    inject: `<path d="M7 4h10l-1.5 10h-7L7 4Z" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M12 14v6m-3-2 3 3 3-3" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    multidos: `<path d="M4 19h16M4 19V5" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/><path d="M5 18 Q13 17 19 6" fill="none" stroke="${stroke}" stroke-width="2.3" stroke-linecap="round"/>`,
    heat: `<path d="M10 14.2V5a2 2 0 1 1 4 0v9.2a4 4 0 1 1-4 0Z" fill="none" stroke="${stroke}" stroke-width="2"/><circle cx="12" cy="17" r="1.6" fill="${stroke}"/>`,
    runtime: `<circle cx="12" cy="12" r="8.5" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M12 7v5l3.5 2" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`,
    drain: `<rect x="5" y="4" width="14" height="9" rx="1.5" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M12 13v7m-3-2.5 3 3 3-3" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    'ht-drain': `<path d="M7 4c1 1.5-1 3 0 4.5M12 4c1 1.5-1 3 0 4.5M17 4c1 1.5-1 3 0 4.5" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/><path d="M12 12v8m-3.5-3 3.5 3.5 3.5-3.5" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    sample: `<circle cx="11" cy="11" r="6" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M15.8 15.8 20 20" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/>`,
    ph: `<rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke="${stroke}" stroke-width="1.8"/><text x="12" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="${stroke}" font-family="Arial,sans-serif">pH</text>`,
    'sop-loop': `<path d="M17 8A6.5 6.5 0 1 0 18.5 14" fill="none" stroke="${stroke}" stroke-width="2.1" stroke-linecap="round"/><polyline points="17 4 17 8.5 12.5 8.5" fill="none" stroke="${stroke}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`,
    end: `<rect x="5" y="5" width="14" height="14" rx="2" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M9 12.2 11.2 14.5 15.5 9.5" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    'call-dt1': `<path d="M6 5h12v9a6 6 0 0 1-12 0V5Z" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M9 9h6" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`,
    'call-pt': `<rect x="5" y="4" width="14" height="16" rx="2" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M8 10h8M8 14h5" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`,
    ready: `<circle cx="12" cy="12" r="8.5" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M8.5 12.2 11 14.8 16 9.2" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    speed: `<polygon points="12,4 20,19 4,19" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="14" r="2" fill="${stroke}"/>`,
    mix: `<circle cx="12" cy="12" r="3" fill="${stroke}"/><path d="M12 4v5M12 15v5M4 12h5M15 12h5" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`,
    wait: `<path d="M7 4h10M7 20h10M8 4v3.5l4 4.5-4 4.5V20M16 4v3.5L12 12l4 4.5V20" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
    rinse: `<path d="M5 10c2-2 4-2 6 0s4 2 6 0M5 15c2-2 4-2 6 0s4 2 6 0" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`
  };

  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${paths[type] || paths.runtime}</svg>`;
}

/**
 * Draws the matching crisp vector PLC icon directly onto the 3D FC30EX Control Cabinet HMI Canvas2D!
 */
export function drawPlcIconCanvas(ctx, type, x, y, size) {
  const meta = PLC_ICON_META[type] || PLC_ICON_META.runtime;
  ctx.save();

  // Rounded icon tile background
  const r = 10;
  ctx.fillStyle = meta.color;
  ctx.beginPath();
  ctx.roundRect(x, y, size, size, r);
  ctx.fill();

  ctx.strokeStyle = '#ffffff';
  ctx.fillStyle = '#ffffff';
  ctx.lineWidth = Math.max(2.2, size * 0.065);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const cx = x + size / 2;
  const cy = y + size / 2;
  const s = size * 0.30;

  switch (type) {
    case 'start':
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.6, cy - s);
      ctx.lineTo(cx + s, cy);
      ctx.lineTo(cx - s * 0.6, cy + s);
      ctx.closePath();
      ctx.fill();
      break;
    case 'fill':
    case 'pt-fill':
      ctx.beginPath();
      ctx.moveTo(cx, cy - s);
      ctx.quadraticCurveTo(cx + s * 1.1, cy + s * 0.2, cx, cy + s);
      ctx.quadraticCurveTo(cx - s * 1.1, cy + s * 0.2, cx, cy - s);
      ctx.stroke();
      break;
    case 'inject':
    case 'call-dt1':
      ctx.strokeRect(cx - s * 0.8, cy - s * 0.9, s * 1.6, s * 1.1);
      ctx.beginPath();
      ctx.moveTo(cx, cy + s * 0.2);
      ctx.lineTo(cx, cy + s * 1.0);
      ctx.moveTo(cx - s * 0.45, cy + s * 0.6);
      ctx.lineTo(cx, cy + s * 1.0);
      ctx.lineTo(cx + s * 0.45, cy + s * 0.6);
      ctx.stroke();
      break;
    case 'multidos':
      ctx.beginPath();
      ctx.moveTo(cx - s, cy - s);
      ctx.lineTo(cx - s, cy + s);
      ctx.lineTo(cx + s, cy + s);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.8, cy + s * 0.8);
      ctx.quadraticCurveTo(cx + s * 0.2, cy + s * 0.6, cx + s * 0.9, cy - s * 0.8);
      ctx.stroke();
      break;
    case 'heat':
      ctx.beginPath();
      ctx.moveTo(cx, cy - s);
      ctx.lineTo(cx, cy + s * 0.4);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy + s * 0.6, s * 0.42, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'drain':
    case 'ht-drain':
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.9, cy - s * 0.6);
      ctx.lineTo(cx + s * 0.9, cy - s * 0.6);
      ctx.moveTo(cx, cy - s * 0.6);
      ctx.lineTo(cx, cy + s * 0.95);
      ctx.moveTo(cx - s * 0.55, cy + s * 0.4);
      ctx.lineTo(cx, cy + s * 0.95);
      ctx.lineTo(cx + s * 0.55, cy + s * 0.4);
      ctx.stroke();
      break;
    case 'sample':
      ctx.beginPath();
      ctx.arc(cx - s * 0.2, cy - s * 0.2, s * 0.68, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + s * 0.3, cy + s * 0.3);
      ctx.lineTo(cx + s * 0.95, cy + s * 0.95);
      ctx.stroke();
      break;
    case 'ph':
      ctx.font = `bold ${Math.round(size * 0.42)}px Arial, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('pH', cx, cy + 1);
      break;
    case 'sop-loop':
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.85, 0.35, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + s * 0.85, cy - s * 0.8);
      ctx.lineTo(cx + s * 0.85, cy - s * 0.2);
      ctx.lineTo(cx + s * 0.25, cy - s * 0.2);
      ctx.stroke();
      break;
    case 'end':
    case 'ready':
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.75, cy);
      ctx.lineTo(cx - s * 0.15, cy + s * 0.65);
      ctx.lineTo(cx + s * 0.85, cy - s * 0.6);
      ctx.stroke();
      break;
    case 'speed':
      ctx.beginPath();
      ctx.moveTo(cx, cy - s);
      ctx.lineTo(cx + s, cy + s * 0.85);
      ctx.lineTo(cx - s, cy + s * 0.85);
      ctx.closePath();
      ctx.stroke();
      break;
    default:
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.85, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy - s * 0.45);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + s * 0.45, cy + s * 0.25);
      ctx.stroke();
      break;
  }

  ctx.restore();
}
