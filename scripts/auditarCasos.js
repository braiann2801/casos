// Auditoria automatica de los 5 expedientes (RN-01..RN-10).
// Uso: node scripts/auditarCasos.js
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const FILES = [
  'caso-clinica-santa-iris',
  'caso-hotel-mirador-214',
  'caso-mansion-el-olivar',
  'caso-hospital-san-roque',
  'caso-archivo-historico'
];
let fail = 0;
for (const f of FILES) {
  const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', f + '.json'), 'utf8'));
  const evIds = new Set(d.evidencias.map((e) => e.id));
  const sosIds = new Set(d.sospechosos.map((s) => s.id));
  const culpable = d.sospechosos.find((s) => s.id === d.resolucion.culpableId);
  const errs = [];
  const publico = JSON.stringify({
    caratula: d.caratula,
    victima: d.victima,
    escenaCrimen: d.escenaCrimen,
    evidencias: d.evidencias,
    lineaTiempo: d.lineaTiempo
  }).toLowerCase();
  const menciones = d.sospechosos.map((s) => ({
    id: s.id,
    n: publico.split(s.nombre.toLowerCase()).length - 1
  }));
  const max = Math.max(...menciones.map((m) => m.n));
  const culpableN = menciones.find((m) => m.id === culpable.id).n;
  if (culpableN > max + 2) {
    errs.push('Desequilibrio de mencion del culpable: ' + JSON.stringify(menciones));
  }
  for (const patron of ['culpable', 'asesino', 'agresor', 'autor del crimen', 'delator', 'confeso']) {
    if (publico.includes(patron)) errs.push('Termino acusatorio en expediente publico: ' + patron);
  }
  if (d.sospechosos.length !== 5) errs.push('sospechosos=' + d.sospechosos.length);
  if (d.evidencias.length < 14 || d.evidencias.length > 18) errs.push('evidencias=' + d.evidencias.length);
  if (evIds.size !== d.evidencias.length) errs.push('IDs de evidencia duplicados');
  if (sosIds.size !== 5) errs.push('IDs de sospechoso duplicados');
  if (!culpable || culpable.nombre !== d.resolucion.culpableNombre) errs.push('resolucion.culpable incoherente');
  for (const s of d.sospechosos) {
    for (const k of ['motivo', 'oportunidad', 'secreto']) {
      if (!s[k] || !String(s[k]).trim()) errs.push('falta ' + k + ' en ' + s.id);
    }
  }
  for (const t of d.lineaTiempo) {
    for (const p of t.fuente.split('/').map((x) => x.trim())) {
      if (/^E-\d+/.test(p) && !evIds.has(p)) errs.push('fuente inexistente: ' + p);
    }
  }
  for (const id of d.resolucion.pistasClave) {
    if (!evIds.has(id)) errs.push('pistaClave inexistente: ' + id);
  }
  const imgs = [d.victima.foto, d.escenaCrimen.foto, ...d.sospechosos.map((s) => s.foto), ...d.evidencias.map((e) => e.foto)].filter(Boolean);
  for (const img of new Set(imgs)) {
    const full = path.join(ROOT, img);
    if (!fs.existsSync(full)) { errs.push('imagen faltante: ' + img); continue; }
    const txt = fs.readFileSync(full, 'utf8').trim();
    if (!txt.startsWith('<svg') || !txt.endsWith('</svg>')) errs.push('SVG invalido: ' + img);
    if (txt.includes('undefined') || txt.includes('NaN')) errs.push('token invalido en SVG: ' + img);
  }
  console.log(f + ': sos=' + d.sospechosos.length + ' ev=' + d.evidencias.length + ' tl=' + d.lineaTiempo.length +
    ' imgs=' + new Set(imgs).size + ' culpable=' + d.resolucion.culpableId + ' -> ' + (errs.length ? 'ERROR: ' + errs.join(' | ') : 'OK'));
  if (errs.length) fail++;
}
const bundle = fs.readFileSync(path.join(ROOT, 'data', 'casos.js'), 'utf8');
console.log('bundle UTF-8 limpio:', !bundle.includes('\uFFFD'), '| casos embebidos:', (bundle.match(/"id": "/g) || []).length);
console.log('Errores totales:', fail);
process.exit(fail ? 1 : 0);
