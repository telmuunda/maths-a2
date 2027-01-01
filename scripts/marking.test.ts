import assert from 'node:assert/strict';
import { test } from 'node:test';
import { type AnswerField, checkAnswer } from '../src/utils/marking.ts';

type Case = [typed: string, answer: string | string[], expected: string, extra?: Partial<AnswerField>];
const exact = { exact: true };
const range = { kind: 'range' as const };
const vector = { kind: 'vector' as const };
const integral = { kind: 'integral' as const };

const CASES: Case[] = [
  // Equivalent forms
  ['ln9', '2ln3', 'right', exact],
  ['2 ln 3', 'ln9', 'right', exact],
  ['√3/2', 'sqrt(3)/2', 'right', exact],
  ['x = 5/(e-1)', '5/(e-1)', 'right'],
  ['2x - 2 - ln 4', '2x-2-2ln2', 'right', exact],
  ['y=2/(1-tan^2 x)', '2/(1-(tan x)^2)', 'right', exact],
  ['2/(1-tan²x)', '2/(1-(tan x)^2)', 'right', exact],
  ['1800e^(t/2)/(5+e^(t/2))', '1800/(1+5e^(-t/2))', 'right', exact],
  ['1800/(1+5e^(-0.5t))', '1800/(1+5e^(-t/2))', 'right', exact],
  ['n=1800/(1+5e^(-T/2))', '1800/(1+5e^(-t/2))', 'right', exact],
  ['(1-x)/2', '(1-cos(2x))/2', 'wrong', exact],
  ['50,400', '50400', 'right'],
  ['5π/6', '5pi/6', 'right', exact],
  ['tan^-1 x', 'arctan(x)', 'right', exact],
  ['e^-2x', 'e^(-2)x', 'right', exact],
  ['|x-1|', 'abs(1-x)', 'right', exact],
  ['cos^2 x - sin^2 x', 'cos 2x', 'right', exact],
  ['2sinxcosx', 'sin(2x)', 'right', exact],
  // Accuracy
  ['2.91', '5/(e-1)', 'right'],
  ['2.90988', '5/(e-1)', 'right'],
  ['2.9', '5/(e-1)', 'close'],
  ['3', '5/(e-1)', 'wrong'],
  ['1.0986', 'ln3', 'inexact', exact],
  ['99.1', '99.106176', 'right', { dp: 1 }],
  ['99', '99.106176', 'close', { dp: 1 }],
  ['1997.2', '1998', 'close'],
  ['0.072', '0.07203', 'right'],
  // Sets of values
  ['3, -2, -0.5', ['-2', '-1/2', '3'], 'right'],
  ['x=3 or x=-2', ['-2', '-1/2', '3'], 'wrong'],
  ['3, -2, -0.5, 7', ['-2', '-1/2', '3'], 'wrong'],
  ['3, 3, -2', ['-2', '-1/2', '3'], 'wrong'],
  ['±(2+i)', ['2+i', '-2-i'], 'right'],
  ['1±2i', ['1+2i', '1-2i'], 'right'],
  // Ranges
  ['4/3 < x < 6', '4/3<x<6', 'right', range],
  ['x>4/3 and x<6', '4/3<x<6', 'right', range],
  ['6 > x > 4/3', '4/3<x<6', 'right', range],
  ['4/3 ≤ x ≤ 6', '4/3<x<6', 'wrong', range],
  ['x<4/3 or x>6', '4/3<x<6', 'wrong', range],
  ['x > 4 or x < -2', 'x<-2 or x>4', 'right', range],
  ['x<-2 or x>4', 'x<-2 or x>4', 'right', range],
  // Vectors
  ['(5,3,0)', '(5,3,0)', 'right', vector],
  ['5i+3j', '(5,3,0)', 'right', vector],
  ['r = 4i + 8k', '(4,0,8)', 'right', vector],
  ['(5,3,1)', '(5,3,0)', 'wrong', vector],
  // Integrals
  ['1/3 e^(3x+1) + c', 'e^(3x+1)/3', 'right', integral],
  ['e^(3x+1)/3', 'e^(3x+1)/3', 'inexact', integral],
  ['ln(sec x)+c', '-ln(cos x)', 'right', integral],
  ['ln(x+1)-ln(x-4)+c', 'ln(x-4)-ln(x+1)', 'wrong', integral],
  ['ln|(x-4)/(x+1)|+c', 'ln(x-4)-ln(x+1)', 'right', integral],
  ['x ln x - x + 3 + c', 'x ln(x)-x', 'right', integral],
  // Unreadable
  ['', '2', 'unreadable'],
  ['2+', '2', 'unreadable'],
  ['(2+3', '5', 'unreadable'],
  ['2x', '5', 'unreadable'],
  ['2#3', '5', 'unreadable'],
  ['5', '4/3<x<6', 'unreadable', range],
  ['ln', '5', 'unreadable'],
  [',', ['1', '2'], 'unreadable'],
];

for (const [typed, answer, expected, extra] of CASES) {
  test(`“${typed}” for ${answer} is ${expected}`, () => {
    const result = checkAnswer(typed, { label: '', answer, ...extra });
    assert.equal(result.status, expected, JSON.stringify(result));
  });
}
