import React, { useMemo, useState } from 'react';
import { Formula, FORMULAE } from '../data/formulae';
import { Paper, PAPERS } from '../data/types';
import { MathTex } from './MathTex';
import { Rich } from './Rich';
import { Button, Check, Choice, PageHeader, SearchField, Sheet } from './ui';

const PAPER_NUMBERS = Object.keys(PAPERS).map(Number) as Paper[];

const searchText = (f: Formula) => [f.name, f.topic, f.note, f.search ?? '', ...f.equations].join(' ').toLowerCase();

const Entry: React.FC<{ formula: Formula }> = ({ formula }) => (
  <article className="grid gap-x-10 gap-y-4 py-6 lg:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]">
    <div>
      <h3 className="font-semibold">{formula.name}</h3>
      <p className="text-sm text-pencil">{formula.topic}</p>
      <p className={`mt-1 text-sm ${formula.given ? 'text-pencil' : 'font-semibold text-ochre'}`}>
        {formula.given ? 'In MF19' : 'Not in MF19'}
      </p>
    </div>
    <div className="min-w-0">
      <div className="space-y-3 text-base sm:text-lg">
        {formula.equations.map((equation) => (
          <MathTex
            key={equation}
            math={`\\displaystyle ${equation}`}
            className="block overflow-x-auto overflow-y-hidden py-1 leading-loose [&_.base]:my-1"
          />
        ))}
      </div>
      <p className="mt-3 max-w-[65ch] text-pencil">
        <Rich>{formula.note}</Rich>
      </p>
    </div>
  </article>
);

export const Formulae: React.FC = () => {
  const [paper, setPaper] = useState<Paper | 0>(0);
  const [search, setSearch] = useState('');
  const [unknownOnly, setUnknownOnly] = useState(false);

  const found = useMemo(() => {
    const query = search.trim().toLowerCase();
    return FORMULAE.filter(
      (f) => (!paper || f.paper === paper || f.also === paper) && (!unknownOnly || !f.given) && searchText(f).includes(query)
    );
  }, [paper, search, unknownOnly]);

  return (
    <div>
      <PageHeader title="Formulae">
        {FORMULAE.length} entries for Papers 1 to 6. Each says whether it is printed in the formula list (MF19) or you
        have to bring it with you. This is a selection, not the whole syllabus.
      </PageHeader>
      <div className="mb-5 space-y-3">
        <Choice
          label="Paper"
          value={paper}
          onChange={setPaper}
          options={[{ value: 0 as Paper | 0, label: 'All' }, ...PAPER_NUMBERS.map((p) => ({ value: p as Paper | 0, label: `Paper ${p}` }))]}
        />
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          <SearchField className="w-full sm:w-80" label="Search by name or topic" value={search} onChange={setSearch} placeholder="Double angle, Poisson" />
          <Check label="Only formulae that are not in MF19" checked={unknownOnly} onChange={setUnknownOnly} />
        </div>
      </div>
      <p role="status" className="sr-only">
        {found.length} of {FORMULAE.length} formulae shown
      </p>
      <Sheet>
        {found.length === 0 ? (
          <div className="py-6">
            <p>No formula matches these filters. Try the name of a topic.</p>
            <Button
              className="mt-4"
              onClick={() => {
                setPaper(0);
                setSearch('');
                setUnknownOnly(false);
              }}
            >
              Show all formulae
            </Button>
          </div>
        ) : (
          <div className="space-y-8">
            {PAPER_NUMBERS.map((number) => {
              const items = found.filter((f) => f.paper === number);
              if (items.length === 0) return null;
              return (
                <section key={number}>
                  <h2 className="border-b-2 border-ink pb-2 text-lg font-semibold tracking-tight">
                    {paper && number !== paper ? `Also in Paper ${number}` : `Paper ${number}: ${PAPERS[number]}`}
                  </h2>
                  <div className="divide-y divide-rule">
                    {items.map((formula) => (
                      <Entry key={formula.id} formula={formula} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </Sheet>
    </div>
  );
};
