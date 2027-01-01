import React, { useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import { Mistake, MISTAKES } from '../data/mistakes';
import { Paper, PAPERS } from '../data/types';
import { Rich } from './Rich';
import { Button, Choice, PageHeader, SearchField, Sheet } from './ui';

const PAPER_NUMBERS = Object.keys(PAPERS).map(Number) as Paper[];

const Entry: React.FC<{ item: Mistake }> = ({ item }) => (
  <li className="py-5 first:pt-0 last:pb-0">
    <h4 className="font-semibold">{item.title}</h4>
    <dl className="mt-3 space-y-3">
      <div className="grid grid-cols-[1.75rem_minmax(0,1fr)]">
        <dt>
          <X aria-hidden="true" strokeWidth={3} className="mt-1 size-5 text-marker" />
          <span className="sr-only">Loses marks</span>
        </dt>
        <dd className="font-serif text-lg">
          <Rich>{item.wrote}</Rich>
        </dd>
      </div>
      <div className="grid grid-cols-[1.75rem_minmax(0,1fr)]">
        <dt>
          <Check aria-hidden="true" strokeWidth={3} className="mt-1 size-5 text-tick" />
          <span className="sr-only">Earns marks</span>
        </dt>
        <dd className="font-serif text-lg">
          <Rich>{item.earns}</Rich>
        </dd>
      </div>
    </dl>
    <p className="mt-3 max-w-[65ch] pl-7 text-pencil">
      <Rich>{item.reason}</Rich>
    </p>
  </li>
);

export const Mistakes: React.FC = () => {
  const [paper, setPaper] = useState<Paper | 0>(0);
  const [search, setSearch] = useState('');

  const found = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MISTAKES.filter(
      (m) =>
        (!paper || m.paper === paper || m.also === paper) &&
        [m.title, m.topic, m.wrote, m.earns, m.reason].some((text) => text.toLowerCase().includes(query))
    );
  }, [paper, search]);

  return (
    <div>
      <PageHeader title="Common mistakes">
        {MISTAKES.length} slips that cost marks, each with what to write in its place. Read the ones for your next
        paper the night before.
      </PageHeader>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <Choice
          label="Paper"
          value={paper}
          onChange={setPaper}
          options={[{ value: 0 as Paper | 0, label: 'All' }, ...PAPER_NUMBERS.map((p) => ({ value: p as Paper | 0, label: `Paper ${p}` }))]}
        />
        <SearchField className="w-full sm:w-72" label="Search mistakes" value={search} onChange={setSearch} placeholder="Constant, tail" />
      </div>
      <p role="status" className="sr-only">
        {found.length} of {MISTAKES.length} mistakes shown
      </p>
      <Sheet>
        {found.length === 0 ? (
          <div className="py-6">
            <p>
              Nothing matches “{search.trim()}”{paper !== 0 && ` in Paper ${paper}`}. Try a topic.
            </p>
            <Button
              className="mt-4"
              onClick={() => {
                setSearch('');
                setPaper(0);
              }}
            >
              Show all mistakes
            </Button>
          </div>
        ) : (
          <div className="space-y-12">
            {PAPER_NUMBERS.map((number) => {
              const items = found.filter((m) => m.paper === number);
              if (items.length === 0) return null;
              return (
                <section key={number}>
                  <h2 className="border-b-2 border-ink pb-2 text-xl font-semibold tracking-tight">
                    {paper && number !== paper ? `Also in Paper ${number}` : `Paper ${number}: ${PAPERS[number]}`}
                  </h2>
                  <div className="divide-y divide-rule">
                    {[...new Set(items.map((m) => m.topic))].map((topic) => (
                      <div key={topic} className="grid gap-x-8 gap-y-4 py-7 lg:grid-cols-[11rem_minmax(0,1fr)]">
                        <h3 className="text-pencil">{topic}</h3>
                        <ul className="divide-y divide-rule">
                          {items
                            .filter((m) => m.topic === topic)
                            .map((item) => (
                              <Entry key={item.id} item={item} />
                            ))}
                        </ul>
                      </div>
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
