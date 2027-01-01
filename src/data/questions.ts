import { APPLIED_QUESTIONS } from './questionsApplied.ts';
import { PURE_QUESTIONS } from './questionsPure.ts';

/** In paper order, so question numbers run through Papers 3, 4, 5 and 6. */
export const QUESTIONS = [...PURE_QUESTIONS, ...APPLIED_QUESTIONS].map((question, i) => ({
  ...question,
  number: i + 1,
  marks: question.parts.reduce((sum, part) => sum + part.scheme.length, 0),
}));

export type NumberedQuestion = (typeof QUESTIONS)[number];
