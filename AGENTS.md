# AGENTS.md — Generador de Expedientes de Investigacion Policial

Este documento define las reglas de negocio innegociables (invariantes) y las directrices tecnicas para este proyecto. Cualquier codigo, interfaz, vista de impresion, esquema de datos o prompt de generacion con IA que se cree o modifique debe respetar estrictamente estas reglas.

## 1. Vision del Producto

Aplicacion web (priorizando frontend liviano, sin backend complejo) que permite generar, almacenar, jugar e imprimir expedientes policiales de misterio (ambientados en locaciones realistas/serias como mansiones, hospitales, manicomios, hoteles, etc.).

- **Modo de juego:** Grupal, sin interrogatorios en vivo. Toda la deduccion ocurre a partir de los documentos del expediente.
- **Formato dual:** Cada caso se puede investigar tanto en pantalla como impreso en formato de carpeta fisica con exactamente la misma informacion.

## 2. Reglas de Negocio (Invariantes Innegociables)

### A. Integridad del Misterio y Anti-Spoiler (Prioridad Critica)

- **RN-01 (Cero revelacion directa o accidental):** Ningun documento del expediente (informe policial, declaracion escrita, evidencia fisica, nota forense ni descripcion de imagen) puede senalar explicitamente al culpable, ni usar adjetivos acusatorios o "delatores" que lo diferencien artificialmente del resto.
- **RN-02 (Equilibrio de sospechosos):** Prohibido generar un "culpable obvio". Todos los sospechosos deben contar con:
  - Un motivo plausible o vinculo relevante con la victima.
  - Una oportunidad (o coartada que requiera verificacion cruzada).
  - Un secreto o mentira menor (no necesariamente ligada al crimen), para que descartar inocentes exija deduccion real.
- **RN-03 (Deduccion autosuficiente sin interrogatorio):** Como los jugadores no pueden hacer preguntas adicionales, el 100% de la informacion necesaria para resolver el caso debe estar contenida en los documentos del expediente. No puede depender de datos implicitos fuera del caso.
- **RN-04 (Separacion estricta: Expediente vs. Resolucion):** El bloque `resolucion` (culpable, movil real, metodo y reconstruccion paso a paso) debe estar completamente aislado del resto de los datos. Ni la interfaz principal ni la vista de impresion del expediente deben renderizar ni filtrar datos de la resolucion.

### B. Estructura Policial y Paridad Web ↔ Impresion

- **RN-05 (Paridad exacta pantalla ↔ papel):** Todo lo visible en la vista web del caso (fichas de sospechosos con foto, ficha de victima, escena del crimen, declaraciones, evidencias y anexos) debe poder imprimirse fielmente como carpeta fisica (mismos codigos de evidencia, textos e imagenes).
- **RN-06 (Elementos minimos obligatorios por caso):** Ningun caso es valido si le falta alguno de estos 6 bloques:
  1. **Caratula del expediente:** Codigo de caso, locacion, fecha/hora estimada del hecho y resumen policial neutro.
  2. **Perfil de la victima:** Foto, datos personales, contexto y causa preliminar de muerte.
  3. **Escena del crimen:** Foto(s) o plano descriptivo y acta de hallazgo.
  4. **Sospechosos (minimo 3 a 5):** Foto, perfil, relacion con la victima y declaracion escrita.
  5. **Evidencias y documentos:** Pruebas cruzadas (reportes forenses, tickets, mensajes, registros de acceso, fotos de objetos, etc.).
  6. **Resolucion sellada:** Culpable unico, movil, metodo y cadena exacta de deduccion que conecta las pistas.
- **RN-07 (Linea de tiempo coherente):** Todos los horarios mencionados en declaraciones, reportes forenses y registros fisicos deben pertenecer a una misma linea de tiempo validada. Las unicas contradicciones permitidas son mentiras intencionales disenadas en el caso, y debe existir al menos una evidencia que permita demostrar cada contradiccion.

### C. Generacion con IA y Validacion

- **RN-08 (Generacion en dos fases):** Para evitar que la IA filtre al culpable durante la redaccion:
  - **Fase 1 (Diseno logico interno):** Definir culpable, metodo, coartadas reales, mentiras y pistas clave.
  - **Fase 2 (Redaccion del expediente publico):** Redactar los documentos desde la perspectiva objetiva y fria de un investigador que todavia no resolvio el caso.
- **RN-09 (Auditoria obligatoria antes de publicar/jugar):** Ningun caso nuevo entra al catalogo si falla alguna de estas verificaciones:
  - Ninguna pista delata al culpable.
  - Existen pruebas suficientes para descartar a los inocentes.
  - La resolucion solo utiliza hechos presentes en el expediente.
- **RN-10 (Frontend-first / Sin backend pesado):** Cada caso debe serializarse en un esquema unico (por ejemplo, un JSON autocontenido con referencias a imagenes/URLs). La app debe funcionar de forma simple (archivos locales, localStorage o carga/exportacion de JSON) sin requerir infraestructura compleja.

### D. Flujo de Juego y Cierre

- **RN-11 (Acusacion formal con hipotesis):** Para desbloquear el sobre de resolucion, los jugadores deben seleccionar un sospechoso e ingresar/elegir su hipotesis (motivo y prueba principal).
- **RN-12 (Feedback completo al revelar):** Al confirmar la acusacion, la app debe mostrar si acertaron o fallaron, junto con la reconstruccion completa de los hechos (que pistas apuntaban al culpable y cuales eran distractores o mentiras de inocentes).

## 3. Guia de Implementacion para el Agente

- **Estetica y UX:** Diseno sobrio, realista y estilo dossier/expediente policial (carpetas, etiquetas de evidencia, sellos de "CONFIDENCIAL" en la resolucion).
- **Responsive / movil:** La interfaz debe ser plenamente jugable desde celular (layout responsive, controles tactiles, texto legible, sin scroll horizontal). Los estilos moviles no deben romper la paridad ni el formato de impresion A4 definidos por RN-05.
- **Estilos de impresion (`@media print`):** Las vistas de impresion deben ocultar controles de navegacion, botones de juego y el sobre de resolucion. Cada seccion importante (victima, sospechosos, evidencias) debe paginarse de forma prolija (`break-inside: avoid` / saltos de pagina claros) para armar la carpeta fisica.
- **Validacion de esquema:** Implementar validacion estricta de datos antes de guardar o renderizar un caso nuevo (por ejemplo, usando Zod o validadores equivalentes) asegurando el cumplimiento de RN-06.
- **Cero fugas en el cliente:** Mantener la resolucion colapsada/sellada en un estado separado hasta que el usuario complete la acusacion formal (RN-04 y RN-11).
