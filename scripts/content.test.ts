import assert from 'node:assert/strict';
import { test } from 'node:test';
import katex from 'katex';
import { FORMULAE } from '../src/data/formulae.ts';
import { INTEGRALS } from '../src/data/integrals.ts';
import { MISTAKES } from '../src/data/mistakes.ts';
import { QUESTIONS } from '../src/data/questions.ts';
import { RESULTS } from '../src/data/results.ts';
import { TESTS } from '../src/data/tests.ts';
import { type AnswerField, checkAnswer } from '../src/utils/marking.ts';

const CONTENT = { QUESTIONS, RESULTS, INTEGRALS, TESTS, MISTAKES, FORMULAE };

const strings = (value: unknown): string[] =>
  typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : [];

test('all maths in the content renders', () => {
  const render = (tex: string) => katex.renderToString(tex, { throwOnError: true, strict: false });
  for (const text of strings(CONTENT)) {
    const pieces = text.split('$');
    assert.equal(pieces.length % 2, 1, `unbalanced $ in: ${text}`);
    pieces.forEach((piece, i) => i % 2 && render(piece));
    if (pieces.length === 1) assert.ok(!/\\[a-z]/i.test(text) || !/[.?] /.test(text), `maths outside $: ${text}`);
  }
  for (const formula of FORMULAE) formula.equations.forEach(render);
  for (const item of INTEGRALS) [item.integral, item.answerTex].forEach(render);
});

test('ids are unique', () => {
  for (const [name, items] of Object.entries(CONTENT)) {
    const ids = items.map((item) => item.id);
    assert.equal(new Set(ids).size, ids.length, name);
  }
});

test('every stored answer is accepted by the marker', () => {
  const fields: [string, AnswerField][] = [
    ...QUESTIONS.flatMap((q) => q.parts.flatMap((p) => (p.fields ?? []).map((f): [string, AnswerField] => [q.id + p.id, f]))),
    ...RESULTS.map((item): [string, AnswerField] => [item.id, item.field]),
    ...TESTS.flatMap((t) => t.steps.flatMap((s) => (s.kind === 'type' ? [[t.id, s.field] as [string, AnswerField]] : []))),
  ];
  for (const [id, field] of fields) {
    const typed = [field.answer].flat().join(', ') + (field.kind === 'integral' ? '+c' : '');
    assert.equal(checkAnswer(typed, field).status, 'right', `${id}: ${typed}`);
  }
  for (const item of INTEGRALS) {
    assert.equal(checkAnswer(`${item.answer}+c`, { label: '', answer: item.answer, kind: 'integral' }).status, 'right', item.id);
  }
});

test('each test step has exactly one right option', () => {
  for (const t of TESTS)
    for (const s of t.steps)
      if (s.kind === 'choose') assert.equal(s.options.filter((o) => !o.wrong).length, 1, `${t.id}: ${s.title}`);
});
