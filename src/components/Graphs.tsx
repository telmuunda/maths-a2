import React, { lazy, Suspense } from 'react';
import { PageHeader, Select } from './ui';

const GRAPHS = [
  { id: 'transformations', name: 'Transformations', View: lazy(() => import('./graphs/Transformations').then((m) => ({ default: m.Transformations }))) },
  { id: 'trapezium', name: 'Trapezium rule', View: lazy(() => import('./graphs/Trapezium').then((m) => ({ default: m.Trapezium }))) },
  { id: 'modulus', name: 'Modulus', View: lazy(() => import('./graphs/Modulus').then((m) => ({ default: m.Modulus }))) },
  { id: 'harmonic', name: 'R cos(θ − α)', View: lazy(() => import('./graphs/Harmonic').then((m) => ({ default: m.Harmonic }))) },
  { id: 'iteration', name: 'Iteration', View: lazy(() => import('./graphs/Iteration').then((m) => ({ default: m.Iteration }))) },
  { id: 'argand', name: 'Argand diagram', View: lazy(() => import('./graphs/Argand').then((m) => ({ default: m.Argand }))) },
  { id: 'differential', name: 'Differential equations', View: lazy(() => import('./graphs/SlopeField').then((m) => ({ default: m.SlopeField }))) },
  { id: 'lines', name: 'Lines in 3D', View: lazy(() => import('./graphs/Lines').then((m) => ({ default: m.Lines }))) },
  { id: 'plane', name: 'Rough plane', View: lazy(() => import('./graphs/RoughPlane').then((m) => ({ default: m.RoughPlane }))) },
  { id: 'distributions', name: 'Distributions', View: lazy(() => import('./graphs/Distributions').then((m) => ({ default: m.Distributions }))) },
];

export const Graphs: React.FC<{ selected?: string }> = ({ selected }) => {
  const active = GRAPHS.find((g) => g.id === selected) ?? GRAPHS[0];
  return (
    <div>
      <PageHeader title="Graphs">
        Change one number at a time and watch what it does. Use these to check a sketch, or to see why a method works.
      </PageHeader>
      <Select
        className="mb-5 sm:hidden"
        label="Graph"
        value={active.id}
        onChange={(id) => {
          window.location.hash = `#/graphs/${id}`;
        }}
        options={GRAPHS.map((g) => ({ value: g.id, label: g.name }))}
      />
      <nav aria-label="Graphs" className="mb-5 hidden flex-wrap gap-x-5 border-b border-edge sm:flex">
        {GRAPHS.map((g) => (
          <a
            key={g.id}
            href={`#/graphs/${g.id}`}
            aria-current={g.id === active.id ? 'page' : undefined}
            className={`-mb-px flex min-h-11 items-center border-b-[3px] ${
              g.id === active.id ? 'border-ink font-semibold' : 'border-transparent text-pencil hover:text-pen'
            }`}
          >
            {g.name}
          </a>
        ))}
      </nav>
      <Suspense fallback={<p className="py-16 text-pencil">Loading graph…</p>}>
        <active.View />
      </Suspense>
    </div>
  );
};
