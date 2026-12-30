/**
 * EXPEDIENTES - App de investigacion policial
 * Frontend-only (RN-10). Sin backend. localStorage + JSON.
 *
 * Reglas criticas respetadas:
 * - RN-04: la resolucion nunca se renderiza en el expediente ni en impresion; vive aislada.
 * - RN-05: la impresion usa el mismo contenido visible del expediente (sin controles/resolucion).
 * - RN-06: validacion estricta de estructura antes de guardar/renderizar.
 * - RN-11/RN-12: acusacion formal requerida; feedback completo al revelar.
 */
(() => {
  'use strict';

  const STORAGE_KEY = 'expedientes.catalogo.v1';
  const ACTIVE_KEY = 'expedientes.activo.v1';

  /** @type {{ casos: any[], activoId: string|null, resueltoPorCaso: Record<string, any> }} */
  const state = {
    casos: [],
    activoId: null,
    resueltoPorCaso: loadJSON(ACTIVE_KEY + '.resueltos', {})
  };

  // ---------- util ----------
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
  function uid() {
    return 'caso-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  function isNonEmptyString(v) {
    return typeof v === 'string' && v.trim().length > 0;
  }
  function isStringArray(v) {
    return Array.isArray(v) && v.every((x) => typeof x === 'string');
  }
  function asArray(v) { return Array.isArray(v) ? v : []; }
  function byId(list, id) { return asArray(list).find((x) => x && x.id === id) || null; }

  function showFeedback(el, type, message, details) {
    if (!el) return;
    el.className = 'feedback show ' + (type === 'error' ? 'error' : 'success');
    let html = '<p>' + esc(message) + '</p>';
    if (details && details.length) {
      html += '<ul>' + details.map((d) => '<li>' + esc(d) + '</li>').join('') + '</ul>';
    }
    el.innerHTML = html;
  }
  function clearFeedback(el) {
    if (!el) return;
    el.className = 'feedback';
    el.innerHTML = '';
  }

  // ---------- validacion (RN-06, estructura) ----------
  function validateCase(data) {
    const errors = [];
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return { ok: false, errors: ['El JSON debe ser un objeto con la estructura del caso.'] };
    }

    // caratula
    const car = data.caratula;
    if (!car || typeof car !== 'object') {
      errors.push('Falta el bloque "caratula".');
    } else {
      ['codigo', 'titulo', 'locacion', 'fechaHoraHecho', 'fechaReporte', 'unidad', 'resumenPolicial'].forEach((k) => {
        if (!isNonEmptyString(car[k])) errors.push('caratula.' + k + ' es obligatorio.');
      });
    }

    // victima
    const vic = data.victima;
    if (!vic || typeof vic !== 'object') {
      errors.push('Falta el bloque "victima".');
    } else {
      ['nombre', 'ocupacion', 'foto', 'descripcionFisica', 'contexto', 'causaPreliminar'].forEach((k) => {
        if (!isNonEmptyString(vic[k])) errors.push('victima.' + k + ' es obligatorio.');
      });
      if (typeof vic.edad !== 'number' || !Number.isFinite(vic.edad) || vic.edad <= 0) {
        errors.push('victima.edad debe ser un numero valido.');
      }
      if (!isStringArray(vic.pertenencias)) errors.push('victima.pertenencias debe ser un array de textos.');
    }

    // escena
    const escn = data.escenaCrimen;
    if (!escn || typeof escn !== 'object') {
      errors.push('Falta el bloque "escenaCrimen".');
    } else {
      ['lugar', 'foto', 'descripcionFoto', 'actaHallazgo'].forEach((k) => {
        if (!isNonEmptyString(escn[k])) errors.push('escenaCrimen.' + k + ' es obligatorio.');
      });
      if (!isStringArray(escn.observaciones)) errors.push('escenaCrimen.observaciones debe ser un array de textos.');
    }

    // sospechosos
    const sos = data.sospechosos;
    if (!Array.isArray(sos)) {
      errors.push('Falta el bloque "sospechosos" (array).');
    } else {
      if (sos.length < 3 || sos.length > 5) errors.push('Debe haber entre 3 y 5 sospechosos (RN-06).');
      const seen = new Set();
      sos.forEach((s, i) => {
        const p = 'sospechosos[' + i + ']';
        if (!s || typeof s !== 'object') { errors.push(p + ' debe ser un objeto.'); return; }
        ['id', 'nombre', 'ocupacion', 'relacionVictima', 'foto', 'perfil', 'motivo', 'oportunidad', 'secreto', 'declaracion'].forEach((k) => {
          if (!isNonEmptyString(s[k])) errors.push(p + '.' + k + ' es obligatorio.');
        });
        if (typeof s.edad !== 'number' || !Number.isFinite(s.edad) || s.edad <= 0) errors.push(p + '.edad debe ser un numero valido.');
        if (isNonEmptyString(s.id)) {
          if (seen.has(s.id)) errors.push('ID de sospechoso duplicado: ' + s.id);
          seen.add(s.id);
        }
      });
    }

    // evidencias
    const evs = data.evidencias;
    if (!Array.isArray(evs) || evs.length === 0) {
      errors.push('Falta el bloque "evidencias" (array con al menos 1 evidencia).');
    } else {
      const seenE = new Set();
      evs.forEach((e, i) => {
        const p = 'evidencias[' + i + ']';
        if (!e || typeof e !== 'object') { errors.push(p + ' debe ser un objeto.'); return; }
        ['id', 'tipo', 'titulo', 'descripcion'].forEach((k) => {
          if (!isNonEmptyString(e[k])) errors.push(p + '.' + k + ' es obligatorio.');
        });
        if (!(e.foto === null || isNonEmptyString(e.foto))) errors.push(p + '.foto debe ser string (ruta/URL) o null.');
        if (isNonEmptyString(e.id)) {
          if (seenE.has(e.id)) errors.push('ID de evidencia duplicado: ' + e.id);
          seenE.add(e.id);
        }
      });
    }

    // linea de tiempo (estructura minima)
    const tl = data.lineaTiempo;
    if (!Array.isArray(tl) || tl.length === 0) {
      errors.push('Falta el bloque "lineaTiempo" (array con al menos 1 evento).');
    } else {
      tl.forEach((t, i) => {
        const p = 'lineaTiempo[' + i + ']';
        if (!t || typeof t !== 'object') { errors.push(p + ' debe ser un objeto.'); return; }
        ['hora', 'evento', 'fuente'].forEach((k) => {
          if (!isNonEmptyString(t[k])) errors.push(p + '.' + k + ' es obligatorio.');
        });
      });
    }

    // resolucion (RN-06: bloque presente y completo; se mantiene aislado en UI)
    const res = data.resolucion;
    if (!res || typeof res !== 'object') {
      errors.push('Falta el bloque "resolucion" (debe existir, aunque permanezca sellado).');
    } else {
      ['culpableId', 'culpableNombre', 'motivoReal', 'metodo'].forEach((k) => {
        if (!isNonEmptyString(res[k])) errors.push('resolucion.' + k + ' es obligatorio.');
      });
      if (!Array.isArray(res.reconstruccion) || res.reconstruccion.length === 0 || !res.reconstruccion.every(isNonEmptyString)) {
        errors.push('resolucion.reconstruccion debe ser un array de textos con al menos 1 paso.');
      }
      if (!isStringArray(res.pistasClave) || res.pistasClave.length === 0) {
        errors.push('resolucion.pistasClave debe ser un array de IDs de evidencia.');
      }
      if (!isStringArray(res.distractores)) {
        errors.push('resolucion.distractores debe ser un array de textos.');
      }
      // coherencia referencial basica
      if (Array.isArray(sos) && isNonEmptyString(res.culpableId)) {
        const found = sos.find((s) => s && s.id === res.culpableId);
        if (!found) errors.push('resolucion.culpableId no coincide con ningun sospechoso.');
        else if (isNonEmptyString(res.culpableNombre) && found.nombre !== res.culpableNombre) {
          errors.push('resolucion.culpableNombre no coincide con el sospechoso indicado.');
        }
      }
      if (Array.isArray(evs) && Array.isArray(res.pistasClave)) {
        const evIds = new Set(evs.filter(Boolean).map((e) => e.id));
        res.pistasClave.forEach((id) => { if (!evIds.has(id)) errors.push('resolucion.pistasClave referencia evidencia inexistente: ' + id); });
      }
    }

    // chequeos suaves de coherencia (RN-07 apoyo): referencias de timeline a fuentes conocidas
    if (Array.isArray(tl) && Array.isArray(evs)) {
      const known = new Set(evs.filter(Boolean).map((e) => e.id));
      known.add('Acta de hallazgo');
      known.add('Declaraciones');
      tl.forEach((t, i) => {
        if (!t || !isNonEmptyString(t.fuente)) return;
        // la fuente puede ser "E-04 / E-05" o texto; solo avisamos si parece ID y no existe
        const parts = t.fuente.split('/').map((s) => s.trim()).filter(Boolean);
        parts.forEach((p) => {
          if (/^E-\d+/i.test(p) && !known.has(p)) {
            errors.push('lineaTiempo[' + i + '].fuente referencia evidencia inexistente: ' + p);
          }
        });
      });
    }

    return { ok: errors.length === 0, errors };
  }

  // ---------- storage ----------
  function loadCatalog() {
    const stored = loadJSON(STORAGE_KEY, null);
    state.casos = Array.isArray(stored) ? stored : [];
    state.activoId = loadJSON(ACTIVE_KEY, null);
  }
  function saveCatalog() {
    saveJSON(STORAGE_KEY, state.casos);
    saveJSON(ACTIVE_KEY, state.activoId);
    saveJSON(ACTIVE_KEY + '.resueltos', state.resueltoPorCaso);
  }
  function getActiveCase() {
    return state.casos.find((c) => c.id === state.activoId) || null;
  }
  function upsertCase(caseData) {
    const idx = state.casos.findIndex((c) => c.id === caseData.id);
    if (idx >= 0) state.casos[idx] = caseData;
    else state.casos.unshift(caseData);
    state.activoId = caseData.id;
    saveCatalog();
  }
  function removeCase(id) {
    state.casos = state.casos.filter((c) => c.id !== id);
    if (state.activoId === id) state.activoId = state.casos.length ? state.casos[0].id : null;
    delete state.resueltoPorCaso[id];
    saveCatalog();
  }

  // ---------- render catalogo ----------
  function renderCatalog() {
    const wrap = document.getElementById('catalogo-lista');
    if (!state.casos.length) {
      wrap.innerHTML = '<div class="case-card"><p class="case-meta">No hay casos cargados. Importa un JSON o carga el caso de ejemplo.</p><div class="case-actions"><button class="btn btn-primary" id="btn-cargar-ejemplo" type="button">Cargar caso de ejemplo</button></div></div>';
      const btn = document.getElementById('btn-cargar-ejemplo');
      if (btn) btn.addEventListener('click', loadExampleCase);
      return;
    }

    wrap.innerHTML = state.casos.map((c) => {
      const active = c.id === state.activoId;
      const car = c.caratula || {};
      const resuelto = state.resueltoPorCaso[c.id];
      return `
        <article class="case-card ${active ? 'is-active' : ''}" data-case-id="${esc(c.id)}">
          <div class="case-card-top">
            <span class="case-code">${esc(car.codigo || 'Sin codigo')}</span>
            <span class="case-badge ${active ? 'active' : ''}">${active ? 'Abierto' : (resuelto ? 'Resuelto' : 'Disponible')}</span>
          </div>
          <h3 class="case-title">${esc(car.titulo || 'Caso sin titulo')}</h3>
          <div class="case-meta">
            <span><strong>Locacion:</strong> ${esc(car.locacion || '-')}</span>
            <span><strong>Fecha:</strong> ${esc(car.fechaHoraHecho || '-')}</span>
            <span><strong>Sospechosos:</strong> ${asArray(c.sospechosos).length} · <strong>Evidencias:</strong> ${asArray(c.evidencias).length}</span>
          </div>
          <div class="case-actions">
            <button class="btn btn-primary btn-small" data-action="abrir" data-id="${esc(c.id)}" type="button">Abrir expediente</button>
            <button class="btn btn-ghost btn-small" data-action="exportar" data-id="${esc(c.id)}" type="button">Exportar JSON</button>
            <button class="btn btn-ghost btn-small" data-action="eliminar" data-id="${esc(c.id)}" type="button">Eliminar</button>
          </div>
        </article>`;
    }).join('');

    wrap.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const action = btn.getAttribute('data-action');
        if (action === 'abrir') openCase(id);
        if (action === 'exportar') exportCase(id);
        if (action === 'eliminar') confirmDelete(id);
      });
    });
  }

  function confirmDelete(id) {
    const c = state.casos.find((x) => x.id === id);
    const name = c && c.caratula ? c.caratula.titulo : id;
    if (window.confirm('Eliminar el caso "' + name + '" de este navegador? Esta accion no se puede deshacer.')) {
      removeCase(id);
      renderCatalog();
      renderCase();
    }
  }

  function exportCase(id) {
    const c = state.casos.find((x) => x.id === id);
    if (!c) return;
    const blob = new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (c.caratula && c.caratula.codigo ? c.caratula.codigo : c.id) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // ---------- render expediente (RN-04: NO resolucion) ----------
  function renderCase() {
    const c = getActiveCase();
    const empty = document.getElementById('expediente-empty');
    const content = document.getElementById('expediente-contenido');

    if (!c) {
      empty.hidden = false;
      content.hidden = true;
      syncAccusationUI(null);
      return;
    }

    empty.hidden = true;
    content.hidden = false;

    // caratula
    const car = c.caratula;
    setText('caso-titulo', car.titulo);
    setText('caso-codigo', car.codigo);
    setText('caso-locacion', car.locacion);
    setText('caso-fecha', car.fechaHoraHecho);
    setText('caso-reporte', car.fechaReporte);
    setText('caso-unidad', car.unidad);
    setText('caso-resumen', car.resumenPolicial);
    setText('caso-codigo-footer', car.codigo);
    setText('footer-codigo', car.codigo);

    // victima
    const v = c.victima;
    setImg('victima-foto', v.foto, 'Foto de ' + v.nombre);
    setText('victima-foto-caption', 'Victima: ' + v.nombre);
    setText('victima-nombre', v.nombre);
    setText('victima-edad', String(v.edad) + ' anos');
    setText('victima-ocupacion', v.ocupacion);
    setText('victima-descripcion', v.descripcionFisica);
    setText('victima-contexto', v.contexto);
    setText('victima-causa', v.causaPreliminar);
    renderList('victima-pertenencias', asArray(v.pertenencias));

    // escena
    const e = c.escenaCrimen;
    setImg('escena-foto', e.foto, e.descripcionFoto || 'Escena del crimen');
    setText('escena-foto-caption', e.descripcionFoto || 'Registro de escena');
    setText('escena-lugar', e.lugar);
    setText('escena-acta', e.actaHallazgo);
    renderList('escena-observaciones', asArray(e.observaciones));

    // sospechosos
    renderSuspects(asArray(c.sospechosos));

    // evidencias
    renderEvidence(asArray(c.evidencias));

    // timeline
    renderTimeline(asArray(c.lineaTiempo));

    // acusacion (no muestra resolucion salvo que ya este resuelto en esta sesion)
    syncAccusationUI(c);
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value == null ? '' : String(value);
  }
  function setImg(id, src, alt) {
    const el = document.getElementById(id);
    if (!el) return;
    el.src = src || '';
    el.alt = alt || '';
    el.onerror = () => {
      el.style.display = 'none';
      const frame = el.closest('.photo-frame');
      if (frame && !frame.querySelector('.photo-placeholder')) {
        const ph = document.createElement('div');
        ph.className = 'photo-placeholder';
        ph.textContent = 'Imagen no disponible';
        frame.appendChild(ph);
      }
    };
    el.style.display = '';
    const frame = el.closest('.photo-frame');
    const ph = frame ? frame.querySelector('.photo-placeholder') : null;
    if (ph) ph.remove();
  }
  function renderList(id, items) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = items.map((item) => '<li>' + esc(item) + '</li>').join('');
  }

  function renderSuspects(sospechosos) {
    const grid = document.getElementById('sospechosos-grid');
    grid.innerHTML = sospechosos.map((s) => `
      <article class="suspect-card" id="suspect-${esc(s.id)}">
        <div class="suspect-header">
          <figure class="suspect-photo">
            <div class="photo-frame">
              <img src="${esc(s.foto)}" alt="Foto de ${esc(s.nombre)}" class="photo-img" loading="lazy" onerror="this.style.display='none'; this.parentElement.insertAdjacentHTML('beforeend','<div class=\\'photo-placeholder\\'>Sin foto</div>')">
            </div>
          </figure>
          <div>
            <p class="suspect-id">Sospechoso ${esc(s.id.toUpperCase())}</p>
            <h4 class="suspect-name">${esc(s.nombre)}</h4>
            <p class="suspect-role">${esc(s.ocupacion)} · ${esc(String(s.edad))} anos</p>
          </div>
        </div>
        <div class="suspect-meta">
          <dl class="data-list">
            <div class="data-row"><dt>Relacion con la victima</dt><dd>${esc(s.relacionVictima)}</dd></div>
            <div class="data-row"><dt>Perfil</dt><dd>${esc(s.perfil)}</dd></div>
          </dl>
        </div>
        <div class="declaracion">
          <p class="declaracion-label">Declaracion escrita</p>
          <p class="declaracion-text">${esc(s.declaracion)}</p>
        </div>
      </article>`).join('');
  }

  function renderEvidence(evidencias) {
    const grid = document.getElementById('evidencias-grid');
    grid.innerHTML = evidencias.map((ev) => {
      const hasPhoto = isNonEmptyString(ev.foto);
      const photo = hasPhoto ? `
        <figure class="evidence-photo">
          <div class="photo-frame">
            <img src="${esc(ev.foto)}" alt="${esc(ev.titulo)}" class="photo-img" loading="lazy" onerror="this.style.display='none'; this.parentElement.insertAdjacentHTML('beforeend','<div class=\\'photo-placeholder\\'>Imagen no disponible</div>')">
          </div>
          <figcaption class="photo-caption">Anexo visual ${esc(ev.id)}</figcaption>
        </figure>` : '';
      return `
        <article class="evidence-card" id="evidence-${esc(ev.id)}">
          <div class="evidence-head">
            <span class="evidence-id">${esc(ev.id)}</span>
            <span class="evidence-type">${esc(ev.tipo)}</span>
          </div>
          <h4 class="evidence-title">${esc(ev.titulo)}</h4>
          <p class="evidence-desc">${esc(ev.descripcion)}</p>
          ${photo}
        </article>`;
    }).join('');
  }

  function renderTimeline(items) {
    const wrap = document.getElementById('timeline-list');
    wrap.innerHTML = items.map((t) => `
      <div class="timeline-item">
        <div class="timeline-time">${esc(t.hora)}</div>
        <div>
          <p class="timeline-event">${esc(t.evento)}</p>
          <p class="timeline-source">Fuente: ${esc(t.fuente)}</p>
        </div>
      </div>`).join('');
  }

  // ---------- acusacion / resolucion (RN-04, RN-11, RN-12) ----------
  function syncAccusationUI(caso) {
    const selSos = document.getElementById('acusacion-sospechoso');
    const selPrueba = document.getElementById('acusacion-prueba');
    const feedback = document.getElementById('acusacion-feedback');
    clearFeedback(feedback);

    // reset form options
    selSos.innerHTML = '<option value="">— Seleccionar sospechoso —</option>';
    selPrueba.innerHTML = '<option value="">— Seleccionar evidencia clave —</option>';

    if (!caso) {
      lockResolution();
      return;
    }

    asArray(caso.sospechosos).forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = s.nombre + ' (' + s.ocupacion + ')';
      selSos.appendChild(opt);
    });
    asArray(caso.evidencias).forEach((e) => {
      const opt = document.createElement('option');
      opt.value = e.id;
      opt.textContent = e.id + ' — ' + e.titulo;
      selPrueba.appendChild(opt);
    });

    const saved = state.resueltoPorCaso[caso.id];
    if (saved) {
      // restore selections and reveal
      document.getElementById('acusacion-sospechoso').value = saved.sospechosoId || '';
      document.getElementById('acusacion-motivo').value = saved.motivo || '';
      document.getElementById('acusacion-prueba').value = saved.pruebaId || '';
      document.getElementById('acusacion-nota').value = saved.nota || '';
      revealResolution(caso, saved, false);
    } else {
      document.getElementById('acusacion-form').reset();
      // repopulate selects after reset cleared them
      syncSelectValues(caso);
      lockResolution();
    }
  }

  function syncSelectValues(caso) {
    const selSos = document.getElementById('acusacion-sospechoso');
    const selPrueba = document.getElementById('acusacion-prueba');
    // if options were wiped by reset, rebuild
    if (selSos.options.length <= 1) {
      asArray(caso.sospechosos).forEach((s) => {
        const opt = document.createElement('option');
        opt.value = s.id; opt.textContent = s.nombre + ' (' + s.ocupacion + ')';
        selSos.appendChild(opt);
      });
    }
    if (selPrueba.options.length <= 1) {
      asArray(caso.evidencias).forEach((e) => {
        const opt = document.createElement('option');
        opt.value = e.id; opt.textContent = e.id + ' — ' + e.titulo;
        selPrueba.appendChild(opt);
      });
    }
  }

  function lockResolution() {
    document.getElementById('sobre-sealed').hidden = false;
    const rev = document.getElementById('sobre-revelada');
    rev.hidden = true;
    rev.innerHTML = rev.innerHTML; // no-op, keep structure
    // ensure sealed visible, revealed hidden
    document.getElementById('resultado-banner').className = 'resultado-banner';
    document.getElementById('resultado-banner').innerHTML = '';
    document.getElementById('resolucion-grupo').innerHTML = '';
    document.getElementById('res-culpable').textContent = '';
    document.getElementById('res-motivo').textContent = '';
    document.getElementById('res-metodo').textContent = '';
    document.getElementById('res-reconstruccion').innerHTML = '';
    document.getElementById('res-pistas').innerHTML = '';
    document.getElementById('res-distractores').innerHTML = '';
  }

  function handleAccusationSubmit(ev) {
    ev.preventDefault();
    const caso = getActiveCase();
    const feedback = document.getElementById('acusacion-feedback');
    clearFeedback(feedback);

    if (!caso) {
      showFeedback(feedback, 'error', 'Selecciona un caso antes de acusar.');
      return;
    }

    const sospechosoId = document.getElementById('acusacion-sospechoso').value;
    const motivo = document.getElementById('acusacion-motivo').value.trim();
    const pruebaId = document.getElementById('acusacion-prueba').value;
    const nota = document.getElementById('acusacion-nota').value.trim();

    const errors = [];
    if (!sospechosoId) errors.push('Selecciona un sospechoso.');
    if (!motivo) errors.push('Ingresa el motivo (hipotesis).');
    if (!pruebaId) errors.push('Selecciona la prueba principal.');
    if (errors.length) {
      showFeedback(feedback, 'error', 'Completa la acusacion formal para abrir la resolucion.', errors);
      return;
    }

    const sospechoso = byId(caso.sospechosos, sospechosoId);
    const prueba = byId(caso.evidencias, pruebaId);
    const payload = {
      sospechosoId,
      sospechosoNombre: sospechoso ? sospechoso.nombre : sospechosoId,
      motivo,
      pruebaId,
      pruebaTitulo: prueba ? prueba.titulo : pruebaId,
      nota,
      fecha: new Date().toISOString()
    };

    state.resueltoPorCaso[caso.id] = payload;
    saveCatalog();
    revealResolution(caso, payload, true);
    showFeedback(feedback, 'success', 'Acusacion registrada. La resolucion fue revelada.');
  }

  function revealResolution(caso, payload, scrollIntoView) {
    // RN-04: solo se revela aqui, dentro del panel de resolucion (no-print / no expediente)
    const res = caso.resolucion;
    const correcto = payload.sospechosoId === res.culpableId;

    document.getElementById('sobre-sealed').hidden = true;
    const rev = document.getElementById('sobre-revelada');
    rev.hidden = false;

    // banner
    const banner = document.getElementById('resultado-banner');
    banner.className = 'resultado-banner ' + (correcto ? 'acierto' : 'fallo');
    banner.innerHTML = correcto
      ? '<span class="resultado-label">CASO RESUELTO</span><p class="resultado-text">La acusacion del grupo coincide con la resolucion del expediente. Revisen la reconstruccion para confirmar la cadena de deduccion.</p>'
      : '<span class="resultado-label">ACUSACION INCORRECTA</span><p class="resultado-text">La acusacion no coincide con el culpable real. Revisen la reconstruccion para ver que pistas apuntaban a la resolucion y cuales eran distractores.</p>';

    // grupo
    const grupo = document.getElementById('resolucion-grupo');
    grupo.innerHTML =
      '<p><strong>Sospechoso acusado:</strong> ' + esc(payload.sospechosoNombre) + '</p>' +
      '<p><strong>Motivo (hipotesis):</strong> ' + esc(payload.motivo) + '</p>' +
      '<p><strong>Prueba principal:</strong> ' + esc(payload.pruebaId) + ' — ' + esc(payload.pruebaTitulo) + '</p>' +
      (payload.nota ? '<p><strong>Nota del grupo:</strong> ' + esc(payload.nota) + '</p>' : '');

    // oficial
    setText('res-culpable', res.culpableNombre);
    setText('res-motivo', res.motivoReal);
    setText('res-metodo', res.metodo);

    // reconstruccion
    const rec = document.getElementById('res-reconstruccion');
    rec.innerHTML = asArray(res.reconstruccion).map((step) => '<li>' + esc(step) + '</li>').join('');

    // pistas clave
    const pistas = document.getElementById('res-pistas');
    pistas.innerHTML = asArray(res.pistasClave).map((id) => {
      const ev = byId(caso.evidencias, id);
      const label = ev ? (id + ' — ' + ev.titulo) : id;
      return '<li><span class="pista-ref">' + esc(id) + '</span>: ' + esc(ev ? ev.titulo : 'Evidencia') + (ev ? '<br><span style="color:#5a5853">' + esc(ev.descripcion) + '</span>' : '') + '</li>';
    }).join('');

    // distractores
    const dist = document.getElementById('res-distractores');
    dist.innerHTML = asArray(res.distractores).map((d) => '<li>' + esc(d) + '</li>').join('');

    if (scrollIntoView) {
      const target = document.getElementById('sobre-resolucion');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function resetAccusation() {
    const caso = getActiveCase();
    if (!caso) return;
    if (!window.confirm('Reiniciar la acusacion y volver a sellar la resolucion para este caso?')) return;
    delete state.resueltoPorCaso[caso.id];
    saveCatalog();
    document.getElementById('acusacion-form').reset();
    syncSelectValues(caso);
    lockResolution();
    clearFeedback(document.getElementById('acusacion-feedback'));
  }

  // ---------- import / prompt / example ----------
  function handleImport() {
    const fileInput = document.getElementById('import-file');
    const textArea = document.getElementById('import-json');
    const feedback = document.getElementById('import-feedback');
    clearFeedback(feedback);

    const text = textArea.value.trim();
    if (text) {
      processImportText(text, feedback, textArea, fileInput);
      return;
    }

    const file = fileInput.files && fileInput.files[0];
    if (!file) {
      showFeedback(feedback, 'error', 'Selecciona un archivo JSON o pega el contenido del caso.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => processImportText(String(reader.result || ''), feedback, textArea, fileInput);
    reader.onerror = () => showFeedback(feedback, 'error', 'No se pudo leer el archivo.');
    reader.readAsText(file, 'utf-8');
  }

  function processImportText(text, feedback, textArea, fileInput) {
    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      showFeedback(feedback, 'error', 'El JSON no es valido.', [String(e.message || e)]);
      return;
    }

    // normalizar id
    if (!isNonEmptyString(data.id)) {
      data.id = uid();
    }
    // asegurar foto null en evidencias si falta
    if (Array.isArray(data.evidencias)) {
      data.evidencias = data.evidencias.map((ev) => (ev && ev.foto === undefined ? { ...ev, foto: null } : ev));
    }

    const result = validateCase(data);
    if (!result.ok) {
      showFeedback(feedback, 'error', 'El caso no paso la validacion estructural (RN-06). Corregi estos puntos:', result.errors);
      return;
    }

    upsertCase(data);
    renderCatalog();
    renderCase();
    if (textArea) textArea.value = '';
    if (fileInput) fileInput.value = '';
    showFeedback(feedback, 'success', 'Caso importado y guardado en el catalogo local: ' + (data.caratula.titulo || data.id) + '.');
  }

  async function loadExampleCase() {
    const feedback = document.getElementById('import-feedback');
    const before = state.casos.length;
    mergeBundledCases();
    renderCatalog();
    renderCase();
    const added = state.casos.length - before;
    if (added > 0) {
      showFeedback(feedback, 'success', 'Casos incluidos cargados: ' + added + '.');
      if (state.casos.length) openCase(state.casos[0].id);
    } else if (state.casos.length) {
      showFeedback(feedback, 'success', 'Los casos incluidos ya estaban en el catalogo.');
    } else {
      showFeedback(feedback, 'error', 'No se pudieron cargar los casos incluidos. Usa "Importar JSON" con un archivo de /data.');
    }
  }

  async function copyPrompt() {
    const pre = document.querySelector('.prompt-pre');
    const text = pre ? pre.textContent : '';
    const feedback = document.getElementById('import-feedback');
    try {
      await navigator.clipboard.writeText(text);
      showFeedback(feedback, 'success', 'Plantilla copiada al portapapeles.');
    } catch (_) {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showFeedback(feedback, 'success', 'Plantilla copiada al portapapeles.'); }
      catch (e) { showFeedback(feedback, 'error', 'No se pudo copiar automaticamente. Selecciona y copia manualmente.'); }
      ta.remove();
    }
  }

  // ---------- navigation / actions ----------
  function openCase(id) {
    const exists = state.casos.some((c) => c.id === id);
    if (!exists) return;
    state.activoId = id;
    saveCatalog();
    renderCatalog();
    renderCase();
    scrollToExpediente();
  }

  function scrollToExpediente() {
    const panel = document.getElementById('panel-expediente');
    if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function scrollToCatalog() {
    const panel = document.getElementById('panel-catalogo');
    if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function scrollToAcusacion() {
    const panel = document.getElementById('panel-acusacion');
    if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function printCase() {
    const c = getActiveCase();
    if (!c) {
      window.alert('Abri un caso antes de imprimir.');
      return;
    }
    // RN-05: impresion imprime el expediente (CSS oculta resolucion/controles)
    window.print();
  }

  function bindUI() {
    document.getElementById('btn-catalogo').addEventListener('click', scrollToCatalog);
    document.getElementById('btn-ir-catalogo-empty').addEventListener('click', scrollToCatalog);
    document.getElementById('btn-imprimir').addEventListener('click', printCase);
    document.getElementById('btn-ir-acusar').addEventListener('click', scrollToAcusacion);
    document.getElementById('btn-importar').addEventListener('click', handleImport);
    document.getElementById('btn-limpiar-import').addEventListener('click', () => {
      document.getElementById('import-file').value = '';
      document.getElementById('import-json').value = '';
      clearFeedback(document.getElementById('import-feedback'));
    });
    document.getElementById('btn-copiar-prompt').addEventListener('click', copyPrompt);
    document.getElementById('acusacion-form').addEventListener('submit', handleAccusationSubmit);
    document.getElementById('btn-reiniciar-acusacion').addEventListener('click', resetAccusation);

    // nav active state on scroll (simple)
    const btnCatalogo = document.getElementById('btn-catalogo');
    const panelCatalogo = document.getElementById('panel-catalogo');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === panelCatalogo) {
          btnCatalogo.setAttribute('aria-pressed', entry.isIntersecting ? 'true' : 'false');
        }
      });
    }, { threshold: 0.2 });
    observer.observe(panelCatalogo);
  }

  // ---------- init ----------
  function getBundledCases() {
    if (Array.isArray(window.CASOS_INCLUIDOS)) return window.CASOS_INCLUIDOS;
    if (window.CASO_EJEMPLO && typeof window.CASO_EJEMPLO === 'object') return [window.CASO_EJEMPLO];
    return [];
  }

  function mergeBundledCases() {
    const bundled = getBundledCases();
    let added = 0;
    bundled.forEach((raw) => {
      try {
        const data = JSON.parse(JSON.stringify(raw));
        const result = validateCase(data);
        if (!result.ok) return;
        const exists = state.casos.some((c) => c.id === data.id);
        if (!exists) { state.casos.push(data); added++; }
      } catch (_) { /* ignorar caso invalido */ }
    });
    if (added > 0) saveCatalog();
    return added;
  }

  async function init() {
    bindUI();
    loadCatalog();

    // Cargar casos incluidos (embebidos para file://). No pisa casos ya guardados por el usuario.
    mergeBundledCases();

    // Fallback: si no hay embebidos, intentar fetch del ejemplo
    if (!state.casos.length) {
      try {
        const res = await fetch('data/caso-ejemplo.json', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          const result = validateCase(data);
          if (result.ok) { state.casos.push(data); saveCatalog(); }
        }
      } catch (_) { /* se muestra boton de carga manual */ }
    }

    // asegurar caso activo valido
    if (state.activoId && !state.casos.some((c) => c.id === state.activoId)) {
      state.activoId = state.casos.length ? state.casos[0].id : null;
      saveCatalog();
    }
    if (!state.activoId && state.casos.length) {
      state.activoId = state.casos[0].id;
      saveCatalog();
    }

    renderCatalog();
    renderCase();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
