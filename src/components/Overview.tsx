import React from 'react';
import { INTEGRALS } from '../data/integrals';
import { QUESTIONS } from '../data/questions';
import { RESULTS } from '../data/results';
import { TESTS } from '../data/tests';
import { Paper, PAPERS } from '../data/types';
import { Rich } from './Rich';
import { Marks, Sheet } from './ui';

const opening = QUESTIONS.find((q) => q.id === 'parts-area')!;

/** Marks and time for each paper in the 9709 syllabus. */
const DETAILS: Record<Paper, string> = {
  1: '75 marks in 1 hour 50 minutes',
  2: '50 marks in 1 hour 15 minutes',
  3: '75 marks in 1 hour 50 minutes',
  4: '50 marks in 1 hour 15 minutes',
  5: '50 marks in 1 hour 15 minutes',
  6: '50 marks in 1 hour 15 minutes',
};
const PAPER_NUMBERS = Object.keys(PAPERS).map(Number) as Paper[];

const PRACTICE = [
  { href: '#/results', name: 'Results to know', about: `${RESULTS.length} results to write from memory, with the ones MF19 leaves out marked.` },
  { href: '#/integration', name: 'Integration methods', about: `${INTEGRALS.length} integrals. Choose the method first, then finish each one.` },
  { href: '#/tests', name: 'Hypothesis tests', about: `${TESTS.length} tests for Paper 6, one mark at a time.` },
  { href: '#/graphs', name: 'Graphs', about: 'Move the numbers and watch curves stretch, iterations converge and loci form.' },
];

const RULES = [
  {
    rule: 'Show the working',
    detail: 'The papers say that no marks are given for unsupported answers from a calculator. A right answer alone can earn nothing.',
  },
  {
    rule: 'Three figures, one for degrees',
    detail: 'Give non-exact answers to 3 significant figures and angles in degrees to 1 decimal place. Carry at least 4 figures in the working.',
  },
  {
    rule: 'Read the command word',
    detail: '“Exact” means no decimals. “Hence” means use the last part. “Show that” means the steps earn the marks, not the answer.',
  },
];

const linkStyle = 'text-lg font-medium text-pen underline decoration-1 underline-offset-4 hover:decoration-2';

export const Overview: React.FC = () => (
  <div className="space-y-12">
    <div>
      <h1 className="max-w-[24ch] text-[clamp(2rem,1.4rem+2.4vw,3rem)] leading-[1.08] font-semibold tracking-tight">
        Practise A Level Maths the way it is marked
      </h1>
      <p className="mt-3 max-w-[60ch] text-lg text-pencil">
        For Cambridge International A Level Mathematics (9709). Type your answer in any equivalent form, then see where
        each method and accuracy mark comes from.
      </p>
    </div>

    <Sheet as="article" className="font-serif text-lg">
      <div className="flex gap-4 sm:gap-6">
        <span className="font-semibold">{opening.number}</span>
        <div className="min-w-0 flex-1">
          <p>
            <Rich>{opening.context!}</Rich>
          </p>
          <ol className="mt-6 space-y-8">
            {opening.parts.map((part, i) => (
              <li key={part.id} className="flex gap-3 sm:gap-5">
                <span className="w-8 shrink-0">{part.id}</span>
                <div className="min-w-0 flex-1">
                  <p>
                    <Rich>{part.text}</Rich>
                  </p>
                  {i === 0 && (
                    <div aria-hidden="true" className="mt-9 space-y-9">
                      <div className="border-b border-dotted border-edge" />
                      <div className="border-b border-dotted border-edge" />
                    </div>
                  )}
                  <p className="mt-2 text-right">
                    <Marks n={part.scheme.length} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <a
            href={`#/questions/${opening.id}`}
            className="mt-6 inline-flex min-h-11 items-center rounded-md bg-pen px-5 font-sans text-base font-medium text-paper transition-colors hover:bg-pen-deep"
          >
            Answer this question
          </a>
        </div>
      </div>
    </Sheet>

    <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
      <section>
        <h2 className="border-b-2 border-ink pb-2 text-xl font-semibold tracking-tight">Exam questions by paper</h2>
        <ul className="divide-y divide-rule">
          {PAPER_NUMBERS.map((paper) => (
            <li key={paper} className="py-4">
              <a href={`#/questions/paper-${paper}`} className={linkStyle}>
                Paper {paper}: {PAPERS[paper]}
              </a>
              <p className="mt-1 text-pencil">
                {QUESTIONS.filter((q) => q.paper === paper).length} questions. The real paper is {DETAILS[paper]}.
              </p>
            </li>
          ))}
        </ul>
        <p className="border-t border-rule pt-4 text-pencil">
          For the full A Level you take Papers 1, 3 and 5, and either Paper 4 or Paper 6. Paper 2 is for AS Level only.
        </p>
      </section>
      <section>
        <h2 className="border-b-2 border-ink pb-2 text-xl font-semibold tracking-tight">Build the skills</h2>
        <ul className="divide-y divide-rule">
          {PRACTICE.map((link) => (
            <li key={link.href} className="py-4">
              <a href={link.href} className={linkStyle}>
                {link.name}
              </a>
              <p className="mt-1 max-w-[50ch] text-pencil">{link.about}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>

    <section>
      <h2 className="text-xl font-semibold tracking-tight">Three habits that protect easy marks</h2>
      <dl className="mt-4 grid gap-x-10 gap-y-6 md:grid-cols-3">
        {RULES.map((item) => (
          <div key={item.rule}>
            <dt className="font-semibold">{item.rule}</dt>
            <dd className="mt-1 text-pencil">{item.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  </div>
);
