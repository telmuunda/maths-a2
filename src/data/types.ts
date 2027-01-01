import type { AnswerField } from '../utils/marking.ts';

export type Paper = 1 | 2 | 3 | 4 | 5 | 6;

export const PAPERS: Record<Paper, string> = {
  1: 'Pure Mathematics 1',
  2: 'Pure Mathematics 2',
  3: 'Pure Mathematics 3',
  4: 'Mechanics',
  5: 'Probability & Statistics 1',
  6: 'Probability & Statistics 2',
};

/** One mark and what earns it. M for method, A for accuracy, B for a result that stands alone. */
export type SchemeLine = [mark: 'M1' | 'A1' | 'B1', earnedFor: string];

export interface QuestionPart {
  /** "(a)", or an empty string when the question has one part. */
  id: string;
  text: string;
  /** What can be typed and checked. Proofs and sketches have none. */
  fields?: AnswerField[];
  scheme: SchemeLine[];
  /** One step per line. In all text, maths goes between dollar signs. */
  solution: string[];
  pitfall: string;
}

export interface Question {
  id: string;
  paper: Paper;
  topic: string;
  title: string;
  context?: string;
  parts: QuestionPart[];
}
