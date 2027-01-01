import React, { useEffect, useMemo, useRef, useState } from 'react';
import { INTEGRALS, Method, METHODS } from '../data/integrals';
import { AnswerField, checkAnswer, FieldResult } from '../utils/marking';
import { useStored } from '../utils/useStored';
import { AnswerFields } from './AnswerFields';
import { MathTex } from './MathTex';
import { Rich } from './Rich';
import { Button, PageHeader, Sheet } from './ui';

const NAMES = Object.entries(METHODS) as [Method, string][];

const r = String.raw;

const SIGNS: [string, string][] = [
  ['Standard result', r`One function with a linear inside: $e^{ax+b}$, $\cos ax$, $\sec^2ax$, $\dfrac{1}{x^2+a^2}$.`],
  ['Derivative over function', r`The top is a multiple of the derivative of the bottom.`],
  ['Trig identity first', r`Even powers of $\sin$ or $\cos$, or $\tan^2x$.`],
  ['Partial fractions', r`The bottom factorises and the top is not its derivative.`],
  ['By parts', r`A power of $x$ multiplied by $e^{ax}$, $\sin ax$, $\cos ax$ or $\ln x$.`],
  ['Substitution', r`A root, or a repeated expression such as $e^x$. The exam normally gives you the substitution.`],
];

export const Integration: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [tried, setTried] = useState<Method[]>([]);
  const [values, setValues] = useState<string[]>([]);
  const [result, setResult] = useState<FieldResult>();
  const [shown, setShown] = useState(false);
  /** True when the first choice was right. */
  const [first, setFirst] = useStored<Record<string, boolean>>('integrals', {});
  const nextRef = useRef<HTMLHeadingElement>(null);
  const questionRef = useRef<HTMLHeadingElement>(null);

  const current = INTEGRALS[index];
  const found = tried.includes(current.method);
  const fields = useMemo<AnswerField[]>(() => [{ label: '', answer: current.answer, kind: 'integral' }], [current]);

  useEffect(() => {
    if (found) nextRef.current?.focus();
  }, [found]);

  const choose = (method: Method) => {
    if (found || tried.includes(method)) return;
    if (tried.length === 0) setFirst((prev) => ({ ...prev, [current.id]: method === current.method }));
    setTried([...tried, method]);
  };

  const go = (to: number) => {
    setIndex(to);
    setTried([]);
    setValues([]);
    setResult(undefined);
    setShown(false);
    requestAnimationFrame(() => questionRef.current?.focus());
  };

  const check = () => setResult(checkAnswer(values[0] ?? '', fields[0]));
  const finished = shown || result?.status === 'right';
  const wrong = tried.filter((method) => method !== current.method);

  return (
    <div>
      <PageHeader
        title="Integration methods"
        aside={
          <p className="text-pencil">
            Right first time:{' '}
            <strong className="text-lg font-semibold text-ink">{INTEGRALS.filter((i) => first[i.id]).length}</strong> of{' '}
            {INTEGRALS.length}
          </p>
        }
      >
        Most marks lost on integration go in the first ten seconds, on the wrong method. Choose a method for each
        integral before you write anything, then finish it.
      </PageHeader>

      <Sheet as="article">
        <p className="text-sm text-pencil tabular-nums">
          Integral {index + 1} of {INTEGRALS.length}
        </p>
        <h2 ref={questionRef} tabIndex={-1} className="mt-4 text-xl outline-none">
          <MathTex block math={`\\displaystyle ${current.integral}`} className="py-2 text-left" />
        </h2>

        <div role="group" aria-label="Method" className="mt-5 flex flex-wrap gap-2">
          {NAMES.map(([method, name]) => {
            const isWrong = wrong.includes(method);
            const isRight = found && method === current.method;
            return (
              <button
                key={method}
                type="button"
                aria-disabled={found || isWrong}
                onClick={() => choose(method)}
                className={`min-h-11 rounded-md border px-4 font-medium transition-colors ${
                  isRight
                    ? 'border-tick bg-tick-wash text-tick'
                    : isWrong
                      ? 'border-marker bg-marker-wash text-marker line-through'
                      : found
                        ? 'border-rule text-pencil'
                        : 'border-edge bg-paper hover:border-pen hover:text-pen'
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>
        <p role="status" className="mt-3 min-h-7">
          {!found && wrong.length > 0 && (
            <span className="text-marker">
              {METHODS[wrong[wrong.length - 1]]} is not the best choice here. Look at the form again.
            </span>
          )}
        </p>

        {found && (
          <div className="mt-3 space-y-6 border-t border-rule pt-6">
            <section>
              <h3 ref={nextRef} tabIndex={-1} className="text-xl font-semibold text-tick outline-none">
                {METHODS[current.method]}
              </h3>
              <p className="mt-1 max-w-[65ch]">
                <Rich>{current.clue}</Rich>
              </p>
            </section>
            <section>
              <h3 className="font-semibold">First step</h3>
              <p className="mt-1 font-serif text-lg">
                <Rich>{current.firstStep}</Rich>
              </p>
            </section>
            <section>
              <h3 className="mb-2 font-semibold">Finish it</h3>
              <AnswerFields
                fields={fields}
                values={values}
                onChange={(next) => {
                  setValues(next);
                  setResult(undefined);
                }}
                results={result && [result]}
                onSubmit={check}
              />
              {!finished && (
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <Button variant="primary" onClick={check}>
                    Check my answer
                  </Button>
                  <Button variant="quiet" onClick={() => setShown(true)}>
                    Show the answer
                  </Button>
                </div>
              )}
              {finished && <MathTex block math={`\\displaystyle ${current.integral}=${current.answerTex}`} className="mt-4 py-2 text-xl" />}
            </section>
          </div>
        )}

        <div className="mt-6 flex flex-wrap justify-end gap-2 border-t border-rule pt-6">
          <Button disabled={index === 0} onClick={() => go(index - 1)}>
            Previous
          </Button>
          <Button variant={finished ? 'primary' : 'secondary'} onClick={() => go((index + 1) % INTEGRALS.length)}>
            {index === INTEGRALS.length - 1 ? 'Back to the first' : 'Next integral'}
          </Button>
        </div>
      </Sheet>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">What to look for</h2>
        <dl className="mt-4 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {SIGNS.map(([name, sign]) => (
            <div key={name}>
              <dt className="font-semibold">{name}</dt>
              <dd className="mt-1 text-pencil">
                <Rich>{sign}</Rich>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
};
