/**
 * Reads maths the way students type it ("2ln3", "e^(-2x)", "tan^-1 x", "√3/2", "|x-1|"), evaluates it over the
 * complex numbers, and turns it back into LaTeX so people can see how their answer was read.
 */

export interface Complex {
  re: number;
  im: number;
}

export type Node =
  | { type: 'num'; text: string }
  | { type: 'name'; name: string }
  | { type: 'neg'; arg: Node }
  | { type: 'binary'; op: '+' | '-' | '*' | '/' | '^'; left: Node; right: Node }
  | { type: 'call'; fn: string; arg: Node };

/** The message is written for the student. */
export class ReadError extends Error {}

const c = (re: number, im = 0): Complex => ({ re, im });
const add = (a: Complex, b: Complex) => c(a.re + b.re, a.im + b.im);
const sub = (a: Complex, b: Complex) => c(a.re - b.re, a.im - b.im);
const mul = (a: Complex, b: Complex) => c(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const div = (a: Complex, b: Complex) => {
  const d = b.re * b.re + b.im * b.im;
  return c((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
};
export const abs = (a: Complex) => Math.hypot(a.re, a.im);
const exp = (a: Complex) => c(Math.exp(a.re) * Math.cos(a.im), Math.exp(a.re) * Math.sin(a.im));
const ln = (a: Complex) => c(Math.log(abs(a)), Math.atan2(a.im, a.re));
const I = c(0, 1);
const sin = (a: Complex) => c(Math.sin(a.re) * Math.cosh(a.im), Math.cos(a.re) * Math.sinh(a.im));
const cos = (a: Complex) => c(Math.cos(a.re) * Math.cosh(a.im), -Math.sin(a.re) * Math.sinh(a.im));
const pow = (a: Complex, b: Complex): Complex => {
  if (b.im === 0 && Number.isInteger(b.re) && Math.abs(b.re) <= 64) {
    let out = c(1);
    for (let n = 0; n < Math.abs(b.re); n++) out = mul(out, a);
    return b.re < 0 ? div(c(1), out) : out;
  }
  if (a.im === 0 && b.im === 0 && a.re >= 0) return c(a.re ** b.re);
  return exp(mul(b, ln(a)));
};
const sqrt = (a: Complex) => (a.im === 0 && a.re >= 0 ? c(Math.sqrt(a.re)) : exp(mul(c(0.5), ln(a))));

/** Inverse trigonometric functions are only needed for real numbers. */
const real = (f: (x: number) => number) => (a: Complex) => (Math.abs(a.im) < 1e-12 ? c(f(a.re)) : c(NaN));

const FUNCTIONS: Record<string, { run: (a: Complex) => Complex; tex: string }> = {
  sin: { run: sin, tex: '\\sin' },
  cos: { run: cos, tex: '\\cos' },
  tan: { run: (a) => div(sin(a), cos(a)), tex: '\\tan' },
  sec: { run: (a) => div(c(1), cos(a)), tex: '\\sec' },
  cosec: { run: (a) => div(c(1), sin(a)), tex: '\\operatorname{cosec}' },
  cot: { run: (a) => div(cos(a), sin(a)), tex: '\\cot' },
  arcsin: { run: real(Math.asin), tex: '\\sin^{-1}' },
  arccos: { run: real(Math.acos), tex: '\\cos^{-1}' },
  arctan: { run: real(Math.atan), tex: '\\tan^{-1}' },
  ln: { run: ln, tex: '\\ln' },
  log: { run: (a) => div(ln(a), c(Math.LN10)), tex: '\\log_{10}' },
  exp: { run: exp, tex: '\\exp' },
  sqrt: { run: sqrt, tex: '\\sqrt' },
  abs: { run: (a) => c(abs(a)), tex: '' },
};
const INVERSES: Record<string, string> = { sin: 'arcsin', cos: 'arccos', tan: 'arctan' };
const SAME: Record<string, string> = { csc: 'cosec', asin: 'arcsin', acos: 'arccos', atan: 'arctan', root: 'sqrt' };
const GREEK = ['theta', 'alpha', 'beta', 'lambda', 'sigma', 'mu', 'pi'];
const GREEK_LETTERS: Record<string, string> = {
  'θ': 'theta', 'α': 'alpha', 'β': 'beta', 'λ': 'lambda', 'σ': 'sigma', 'μ': 'mu', 'µ': 'mu', 'π': 'pi',
};
const WORDS = [...Object.keys(FUNCTIONS), ...Object.keys(SAME), ...GREEK].sort((a, b) => b.length - a.length);

interface Token {
  kind: 'num' | 'name' | 'fn' | 'op';
  text: string;
}

const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';

/** One way to write each symbol. */
export const plain = (text: string) =>
  text
    .replace(/[⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (run) =>
      `^(${[...run].map((ch) => (ch === '⁻' ? '-' : ch === '⁺' ? '' : SUPERSCRIPTS.indexOf(ch))).join('')})`
    )
    .replace(/½/g, '(1/2)')
    .replace(/[−–—]/g, '-')
    .replace(/[×·⋅]/g, '*')
    .replace(/÷/g, '/')
    .replace(/\*\*/g, '^')
    .replace(/√/g, 'sqrt')
    .replace(/[[{]/g, '(')
    .replace(/[\]}]/g, ')')
    .replace(/°|\bdeg(rees?)?\b|\brad(ians?)?\b/gi, '')
    .replace(/[θαβλσμµπ]/g, (ch) => ` ${GREEK_LETTERS[ch]} `);

function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  let rest = plain(text);
  for (;;) {
    rest = rest.trimStart();
    if (!rest) return tokens;
    const number = rest.match(/^(\d+\.?\d*|\.\d+)/);
    if (number) {
      tokens.push({ kind: 'num', text: number[0] });
      rest = rest.slice(number[0].length);
      continue;
    }
    if (/^[a-z]/i.test(rest)) {
      const lower = rest.toLowerCase();
      const word = WORDS.find((w) => lower.startsWith(w));
      if (word) {
        const name = SAME[word] ?? word;
        tokens.push({ kind: Object.hasOwn(FUNCTIONS, name) ? 'fn' : 'name', text: name });
        rest = rest.slice(word.length);
      } else {
        tokens.push({ kind: 'name', text: rest[0] });
        rest = rest.slice(1);
      }
      continue;
    }
    if (/^[-+*/^()|]/.test(rest)) {
      tokens.push({ kind: 'op', text: rest[0] });
      rest = rest.slice(1);
      continue;
    }
    throw new ReadError(`The symbol “${rest[0]}” could not be read.`);
  }
}

export function parse(text: string): Node {
  const tokens = tokenize(text);
  let at = 0;
  let bars = 0;
  const peek = () => tokens[at] as Token | undefined;
  const isOp = (op: string) => peek()?.kind === 'op' && peek()?.text === op;
  const take = (op: string) => {
    if (!isOp(op)) return false;
    at++;
    return true;
  };
  const expect = (op: string) => {
    if (!take(op)) throw new ReadError(op === ')' ? 'A bracket is not closed.' : 'A modulus sign is not closed.');
  };
  const startsFactor = (allowFunction: boolean) => {
    const token = peek();
    if (!token) return false;
    if (token.kind === 'fn') return allowFunction;
    return token.kind !== 'op' || token.text === '(' || (token.text === '|' && bars === 0);
  };

  const sum = (): Node => {
    let left = product();
    for (;;) {
      if (take('+')) left = { type: 'binary', op: '+', left, right: product() };
      else if (take('-')) left = { type: 'binary', op: '-', left, right: product() };
      else return left;
    }
  };
  const product = (): Node => {
    let left = signed();
    for (;;) {
      if (take('*')) left = { type: 'binary', op: '*', left, right: signed() };
      else if (take('/')) left = { type: 'binary', op: '/', left, right: signed() };
      else if (startsFactor(true)) left = { type: 'binary', op: '*', left, right: power() };
      else return left;
    }
  };
  const signed = (): Node => {
    if (take('-')) return { type: 'neg', arg: signed() };
    if (take('+')) return signed();
    return power();
  };
  const exponent = (): Node => {
    if (take('-')) return { type: 'neg', arg: exponent() };
    return power();
  };
  const power = (): Node => {
    const base = primary();
    return take('^') ? { type: 'binary', op: '^', left: base, right: exponent() } : base;
  };
  const primary = (): Node => {
    const token = peek();
    if (!token) throw new ReadError('The answer stops in the middle of a calculation.');
    at++;
    if (token.kind === 'num') return { type: 'num', text: token.text };
    if (token.kind === 'name') return { type: 'name', name: token.text };
    if (token.kind === 'fn') return call(token.text);
    if (token.text === '(') {
      const outer = bars;
      bars = 0;
      const inner = sum();
      bars = outer;
      expect(')');
      return inner;
    }
    if (token.text === '|') {
      bars++;
      const inner = sum();
      bars--;
      expect('|');
      return { type: 'call', fn: 'abs', arg: inner };
    }
    throw new ReadError(`There is an unexpected “${token.text}”.`);
  };
  const call = (fn: string): Node => {
    let name = fn;
    let raised: Node | undefined;
    if (fn !== 'sqrt' && take('^')) {
      raised = exponent();
      if (Object.hasOwn(INVERSES, fn) && Math.abs(evaluate(raised).re + 1) < 1e-12) {
        name = INVERSES[fn];
        raised = undefined;
      }
    }
    let arg: Node;
    if (fn === 'sqrt' || isOp('(') || isOp('|')) arg = primary();
    else {
      // "ln 2x" takes the whole of 2x. "sin x cos x" stops at the next function.
      if (!startsFactor(false) && !isOp('-')) throw new ReadError(`Write what ${fn} is acting on.`);
      arg = take('-') ? { type: 'neg', arg: power() } : power();
      while (startsFactor(false)) arg = { type: 'binary', op: '*', left: arg, right: power() };
    }
    const node: Node = { type: 'call', fn: name, arg };
    return raised ? { type: 'binary', op: '^', left: node, right: raised } : node;
  };

  if (tokens.length === 0) throw new ReadError('There is no answer to check yet.');
  const tree = sum();
  if (at < tokens.length) {
    throw new ReadError(tokens[at].text === ')' ? 'There is a closing bracket too many.' : `There is an unexpected “${tokens[at].text}”.`);
  }
  return tree;
}

export type Values = Record<string, number>;

export function evaluate(node: Node, values: Values = {}): Complex {
  switch (node.type) {
    case 'num':
      return c(Number(node.text));
    case 'name':
      if (Object.hasOwn(values, node.name)) return c(values[node.name]);
      if (node.name === 'pi') return c(Math.PI);
      if (node.name === 'e') return c(Math.E);
      if (node.name === 'i') return I;
      return c(NaN);
    case 'neg':
      return sub(c(0), evaluate(node.arg, values));
    case 'call':
      return FUNCTIONS[node.fn].run(evaluate(node.arg, values));
    case 'binary': {
      const a = evaluate(node.left, values);
      const b = evaluate(node.right, values);
      if (node.op === '^' && node.left.type === 'name' && node.left.name === 'e' && !Object.hasOwn(values, 'e')) return exp(b);
      return { '+': add, '-': sub, '*': mul, '/': div, '^': pow }[node.op](a, b);
    }
  }
}

/** The letters in an expression, apart from π, e and i. */
export function variables(node: Node, found = new Set<string>()): Set<string> {
  if (node.type === 'name') {
    if (!['pi', 'e', 'i'].includes(node.name)) found.add(node.name);
  } else if (node.type === 'binary') {
    variables(node.left, found);
    variables(node.right, found);
  } else if (node.type !== 'num') variables(node.arg, found);
  return found;
}

const RANK = { '+': 1, '-': 1, '*': 2, '/': 4, '^': 3 };
const rank = (node: Node) => (node.type === 'binary' ? RANK[node.op] : node.type === 'neg' ? 1 : 4);

export function toTex(node: Node): string {
  const wrap = (child: Node, needed: number) =>
    rank(child) < needed ? `\\left(${toTex(child)}\\right)` : toTex(child);
  switch (node.type) {
    case 'num':
      return node.text;
    case 'name':
      return GREEK.includes(node.name) ? `\\${node.name} ` : node.name;
    case 'neg':
      return `-${wrap(node.arg, 2)}`;
    case 'call':
      if (node.fn === 'sqrt') return `\\sqrt{${toTex(node.arg)}}`;
      if (node.fn === 'abs') return `\\left|${toTex(node.arg)}\\right|`;
      return `${FUNCTIONS[node.fn].tex}\\left(${toTex(node.arg)}\\right)`;
    case 'binary': {
      const { op, left, right } = node;
      if (op === '/') return `\\frac{${toTex(left)}}{${toTex(right)}}`;
      if (op === '^') {
        const base = left.type === 'num' || left.type === 'name' ? toTex(left) : `\\left(${toTex(left)}\\right)`;
        return `${base}^{${toTex(right)}}`;
      }
      if (op === '*') {
        const second = wrap(right, 2);
        return `${wrap(left, 2)}${/^[\d.]/.test(second) || second.startsWith('\\frac') ? '\\times ' : '\\,'}${second}`;
      }
      return `${toTex(left)}${op}${wrap(right, op === '-' ? 2 : right.type === 'neg' ? 2 : 1)}`;
    }
  }
}
