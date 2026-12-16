#!/usr/bin/env node
/**
 * import-html.mjs
 * Extrae preguntas Tipo Test o Flashcards desde un HTML exportado (const BANK/ALL = [...])
 * o un JSON y lo fusiona/actualiza dentro de src/data/banks/<subject>/<trimester>.json
 *
 * Uso:
 *   node web/scripts/import-html.mjs --file ruta.html --subject pia --trimester t2 --label "2.º Trimestre" --kind test
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const key = argv[i];
    if (key.startsWith('--')) {
      const k = key.slice(2);
      const val = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : 'true';
      args[k] = val;
    }
  }
  return args;
}

function normalizeUnit(raw) {
  const s = String(raw ?? 'UD1').trim();
  if (/^\d+$/.test(s)) return `UD${s}`;
  return s.toUpperCase();
}

function extractArray(rawText) {
  const trimmed = rawText.trim();
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    const parsed = JSON.parse(trimmed);
    return Array.isArray(parsed) ? parsed : parsed.questions || parsed.flashcards || [];
  }
  const match = rawText.match(/const\s+(?:BANK|ALL|QUESTIONS|CARDS|DATA)\s*=\s*(\[[\s\S]*?\])(?:\s*\.map|\s*;)/);
  if (!match) {
    throw new Error('No se encontró array JSON (const BANK/ALL/DATA = [...]) en el HTML.');
  }
  return JSON.parse(match[1]);
}

function normalizeQuestion(raw, subject, trimester, idx) {
  const unit = normalizeUnit(raw.unit ?? raw.t ?? 'UD1');
  const options = raw.options ?? raw.opts ?? raw.o ?? [];
  const answer = Number(raw.answer ?? raw.ans ?? raw.a ?? 0);
  const explanation = String(raw.explanation ?? raw.exp ?? raw.e ?? '').trim();
  const topic = String(raw.topic ?? raw.unitTitle ?? raw.subtopic ?? '').trim();
  const ra = String(raw.ra ?? '').trim();
  const id = `${subject}-${trimester}-q-${raw.id ?? idx + 1}`.toLowerCase().replace(/[^a-z0-9-_]/g, '-');

  if (!raw.q || !Array.isArray(options) || options.length < 2) {
    throw new Error(`Pregunta inválida en índice ${idx}`);
  }
  if (Number.isNaN(answer) || answer < 0 || answer >= options.length) {
    throw new Error(`Índice de respuesta inválido en pregunta ${id}`);
  }

  return {
    id,
    unit,
    topic,
    ra,
    q: String(raw.q).trim(),
    options: options.map((o) => String(o).trim()),
    answer,
    explanation,
  };
}

function normalizeFlashcard(raw, subject, trimester, idx) {
  if (Array.isArray(raw)) {
    const [rawUnit, rawRa, rawQ, rawA] = raw;
    const unit = normalizeUnit(rawUnit ?? 'UD1');
    const ra = String(rawRa ?? '').trim();
    const id = `${subject}-${trimester}-fc-${idx + 1}`.toLowerCase();
    if (!rawQ || !rawA) throw new Error(`Flashcard array inválida en índice ${idx}`);
    return {
      id,
      unit,
      topic: '',
      ra,
      q: String(rawQ).trim(),
      a: String(rawA).trim(),
    };
  }
  const unit = normalizeUnit(raw.unit ?? raw.t ?? 'UD1');
  const topic = String(raw.topic ?? raw.unitTitle ?? '').trim();
  const ra = String(raw.ra ?? '').trim();
  const id = `${subject}-${trimester}-fc-${raw.id ?? raw.n ?? idx + 1}`.toLowerCase().replace(/[^a-z0-9-_]/g, '-');

  if (!raw.q || !raw.a) {
    throw new Error(`Flashcard inválida en índice ${idx}`);
  }

  return {
    id,
    unit,
    topic,
    ra,
    q: String(raw.q).trim(),
    a: String(raw.a).trim(),
  };
}

function main() {
  const args = parseArgs(process.argv);
  if (!args.file || !args.subject || !args.trimester || !args.kind) {
    console.error('Uso: node scripts/import-html.mjs --file <archivo.html|json> --subject <slug> --trimester <t1|t2|t3> --kind <test|flashcards> [--label "2.º Trimestre"]');
    process.exit(1);
  }

  const filePath = path.resolve(args.file);
  const rawContent = fs.readFileSync(filePath, 'utf-8');
  const rawArr = extractArray(rawContent);

  const bankDir = path.join(ROOT, 'src', 'data', 'banks', args.subject);
  fs.mkdirSync(bankDir, { recursive: true });
  const outPath = path.join(bankDir, `${args.trimester}.json`);

  let existing = {
    trimesterId: args.trimester,
    trimesterLabel: args.label || args.trimester.toUpperCase(),
    units: [],
    questions: [],
    flashcards: [],
  };

  if (fs.existsSync(outPath)) {
    existing = JSON.parse(fs.readFileSync(outPath, 'utf-8'));
    if (args.label) existing.trimesterLabel = args.label;
  }

  const seenIds = new Set();
  const dedupeId = (item) => {
    let candidate = item.id;
    let n = 2;
    while (seenIds.has(candidate)) {
      candidate = `${item.id}-${n++}`;
    }
    seenIds.add(candidate);
    return { ...item, id: candidate };
  };

  if (args.kind === 'test') {
    existing.questions = rawArr.map((r, i) => dedupeId(normalizeQuestion(r, args.subject, args.trimester, i)));
  } else if (args.kind === 'flashcards') {
    existing.flashcards = rawArr.map((r, i) => dedupeId(normalizeFlashcard(r, args.subject, args.trimester, i)));
  } else {
    throw new Error('--kind debe ser "test" o "flashcards"');
  }

  // Reconstruir units detectadas si aún no existen
  const unitMap = new Map((existing.units || []).map((u) => [u.id, u.title]));
  for (const item of [...existing.questions, ...existing.flashcards]) {
    if (!unitMap.has(item.unit)) {
      unitMap.set(item.unit, item.topic || item.unit);
    }
  }
  existing.units = Array.from(unitMap.entries())
    .sort(([a], [b]) => a.localeCompare(b, 'es', { numeric: true }))
    .map(([id, title]) => ({ id, title }));

  fs.writeFileSync(outPath, JSON.stringify(existing, null, 2) + '\n', 'utf-8');
  console.log(`OK ${args.subject}/${args.trimester}.json (${args.kind}: ${rawArr.length} ítems)`);
}

main();
