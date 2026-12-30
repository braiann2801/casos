// Regenera data/casos.js y data/index.json a partir de los JSON de expedientes.
// Uso: node scripts/generarBundle.js
'use strict';
const fs = require('fs');
const path = require('path');

const DATA = path.resolve(__dirname, '..', 'data');
const FILES = [
  'caso-clinica-santa-iris.json',
  'caso-hotel-mirador-214.json',
  'caso-mansion-el-olivar.json',
  'caso-hospital-san-roque.json',
  'caso-archivo-historico.json'
];

const casos = FILES.map((f) => JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8')));
const bundle = '// Bundle autogenerado de los 5 expedientes incluidos (UTF-8).\n' +
  '// Regenerar con: node scripts/generarBundle.js\n' +
  'window.CASOS_INCLUIDOS = ' + JSON.stringify(casos, null, 2) + ';\n';
fs.writeFileSync(path.join(DATA, 'casos.js'), bundle, 'utf8');
fs.writeFileSync(path.join(DATA, 'index.json'), JSON.stringify({ version: 2, casos: FILES.map((f) => './' + f) }, null, 2) + '\n', 'utf8');
console.log('Bundle regenerado: ' + casos.length + ' casos');
