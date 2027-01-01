/** Marks a typed answer by what it means, not how it looks: ln 9 and 2 ln 3 are the same answer. */
import { abs, type Complex, evaluate, type Node, parse, plain, ReadError, toTex, variables, type Values } from './expression.ts';

export interface AnswerField {
  /** Goes before the box. Maths between dollar signs. */
  label: string;
  /**
   * The answer, as a student would type it.
   * One string: a number or an expression. An array: every value is needed, in any order.
   */
  answer: string | string[];
  /**
   * range: an inequality in one variable, such as "x<-2 or x>4".
   * vector: three components in order.
   * integral: an indefinite integral, so any constant is accepted but one is needed.
   */
  kind?: 'range' | 'vector' | 'integral';
  /** The question asks for an exact answer, so a rounded decimal is not enough. */
  exact?: boolean;
  /** Angles in degrees are given to 1 decimal place. Everything else not exact is given to 3 significant figures. */
  dp?: number;
}

export interface FieldResult {
  status: 'right' | 'inexact' | 'close' | 'wrong' | 'unreadable';
  note: string;
  /** How the answer was read, as LaTeX. */
  tex?: string;
}

const RIGHT: FieldResult = { status: 'right', note: 'Correct.' };
const WRONG: FieldResult = { status: 'wrong', note: 'Not the expected answer.' };

type Accuracy = Pick<AnswerField, 'exact' | 'dp'>;

/** Short decimals and whole numbers must be hit exactly. Anything longer may be rounded as the paper allows. */
function compare(given: Complex, expected: Complex, { exact, dp }: Accuracy): FieldResult {
  const error = Math.max(Math.abs(given.re - expected.re), Math.abs(given.im - expected.im));
  const size = abs(expected);
  if (Number.isNaN(error)) return WRONG;
  if (error <= 1e-9 * Math.max(1, size)) return RIGHT;
  const isShort = (x: number) => Math.abs(x * 1000 - Math.round(x * 1000)) < 1e-7;
  const terminates = isShort(expected.re) && isShort(expected.im);
  const step = (x: number) =>
    dp !== undefined ? 10 ** -dp : x === 0 ? 0 : 10 ** (Math.floor(Math.log10(Math.abs(x))) - 2);
  const near = (g: number, e: number) => Math.abs(g - e) <= 0.5 * step(e) * 1.0001 + 1e-12;
  if (!terminates && near(given.re, expected.re) && near(given.im, expected.im)) {
    return exact
      ? { status: 'inexact', note: 'The value is right, but the question asks for an exact answer.' }
      : RIGHT;
  }
  if (size > 0 && error <= 0.01 * size) {
    return {
      status: 'close',
      note:
        exact || terminates
          ? 'Very close, but not exact. Check for rounding in your working.'
          : `Close, but not correct to ${dp !== undefined ? `${dp} decimal place` : '3 significant figures'}. Keep more figures in your working.`,
    };
  }
  return WRONG;
}

const SAMPLES = [0.37, 0.62, 0.81, 0.23, 0.54];
const sampleAt = (names: string[], k: number): Values =>
  Object.fromEntries(names.map((name, i) => [name, SAMPLES[(k + i * 2) % 5] + 0.013 * i]));

/** "y = 2x" and "x = 3" are answers too: keep what follows the last equals sign. */
const rightSide = (text: string) => text.slice(Math.max(text.lastIndexOf('='), text.lastIndexOf('≈')) + 1);

/** Accepts n for N when only N is in use. Any other unknown letter is reported. */
function matchLetters(node: Node, allowed: string[]): Node {
  if (node.type === 'name') {
    if (['pi', 'e', 'i'].includes(node.name) || allowed.includes(node.name)) return node;
    const other = allowed.find((name) => name.toLowerCase() === node.name.toLowerCase());
    if (other) return { type: 'name', name: other };
    throw new ReadError(
      allowed.length > 0
        ? `The letter ${node.name} is not expected here. Give your answer in terms of ${allowed.join(', ')}.`
        : `The letter ${node.name} is not expected here. The answer is a number.`
    );
  }
  if (node.type === 'binary')
    return { ...node, left: matchLetters(node.left, allowed), right: matchLetters(node.right, allowed) };
  return node.type === 'num' ? node : { ...node, arg: matchLetters(node.arg, allowed) };
}

function checkExpression(typed: string, answer: string, accuracy: Accuracy): FieldResult {
  const expected = parse(answer);
  const names = [...variables(expected)];
  const given = matchLetters(parse(rightSide(typed).replace(/(\d),(?=\d{3}(?!\d))/g, '$1')), names);
  const tex = toTex(given);
  if (names.length === 0) return { ...compare(evaluate(given), evaluate(expected), accuracy), tex };
  const same = SAMPLES.every((_, k) => {
    const values = sampleAt(names, k);
    const e = evaluate(expected, values);
    const g = evaluate(given, values);
    return Math.hypot(g.re - e.re, g.im - e.im) <= 1e-8 * Math.max(1, abs(e));
  });
  if (same) return { ...RIGHT, tex };
  const roughly = SAMPLES.every((_, k) => {
    const values = sampleAt(names, k);
    const e = evaluate(expected, values);
    const g = evaluate(given, values);
    return Math.hypot(g.re - e.re, g.im - e.im) <= 0.005 * Math.max(0.01, abs(e));
  });
  if (!roughly) return { ...WRONG, tex };
  return accuracy.exact
    ? { status: 'inexact', note: 'This is right to a few figures, but the question asks for exact values.', tex }
    : { ...RIGHT, tex };
}

function checkIntegral(typed: string, answer: string): FieldResult {
  const expected = parse(answer);
  const names = [...variables(expected)];
  // Any spare letter is the constant of integration
  const read = parse(rightSide(typed));
  const constants = [...variables(read)].filter((name) => /^[ck]$/i.test(name) && !names.includes(name));
  const given = matchLetters(read, [...names, ...constants]);
  const tex = toTex(given);
  const differences = SAMPLES.map((_, k) => {
    const values = { ...sampleAt(names, k), ...Object.fromEntries(constants.map((name) => [name, 1.7])) };
    return evaluate(given, values).re - evaluate(expected, values).re;
  });
  if (!differences.every((d) => Math.abs(d - differences[0]) < 1e-8)) return { ...WRONG, tex };
  if (constants.length === 0) return { status: 'inexact', note: 'Right, but the constant of integration is missing. Add + c.', tex };
  return { ...RIGHT, tex };
}

const splitList = (text: string) =>
  text
    .replace(/([^,;]*)±\s*([^,;]+)/g, '$1+$2, $1-($2)')
    .split(/,|;|\band\b|\bor\b/i)
    .map(rightSide)
    .filter((piece) => piece.trim());

function checkSet(typed: string, answers: string[], accuracy: Accuracy): FieldResult {
  const given = splitList(typed).map((piece) => matchLetters(parse(piece), []));
  if (given.length === 0) throw new ReadError('There is no answer to check yet.');
  const tex = given.map(toTex).join(',\\; ');
  const left = [...answers];
  let extras = 0;
  let weakest: FieldResult = RIGHT;
  for (const value of given) {
    const results = left.map((answer) => compare(evaluate(value), evaluate(parse(answer)), accuracy));
    let index = results.findIndex((result) => result.status === 'right');
    if (index < 0) index = results.findIndex((result) => result.status !== 'wrong');
    if (index < 0) extras++;
    else {
      if (results[index].status !== 'right') weakest = results[index];
      left.splice(index, 1);
    }
  }
  if (extras === given.length) return { ...WRONG, tex };
  if (extras > 0) return { status: 'wrong', note: `${extras === 1 ? 'One value' : `${extras} values`} should not be there.`, tex };
  if (left.length > 0)
    return { status: 'wrong', note: `Right so far, but ${left.length === 1 ? 'one value is' : `${left.length} values are`} missing.`, tex };
  return { ...weakest, tex };
}

function checkVector(typed: string, answer: string, accuracy: Accuracy): FieldResult {
  const read = (text: string): { values: Complex[]; tex: string } => {
    const body = rightSide(text).trim();
    if (body.includes(',')) {
      const parts = body.replace(/^[([<]|[)\]>]$/g, '').split(',').map((piece) => matchLetters(parse(piece), []));
      if (parts.length !== 3) throw new ReadError('A vector needs three components.');
      return { values: parts.map((part) => evaluate(part)), tex: `\\begin{pmatrix}${parts.map(toTex).join('\\\\')}\\end{pmatrix}` };
    }
    const node = matchLetters(parse(body), ['i', 'j', 'k']);
    const at = (i: number, j: number, k: number) => evaluate(node, { i, j, k });
    if (abs(at(0, 0, 0)) > 1e-9) throw new ReadError('Write the vector as (1, 2, 3) or i + 2j + 3k.');
    return { values: [at(1, 0, 0), at(0, 1, 0), at(0, 0, 1)], tex: toTex(node) };
  };
  const given = read(typed);
  const results = read(answer).values.map((value, i) => compare(given.values[i], value, accuracy));
  const bad = results.filter((result) => result.status !== 'right');
  if (bad.length === 0) return { ...RIGHT, tex: given.tex };
  return {
    status: 'wrong',
    note: bad.length === 3 ? WRONG.note : `${3 - bad.length} of the 3 components ${bad.length === 2 ? 'is' : 'are'} right.`,
    tex: given.tex,
  };
}

interface Interval {
  low?: { at: Complex; closed: boolean };
  high?: { at: Complex; closed: boolean };
}

/** Reads "x < -2 or x > 4" as intervals. Conditions joined by "and" describe one interval. */
function readRange(text: string): { intervals: Interval[]; tex: string } {
  const tex: string[] = [];
  const pieces = plain(text.replace(/≤|=</g, '<=').replace(/≥/g, '>=')).split(/,|;|\bor\b|∪/i).filter((p) => p.trim());
  const intervals = pieces.map((piece) => {
    const interval: Interval = {};
    tex.push(
      piece
        .split(/\band\b/i)
        .map((condition) => {
          const parts = condition.split(/(<=|>=|<|>)/);
          if (parts.length !== 3 && parts.length !== 5)
            throw new ReadError('Write an inequality, such as 1 < x < 4, or x < 1 or x > 4.');
          const nodes = parts.filter((_, i) => i % 2 === 0).map(parse);
          for (let i = 0; i + 1 < nodes.length; i++) {
            const op = parts[2 * i + 1];
            const [a, b] = op[0] === '<' ? [nodes[i], nodes[i + 1]] : [nodes[i + 1], nodes[i]];
            const closed = op.includes('=');
            if (variables(a).size > 0 && variables(b).size === 0) interval.high = { at: evaluate(b), closed };
            else if (variables(b).size > 0 && variables(a).size === 0) interval.low = { at: evaluate(a), closed };
            else throw new ReadError('Put the letter on one side of each inequality and a number on the other.');
          }
          const ops = parts.filter((_, i) => i % 2 === 1).map((op) => op.replace('<=', '\\le ').replace('>=', '\\ge '));
          return nodes.map((node, i) => toTex(node) + (ops[i] ?? '')).join('');
        })
        .join('\\text{ and }')
    );
    return interval;
  });
  intervals.sort((a, b) => (a.low?.at.re ?? -Infinity) - (b.low?.at.re ?? -Infinity));
  return { intervals, tex: tex.join('\\text{ or }') };
}

function checkRange(typed: string, answer: string, accuracy: Accuracy): FieldResult {
  if (!typed.trim()) throw new ReadError('There is no answer to check yet.');
  const given = readRange(typed);
  const expected = readRange(answer);
  const tex = given.tex;
  let strict = true;
  const ends = (['low', 'high'] as const).flatMap((end) =>
    expected.intervals.map((want, i): FieldResult => {
      const got = given.intervals[i]?.[end];
      const need = want[end];
      if (!need && !got) return RIGHT;
      if (!need || !got) return WRONG;
      if (need.closed !== got.closed) strict = false;
      return compare(got.at, need.at, accuracy);
    })
  );
  const failed = ends.find((result) => result.status !== 'right');
  if (given.intervals.length !== expected.intervals.length) {
    const values = (r: typeof given) =>
      r.intervals.flatMap((i) => [i.low?.at.re, i.high?.at.re]).filter((v) => v !== undefined).sort((a, b) => a - b);
    const [a, b] = [values(given), values(expected)];
    const sameEnds = a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) < 0.005 * Math.max(1, Math.abs(b[i])));
    return sameEnds ? { status: 'wrong', note: 'The critical values are right, but you have the wrong region.', tex } : { ...WRONG, tex };
  }
  if (failed) return { ...failed, tex };
  if (!strict) return { status: 'wrong', note: 'The critical values are right. Check < against ≤.', tex };
  return { ...RIGHT, tex };
}

export function checkAnswer(typed: string, field: AnswerField): FieldResult {
  try {
    if (!typed.trim()) throw new ReadError('There is no answer to check yet.');
    if (Array.isArray(field.answer)) return checkSet(typed, field.answer, field);
    if (field.kind === 'range') return checkRange(typed, field.answer, field);
    if (field.kind === 'vector') return checkVector(typed, field.answer, field);
    if (field.kind === 'integral') return checkIntegral(typed, field.answer);
    return checkExpression(typed, field.answer, field);
  } catch (error) {
    if (error instanceof ReadError) return { status: 'unreadable', note: error.message };
    throw error;
  }
}
