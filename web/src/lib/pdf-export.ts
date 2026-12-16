import { jsPDF } from 'jspdf';

export interface PdfQuestionItem {
  id: string;
  unit: string;
  topic?: string;
  ra?: string;
  q: string;
  options: string[];
  answer: number;
  explanation?: string;
}

export interface PdfFlashcardItem {
  id: string;
  unit: string;
  ra?: string;
  q: string;
  a: string;
}

/** Normaliza símbolos Unicode fuera de WinAnsi para que Helvetica estándar no genere glifos rotos. */
function cleanText(input: unknown): string {
  return String(input ?? '')
    .replace(/\u2192/g, '->')
    .replace(/\u2190/g, '<-')
    .replace(/\u2264/g, '<=')
    .replace(/\u2265/g, '>=')
    .replace(/\u2212/g, '-')
    .replace(/[\u201C\u201D\u00AB\u00BB]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\u2026/g, '...')
    .replace(/\u2713/g, '[OK]')
    .replace(/\u2715|\u2717/g, '[X]')
    .replace(/[^\x09\x0A\x0D\x20-\xFF]/g, '');
}

function createDocument(headerTitle: string, headerSub: string) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const maxWidth = pageWidth - margin * 2;

  // Cabecera Victoria FP
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 26, 'F');
  doc.setFillColor(44, 188, 233);
  doc.rect(0, 26, pageWidth, 1.5, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(cleanText(headerTitle), margin, 11.5);

  doc.setTextColor(186, 230, 253);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(cleanText(headerSub), margin, 19);

  let y = 35;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 16) {
      doc.addPage();
      y = 16;
    }
  };

  const writeWrapped = (
    text: string,
    x: number,
    width: number,
    fontSize: number,
    style: 'normal' | 'bold' = 'normal',
    rgb: [number, number, number] = [15, 23, 42],
    lineStep = 4.6
  ) => {
    doc.setFont('helvetica', style);
    doc.setFontSize(fontSize);
    doc.setTextColor(rgb[0], rgb[1], rgb[2]);
    const lines = doc.splitTextToSize(cleanText(text), width) as string[];
    ensureSpace(lines.length * lineStep + 1);
    doc.text(lines, x, y);
    y += lines.length * lineStep;
  };

  const finalize = (filename: string, watermark: string) => {
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setDrawColor(217, 228, 238);
      doc.line(margin, pageHeight - 11, pageWidth - margin, pageHeight - 11);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(cleanText(`Victoria FP · IA & Big Data   |   ${watermark}`), margin, pageHeight - 6.5);
      doc.text(`Pag. ${i} / ${totalPages}`, pageWidth - margin, pageHeight - 6.5, { align: 'right' });
    }
    doc.save(filename);
  };

  return {
    doc,
    margin,
    maxWidth,
    getY: () => y,
    setY: (val: number) => { y = val; },
    addGap: (mm: number) => { y += mm; },
    ensureSpace,
    writeWrapped,
    finalize,
  };
}

export function downloadTestBankPdf(opts: {
  subjectName: string;
  subjectCode: string;
  slug: string;
  watermark: string;
  questions: PdfQuestionItem[];
  showSolutions: boolean;
}) {
  const modeLabel = opts.showSolutions ? 'Banco completo con soluciones' : 'Examen imprimible (sin soluciones)';
  const ctx = createDocument(
    `${opts.subjectCode} · ${opts.subjectName}`,
    `${modeLabel} · ${opts.questions.length} preguntas · ${new Date().toLocaleDateString('es-ES')}`
  );

  opts.questions.forEach((q, idx) => {
    ctx.ensureSpace(24);
    const meta = `[${q.unit}${q.ra ? ` · ${q.ra}` : ''}]`;
    ctx.writeWrapped(`${idx + 1}. ${meta} ${q.q}`, ctx.margin, ctx.maxWidth, 10, 'bold', [15, 23, 42], 4.8);
    ctx.addGap(1);

    q.options.forEach((opt, oIdx) => {
      const isRight = opts.showSolutions && oIdx === q.answer;
      const letter = String.fromCharCode(65 + oIdx);
      const prefix = isRight ? `${letter}) [CORRECTA] ` : `${letter}) `;
      const color: [number, number, number] = isRight ? [21, 128, 61] : [51, 65, 85];
      ctx.writeWrapped(`${prefix}${opt}`, ctx.margin + 4, ctx.maxWidth - 4, 9.2, isRight ? 'bold' : 'normal', color, 4.3);
    });

    if (opts.showSolutions && q.explanation) {
      ctx.addGap(0.8);
      ctx.writeWrapped(`Explicacion: ${q.explanation}`, ctx.margin + 4, ctx.maxWidth - 4, 8.6, 'normal', [2, 132, 199], 4.1);
    }

    ctx.addGap(3.5);
    ctx.doc.setDrawColor(232, 238, 245);
    ctx.doc.line(ctx.margin, ctx.getY() - 1.5, ctx.margin + ctx.maxWidth, ctx.getY() - 1.5);
  });

  const date = new Date().toISOString().slice(0, 10);
  const suffix = opts.showSolutions ? 'Soluciones' : 'Examen';
  ctx.finalize(`TipoTest_${opts.slug}_${suffix}_${date}.pdf`, opts.watermark);
}

export function downloadTestResultsPdf(opts: {
  subjectName: string;
  subjectCode: string;
  slug: string;
  watermark: string;
  studentName: string;
  studentGroup: string;
  score: number;
  correct: number;
  wrong: number;
  blank: number;
  net: number;
  elapsed: string;
  byUnit: Array<{ unitId: string; title: string; ok: number; total: number }>;
  questions: PdfQuestionItem[];
  answers: Record<string, number>;
}) {
  const who = opts.studentName
    ? `${opts.studentName}${opts.studentGroup ? ` (${opts.studentGroup})` : ''}`
    : 'Alumnado Victoria FP';
  const ctx = createDocument(
    `Informe de Resultados · ${opts.subjectCode}`,
    `${opts.subjectName} · ${who} · ${new Date().toLocaleString('es-ES')}`
  );

  // Resumen caja
  ctx.doc.setFillColor(241, 245, 249);
  ctx.doc.roundedRect(ctx.margin, ctx.getY(), ctx.maxWidth, 18, 2, 2, 'F');
  ctx.doc.setFont('helvetica', 'bold');
  ctx.doc.setFontSize(13);
  ctx.doc.setTextColor(2, 132, 199);
  ctx.doc.text(`Nota: ${opts.score.toFixed(2)} / 10`, ctx.margin + 4, ctx.getY() + 7.5);
  ctx.doc.setFont('helvetica', 'normal');
  ctx.doc.setFontSize(9.5);
  ctx.doc.setTextColor(51, 65, 85);
  ctx.doc.text(
    cleanText(`Aciertos: ${opts.correct}  |  Fallos: ${opts.wrong}  |  En blanco: ${opts.blank}  |  Neta: ${opts.net.toFixed(2)}  |  Tiempo: ${opts.elapsed}`),
    ctx.margin + 4,
    ctx.getY() + 14
  );
  ctx.setY(ctx.getY() + 23);

  if (opts.byUnit.length) {
    ctx.writeWrapped('Desglose por unidad:', ctx.margin, ctx.maxWidth, 10, 'bold', [15, 23, 42], 5);
    for (const u of opts.byUnit) {
      const pct = u.total ? Math.round((u.ok / u.total) * 100) : 0;
      ctx.writeWrapped(`- ${u.unitId} (${u.title}): ${u.ok}/${u.total} (${pct}%)`, ctx.margin + 3, ctx.maxWidth - 3, 9, 'normal', [51, 65, 85], 4.4);
    }
    ctx.addGap(4);
  }

  ctx.writeWrapped('Revision detallada:', ctx.margin, ctx.maxWidth, 10.5, 'bold', [15, 23, 42], 5.5);

  opts.questions.forEach((q, idx) => {
    ctx.ensureSpace(22);
    const ans = opts.answers[q.id];
    const isOk = ans === q.answer;
    const isBlank = ans === undefined;
    const status = isBlank ? '[BLANCO]' : isOk ? '[ACIERTO]' : '[FALLO]';
    const statusColor: [number, number, number] = isBlank ? [180, 83, 9] : isOk ? [21, 128, 61] : [185, 28, 28];

    ctx.writeWrapped(`${idx + 1}. ${status} [${q.unit}] ${q.q}`, ctx.margin, ctx.maxWidth, 9.6, 'bold', statusColor, 4.6);
    ctx.writeWrapped(
      `Tu respuesta: ${isBlank ? 'Sin responder' : q.options[ans]}`,
      ctx.margin + 4,
      ctx.maxWidth - 4,
      8.8,
      'normal',
      [51, 65, 85],
      4.2
    );
    ctx.writeWrapped(
      `Correcta: ${q.options[q.answer]}`,
      ctx.margin + 4,
      ctx.maxWidth - 4,
      8.8,
      'bold',
      [21, 128, 61],
      4.2
    );
    if (q.explanation) {
      ctx.writeWrapped(`Explicacion: ${q.explanation}`, ctx.margin + 4, ctx.maxWidth - 4, 8.5, 'normal', [71, 85, 105], 4.0);
    }
    ctx.addGap(3);
  });

  const date = new Date().toISOString().slice(0, 10);
  ctx.finalize(`Resultados_${opts.slug}_${date}.pdf`, opts.watermark);
}

export function downloadFlashcardsPdf(opts: {
  subjectName: string;
  subjectCode: string;
  slug: string;
  watermark: string;
  cards: PdfFlashcardItem[];
}) {
  const ctx = createDocument(
    `Preguntas Cortas / Flashcards · ${opts.subjectCode}`,
    `${opts.subjectName} · ${opts.cards.length} tarjetas · ${new Date().toLocaleDateString('es-ES')}`
  );

  opts.cards.forEach((c, idx) => {
    ctx.ensureSpace(20);
    const tag = `[${c.unit}${c.ra ? ` · ${c.ra}` : ''}]`;
    ctx.writeWrapped(`${idx + 1}. ${tag} ${c.q}`, ctx.margin, ctx.maxWidth, 10, 'bold', [15, 23, 42], 4.8);
    ctx.addGap(0.8);
    ctx.writeWrapped(`Respuesta: ${c.a}`, ctx.margin + 4, ctx.maxWidth - 4, 9.2, 'normal', [21, 128, 61], 4.5);
    ctx.addGap(3.5);
    ctx.doc.setDrawColor(232, 238, 245);
    ctx.doc.line(ctx.margin, ctx.getY() - 1.5, ctx.margin + ctx.maxWidth, ctx.getY() - 1.5);
  });

  const date = new Date().toISOString().slice(0, 10);
  ctx.finalize(`Flashcards_${opts.slug}_${date}.pdf`, opts.watermark);
}
