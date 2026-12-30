// Generador de assets SVG para los 5 expedientes (estilo dossier policial).
// Uso: node scripts/generarAssets.js
// Los rasgos se asignan de forma uniforme entre todos los retratos para no
// distinguir visualmente al culpable (RN-01 / RN-02).
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'assets');

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ---------- retratos ----------
const SKIN = [
  ['#e0c2a4', '#c39b77'],
  ['#d8b290', '#b88965'],
  ['#cfa382', '#ac7d5c'],
  ['#e6ccb1', '#cda887'],
  ['#c89a78', '#9f7052'],
  ['#dcc0a5', '#bd9574'],
  ['#d2aa8b', '#ae8162'],
  ['#e3c8ad', '#c7a282']
];
const HAIR = ['#2b2420', '#3d332d', '#4c3d31', '#5e5247', '#7d746b', '#9a938b', '#b8b1a6', '#332b26'];
const CLOTH = {
  coat: ['#eef1f2', '#dce3e6'],
  blazer: ['#3c4652', '#2e3741'],
  suit: ['#2f3338', '#23272b'],
  uniform: ['#d9e0e4', '#c2ccd2'],
  linen: ['#c8c2b5', '#ada697'],
  shirt: ['#d8d4cc', '#beb9ae'],
  cardigan: ['#78716a', '#605a54'],
  coveralls: ['#5b6a6b', '#475456'],
  apron: ['#7a6f63', '#61574d'],
  vest: ['#6b5f56', '#554b43']
};

function hairFront(style, color) {
  switch (style) {
    case 'bun':
      return `<circle cx="200" cy="74" r="26" fill="${color}"/>
        <path d="M138 166 C136 108 162 76 200 76 C238 76 264 108 262 166 C254 138 244 122 228 118 C214 134 186 134 172 118 C156 122 146 138 138 166 Z" fill="${color}"/>
        <path d="M158 118 C172 104 188 98 200 98 C212 98 228 104 242 118 C230 112 214 108 200 108 C186 108 170 112 158 118 Z" fill="#000" opacity="0.13"/>`;
    case 'long':
      return `<path d="M134 168 C130 106 158 70 200 70 C242 70 270 106 266 168 L274 314 L246 314 L244 196 C236 150 224 130 200 130 C176 130 164 150 156 196 L154 314 L126 314 Z" fill="${color}"/>
        <path d="M150 132 C166 106 184 98 200 98 C216 98 234 106 250 132 C234 118 216 112 200 112 C184 112 166 118 150 132 Z" fill="#000" opacity="0.12"/>`;
    case 'bob':
      return `<path d="M136 170 C134 110 160 76 200 76 C240 76 266 110 264 170 L260 232 L242 232 L246 188 C240 146 224 126 200 126 C176 126 160 146 154 188 L158 232 L140 232 Z" fill="${color}"/>`;
    case 'ponytail':
      return `<path d="M254 140 C282 146 290 190 278 238 C272 262 258 272 248 266 C260 240 264 198 250 168 Z" fill="${color}"/>
        <path d="M140 164 C138 114 160 78 200 76 C240 78 262 114 260 164 C252 140 242 126 230 120 C218 140 182 140 170 120 C158 126 148 140 140 164 Z" fill="${color}"/>`;
    case 'parted':
      return `<path d="M140 166 C138 112 162 80 200 78 C238 80 262 112 260 166 C252 140 242 126 230 122 C216 140 186 144 168 126 C156 132 146 146 140 166 Z" fill="${color}"/>
        <path d="M168 126 C178 100 196 90 224 100 C210 102 196 112 186 132 Z" fill="#000" opacity="0.14"/>`;
    case 'receding':
      return `<path d="M142 162 C140 116 162 84 200 82 C238 84 260 116 258 162 C252 142 244 130 232 126 C216 108 184 108 168 126 C156 130 148 142 142 162 Z" fill="${color}"/>
        <path d="M170 112 C184 96 216 96 230 112 C216 104 184 104 170 112 Z" fill="#000" opacity="0.15"/>`;
    case 'grayShort':
      return `<path d="M140 164 C138 114 160 80 200 78 C240 80 262 114 260 164 C252 142 242 128 230 124 C216 138 184 138 170 124 C158 128 148 142 140 164 Z" fill="${color}"/>
        <path d="M152 138 C162 112 182 100 200 98 C218 100 238 112 248 138 C232 120 218 114 200 114 C182 114 168 120 152 138 Z" fill="#e8e3da" opacity="0.45"/>`;
    case 'grayBun':
      return `<circle cx="200" cy="74" r="24" fill="${color}"/><circle cx="196" cy="70" r="15" fill="#dcd6cc" opacity="0.5"/>
        <path d="M138 166 C136 108 162 78 200 76 C238 78 264 108 262 166 C252 138 240 120 226 118 C212 134 188 134 174 118 C160 120 148 138 138 166 Z" fill="${color}"/>
        <path d="M156 126 C170 104 186 96 200 96 C214 96 230 104 244 126 C228 112 214 108 200 108 C186 108 172 112 156 126 Z" fill="#e8e3da" opacity="0.45"/>`;
    case 'wavy':
      return `<path d="M136 174 C130 112 158 74 200 74 C242 74 270 112 264 174 C256 150 248 136 236 128 C228 144 216 148 200 148 C184 148 172 144 164 128 C152 136 144 150 136 174 Z" fill="${color}"/>
        <path d="M152 132 Q172 108 200 116 Q228 108 248 132" stroke="#000" stroke-opacity="0.12" stroke-width="4" fill="none"/>`;
    default: // short
      return `<path d="M140 166 C138 114 158 80 200 78 C242 80 262 114 260 166 C254 140 244 126 232 120 C222 140 212 146 200 146 C188 146 178 140 168 120 C156 126 146 140 140 166 Z" fill="${color}"/>
        <path d="M158 124 C170 108 186 100 200 100 C214 100 230 108 242 124 C230 114 214 108 200 108 C186 108 170 114 158 124 Z" fill="#000" opacity="0.14"/>`;
  }
}

function clothing(kind, fill, dark) {
  switch (kind) {
    case 'coat':
      return `<path d="M76 382 C100 316 148 298 200 296 C252 298 300 316 324 382 Z" fill="${fill}"/>
        <path d="M200 296 L174 382 L200 348 L226 382 Z" fill="${dark}"/>
        <path d="M170 302 L200 346 L230 302" fill="none" stroke="#c5cfd4" stroke-width="1.2"/>
        <path d="M200 320 L200 382" stroke="#c5cfd4" stroke-width="1.2"/>
        <rect x="238" y="340" width="28" height="24" rx="2" fill="${dark}" opacity="0.7"/>`;
    case 'uniform':
      return `<path d="M76 382 C102 318 150 300 200 298 C250 300 298 318 324 382 Z" fill="${fill}"/>
        <path d="M200 298 L186 382 L214 382 Z" fill="${dark}"/>
        <path d="M178 302 L200 332 L222 302" fill="none" stroke="#9fadb5" stroke-width="1.5"/>
        <path d="M154 330 L246 330" stroke="#9fadb5" stroke-width="1"/>`;
    case 'apron':
      return `<path d="M82 382 C104 322 150 302 200 300 C250 302 296 322 318 382 Z" fill="${dark}"/>
        <path d="M156 306 L156 382 L244 382 L244 306 Z" fill="${fill}"/>
        <path d="M156 306 C172 320 228 320 244 306" fill="none" stroke="#8c8378" stroke-width="1.2"/>
        <path d="M164 348 L236 348" stroke="#8c8378" stroke-width="1"/>`;
    case 'suit':
      return `<path d="M76 382 C102 316 150 298 200 296 C250 298 298 316 324 382 Z" fill="${fill}"/>
        <path d="M166 300 L200 368 L234 300 L214 300 L200 328 L186 300 Z" fill="#ebe7df"/>
        <path d="M200 328 L192 382 L208 382 Z" fill="#7c3b3b"/>
        <path d="M166 300 L188 382 M234 300 L212 382" stroke="${dark}" stroke-width="2" fill="none"/>`;
    default:
      return `<path d="M76 382 C102 316 150 298 200 296 C250 298 298 316 324 382 Z" fill="${fill}"/>
        <path d="M200 296 L182 382 L218 382 Z" fill="${dark}"/>
        <path d="M178 302 L200 334 L222 302" fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="1.2"/>
        <path d="M200 336 L200 382" stroke="#000" stroke-opacity="0.18" stroke-width="1"/>`;
  }
}

function portrait(p, opts) {
  const idx = opts.index;
  const skin = SKIN[idx % SKIN.length];
  const hairColor = HAIR[(idx * 3 + 1) % HAIR.length];
  const [fill, dark] = CLOTH[opts.cloth] || CLOTH.shirt;
  const bgA = opts.bg[0], bgB = opts.bg[1];
  const glasses = opts.glasses;
  const beard = opts.beard;
  const wrinkles = opts.age >= 48;
  const id = `p${opts.key}`;
  const hair = hairFront(opts.hair, hairColor);
  const labelLines = opts.labelLines || [];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">
  <defs>
    <linearGradient id="bg${id}" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0%" stop-color="${bgA}"/><stop offset="100%" stop-color="${bgB}"/></linearGradient>
    <linearGradient id="sk${id}" x1="0.3" y1="0" x2="0.8" y2="1"><stop offset="0%" stop-color="${skin[0]}"/><stop offset="100%" stop-color="${skin[1]}"/></linearGradient>
    <radialGradient id="cl${id}" cx="35%" cy="46%" r="20%"><stop offset="0%" stop-color="#c4887e" stop-opacity="0.22"/><stop offset="100%" stop-color="#c4887e" stop-opacity="0"/></radialGradient>
    <radialGradient id="cr${id}" cx="65%" cy="46%" r="20%"><stop offset="0%" stop-color="#c4887e" stop-opacity="0.22"/><stop offset="100%" stop-color="#c4887e" stop-opacity="0"/></radialGradient>
    <filter id="sf${id}"><feDropShadow dx="0" dy="1.5" stdDeviation="1.4" flood-color="#000" flood-opacity="0.12"/></filter>
    <style>.lb{font-family:Georgia,'Times New Roman',serif;fill:#5a5650}.sb{font-family:Georgia,'Times New Roman',serif;fill:#6a665f}</style>
  </defs>
  <rect width="400" height="500" fill="url(#bg${id})"/>
  <rect x="18" y="18" width="364" height="464" fill="#ece7de" stroke="#a9a49a" stroke-width="2"/>
  <rect x="40" y="40" width="320" height="340" fill="#dcd6cb" stroke="#b8b2a8" stroke-width="1"/>
  <line x1="40" y1="362" x2="360" y2="362" stroke="#c6c0b5" stroke-width="1"/>
  <g filter="url(#sf${id})">${clothing(opts.cloth, fill, dark)}</g>
  <path d="M182 266 L178 310 C188 320 212 320 222 310 L218 266 Z" fill="url(#sk${id})"/>
  <path d="M182 270 C190 284 210 284 218 270 L218 290 C210 300 190 300 182 290 Z" fill="#9c725b" opacity="0.3"/>
  <ellipse cx="140" cy="176" rx="9" ry="15" fill="${skin[0]}"/>
  <ellipse cx="260" cy="176" rx="9" ry="15" fill="${skin[1]}"/>
  <g filter="url(#sf${id})"><path d="M142 158 C142 106 168 78 200 78 C232 78 258 106 258 158 C258 210 242 254 200 272 C158 254 142 210 142 158 Z" fill="url(#sk${id})"/></g>
  <path d="M142 214 C156 248 178 264 200 270 C222 264 244 248 258 214 C246 248 224 264 200 270 C176 264 154 248 142 214 Z" fill="#a1765e" opacity="0.2"/>
  <ellipse cx="170" cy="192" rx="22" ry="14" fill="url(#cl${id})"/><ellipse cx="230" cy="192" rx="22" ry="14" fill="url(#cr${id})"/>
  ${hair}
  <path d="M160 156 Q178 146 194 152" stroke="${hairColor}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M206 152 Q222 146 240 156" stroke="${hairColor}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M164 178 Q178 170 192 178 Q178 184 164 178 Z" fill="#f2efec" stroke="#5a5552" stroke-width="1.2"/>
  <circle cx="179" cy="177.5" r="4.3" fill="${opts.eye || '#5b4638'}"/><circle cx="179" cy="177.5" r="2.7" fill="#35281f"/><circle cx="180.7" cy="175.9" r="1.3" fill="#fff" opacity="0.9"/>
  <path d="M208 178 Q222 170 236 178 Q222 184 208 178 Z" fill="#f2efec" stroke="#5a5552" stroke-width="1.2"/>
  <circle cx="223" cy="177.5" r="4.3" fill="${opts.eye || '#5b4638'}"/><circle cx="223" cy="177.5" r="2.7" fill="#35281f"/><circle cx="224.7" cy="175.9" r="1.3" fill="#fff" opacity="0.9"/>
  <path d="M198 154 L196 172 L190 200" fill="none" stroke="#ae866f" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M190 200 Q196 206 200 207 Q205 206 210 200" fill="none" stroke="#9e7661" stroke-width="1.9" stroke-linecap="round"/>
  ${beard === 'mustache' ? '<path d="M182 224 Q200 216 218 224 Q200 230 182 224 Z" fill="' + hairColor + '" opacity="0.85"/>' : ''}
  ${beard === 'full' ? '<path d="M156 206 C160 244 178 276 200 282 C222 276 240 244 244 206 C236 236 222 248 200 248 C178 248 164 236 156 206 Z" fill="' + hairColor + '" opacity="0.78"/>' : ''}
  <path d="M184 232 Q200 240 216 232" fill="none" stroke="#9a6f64" stroke-width="1.8" stroke-linecap="round"/>
  ${wrinkles ? '<path d="M160 212 Q156 198 158 186 M240 212 Q244 198 242 186 M184 148 Q200 144 216 148" stroke="#a5826e" stroke-width="1" fill="none" opacity="0.55"/>' : ''}
  ${glasses === 'round' ? '<g fill="none" stroke="#4b4844" stroke-width="2"><circle cx="178" cy="178" r="17"/><circle cx="222" cy="178" r="17"/><path d="M195 176 Q200 173 205 176 M161 176 L146 172 M239 176 L254 172"/></g>' : ''}
  ${glasses === 'rect' ? '<g fill="none" stroke="#4b4844" stroke-width="2"><rect x="159" y="164" width="38" height="27" rx="4"/><rect x="203" y="164" width="38" height="27" rx="4"/><path d="M197 175 L203 175 M159 172 L144 169 M241 172 L256 169"/></g>' : ''}
  <text x="200" y="410" class="lb" font-size="13" text-anchor="middle" letter-spacing="2">ARCHIVO POLICIAL</text>
  ${labelLines.map((l, i) => `<text x="200" y="${436 + i * 22}" class="lb" font-size="${i === 0 ? 17 : 12}" text-anchor="middle" font-weight="${i === 0 ? 700 : 400}">${esc(l)}</text>`).join('\n  ')}
</svg>
`;
}

// ---------- croquis de escena ----------
function scene(cfg) {
  const W = 900, H = 620;
  const rooms = cfg.rooms.map((r) => `
  <rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" class="room"/>
  <text x="${r.x + r.w / 2}" y="${r.y + r.h / 2 - (r.sub ? 4 : 0)}" class="label" font-size="${r.fs || 13}" text-anchor="middle">${esc(r.t)}</text>
  ${r.sub ? `<text x="${r.x + r.w / 2}" y="${r.y + r.h / 2 + 14}" class="small" text-anchor="middle">${esc(r.sub)}</text>` : ''}`).join('');
  const marks = cfg.marks.map((m) => `
  <circle cx="${m.x}" cy="${m.y}" r="10" class="mark"/><text x="${m.x}" y="${m.y + 4}" class="markt" text-anchor="middle">${m.l}</text>`).join('');
  const legend = cfg.marks.map((m, i) => `<text x="${60 + (i % 2) * 410}" y="${572 + Math.floor(i / 2) * 17}" class="small">${m.l}: ${esc(m.d)}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs><style>
    .title{font-family:Georgia,'Times New Roman',serif;fill:#3f3c37;font-weight:700}
    .label{font-family:Georgia,'Times New Roman',serif;fill:#4f4b45}
    .small{font-family:Georgia,'Times New Roman',serif;fill:#5a5650;font-size:12px}
    .room{fill:#f4f1ea;stroke:#6d6860;stroke-width:2}
    .area{fill:none;stroke:#6d6860;stroke-width:2}
    .mark{fill:none;stroke:#8b3a3a;stroke-width:2}
    .markt{font-family:Georgia,'Times New Roman',serif;fill:#8b3a3a;font-size:11px;font-weight:700}
  </style></defs>
  <rect width="${W}" height="${H}" fill="#ddd8ce"/>
  <rect x="18" y="18" width="864" height="584" fill="#efece5" stroke="#8a857d" stroke-width="2"/>
  <text x="450" y="48" class="title" font-size="21" text-anchor="middle">${esc(cfg.title)}</text>
  <text x="450" y="68" class="small" text-anchor="middle">${esc(cfg.subtitle)}</text>
  <rect x="60" y="90" width="780" height="440" class="area"/>
  ${rooms}
  ${cfg.extra || ''}
  ${marks}
  ${legend}
  <text x="60" y="608" class="small">${esc(cfg.foot)}</text>
</svg>
`;
}

// ---------- evidencias (registro de accesos / objeto) ----------
function accessSheet(cfg) {
  const rows = cfg.rows.map((r, i) => `
  <rect x="60" y="${162 + i * 29}" width="780" height="28" fill="${i % 2 ? '#f2eee6' : '#f8f5ef'}" stroke="#d5cfc3" stroke-width="1"/>
  <text x="76" y="${180 + i * 29}" class="mono">${esc(r[0])}</text>
  <text x="200" y="${180 + i * 29}" class="mono">${esc(r[1])}</text>
  <text x="330" y="${180 + i * 29}" class="txt">${esc(r[2])}</text>`).join('');
  const h = Math.max(380, 190 + cfg.rows.length * 29 + 60);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${h}" viewBox="0 0 900 ${h}">
  <defs><style>
    .title{font-family:Georgia,'Times New Roman',serif;fill:#3f3c37;font-weight:700}
    .small{font-family:Georgia,'Times New Roman',serif;fill:#5a5650;font-size:12px}
    .mono{font-family:'Courier New',monospace;fill:#3f3c37;font-size:13px}
    .txt{font-family:Georgia,'Times New Roman',serif;fill:#4f4b45;font-size:13px}
  </style></defs>
  <rect width="900" height="${h}" fill="#ddd8ce"/>
  <rect x="18" y="18" width="864" height="${h - 36}" fill="#efece5" stroke="#8a857d" stroke-width="2"/>
  <text x="450" y="52" class="title" font-size="20" text-anchor="middle">${esc(cfg.title)}</text>
  <text x="450" y="72" class="small" text-anchor="middle">${esc(cfg.subtitle)}</text>
  <rect x="60" y="115" width="780" height="34" fill="#dcd6ca" stroke="#8a857d" stroke-width="1.5"/>
  <text x="76" y="137" class="title" font-size="13">HORA (SERVIDOR)</text>
  <text x="200" y="137" class="title" font-size="13">CREDENCIAL / FUENTE</text>
  <text x="330" y="137" class="title" font-size="13">EVENTO REGISTRADO</text>
  ${rows}
  <text x="60" y="${h - 38}" class="small">${esc(cfg.foot)}</text>
</svg>
`;
}

function objectSheet(cfg) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="620" viewBox="0 0 900 620">
  <defs>
    <linearGradient id="bronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#b8925e"/><stop offset="55%" stop-color="#8a663c"/><stop offset="100%" stop-color="#5e4427"/></linearGradient>
    <style>
      .title{font-family:Georgia,'Times New Roman',serif;fill:#3f3c37;font-weight:700}
      .small{font-family:Georgia,'Times New Roman',serif;fill:#5a5650;font-size:12px}
      .mono{font-family:'Courier New',monospace;fill:#4f4b45;font-size:13px}
    </style>
  </defs>
  <rect width="900" height="620" fill="#ddd8ce"/>
  <rect x="18" y="18" width="864" height="584" fill="#efece5" stroke="#8a857d" stroke-width="2"/>
  <text x="450" y="52" class="title" font-size="20" text-anchor="middle">${esc(cfg.title)}</text>
  <text x="450" y="72" class="small" text-anchor="middle">${esc(cfg.subtitle)}</text>
  <rect x="60" y="95" width="780" height="400" fill="#e6e0d5" stroke="#b8b1a4" stroke-width="1.5"/>
  <g stroke="#9a9388" stroke-width="1" opacity="0.6">
    <line x1="110" y1="120" x2="110" y2="470"/><line x1="210" y1="120" x2="210" y2="470"/>
    <line x1="310" y1="120" x2="310" y2="470"/><line x1="410" y1="120" x2="410" y2="470"/>
    <line x1="510" y1="120" x2="510" y2="470"/><line x1="610" y1="120" x2="610" y2="470"/>
    <line x1="710" y1="120" x2="710" y2="470"/><line x1="790" y1="120" x2="790" y2="470"/>
  </g>
  <ellipse cx="450" cy="420" rx="180" ry="26" fill="#000" opacity="0.12"/>
  <path d="M330 300 L360 225 L540 225 L570 300 L555 370 L345 370 Z" fill="url(#bronze)" stroke="#5a4025" stroke-width="2"/>
  <rect x="340" y="215" width="220" height="26" rx="6" fill="#9c7849" stroke="#5a4025" stroke-width="2"/>
  <path d="M355 260 L545 260 M350 330 L550 330" stroke="#d4b384" stroke-width="2" opacity="0.35"/>
  <circle cx="450" cy="296" r="18" fill="#6f4e2d" stroke="#d4b384" stroke-width="1.5" opacity="0.8"/>
  <path d="M470 250 Q505 268 522 298 Q505 328 475 338" fill="none" stroke="#7b1f1f" stroke-width="8" opacity="0.55" stroke-linecap="round"/>
  <rect x="585" y="360" width="120" height="50" fill="#f4f1ea" stroke="#8a857d" stroke-width="1"/>
  <text x="645" y="382" class="small" text-anchor="middle">ESCALA</text>
  <line x1="600" y1="396" x2="690" y2="396" stroke="#4f4b45" stroke-width="2"/>
  <line x1="600" y1="391" x2="600" y2="401" stroke="#4f4b45" stroke-width="2"/>
  <line x1="690" y1="391" x2="690" y2="401" stroke="#4f4b45" stroke-width="2"/>
  <text x="645" y="409" class="small" text-anchor="middle">10 cm</text>
  <text x="60" y="535" class="mono">${esc(cfg.note1)}</text>
  <text x="60" y="558" class="small">${esc(cfg.note2)}</text>
  <text x="60" y="580" class="small">Fotografia de evidencia · sin identificacion de autor · archivo de laboratorio</text>
</svg>
`;
}

function write(rel, content) {
  const full = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
}

// ---------------------------------------------------------------
// PERSONAS (indice global para repartir rasgos de forma pareja)
// ---------------------------------------------------------------
const CASES = [
  {
    key: 'exp-clinica-santa-iris',
    bg: ['#d8d3c9', '#c5beb1'],
    code: 'EXP-2026-087-CSI',
    title: 'CLINICA SANTA IRIS — CROQUIS DE ESCENA (2 PISOS)',
    subtitle: 'Expediente EXP-2026-087-CSI · Escena principal: Oficina de Archivo (Planta Alta)',
    foot: 'Desfase horario del reloj del pasillo de planta alta a verificar con el servidor de accesos (E-13).',
    people: [
      { file: 'victima.svg', apellido: 'MOLINA, ADRIANA', role: 'VICTIMA', age: 46, hair: 'long', cloth: 'blazer', glasses: 'rect', eye: '#4b3a2f' },
      { file: 'sospechoso1.svg', apellido: 'RIOS, MARCELO', role: 'SOSPECHOSO — S1', age: 38, hair: 'short', cloth: 'coat', beard: 'mustache' },
      { file: 'sospechoso2.svg', apellido: 'BENITEZ, NOELIA', role: 'SOSPECHOSO — S2', age: 31, hair: 'ponytail', cloth: 'uniform' },
      { file: 'sospechoso3.svg', apellido: 'VERA, FACUNDO', role: 'SOSPECHOSO — S3', age: 29, hair: 'short', cloth: 'coveralls' },
      { file: 'sospechoso4.svg', apellido: 'SOTO, GRACIELA', role: 'SOSPECHOSO — S4', age: 52, hair: 'bob', cloth: 'suit', glasses: 'round', eye: '#4d5b52' },
      { file: 'sospechoso5.svg', apellido: 'FERRER, DAMIN', role: 'SOSPECHOSO — S5', age: 44, hair: 'receding', cloth: 'coveralls', beard: 'full' }
    ],
    scene: {
      rooms: [
        { x: 60, y: 100, w: 170, h: 120, t: 'RECEPCION', sub: 'mostrador / caja' },
        { x: 230, y: 100, w: 140, h: 120, t: 'CONSULTORIO 1', sub: 'guardia medica' },
        { x: 370, y: 100, w: 110, h: 120, t: 'FARMACIA', sub: 'interna' },
        { x: 60, y: 220, w: 170, h: 120, t: 'SALA DE ESPERA' },
        { x: 230, y: 220, w: 140, h: 120, t: 'PASILLO / GUARDIA' },
        { x: 370, y: 220, w: 110, h: 120, t: 'ESCALERA', sub: 'a Planta Alta' },
        { x: 60, y: 340, w: 240, h: 190, t: 'PASILLO POSTERIOR', sub: 'acceso a lavanderia' },
        { x: 300, y: 340, w: 180, h: 110, t: 'LAVANDERIA / DEPOSITO' },
        { x: 300, y: 450, w: 180, h: 80, t: 'ENTRADA TRASERA', sub: 'control electronico' },
        { x: 500, y: 100, w: 180, h: 170, t: 'OFICINA / ARCHIVO', sub: '(escena principal)' },
        { x: 680, y: 100, w: 90, h: 170, t: 'SALA DE REUNIONES' },
        { x: 770, y: 100, w: 70, h: 170, t: 'BANO' },
        { x: 500, y: 270, w: 180, h: 100, t: 'PASILLO PA', sub: 'reloj de pared' },
        { x: 680, y: 270, w: 90, h: 100, t: 'ESCALERA', sub: 'desde PB' },
        { x: 770, y: 270, w: 70, h: 100, t: 'ARCHIVO SECUND.' },
        { x: 500, y: 370, w: 340, h: 160, t: 'ADMINISTRACION / COPIADORA' }
      ],
      marks: [
        { l: 'A', x: 545, y: 175, d: 'escritorio · sobre de arqueo' },
        { l: 'B', x: 540, y: 250, d: 'ubicacion de la victima' },
        { l: 'C', x: 620, y: 300, d: 'boton azul en pasillo PA' },
        { l: 'D', x: 380, y: 400, d: 'lavanderia · prenda y residuos' }
      ]
    },
    evidencia: accessSheet({
      title: 'REGISTRO ELECTRONICO DE ACCESOS — CLINICA SANTA IRIS',
      subtitle: 'Servidor sincronizado · hora sin desfase ·Exp. EXP-2026-087-CSI',
      rows: [
        ['20:31', 'VISITANTE', 'Ingreso G. Soto por puerta principal'],
        ['21:08', 'VISITANTE', 'Egreso G. Soto por puerta principal'],
        ['21:36', 'S2', 'Abre Archivo Secundario PA'],
        ['21:44', 'S2', 'Abre estacion de enfermeria PB'],
        ['22:04', 'S5', 'Abre entrada trasera'],
        ['22:08', 'S5', 'Abre Oficina/Archivo PA'],
        ['22:18', 'S5', 'Cierra Oficina/Archivo PA'],
        ['22:26', 'S3', 'Abre Oficina/Archivo PA'],
        ['22:31', 'S3', 'Cierra Oficina/Archivo PA'],
        ['22:34', 'S2', 'Abre Oficina/Archivo PA'],
        ['22:43', 'S1', 'Abre Farmacia PB'],
        ['22:44', 'S2', 'Cierra Oficina/Archivo PA'],
        ['22:46', 'S2', 'Abre estacion de enfermeria PB'],
        ['22:50', 'S5', 'Egreso entrada trasera'],
        ['23:14', 'S1', 'Abre acceso pasillo PA']
      ],
      foot: 'E-04 · El reloj de pared del pasillo PA se encuentra 7 minutos atrasado (E-13).'
    })
  },
  {
    key: 'exp-hotel-mirador',
    bg: ['#dcd4c8', '#c6bcae'],
    code: 'EXP-2026-214-HM',
    title: 'HOTEL MIRADOR — HABITACION 214 Y AREAS DE SERVICIO',
    subtitle: 'Expediente EXP-2026-214-HM · Plano de la habitacion, pasillo 2º piso y recepcion',
    foot: 'Registro de cerradura electronica sincronizado con el servidor del hotel (E-04).',
    people: [
      { file: 'victima.svg', apellido: 'SALCEDO, MARTIN', role: 'VICTIMA', age: 42, hair: 'parted', cloth: 'shirt' },
      { file: 'sospechoso1.svg', apellido: 'NUNEZ, VALERIA', role: 'SOSPECHOSO — S1', age: 39, hair: 'wavy', cloth: 'blazer', glasses: 'rect' },
      { file: 'sospechoso2.svg', apellido: 'PAREDES, DIEGO', role: 'SOSPECHOSO — S2', age: 34, hair: 'short', cloth: 'suit' },
      { file: 'sospechoso3.svg', apellido: 'FERRER, LUCIA', role: 'SOSPECHOSO — S3', age: 28, hair: 'bun', cloth: 'uniform' },
      { file: 'sospechoso4.svg', apellido: 'HERRERA, JULIAN', role: 'SOSPECHOSO — S4', age: 45, hair: 'receding', cloth: 'coveralls', beard: 'mustache' },
      { file: 'sospechoso5.svg', apellido: 'ALCON, FEDERICO', role: 'SOSPECHOSO — S5', age: 46, hair: 'grayShort', cloth: 'suit', glasses: 'round' }
    ],
    scene: {
      rooms: [
        { x: 60, y: 100, w: 240, h: 170, t: 'HABITACION 214', sub: '(escena principal)' },
        { x: 300, y: 100, w: 110, h: 170, t: 'BANO' },
        { x: 60, y: 270, w: 350, h: 90, t: 'BALCON', sub: 'pestillo interno abierto' },
        { x: 60, y: 360, w: 350, h: 170, t: 'PASILLO 2º PISO', sub: 'camara de pasillo' },
        { x: 410, y: 100, w: 120, h: 140, t: 'HAB. 216' },
        { x: 530, y: 100, w: 120, h: 140, t: 'HAB. 217' },
        { x: 650, y: 100, w: 150, h: 140, t: 'ASCENSOR' },
        { x: 410, y: 240, w: 390, h: 110, t: 'ESCALERA DE SERVICIO', sub: 'acceso a deposito' },
        { x: 410, y: 350, w: 390, h: 180, t: 'BAR / AREA DE SERVICIO', sub: 'planta baja' },
        { x: 790, y: 100, w: 50, h: 140, t: '308', sub: '3º piso' }
      ],
      extra: `<rect x="85" y="140" width="90" height="45" fill="#d6d1c7" stroke="#7a766f" stroke-width="1.5"/><text x="130" y="167" class="small" text-anchor="middle">escritorio</text>
        <rect x="205" y="130" width="75" height="100" fill="#dcd6cb" stroke="#7a766f" stroke-width="1.5"/><text x="242" y="185" class="small" text-anchor="middle">cama</text>`,
      marks: [
        { l: 'A', x: 130, y: 162, d: 'escritorio · taza y botella' },
        { l: 'B', x: 235, y: 300, d: 'puerta balcon' },
        { l: 'C', x: 175, y: 215, d: 'ubicacion de la victima' }
      ]
    },
    evidencia: accessSheet({
      title: 'REGISTRO DE ACCESOS — HABITACION 214 / HOTEL MIRADOR',
      subtitle: 'Cerradura electronica · hora del servidor · Exp. EXP-2026-214-HM',
      rows: [
        ['22:15', 'HUESPED 214', 'Apertura · registra pedido de agua'],
        ['22:22', 'TARJETA MAESTRA', 'Apertura · housekeeping'],
        ['22:34', 'TARJETA MAESTRA', 'Cierre · housekeeping'],
        ['22:49', 'CAMARA 2º PISO', 'V. Nunez frente a puerta 214, sin ingreso'],
        ['23:38', 'CAMARA 2º PISO', 'Figura con gorra por escalera de servicio'],
        ['00:07', 'RECEPCION', 'Llamada a extension 214 sin respuesta'],
        ['07:20', 'TARJETA MAESTRA', 'Ingreso de limpieza · hallazgo']
      ],
      foot: 'E-04 / E-05 · Camara de mostrador y bitacora de caja: E-12 / E-15.'
    })
  },
  {
    key: 'exp-mansion-el-olivar',
    bg: ['#dbd4c7', '#c3baaa'],
    code: 'EXP-2026-032-MEO',
    title: 'MANSION EL OLIVAR — CROQUIS DE ESCENA (2 PISOS)',
    subtitle: 'Expediente EXP-2026-032-MEO · Escena principal: escalera interna y hall',
    foot: 'Porton de servicio con traba manual por dentro; sin signos de ingreso forzado.',
    people: [
      { file: 'victima.svg', apellido: 'DEL OLMO, HERNAN', role: 'VICTIMA', age: 58, hair: 'grayShort', cloth: 'suit' },
      { file: 'sospechoso1.svg', apellido: 'DEL OLMO, LUCAS', role: 'SOSPECHOSO — S1', age: 34, hair: 'short', cloth: 'cardigan' },
      { file: 'sospechoso2.svg', apellido: 'QUIROGA, MATIAS', role: 'SOSPECHOSO — S2', age: 45, hair: 'parted', cloth: 'suit', eye: '#4d5b52' },
      { file: 'sospechoso3.svg', apellido: 'LAGOS, ELENA', role: 'SOSPECHOSO — S3', age: 49, hair: 'grayBun', cloth: 'apron' },
      { file: 'sospechoso4.svg', apellido: 'MENDEZ, TOMAS', role: 'SOSPECHOSO — S4', age: 27, hair: 'wavy', cloth: 'uniform' },
      { file: 'sospechoso5.svg', apellido: 'PAREDES, SOFIA', role: 'SOSPECHOSO — S5', age: 30, hair: 'bun', cloth: 'apron', glasses: 'round' }
    ],
    scene: {
      rooms: [
        { x: 60, y: 100, w: 150, h: 120, t: 'HALL DE ENTRADA' },
        { x: 210, y: 100, w: 160, h: 120, t: 'BIBLIOTECA / ESCALERA' },
        { x: 370, y: 100, w: 100, h: 120, t: 'BANO VISITAS' },
        { x: 60, y: 220, w: 240, h: 140, t: 'COMEDOR', sub: 'mesa servida · copa volcada' },
        { x: 300, y: 220, w: 170, h: 140, t: 'COCINA' },
        { x: 60, y: 360, w: 240, h: 170, t: 'GALERIA / ESTAR' },
        { x: 300, y: 360, w: 170, h: 170, t: 'PATIO INTERNO', sub: 'porton de servicio' },
        { x: 500, y: 100, w: 150, h: 130, t: 'DORMITORIO PRINCIPAL' },
        { x: 650, y: 100, w: 140, h: 130, t: 'ESTUDIO / DESPACHO', sub: 'cerradura electronica' },
        { x: 790, y: 100, w: 60, h: 130, t: 'BANO' },
        { x: 500, y: 230, w: 180, h: 120, t: 'PASILLO / BALCON', sub: 'baranda superior' },
        { x: 680, y: 230, w: 110, h: 120, t: 'ESCALERA', sub: 'a planta baja' },
        { x: 790, y: 230, w: 60, h: 120, t: 'HUESPEDES' },
        { x: 500, y: 350, w: 160, h: 180, t: 'TERRAZA ALTA', sub: 'pestillo interior' },
        { x: 660, y: 350, w: 190, h: 180, t: 'CUARTO DE SERVICIO', sub: 'manteles' }
      ],
      marks: [
        { l: 'A', x: 265, y: 195, d: 'pie de escalera · hallazgo' },
        { l: 'B', x: 265, y: 170, d: 'baranda inferior · marca de roce' },
        { l: 'C', x: 560, y: 260, d: 'pasillo superior · lapicera' },
        { l: 'D', x: 140, y: 280, d: 'comedor · copa volcada' },
        { l: 'E', x: 720, y: 175, d: 'estudio · documentacion' }
      ]
    }
  },
  {
    key: 'exp-hospital-san-roque',
    bg: ['#d7d6d1', '#c1c2bd'],
    code: 'EXP-2026-311-HSR',
    title: 'HOSPITAL SAN ROQUE — PABELLON NORTE (3º PISO)',
    subtitle: 'Expediente EXP-2026-311-HSR · Escena principal: Cuarto de Medicacion',
    foot: 'Reloj de pared del pabellon 11 minutos adelantado respecto del servidor (E-06).',
    people: [
      { file: 'victima.svg', apellido: 'ECHEVERRIA, RITA', role: 'VICTIMA', age: 54, hair: 'grayBun', cloth: 'coat', glasses: 'rect' },
      { file: 'sospechoso1.svg', apellido: 'MENDOZA, CARLOS', role: 'SOSPECHOSO — S1', age: 54, hair: 'receding', cloth: 'coat', beard: 'mustache', eye: '#4d5b52' },
      { file: 'sospechoso2.svg', apellido: 'CACERES, SILVIA', role: 'SOSPECHOSO — S2', age: 41, hair: 'ponytail', cloth: 'uniform' },
      { file: 'sospechoso3.svg', apellido: 'GIMENEZ, NESTOR', role: 'SOSPECHOSO — S3', age: 33, hair: 'short', cloth: 'coveralls' },
      { file: 'sospechoso4.svg', apellido: 'ROLDAN, PAULA', role: 'SOSPECHOSO — S4', age: 29, hair: 'bob', cloth: 'coat' },
      { file: 'sospechoso5.svg', apellido: 'VIDAL, ANDRES', role: 'SOSPECHOSO — S5', age: 47, hair: 'parted', cloth: 'coveralls', beard: 'full' }
    ],
    scene: {
      rooms: [
        { x: 60, y: 100, w: 230, h: 160, t: 'CUARTO DE MEDICACION', sub: '(escena principal)' },
        { x: 290, y: 100, w: 160, h: 160, t: 'ARMARIO DE ESTUPEFACIENTES' },
        { x: 450, y: 100, w: 170, h: 160, t: 'SALA AISLAMIENTO 312' },
        { x: 620, y: 100, w: 220, h: 160, t: 'ESTACION DE ENFERMERIA' },
        { x: 60, y: 260, w: 780, h: 100, t: 'PASILLO CENTRAL', sub: 'camara · reloj de pared' },
        { x: 60, y: 360, w: 220, h: 170, t: 'FARMACIA DE GUARDIA' },
        { x: 280, y: 360, w: 220, h: 170, t: 'ASCENSOR DE SERVICIO' },
        { x: 500, y: 360, w: 170, h: 170, t: 'CONSULTORIO' },
        { x: 670, y: 360, w: 170, h: 170, t: 'ESCALERA' }
      ],
      marks: [
        { l: 'A', x: 175, y: 205, d: 'ubicacion de la victima' },
        { l: 'B', x: 140, y: 140, d: 'ficha de estupefacientes' },
        { l: 'C', x: 250, y: 140, d: 'bandeja · ampolla vacia' },
        { l: 'D', x: 235, y: 230, d: 'contenedor de punzantes' }
      ]
    },
    evidencia: accessSheet({
      title: 'REGISTRO ELECTRONICO DE ACCESOS — PABELLON NORTE',
      subtitle: 'Hora del servidor · Hospital General San Roque · Exp. EXP-2026-311-HSR',
      rows: [
        ['02:48', 'F-04', 'Abre armario de estupefacientes'],
        ['02:54', 'F-04', 'Abre cuarto de medicacion'],
        ['02:55', 'LECTOR BARRAS', 'Lectura ampolla morfina M-88'],
        ['03:00', 'F-04', 'Cierra cuarto de medicacion'],
        ['03:02', 'E-11', 'Abre cuarto de medicacion'],
        ['03:07', 'E-11', 'Cierra cuarto de medicacion'],
        ['03:10', 'C-02', 'Abre cuarto de medicacion'],
        ['03:13', 'C-02', 'Cierra cuarto de medicacion'],
        ['03:15', 'A-05', 'Acceso pasillo Norte · mantenimiento'],
        ['04:05', 'ENFERMERIA', 'Apertura · hallazgo']
      ],
      foot: 'E-04 / E-12 · Reloj de pared +11 min: ficha "03:06" = 02:55 servidor (E-03 / E-06).'
    })
  },
  {
    key: 'exp-archivo-historico',
    bg: ['#ddd4c3', '#c7bba6'],
    code: 'EXP-2026-194-AHP',
    title: 'ARCHIVO HISTORICO — DEPOSITO B Y AREAS DE TRABAJO',
    subtitle: 'Expediente EXP-2026-194-AHP · Subsuelo y planta baja',
    foot: 'Sensor magnetico del Deposito B sincronizado con el servidor; libro manuscrito a cotejar (E-05).',
    people: [
      { file: 'victima.svg', apellido: 'VILLALBA, IGNACIO', role: 'VICTIMA', age: 61, hair: 'grayShort', cloth: 'vest', glasses: 'rect' },
      { file: 'sospechoso1.svg', apellido: 'LEMOS, BEATRIZ', role: 'SOSPECHOSO — S1', age: 44, hair: 'bun', cloth: 'coat', glasses: 'round' },
      { file: 'sospechoso2.svg', apellido: 'CASTANO, HORACIO', role: 'SOSPECHOSO — S2', age: 56, hair: 'grayShort', cloth: 'blazer', beard: 'mustache' },
      { file: 'sospechoso3.svg', apellido: 'SALINAS, MARTA', role: 'SOSPECHOSO — S3', age: 38, hair: 'wavy', cloth: 'blazer' },
      { file: 'sospechoso4.svg', apellido: 'OCHOA, GERMAN', role: 'SOSPECHOSO — S4', age: 49, hair: 'short', cloth: 'coveralls', beard: 'full' },
      { file: 'sospechoso5.svg', apellido: 'PENALVA, LAURA', role: 'SOSPECHOSO — S5', age: 35, hair: 'ponytail', cloth: 'shirt', eye: '#5b4638' }
    ],
    scene: {
      rooms: [
        { x: 60, y: 100, w: 360, h: 230, t: 'DEPOSITO B (SUBSUELO)', sub: 'escena principal · sensor magnetico' },
        { x: 420, y: 100, w: 140, h: 230, t: 'VESTIDOR', sub: 'uso compartido' },
        { x: 560, y: 100, w: 140, h: 230, t: 'PASILLO DE ACCESO', sub: 'camara B/N' },
        { x: 700, y: 100, w: 140, h: 230, t: 'ESCALERA DE SERVICIO' },
        { x: 60, y: 330, w: 240, h: 200, t: 'SALA DE RESTAURACION', sub: 'parafina · guantes' },
        { x: 300, y: 330, w: 240, h: 200, t: 'SALA DE CONSULTA', sub: 'pases externos' },
        { x: 540, y: 330, w: 300, h: 200, t: 'MOSTRADOR / RECEPCION', sub: 'caja · centralita' }
      ],
      extra: `<g stroke="#8a857d" stroke-width="1.5" fill="none"><line x1="90" y1="140" x2="90" y2="285"/><line x1="130" y1="140" x2="130" y2="285"/><line x1="170" y1="140" x2="170" y2="285"/><line x1="210" y1="140" x2="210" y2="285"/></g>
        <text x="150" y="305" class="small" text-anchor="middle">estanterias / casillero 47-D</text>`,
      marks: [
        { l: 'A', x: 300, y: 220, d: 'ubicacion de la victima' },
        { l: 'B', x: 290, y: 145, d: 'escritorio · pisapapeles y sello' },
        { l: 'C', x: 615, y: 215, d: 'contenedor · guante de algodon' },
        { l: 'D', x: 485, y: 165, d: 'vestidor · bata con parafina' }
      ]
    },
    evidencia: accessSheet({
      title: 'REGISTRO DE ACCESO AL DEPOSITO B — SENSOR Y CREDENCIALES',
      subtitle: 'Hora del servidor · Archivo Historico Provincial · Exp. EXP-2026-194-AHP',
      rows: [
        ['17:55', 'A-07', 'Abre Deposito B'],
        ['18:05', 'B-03', 'Abre Deposito B'],
        ['18:12', 'A-07', 'Cierra Deposito B'],
        ['18:14', 'B-03', 'Cierra Deposito B'],
        ['18:43', 'A-07', 'Abre Deposito B'],
        ['18:51', 'A-07', 'Cierra Deposito B'],
        ['18:55', 'B-03', 'Abre Deposito B'],
        ['19:00', 'B-03', 'Cierra Deposito B'],
        ['19:05', 'A-07', 'Abre Deposito B · hallazgo']
      ],
      foot: 'E-04 · Cotejar con libro manuscrito (E-05): asiento intercalado "18:47 - H. Castano".'
    }),
    object: objectSheet({
      title: 'EVIDENCIA FISICA — PISAPAPELES DE BRONCE (E-02)',
      subtitle: 'Deposito B, escritorio de control (punto B) · Archivo Historico Provincial',
      note1: 'E-02 · Objeto de mobiliario: bronze, borde romo, manchas y trazas de parafina.',
      note2: 'Huella parcial de baja calidad en la base; sin grabado ni iniciales.'
    })
  }
];

let count = 0;
let idx = 0;
for (const c of CASES) {
  for (const p of c.people) {
    write(path.join(c.key, p.file), portrait(p, {
      index: idx++,
      key: c.key.replace(/[^a-z]/g, '') + p.file.replace(/[^a-z0-9]/gi, ''),
      bg: c.bg,
      cloth: p.cloth,
      hair: p.hair,
      glasses: p.glasses,
      beard: p.beard,
      age: p.age,
      eye: p.eye,
      labelLines: ['ARCHIVO POLICIAL', p.apellido, p.role].slice(1)
    }));
    count++;
  }
  write(path.join(c.key, 'escena.svg'), scene(Object.assign({}, c.scene, {
    title: c.title, subtitle: c.subtitle, foot: c.foot
  }))); count++;
  if (c.evidencia) { write(path.join(c.key, 'evidencia-accesos.svg'), c.evidencia); count++; }
  if (c.object) { write(path.join(c.key, 'evidencia-pisapapeles.svg'), c.object); count++; }
}
console.log('Generados ' + count + ' SVGs en ' + OUT);
