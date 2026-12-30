// Bundle autogenerado de los 5 expedientes incluidos (UTF-8).
// Regenerar con: node scripts/generarBundle.js
window.CASOS_INCLUIDOS = [
  {
    "id": "caso-clinica-santa-iris",
    "caratula": {
      "codigo": "EXP-2026-087-CSI",
      "titulo": "Turno cerrado en Clinica Santa Iris",
      "locacion": "Clinica Privada Santa Iris, Calle Los Aromos 355, Planta Alta - Oficina de Archivo",
      "fechaHoraHecho": "2026-05-07 22:30 - 22:45 (estimada, hora del sistema)",
      "fechaReporte": "2026-05-07 23:15",
      "unidad": "Division de Investigaciones - Unidad de Homicidios",
      "resumenPolicial": "La directora administrativa Adriana Molina (46) fue hallada sin vida en la Oficina de Archivo de la planta alta de la Clinica Santa Iris durante el turno noche del 07/05/2026. El medico de guardia dio aviso tras subir a dejar un formulario firmado. Se preservaron ambos pisos y se relevaron accesos electronicos, camaras, inventarios de dotacion y registros de mantenimiento. Se toman declaraciones al personal del turno y a una visitante registrada. Se solicita cotejar los horarios de los relojes del edificio con el servidor de accesos antes de establecer conclusiones temporales."
    },
    "victima": {
      "nombre": "Adriana Beatriz Molina",
      "edad": 46,
      "ocupacion": "Directora administrativa de clinica",
      "foto": "assets/exp-clinica-santa-iris/victima.svg",
      "descripcionFisica": "Cabello castano oscuro por los hombros, contextura media, 1,65 m.",
      "contexto": "Realizaba el cierre administrativo del turno noche y revisaba faltantes de insumos, planillas de guardia y reportes de farmacia. Habia dejado programadas dos reuniones breves en la Oficina de Archivo de planta alta, una con personal de limpieza y otra con personal de enfermeria. Permanecia en la planta alta al momento del hecho.",
      "causaPreliminar": "Fallecimiento compatible con asfixia mecanica por constriccion cervical con elemento blando de aproximadamente 4 cm de ancho. Se observan residuos de oxido de zinc y almidon en la region cervical. No se observan lesiones compatibles con caida desde altura ni signos de lucha extensa. Dictamen definitivo pendiente de autopsia.",
      "pertenencias": [
        "Llave de oficina de archivo",
        "Telefono celular institucional",
        "Credencial administrativa",
        "Carpeta con planillas de control",
        "Sobre de arqueo de caja"
      ]
    },
    "escenaCrimen": {
      "lugar": "Oficina de Archivo, Planta Alta, Clinica Privada Santa Iris (edificio de 2 pisos)",
      "foto": "assets/exp-clinica-santa-iris/escena.svg",
      "descripcionFoto": "Croquis de la clinica en dos pisos: planta baja (recepcion, consultorio 1, farmacia, sala de espera, pasillo de guardia, escalera, lavanderia/deposito, entrada trasera) y planta alta (oficina/archivo, sala de reuniones, bano, pasillo, escalera, archivo secundario, administracion). Se marca el reloj de pared del pasillo de planta alta y la conexion por escalera interna.",
      "actaHallazgo": "A las 23:15 el Dr. Marcelo Rios subio a la planta alta para dejar un formulario firmado y hallo a Adriana Molina en el piso, junto al escritorio de la Oficina de Archivo (punto B), con la silla volcada. La puerta de la oficina estaba semicerrada, sin signos de forzamiento. La ventana se encontraba cerrada. Sobre el escritorio habia carpetas y un sobre de arqueo abierto (punto A). En el pasillo de planta alta, cerca del acceso a escalera, se observo un boton plastico azul con hilo desprendido (punto C). En planta baja, en el area de lavanderia/deposito, se encontro un canasto de ropa sucia y un contenedor de residuos (punto D). Se preservaron ambos pisos.",
      "observaciones": [
        "La escalera interna conecta la planta baja (guardia/pasillo) con la planta alta (pasillo de oficinas); es la via principal entre pisos.",
        "El reloj de pared del pasillo de planta alta se encuentra visible desde la escalera; su desfase respecto del servidor de accesos debe verificarse.",
        "La entrada trasera de planta baja y el cuarto de medicacion/farmacia tienen control de acceso electronico.",
        "No se hallo el elemento presuntamente usado para la constriccion en la oficina.",
        "Se levantaron huellas, muestras de fibra y residuos en escritorio, zona del hallazgo y contenedores de planta baja."
      ]
    },
    "sospechosos": [
      {
        "id": "s1",
        "nombre": "Marcelo Rios",
        "edad": 38,
        "ocupacion": "Medico de guardia",
        "relacionVictima": "Medico de turno nocturno; la victima estaba revisando sus planillas de horas y servicios.",
        "foto": "assets/exp-clinica-santa-iris/sospechoso1.svg",
        "perfil": "Realizaba guardia en consultorio 1 de planta baja, con atencion de pacientes y movilidad entre consultorio y farmacia.",
        "motivo": "La revision administrativa de la victima podia dejar en evidencia irregularidades en sus registros de guardia.",
        "oportunidad": "Estaba de turno en la clinica durante toda la franja y tenia credencial con acceso a ambos pisos.",
        "secreto": "Cargaba horas de guardia no realizadas en algunas planillas.",
        "declaracion": "Estuve en consultorio 1 casi toda la noche atendiendo pacientes. Cerca de las 22:40 baje a farmacia de planta baja a buscar medicacion inyectable y volvi al consultorio. No subi a la oficina de archivo antes de las 23:15. A esa hora subi a dejar un formulario firmado y encontre a Adriana en el piso."
      },
      {
        "id": "s2",
        "nombre": "Noelia Benitez",
        "edad": 31,
        "ocupacion": "Enfermera de planta",
        "relacionVictima": "Enfermera del turno noche; habia pedido cambios de horario que la victima no autorizo y tenia pendiente una revision de retiros de farmacia.",
        "foto": "assets/exp-clinica-santa-iris/sospechoso2.svg",
        "perfil": "Cumplia turno en estacion de enfermeria y botiquin de planta baja, con tareas de reposicion de materiales y registro de medicacion.",
        "motivo": "La negativa de la victima a sus cambios de turno y la revision de los retiros de ansioliticos le generaban un conflicto laboral y personal.",
        "oportunidad": "Tenia credencial para circular por areas internas y habia sido citada a la planta alta durante la noche.",
        "secreto": "Retiraba ansioliticos del stock de farmacia sin registro para consumo personal.",
        "declaracion": "Hice rondas en planta baja. Subi a planta alta alrededor de las 21:35 para buscar formularios al archivo secundario y baje cerca de las 21:45. Despues de las 21:45 no volvi a subir. Estuve en estacion de enfermeria y sala de espera hasta que se dio el aviso."
      },
      {
        "id": "s3",
        "nombre": "Facundo Vera",
        "edad": 29,
        "ocupacion": "Encargado de limpieza",
        "relacionVictima": "Personal de limpieza; la victima habia dejado un reclamo por faltantes de insumos y le habia citado para una notificacion.",
        "foto": "assets/exp-clinica-santa-iris/sospechoso3.svg",
        "perfil": "Realizaba tareas de limpieza en ambos pisos con carro de insumos y credencial de servicio.",
        "motivo": "El reclamo por faltantes podia derivar en una sancion o la perdida de su trabajo.",
        "oportunidad": "Circulaba por la clinica con credencial de servicio y acceso a areas operativas y a la oficina de archivo.",
        "secreto": "Se llevaba insumos descartables de la clinica para revenderlos.",
        "declaracion": "Limpie sectores de planta baja hasta las 22:00. Despues estuve en lavanderia y deposito de planta baja ordenando ropa y materiales hasta las 22:40. No subi a planta alta despues de las 21:50."
      },
      {
        "id": "s4",
        "nombre": "Graciela Soto",
        "edad": 52,
        "ocupacion": "Contadora externa",
        "relacionVictima": "Prestaba servicio contable externo; la victima revisaba reportes de facturacion que ella preparaba.",
        "foto": "assets/exp-clinica-santa-iris/sospechoso4.svg",
        "perfil": "Asistio a la clinica esa noche para entregar documentacion administrativa y firmar planillas.",
        "motivo": "La revision de la victima podia detectar desajustes en reportes de facturacion a su cargo.",
        "oportunidad": "Estuvo en la clinica durante el comienzo de la noche, en el area de administracion de planta alta.",
        "secreto": "Habia desviado montos menores en rendiciones de facturacion.",
        "declaracion": "Llegue a las 20:30 para entregar papeles a Adriana. Nos vimos en el area de administracion de planta alta, firme unas planillas y me fui. Sali por la puerta principal alrededor de las 21:10 y no regrese."
      },
      {
        "id": "s5",
        "nombre": "Damin Ferrer",
        "edad": 44,
        "ocupacion": "Tecnico de mantenimiento externo",
        "relacionVictima": "Contratista de mantenimiento; la victima habia reclamado por un arreglo de calefaccion incompleto en el archivo.",
        "foto": "assets/exp-clinica-santa-iris/sospechoso5.svg",
        "perfil": "Ingreso por la entrada trasera con maletin de herramientas para revisar la calefaccion de la Oficina de Archivo.",
        "motivo": "El reclamo de la victima podia derivar en la rescision de su contrato con la clinica.",
        "oportunidad": "Tenia orden de trabajo para acceder a la Oficina de Archivo de planta alta y credencial de entrada trasera esa noche.",
        "secreto": "Habia facturado materiales que no reemplazo en una reparacion anterior.",
        "declaracion": "Ingrese por la entrada trasera cerca de las 22:00 segun la orden de trabajo. Subi a revisar el radiador del archivo, cerre la puerta al bajar antes de las 22:20 y estuve en el pasillo posterior hasta retirarme por la misma entrada a las 22:50. No hable con Adriana esa noche."
      }
    ],
    "evidencias": [
      {
        "id": "E-01",
        "tipo": "Forense",
        "titulo": "Informe medico-legal preliminar",
        "descripcion": "Causa preliminar compatible con asfixia mecanica por constriccion cervical con elemento blando de ancho aproximado de 4 cm. Se observan residuos de oxido de zinc y almidon en la piel del cuello. Hora estimada del hecho: entre 22:30 y 22:45 (hora sincronizada del servidor). No se observan lesiones por caida ni signos de lucha extensa. Dictamen definitivo pendiente de autopsia.",
        "foto": null
      },
      {
        "id": "E-02",
        "tipo": "Fisica",
        "titulo": "Fragmento de guante descartable",
        "descripcion": "Fragmento de guante descartable azul, talla mediana, hallado en el piso junto al escritorio (zona A). Sin residuos quimicos identificables ni huellas aprovechables. El modelo y la talla corresponden tanto a la dotacion de limpieza como a los guantes de nitrilo del puesto de enfermeria.",
        "foto": null
      },
      {
        "id": "E-03",
        "tipo": "Fisica",
        "titulo": "Boton plastico azul con hilo",
        "descripcion": "Boton plastico azul de cuatro agujeros hallado en el pasillo de planta alta, cerca del acceso a la escalera (sector C), con hilo azul oscuro desprendido. La institucion utiliza el mismo modelo de boton tanto en los uniformes de limpieza como en las batas de enfermeria.",
        "foto": null
      },
      {
        "id": "E-04",
        "tipo": "Documento",
        "titulo": "Registro electronico de accesos (hora del servidor)",
        "descripcion": "20:31 ingreso tarjeta visitante (G. Soto) puerta principal. 21:08 egreso tarjeta visitante. 21:36 tarjeta S2 abre Archivo Secundario PA. 21:44 tarjeta S2 abre estacion de enfermeria PB. 22:04 tarjeta S5 abre entrada trasera. 22:08 tarjeta S5 abre Oficina/Archivo PA. 22:18 tarjeta S5 cierra Oficina/Archivo PA. 22:26 tarjeta S3 abre Oficina/Archivo PA. 22:31 tarjeta S3 cierra Oficina/Archivo PA. 22:34 tarjeta S2 abre Oficina/Archivo PA. 22:43 tarjeta S1 abre Farmacia PB. 22:44 tarjeta S2 cierra Oficina/Archivo PA. 22:46 tarjeta S2 abre estacion de enfermeria PB. 22:50 tarjeta S5 egreso entrada trasera. 23:14 tarjeta S1 abre acceso pasillo PA.",
        "foto": "assets/exp-clinica-santa-iris/evidencia-accesos.svg"
      },
      {
        "id": "E-05",
        "tipo": "Camara",
        "titulo": "Camara de planta baja (pasillo y escalera)",
        "descripcion": "21:05 se observa a Graciela Soto retirarse hacia la puerta principal. 21:34 Noelia Benitez sube por escalera interna. 21:44 Noelia Benitez baja por escalera interna. 22:05 se observa a Damin Ferrer en el pasillo posterior con maletin de herramientas. 22:20 Facundo Vera sube por escalera interna con carro de limpieza. 22:32 se registran dos figuras en la escalera en sentidos opuestos; el solapamiento de cuadros no permite distinguir el orden de paso. 22:41 Marcelo Rios camina desde consultorio 1 hacia farmacia. 23:14 Marcelo Rios sube por escalera interna. Todos los horarios corresponden al servidor sincronizado.",
        "foto": null
      },
      {
        "id": "E-06",
        "tipo": "Documento",
        "titulo": "Roster de turno y agenda de la victima",
        "descripcion": "Roster turno noche 07/05: Medico de guardia Marcelo Rios; Enfermeria Noelia Benitez; Limpieza Facundo Vera (20:00-00:00); mantenimiento externo Damin Ferrer (orden 22:00-22:50). Agenda manuscrita de Adriana Molina: '22:30 (hora del reloj del pasillo) - Archivo PA - entrega de notificacion a personal de limpieza', y a continuacion: 'reunion posterior con enfermeria por retiros de farmacia'.",
        "foto": null
      },
      {
        "id": "E-07",
        "tipo": "Documento",
        "titulo": "Inventario y control de carro de limpieza",
        "descripcion": "Planilla del carro de Facundo Vera: guantes descartables azules (1 par asignado), lavandina, desinfectante, bolsas, panos. Observacion del supervisor a las 21:40: 'un guante azul deteriorado se descarta en lavanderia; se repone par completo desde deposito'. Al cierre del turno el par asignado figura completo y sin faltantes.",
        "foto": null
      },
      {
        "id": "E-08",
        "tipo": "Documento",
        "titulo": "Reporte de farmacia y movimientos",
        "descripcion": "Registro de farmacia: faltantes de ansioliticos en controles previos. Movimientos del 07/05: 21:39 retiro registrado por sistema con credencial S2 anotado como 'reposicion', sin vale firmado. 22:43 acceso y retiro de medicacion inyectable por S1 con receta de paciente de guardia. No se registran movimientos de S3 ni de S5 en farmacia.",
        "foto": null
      },
      {
        "id": "E-09",
        "tipo": "Digital",
        "titulo": "Borrador en computadora de la victima",
        "descripcion": "Borrador sin enviar guardado a las 21:55: 'Dejar asentado reclamo formal por faltantes de insumos. Entrega de notificacion a limpieza a las 22:30 segun reloj del pasillo. Luego revisar con enfermeria los retiros de ansioliticos y el inventario de botiquin'.",
        "foto": null
      },
      {
        "id": "E-10",
        "tipo": "Fisica",
        "titulo": "Prenda hallada en lavanderia (PB)",
        "descripcion": "En el canasto de ropa sucia de lavanderia (punto D) se hallo una bata de enfermeria de color azul con etiqueta interna ilegible por lavados y mancha de almidon en la manga. Le falta el boton superior delantero; el ojal presenta hilo azul oscuro roto, compatible por tipo y color con E-03. En el mismo canasto hay prendas de uniforme de limpieza del turno.",
        "foto": null
      },
      {
        "id": "E-11",
        "tipo": "Documento",
        "titulo": "Inventario del botiquin de enfermeria",
        "descripcion": "Control de botiquin firmado por Noelia Benitez a las 21:15: figura presente un rollo de vendaje elastico de 4 cm, lote AB-118. En el control posterior al hallazgo el rollo no se encuentra en el botiquin y no se registra reposicion ni devolucion. Los vendajes de ese lote contienen oxido de zinc y almidon.",
        "foto": null
      },
      {
        "id": "E-12",
        "tipo": "Fisica",
        "titulo": "Filamento de gasa en contenedor de lavanderia",
        "descripcion": "Filamento de gasa blanca con residuos de oxido de zinc y almidon hallado dentro de una bolsa de residuos de enfermeria depositada en el contenedor de lavanderia de planta baja (punto D). Las caracteristicas del material son compatibles con los residuos descriptos en E-01 y con el lote registrado en E-11.",
        "foto": null
      },
      {
        "id": "E-13",
        "tipo": "Documento",
        "titulo": "Informe de sincronizacion horaria",
        "descripcion": "Verificacion realizada a las 23:20 entre el reloj de pared del pasillo de planta alta, el reloj del consultorio 1 y el servidor de accesos/camaras: el reloj del pasillo de planta alta se encuentra 7 minutos atrasado respecto del servidor; el reloj del consultorio 1 y el servidor estan sincronizados. Las anotaciones manuscritas de la planta alta se realizan tomando como referencia el reloj del pasillo.",
        "foto": null
      },
      {
        "id": "E-14",
        "tipo": "Documento",
        "titulo": "Orden de trabajo de mantenimiento",
        "descripcion": "Orden Nro. 418 firmada para Damin Ferrer: 'Revision de radiador y calefaccion en Oficina/Archivo PA, ingreso 22:00, egreso 22:50 por entrada trasera'. El registro de entrada trasera (E-04) y la camara del pasillo posterior (E-05) coinciden con la franja de la orden.",
        "foto": null
      },
      {
        "id": "E-15",
        "tipo": "Testimonial",
        "titulo": "Declaracion escrita de recepcion",
        "descripcion": "La recepcionista de turno dejo constancia: 'A las 22:28 (hora del servidor) la senora Molina llamo para pedir que se demore el ingreso de visitantes a planta alta hasta que ella avise. No se registro ningun visitante despues de esa llamada. El reloj del pasillo de arriba siempre se ha visto atrasado respecto del mostrador'.",
        "foto": null
      },
      {
        "id": "E-16",
        "tipo": "Documento",
        "titulo": "Ficha de atencion de consultorio 1",
        "descripcion": "Registro de pacientes del consultorio 1 de planta baja con sello del servidor: firmas de ingreso y egreso de pacientes a las 22:35 y 22:48, con anotaciones de evolucion manuscritas por el Dr. Marcelo Rios en ambas horas.",
        "foto": null
      },
      {
        "id": "E-17",
        "tipo": "Fisica",
        "titulo": "Sobre de arqueo sobre el escritorio",
        "descripcion": "Sobre de arqueo abierto sobre el escritorio de la Oficina de Archivo (punto A). El conteo de efectivo y cheques realizado en el lugar coincide con el ultimo arqueo registrado a las 20:55, sin faltantes ni diferencias.",
        "foto": null
      },
      {
        "id": "E-18",
        "tipo": "Documento",
        "titulo": "Registro de bolsa de residuos biologicos",
        "descripcion": "Planilla de cierre de enfermeria: bolsa RB-2272 pesada a las 22:45 con un incremento de 280 g respecto del turno anterior, depositada en el contenedor de residuos de lavanderia de planta baja (punto D). El asiento no lleva firma del operador que la deposito.",
        "foto": null
      }
    ],
    "lineaTiempo": [
      {
        "hora": "20:30",
        "evento": "Graciela Soto llega a la clinica para entregar documentacion administrativa.",
        "fuente": "Declaracion S4"
      },
      {
        "hora": "20:31",
        "evento": "Ingreso registrado de tarjeta visitante de Graciela Soto por puerta principal.",
        "fuente": "E-04"
      },
      {
        "hora": "21:00",
        "evento": "Firma de planillas en administracion de planta alta entre Adriana Molina y Graciela Soto.",
        "fuente": "Declaracion S4 / E-06"
      },
      {
        "hora": "21:08",
        "evento": "Egreso registrado de Graciela Soto por puerta principal.",
        "fuente": "E-04"
      },
      {
        "hora": "21:15",
        "evento": "Noelia Benitez firma el inventario del botiquin con el rollo de vendaje elastico lote AB-118 presente.",
        "fuente": "E-11"
      },
      {
        "hora": "21:20",
        "evento": "Reunion breve entre Adriana Molina y Marcelo Rios en administracion de planta alta por planillas de guardia.",
        "fuente": "E-06 / Declaracion S1"
      },
      {
        "hora": "21:34",
        "evento": "Camara registra a Noelia Benitez subiendo por la escalera interna.",
        "fuente": "E-05"
      },
      {
        "hora": "21:36",
        "evento": "Tarjeta de Noelia Benitez abre Archivo Secundario de planta alta.",
        "fuente": "E-04"
      },
      {
        "hora": "21:39",
        "evento": "Movimiento en farmacia con credencial S2 anotado como reposicion sin vale firmado.",
        "fuente": "E-08"
      },
      {
        "hora": "21:40",
        "evento": "Supervisor registra en la planilla del carro de limpieza el descarte de un guante azul deteriorado y la reposicion del par.",
        "fuente": "E-07"
      },
      {
        "hora": "21:44",
        "evento": "Tarjeta S2 abre estacion de enfermeria PB y camara registra a Noelia Benitez bajando.",
        "fuente": "E-04 / E-05"
      },
      {
        "hora": "21:50",
        "evento": "Damin Ferrer ingresa por la entrada trasera con maletin de herramientas.",
        "fuente": "E-05 / E-14"
      },
      {
        "hora": "21:55",
        "evento": "Se guarda el borrador en la computadora de la victima con la notificacion a limpieza y la revision posterior con enfermeria.",
        "fuente": "E-09"
      },
      {
        "hora": "22:04",
        "evento": "Tarjeta de Damin Ferrer abre la entrada trasera.",
        "fuente": "E-04"
      },
      {
        "hora": "22:05",
        "evento": "Camara observa a Damin Ferrer en el pasillo posterior con maletin de herramientas.",
        "fuente": "E-05"
      },
      {
        "hora": "22:08",
        "evento": "Tarjeta de Damin Ferrer abre Oficina/Archivo de planta alta segun orden de trabajo.",
        "fuente": "E-04 / E-14"
      },
      {
        "hora": "22:18",
        "evento": "Tarjeta de Damin Ferrer cierra Oficina/Archivo de planta alta.",
        "fuente": "E-04"
      },
      {
        "hora": "22:20",
        "evento": "Camara registra a Facundo Vera subiendo por la escalera interna con carro de limpieza.",
        "fuente": "E-05"
      },
      {
        "hora": "22:26",
        "evento": "Tarjeta de Facundo Vera abre Oficina/Archivo de planta alta.",
        "fuente": "E-04"
      },
      {
        "hora": "22:28",
        "evento": "La victima llama a recepcion para pedir que se demore el ingreso de visitantes a planta alta.",
        "fuente": "E-15"
      },
      {
        "hora": "22:30 (hora del reloj PA)",
        "evento": "Cita de la agenda de la victima para entrega de notificacion a limpieza; equivale a 22:37 en hora del servidor.",
        "fuente": "E-06 / E-13"
      },
      {
        "hora": "22:30-22:45",
        "evento": "Franja estimada del hecho segun informe medico-legal (hora del servidor).",
        "fuente": "E-01"
      },
      {
        "hora": "22:31",
        "evento": "Tarjeta de Facundo Vera cierra Oficina/Archivo de planta alta.",
        "fuente": "E-04"
      },
      {
        "hora": "22:32",
        "evento": "Camara registra dos figuras en la escalera en sentidos opuestos: Facundo Vera baja y Noelia Benitez sube.",
        "fuente": "E-05"
      },
      {
        "hora": "22:34",
        "evento": "Tarjeta de Noelia Benitez abre Oficina/Archivo de planta alta.",
        "fuente": "E-04"
      },
      {
        "hora": "22:35",
        "evento": "Firma de paciente en consultorio 1 de planta baja por el Dr. Marcelo Rios.",
        "fuente": "E-16"
      },
      {
        "hora": "22:41",
        "evento": "Camara registra a Marcelo Rios caminando de consultorio 1 a farmacia en planta baja.",
        "fuente": "E-05"
      },
      {
        "hora": "22:43",
        "evento": "Tarjeta de Marcelo Rios abre farmacia PB; retiro de medicacion inyectable con receta de paciente.",
        "fuente": "E-04 / E-08"
      },
      {
        "hora": "22:44",
        "evento": "Tarjeta de Noelia Benitez cierra Oficina/Archivo de planta alta; camara la registra bajando por la escalera.",
        "fuente": "E-04 / E-05"
      },
      {
        "hora": "22:45",
        "evento": "Bolsa RB-2272 de residuos biologicos pesada con incremento de 280 g y depositada en contenedor de lavanderia PB.",
        "fuente": "E-18"
      },
      {
        "hora": "22:46",
        "evento": "Tarjeta de Noelia Benitez abre estacion de enfermeria de planta baja.",
        "fuente": "E-04"
      },
      {
        "hora": "22:48",
        "evento": "Firma de egreso de paciente en consultorio 1 de planta baja por el Dr. Marcelo Rios.",
        "fuente": "E-16"
      },
      {
        "hora": "22:50",
        "evento": "Tarjeta de Damin Ferrer registra egreso por entrada trasera.",
        "fuente": "E-04 / E-14"
      },
      {
        "hora": "23:14",
        "evento": "Camara y tarjeta registran a Marcelo Rios subiendo por escalera interna hacia pasillo PA.",
        "fuente": "E-04 / E-05"
      },
      {
        "hora": "23:15",
        "evento": "Marcelo Rios halla a la victima en la Oficina/Archivo de planta alta y da aviso.",
        "fuente": "Acta de hallazgo"
      },
      {
        "hora": "23:20",
        "evento": "Verificacion de relojes: el reloj del pasillo de planta alta esta 7 minutos atrasado respecto del servidor.",
        "fuente": "E-13"
      }
    ],
    "resolucion": {
      "culpableId": "s2",
      "culpableNombre": "Noelia Benitez",
      "motivoReal": "La victima habia programado revisar con enfermeria los retiros de ansioliticos (E-08, E-09) y la negativa previa a sus cambios de turno agravaba su situacion laboral. Noelia temia perder el empleo y verse expuesta por el faltante de ansioliticos y del botiquin.",
      "metodo": "Aprovecho el ingreso autorizado a la Oficina/Archivo de planta alta a las 22:34 (hora del servidor) para atacar a la victima por constriccion cervical con un vendaje elastico de 4 cm del botiquin de enfermeria (lote AB-118). Retiro el vendaje dentro de la bolsa de residuos biologicos RB-2272, la deposito en el contenedor de lavanderia a las 22:45 y bajo a estacion de enfermeria a las 22:44-22:46.",
      "reconstruccion": [
        "El informe forense (E-01) describe constriccion con elemento blando de aproximadamente 4 cm y residuos de oxido de zinc y almidon en el cuello, con una franja estimada de 22:30 a 22:45 en hora del servidor. El inventario de botiquin (E-11) acredita que Noelia Benitez firmo a las 21:15 la presencia de un rollo de vendaje elastico de 4 cm del lote AB-118, que luego no figura en el botiquin; ese lote contiene oxido de zinc y almidon.",
        "El reloj de pared del pasillo de planta alta estaba 7 minutos atrasado (E-13). Por eso la cita escrita por la victima a las '22:30 (hora del reloj del pasillo)' en su agenda y borrador (E-06, E-09) corresponde en realidad a las 22:37 del servidor, no a las 22:30. Ese ajuste desplaza la reunión fuera del paso de Facundo Vera por la oficina (22:26-22:31, E-04) y la sitúa dentro del ingreso de Noelia Benitez (22:34-22:44, E-04).",
        "La camara de escalera (E-05) registra a las 22:32 dos figuras cruzandose en sentidos opuestos, sin orden claro. El registro electronico (E-04) resuelve la ambiguedad: Facundo cierra la Oficina/Archivo a las 22:31 y Noelia la abre a las 22:34.",
        "Noelia Benitez declaro que despues de las 21:45 no volvio a subir a planta alta (declaracion S2), pero la camara (E-05) la registra subiendo a las 22:32 y la tarjeta S2 abre y cierra la Oficina/Archivo a las 22:34 y 22:44 (E-04). Esa es la contradiccion central y es demostrable con dos fuentes independientes.",
        "El filamento de gasa con oxido de zinc y almidon hallado en la bolsa de residuos de enfermeria depositada en lavanderia (E-12), el incremento de 280 g registrado en la bolsa RB-2272 a las 22:45 (E-18) y la ausencia del rollo de vendaje del botiquin (E-11) cierran la cadena fisica sin que ningun objeto lleve nombre ni iniciales.",
        "Facundo Vera es un candidato valido: tenia motivo por el reclamo de insumos, mentio sobre no haber subido y estuvo en la Oficina/Archivo entre 22:26 y 22:31, dentro de la franja forense amplia (E-01, E-04, E-05). Sin embargo, la cita de la agenda corregida por E-13 era a las 22:37, posterior a su salida; el guante azul (E-02) y el boton (E-03) son compatibles con su dotacion y con la de enfermeria, y la planilla de las 21:40 (E-07) explica el guante faltante como un descarte registrado, no como indicio de agresion.",
        "Marcelo Rios queda descartado para la franja critica: las firmas de pacientes en consultorio 1 a las 22:35 y 22:48 (E-16), la camara a las 22:41 (E-05) y la tarjeta en farmacia a las 22:43 (E-04, E-08) lo ubican en planta baja durante todo el intervalo 22:30-22:45. Su reunion con la victima a las 21:20 (E-06) explica el motivo sin darle oportunidad en ese momento.",
        "Damin Ferrer tenia orden de trabajo para el archivo y acceso real (E-04, E-14), pero su ingreso a la Oficina/Archivo fue de 22:08 a 22:18, antes de la franja forense, y su egreso por entrada trasera a las 22:50 (E-04) es posterior al hallazgo de la bolsa de residuos en lavanderia (E-18).",
        "Graciela Soto queda descartada por horario: ingreso 20:31 y egreso 21:08 por puerta principal (E-04), confirmado por camara a las 21:05 (E-05), antes de la reunion y del hecho.",
        "El sobre de arqueo abierto (E-17) coincide con el ultimo conteo sin diferencias, por lo que el conflicto no era economico: los documentos de la victima (E-08, E-09) orientan la problematica hacia los registros de farmacia y botiquin."
      ],
      "pistasClave": [
        "E-01",
        "E-04",
        "E-05",
        "E-06",
        "E-09",
        "E-11",
        "E-12",
        "E-13",
        "E-18"
      ],
      "distractores": [
        "El fragmento de guante azul (E-02) y el boton plastico azul (E-03) son compatibles por igual con la dotacion de limpieza y con la bata de enfermeria hallada en lavanderia (E-10); no identifican a ningun sospechoso por si solos.",
        "La mentira de Facundo Vera sobre no haber subido a planta alta (declaracion S3 vs. E-04/E-05) es real y esta demostrada, pero responde a su secreto laboral y a la reunion de las 22:30 (hora atrasada = 22:37 real, E-13), posterior a su salida de la oficina.",
        "El regimen de horas de guardia del Dr. Rios (E-06, declaracion S1) y su paso a farmacia (E-08) le dan motivo, pero E-16, E-05 y E-04 lo ubican en planta baja en la franja critica.",
        "El acceso de Damin Ferrer al archivo (E-04, E-14) y el reclamo previo de la victima lo vuelven plausible, pero su permanencia en la oficina termino a las 22:18 (E-04).",
        "Los desajustes de facturacion vinculados a Graciela Soto y el sobre de arqueo abierto (E-17) sugieren un movil economico general, descartado por el conteo en orden y por su egreso a las 21:08 (E-04)."
      ]
    }
  },
  {
    "id": "caso-hotel-mirador-214",
    "caratula": {
      "codigo": "EXP-2026-214-HM",
      "titulo": "Muerte en la habitacion 214",
      "locacion": "Hotel Mirador, Av. Costanera 1240, habitacion 214, 2º piso",
      "fechaHoraHecho": "2026-04-18 23:00 - 23:40 (estimada)",
      "fechaReporte": "2026-04-19 07:20",
      "unidad": "Division de Investigaciones - Unidad de Homicidios",
      "resumenPolicial": "El huesped Martin Salcedo (42) fue hallado sin vida en la habitacion 214 del Hotel Mirador durante la manana del 19/04/2026. El personal de limpieza ingreso con tarjeta maestra tras ausencia de respuesta. Se preservo la escena y se recolectaron indicios de la habitacion, del pasillo del 2º piso, de recepcion y de areas de servicio. La causa preliminar se encuentra bajo estudio toxicologico. Se toman declaraciones a huespedes y personal con acceso o contacto relevante en la franja horaria."
    },
    "victima": {
      "nombre": "Martin Ezequiel Salcedo",
      "edad": 42,
      "ocupacion": "Consultor comercial independiente",
      "foto": "assets/exp-hotel-mirador/victima.svg",
      "descripcionFisica": "Cabello castano corto, complexion media, 1,76 m.",
      "contexto": "Se hospedaba solo desde el 17/04/2026 por un viaje de trabajo. Habia informado a recepcion que recibiria documentacion relacionada con una reunion privada y habia solicitado una botella de agua durante la noche. Mantenia comunicaciones laborales frecuentes y una disputa contractual pendiente.",
      "causaPreliminar": "Fallecimiento compatible con depresion respiratoria por sedante de uso medico (zolpidem) en concentracion elevada. No se detecta alcohol. La ingestion estimada se ubica entre 60 y 90 minutos antes del deceso. Dictamen definitivo pendiente de confirmacion de laboratorio.",
      "pertenencias": [
        "Telefono celular (bloqueado)",
        "Billetera con documentos",
        "Notebook cerrada sobre el escritorio",
        "Tarjeta de habitacion 214"
      ]
    },
    "escenaCrimen": {
      "lugar": "Habitacion 214, Hotel Mirador (2º piso)",
      "foto": "assets/exp-hotel-mirador/escena.svg",
      "descripcionFoto": "Plano esquematico de la habitacion 214 con bano, cama, escritorio, minibar y acceso al balcon; se indica el pasillo del 2º piso, la escalera de servicio y la ubicacion del mostrador de recepcion en planta baja.",
      "actaHallazgo": "A las 07:20 la camarera Lucia Ferrer ingreso con tarjeta maestra por falta de respuesta. Hallo a la victima sentada en el suelo, recostada lateralmente contra la cama (punto C). La puerta principal estaba cerrada sin signos de fuerza. La puerta balcon estaba con pestillo interno abierto (punto B). Sobre el escritorio se observaron una taza con resto de infusion, una botella de agua abierta y un sobre cerrado (punto A). La cama estaba deshecha de forma parcial. No se observaron signos de lucha visibles.",
      "observaciones": [
        "Ventana/balcon con vista a patio de servicio interno.",
        "Cerradura electronica sin danos; el registro de accesos se sincroniza con el servidor del hotel.",
        "Se levantaron huellas y muestras de la taza, la botella, el sobre y el blister del bano.",
        "El pasillo del 2º piso y el mostrador de recepcion cuentan con camaras con angular distinto."
      ]
    },
    "sospechosos": [
      {
        "id": "s1",
        "nombre": "Valeria Nunez",
        "edad": 39,
        "ocupacion": "Socia comercial de la victima",
        "relacionVictima": "Socia en un proyecto de consultoria; viajaron a la misma ciudad por reuniones separadas.",
        "foto": "assets/exp-hotel-mirador/sospechoso1.svg",
        "perfil": "Se alojaba en el mismo hotel (habitacion 308). Declaro tensiones administrativas recientes por un contrato en disputa.",
        "motivo": "Disputa por la firma de un contrato que dejaba a Valeria fuera de una comision importante.",
        "oportunidad": "Estuvo en el 2º piso durante la noche; dice que fue a dejar documentos bajo la puerta y se retiro.",
        "secreto": "Intento negociar a espaldas de la victima con el cliente del contrato, pero no lo concreto.",
        "declaracion": "Llegue al hotel cerca de las 22:30. Subi al segundo piso alrededor de las 22:50 para dejar un sobre con papeles del contrato en la puerta de Martin; no toque la puerta ni entre. Me quede en el pasillo menos de un minuto y volvi a mi habitacion 308. No volvi a verlo."
      },
      {
        "id": "s2",
        "nombre": "Diego Paredes",
        "edad": 34,
        "ocupacion": "Recepcionista nocturno",
        "relacionVictima": "Empleado del hotel; atendio el check-in, los pedidos de habitacion y el control de llamadas.",
        "foto": "assets/exp-hotel-mirador/sospechoso2.svg",
        "perfil": "Turno nocturno de 22:00 a 06:00. Responsable del mostrador, de los pedidos a housekeeping y de la bitacora de caja.",
        "motivo": "La victima habia presentado una queja formal contra el por un cargo mal aplicado y habia pedido revisar los cobros en efectivo, con posible sancion laboral.",
        "oportunidad": "Estaba a cargo del mostrador durante la preparacion y entrega del pedido de agua y tenia acceso a la informacion de habitaciones.",
        "secreto": "Cobraba upgrades en efectivo sin registrarlos en el sistema.",
        "declaracion": "Hice el turno normal. A las 22:15 registre el pedido de agua de la 214 y avise a housekeeping. Vi en el sistema la apertura con tarjeta maestra a las 22:22 y el cierre a las 22:34. A las 00:07 llame a la extension 214 y no contesto. No subi a la habitacion."
      },
      {
        "id": "s3",
        "nombre": "Lucia Ferrer",
        "edad": 28,
        "ocupacion": "Camarera de housekeeping",
        "relacionVictima": "Personal del hotel; realizo servicio de limpieza y entregas en el piso 2.",
        "foto": "assets/exp-hotel-mirador/sospechoso3.svg",
        "perfil": "Turno tarde-noche. Portaba tarjeta maestra de limpieza durante su servicio.",
        "motivo": "La victima la acuso de extraviar documentacion y amenazo con hacer un reclamo que podia costarle el empleo.",
        "oportunidad": "Ingreso a la habitacion 214 con tarjeta maestra para entregar el pedido de la noche.",
        "secreto": "Ingresaba a habitaciones con tarjeta maestra fuera de horario y sin registro para compensar retrasos del turno, algo prohibido por protocolo.",
        "declaracion": "A las 23:05 subi a la 214 con agua y toallas porque recepcion me aviso. El huesped abrio, estaba al telefono y me pidio dejar todo en el escritorio. Vi la taza de infusion en el escritorio y no la toque. Sali enseguida, cerre y registre la salida. No volvi despues."
      },
      {
        "id": "s4",
        "nombre": "Julian Herrera",
        "edad": 45,
        "ocupacion": "Tecnico de mantenimiento",
        "relacionVictima": "Proveedor externo del hotel; tuvo una discusion por un cobro con la victima.",
        "foto": "assets/exp-hotel-mirador/sospechoso4.svg",
        "perfil": "Realizaba trabajos de mantenimiento en pisos altos. Conocia la escalera y los accesos de servicio.",
        "motivo": "La victima se nego a pagar un trabajo adicional y amenazo con dejar una mala referencia comercial.",
        "oportunidad": "Estuvo en el hotel por una reparacion en el 3º piso y podia circular por la escalera de servicio.",
        "secreto": "Uso el acceso de servicio para entrar herramientas sin registrarlas en recepcion, incumpliendo la norma del hotel.",
        "declaracion": "Estuve entre 22:15 y 23:40 arreglando una luminaria en el pasillo del 3º piso. Baje por la escalera de servicio cerca de las 23:37 para retirar herramientas del deposito y me fui por la puerta lateral. No hable con el senor Salcedo esa noche y no entre a la 214."
      },
      {
        "id": "s5",
        "nombre": "Federico Alcon",
        "edad": 46,
        "ocupacion": "Huesped de la habitacion 216, asesor juridico",
        "relacionVictima": "Conocia a la victima por un informe comercial en el que ambas firmas tenian intereses opuestos.",
        "foto": "assets/exp-hotel-mirador/sospechoso5.svg",
        "perfil": "Se alojaba en la habitacion 216 del mismo piso. Habia llegado al hotel entrada la noche y paso por recepcion.",
        "motivo": "El informe que la victima iba a elevar perjudicaba los intereses de la firma que Federico representaba.",
        "oportunidad": "Permanecio en el 2º piso y estuvo en el area del mostrador de recepcion minutos antes del pedido de agua.",
        "secreto": "Habia ofrecido una gratificacion en efectivo a recepcion para que no registrara su llegada tardia.",
        "declaracion": "Llegue al hotel pasadas las 22:00. Pase por recepcion a pedir hielo y hable un momento con el recepcionista; despues fui al bar y luego a mi habitacion 216. No subi a la habitacion 214 ni tuve contacto con el senor Salcedo."
      }
    ],
    "evidencias": [
      {
        "id": "E-01",
        "tipo": "Forense",
        "titulo": "Informe toxicologico preliminar",
        "descripcion": "Muestra de sangre: presencia de zolpidem (sedante) en concentracion superior al rango terapeutico y compatible con una dosis de aproximadamente 40 mg. No se detecta alcohol. Deceso estimado entre 23:00 y 23:40; ingestion estimada entre 60 y 90 minutos antes, es decir entre 21:30 y 22:40. La concentracion observada no se alcanza con los dos comprimidos de 10 mg que faltan del blister hallado en la habitacion.",
        "foto": null
      },
      {
        "id": "E-02",
        "tipo": "Fisica",
        "titulo": "Botella de agua abierta en el escritorio",
        "descripcion": "Botella de agua de cortesia del hotel, lote impreso B-19, hallada abierta sobre el escritorio (punto A). El liquido remanente contiene zolpidem disuelto y no presenta trazas de infusion. Huella parcial en el cuello no identificable por falta de calidad.",
        "foto": null
      },
      {
        "id": "E-03",
        "tipo": "Fisica",
        "titulo": "Blister de medicacion en el bano",
        "descripcion": "Blister de zolpidem 10 mg hallado en el cesto de basura del bano, con dos comprimidos faltantes y numero de lote legible ZP-4471. Presenta una huella parcial compatible con la victima.",
        "foto": null
      },
      {
        "id": "E-04",
        "tipo": "Documento",
        "titulo": "Registro electronico de accesos de habitacion 214",
        "descripcion": "22:15 apertura con tarjeta huesped 214. 22:22 apertura con tarjeta maestra (limpieza). 22:34 cierre registrado con tarjeta maestra (limpieza). 00:07 llamada de recepcion a extension 214 sin respuesta. No se registran otras aperturas en la franja.",
        "foto": "assets/exp-hotel-mirador/evidencia-accesos.svg"
      },
      {
        "id": "E-05",
        "tipo": "Camara",
        "titulo": "Informe de camara de pasillo (2º piso)",
        "descripcion": "22:21-22:35: se observa a Lucia Ferrer con carro de housekeeping entrar y salir de la 214. 22:49: se observa a Valeria Nunez caminando por el pasillo con un sobre, detenerse frente a la puerta 214 por unos segundos y retirarse sin ingresar. 23:38: se observa a una persona con gorra y campera oscura saliendo por la puerta de escalera de servicio del 2º piso; no se distingue el rostro.",
        "foto": null
      },
      {
        "id": "E-06",
        "tipo": "Documento",
        "titulo": "Registro de llamadas y pedidos de recepcion",
        "descripcion": "Anotacion de recepcion: '22:15 hs habitacion 214 solicita botella de agua y pide dejar sobre de documentacion en el escritorio. Se avisa a housekeeping (Lucia)'. Firma: D. Paredes. 00:07: llamada de recepcion a la extension 214 sin respuesta.",
        "foto": null
      },
      {
        "id": "E-07",
        "tipo": "Documento",
        "titulo": "Ticket de farmacia",
        "descripcion": "Ticket fechado 2026-04-17 18:22, Farmacia Central, 'Zolpidem 10 mg x 10 comp.', lote impreso ZP-4471. Pago en efectivo. No figura nombre del comprador en el ticket.",
        "foto": null
      },
      {
        "id": "E-08",
        "tipo": "Digital",
        "titulo": "Mensajes recuperados del telefono de la victima",
        "descripcion": "Mensaje saliente a contacto 'V. Nunez' (18/04 20:14): 'Manana firmo con el cliente sin vos. El contrato queda a mi nombre.' Mensaje entrante de 'V. Nunez' (18/04 20:17): 'No podes hacerme eso, hablamos manana.'",
        "foto": null
      },
      {
        "id": "E-09",
        "tipo": "Documento",
        "titulo": "Reporte de mantenimiento",
        "descripcion": "Orden de trabajo firmada por Julian Herrera: 'Cambio de luminaria pasillo 3º piso. Inicio 22:15, fin 23:40'. El supervisor de turno dejo nota: 'Se lo vio en el 3º piso durante la tarea; retiro herramientas por escalera de servicio'.",
        "foto": null
      },
      {
        "id": "E-10",
        "tipo": "Fisica",
        "titulo": "Taza de infusion en escritorio",
        "descripcion": "Taza de ceramica con resto de infusion tibia en el escritorio (punto A). Analisis preliminar: sin residuo de sedante. Huellas recuperadas: una compatible con la victima y otra parcial no identificable.",
        "foto": null
      },
      {
        "id": "E-11",
        "tipo": "Documento",
        "titulo": "Informe de dispensa de Farmacia Central",
        "descripcion": "El lote ZP-4471 tuvo dos ventas el 17/04/2026: 18:22 (10 comprimidos, ticket E-07) y 18:42 (10 comprimidos, pago en efectivo, sin nombre registrado). El segundo comprador no pudo ser identificado por el registro de caja.",
        "foto": null
      },
      {
        "id": "E-12",
        "tipo": "Camara",
        "titulo": "Camara de mostrador de recepcion (angular de caja)",
        "descripcion": "22:05-22:10: se observa a una persona con uniforme de recepcion manipulando una botella de agua del lote B-19 junto a un envase pequeno de medicacion en el area de service del mostrador. El angulo no permite distinguir el rostro del operador. En el mismo cuadro se observa al huesped Federico Alcon en el mostrador hasta las 22:07.",
        "foto": null
      },
      {
        "id": "E-13",
        "tipo": "Documento",
        "titulo": "Inventario de botellas de cortesia del mostrador",
        "descripcion": "Conteo de las 21:00 del stock de botellas de agua de cortesia lote B-19 en recepcion: 12 botellas. Conteo posterior al hallazgo: 11 botellas. La botella hallada en la habitacion 214 (E-02) lleva el lote B-19 impreso.",
        "foto": null
      },
      {
        "id": "E-14",
        "tipo": "Documento",
        "titulo": "Registro de lector de servicio de housekeeping",
        "descripcion": "Registro del lector de tarjetas de servicio de planta baja: el primer paso de Lucia Ferrer por el area de servicio se registra a las 22:19. No hay registro de su presencia en el area del mostrador de recepcion antes de esa hora.",
        "foto": null
      },
      {
        "id": "E-15",
        "tipo": "Documento",
        "titulo": "Planilla de turno de recepcion y bitacora de caja",
        "descripcion": "Turno 22:00-06:00: unico operador asignado al mostrador, Diego Paredes. Bitacora de caja: a las 22:09 se anula un cargo por 'agua de cortesia' y se reabre el cajon con la clave de turno, sin movimiento de efectivo posterior registrado.",
        "foto": null
      },
      {
        "id": "E-16",
        "tipo": "Testimonial",
        "titulo": "Declaracion escrita de huesped de la habitacion 217",
        "descripcion": "Huesped de la habitacion 217 dejo constancia: 'A las 22:07 vi a Federico Alcon salir de recepcion y dirigirse al ascensor. No lo vi regresar al mostrador ni al pasillo del 2º piso durante el resto de la noche.'",
        "foto": null
      },
      {
        "id": "E-17",
        "tipo": "Documento",
        "titulo": "Ticket de consumo del bar",
        "descripcion": "Ticket del bar del hotel fechado 22:12 a nombre de la habitacion 216 (Federico Alcon), con consumos registrados hasta las 22:28 y firma del huesped en el cargo.",
        "foto": null
      },
      {
        "id": "E-18",
        "tipo": "Testimonial",
        "titulo": "Declaracion del supervisor de mantenimiento",
        "descripcion": "El supervisor de turno declaro por escrito: 'A las 23:37 Julian Herrera bajo por la escalera de servicio para retirar herramientas del deposito. La persona con gorra y campera oscura que aparece en la camara del 2º piso a las 23:38 es Julian; no ingreso a la habitacion 214.'",
        "foto": null
      }
    ],
    "lineaTiempo": [
      {
        "hora": "18:22 (17/04)",
        "evento": "Primera venta de zolpidem lote ZP-4471 en Farmacia Central, pago en efectivo sin nombre.",
        "fuente": "E-07 / E-11"
      },
      {
        "hora": "18:42 (17/04)",
        "evento": "Segunda venta del mismo lote ZP-4471 en Farmacia Central, pago en efectivo sin nombre registrado.",
        "fuente": "E-11"
      },
      {
        "hora": "20:14-20:17 (18/04)",
        "evento": "Intercambio de mensajes entre Martin Salcedo y Valeria Nunez por el contrato.",
        "fuente": "E-08"
      },
      {
        "hora": "21:00",
        "evento": "Conteo de botellas de cortesia lote B-19 en recepcion: 12 unidades.",
        "fuente": "E-13"
      },
      {
        "hora": "22:03-22:07",
        "evento": "Federico Alcon permanece en el mostrador de recepcion y es visto en el area por la camara de caja.",
        "fuente": "E-12 / E-16"
      },
      {
        "hora": "22:05-22:10",
        "evento": "Camara de caja registra manipulacion de una botella lote B-19 junto a un envase de medicacion en el area de service.",
        "fuente": "E-12"
      },
      {
        "hora": "22:09",
        "evento": "Se anula un cargo por agua de cortesia y se reabre la caja con la clave de turno.",
        "fuente": "E-15"
      },
      {
        "hora": "22:12-22:28",
        "evento": "Federico Alcon consume en el bar del hotel, segun ticket a nombre de la habitacion 216.",
        "fuente": "E-17"
      },
      {
        "hora": "22:15",
        "evento": "Llamada desde la 214: se registra pedido de botella de agua y de entrega de sobre en el escritorio; se avisa a housekeeping.",
        "fuente": "E-04 / E-06"
      },
      {
        "hora": "22:19",
        "evento": "Primer paso registrado de Lucia Ferrer por el lector de servicio de planta baja.",
        "fuente": "E-14"
      },
      {
        "hora": "22:21-22:35",
        "evento": "Camara del 2º piso registra a Lucia Ferrer entrar y salir de la habitacion 214.",
        "fuente": "E-05"
      },
      {
        "hora": "22:22",
        "evento": "Apertura de la 214 con tarjeta maestra de limpieza.",
        "fuente": "E-04"
      },
      {
        "hora": "22:30-22:40",
        "evento": "Ventana estimada de ingestion del sedante segun informe toxicologico.",
        "fuente": "E-01"
      },
      {
        "hora": "22:34",
        "evento": "Cierre de la 214 con tarjeta maestra de limpieza.",
        "fuente": "E-04"
      },
      {
        "hora": "22:49",
        "evento": "Camara registra a Valeria Nunez frente a la puerta 214 con un sobre; no ingresa.",
        "fuente": "E-05"
      },
      {
        "hora": "23:00-23:40",
        "evento": "Franja estimada del deceso segun informe toxicologico.",
        "fuente": "E-01"
      },
      {
        "hora": "23:37",
        "evento": "Julian Herrera baja por la escalera de servicio para retirar herramientas.",
        "fuente": "E-18 / E-09"
      },
      {
        "hora": "23:38",
        "evento": "Camara del 2º piso registra a una persona con gorra saliendo por la escalera de servicio.",
        "fuente": "E-05"
      },
      {
        "hora": "23:40",
        "evento": "Finaliza la orden de trabajo de mantenimiento en el 3º piso.",
        "fuente": "E-09"
      },
      {
        "hora": "00:07",
        "evento": "Llamada de recepcion a la extension 214 sin respuesta.",
        "fuente": "E-04 / E-06"
      },
      {
        "hora": "07:20 (19/04)",
        "evento": "Hallazgo de la victima por personal de limpieza.",
        "fuente": "Acta de hallazgo"
      }
    ],
    "resolucion": {
      "culpableId": "s2",
      "culpableNombre": "Diego Paredes",
      "motivoReal": "La queja formal de la victima por un cargo mal aplicado y el pedido de revisar los cobros en efectivo dejaban al descubierto los upgrades que Diego cobraba sin registrar, con riesgo de sancion y despido.",
      "metodo": "Aprovecho que estaba a cargo del mostrador para sustituir la botella de agua de cortesia del pedido de las 22:15 por una botella del lote B-19 con zolpidem disuelto, preparada en el area de service entre las 22:05 y las 22:10. Lucia Ferrer la entrego a la habitacion 214 como parte del pedido rutinario, sin saber que estaba adulterada.",
      "reconstruccion": [
        "La toxicologia (E-01) establece una concentracion compatible con unos 40 mg de zolpidem y una ingestion entre 21:30 y 22:40. El blister del bano (E-03) solo tiene dos comprimidos faltantes y una huella de la victima, por lo que no explica la dosis: el sedante tuvo que estar disuelto en otro liquido.",
        "La taza de infusion no contiene sedante (E-10), en tanto la botella de agua del escritorio (E-02) si lo contiene y no tiene trazas de infusion. La botella pertenece al lote B-19 del mostrador de recepcion, del cual falta una unidad respecto del conteo de las 21:00 (E-13).",
        "El pedido de agua se registro a las 22:15 por recepcion (E-06) y la entrega fue realizada por Lucia Ferrer entre 22:21 y 22:35 (E-04, E-05). La camara de caja (E-12) muestra que una persona con uniforme de recepcion manipulo una botella del lote B-19 junto a un envase de medicacion entre las 22:05 y las 22:10, y la bitacora registra la reapertura de caja con la clave de turno a las 22:09 (E-15).",
        "La planilla de turno (E-15) acredita que el unico operador del mostrador en ese horario era Diego Paredes. La declaracion de Diego (S2) omite la manipulacion de la botella y se limita a describir el registro del pedido y la llamada de las 00:07.",
        "Valeria Nunez es un candidato fuerte por el conflicto contractual (E-08) y por el lote ZP-4471 del blister (E-03, E-07). Sin embargo, el informe de Farmacia Central (E-11) acredita una segunda venta del mismo lote sin nombre, y la camara y el registro de accesos (E-05, E-04) la ubican en el pasillo a las 22:49, sin ingresar a la 214 y con posterioridad a la ventana de ingestion (E-01).",
        "Lucia Ferrer ingreso efectivamente a la habitacion 214 (E-04, E-05) y mintio sobre la hora en su declaracion (dijo 23:05 en lugar de 22:22) para ocultar un ingreso fuera de protocolo, coherente con su secreto. No obstante, el registro de servicio (E-14) la ubica en planta baja hasta las 22:19, es decir, con posterioridad a la preparacion registrada en el mostrador a las 22:05-22:10 (E-12), y la botella ya habia salido de recepcion con el pedido de las 22:15 (E-06).",
        "Federico Alcon estuvo en el mostrador entre 22:03 y 22:07, en el mismo cuadro de la camara de caja (E-12), y tenia un motivo ligado al informe de la victima. Pero la declaracion de la huesped de la 217 (E-16) y el ticket del bar (E-17) lo ubican en el ascensor a las 22:07 y en el bar entre 22:12 y 22:28, fuera del area de service en el momento de la preparacion y del pedido.",
        "Julian Herrera queda descartado: la orden de trabajo y la declaracion del supervisor (E-09, E-18) explican la figura con gorra de las 23:38 como su bajada a retirar herramientas a las 23:37, y lo ubican en el 3º piso durante la franja de ingestion, sin acceso a la 214 (E-04)."
      ],
      "pistasClave": [
        "E-01",
        "E-02",
        "E-04",
        "E-05",
        "E-06",
        "E-10",
        "E-11",
        "E-12",
        "E-13",
        "E-14",
        "E-15"
      ],
      "distractores": [
        "El lote ZP-4471 del blister hallado en el bano (E-03) coincide con el ticket de compra del 17/04 (E-07), lo que inicialmente apunta a Valeria Nunez; E-11 documenta una segunda venta del mismo lote y E-01 descarta que dos comprimidos alcancen para la dosis observada.",
        "La mentira de Lucia Ferrer sobre la hora de su ingreso (declaracion S3 vs. E-04/E-05) es real y demostrable, pero se vincula a su secreto de protocolo y no a la adulteracion de la botella, preparada antes de su paso por el area de servicio (E-12, E-14).",
        "La presencia de Federico Alcon en el mostrador a las 22:03-22:07 (E-12) y su conflicto con el informe de la victima lo vuelven sospechoso; E-16 y E-17 lo desplazan al ascensor y al bar antes del pedido de las 22:15.",
        "La persona con gorra de la camara del 2º piso a las 23:38 (E-05) es un dato ambiguo posterior a la franja de ingestion, aclarado por E-18 como el paso de Julian Herrera hacia el deposito.",
        "El sobre dejado por Valeria y la taza de infusion sobre el escritorio (E-10) concentran la atencion en el cuarto, pero el analisis quimico situa el sedante exclusivamente en la botella de agua (E-02)."
      ]
    }
  },
  {
    "id": "caso-mansion-el-olivar",
    "caratula": {
      "codigo": "EXP-2026-032-MEO",
      "titulo": "Caida en la escalera de El Olivar",
      "locacion": "Mansion El Olivar, Camino de los Olivos 840, hall y escalera interna (casa de 2 pisos)",
      "fechaHoraHecho": "2026-05-14 22:20 - 22:35 (estimada)",
      "fechaReporte": "2026-05-14 22:42",
      "unidad": "Division de Investigaciones - Unidad de Homicidios",
      "resumenPolicial": "El propietario Hernan Del Olmo (58) fue hallado inconsciente al pie de la escalera interna de la Mansion El Olivar durante una reunion familiar y de trabajo realizada el 14/05/2026. El personal presente dio aviso inmediato. La victima fue asistida en el lugar y se constato su fallecimiento. Se preservaron la escena en planta baja y planta alta, incluyendo escalera, estudio, comedor y areas de servicio. La causa preliminar se encuentra bajo estudio medico-legal. Se toman declaraciones a familiares, invitados y personal de servicio y catering."
    },
    "victima": {
      "nombre": "Hernan Alfredo Del Olmo",
      "edad": 58,
      "ocupacion": "Empresario y propietario de la mansion",
      "foto": "assets/exp-mansion-el-olivar/victima.svg",
      "descripcionFisica": "Cabello canoso peinado hacia atras, complexion media, 1,78 m.",
      "contexto": "Organizo una cena en su casa para tratar asuntos familiares y laborales. Durante la noche reviso documentacion en el estudio de planta alta y habia anunciado su intencion de ordenar asuntos pendientes de la empresa familiar y del servicio de la casa.",
      "causaPreliminar": "Traumatismo craneoencefalico grave compatible con caida por escalera. Se observan lesiones compatibles con impacto en escalones y baranda, y fibras textiles oscuras en el puno de la camisa sin correspondencia con su propia ropa. Dictamen definitivo pendiente de autopsia.",
      "pertenencias": [
        "Telefono celular con pantalla quebrada",
        "Reloj de pulsera",
        "Llave del estudio",
        "Billetera"
      ]
    },
    "escenaCrimen": {
      "lugar": "Escalera interna y hall de planta baja, Mansion El Olivar (vivienda de 2 pisos)",
      "foto": "assets/exp-mansion-el-olivar/escena.svg",
      "descripcionFoto": "Croquis de la mansion en dos pisos: planta baja (hall de entrada, biblioteca/escalera, bano de visitas, comedor, cocina, galeria/estar, patio interno) y planta alta (dormitorio principal, estudio/despacho, bano, pasillo/balcon interior, escalera, dormitorio de huespedes, cuarto de servicio, terraza alta). Se marca la conexion por escalera interna y los puntos de hallazgo.",
      "actaHallazgo": "A las 22:42 la empleada domestica Elena Lagos alerto a los presentes tras escuchar un golpe fuerte y encontrar a Hernan Del Olmo al pie de la escalera interna, en planta baja (punto A). La victima yacia en posicion lateral, con signos de traumatismo. En el borde inferior de la baranda de planta baja se observo una marca de roce reciente (punto B). En el pasillo superior, junto a la baranda de planta alta, se hallo una lapicera fuente danada (punto C). En un escalon intermedio se recogio un objeto metalico pequeno. En el comedor permanecia la mesa servida con una copa volcada (punto D). En el estudio de planta alta se encontro documentacion sobre el escritorio (punto E). La puerta principal estaba cerrada por dentro.",
      "observaciones": [
        "La escalera interna conecta la biblioteca/hall de planta baja con el pasillo de planta alta; es el acceso principal entre pisos.",
        "El porton de servicio del patio interno quedo con traba manual por dentro, segun verificacion policial.",
        "No se observaron signos de ingreso forzado por puertas o ventanas.",
        "La limpieza general del pasillo y escalera se realizo a las 21:00, antes de la cena.",
        "Se preservaron baranda, escalones, objetos, prendas y documentacion para peritaje."
      ]
    },
    "sospechosos": [
      {
        "id": "s1",
        "nombre": "Lucas Del Olmo",
        "edad": 34,
        "ocupacion": "Comerciante, hijo de la victima",
        "relacionVictima": "Hijo; convivia temporalmente en la mansion y participaba de la empresa familiar.",
        "foto": "assets/exp-mansion-el-olivar/sospechoso1.svg",
        "perfil": "Durante la cena discutio con su padre por cuestiones laborales. Se alojaba en el dormitorio de huespedes de planta alta y usaba una campera de lana oscura.",
        "motivo": "La victima habia anunciado cambios en la administracion familiar que afectaban la participacion de Lucas en el negocio.",
        "oportunidad": "Estaba en la casa durante toda la noche y se movio por planta alta y planta baja.",
        "secreto": "Habia firmado un presupuesto a nombre de la empresa sin autorizacion de su padre.",
        "declaracion": "Cene con todos en planta baja. Cerca de las 22:00 subi a la terraza alta a fumar porque estaba incomodo por la discusion. Me quede alli un rato y baje al pasillo cuando escuche ruido. No estuve en la escalera con mi padre."
      },
      {
        "id": "s2",
        "nombre": "Matias Quiroga",
        "edad": 45,
        "ocupacion": "Abogado y socio comercial",
        "relacionVictima": "Socio comercial y asesor legal de la victima en asuntos de la empresa.",
        "foto": "assets/exp-mansion-el-olivar/sospechoso2.svg",
        "perfil": "Asistio a la cena para tratar documentacion de la sociedad. Conocia la casa y el estudio de planta alta. Llevaba traje oscuro y gemelos plateados lisos.",
        "motivo": "La victima planeaba revisar y modificar acuerdos de la sociedad que afectaban el rol de Matias.",
        "oportunidad": "Estuvo presente en la mansion, tenia tarjeta de invitado para el estudio y subio a planta alta durante la noche.",
        "secreto": "Habia ocultado a la victima una deuda personal vinculada a movimientos de la sociedad.",
        "declaracion": "Llegue a la casa a las 20:30 y me quede en el comedor y la galeria casi toda la noche. Subi solo un momento antes de cenar para saludar a Hernan en el pasillo, pero no volvi a planta alta. A las 22:30 estaba en planta baja hablando por telefono."
      },
      {
        "id": "s3",
        "nombre": "Elena Lagos",
        "edad": 49,
        "ocupacion": "Empleada domestica",
        "relacionVictima": "Trabajaba en la mansion desde hacia varios anos; se encargaba del servicio de la casa.",
        "foto": "assets/exp-mansion-el-olivar/sospechoso3.svg",
        "perfil": "Organizo el servicio de la cena y circulaba entre cocina, comedor, cuarto de servicio y escalera. Durante el evento utilizo un delantal de lino gris oscuro.",
        "motivo": "La victima le habia advertido que revisaria faltantes en la casa y podia prescindir de sus servicios.",
        "oportunidad": "Se movia por ambos pisos llevando objetos, tenia acceso a habitaciones de servicio y subio a planta alta durante la franja del hecho.",
        "secreto": "Habia retirado objetos pequenos de la casa para venderlos.",
        "declaracion": "Estuve sirviendo la cena y levantando la mesa. Subi al cuarto de servicio de planta alta cerca de las 22:25 a buscar manteles y baje por la escalera. Escuche un golpe y encontre al senor Del Olmo en planta baja. No vi a nadie empujarlo."
      },
      {
        "id": "s4",
        "nombre": "Tomas Mendez",
        "edad": 27,
        "ocupacion": "Ayudante de catering",
        "relacionVictima": "Personal externo contratado para la cena; habia trabajado en otros eventos de la familia.",
        "foto": "assets/exp-mansion-el-olivar/sospechoso4.svg",
        "perfil": "Ingreso por el porton de servicio para ayudar con el montaje y retiro de catering.",
        "motivo": "La victima se habia negado a pagar un adicional por horas extra y le habia hecho un reclamo frente a otros.",
        "oportunidad": "Tuvo acceso a cocina, patio interno y areas de servicio durante la noche.",
        "secreto": "Retiro bebidas del evento por el porton de servicio sin permiso.",
        "declaracion": "Llegue a las 19:00 por el porton de servicio. Trabaje en cocina y galeria. A las 22:05 ya habia terminado de cargar las cajas y me fui por el mismo porton. No subi a planta alta."
      },
      {
        "id": "s5",
        "nombre": "Sofia Paredes",
        "edad": 30,
        "ocupacion": "Moza de catering",
        "relacionVictima": "Personal de catering del evento; la victima la habia increpado en una cena anterior por presuntos faltantes de vajilla.",
        "foto": "assets/exp-mansion-el-olivar/sospechoso5.svg",
        "perfil": "Asistio al evento para el servicio de mesa y retiro de manteles. Usaba un delantal gris oscuro de uniforme de catering.",
        "motivo": "El reclamo previo de la victima por vajilla y el pago incompleto de horas del evento le generaban un conflicto directo.",
        "oportunidad": "Subio a la terraza alta y recorrio el pasillo de planta alta durante la franja del hecho.",
        "secreto": "Se llevo botellas de vino del evento sin registrarlas en el remito de retiro.",
        "declaracion": "Estuve en el comedor y en la terraza alta buscando manteles. A las 22:25 vi a Lucas Del Olmo fumando en la terraza, hablamos un minuto y bajamos juntos por el pasillo hacia la escalera; eran alrededor de 22:32. En ese momento escuchamos un golpe abajo. No vi a nadie en la baranda."
      }
    ],
    "evidencias": [
      {
        "id": "E-01",
        "tipo": "Forense",
        "titulo": "Informe medico-legal preliminar",
        "descripcion": "Traumatismo craneoencefalico y lesiones en hombro y costillas compatibles con caida por escalera. El angulo de las lesiones y la marca de impacto indican una fuerza aplicada desde la baranda del pasillo superior, hacia el lado izquierdo de la victima. Hora estimada del evento: 22:20 a 22:35. Se observan fibras textiles oscuras de lana y de lino en el puno de la camisa de la victima, sin correspondencia con su propia ropa.",
        "foto": null
      },
      {
        "id": "E-02",
        "tipo": "Fisica",
        "titulo": "Lapicera fuente danada",
        "descripcion": "Lapicera fuente metalica con golpe lateral hallada en el pasillo de planta alta, junto a la baranda (punto C). Sin grabado ni iniciales. Presenta restos de tinta azul en el capuchon; en la casa y en la mesa del comedor habia lapiceras similares a disposicion de los presentes.",
        "foto": null
      },
      {
        "id": "E-03",
        "tipo": "Digital",
        "titulo": "Telefono celular de la victima",
        "descripcion": "Pantalla quebrada. Registro de actividad: 22:12 llamada saliente al contacto 'Notaria Rivas' (duracion 1 min 40 s). 22:18 borrador de mensaje no enviado a 'Notaria Rivas': 'Confirmo manana 9:30 para firmar la revocacion. Llevo la copia firmada.'",
        "foto": null
      },
      {
        "id": "E-04",
        "tipo": "Camara",
        "titulo": "Registro de camara de porton y frente",
        "descripcion": "19:02 ingresa Tomas Mendez por porton de servicio con cajas. 20:12 llega vehiculo de Matias Quiroga y queda estacionado en la entrada. 21:10 se observa a Matias Quiroga ingresando a pie por puerta principal. 22:05 Tomas Mendez sale por porton de servicio con cajas; el porton queda cerrado. 22:43 llega ambulancia.",
        "foto": null
      },
      {
        "id": "E-05",
        "tipo": "Documento",
        "titulo": "Registro de cerradura del estudio (PA)",
        "descripcion": "Cerradura electronica del estudio (punto E): 21:42 apertura con llave de Hernan Del Olmo. 22:11 apertura con tarjeta/llave de invitado asignada a Matias Quiroga. 22:19 cierre desde interior (manija). No se registran mas aperturas hasta la intervencion policial.",
        "foto": null
      },
      {
        "id": "E-06",
        "tipo": "Documento",
        "titulo": "Documento impreso en estudio",
        "descripcion": "Sobre el escritorio del estudio (punto E) se hallo una carta impresa con fecha 14/05/2026: borrador de revocacion de poder y modificacion de acuerdo societario, con sello de impresion de las 21:50. El margen superior tiene una anotacion manuscrita: 'Hablar con M. antes de firmar'.",
        "foto": null
      },
      {
        "id": "E-07",
        "tipo": "Fisica",
        "titulo": "Gemelo metalico liso",
        "descripcion": "Gemelo metalico plateado, liso y sin monograma, hallado en un escalon intermedio del lado de la baranda, entre los puntos B y C. Al momento de la declaracion, Matias Quiroga llevaba puesto un solo gemelo del par; en la casa no se hallo su par correspondiente.",
        "foto": null
      },
      {
        "id": "E-08",
        "tipo": "Testimonial",
        "titulo": "Declaracion escrita de Sofia Paredes (moza de catering)",
        "descripcion": "'A las 22:25 subi a la terraza alta a buscar manteles y vi a Lucas Del Olmo fumando alla. Hablamos un minuto y bajamos juntos por el pasillo hacia la escalera; eran alrededor de 22:32. En ese momento escuchamos un golpe abajo. No vi a nadie junto a la baranda.'",
        "foto": null
      },
      {
        "id": "E-09",
        "tipo": "Fisica",
        "titulo": "Elementos en terraza alta",
        "descripcion": "En cenicero de terraza alta se hallaron dos colillas recientes y un encendedor metalico con iniciales 'L.D.'. La puerta de acceso a la terraza tiene pestillo interior manual.",
        "foto": null
      },
      {
        "id": "E-10",
        "tipo": "Documento",
        "titulo": "Listado de llaves y accesos de la casa",
        "descripcion": "Registro interno: Hernan Del Olmo tenia llave principal del estudio. Se emitieron llaves/tarjetas de invitado temporales para la reunion: una a Matias Quiroga (estudio/accesos) y una a Elena Lagos (servicio). Lucas Del Olmo no tenia tarjeta de estudio. Tomas Mendez y Sofia Paredes solo tenian acceso de porton de servicio.",
        "foto": null
      },
      {
        "id": "E-11",
        "tipo": "Documento",
        "titulo": "Acta de inventario de la casa",
        "descripcion": "Inventario de faltantes iniciado por Hernan Del Olmo el 12/05/2026: constancia de objetos pequenos no localizados en el servicio de la casa y advertencia escrita a Elena Lagos sobre una proxima revision de personal.",
        "foto": null
      },
      {
        "id": "E-12",
        "tipo": "Forense",
        "titulo": "Informe de posicion del objeto metalico",
        "descripcion": "El gemelo hallado en el escalon intermedio (E-07) se encontraba sobre una capa de polvo correspondiente a la limpieza general realizada a las 21:00, sin marcas de desplazamiento, arrastre ni pisoteo posterior. Su deposito en ese escalon ocurrio antes de las 22:20, es decir, con anterioridad a la franja estimada de la caida.",
        "foto": null
      },
      {
        "id": "E-13",
        "tipo": "Fisica",
        "titulo": "Residuos en baranda superior",
        "descripcion": "En el borde de la baranda del pasillo superior (punto B) se observo residuo de cera para muebles y pulidor, junto a una huella parcial de pulgar con el mismo residuo en el pasamanos. No se hallaron huellas aprovechables en los escalones ni en el estudio.",
        "foto": null
      },
      {
        "id": "E-14",
        "tipo": "Documento",
        "titulo": "Inventario de productos de limpieza y servicio",
        "descripcion": "Los productos de la casa incluyen cera y pulidor marca 'Nogal' para muebles y pisos, retirados de la cocina por Elena Lagos a las 21:55 segun planilla de servicio. El proveedor de catering declaro no haber utilizado ese producto y no figura en el maletin de herramientas de Tomas Mendez.",
        "foto": null
      },
      {
        "id": "E-15",
        "tipo": "Documento",
        "titulo": "Planilla de manteles del cuarto de servicio",
        "descripcion": "Registro firmado por Elena Lagos a las 22:10: 'Se retiran manteles limpios del cuarto de servicio de planta alta para el evento; se da por cerrado el pedido de la noche'. No se registran retiros posteriores de manteles.",
        "foto": null
      },
      {
        "id": "E-16",
        "tipo": "Camara",
        "titulo": "Camara del comedor (planta baja)",
        "descripcion": "22:22: se observa a Elena Lagos salir del comedor en direccion a la escalera interna, con las manos vacias y sin manteles ni bandejas. No se la ve regresar al comedor antes del aviso.",
        "foto": null
      },
      {
        "id": "E-17",
        "tipo": "Documento",
        "titulo": "Planilla de prendas del evento",
        "descripcion": "Registro de laundry del evento: '21:50 — delantal gris oscuro de lino de S. Paredes, con mancha de vino, retirado del comedor por E. Lagos para lavado; no devuelto al cierre del servicio'. El delantal de lino gris oscuro coincide en trama y color con una de las fibras recuperadas en E-01.",
        "foto": null
      },
      {
        "id": "E-18",
        "tipo": "Camara",
        "titulo": "Camara del pasillo superior (imagen parcial)",
        "descripcion": "22:26: imagen de baja resolucion de una figura con prenda de lino gris oscuro junto a la baranda del pasillo superior, en el sector punto C. El rostro no es distinguishable y la camara no registra la escalera ni el comedor.",
        "foto": null
      }
    ],
    "lineaTiempo": [
      {
        "hora": "19:00",
        "evento": "Tomas Mendez ingresa por porton de servicio para el montaje de catering.",
        "fuente": "E-04"
      },
      {
        "hora": "19:30",
        "evento": "Comienza la cena en el comedor de planta baja.",
        "fuente": "Declaraciones"
      },
      {
        "hora": "20:12",
        "evento": "Llega el vehiculo de Matias Quiroga a la entrada de la mansion.",
        "fuente": "E-04"
      },
      {
        "hora": "20:30 (declarado)",
        "evento": "Matias Quiroga declara haber llegado a la casa a esta hora; el registro de camara muestra ingreso a pie a las 21:10.",
        "fuente": "Declaracion S2 / E-04"
      },
      {
        "hora": "21:00",
        "evento": "Se realiza la limpieza general del pasillo y la escalera interna.",
        "fuente": "E-12 / Observaciones de la escena"
      },
      {
        "hora": "21:10",
        "evento": "Camara de frente registra ingreso de Matias Quiroga por puerta principal.",
        "fuente": "E-04"
      },
      {
        "hora": "21:42",
        "evento": "La cerradura del estudio registra apertura con llave de Hernan Del Olmo.",
        "fuente": "E-05"
      },
      {
        "hora": "21:50",
        "evento": "Se imprime en el estudio el borrador de revocacion de poder y acuerdo societario.",
        "fuente": "E-06"
      },
      {
        "hora": "21:50",
        "evento": "Elena Lagos retira del comedor el delantal de lino gris de Sofia Paredes para lavarlo.",
        "fuente": "E-17"
      },
      {
        "hora": "21:55",
        "evento": "Elena Lagos retira de la cocina la cera y el pulidor marca 'Nogal' segun planilla de servicio.",
        "fuente": "E-14"
      },
      {
        "hora": "22:00",
        "evento": "Lucas Del Olmo sube a la terraza alta de planta alta.",
        "fuente": "Declaracion S1 / E-09"
      },
      {
        "hora": "22:05",
        "evento": "Tomas Mendez sale por porton de servicio con cajas; el porton queda cerrado.",
        "fuente": "E-04 / Declaracion S4"
      },
      {
        "hora": "22:10",
        "evento": "Elena Lagos firma la planilla de retiro de manteles del cuarto de servicio, dando por cerrado el pedido.",
        "fuente": "E-15"
      },
      {
        "hora": "22:11",
        "evento": "La cerradura del estudio registra apertura con tarjeta de invitado asignada a Matias Quiroga.",
        "fuente": "E-05 / E-10"
      },
      {
        "hora": "22:12",
        "evento": "Llamada saliente del celular de la victima a 'Notaria Rivas'.",
        "fuente": "E-03"
      },
      {
        "hora": "22:18",
        "evento": "Borrador de mensaje no enviado en el celular de la victima sobre la revocacion.",
        "fuente": "E-03"
      },
      {
        "hora": "22:19",
        "evento": "La cerradura del estudio registra cierre desde interior.",
        "fuente": "E-05"
      },
      {
        "hora": "22:20-22:35",
        "evento": "Franja estimada de la caida segun informe medico-legal.",
        "fuente": "E-01"
      },
      {
        "hora": "22:22",
        "evento": "Camara del comedor registra a Elena Lagos salir hacia la escalera sin manteles.",
        "fuente": "E-16"
      },
      {
        "hora": "22:25",
        "evento": "Sofia Paredes ve a Lucas Del Olmo en terraza alta.",
        "fuente": "E-08"
      },
      {
        "hora": "22:26",
        "evento": "Camara del pasillo superior registra una figura con delantal gris junto a la baranda.",
        "fuente": "E-18"
      },
      {
        "hora": "22:32",
        "evento": "Sofia Paredes y Lucas Del Olmo bajan juntos por el pasillo hacia la escalera y escuchan un golpe abajo.",
        "fuente": "E-08"
      },
      {
        "hora": "22:42",
        "evento": "Elena Lagos da aviso tras hallar a la victima al pie de la escalera.",
        "fuente": "Acta de hallazgo"
      },
      {
        "hora": "22:43",
        "evento": "Llega la ambulancia a la mansion.",
        "fuente": "E-04"
      }
    ],
    "resolucion": {
      "culpableId": "s3",
      "culpableNombre": "Elena Lagos",
      "motivoReal": "El acta de inventario del 12/05 (E-11) y la advertencia de la victima sobre una revision de personal dejaban a Elena expuesta por los faltantes del servicio de la casa y por la perdida de su empleo.",
      "metodo": "Tras retirar la cera y el pulidor a las 21:55 y el delantal de lino gris de Sofia Paredes a las 21:50, subio a planta alta alrededor de las 22:23 y empujo a Hernan Del Olmo desde la baranda del pasillo superior cuando este salia del estudio. Apoyo una mano con residuo de cera en el pasamanos, bajo por la escalera y dio aviso a las 22:42.",
      "reconstruccion": [
        "La forense (E-01) ubica el origen de la fuerza en la baranda del pasillo superior, entre 22:20 y 22:35, y recupera fibras de lana oscura y de lino oscuro en el puno de la victima. Ninguna de las dos fibras pertenece a la ropa de la victima y ambas son compatibles con prendas presentes esa noche: la campera de Lucas y el delantal de lino gris de Sofia.",
        "El gemelo plateado liso hallado en la escalera (E-07) parecia vincular a Matias Quiroga, que llevaba un solo gemelo al declarar. Pero el informe de posicion (E-12) demuestra que el objeto reposaba sobre el polvo de la limpieza de las 21:00 sin desplazamiento posterior, es decir, cayo antes de la franja del hecho y no durante la caida.",
        "La camara del pasillo superior (E-18) registra a las 22:26 una figura con prenda de lino gris oscuro junto a la baranda (punto C), coincidente con la franja forense. La planilla de laundry (E-17) acredita que el delantal gris de Sofia Paredes habia sido retirado del comedor a las 21:50 por Elena Lagos para lavarlo y no fue devuelto durante el evento.",
        "Los residuos de cera y pulidor marca 'Nogal' en la baranda y en una huella parcial de pulgar (E-13) coinciden con el producto retirado por Elena Lagos de la cocina a las 21:55 (E-14). La combinacion de delantal, producto y presencia en el pasillo superior resuelve la ambiguedad de las fibras sin que ningun indicio lleve nombre del autor.",
        "La declaracion de Elena (S3) afirma que subio a buscar manteles cerca de las 22:25, pero la planilla firmada a las 22:10 (E-15) ya daba por cerrado el pedido de manteles y la camara del comedor (E-16) la muestra saliendo hacia la escalera a las 22:22 con las manos vacias. Su motivacion declarada para subir es falsa y esta demostrada por dos documentos.",
        "Lucas Del Olmo tenia motivo y su campera de lana oscura es compatible con una de las fibras (E-01), pero la declaracion de Sofia Paredes (E-08) y los elementos de la terraza alta (E-09) lo ubican fumando alli a las 22:25 y bajando junto a ella por el pasillo alrededor de las 22:32, cuando el golpe ya se habia producido abajo.",
        "Matias Quiroga tenia motivo, acceso al estudio (E-05, E-10) y una mentira demostrable sobre su hora de llegada (20:30 declarado frente a 21:10 en E-04), ademas del gemelo faltante. Sin embargo, la cerradura registra cierre del estudio a las 22:19 (E-05), la llamada y el borrador de la victima a las 22:12 y 22:18 (E-03) muestran que seguia con vida tras esa reunion, y E-12 exonera el gemelo como indicio del hecho.",
        "Sofia Paredes era sospechosa por el reclamo previo de vajilla, por su delantal de lino gris compatible con E-01 y por haber subido a la terraza alta; la figuracion de E-18 podia atribuirsele. Sin embargo, E-17 acredita que no llevaba el delantal a las 22:26 y E-08 la ubica con Lucas cuando se escucho el golpe.",
        "Tomas Mendez queda descartado por horario y acceso: la camara lo registra saliendo por el porton de servicio a las 22:05 (E-04) y su acceso era solo de porton (E-10), fuera de la franja de la caida."
      ],
      "pistasClave": [
        "E-01",
        "E-04",
        "E-05",
        "E-08",
        "E-12",
        "E-13",
        "E-14",
        "E-15",
        "E-16",
        "E-17",
        "E-18"
      ],
      "distractores": [
        "El gemelo plateado liso (E-07) y el hecho de que Matias Quiroga llevara solo un gemelo lo convierten en un candidato fuerte, pero E-12 demuestra que el objeto cayo antes de la franja del hecho.",
        "La mentira de Matias sobre su llegada (20:30 vs. 21:10, E-04) y la anotacion 'Hablar con M. antes de firmar' (E-06) responden a su reunion de trabajo en el estudio (E-05), no a la baranda.",
        "Las fibras de lana de la campera de Lucas (E-01) y el encendedor con iniciales 'L.D.' en la terraza (E-09) lo vuelven plausible, pero E-08 y E-09 lo situan fuera del pasillo superior en el momento del golpe.",
        "El delantal gris de Sofia Paredes (E-17) y la figura con delantal de la camara (E-18) apuntan inicialmente a ella; la cadena de custodia del delantal la descarta.",
        "La copa volcada en el comedor (punto D) y la disputa por horas extras de Tomas Mendez marcan tension durante la cena, pero no lo ubican en la escena en la franja critica (E-04, E-10)."
      ]
    }
  },
  {
    "id": "caso-hospital-san-roque",
    "caratula": {
      "codigo": "EXP-2026-311-HSR",
      "titulo": "Turno de madrugada en el Pabellon Norte",
      "locacion": "Hospital General San Roque, Pabellon Norte, 3º piso - Cuarto de Medicacion y sala de aislamiento 312",
      "fechaHoraHecho": "2026-06-09 02:55 - 03:10 (estimada, hora del servidor)",
      "fechaReporte": "2026-06-09 04:05",
      "unidad": "Division de Investigaciones - Unidad de Homicidios",
      "resumenPolicial": "La jefa de enfermeria del Pabellon Norte, Rita Echeverria (54), fue hallada sin vida en el cuarto de medicacion del 3º piso durante la madrugada del 09/06/2026. El personal de enfermeria dio aviso al constatar que no respondia. Se preservaron el cuarto, la sala de aislamiento 312, el pasillo y el area de farmacia. Se relevaron accesos electronicos, camaras, fichas manuscritas de medicacion y registros de stock controlado. Se solicita extremar el cotejo entre la hora del reloj del pabellon y la hora del servidor antes de interpretar los horarios declarados."
    },
    "victima": {
      "nombre": "Rita Beatriz Echeverria",
      "edad": 54,
      "ocupacion": "Jefa de enfermeria del Pabellon Norte",
      "foto": "assets/exp-hospital-san-roque/victima.svg",
      "descripcionFisica": "Cabello gris recogido, complexion media, 1,63 m.",
      "contexto": "Habia iniciado una revision del stock controlado de morfina y de las recetas de guardia, y habia citado a personal de farmacia y enfermeria para el cierre del turno. Se encontraba en el cuarto de medicacion revisando la ficha de estupefacientes al momento del hecho.",
      "causaPreliminar": "Fallecimiento compatible con depresion respiratoria por administracion intravenosa de morfina en dosis elevada. Se observa un sitio de puncion en brazo derecho y no se registran signos de lucha. Dictamen definitivo pendiente de autopsia y toxicologia.",
      "pertenencias": [
        "Credencial de jefatura",
        "Telefono institucional",
        "Estetoscopio",
        "Carpeta de control de estupefacientes"
      ]
    },
    "escenaCrimen": {
      "lugar": "Cuarto de medicacion, Pabellon Norte, 3º piso, Hospital General San Roque",
      "foto": "assets/exp-hospital-san-roque/escena.svg",
      "descripcionFoto": "Plano del 3º piso del Pabellon Norte: cuarto de medicacion (escena principal), sala de aislamiento 312, pasillo central con camara, armario de estupefacientes, estacion de enfermeria, ascensor de servicio y acceso a farmacia. Se marca el reloj de pared del pabellon.",
      "actaHallazgo": "A las 04:05 la enfermera Silvia Caceres hallo a Rita Echeverria recostada junto al mostrador del cuarto de medicacion (punto A), sin respuesta. La puerta estaba cerrada sin signos de forzamiento. Sobre el mostrador se encontraba la carpeta de control de estupefacientes abierta (punto B), una ficha manuscrita con anotaciones de hora y una bandeja de devolucion con una ampolla vacia (punto C). En el contenedor de residuos punzantes se hallo una jeringa y una aguja (punto D). No se observaron signos de desorden ni lucha.",
      "observaciones": [
        "El cuarto de medicacion dispone de un lector de codigo de barras sincronizado con el servidor del hospital.",
        "El reloj de pared del pasillo del Pabellon Norte es independiente del servidor y se utiliza para las anotaciones manuscritas del pabellon.",
        "La camara del pasillo registra imagen en blanco y negro y no permite distinguir colores de batas ni distintivos.",
        "Se preservaron fichas, ampollas, jeringa, contenedor de punzantes y registros electronicos para peritaje."
      ]
    },
    "sospechosos": [
      {
        "id": "s1",
        "nombre": "Carlos Mendoza",
        "edad": 54,
        "ocupacion": "Medico de guardia del Pabellon Norte",
        "relacionVictima": "Companero de guardia; la victima auditaba las prescripciones de morfina del pabellon.",
        "foto": "assets/exp-hospital-san-roque/sospechoso1.svg",
        "perfil": "Cubrio la guardia medica del pabellon durante la madrugada, con atencion en consultorio y visitas a sala de aislamiento.",
        "motivo": "La revision de recetas de la victima podia dejar en evidencia prescripciones duplicadas a su nombre.",
        "oportunidad": "Permanecia en el pabellon y tenia credencial de acceso al cuarto de medicacion.",
        "secreto": "Habia firmado dos recetas de morfina con el mismo numero de orden en turnos distintos.",
        "declaracion": "Estuve en guardia en el consultorio del pabellon. A las 03:10 (hora del servidor) subi al cuarto de medicacion por una indicacion de la doctora Echeverria, pero ya no respondia; llame a enfermeria y baje. No abri el armario de estupefacientes en esa franja."
      },
      {
        "id": "s2",
        "nombre": "Silvia Caceres",
        "edad": 41,
        "ocupacion": "Enfermera de sala",
        "relacionVictima": "Subordinada de la victima; tenia un sumario administrativo iniciado por un error de dosificacion.",
        "foto": "assets/exp-hospital-san-roque/sospechoso2.svg",
        "perfil": "Cumplia el cambio de turno de madrugada en la estacion de enfermeria del Pabellon Norte.",
        "motivo": "El sumario iniciado por la victima podia derivar en una sancion y en el traslado de su puesto.",
        "oportunidad": "Tenia credencial E-11 para el cuarto de medicacion y entro en el cuarto durante la franja estimada del hecho.",
        "secreto": "Anotaba horas de administracion distintas de las reales en las fichas para cubrir retrasos del turno.",
        "declaracion": "Cambie turno a las 03:15 segun el reloj del pabellon y entre al cuarto de medicacion recien a esa hora, despues de que la doctora Echeverria no respondiera al llamado. Antes de las 03:15 no pase por el cuarto. Alli encontre la ampolla en la bandeja y di aviso a las 04:05."
      },
      {
        "id": "s3",
        "nombre": "Nestor Gimenez",
        "edad": 33,
        "ocupacion": "Celador de traslados",
        "relacionVictima": "Personal de traslado del pabellon; habia sido sancionado por la victima por dejar una puerta abierta.",
        "foto": "assets/exp-hospital-san-roque/sospechoso3.svg",
        "perfil": "Realizaba traslados de pacientes entre pisos con camilla y registraba cada movimiento en el sistema.",
        "motivo": "La sancion reciente y el riesgo de perder el turno fijo le generaban un conflicto con la victima.",
        "oportunidad": "Circulaba por el pasillo del Pabellon Norte y tenia credencial de acceso a areas comunes del piso.",
        "secreto": "Permitia el ingreso de acompanantes a areas restringidas sin registrarlos a cambio de propinas.",
        "declaracion": "Hice el traslado de la paciente de la sala 312 a planta baja entre las 02:41 y las 02:52, firme el receptor y volvi al Pabellon Norte cerca de las 03:20. No entre al cuarto de medicacion ni tuve contacto con la doctora Echeverria."
      },
      {
        "id": "s4",
        "nombre": "Paula Roldan",
        "edad": 29,
        "ocupacion": "Farmacautica de guardia",
        "relacionVictima": "Encargada del stock controlado; la victima habia detectado diferencias en el lote de morfina y la habia citado.",
        "foto": "assets/exp-hospital-san-roque/sospechoso4.svg",
        "perfil": "Cubrio la farmacia de guardia y tenia llave compartida del armario de estupefacientes junto con la jefa de enfermeria.",
        "motivo": "La denuncia sobre faltantes de ampollas del lote M-88 podia costarle el puesto y derivar en una causa administrativa.",
        "oportunidad": "Credencial F-04 con acceso al cuarto de medicacion y llave del armario de estupefacientes durante la franja.",
        "secreto": "Habia sustraido ampollas del stock controlado para consumo personal y habia ocultado el faltante en los conteos previos.",
        "declaracion": "Cerré la farmacia cerca de las 02:45 y subi al cuarto de medicacion a las 02:54 para dejar la reposicion del lote M-88 y retirar la ficha de estupefacientes. Estuve menos de cinco minutos y volvi a farmacia antes de las 03:05. No administre medicacion a la doctora Echeverria."
      },
      {
        "id": "s5",
        "nombre": "Andres Vidal",
        "edad": 47,
        "ocupacion": "Tecnico de mantenimiento",
        "relacionVictima": "Contratista del hospital; la victima habia reclamado por un arreglo electrico pendiente en el pasillo del pabellon.",
        "foto": "assets/exp-hospital-san-roque/sospechoso5.svg",
        "perfil": "Acudio de madrugada con maletin de herramientas para el cambio de un tablero electrico en el pasillo Norte.",
        "motivo": "Los reclamos reiterados de la victima podian derivar en la rescision de su contrato de mantenimiento.",
        "oportunidad": "Estuvo en el pasillo del Pabellon Norte en la franja posterior al ingreso de otros turnos y tenia credencial A-05.",
        "secreto": "Utilizaba el cuarto de medicacion para cargar su telefono y guardar herramientas sin autorizacion.",
        "declaracion": "Ingrese por el ascensor de servicio a las 03:15 para cambiar un tablero electrico del pasillo Norte segun la orden de trabajo. No entre al cuarto de medicacion y no tuve contacto con la doctora Echeverria."
      }
    ],
    "evidencias": [
      {
        "id": "E-01",
        "tipo": "Forense",
        "titulo": "Informe medico-legal y toxicologico preliminar",
        "descripcion": "Deceso compatible con depresion respiratoria por morfina administrada por via intravenosa en brazo derecho. La concentracion y el sitio de punccion indican administracion entre 02:50 y 03:00 y deceso entre 02:55 y 03:10, todos en hora del servidor. No se observan lesiones de lucha. Se recupero una aguja del calibre utilizado en el contenedor de punzantes del cuarto.",
        "foto": null
      },
      {
        "id": "E-02",
        "tipo": "Fisica",
        "titulo": "Jeringa en contenedor de punzantes",
        "descripcion": "Jeringa de 5 ml hallada en la bolsa de residuos punzantes del cuarto de medicacion (punto D). Presenta una huella parcial de guante de nitrilo talla M, compatible tanto con los guantes de farmacia como con los de estacion de enfermeria, provistos por el mismo proveedor.",
        "foto": null
      },
      {
        "id": "E-03",
        "tipo": "Documento",
        "titulo": "Ficha de control de estupefacientes",
        "descripcion": "Ficha manuscrita abierta sobre el mostrador (punto B) con anotaciones en la hora del reloj del pabellon: '03:06 - ampolla M-88 - sala 312'. El asiento no lleva firma de administracion ni nombre de quien lo escribio.",
        "foto": null
      },
      {
        "id": "E-04",
        "tipo": "Documento",
        "titulo": "Registro electronico de accesos (hora del servidor)",
        "descripcion": "02:48 credencial F-04 abre armario de estupefacientes. 02:54 credencial F-04 abre cuarto de medicacion. 03:00 credencial F-04 cierra cuarto de medicacion. 03:02 credencial E-11 abre cuarto de medicacion. 03:07 credencial E-11 cierra cuarto. 03:10 credencial C-02 abre cuarto. 03:13 credencial C-02 cierra cuarto. 03:15 credencial A-05 registra acceso al pasillo Norte. 04:05 apertura del cuarto por personal de enfermeria.",
        "foto": "assets/exp-hospital-san-roque/evidencia-accesos.svg"
      },
      {
        "id": "E-05",
        "tipo": "Camara",
        "titulo": "Camara del pasillo del Pabellon Norte",
        "descripcion": "Imagen en blanco y negro, hora del servidor: 02:47 una persona con bata sale del area de farmacia hacia el cuarto de medicacion; 02:54 entra al cuarto; 03:00 sale; 03:02 entra otra persona; 03:07 sale; 03:10 entra una tercera persona y sale a las 03:13; 03:15 una persona con maletin ingresa por el ascensor de servicio; 04:05 se produce el aviso. No se distinguen colores de bata ni rostros.",
        "foto": null
      },
      {
        "id": "E-06",
        "tipo": "Documento",
        "titulo": "Informe de calibracion horaria",
        "descripcion": "Verificacion realizada a las 04:30: el reloj de pared del Pabellon Norte se encuentra 11 minutos adelantado respecto del servidor de accesos y camaras. Las fichas manuscritas del pabellon se completan con la hora del reloj de pared; los registros de farmacia y del lector de codigo de barras usan la hora del servidor.",
        "foto": null
      },
      {
        "id": "E-07",
        "tipo": "Documento",
        "titulo": "Planilla de turno 02:00-04:00 (hora del pabellon)",
        "descripcion": "Turno rotulado 02:00-04:00 segun el reloj del pabellon, equivalente a 01:49-03:49 en hora del servidor: Carlos Mendoza (medico de guardia), Silvia Caceres (enfermera de sala), Paula Roldan (farmacia de guardia), Nestor Gimenez (celador de traslados). Andrés Vidal figura con orden de mantenimiento 03:00-05:00 hora del pabellon (02:49-04:49 servidor).",
        "foto": null
      },
      {
        "id": "E-08",
        "tipo": "Documento",
        "titulo": "Acta de revision de stock de la victima",
        "descripcion": "Acta del 06/06/2026 firmada por Rita Echeverria: diferencias en el stock controlado de morfina lote M-88 y citacion a farmacia y enfermeria para el cierre del turno del 09/06.",
        "foto": null
      },
      {
        "id": "E-09",
        "tipo": "Digital",
        "titulo": "Correo de la victima al comite de farmacia",
        "descripcion": "Correo enviado el 09/06 a las 01:40 (hora del servidor) por Rita Echeverria: 'A las 03:00 presento las diferencias de stock del lote M-88 y las recetas duplicadas de la guardia anterior. Queda citada la farmacia de turno'.",
        "foto": null
      },
      {
        "id": "E-10",
        "tipo": "Documento",
        "titulo": "Matriz de llaves y credenciales",
        "descripcion": "Armario de estupefacientes: apertura con doble llave, una en poder de la jefa de enfermeria y otra en poder de la farmaceutica de guardia; ningun otro rol tiene llave. Cuarto de medicacion: credenciales habilitadas F-04 (farmacia), E-11 (enfermeria), C-02 (medico) y A-05 (mantenimiento, solo areas comunes).",
        "foto": null
      },
      {
        "id": "E-11",
        "tipo": "Fisica",
        "titulo": "Ampolla vacia en bandeja de devolucion",
        "descripcion": "Ampolla vacia de morfina del lote M-88 hallada en la bandeja de devolucion del cuarto (punto C), con etiqueta de destino 'sala 312' pero sin firma de administracion ni registro de lectura de paciente.",
        "foto": null
      },
      {
        "id": "E-12",
        "tipo": "Documento",
        "titulo": "Registro del lector de codigo de barras del cuarto",
        "descripcion": "Lector sincronizado con el servidor: 02:55 lectura de una ampolla de morfina lote M-88. No se registran otras lecturas de estupefacientes entre 02:55 y 03:07.",
        "foto": null
      },
      {
        "id": "E-13",
        "tipo": "Documento",
        "titulo": "Ficha de administracion de enfermeria",
        "descripcion": "Ficha del turno firmada por Silvia Caceres con hora manuscrita '03:15' (hora del reloj del pabellon, equivalente a 03:04 del servidor segun E-06). El registro electronico (E-04) y la camara (E-05) muestran su entrada al cuarto a las 03:02 del servidor (03:13 del reloj del pabellon) y su salida a las 03:07 (03:18 del reloj).",
        "foto": null
      },
      {
        "id": "E-14",
        "tipo": "Testimonial",
        "titulo": "Declaracion de paciente de la sala 312",
        "descripcion": "Paciente internada en aislamiento declaro: 'Cerca de las 03:00 segun el reloj del pabellon entre una persona con bata clara y mascarilla; no era la enfermera de siempre y me pidio que no abriera la puerta. No pude verle el rostro. La doctora Echeverria no volvio a entrar despues'.",
        "foto": null
      },
      {
        "id": "E-15",
        "tipo": "Documento",
        "titulo": "Registro de recetas y nota de aclaracion",
        "descripcion": "Dos recetas de morfina con el mismo numero de orden firmadas por Carlos Mendoza en turnos distintos, con nota de aclaracion del medico adjunta: 'Duplicacion por error de carga, sin dispensa efectiva de la segunda orden'.",
        "foto": null
      },
      {
        "id": "E-16",
        "tipo": "Documento",
        "titulo": "Orden de trabajo de mantenimiento",
        "descripcion": "Orden para Andres Vidal: 'Cambio de tablero electrico en pasillo Norte, 03:00 a 05:00 hora del pabellon'. El ingreso por ascensor de servicio se registro a las 03:15 del servidor (E-04, E-05), dentro de la franja de la orden.",
        "foto": null
      },
      {
        "id": "E-17",
        "tipo": "Documento",
        "titulo": "Registro de traslado de paciente",
        "descripcion": "Registro del celador Nestor Gimenez: traslado de la paciente de la sala 312 a planta baja por ascensor sur entre 02:41 y 02:52 (hora del servidor), con firma del receptor en planta baja a las 02:52.",
        "foto": null
      },
      {
        "id": "E-18",
        "tipo": "Testimonial",
        "titulo": "Declaracion de recepcion de planta baja",
        "descripcion": "Personal de recepcion dejo constancia: 'Nestor Gimenez volvio al Pabellon Norte a las 03:20 (hora del servidor), despues de completar el traslado; no paso por el cuarto de medicacion'.",
        "foto": null
      }
    ],
    "lineaTiempo": [
      {
        "hora": "01:40",
        "evento": "Rita Echeverria envia correo al comite de farmacia anunciando la revision de stock M-88 y recetas duplicadas.",
        "fuente": "E-09"
      },
      {
        "hora": "01:49-03:49 (servidor)",
        "evento": "Franja del turno rotulado 02:00-04:00 segun el reloj del Pabellon Norte (+11 minutos).",
        "fuente": "E-06 / E-07"
      },
      {
        "hora": "02:41-02:52",
        "evento": "Nestor Gimenez traslada a la paciente de la sala 312 a planta baja y firma el receptor.",
        "fuente": "E-17"
      },
      {
        "hora": "02:47",
        "evento": "Camara del pasillo registra a una persona saliendo del area de farmacia hacia el cuarto de medicacion.",
        "fuente": "E-05"
      },
      {
        "hora": "02:48",
        "evento": "Credencial F-04 abre el armario de estupefacientes.",
        "fuente": "E-04 / E-10"
      },
      {
        "hora": "02:49 (reloj pabellon: 03:00)",
        "evento": "Paciente de la sala 312 refiere el ingreso de una persona con bata clara y mascarilla.",
        "fuente": "E-14 / E-06"
      },
      {
        "hora": "02:50-03:00",
        "evento": "Ventana estimada de administracion de morfina segun informe forense.",
        "fuente": "E-01"
      },
      {
        "hora": "02:54",
        "evento": "Credencial F-04 abre el cuarto de medicacion; camara registra el ingreso.",
        "fuente": "E-04 / E-05"
      },
      {
        "hora": "02:55",
        "evento": "El lector de codigo de barras registra una ampolla de morfina lote M-88; equivale a 03:06 en el reloj del pabellon.",
        "fuente": "E-12 / E-06 / E-03"
      },
      {
        "hora": "02:55-03:10",
        "evento": "Franja estimada del deceso segun informe medico-legal.",
        "fuente": "E-01"
      },
      {
        "hora": "03:00",
        "evento": "Credencial F-04 cierra el cuarto de medicacion; camara registra la salida.",
        "fuente": "E-04 / E-05"
      },
      {
        "hora": "03:02",
        "evento": "Credencial E-11 abre el cuarto de medicacion; camara registra el ingreso de Silvia Caceres.",
        "fuente": "E-04 / E-05 / E-13"
      },
      {
        "hora": "03:04 (reloj pabellon: 03:15)",
        "evento": "Silvia Caceres firma la ficha de administracion con la hora del reloj del pabellon.",
        "fuente": "E-13 / E-06"
      },
      {
        "hora": "03:07",
        "evento": "Credencial E-11 cierra el cuarto de medicacion.",
        "fuente": "E-04 / E-05"
      },
      {
        "hora": "03:10",
        "evento": "Credencial C-02 abre el cuarto de medicacion; camara registra el ingreso de Carlos Mendoza.",
        "fuente": "E-04 / E-05"
      },
      {
        "hora": "03:13",
        "evento": "Credencial C-02 cierra el cuarto de medicacion.",
        "fuente": "E-04 / E-05"
      },
      {
        "hora": "03:15",
        "evento": "Credencial A-05 registra el ingreso de Andres Vidal al pasillo Norte con maletin.",
        "fuente": "E-04 / E-05 / E-16"
      },
      {
        "hora": "03:20",
        "evento": "Nestor Gimenez regresa al Pabellon Norte segun recepcion de planta baja.",
        "fuente": "E-18"
      },
      {
        "hora": "04:05",
        "evento": "Silvia Caceres halla a la victima en el cuarto de medicacion y da aviso.",
        "fuente": "Acta de hallazgo / E-04"
      },
      {
        "hora": "04:30",
        "evento": "Verificacion de relojes: el reloj del Pabellon Norte esta 11 minutos adelantado respecto del servidor.",
        "fuente": "E-06"
      }
    ],
    "resolucion": {
      "culpableId": "s4",
      "culpableNombre": "Paula Roldan",
      "motivoReal": "La victima habia detectado faltantes de morfina del lote M-88 y habia citado a farmacia para presentar la diferencia al comite (E-08, E-09). Paula temia perder el puesto y quedar expuesta por las ampollas sustraidas.",
      "metodo": "Abrio el armario de estupefacientes con su llave a las 02:48, preparo una jeringa con morfina del lote M-88 y la administro a Rita Echeverria en el cuarto de medicacion entre 02:54 y 03:00 (hora del servidor). Intento encubrir el origen de la dosis anotando en la ficha manuscrita la hora del reloj adelantado (03:06 = 02:55 servidor) y dejando una ampolla vacia etiquetada para la sala 312 sin firma de administracion.",
      "reconstruccion": [
        "El reloj de pared del Pabellon Norte estaba 11 minutos adelantado (E-06). Por eso la anotacion '03:06' de la ficha de estupefacientes (E-03) equivale a las 02:55 del servidor, confirmada por el lector de codigo de barras del cuarto (E-12). Sin ese ajuste, la ficha parece posterior al ingreso de Silvia Caceres; con el ajuste, es anterior.",
        "La apertura del armario de estupefacientes a las 02:48 con credencial F-04 (E-04) y la matriz de llaves (E-10) muestran que solo la jefa de enfermeria y la farmaceutica de guardia podian acceder a las ampollas de morfina. Paula Roldan era la farmaceutica de turno (E-07).",
        "La camara del pasillo (E-05) y el registro de accesos (E-04) ubican a F-04 en el cuarto de medicacion de 02:54 a 03:00, exactamente dentro de la ventana de administracion estimada por la forense (02:50-03:00, E-01). La declaracion de Paula (S4) admite ese ingreso pero lo presenta como una reposicion rutinaria.",
        "La dosis letal y la aguja recuperada en el contenedor de punzantes (E-01) junto a la jeringa con huella parcial de guante de nitrilo (E-02) no distinguen entre farmacia y enfermeria, porque ambas areas usan el mismo guante. El elemento que resuelve la ambiguedad no es la huella sino la cadena de acceso al armario y la hora corregida.",
        "Silvia Caceres es la candidata mas fuerte entre los inocentes: tenia motivo por el sumario, ingreso al cuarto de medicacion a las 03:02 dentro de la franja de deceso (E-04, E-05) y mintio sobre su horario (declaracion S2 vs. E-13). Sin embargo, la ficha que firmo con '03:15' (hora pared = 03:04 servidor, E-13) es posterior a la lectura de la ampolla de las 02:55 (E-12), y no tenia llave del armario de estupefacientes (E-10). Su mentira se explica por el secreto de alterar horas en las fichas.",
        "La declaracion de la paciente de la sala 312 (E-14) situa a una persona con bata clara y mascarilla cerca de las 03:00 del reloj del pabellon, es decir 02:49 del servidor, antes de la entrada de Silvia (03:02) y coincidente con la salida de Paula de farmacia (02:47, E-05).",
        "Carlos Mendoza queda descartado: ingreso al cuarto a las 03:10 y cerro a las 03:13 (E-04, E-05), posterior a la ventana de administracion (E-01). Las recetas duplicadas (E-15) explican su motivo y su secreto, no su presencia en el momento del hecho.",
        "Nestor Gimenez queda descartado por registro continuo: traslado entre 02:41 y 02:52 con firma de receptor (E-17) y regreso al Pabellon Norte a las 03:20 (E-18), sin acceso al cuarto de medicacion (E-04).",
        "Andres Vidal queda descartado: ingreso registrado a las 03:15 (E-04, E-05), conforme a la orden de trabajo ajustada por el desfase horario (E-06, E-16), y sin llave del armario de estupefacientes (E-10)."
      ],
      "pistasClave": [
        "E-01",
        "E-03",
        "E-04",
        "E-05",
        "E-06",
        "E-08",
        "E-09",
        "E-10",
        "E-12",
        "E-13",
        "E-14"
      ],
      "distractores": [
        "La ficha manuscrita '03:06 - ampolla M-88' (E-03) parece ubicar el uso de la ampolla despues del cambio de turno de Silvia Caceres; el desfase de 11 minutos (E-06) y el lector de barras (E-12) la sitúan en realidad a las 02:55 del servidor.",
        "La huella parcial de guante de nitrilo en la jeringa (E-02) es compatible por igual con farmacia y con enfermeria; no distingue a Paula Roldan de Silvia Caceres.",
        "La mentira de Silvia sobre su hora de ingreso (declaracion S2 vs. E-13) y su sumario administrativo la vuelven una sospechosa solida, pero E-10, E-12 y E-13 la descartan para la administracion letal.",
        "Las recetas duplicadas de Carlos Mendoza (E-15) y la orden de mantenimiento de Andres Vidal con horario aparente de 03:00 (E-16) se aclaran con la calibracion horaria (E-06) y los accesos electronicos (E-04).",
        "La ampolla vacia etiquetada para la sala 312 (E-11) sugiere una administracion a la paciente de aislamiento, pero no registra firma ni lectura de paciente y la paciente refiere la visita de una persona distinta de la enfermera habitual (E-14)."
      ]
    }
  },
  {
    "id": "caso-archivo-historico",
    "caratula": {
      "codigo": "EXP-2026-194-AHP",
      "titulo": "Legajo 47-D en el Deposito B",
      "locacion": "Archivo Historico Provincial, Deposito B (subsuelo), Sala de Consulta y areas de restauracion",
      "fechaHoraHecho": "2026-06-12 18:45 - 18:55 (estimada, hora del servidor)",
      "fechaReporte": "2026-06-12 19:15",
      "unidad": "Division de Investigaciones - Unidad de Homicidios",
      "resumenPolicial": "El director del Archivo Historico Provincial, Ignacio Villalba (61), fue hallado sin vida en el Deposito B del subsuelo durante la tarde del 12/06/2026. El aviso lo dio personal auxiliar tras bajar a buscar un formulario. La victima habia iniciado dias atras una revision de legajos y habia convocado a personal y a un investigador externo para el cierre de la jornada. Se preservaron deposito, sala de consulta, restauracion, recepcion y areas de servicio. Se requiere cotejar el libro manuscrito de acceso al deposito con los sensores electronicos y la centralita, y verificar la cadena de custodia del legajo 47-D."
    },
    "victima": {
      "nombre": "Ignacio Raul Villalba",
      "edad": 61,
      "ocupacion": "Director del Archivo Historico Provincial",
      "foto": "assets/exp-archivo-historico/victima.svg",
      "descripcionFisica": "Cabello gris corto, anteojos de armazón metalico, complexion media, 1,72 m.",
      "contexto": "Dirigia el inventario general y la mudanza parcial de fondos documentales. En los ultimos dias habia dejado constancia de diferencias en la foliacion de un legajo y habia citado a restauracion, personal auxiliar y un investigador externo para revisar préstamos y copias antes del cierre de la semana.",
      "causaPreliminar": "Traumatismo craneoencefalico grave compatible con un golpe contundente aplicado desde atras y a la derecha con objeto metalico pesado de borde romo. No se observan signos de lucha ni defensa. Dictamen definitivo pendiente de autopsia.",
      "pertenencias": [
        "Credencial de direccion",
        "Telefono celular institucional",
        "Llave del Deposito B",
        "Carpeta con acta de inventario",
        "Anteojos (danados)"
      ]
    },
    "escenaCrimen": {
      "lugar": "Deposito B (subsuelo), Archivo Historico Provincial",
      "foto": "assets/exp-archivo-historico/escena.svg",
      "descripcionFoto": "Plano del subsuelo y planta baja: Deposito B con estanterias, escritorio de control, casillero del legajo 47-D, vestidor de uso compartido y sensor magnetico de puerta; escalera de servicio hacia planta baja; pasillo de acceso con camara; sala de restauracion, sala de consulta y mostrador de recepcion/credito en planta baja. Se marcan los puntos A, B, C y D.",
      "actaHallazgo": "A las 19:05 Laura Penalva bajo al Deposito B para buscar un formulario y hallo a Ignacio Villalba en el piso junto al escritorio de control (punto A), con los anteojos quebrados y sin respuesta. La puerta del deposito estaba cerrada sin signos de forzamiento. Sobre el escritorio se encontraba abierta el acta de inventario y un pisapapeles de bronce con manchas (punto B), ademas de un sello de tinta azul 'REVISADO'. En el contenedor del pasillo de acceso (punto C) se recogio un guante de algodon blanco. En el vestidor compartido (punto D) colgaba una bata de archivo con mancha de parafina en el puno. Se preservaron estanterias, registros, sensores y camaras.",
      "observaciones": [
        "El acceso al Deposito B se registra mediante sensor magnetico y lector de credenciales sincronizado con el servidor del archivo.",
        "El libro manuscrito de acceso al deposito se lleva en el escritorio de control y se completa con anotaciones a mano, no siempre con la misma tinta.",
        "La camara del pasillo de acceso al deposito registra imagen en blanco y negro, sin permitir distinguir rostros ni colores.",
        "El vestidor del Deposito B es de uso compartido por personal auxiliar, restauracion y conservacion.",
        "Se levantaron muestras de parafina, tinta, huellas y documentacion para peritaje."
      ]
    },
    "sospechosos": [
      {
        "id": "s1",
        "nombre": "Beatriz Lemos",
        "edad": 44,
        "ocupacion": "Archivera restauradora",
        "relacionVictima": "Restauradora del archivo; la victima habia cuestionado el manejo de documentos en su area y la habia citado a la revision.",
        "foto": "assets/exp-archivo-historico/sospechoso1.svg",
        "perfil": "Trabajaba en la sala de restauracion de planta baja con carro de materiales y credencial B-03 para el Deposito B. Utilizaba guantes de algodon y parafina de conservacion.",
        "motivo": "La revision de la victima podia dejar al descubierto hojas y fragmentos extraidos sin registro durante trabajos de restauracion.",
        "oportunidad": "Tenia credencial B-03 habilitada para el Deposito B y bajo al subsuelo en dos oportunidades durante la tarde.",
        "secreto": "Habia guardado fragmentos de papel antiguo sin registrarlos en el parte de restauracion.",
        "declaracion": "Estuve en restauracion hasta las 18:45. Baje al Deposito B cerca de las 18:45 a retirar el legajo 47-D, pero la puerta estaba cerrada y volvi a subir sin entrar. Despues baje recien despues del aviso. No hable con Ignacio desde la mañana."
      },
      {
        "id": "s2",
        "nombre": "Horacio Castano",
        "edad": 56,
        "ocupacion": "Historiador investigador externo",
        "relacionVictima": "Investigador con pase de consulta; la victima le habia retirado autorizacion para reproducir fondos por irregularidades en citas.",
        "foto": "assets/exp-archivo-historico/sospechoso2.svg",
        "perfil": "Asistio esa tarde a la sala de consulta con pase externo y entrega de documento de identidad en recepcion.",
        "motivo": "El retiro de la autorizacion y la inspeccion de sus citas perjudicaban una publicacion que tenia en preparacion.",
        "oportunidad": "Permanecio en el edificio hasta las 18:45 y habia solicitado una autorizacion de pase al Deposito B para consultar legajos originales.",
        "secreto": "Habia fotografiado paginas reservadas sin autorizacion para adelantarse a otro investigador.",
        "declaracion": "Trabaje en sala de consulta, devolvi los legajos a las 18:38 y me retire por la puerta principal a las 18:45, firmando el registro de salida. No baje al Deposito B en ningun momento."
      },
      {
        "id": "s3",
        "nombre": "Marta Salinas",
        "edad": 38,
        "ocupacion": "Administrativa de recepcion y reproducciones",
        "relacionVictima": "Personal administrativo; la victima habia pedido revisar los cobros de reproducciones y recibos del mes.",
        "foto": "assets/exp-archivo-historico/sospechoso3.svg",
        "perfil": "Atendia el mostrador de planta baja, gestionaba pases de consulta, recibos y cobros en efectivo.",
        "motivo": "La auditoria de cobros de la victima podia evidenciar recibos anulados y diferencias de caja.",
        "oportunidad": "Estuvo en el edificio durante toda la jornada y tenia acceso al pasillo que conduce a la escalera del Deposito B.",
        "secreto": "Cobraba reproducciones en efectivo y anulaba recibos sin emitir comprobante.",
        "declaracion": "Permaneci en el mostrador de recepcion desde las 17:00 hasta el cierre. Registre el pase del senor Castano y la llamada de las 18:40. No baje al subsuelo en toda la tarde."
      },
      {
        "id": "s4",
        "nombre": "German Ochoa",
        "edad": 49,
        "ocupacion": "Encargado de mantenimiento y seguridad",
        "relacionVictima": "Contratista del edificio; la victima habia reclamado por revisiones pendientes y habia solicitado evaluar su reemplazo.",
        "foto": "assets/exp-archivo-historico/sospechoso4.svg",
        "perfil": "Realizaba el control de calderas e instalaciones en planta baja y tenia llave maestra de los accesos del edificio.",
        "motivo": "Los reclamos reiterados y la posible rescision de su contrato le generaban un conflicto directo con la victima.",
        "oportunidad": "Poseia llave maestra del edificio, circulaba por areas tecnicas y podia acceder al pasillo del Deposito B.",
        "secreto": "Utilizaba la sala de carga para guardar herramientas y objetos personales sin registrarlos.",
        "declaracion": "Estuve en la sala de calderas de planta baja entre las 18:15 y las 19:10 tomando lecturas de presion. No baje al Deposito B y no vi a nadie bajar por la escalera de servicio."
      },
      {
        "id": "s5",
        "nombre": "Laura Penalva",
        "edad": 35,
        "ocupacion": "Archivera auxiliar",
        "relacionVictima": "Auxiliar de prestamos e inventario bajo la supervision directa de la victima; habia sido citada para la revision de foliacion.",
        "foto": "assets/exp-archivo-historico/sospechoso5.svg",
        "perfil": "Cargaba y devolvia legajos entre el Deposito B y la sala de consulta, y completaba las anotaciones de cargo. Credencial A-07 habilitada para el deposito.",
        "motivo": "La revision del legajo 47-D y del registro de prestamos podia exponer el faltante de hojas detectado dias atras y derivar en una denuncia.",
        "oportunidad": "Tenia credencial A-07 con acceso al Deposito B y entro al deposito en la franja estimada del hecho, ademas de haberlo hallado.",
        "secreto": "Habia dado por devuelto el legajo 47-D sin cotejar la cantidad de hojas real y habia ocultado constancias de prestamo anteriores.",
        "declaracion": "El legajo 47-D no paso por mis manos esta semana. Baje al Deposito B a las 18:43 a dejar unas fichas y subi a las 18:51. A las 19:05 volvi a bajar a buscar un formulario y encontre al director en el piso; llame inmediatamente a recepcion."
      }
    ],
    "evidencias": [
      {
        "id": "E-01",
        "tipo": "Forense",
        "titulo": "Informe medico-legal preliminar",
        "descripcion": "Traumatismo craneoencefalico grave compatible con golpe contundente de borde romo aplicado desde atras y a la derecha, con un objeto metalico de aproximadamente 1,2 kg. No se observan lesiones de defensa. En la herida y en el cabello se recuperaron microtrazas de parafina de conservacion. Deceso estimado entre 18:45 y 18:55 (hora del servidor).",
        "foto": null
      },
      {
        "id": "E-02",
        "tipo": "Fisica",
        "titulo": "Pisapapeles de bronce del escritorio",
        "descripcion": "Pisapapeles de bronce hallado sobre el escritorio de control del Deposito B (punto B), con manchas de sangre y trazas de parafina. No presenta grabado ni iniciales. La huella parcial recuperada en su base es de baja calidad y no permite identificacion; el objeto pertenece al mobiliario del deposito y no habia sido retirado del lugar.",
        "foto": "assets/exp-archivo-historico/evidencia-pisapapeles.svg"
      },
      {
        "id": "E-03",
        "tipo": "Fisica",
        "titulo": "Guante de algodon con mancha de tinta",
        "descripcion": "Guante de algodon blanco hallado en el contenedor del pasillo de acceso al Deposito B (punto C), con una mancha de tinta azul. El modelo es de dotacion estandar para todo el personal que manipula documentos: restauracion, auxiliares y conservacion. No presenta huellas aprovechables.",
        "foto": null
      },
      {
        "id": "E-04",
        "tipo": "Documento",
        "titulo": "Registro electronico de acceso al Deposito B (hora del servidor)",
        "descripcion": "17:55 credencial A-07 abre Deposito B. 18:05 credencial B-03 abre Deposito B. 18:12 credencial A-07 cierra. 18:14 credencial B-03 cierra. 18:43 credencial A-07 abre Deposito B. 18:51 credencial A-07 cierra. 18:55 credencial B-03 abre Deposito B. 19:00 credencial B-03 cierra. 19:05 credencial A-07 abre Deposito B. No se registran otras aperturas entre las 17:55 y las 19:15.",
        "foto": "assets/exp-archivo-historico/evidencia-accesos.svg"
      },
      {
        "id": "E-05",
        "tipo": "Documento",
        "titulo": "Libro manuscrito de acceso al Deposito B",
        "descripcion": "Asientos manuscritos en el escritorio de control: numero 213 '17:55 - A. Penalva', 214 '18:05 - B. Lemos', un renglon intercalado sin numero de asiento que dice '18:47 - H. Castano (consulta)' escrito con tinta azul, y a continuacion numero 216 '18:55 - B. Lemos'. El renglon intercalado no lleva firma ni coincide con el registro electronico de credenciales.",
        "foto": null
      },
      {
        "id": "E-06",
        "tipo": "Camara",
        "titulo": "Camara del pasillo de acceso al Deposito B",
        "descripcion": "Imagen en blanco y negro, hora del servidor: 18:05 se observa a una persona con carro de restauracion acercarse al deposito; 18:12 y 18:14 dos figuras salen del deposito en direcciones opuestas; 18:43 una persona con bata clara ingresa al deposito; 18:45 una persona con abrigo cruza el pasillo hacia la escalera de planta baja; 18:51 la figura con bata clara sale del deposito; 18:55 una persona con carro entra al deposito y sale a las 19:00; 19:05 la misma persona con bata clara del aviso baja al deposito. No se distinguen rostros.",
        "foto": null
      },
      {
        "id": "E-07",
        "tipo": "Documento",
        "titulo": "Registro de consulta externa y salida",
        "descripcion": "Pase externo de Horacio Castano: ingreso 17:40 con entrega de documento en recepcion, devolucion de dos legajos firmada a las 18:38 y egreso por puerta principal firmado a las 18:45, con visado del guardia. No se registra autorizacion de ingreso al Deposito B a su nombre.",
        "foto": null
      },
      {
        "id": "E-08",
        "tipo": "Documento",
        "titulo": "Registro de centralita telefonica (hora del servidor)",
        "descripcion": "18:40 llamada desde el telefono fijo del Deposito B a recepcion: 'Falta el legajo 47-D en su casillero; solicito que nadie baje hasta que avise'. 18:48 llamada del celular institucional de la victima a 'B. Lemos', duracion 1 min 12 s. 19:15 llamada al servicio de emergencias desde recepcion.",
        "foto": null
      },
      {
        "id": "E-09",
        "tipo": "Documento",
        "titulo": "Nota de inventario de la victima",
        "descripcion": "Nota manuscrita del 06/06/2026 en el acta de inventario: 'Legajo 47-D: se verifican 46 hojas frente a 48 registradas en el indice. Cotejar prestamos internos, fichas de restauracion y libro de cargo antes del cierre del viernes'. Sin mencion de personas.",
        "foto": null
      },
      {
        "id": "E-10",
        "tipo": "Digital",
        "titulo": "Correo interno de la victima",
        "descripcion": "Correo enviado el 08/06 a las 16:20 a la direccion del archivo: 'He detectado extraccion de hojas en el legajo 47-D. Solicito revisar los prestamos de la semana, las fichas de restauracion y los registros de salida de carga; el lunes convoco a los areas involucradas'. No individualiza responsables.",
        "foto": null
      },
      {
        "id": "E-11",
        "tipo": "Documento",
        "titulo": "Registro de prestamos internos del legajo 47-D",
        "descripcion": "05/06: retiro del Deposito B con credencial A-07 y devolucion el mismo dia, con anotacion de cargo '48 hojas, sin novedades'. 07/06: retiro con credencial B-03 para 'encuadernacion preventiva' y devolucion con anotacion '46 hojas, segun conteo de restauracion'. Las anotaciones de cargo del area auxiliar estan firmadas con iniciales y sello 'REVISADO' en tinta azul.",
        "foto": null
      },
      {
        "id": "E-12",
        "tipo": "Documento",
        "titulo": "Ficha de sala de restauracion",
        "descripcion": "Parte del 07/06 firmado por Beatriz Lemos: 'Ingreso legajo 47-D para encuadernacion preventiva; foliacion verificada en 46 hojas; se deja constancia de faltante previo sin intervenir el orden de las hojas'. El parte adjunta un consumo de parafina de conservacion para el sellado de cantos.",
        "foto": null
      },
      {
        "id": "E-13",
        "tipo": "Documento",
        "titulo": "Registro de caja y recibos de reproduccion",
        "descripcion": "A las 18:28 se anulo el recibo Nro. 1092 por un cobro en efectivo de reproducciones y se reabrió el cajon con la clave de turno, sin emision de un nuevo comprobante. El arqueo posterior arrojo una diferencia menor registrada en el acta de cierre.",
        "foto": null
      },
      {
        "id": "E-14",
        "tipo": "Camara",
        "titulo": "Camara del mostrador de recepcion",
        "descripcion": "17:40-18:50: se observa a Marta Salinas de forma continua en el mostrador, atendiendo pases y llamadas. 18:45: Horacio Castano cruza frente al mostrador y sale por la puerta principal con su abrigo. 18:50-19:15: Marta Salinas permanece en el mostrador y realiza la llamada de emergencias a las 19:15.",
        "foto": null
      },
      {
        "id": "E-15",
        "tipo": "Documento",
        "titulo": "Registro electronico de mantenimiento de calderas",
        "descripcion": "Lecturas de presion con sello de servidor tomadas por German Ochoa en la sala de calderas de planta baja: 18:15, 18:25, 18:35, 18:45, 18:55, 19:05 y 19:10. Todas las lecturas corresponden a la misma estacion y no registran salida del area entre las 18:15 y las 19:10.",
        "foto": null
      },
      {
        "id": "E-16",
        "tipo": "Fisica",
        "titulo": "Bata con parafina en el vestidor compartido",
        "descripcion": "En el vestidor del Deposito B (punto D), de uso compartido, se hallo una bata de archivo con trazas de parafina en el puno y una pequena mancha de tinta azul. El vestidor no tiene asignacion individual ni control de apertura; las batas del area se utilizan de forma rotativa.",
        "foto": null
      },
      {
        "id": "E-17",
        "tipo": "Forense",
        "titulo": "Peritaje de tinta y trazos",
        "descripcion": "La tinta azul del renglon intercalado del libro de acceso (E-05), la mancha del guante (E-03) y el sello 'REVISADO' del escritorio de control (E-02) corresponden al mismo tipo de tinta de sello de las fichas de cargo del area auxiliar (E-11). El trazo del renglon intercalado es compatible con las anotaciones de cargo de ese registro, pero no permite por si solo individualizar a un firmante.",
        "foto": null
      },
      {
        "id": "E-18",
        "tipo": "Testimonial",
        "titulo": "Declaracion escrita de recepcion",
        "descripcion": "Marta Salinas dejo constancia: 'A las 18:40 el director llamo desde el Deposito B para pedir que nadie subiera ni bajara hasta nuevo aviso. A las 19:05 Laura Penalva llamo desde el subsuelo diciendo que habia hallado al director en el piso. El senor Castano habia firmado su salida a las 18:45 y el senor Ochoa estaba en calderas segun sus lecturas'.",
        "foto": null
      }
    ],
    "lineaTiempo": [
      {
        "hora": "17:40",
        "evento": "Horacio Castano ingresa a sala de consulta y entrega su documento en recepcion.",
        "fuente": "E-07 / E-14"
      },
      {
        "hora": "17:55",
        "evento": "Credencial A-07 abre el Deposito B; asiento 213 del libro manuscrito.",
        "fuente": "E-04 / E-05"
      },
      {
        "hora": "18:05",
        "evento": "Credencial B-03 abre el Deposito B; camara registra un carro de restauracion.",
        "fuente": "E-04 / E-05 / E-06"
      },
      {
        "hora": "18:12",
        "evento": "Credencial A-07 cierra el Deposito B.",
        "fuente": "E-04"
      },
      {
        "hora": "18:14",
        "evento": "Credencial B-03 cierra el Deposito B.",
        "fuente": "E-04"
      },
      {
        "hora": "18:15",
        "evento": "German Ochoa inicia el registro de lecturas de presion en calderas.",
        "fuente": "E-15"
      },
      {
        "hora": "18:28",
        "evento": "Se anula el recibo Nro. 1092 y se reabre la caja de recepcion.",
        "fuente": "E-13"
      },
      {
        "hora": "18:38",
        "evento": "Horacio Castano firma la devolucion de dos legajos en sala de consulta.",
        "fuente": "E-07"
      },
      {
        "hora": "18:40",
        "evento": "Llamada del fijo del Deposito B a recepcion: falta el legajo 47-D y pide no bajar hasta aviso.",
        "fuente": "E-08 / E-18"
      },
      {
        "hora": "18:43",
        "evento": "Credencial A-07 abre el Deposito B; camara registra una figura con bata clara.",
        "fuente": "E-04 / E-06"
      },
      {
        "hora": "18:45",
        "evento": "Horacio Castano firma salida del edificio y cruza el mostrador hacia la puerta principal.",
        "fuente": "E-07 / E-14 / E-06"
      },
      {
        "hora": "18:45-18:55",
        "evento": "Franja estimada del deceso segun informe medico-legal.",
        "fuente": "E-01"
      },
      {
        "hora": "18:47 (asiento intercalado)",
        "evento": "Renglon sin numero ni firma en el libro manuscrito atribuye el paso a H. Castano; no coincide con accesos ni camaras.",
        "fuente": "E-05 / E-04 / E-07"
      },
      {
        "hora": "18:48",
        "evento": "Celular de la victima llama a 'B. Lemos' durante 1 min 12 s.",
        "fuente": "E-08"
      },
      {
        "hora": "18:51",
        "evento": "Credencial A-07 cierra el Deposito B; camara registra la salida de la figura con bata clara.",
        "fuente": "E-04 / E-06"
      },
      {
        "hora": "18:55",
        "evento": "Credencial B-03 abre el Deposito B; camara registra un carro de restauracion.",
        "fuente": "E-04 / E-06 / E-05"
      },
      {
        "hora": "19:00",
        "evento": "Credencial B-03 cierra el Deposito B; lectura de calderas registrada en planta baja.",
        "fuente": "E-04 / E-15"
      },
      {
        "hora": "19:05",
        "evento": "Credencial A-07 abre el Deposito B; Laura Penalva halla a la victima y da aviso.",
        "fuente": "E-04 / E-06 / Acta de hallazgo"
      },
      {
        "hora": "19:10",
        "evento": "Ultima lectura de presion registrada por German Ochoa en calderas.",
        "fuente": "E-15"
      },
      {
        "hora": "19:15",
        "evento": "Recepcion llama al servicio de emergencias.",
        "fuente": "E-08 / E-14"
      }
    ],
    "resolucion": {
      "culpableId": "s5",
      "culpableNombre": "Laura Penalva",
      "motivoReal": "El registro de prestamos del 05/06 (E-11) y la nota de la victima (E-09) documentaban el faltante de dos hojas del legajo 47-D bajo su cargo, y la convocatoria de la victima para cotejar prestamos y registros (E-10) la exponia ante la direccion y ante la justicia.",
      "metodo": "Ingreso al Deposito B con su credencial A-07 a las 18:43, tras la llamada de la victima en que pedia no bajar a nadie. Golpeo a Ignacio Villalba con el pisapapeles de bronce del escritorio de control (E-02) entre 18:45 y 18:51, dejo el guante de algodon con tinta del sello 'REVISADO' en el contenedor del pasillo (E-03) e intercalo en el libro manuscrito el asiento '18:47 - H. Castano (consulta)' (E-05) para desviar la pesquisa hacia el investigador externo. Cerro el deposito a las 18:51 y a las 19:05 bajo nuevamente para simular el hallazgo.",
      "reconstruccion": [
        "El informe forense (E-01) situa el golpe entre 18:45 y 18:55 y describe un objeto metalico pesado con trazas de parafina; el pisapapeles de bronce del escritorio de control (E-02) reune esas caracteristicas y pertenece al mobiliario del deposito, por lo que no fue introducido desde fuera.",
        "La llamada de las 18:40 (E-08) acredita que la victima estaba viva y en el Deposito B, y que habia pedido que nadie bajara. El registro del sensor magnetico (E-04) muestra que la unica credencial que abrio el deposito despues de esa llamada y antes del cierre de las 18:51 fue A-07, a las 18:43, con salida registrada a las 18:51. La camara (E-06) confirma el ingreso y la salida de una unica figura con bata clara en ese intervalo.",
        "El libro manuscrito (E-05) parece ubicar a Horacio Castano en el deposito a las 18:47, pero el peritaje (E-17) demuestra que fue un renglon intercalado sin numero ni firma, escrito con la tinta azul del sello 'REVISADO' de las fichas de cargo del area auxiliar. El registro de salida y la camara del mostrador (E-07, E-14) acreditan que Castano habia firmado su egreso a las 18:45 y ya estaba fuera del edificio antes de la hora consignada.",
        "La declaracion de Laura Penalva (S5) niega haber tocado el legajo 47-D esa semana, pero el registro de prestamos internos (E-11) acredita que el 05/06 retiro y devolvio ese legajo con credencial A-07 anotando '48 hojas, sin novedades', mientras la ficha de restauracion del 07/06 (E-12) ya consignaba 46 hojas. El cotejo de E-09, E-11 y E-12 prueba que la mentira es demostrable y que el faltante se produjo entre ambos asientos.",
        "Beatriz Lemos era un candidato solido: tenia motivo por los fragmentos no registrados, credencial B-03, parafina en su area y una mentira demostrable sobre su horario. Dijo haber bajado a las 18:45, pero el sensor (E-04) y la camara (E-06) registran su ingreso recien a las 18:55 y su salida a las 19:00, es decir, con posterioridad a la franja del golpe (E-01). La ficha de restauracion (E-12) aclara ademas que el faltante de hojas ya constaba antes de su intervencion.",
        "Marta Salinas tenia motivo por los cobros y una irregularidad demostrada en caja a las 18:28 (E-13), pero la camara del mostrador (E-14) la mantiene en recepcion de forma continua entre 17:40 y 19:15 y el registro de la centralita (E-18) coincide con su version de la llamada de las 18:40 y del aviso de las 19:05.",
        "German Ochoa tenia llave maestra y un conflicto con la victima, pero el registro electronico de calderas (E-15) con lecturas cada diez minutos entre 18:15 y 19:10 lo ubica en planta baja durante toda la franja critica, sin ingresos al Deposito B en E-04.",
        "El guante de algodon con tinta (E-03) y la bata con parafina del vestidor compartido (E-16) son ambiguos a proposito: son dotacion estandar y de uso rotativo para restauracion, auxiliares y conservacion. No identifican por si solos al autor; la resolucion se apoya en la cadena de credenciales, la hora de la llamada y el peritaje del asiento agregado."
      ],
      "pistasClave": [
        "E-01",
        "E-02",
        "E-04",
        "E-05",
        "E-06",
        "E-07",
        "E-08",
        "E-09",
        "E-11",
        "E-12",
        "E-14",
        "E-17"
      ],
      "distractores": [
        "El asiento '18:47 - H. Castano' del libro manuscrito (E-05) y el secreto del investigador de haber fotografiado paginas reservadas lo vuelven el sospechoso mas visible, pero E-07, E-14 y E-17 demuestran que el renglon fue agregado cuando ya habia salido del edificio.",
        "La mentira de Beatriz Lemos sobre la hora de su bajada (declaracion S1 vs. E-04/E-06) y la parafina compatible con E-01 y E-02 la convierten en una candidata fuerte con acceso real; el sensor de las 18:55 (E-04) la situa despues del deceso (E-01).",
        "La anulacion del recibo a las 18:28 (E-13) da a Marta Salinas un motivo y una contradiccion demostrable, pero E-14 la ubica sin interrupcion en el mostrador.",
        "La llave maestra de German Ochoa y su reclamo contractual lo hacen plausible; las lecturas de calderas con sello del servidor (E-15) lo descartan.",
        "El guante de algodon (E-03) y la bata con parafina del vestidor compartido (E-16) son compatibles con varios roles y no pueden asignarse a una sola persona sin el cotejo de accesos."
      ]
    }
  }
];
