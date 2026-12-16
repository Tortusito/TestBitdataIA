import { z } from 'zod';

export const UnitMetaSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
});

export const QuestionSchema = z
  .object({
    id: z.string().min(1),
    unit: z.string().min(1),
    topic: z.string().optional().default(''),
    ra: z.string().optional().default(''),
    q: z.string().min(1),
    options: z.array(z.string().min(1)).min(2),
    answer: z.number().int().min(0),
    explanation: z.string().default(''),
  })
  .refine((item) => item.answer < item.options.length, {
    message: 'El índice answer debe ser menor que options.length',
  });

export const FlashcardSchema = z.object({
  id: z.string().min(1),
  unit: z.string().min(1),
  topic: z.string().optional().default(''),
  ra: z.string().optional().default(''),
  q: z.string().min(1),
  a: z.string().min(1),
});

export const TrimesterBankSchema = z.object({
  trimesterId: z.string().min(1),
  trimesterLabel: z.string().min(1),
  units: z.array(UnitMetaSchema),
  questions: z.array(QuestionSchema),
  flashcards: z.array(FlashcardSchema),
});

export type UnitMeta = z.infer<typeof UnitMetaSchema>;
export type Question = z.infer<typeof QuestionSchema>;
export type Flashcard = z.infer<typeof FlashcardSchema>;
export type TrimesterBank = z.infer<typeof TrimesterBankSchema>;

export interface SubjectDefinition {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  description: string;
  accentHex: string;
  icon: 'cpu' | 'brain' | 'sparkles' | 'database' | 'server';
  trimesters: TrimesterBank[];
}
