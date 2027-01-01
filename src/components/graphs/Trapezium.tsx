import React, { useState } from 'react';
import { INK } from '../../utils/canvas';
import { createPlot, type Point, show, useDrawing } from '../../utils/plot';
import { MathTex } from '../MathTex';
import { Note, Readouts, Select, SimCanvas, SimLayout, Slider } from '../ui';

const W = 640;
const H = 420;

const CURVES = {
  up: { name: '√(1 + 2ˣ)', f: (x: number) => Math.sqrt(1 + 2 ** x), from: 0, to: 3, x: [-0.4, 3.4], y: [-0.5, 3.6] },
  down: { name: '3 ln(1 + x)', f: (x: number) => (x > -1 ? 3 * Math.log(1 + x) : NaN), from: 0, to: 4, x: [-0.5, 4.5], y: [-0.7, 5.3] },
  both: { name: '2 + sin 2x', f: (x: number) => 2 + Math.sin(2 * x), from: 0, to: 3, x: [-0.4, 3.4], y: [-0.5, 3.6] },
} as const;
type CurveId = keyof typeof CURVES;

const trapezium = (f: (x: number) => number, from: number, to: number, n: number) => {
  const h = (to - from) / n;
  let sum = (f(from) + f(to)) / 2;
  for (let i = 1; i < n; i++) sum += f(from + i * h);
  return sum * h;
};

export const Trapezium: React.FC = () => {
  const [id, setId] = useState<CurveId>('up');
  const [n, setN] = useState(3);
  const { f, from, to, x, y } = CURVES[id];
  const h = (to - from) / n;
  const tops = Array.from({ length: n + 1 }, (_, i): Point => [from + i * h, f(from + i * h)]);
  const estimate = trapezium(f, from, to, n);
  const area = trapezium(f, from, to, 20000);

  const ref = useDrawing(W, H, (view) => {
    const plot = createPlot(view, { width: W, height: H, x: [...x], y: [...y] });
    plot.axes();
    for (let i = 0; i < n; i++) {
      const [[x0, y0], [x1, y1]] = [tops[i], tops[i + 1]];
      plot.shade(x0, x1, INK.opposing, (t) => y0 + ((y1 - y0) * (t - x0)) / h);
    }
    for (const [px, py] of tops) plot.line([[px, 0], [px, py]], INK.opposing, { width: 1.25 });
    plot.curve(f, INK.velocity);
    plot.line(tops, INK.opposing, { width: 1.5 });
    for (const [px, py] of tops) plot.dot(px, py, INK.opposing, 3.5);
  }, [id, n]);

  return (
    <SimLayout
      title="Trapezium rule"
      intro="The red trapezia estimate the area under the blue curve. Add intervals and watch the error shrink."
      stage={<SimCanvas ref={ref} width={W} height={H} label={`The curve ${CURVES[id].name} with ${n} trapezia under it. The estimate is ${show(estimate, 3)}.`} />}
      readouts={
        <Readouts
          items={[
            { label: 'Estimate', value: show(estimate, 3), swatch: INK.opposing },
            { label: 'Area', value: show(area, 3), swatch: INK.velocity },
            { label: 'The estimate is', value: estimate > area ? 'too big' : 'too small' },
            { label: <>Width <MathTex math="h" /></>, value: show(h, 3) },
          ]}
        />
      }
      controls={
        <>
          <Select
            label="Curve"
            value={id}
            onChange={(value) => setId(value as CurveId)}
            options={Object.entries(CURVES).map(([value, { name }]) => ({ value, label: name }))}
          />
          <Slider label="Intervals" display={`${n}`} min={1} max={12} step={1} value={n} onChange={setN} />
          <p className="text-sm text-pencil">{n + 1} values of y are needed.</p>
        </>
      }
      notes={
        <>
          <Note title="The formula">
            <MathTex block math="\tfrac12h\{y_0+2(y_1+\cdots+y_{n-1})+y_n\}" />
            <p className="text-pencil">It is not printed in MF19. The middle values are doubled because two trapezia share each one.</p>
          </Note>
          <Note title="Too big or too small?">
            <p className="text-pencil">
              If the curve bends upwards, each chord is above it and the estimate is too big. If it bends downwards, the
              estimate is too small. If it does both, you cannot tell without more working.
            </p>
          </Note>
        </>
      }
    />
  );
};
