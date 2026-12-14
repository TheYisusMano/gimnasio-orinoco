export const PLAN_OPTIONS = [
  {
    id: 'mensualidad',
    shortTitle: 'Mensualidad · $20',
    title: 'Mensualidad Libre',
    price: '$20',
    period: '/ mes',
    badge: 'Más económico de la zona',
    summary:
      'Acceso completo a máquinas de tren superior, tren inferior y pesas clásicas de hierro con guía de Carlos.',
    perks: [
      'Entrenador Carlos incluido en sala',
      'Múltiples máquinas y pesas libres',
      'Norma de sala: máx. 1h30 por sesión',
    ],
  },
  {
    id: 'tabata',
    shortTitle: 'Club + Tabata · $25',
    title: 'Mensualidad + Tabata 6:00 PM',
    price: '$25',
    period: '/ mes ($20 + $5)',
    badge: 'Plan completo',
    summary:
      'Todo el acceso de pesas y entrenador más la clase diaria de alta intensidad a las 6:00 PM en el área verde.',
    perks: [
      'Todo lo incluido en la mensualidad de $20',
      'Clase Tabata todos los días a las 6:00 PM (+$5)',
      'Ideal para resistencia, potencia y definición',
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    feature: 'Máquinas de tren superior, inferior y pesas de hierro',
    libre: true,
    tabata: true,
  },
  {
    feature: 'Entrenador Carlos incluido sin cargo adicional',
    libre: true,
    tabata: true,
  },
  {
    feature: 'Preparación para fisicoculturismo y otras disciplinas',
    libre: true,
    tabata: true,
  },
  {
    feature: 'Clase Tabata todos los días a las 6:00 PM',
    libre: false,
    tabata: true,
  },
  {
    feature: 'Participación en comunidad y compartir navideño',
    libre: true,
    tabata: true,
  },
];

export const FLOORPLAN_ZONES = [
  {
    id: 'actividades',
    code: '01',
    name: 'Área de Actividades',
    shortName: 'Actividades',
    subtitle: 'Césped verde · Tabata diario 6:00 PM',
    summary:
      'Franja izquierda completa equipada con césped sintético verde para Tabata todos los días a las 6:00 PM, funcional y reuniones del club.',
    tags: ['Tabata 6:00 PM (+$5)', 'Césped verde', 'Compartir navideño'],
    media: {
      kind: 'image',
      src: './assets/source/compartir-navideno.jpg',
      alt: 'Comunidad del Gimnasio Orinoco reunida en el área de actividades durante el compartir navideño',
      caption: 'Foto real · Compartir navideño en el Área de Actividades',
    },
  },
  {
    id: 'tren-superior',
    code: '02',
    name: 'Tren Superior y Pesas',
    shortName: 'Tren Superior',
    subtitle: 'Hipertrofia, poleas y mancuernas',
    summary:
      'Nave central superior dedicada al trabajo de pecho, espalda, hombro y brazos con máquinas guiadas, bancos y mancuernas de hierro clásico.',
    tags: ['Múltiples máquinas', 'Mancuernas clásicas', 'Guía de Carlos'],
    media: {
      kind: 'placeholder',
      label: 'Tren Superior y Pesas',
      note: 'Foto real por agregar — envíanos una foto de esta nave para mostrar tus máquinas aquí.',
    },
  },
  {
    id: 'tren-inferior',
    code: '03',
    name: 'Tren Inferior y Pesas',
    shortName: 'Tren Inferior',
    subtitle: 'Fuerza base, barras olímpicas y pierna',
    summary:
      'Bloque central inferior orientado a pierna, sentadilla, prensa y peso muerto con discos de hierro fundido para atletas y culturistas.',
    tags: ['Peso muerto', 'Sentadilla y prensa', 'Hierro fundido'],
    media: {
      kind: 'video',
      src: './assets/source/peso-muerto.mp4',
      caption: 'Video real · Levantamiento de peso muerto en sala de Tren Inferior',
    },
  },
  {
    id: 'recepcion',
    code: '04',
    name: 'Recepción y Acceso',
    shortName: 'Recepción',
    subtitle: 'Inscripciones $20 y orientación inicial',
    summary:
      'Entrada del club en el ala derecha: registro de mensualidades económicas, coordinación de cupo para Tabata y bienvenida con el entrenador.',
    tags: ['Mensualidad $20', 'Control 1h30', 'Atención directa'],
    media: {
      kind: 'placeholder',
      label: 'Recepción y Fachada',
      note: 'Foto real de fachada y mostrador pendiente de envío.',
    },
  },
  {
    id: 'banos',
    code: '05',
    name: 'Baños',
    shortName: 'Baños (x2)',
    subtitle: 'Dos sanitarios independientes',
    summary:
      'Dos módulos sanitarios ubicados en la parte superior izquierda, con acceso inmediato desde el salón de actividades y zona de máquinas.',
    tags: ['2 cabinas', 'Acceso directo'],
    media: {
      kind: 'placeholder',
      label: 'Baños (x2)',
      note: 'Ubicación verificada en el croquis original; fotos pendientes.',
    },
  },
];

export const CLUB_FAQ = [
  {
    id: 'carlos',
    q: '¿El Entrenador Carlos se paga aparte de los $20?',
    a: 'No. Tu mensualidad de $20 incluye la guía técnica del Entrenador Carlos directamente en sala, además del acceso a múltiples máquinas y pesas clásicas.',
  },
  {
    id: 'tabata',
    q: '¿Cómo funciona la clase Tabata de las 6:00 PM?',
    a: 'Se realiza todos los días puntualmente a las 6:00 PM sobre el césped verde del Área de Actividades. Cuesta solo +$5 mensuales adicionales sobre la mensualidad ($25 en total).',
  },
  {
    id: 'regla',
    q: '¿Por qué hay un máximo de 1 hora y media por sesión?',
    a: 'Es una norma visible en las paredes del club («Sin excepción el tiempo máximo de entrenamiento es de una hora y media») para asegurar que todos puedan usar las barras y máquinas con fluidez.',
  },
  {
    id: 'pendientes',
    q: '¿Dónde queda exactamente y qué datos faltan por confirmar?',
    a: 'Nos encontramos en una excelente dirección en La Candelaria: Callejón Campo Elías, Parroquia La Candelaria, Caracas 1011. Solo quedan por confirmar el número de WhatsApp, el horario semanal y las fotos de fachada, recepción, tren superior y baños.',
  },
];

export const WHATSAPP_MESSAGES = {
  mensualidad:
    'Hola Gimnasio Orinoco, quiero inscribirme en la mensualidad de $20/mes con el Entrenador Carlos incluido.',
  tabata:
    'Hola Gimnasio Orinoco, quiero inscribirme en el plan completo ($25/mes: mensualidad + Tabata diario 6:00 PM).',
  visita:
    'Hola Gimnasio Orinoco, quiero coordinar una visita para conocer las instalaciones y horarios.',
};
