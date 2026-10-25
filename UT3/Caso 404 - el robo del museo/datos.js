export const casos = [
  {
    id: "vitrina",
    titulo: "La vitrina vacía",
    suceso: "Una pieza ha desaparecido de la vitrina durante un apagón.",
    pistas: {
      "sala de exposición": [
        "La vitrina no tiene daños ni señales de fuerza.",
        "Hay un folleto de la exposición en el suelo; por sí solo no identifica a nadie.",
      ],
      "sala de control": [
        "Las cámaras dejaron de grabar entre las 20:10 y las 20:13.",
        "La tarjeta de mantenimiento M-3 abrió la vitrina a las 20:11.",
      ],
      taller: [
        "La tarjeta M-3 estaba bajo custodia de Mara ese día; no consta cesión ni pérdida.",
      ],
      archivo: [
        "Inés dirigía una visita y Leo vigilaba la entrada entre las 20:05 y las 20:20.",
      ],
    },
    solucion: {
      sospechoso: "Mara",
      metodo: "tarjeta de mantenimiento",
    },
    horas: [
      "2026-10-07T20:10:00+02:00",
      "2026-10-07T20:11:00+02:00",
      "2026-10-07T20:13:00+02:00",
    ],
  },

  {
    id: "mapa",
    titulo: "El mapa de los navegantes",
    suceso: "Un mapa del siglo XVI ha desaparecido de un cajón.",
    pistas: {
      "sala de exposición": [
        "El cajón no presenta daños y su cerradura electrónica funciona correctamente.",
        "El inventario confirma que el mapa estaba en su sitio antes del cierre.",
      ],
      "sala de control": [
        "A las 22:14, el sistema registró una orden de apertura remota del cajón.",
        "No se registró el uso de una tarjeta ni una alarma de impacto en ese intervalo.",
      ],
      taller: [
        "La orden remota salió de la sesión de Leo en el terminal de seguridad; no había otra sesión activa en ese terminal.",
      ],
      archivo: [
        "Inés estaba cerrando el inventario y Mara revisaba el sistema de luces en otra zona.",
      ],
    },
    solucion: {
      sospechoso: "Leo",
      metodo: "acceso remoto",
    },
    horas: [
      "2026-10-08T22:10:00+02:00",
      "2026-10-08T22:14:00+02:00",
      "2026-10-08T22:18:00+02:00",
    ],
  },

  {
    id: "reloj",
    titulo: "El reloj astronómico",
    suceso: "Un reloj astronómico ha desaparecido de su soporte.",
    pistas: {
      "sala de exposición": [
        "La fijación del soporte está doblada hacia dentro y presenta marcas de golpes.",
        "No hay daños propios de una apertura electrónica ni restos de una cerradura manipulada con tarjeta.",
      ],
      "sala de control": [
        "La alarma de impacto se activó a las 16:18, coincidiendo con los daños del soporte.",
        "No se registró ninguna apertura por tarjeta ni orden de acceso remoto.",
      ],
      taller: [
        "La herramienta que coincide con las marcas había sido retirada por Mara y no consta su devolución antes del robo.",
      ],
      archivo: [
        "Inés atendía a un grupo y Leo estaba registrado en la entrada durante el intervalo del robo.",
      ],
    },
    solucion: {
      sospechoso: "Mara",
      metodo: "fuerza",
    },
    horas: [
      "2026-10-09T16:15:00+02:00",
      "2026-10-09T16:18:00+02:00",
      "2026-10-09T16:24:00+02:00",
    ],
  },

  {
    id: "cuadro",
    titulo: "El cuadro retirado",
    suceso: "Un cuadro ha desaparecido de la sala de exposición.",
    pistas: {
      "sala de exposición": [
        "El marco presenta marcas de presión y una esquina está deformada.",
        "No se han encontrado fragmentos de cristal ni señales de que se utilizara el mecanismo electrónico.",
      ],
      "sala de control": [
        "La alarma de impacto se activó a las 19:09, cuando el cuadro todavía estaba siendo retirado.",
        "No consta ninguna apertura por tarjeta ni una orden remota relacionada con el marco.",
      ],
      taller: [
        "Leo había retirado una palanca de montaje antes del incidente; las marcas de la palanca coinciden con las del marco.",
      ],
      archivo: [
        "Inés estaba preparando una visita y Mara había registrado su entrada en el taller.",
      ],
    },
    solucion: {
      sospechoso: "Leo",
      metodo: "fuerza",
    },
    horas: [
      "2026-10-10T19:05:00+02:00",
      "2026-10-10T19:09:00+02:00",
      "2026-10-10T19:16:00+02:00",
    ],
  },

  {
    id: "joya",
    titulo: "La joya de la colección",
    suceso: "Una joya antigua ha desaparecido de su vitrina.",
    pistas: {
      "sala de exposición": [
        "La vitrina está intacta y la cerradura no presenta señales de haber sido forzada.",
        "El inventario de la mañana confirma que la joya estaba en la vitrina antes del incidente.",
      ],
      "sala de control": [
        "La credencial de mantenimiento I-4 abrió la vitrina a las 17:45.",
        "No se registraron órdenes remotas ni alarmas de impacto durante esa apertura.",
      ],
      taller: [
        "La credencial I-4 estaba asignada a Inés y no consta ningún préstamo ni pérdida durante el turno.",
      ],
      archivo: [
        "Leo vigilaba la entrada y Mara estaba realizando una reparación en otra zona.",
      ],
    },
    solucion: {
      sospechoso: "Inés",
      metodo: "tarjeta de mantenimiento",
    },
    horas: [
      "2026-10-11T17:42:00+02:00",
      "2026-10-11T17:45:00+02:00",
      "2026-10-11T17:49:00+02:00",
    ],
  },

  {
    id: "moneda",
    titulo: "La moneda imperial",
    suceso: "Una moneda imperial ha desaparecido durante una revisión técnica.",
    pistas: {
      "sala de exposición": [
        "La caja está intacta y no presenta marcas de herramientas.",
        "La moneda estaba registrada en el inventario antes de comenzar la revisión.",
      ],
      "sala de control": [
        "A las 09:42 se abrió la caja mediante una orden de acceso remoto.",
        "No se registró el uso de una tarjeta ni una alarma de impacto en ese momento.",
      ],
      taller: [
        "La orden se envió desde la sesión de Leo en el terminal de seguridad, y el registro no muestra otra cuenta activa que pudiera haberla enviado.",
      ],
      archivo: [
        "Inés estaba comprobando entregas y Mara se encontraba en otra zona del museo durante la operación.",
      ],
    },
    solucion: {
      sospechoso: "Leo",
      metodo: "acceso remoto",
    },
    horas: [
      "2026-10-12T09:39:00+02:00",
      "2026-10-12T09:42:00+02:00",
      "2026-10-12T09:48:00+02:00",
    ],
  },

  {
    id: "libro",
    titulo: "El libro de la biblioteca",
    suceso: "Un libro de la colección especial ha desaparecido del archivo.",
    pistas: {
      "sala de exposición": [
        "El soporte del libro está intacto y no hay señales de fuerza en la zona.",
        "El registro del inventario confirma que el libro se encontraba allí antes del incidente.",
      ],
      "sala de control": [
        "La tarjeta de mantenimiento I-7 abrió el armario del archivo a las 10:04.",
        "No consta ninguna orden remota ni alarma de impacto durante la apertura.",
      ],
      taller: [
        "La tarjeta I-7 estaba asignada a Inés durante ese turno y no consta cesión a otro empleado.",
      ],
      archivo: [
        "Leo estaba controlando la entrada y Mara había registrado su presencia en el taller.",
      ],
    },
    solucion: {
      sospechoso: "Inés",
      metodo: "tarjeta de mantenimiento",
    },
    horas: [
      "2026-10-13T10:01:00+02:00",
      "2026-10-13T10:04:00+02:00",
      "2026-10-13T10:10:00+02:00",
    ],
  },

  {
    id: "escultura",
    titulo: "La escultura desaparecida",
    suceso: "Una escultura pequeña ha desaparecido de su pedestal.",
    pistas: {
      "sala de exposición": [
        "La base tiene marcas de golpes y una parte de la fijación está doblada.",
        "No hay indicios de apertura electrónica en el soporte de la escultura.",
      ],
      "sala de control": [
        "La alarma de impacto se activó a las 16:27.",
        "No se registraron aperturas por tarjeta ni órdenes remotas en el intervalo del incidente.",
      ],
      taller: [
        "La herramienta que coincide con las marcas fue retirada por Leo y no se había devuelto antes del robo.",
      ],
      archivo: [
        "Inés estaba atendiendo una visita y Mara se encontraba en una intervención de mantenimiento en otra planta.",
      ],
    },
    solucion: {
      sospechoso: "Leo",
      metodo: "fuerza",
    },
    horas: [
      "2026-10-14T16:22:00+02:00",
      "2026-10-14T16:27:00+02:00",
      "2026-10-14T16:34:00+02:00",
    ],
  },

  {
    id: "sello",
    titulo: "El sello del museo",
    suceso:
      "Un sello histórico ha desaparecido de una vitrina durante la madrugada.",
    pistas: {
      "sala de exposición": [
        "La vitrina no tiene marcas de fuerza y el cierre mecánico permanece intacto.",
        "El inventario confirma que el sello estaba en su lugar al finalizar el día anterior.",
      ],
      "sala de control": [
        "A las 04:18 se registró una apertura remota de la vitrina.",
        "No hay lecturas de tarjetas ni alarmas de impacto en ese intervalo.",
      ],
      taller: [
        "La orden se envió desde la cuenta de Inés, que era la única sesión autorizada activa en el sistema remoto durante ese turno.",
      ],
      archivo: [
        "Leo estaba fuera del museo por el servicio de vigilancia exterior y Mara no tenía acceso a la cuenta remota.",
      ],
    },
    solucion: {
      sospechoso: "Inés",
      metodo: "acceso remoto",
    },
    horas: [
      "2026-10-15T04:15:00+02:00",
      "2026-10-15T04:18:00+02:00",
      "2026-10-15T04:23:00+02:00",
    ],
  },

  {
    id: "anillo",
    titulo: "El anillo de la exposición",
    suceso: "Un anillo antiguo ha desaparecido de una vitrina.",
    pistas: {
      "sala de exposición": [
        "La vitrina está intacta y no presenta señales de haber sido forzada.",
        "El inventario confirma que el anillo estaba en su lugar antes de la inspección.",
      ],
      "sala de control": [
        "La tarjeta de mantenimiento abrió la vitrina a las 11:05.",
        "No se registró ninguna orden remota ni alarma de impacto durante esa apertura.",
      ],
      taller: [
        "La tarjeta estaba asignada a Mara para la inspección y no consta que se prestara a otra persona.",
      ],
      archivo: [
        "Inés atendía una visita guiada y Leo controlaba la entrada principal durante el intervalo del robo.",
      ],
    },
    solucion: {
      sospechoso: "Mara",
      metodo: "tarjeta de mantenimiento",
    },
    horas: [
      "2026-10-16T11:02:00+02:00",
      "2026-10-16T11:05:00+02:00",
      "2026-10-16T11:11:00+02:00",
    ],
  },
];
