export const FLOORPLAN_ZONES = [
  {
    id: 'actividades',
    code: '01',
    name: 'Área de Actividades',
    shortName: 'Actividades',
    mobileTag: 'Tabata 6 PM · Césped',
    role: 'Césped verde · Tabata diario 6:00 PM',
    summary: 'Zona de césped para Tabata a las 6:00 PM, funcional y dinámicas del club.',
    highlights: [
      'Tabata dirigido todos los días 6:00 PM (+$5/mes)',
      'Sede de encuentros como el compartir navideño',
    ],
    media: {
      kind: 'image',
      src: './assets/source/compartir-navideno.jpg',
      alt: 'Comunidad del Gimnasio Orinoco reunida en el área de actividades durante el compartir navideño',
      caption: 'Compartir navideño en el Área de Actividades',
    },
    coords: { left: '8.2%', top: '27.5%', width: '22.2%', height: '62.5%' },
  },
  {
    id: 'tren-superior',
    code: '02',
    name: 'Tren Superior y Pesas',
    shortName: 'Tren Superior',
    mobileTag: 'Máquinas · Mancuernas',
    role: 'Torso, hipertrofia y hierro clásico',
    summary: 'Poleas, bancos y mancuernas de hierro clásico para pecho, espalda y hombro.',
    highlights: [
      'Múltiples máquinas y bancos regulables',
      'Asesoría directa del Entrenador Carlos',
    ],
    media: {
      kind: 'placeholder',
      label: 'Tren Superior y Pesas',
      note: 'Foto real por agregar.',
    },
    coords: { left: '31.5%', top: '27.5%', width: '44%', height: '27%' },
  },
  {
    id: 'tren-inferior',
    code: '03',
    name: 'Tren Inferior y Pesas',
    shortName: 'Tren Inferior',
    mobileTag: 'Barras · Sentadilla',
    role: 'Pierna, fuerza base y barras olímpicas',
    summary: 'Racks, prensa, barras olímpicas y discos de hierro para fuerza y pierna.',
    highlights: [
      'Zona de peso muerto y sentadilla libre',
      'Base para culturistas y atletas de varias disciplinas',
    ],
    media: {
      kind: 'video',
      src: './assets/source/peso-muerto.mp4',
      caption: 'Peso muerto real en zona de Tren Inferior',
    },
    coords: { left: '31.5%', top: '61.5%', width: '44%', height: '28.5%' },
  },
  {
    id: 'recepcion',
    code: '04',
    name: 'Recepción',
    shortName: 'Recepción',
    mobileTag: 'Ingreso · Registro',
    role: 'Bienvenida e inscripciones',
    summary: 'Registro de mensualidades ($20), cupos Tabata y bienvenida con Carlos.',
    highlights: [
      'Inscripción rápida y control de regla de 1h30',
      'Orientación inicial para nuevos atletas',
    ],
    media: {
      kind: 'placeholder',
      label: 'Recepción y Fachada',
      note: 'Foto real por agregar.',
    },
    coords: { left: '76.2%', top: '27.5%', width: '16.5%', height: '46.5%' },
  },
  {
    id: 'banos',
    code: '05',
    name: 'Baños',
    shortName: 'Baños (x2)',
    mobileTag: '2 sanitarios',
    role: 'Dos cabinas independientes',
    summary: 'Dos baños individuales en la cabecera superior del salón.',
    highlights: [
      'Acceso directo desde el salón principal',
      'Ubicación fiel al croquis original',
    ],
    media: {
      kind: 'placeholder',
      label: 'Baños (x2)',
      note: 'Espacio señalizado según el croquis original.',
    },
    coords: { left: '24%', top: '12.5%', width: '31.2%', height: '14%' },
  },
];

export const CLUB_PLANS = [
  {
    id: 'mensualidad',
    name: 'Mensualidad Libre',
    price: '$20',
    period: 'al mes',
    summary: 'Acceso total a máquinas y pesas clásicas con el Entrenador Carlos incluido.',
    bullets: [
      'Entrenador Carlos incluido en sala',
      'Regla del club: máximo 1h30 por sesión',
    ],
  },
  {
    id: 'tabata',
    name: 'Plus Tabata 6:00 PM',
    price: '+$5',
    period: '$25/mes en total',
    summary: 'Clase diaria de alta intensidad sobre el césped del Área de Actividades.',
    bullets: [
      'Todos los días · 6:00 PM en punto',
      'Para fisicoculturistas y atletas de cualquier disciplina',
    ],
  },
];

export const WHATSAPP_DEFAULT_MESSAGE = {
  mensualidad:
    'Hola Gimnasio Orinoco, quiero inscribirme en la mensualidad de $20 con el Entrenador Carlos.',
  tabata:
    'Hola Gimnasio Orinoco, me interesa la mensualidad de $20 + $5 de Tabata 6:00 PM ($25 total).',
  visita:
    'Hola Gimnasio Orinoco, quiero conocer el gimnasio y consultar horarios.',
};
