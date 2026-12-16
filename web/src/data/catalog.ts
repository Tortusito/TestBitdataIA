import {
  TrimesterBankSchema,
  type SubjectDefinition,
  type TrimesterBank,
} from '@lib/schemas-data';

const bankModules = import.meta.glob<{ default: unknown }>('./banks/*/*.json', {
  eager: true,
});

interface SubjectMeta {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  description: string;
  accentHex: string;
  icon: SubjectDefinition['icon'];
}

const SUBJECT_METAS: SubjectMeta[] = [
  {
    slug: 'pia',
    code: 'PIA',
    name: 'Programación de Inteligencia Artificial',
    shortName: 'Programación de IA',
    description: 'Python aplicado a IA, formatos CSV/JSON/XML, NumPy, Pandas, FastAPI, Pydantic y despliegue.',
    accentHex: '#2CBCE9',
    icon: 'cpu',
  },
  {
    slug: 'saa',
    code: 'SAA',
    name: 'Sistemas de Aprendizaje Automático',
    shortName: 'Aprendizaje Automático',
    description: 'Mapa del Machine Learning, pipelines, validación cruzada, métricas, k-NN, Random Forest y desbalanceo.',
    accentHex: '#36AE6E',
    icon: 'brain',
  },
  {
    slug: 'mia',
    code: 'MIA',
    name: 'Modelos de Inteligencia Artificial',
    shortName: 'Modelos de IA',
    description: 'Fundamentos, agentes inteligentes, sistemas basados en reglas, lógica difusa y PLN/LLMs/RAG.',
    accentHex: '#E5A910',
    icon: 'sparkles',
  },
  {
    slug: 'big-data-aplicado',
    code: 'BDA',
    name: 'Big Data Aplicado',
    shortName: 'Big Data Aplicado',
    description: 'Del dato al Data Lake, ecosistema Hadoop, HDFS, MapReduce, YARN, Hive y automatización.',
    accentHex: '#0284C7',
    icon: 'database',
  },
  {
    slug: 'sistemas-big-data',
    code: 'SBD',
    name: 'Sistemas de Big Data',
    shortName: 'Sistemas de Big Data',
    description: 'Arquitecturas distribuidas, ingestión de datos, almacenamiento NoSQL, streaming y gestión de clústeres.',
    accentHex: '#16A34A',
    icon: 'server',
  },
];

function loadTrimesters(slug: string): TrimesterBank[] {
  const entries: TrimesterBank[] = [];
  const prefix = `./banks/${slug}/`;

  for (const [modPath, mod] of Object.entries(bankModules)) {
    if (!modPath.startsWith(prefix)) continue;
    const raw = (mod && typeof mod === 'object' && 'default' in mod ? mod.default : mod) as unknown;
    entries.push(TrimesterBankSchema.parse(raw));
  }

  return entries.sort((a, b) =>
    a.trimesterId.localeCompare(b.trimesterId, 'es', { numeric: true })
  );
}

export const SUBJECTS: SubjectDefinition[] = SUBJECT_METAS.map((meta) => ({
  ...meta,
  trimesters: loadTrimesters(meta.slug),
}));

export function getSubjectBySlug(slug: string): SubjectDefinition | undefined {
  return SUBJECTS.find((s) => s.slug === slug);
}

export function getCourseTotals() {
  let questions = 0;
  let flashcards = 0;
  let units = 0;
  for (const s of SUBJECTS) {
    for (const t of s.trimesters) {
      questions += t.questions.length;
      flashcards += t.flashcards.length;
      units += t.units.length;
    }
  }
  return {
    subjects: SUBJECTS.length,
    questions,
    flashcards,
    units,
    totalItems: questions + flashcards,
  };
}
