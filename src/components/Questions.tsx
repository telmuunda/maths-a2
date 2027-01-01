import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { NumberedQuestion, QUESTIONS } from '../data/questions';
import { Paper, PAPERS, QuestionPart } from '../data/types';
import { checkAnswer, FieldResult } from '../utils/marking';
import { useStored } from '../utils/useStored';
import { AnswerFields } from './AnswerFields';
import { Pitfall, Rich, Steps } from './Rich';
import { Button, Choice, Marks, PageHeader, SearchField, Select, Sheet } from './ui';

const ALL = 'All';
const TOTAL_MARKS = QUESTIONS.reduce((sum, q) => sum + q.marks, 0);
const PAPER_NUMBERS = Object.keys(PAPERS).map(Number) as Paper[];

const partKey = (question: NumberedQuestion, part: QuestionPart) => `${question.id}${part.id}`;
/** One true or false for each line of the mark scheme. */
type Ticks = Record<string, boolean[]>;
const count = (ticks: boolean[] | undefined) => ticks?.filter(Boolean).length ?? 0;

const Part: React.FC<{
  part: QuestionPart;
  values: string[];
  onValues: (values: string[]) => void;
  ticks?: boolean[];
  onTicks: (ticks: boolean[]) => void;
}> = ({ part, values, onValues, ticks, onTicks }) => {
  const [results, setResults] = useState<FieldResult[]>();
  const [revealed, setRevealed] = useState(false);
  const firstRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const schemeRef = useRef<HTMLHeadingElement>(null);
  const { fields, scheme } = part;
  const total = scheme.length;
  const mark = count(ticks);
  const allRight = results?.every((result) => result.status === 'right') ?? false;
  const name = part.id ? `to part ${part.id}` : '';

  const check = () => {
    if (!fields) return;
    const next = fields.map((field, i) => checkAnswer(values[i] ?? '', field));
    setResults(next);
    if (next.every((result) => result.status === 'right')) {
      onTicks(scheme.map(() => true));
      setRevealed(true);
      requestAnimationFrame(() => resultRef.current?.focus());
    } else if (values.every((value) => !value?.trim())) firstRef.current?.focus();
    else requestAnimationFrame(() => resultRef.current?.focus());
  };

  const reveal = () => {
    setRevealed(!revealed);
    if (!revealed) requestAnimationFrame(() => schemeRef.current?.focus());
  };

  return (
    <li className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-y-4 border-t border-rule pt-6 sm:grid-cols-[4rem_minmax(0,1fr)]">
      <h3 className="font-serif text-lg">
        {part.id ? (
          <>
            <span className="sr-only">Part </span>
            {part.id}
          </>
        ) : (
          <span className="sr-only">Question</span>
        )}
      </h3>
      <div className="flex items-end justify-between gap-4 font-serif text-lg">
        <p className="min-w-0">
          <Rich>{part.text}</Rich>
        </p>
        <Marks n={total} />
      </div>

      <div className="col-span-2 min-w-0 sm:col-span-1 sm:col-start-2">
        {fields ? (
          <AnswerFields
            fields={fields}
            values={values}
            onChange={(next) => {
              onValues(next);
              setResults(undefined);
            }}
            results={results}
            name={name}
            firstRef={firstRef}
            onSubmit={check}
          />
        ) : (
          <p className="text-pencil">Write this one on paper, then mark it against the scheme.</p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          {fields && (
            <Button variant="primary" onClick={check}>
              Check my answer<span className="sr-only"> {name}</span>
            </Button>
          )}
          <Button variant={fields ? 'quiet' : 'primary'} aria-expanded={revealed} onClick={reveal}>
            {revealed ? 'Hide mark scheme' : 'Show mark scheme'}
            <span className="sr-only"> {name}</span>
          </Button>
          {!revealed && ticks && (
            <p className="text-pencil tabular-nums">
              Last mark: {mark} of {total}
            </p>
          )}
        </div>

        {results && values.some((value) => value?.trim()) && (
          <div className="mt-6">
            <h4
              ref={resultRef}
              tabIndex={-1}
              className={`text-xl font-semibold outline-none ${allRight ? 'text-tick' : 'text-marker'}`}
            >
              {allRight ? 'Correct' : fields && fields.length > 1 ? 'Not all correct yet' : 'Not correct yet'}
            </h4>
            <p className="mt-1 max-w-[65ch]">
              {allRight
                ? 'Now check your working. Untick any mark below that it does not show, because an answer with no working can earn nothing.'
                : 'Look for the slip and try again, or show the mark scheme and give yourself the method marks.'}
            </p>
          </div>
        )}

        {revealed && (
          <div className="mt-7 space-y-6">
            <section>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h4 ref={schemeRef} tabIndex={-1} className="font-semibold outline-none">
                  Mark scheme
                </h4>
                <p role="status" className="tabular-nums">
                  <strong
                    className={`text-lg font-semibold ${mark === total ? 'text-tick' : mark > 0 ? 'text-ochre' : 'text-marker'}`}
                  >
                    {mark}
                  </strong>{' '}
                  of {total} {total === 1 ? 'mark' : 'marks'}
                </p>
              </div>
              <p className="text-sm text-pencil">Tick each mark that your working earns.</p>
              <ul className="mt-2 divide-y divide-rule border-y border-rule">
                {scheme.map(([code, earnedFor], i) => (
                  <li key={i}>
                    <label className="grid min-h-11 cursor-pointer grid-cols-[1.125rem_2.25rem_minmax(0,1fr)] items-start gap-x-3 py-2.5">
                      <input
                        type="checkbox"
                        className="mt-1.5 size-[1.125rem]"
                        checked={ticks?.[i] ?? false}
                        onChange={(e) => onTicks(scheme.map((_, j) => (j === i ? e.target.checked : (ticks?.[j] ?? false))))}
                      />
                      <span className="mt-0.5 font-semibold tabular-nums">{code}</span>
                      <span className="min-w-0 font-serif text-lg">
                        <Rich>{earnedFor}</Rich>
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h4 className="font-semibold">Worked solution</h4>
              <Steps lines={part.solution} />
            </section>
            <Pitfall>{part.pitfall}</Pitfall>
          </div>
        )}
      </div>
    </li>
  );
};

const searchText = (q: NumberedQuestion) => `q${q.number} ${q.title} ${q.topic} paper ${q.paper}`.toLowerCase();

export const Questions: React.FC<{ selected?: string }> = ({ selected }) => {
  const [selectedId, setSelectedId] = useState(
    () => QUESTIONS.find((q) => q.id === selected)?.id ?? QUESTIONS.find((q) => `paper-${q.paper}` === selected)?.id ?? QUESTIONS[0].id
  );
  const [paper, setPaper] = useState<Paper | 0>(() => PAPER_NUMBERS.find((p) => `paper-${p}` === selected) ?? 0);
  const [topic, setTopic] = useState(ALL);
  const [search, setSearch] = useState('');
  const [answers, setAnswers] = useStored<Record<string, string[]>>('answers', {});
  const [ticks, setTicks] = useStored<Ticks>('marks', {});
  const [confirmClear, setConfirmClear] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  const inPaper = useMemo(() => QUESTIONS.filter((q) => !paper || q.paper === paper), [paper]);
  const topics = useMemo(
    () => [
      { value: ALL, label: `All topics (${inPaper.length})` },
      ...[...new Set(inPaper.map((q) => q.topic))].map((name) => ({
        value: name,
        label: `${name} (${inPaper.filter((q) => q.topic === name).length})`,
      })),
    ],
    [inPaper]
  );
  const questions = useMemo(() => {
    const query = search.trim().toLowerCase();
    return inPaper.filter((q) => (topic === ALL || q.topic === topic) && searchText(q).includes(query));
  }, [inPaper, topic, search]);

  // A filter can hide the selected question. Show the first match, and return to the selection when it is cleared.
  const position = Math.max(
    0,
    questions.findIndex((q) => q.id === selectedId)
  );
  const active = questions[position] as NumberedQuestion | undefined;

  // Keep the open question in view inside the list, without scrolling the page.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>('[aria-current]');
    if (!list || !item) return;
    const top = item.offsetTop;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (top + item.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = top + item.offsetHeight - list.clientHeight;
  }, [active?.id, questions]);

  const step = (by: number) => {
    const next = questions[position + by];
    if (!next) return;
    setSelectedId(next.id);
    requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView({ block: 'start' });
    });
  };

  const clearFilters = () => {
    setPaper(0);
    setTopic(ALL);
    setSearch('');
  };

  /** Marks earned on a question so far, or null if no part has been marked. */
  const earnedOn = (question: NumberedQuestion) => {
    const marked = question.parts.filter((part) => ticks[partKey(question, part)]);
    return marked.length > 0 ? marked.reduce((sum, part) => sum + count(ticks[partKey(question, part)]), 0) : null;
  };

  let earned = 0;
  let attempted = 0;
  for (const question of QUESTIONS) {
    for (const part of question.parts) {
      const given = ticks[partKey(question, part)];
      if (!given) continue;
      earned += count(given);
      attempted += part.scheme.length;
    }
  }

  return (
    <div>
      <PageHeader
        title="Exam questions"
        aside={
          <p className="text-pencil">
            <strong className="text-lg font-semibold text-ink">{earned}</strong> of {attempted || TOTAL_MARKS} marks
            {attempted > 0 && ' attempted'}
          </p>
        }
      >
        Work on paper and type your final answer. Any equivalent form is accepted, so ln 9 and 2 ln 3 are the same.
        Then mark your working: M is for method, A for accuracy, and B marks stand alone.
      </PageHeader>

      <div className="mb-5">
        <Choice
          label="Paper"
          value={paper}
          onChange={(value) => {
            setPaper(value);
            setTopic(ALL);
          }}
          options={[{ value: 0 as Paper | 0, label: 'All' }, ...PAPER_NUMBERS.map((p) => ({ value: p as Paper | 0, label: `Paper ${p}` }))]}
        />
      </div>

      <div className="grid items-start gap-x-8 gap-y-5 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <div className="min-w-0 lg:sticky lg:top-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <Select label="Topic" value={topic} onChange={setTopic} options={topics} />
            <SearchField label="Search questions" value={search} onChange={setSearch} placeholder="Q17, vectors" />
          </div>

          {active && (
            <>
              <Select
                className="mt-4 lg:hidden"
                label="Question"
                value={active.id}
                onChange={setSelectedId}
                options={questions.map((q) => {
                  const score = earnedOn(q);
                  return {
                    value: q.id,
                    label: `${q.number}. ${q.title} ${score === null ? `[${q.marks}]` : `(${score} of ${q.marks})`}`,
                  };
                })}
              />
              <nav aria-label="Questions" className="mt-5 hidden lg:block">
                <ol
                  ref={listRef}
                  className="relative max-h-[calc(100vh-25rem)] min-h-48 divide-y divide-rule overflow-y-auto border-y border-edge"
                >
                  {questions.map((q) => {
                    const score = earnedOn(q);
                    const isActive = q.id === active.id;
                    return (
                      <li key={q.id}>
                        <button
                          type="button"
                          aria-current={isActive ? 'true' : undefined}
                          onClick={() => {
                            setSelectedId(q.id);
                            window.scrollTo(0, 0);
                          }}
                          className={`grid min-h-11 w-full grid-cols-[1.75rem_minmax(0,1fr)_auto] gap-x-2 border-l-[3px] py-2.5 pr-3 pl-2 text-left text-sm focus-visible:-outline-offset-3 ${
                            isActive ? 'border-ink bg-paper font-semibold' : 'border-transparent hover:text-pen'
                          }`}
                        >
                          <span className="tabular-nums">{q.number}</span>
                          <span>{q.title}</span>
                          {score === null ? (
                            <Marks n={q.marks} className="font-normal! text-pencil" />
                          ) : (
                            <span className="font-semibold whitespace-nowrap tabular-nums">
                              {score} of {q.marks}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </>
          )}
          {attempted > 0 &&
            (confirmClear ? (
              <div className="mt-4">
                <p className="text-sm">Delete all saved answers and marks?</p>
                <div className="mt-2 flex gap-2">
                  <Button
                    onClick={() => {
                      setAnswers({});
                      setTicks({});
                      setConfirmClear(false);
                    }}
                  >
                    Delete
                  </Button>
                  <Button variant="quiet" onClick={() => setConfirmClear(false)}>
                    Keep them
                  </Button>
                </div>
              </div>
            ) : (
              <Button variant="quiet" className="mt-3 text-sm!" onClick={() => setConfirmClear(true)}>
                Clear my marks
              </Button>
            ))}
        </div>

        {!active ? (
          <Sheet>
            <h2 className="text-lg font-semibold">No questions match “{search.trim()}”</h2>
            <p className="mt-1 mb-4 text-pencil">
              {topic === ALL && !paper
                ? 'Try a shorter word, or a question number such as Q17.'
                : `You are only searching ${topic === ALL ? `Paper ${paper}` : topic}.`}
            </p>
            <Button onClick={clearFilters}>Clear search</Button>
          </Sheet>
        ) : (
          <Sheet as="article">
            <p className="mb-4 text-sm text-pencil">
              Paper {active.paper}: {active.topic}
            </p>
            <div className="grid grid-cols-[2.75rem_minmax(0,1fr)] sm:grid-cols-[4rem_minmax(0,1fr)]">
              <span aria-hidden="true" className="font-serif text-lg font-semibold tabular-nums">
                {active.number}
              </span>
              <div>
                <h2 ref={headingRef} tabIndex={-1} className="scroll-mt-6 text-lg font-semibold outline-none">
                  <span className="sr-only">Question {active.number}: </span>
                  {active.title}
                </h2>
                {active.context && (
                  <p className="mt-2 font-serif text-lg">
                    <Rich>{active.context}</Rich>
                  </p>
                )}
              </div>
            </div>

            <ol className="mt-7 space-y-8">
              {active.parts.map((part) => {
                const key = partKey(active, part);
                return (
                  <Part
                    key={key}
                    part={part}
                    values={answers[key] ?? []}
                    onValues={(values) => setAnswers((prev) => ({ ...prev, [key]: values }))}
                    ticks={ticks[key]}
                    onTicks={(given) => setTicks((prev) => ({ ...prev, [key]: given }))}
                  />
                );
              })}
            </ol>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-6">
              <p className="text-pencil tabular-nums">
                Total for question {active.number}: {earnedOn(active) !== null && `${earnedOn(active)} of `}
                {active.marks} marks
              </p>
              <div className="flex flex-wrap gap-2">
                <Button disabled={position === 0} onClick={() => step(-1)}>
                  <ChevronLeft aria-hidden="true" className="-ml-1 size-4" />
                  Previous
                </Button>
                <Button disabled={position >= questions.length - 1} onClick={() => step(1)}>
                  Next
                  <ChevronRight aria-hidden="true" className="-mr-1 size-4" />
                </Button>
              </div>
            </div>
          </Sheet>
        )}
      </div>
    </div>
  );
};
