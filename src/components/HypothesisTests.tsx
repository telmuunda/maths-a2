import React, { useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { TESTS, TestStep } from '../data/tests';
import { checkAnswer, FieldResult } from '../utils/marking';
import { AnswerFields } from './AnswerFields';
import { Rich } from './Rich';
import { Button, Marks, PageHeader, Select, Sheet } from './ui';

/** The order of the options is mixed but stays the same for each question. */
const shuffled = (step: TestStep & { kind: 'choose' }, seed: number) => {
  const shift = seed % step.options.length;
  return [...step.options.slice(shift), ...step.options.slice(0, shift)];
};

/** Mount with a key that changes with the test, so that each test starts clean. */
const Step: React.FC<{
  step: TestStep;
  seed: number;
  onDone: (firstTime: boolean) => void;
  done: boolean;
}> = ({ step, seed, onDone, done }) => {
  const [tried, setTried] = useState<string[]>([]);
  const [values, setValues] = useState<string[]>([]);
  const [result, setResult] = useState<FieldResult>();
  const attempts = useRef(0);

  const check = () => {
    if (step.kind !== 'type') return;
    const next = checkAnswer(values[0] ?? '', step.field);
    setResult(next);
    if (next.status === 'unreadable') return;
    if (next.status === 'right') onDone(attempts.current === 0);
    attempts.current++;
  };

  return (
    <div className="min-w-0 space-y-3">
      <p>
        <Rich>{step.ask}</Rich>
      </p>
      {step.kind === 'choose' ? (
        <ul className="space-y-2">
          {shuffled(step, seed).map((option) => {
            const picked = tried.includes(option.text);
            const right = !option.wrong;
            return (
              <li key={option.text}>
                <button
                  type="button"
                  aria-disabled={done || picked}
                  onClick={() => {
                    if (done || picked) return;
                    setTried([...tried, option.text]);
                    if (right) onDone(tried.length === 0);
                  }}
                  className={`flex min-h-11 w-full items-start gap-3 rounded-md border px-4 py-2.5 text-left transition-colors ${
                    picked
                      ? right
                        ? 'border-tick bg-tick-wash'
                        : 'border-marker bg-marker-wash'
                      : done
                        ? 'border-rule text-pencil'
                        : 'border-edge hover:border-pen hover:text-pen'
                  }`}
                >
                  {picked &&
                    (right ? (
                      <Check aria-hidden="true" strokeWidth={3} className="mt-1 size-5 shrink-0 text-tick" />
                    ) : (
                      <X aria-hidden="true" strokeWidth={3} className="mt-1 size-5 shrink-0 text-marker" />
                    ))}
                  <span className="min-w-0">
                    <Rich>{option.text}</Rich>
                    {picked && option.wrong && <span className="mt-1 block text-marker">{option.wrong}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <>
          <AnswerFields
            fields={[step.field]}
            values={values}
            onChange={(next) => {
              setValues(next);
              setResult(undefined);
            }}
            results={result && [result]}
            onSubmit={check}
          />
          {!done && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Button variant="primary" onClick={check}>
                Check my answer
              </Button>
              <Button variant="quiet" onClick={() => onDone(false)}>
                Show the working
              </Button>
            </div>
          )}
        </>
      )}
      <div role="status">
        {done && (
          <p className="text-tick">
            <Rich>{step.explain}</Rich>
          </p>
        )}
      </div>
    </div>
  );
};

export const HypothesisTests: React.FC = () => {
  const [id, setId] = useState(TESTS[0].id);
  const [round, setRound] = useState(0);
  /** For each finished step, whether it was right first time. */
  const [done, setDone] = useState<boolean[]>([]);

  const position = TESTS.findIndex((t) => t.id === id);
  const test = TESTS[position];
  const finished = done.length === test.steps.length;
  const marks = done.filter(Boolean).length;

  const open = (next: string) => {
    setId(next);
    setDone([]);
    setRound((n) => n + 1);
  };

  return (
    <div>
      <PageHeader
        title="Hypothesis tests"
        aside={
          <p role="status" className="text-pencil">
            <strong className="text-lg font-semibold text-ink">{marks}</strong> of {test.steps.length} marks
          </p>
        }
      >
        Paper 6 always asks for a test, and the marks follow the same five steps. Work through each one in order. You
        earn the mark if you are right first time.
      </PageHeader>

      <Select
        className="mb-5 sm:max-w-sm"
        label="Test"
        value={id}
        onChange={open}
        options={TESTS.map((t) => ({ value: t.id, label: t.name }))}
      />

      <Sheet as="article">
        <h2 className="sr-only">{test.name}</h2>
        <p className="max-w-[70ch] font-serif text-lg">
          <Rich>{test.context}</Rich>
        </p>
        <ol className="mt-8">
          {test.steps.slice(0, done.length + 1).map((step, i) => (
            <li
              key={`${test.id}-${round}-${i}`}
              className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-3 border-t border-rule py-7 md:grid-cols-[11rem_minmax(0,1fr)_auto]"
            >
              <h3 className="text-lg font-semibold">
                {i + 1}. {step.title}
              </h3>
              <span className="font-serif text-lg md:col-start-3 md:row-start-1">
                <Marks n={1} className={done[i] === undefined ? '' : done[i] ? 'text-tick' : 'text-marker'} />
              </span>
              <div className="col-span-2 min-w-0 md:col-span-1 md:col-start-2 md:row-start-1">
                <Step
                  step={step}
                  seed={position + i * 2 + 1}
                  done={i < done.length}
                  onDone={(firstTime) => setDone((prev) => [...prev, firstTime])}
                />
              </div>
            </li>
          ))}
        </ol>
        {finished && (
          <div className="border-t border-rule pt-6">
            <h3 className={`text-xl font-semibold ${marks === done.length ? 'text-tick' : 'text-ochre'}`}>
              {marks} of {done.length} marks
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="primary" onClick={() => open(TESTS[(position + 1) % TESTS.length].id)}>
                Next test
              </Button>
              <Button onClick={() => open(id)}>Try again</Button>
            </div>
          </div>
        )}
      </Sheet>
    </div>
  );
};
