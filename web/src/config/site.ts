/**
 * Configuración central del sitio — TestBitdataIA · Victoria FP
 */

export const SITE = {
  name: 'Victoria FP · IA & Big Data',
  shortName: 'Victoria FP Study',
  brandMark: 'Victoria Institute of Technology',
  watermark: 'Denada chicos · Power By Wyforce',
  tagline: 'Banco oficial de Tipo Test y Flashcards del Curso de Especialización en Inteligencia Artificial y Big Data.',
  description:
    'Plataforma de estudio para el alumnado de Victoria FP (Sanlúcar de Barrameda): exámenes tipo test y flashcards 3D de PIA, SAA, MIA y Big Data Aplicado.',
  url: 'https://testbitdataia.vercel.app',
  repoUrl: 'https://github.com/Tortusito/TestBitdataIA',
  moodleUrl: 'https://campus.heuristic-proskuriakova.84-246-212-63.plesk.page/my/',
  victoriaUrl: 'https://victoriafp.com/',
  logo: '/victoria-logo.svg',
  ogImage: '/icon-512.png',
  ogImageAlt: 'Victoria FP · Plataforma de Tipo Test y Flashcards IA & Big Data',
  locale: 'es_ES',
  inLanguage: 'es-ES',
  lang: 'es',
  themeColor: '#2CBCE9',
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Asignaturas' },
  { href: '/asignatura/pia/test/', label: 'PIA' },
  { href: '/asignatura/saa/test/', label: 'SAA' },
  { href: '/asignatura/mia/test/', label: 'MIA' },
  { href: '/asignatura/big-data-aplicado/test/', label: 'BDA' },
  { href: '/asignatura/sistemas-big-data/test/', label: 'SBD' },
] as const;

export const FOOTER_LINKS = [
  {
    heading: 'Asignaturas',
    links: [
      { href: '/asignatura/pia/', label: 'Programación de IA (PIA)' },
      { href: '/asignatura/saa/', label: 'Aprendizaje Automático (SAA)' },
      { href: '/asignatura/mia/', label: 'Modelos de IA (MIA)' },
      { href: '/asignatura/big-data-aplicado/', label: 'Big Data Aplicado (BDA)' },
      { href: '/asignatura/sistemas-big-data/', label: 'Sistemas de Big Data (SBD)' },
    ],
  },
  {
    heading: 'Estudio rápido',
    links: [
      { href: '/#progreso', label: 'Progreso guardado' },
      { href: '/asignatura/pia/flashcards/', label: 'Flashcards PIA' },
      { href: '/asignatura/big-data-aplicado/flashcards/', label: 'Flashcards Big Data' },
      { href: 'https://campus.heuristic-proskuriakova.84-246-212-63.plesk.page/my/', label: 'Campus Moodle', external: true },
    ],
  },
  {
    heading: 'Información',
    links: [
      { href: '/privacy/', label: 'Privacidad local' },
      { href: '/terms/', label: 'Uso académico' },
      { href: '/cookies/', label: 'Almacenamiento' },
    ],
  },
] as const;
