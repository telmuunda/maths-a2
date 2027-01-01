import React, { useState } from 'react';
import { INK } from '../../utils/canvas';
import { createPlot, show, useDrawing } from '../../utils/plot';
import { MathTex } from '../MathTex';
import { Note, Readouts, SimCanvas, SimLayout, Slider } from '../ui';

const W = 640;
const H = 440;
const X: [number, number] = [-8, 8];

export const Modulus: React.FC = () => {
  const [a, setA] = useState(2);
  const [b, setB] = useState(-5);
  const [c, setC] = useState(1);
  const [d, setD] = useState(1);
  const f = (x: number) => Math.abs(a * x + b);
  const g = (x: number) => Math.abs(c * x + d);

  // ax + b = cx + d, and ax + b = -(cx + d)
  const roots = [a !== c ? (d - b) / (a - c) : NaN, a !== -c ? (-d - b) / (a + c) : NaN]
    .filter(Number.isFinite)
    .sort((p, q) => p - q)
    .filter((x, i, all) => i === 0 || x - all[i - 1] > 1e-9);

  // Test one point in each region between the critical values
  const edges = [-Infinity, ...roots, Infinity];
  const regions = edges.slice(0, -1).flatMap((from, i) => {
    const to = edges[i + 1];
    const middle = from === -Infinity ? (to === Infinity ? 0.123 : to - 1) : to === Infinity ? from + 1 : (from + to) / 2;
    return f(middle) < g(middle) - 1e-9 ? [{ from, to }] : [];
  });
  const solution =
    regions
      .map(({ from, to }) =>
        from === -Infinity ? (to === Infinity ? 'all x' : `x < ${show(to)}`) : to === Infinity ? `x > ${show(from)}` : `${show(from)} < x < ${show(to)}`
      )
      .join(' or ') || 'no values';

  const ref = useDrawing(W, H, (view) => {
    const plot = createPlot(view, { width: W, height: H, x: X, y: [-1.5, 9.5] });
    for (const { from, to } of regions) plot.shade(from, to, INK.resultant);
    plot.axes();
    plot.curve(g, INK.opposing);
    plot.curve(f, INK.velocity);
    for (const x of roots) {
      plot.line([[x, 0], [x, f(x)]], INK.pencil, { width: 1, dash: [4, 4] });
      plot.dot(x, f(x));
    }
  }, [a, b, c, d]);

  const linear = (m: number, n: number) => `${m === 1 ? '' : m === -1 ? '-' : m}${m === 0 ? '' : 'x'}${n === 0 && m !== 0 ? '' : n < 0 ? n : `${m === 0 ? '' : '+'}${n}`}`.replace(/^0/, '');
  const slider = (label: string, value: number, set: (v: number) => void, range: number) => (
    <Slider label={<MathTex math={label} />} display={show(value, 0)} min={-range} max={range} step={1} value={value} onChange={set} />
  );

  return (
    <SimLayout
      title="Modulus graphs and inequalities"
      intro="The shaded strip is where the blue graph is below the red one. Its edges are the critical values."
      stage={<SimCanvas ref={ref} width={W} height={H} label={`Two V-shaped modulus graphs. The first is below the second for ${solution}.`} />}
      readouts={
        <Readouts
          items={[
            { label: <MathTex math={`y=|${linear(a, b) || '0'}|`} />, value: 'Blue', swatch: INK.velocity },
            { label: <MathTex math={`y=|${linear(c, d) || '0'}|`} />, value: 'Red', swatch: INK.opposing },
            { label: 'Critical values', value: roots.map((x) => show(x)).join(', ') || 'None' },
            { label: 'Blue below red', value: solution, swatch: INK.resultant },
          ]}
        />
      }
      controls={
        <>
          <p className="font-semibold"><MathTex math="y=|ax+b|" /></p>
          {slider('a', a, setA, 4)}
          {slider('b', b, setB, 8)}
          <p className="pt-2 font-semibold"><MathTex math="y=|cx+d|" /></p>
          {slider('c', c, setC, 4)}
          {slider('d', d, setD, 8)}
        </>
      }
      notes={
        <>
          <Note title="Why there are two critical values">
            <MathTex block math="|ax+b|=|cx+d|\iff ax+b=\pm(cx+d)" />
            <p className="text-pencil">Each sign gives one linear equation. Squaring both sides finds both at once.</p>
          </Note>
          <Note title="When there is only one">
            <p className="text-pencil">
              Set <MathTex math="a=c" />. The arms are parallel, one of the equations has no solution, and the region has one
              edge.
            </p>
          </Note>
        </>
      }
    />
  );
};
