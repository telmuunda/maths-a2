import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RESULTS } from '../data/results';
import { checkAnswer, FieldResult } from '../utils/marking';
import { useStored } from '../utils/useStored';
import { AnswerFields } from './AnswerFields';
import { Rich } from './Rich';
import { Button, Check, PageHeader, Select, Sheet } from './ui';

const ALL = 'All';
const TOPICS = [
  { value: ALL, label: `All topics (${RESULTS.length})` },
  ...[...new Set(RESULTS.map((r) => r.topic))].map((topic) => ({
    value: topic,
    label: `${topic} (${RESULTS.filter((r) => r.topic === topic).length})`,
  })),
];

export const Results: React.FC = () => {
  const [topic, setTopic] = useState(ALL);
  const [unknownOnly, setUnknownOnly] = useState(false);
  const [index, setIndex] = useState(0);
  const [values, setValues] = useState<string[]>([]);
  const [result, setResult] = useState<FieldResult>();
  const [shown, setShown] = useState(false);
  const [known, setKnown] = useStored<Record<string, boolean>>('results', {});

  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  const items = useMemo(
    () => RESULTS.filter((r) => (topic === ALL || r.topic === topic) && (!unknownOnly || !r.given)),
    [topic, unknownOnly]
  );
  const current = items[index] ?? items[0];
  const fields = useMemo(() => (current ? [current.field] : []), [current]);

  useEffect(() => {
    if (result || shown) resultRef.current?.focus();
  }, [result, shown]);

  const clear = () => {
    setValues([]);
    setResult(undefined);
    setShown(false);
  };

  const check = () => {
    if (!current) return;
    if (!values[0]?.trim()) {
      inputRef.current?.focus();
      return;
    }
    const next = checkAnswer(values[0], current.field);
    setResult(next);
    if (next.status === 'right') {
      setKnown((prev) => ({ ...prev, [current.id]: true }));
      setShown(true);
    }
  };

  const showAnswer = () => {
    if (current) setKnown((prev) => ({ ...prev, [current.id]: false }));
    setShown(true);
  };

  const next = () => {
    clear();
    setIndex((i) => (i + 1) % items.length);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const right = result?.status === 'right';
  const score = RESULTS.filter((r) => known[r.id]).length;

  return (
    <div>
      <PageHeader
        title="Results to know"
        aside={
          <p className="text-pencil">
            Recalled <strong className="text-lg font-semibold text-ink">{score}</strong> of {RESULTS.length}
          </p>
        }
      >
        Write each result from memory. Some are printed in the formula list (MF19) that you get in the exam. The ones
        that are not are the ones to learn first.
      </PageHeader>

      <div className="mb-5 flex flex-wrap items-end gap-x-6 gap-y-3">
        <Select
          className="w-full sm:w-80"
          label="Topic"
          value={topic}
          onChange={(value) => {
            setTopic(value);
            setIndex(0);
            clear();
          }}
          options={TOPICS}
        />
        <Check
          label="Only results that are not in MF19"
          checked={unknownOnly}
          onChange={(checked) => {
            setUnknownOnly(checked);
            setIndex(0);
            clear();
          }}
        />
      </div>

      {!current ? (
        <Sheet>
          <h2 className="text-lg font-semibold">MF19 covers everything here for {topic}</h2>
          <Button className="mt-4" onClick={() => setUnknownOnly(false)}>
            Show all results
          </Button>
        </Sheet>
      ) : (
        <Sheet as="article">
          <div className="mb-5 flex flex-wrap justify-between gap-x-6 text-sm text-pencil">
            <p>
              Paper {current.paper}: {current.topic}
            </p>
            <p className={current.given ? undefined : 'font-semibold text-ochre'}>
              {current.given ? 'In MF19' : 'Not in MF19'}
            </p>
          </div>

          <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] font-serif text-lg">
            <span className="font-semibold tabular-nums">{items.indexOf(current) + 1}</span>
            <h2>
              <Rich>{current.prompt}</Rich>
            </h2>
          </div>

          <div className="mt-5 sm:pl-10">
            <AnswerFields
              fields={fields}
              values={values}
              onChange={(nextValues) => {
                setValues(nextValues);
                setResult(undefined);
              }}
              results={result && [result]}
              firstRef={inputRef}
              onSubmit={check}
            />
            {!shown && (
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Button variant="primary" onClick={check}>
                  Check my answer
                </Button>
                <Button variant="quiet" onClick={showAnswer}>
                  Show the result
                </Button>
                {items.length > 1 && (
                  <Button variant="quiet" onClick={next}>
                    Skip
                  </Button>
                )}
              </div>
            )}

            {(result || shown) && (
              <div className="mt-7 border-t border-rule pt-6">
                <h3
                  ref={resultRef}
                  tabIndex={-1}
                  className={`text-xl font-semibold outline-none ${right ? 'text-tick' : shown ? '' : 'text-marker'}`}
                >
                  {right ? 'Correct' : shown ? 'The result' : 'Not correct yet'}
                </h3>
                {shown ? (
                  <>
                    <p className="mt-3 font-serif text-xl">
                      <Rich>{current.result}</Rich>
                    </p>
                    <p className="mt-3 max-w-[65ch] text-pencil">
                      <Rich>{current.tip}</Rich>
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {items.length > 1 && (
                        <Button variant="primary" onClick={next}>
                          Next result
                        </Button>
                      )}
                      <Button
                        onClick={() => {
                          clear();
                          requestAnimationFrame(() => inputRef.current?.focus());
                        }}
                      >
                        Try again
                      </Button>
                    </div>
                  </>
                ) : (
                  <p className="mt-1">Change your answer and check it again, or show the result.</p>
                )}
              </div>
            )}
          </div>
        </Sheet>
      )}
    </div>
  );
};
