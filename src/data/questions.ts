import { APPLIED_QUESTIONS } from './questionsApplied.ts';
import { PAPER_1_QUESTIONS } from './questionsPaper1.ts';
import { PAPER_2_QUESTIONS } from './questionsPaper2.ts';
import { PURE_QUESTIONS } from './questionsPure.ts';

/** In paper order, so question numbers run through Papers 1 to 6. */
export const QUESTIONS = [...PAPER_1_QUESTIONS, ...PAPER_2_QUESTIONS, ...PURE_QUESTIONS, ...APPLIED_QUESTIONS].map((question, i) => ({
  ...question,
  number: i + 1,
  marks: question.parts.reduce((sum, part) => sum + part.scheme.length, 0),
}));

export type NumberedQuestion = (typeof QUESTIONS)[number];
