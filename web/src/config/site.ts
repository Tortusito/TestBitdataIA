/**
 * Configuración central del sitio — TestBitdataIA · WyForce Study
 */

export const SITE = {
  name: 'TestBitdataIA',
  shortName: 'TestBitdataIA',
  brandMark: 'WyForce',
  watermark: 'Denada chicos · Power By Wyforce',
  tagline: 'Banco unificado de Tipo Test y Flashcards del Curso de Especialización en IA y Big Data.',
  description:
    'Plataforma de estudio interactiva con todos los exámenes tipo test y flashcards por asignatura y trimestre del curso de Especialización en Inteligencia Artificial y Big Data.',
  url: 'https://testbitdataia.vercel.app',
  repoUrl: 'https://github.com/Tortusito/TestBitdataIA',
  logo: '/wf.png',
  ogImage: '/icon-512.png',
  ogImageAlt: 'TestBitdataIA — Plataforma de estudio Power By WyForce',
  locale: 'es_ES',
  inLanguage: 'es-ES',
  lang: 'es',
  themeColor: '#943ADE',
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Asignaturas' },
  { href: '/asignatura/pia/test/', label: 'PIA' },
  { href: '/asignatura/saa/test/', label: 'SAA' },
  { href: '/asignatura/mia/test/', label: 'MIA' },
  { href: '/asignatura/big-data-aplicado/test/', label: 'Big Data' },
] as const;

export const FOOTER_LINKS = [
  {
    heading: 'Asignaturas',
    links: [
      { href: '/asignatura/pia/', label: 'Programación de IA (PIA)' },
      { href: '/asignatura/saa/', label: 'Aprendizaje Automático (SAA)' },
      { href: '/asignatura/mia/', label: 'Modelos de IA (MIA)' },
      { href: '/asignatura/big-data-aplicado/', label: 'Big Data Aplicado' },
    ],
  },
  {
    heading: 'Herramientas',
    links: [
      { href: '/#progreso', label: 'Progreso local' },
      { href: '/asignatura/pia/flashcards/', label: 'Flashcards PIA' },
      { href: '/asignatura/big-data-aplicado/flashcards/', label: 'Flashcards Big Data' },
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
