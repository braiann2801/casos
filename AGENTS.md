# AGENTS.md — Generador de Expedientes de Investigación Policial

Este documento define las reglas de negocio innegociables (invariantes) y las directrices técnicas para este proyecto. Cualquier código, interfaz, vista de impresión, esquema de datos o prompt de generación con IA que se cree o modifique debe respetar estrictamente estas reglas.

## 1. Visión del Producto

Aplicación web (priorizando frontend liviano, sin backend complejo) que permite generar, almacenar, jugar e imprimir expedientes policiales de misterio (ambientados en locaciones realistas/serias como mansiones, hospitales, manicomios, hoteles, etc.).

- **Modo de juego:** Grupal, sin interrogatorios en vivo. Toda la deducción ocurre a partir de los documentos del expediente.
- **Formato dual:** Cada caso se puede investigar tanto en pantalla como impreso en formato de carpeta física con exactamente la misma información.

## 2. Reglas de Negocio (Invariantes Innegociables)

### A. Integridad del Misterio y Anti-Spoiler (Prioridad Crítica)

- **RN-01 (Cero revelación directa o accidental):** Ningún documento del expediente (informe policial, declaración escrita, evidencia física, nota forense ni descripción de imagen) puede señalar explícitamente al culpable, ni usar adjetivos acusatorios o "delatores" que lo diferencien artificialmente del resto.
- **RN-02 (Equilibrio de sospechosos):** Prohibido generar un "culpable obvio". Todos los sospechosos deben contar con:
  - Un motivo plausible o vínculo relevante con la víctima.
  - Una oportunidad (o coartada que requiera verificación cruzada).
  - Un secreto o mentira menor (no necesariamente ligada al crimen), para que descartar inocentes exija deducción real.
- **RN-03 (Deducción autosuficiente sin interrogatorio):** Como los jugadores no pueden hacer preguntas adicionales, el 100% de la información necesaria para resolver el caso debe estar contenida en los documentos del expediente. No puede depender de datos implícitos fuera del caso.
- **RN-04 (Separación estricta: Expediente vs. Resolución):** El bloque `resolucion` (culpable, móvil real, método y reconstrucción paso a paso) debe estar completamente aislado del resto de los datos. Ni la interfaz principal ni la vista de impresión del expediente deben renderizar ni filtrar datos de la resolución.

### B. Estructura Policial y Paridad Web ↔ Impresión

- **RN-05 (Paridad exacta pantalla ↔ papel):** Todo lo visible en la vista web del caso (fichas de sospechosos con foto, ficha de víctima, escena del crimen, declaraciones, evidencias y anexos) debe poder imprimirse fielmente como carpeta física (mismos códigos de evidencia, textos e imágenes).
- **RN-06 (Elementos mínimos obligatorios por caso):** Ningún caso es válido si le falta alguno de estos 6 bloques:
  1. **Carátula del expediente:** Código de caso, locación, fecha/hora estimada del hecho y resumen policial neutro.
  2. **Perfil de la víctima:** Foto, datos personales, contexto y causa preliminar de muerte.
  3. **Escena del crimen:** Foto(s) o plano descriptivo y acta de hallazgo.
  4. **Sospechosos (mínimo 3 a 5):** Foto, perfil, relación con la víctima y declaración escrita.
  5. **Evidencias y documentos:** Pruebas cruzadas (reportes forenses, tickets, mensajes, registros de acceso, fotos de objetos, etc.).
  6. **Resolución sellada:** Culpable único, móvil, método y cadena exacta de deducción que conecta las pistas.
- **RN-07 (Línea de tiempo coherente):** Todos los horarios mencionados en declaraciones, reportes forenses y registros físicos deben pertenecer a una misma línea de tiempo validada. Las únicas contradicciones permitidas son mentiras intencionales diseñadas en el caso, y debe existir al menos una evidencia que permita demostrar cada contradicción.

### C. Generación con IA y Validación

- **RN-08 (Generación en dos fases):** Para evitar que la IA filtre al culpable durante la redacción:
  - **Fase 1 (Diseño lógico interno):** Definir culpable, método, coartadas reales, mentiras y pistas clave.
  - **Fase 2 (Redacción del expediente público):** Redactar los documentos desde la perspectiva objetiva y fría de un investigador que todavía no resolvió el caso.
- **RN-09 (Auditoría obligatoria antes de publicar/jugar):** Ningún caso nuevo entra al catálogo si falla alguna de estas verificaciones:
  - Ninguna pista delata al culpable.
  - Existen pruebas suficientes para descartar a los inocentes.
  - La resolución solo utiliza hechos presentes en el expediente.
- **RN-10 (Frontend-first / Sin backend pesado):** Cada caso debe serializarse en un esquema único (por ejemplo, un JSON autocontenido con referencias a imágenes/URLs). La app debe funcionar de forma simple (archivos locales, localStorage o carga/exportación de JSON) sin requerir infraestructura compleja.

### D. Flujo de Juego y Cierre

- **RN-11 (Acusación formal con hipótesis):** Para desbloquear el sobre de resolución, los jugadores deben seleccionar un sospechoso e ingresar/elegir su hipótesis (motivo y prueba principal).
- **RN-12 (Feedback completo al revelar):** Al confirmar la acusación, la app debe mostrar si acertaron o fallaron, junto con la reconstrucción completa de los hechos (qué pistas apuntaban al culpable y cuáles eran distractores o mentiras de inocentes).

## 3. Guía de Implementación para el Agente

- **Estética y UX:** Diseño sobrio, realista y estilo dossier/expediente policial (carpetas, etiquetas de evidencia, sellos de "CONFIDENCIAL" en la resolución).
- **Responsive / móvil:** La interfaz debe ser plenamente jugable desde celular (layout responsive, controles táctiles, texto legible, sin scroll horizontal). Los estilos móviles no deben romper la paridad ni el formato de impresión A4 definidos por RN-05.
- **Estilos de impresión (`@media print`):** Las vistas de impresión deben ocultar controles de navegación, botones de juego y el sobre de resolución. Cada sección importante (víctima, sospechosos, evidencias) debe paginarse de forma prolija (`break-inside: avoid` / saltos de página claros) para armar la carpeta física.
- **Validación de esquema:** Implementar validación estricta de datos antes de guardar o renderizar un caso nuevo (por ejemplo, usando Zod o validadores equivalentes) asegurando el cumplimiento de RN-06.
- **Cero fugas en el cliente:** Mantener la resolución colapsada/sellada en un estado separado hasta que el usuario complete la acusación formal (RN-04 y RN-11).
