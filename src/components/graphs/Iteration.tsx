import React, { useState } from 'react';
import { INK } from '../../utils/canvas';
import { createPlot, Point, show, useDrawing } from '../../utils/plot';
import { MathTex } from '../MathTex';
import { Button, Note, Readouts, Select, SimCanvas, SimLayout, Slider } from '../ui';

const W = 600;
const H = 480;

const FORMULAE = [
  { id: 'atan', text: 'tan⁻¹(2 ÷ x)', tex: '\\tan^{-1}\\!\\left(\\dfrac{2}{x_n}\\right)', f: (x: number) => Math.atan(2 / x), root: 1.07687, x: [0, 2.5], y: [0, 2], start: 0.5, min: 0.2, max: 2.4 },
  { id: 'sin', text: '2 sin x', tex: '2\\sin x_n', f: (x: number) => 2 * Math.sin(x), root: 1.89549, x: [0, 3], y: [0, 2.4], start: 1, min: 0.2, max: 2.9 },
  { id: 'log', text: '2 + ln x', tex: '2+\\ln x_n', f: (x: number) => 2 + Math.log(x), root: 3.14619, x: [0, 4.5], y: [0, 3.6], start: 0.6, min: 0.3, max: 4.4 },
  { id: 'cube', text: '(x³ + 1) ÷ 3', tex: '\\dfrac{x_n^3+1}{3}', f: (x: number) => (x ** 3 + 1) / 3, root: 0.3473, x: [0, 2], y: [0, 2], start: 1.5, min: 0, max: 1.9 },
  { id: 'bad', text: '4 − x²', tex: '4-x_n^2', f: (x: number) => 4 - x * x, root: 1.56155, x: [-4, 3], y: [-4, 4.5], start: 1.5, min: 0, max: 2 },
] as const;

export const Iteration: React.FC = () => {
  const [id, setId] = useState<string>('atan');
  const [start, setStart] = useState<number>(0.5);
  const [steps, setSteps] = useState(4);
  const current = FORMULAE.find((option) => option.id === id) ?? FORMULAE[0];
  const { f, root } = current;

  const terms = [start];
  for (let i = 0; i < steps; i++) terms.push(f(terms[i]));
  const gradient = (f(root + 1e-5) - f(root - 1e-5)) / 2e-5;
  const last = terms[terms.length - 1];
  const settled = Math.abs(last - f(last)) < 0.00005;

  const ref = useDrawing(W, H, (view) => {
    const pad = (current.x[1] - current.x[0]) * 0.07;
    const plot = createPlot(view, {
      width: W, height: H,
      x: [current.x[0] - pad, current.x[1]],
      y: [current.y[0] - (current.y[1] - current.y[0]) * 0.08, current.y[1]],
      stepX: id === 'bad' ? 1 : 0.5,
      stepY: id === 'bad' ? 1 : 0.5,
    });
    plot.axes();
    plot.line([[-10, -10], [10, 10]], INK.pencil, { width: 1.5 });
    plot.curve((x) => (id !== 'bad' && x <= 0.001 ? NaN : f(x)), INK.velocity);
    const web: Point[] = [[start, 0]];
    for (let i = 0; i < steps; i++) web.push([terms[i], terms[i + 1]], [terms[i + 1], terms[i + 1]]);
    plot.line(web.filter((p) => p.every((v) => Math.abs(v) < 1e4)), INK.opposing, { width: 1.5 });
    plot.dot(start, 0, INK.opposing);
    plot.label('x₁', start, 0, { dy: -14, dx: 6, color: INK.opposing });
    plot.dot(root, root);
    plot.label('α', root, root, { dx: 10, dy: 12 });
  }, [id, start, steps]);

  return (
    <SimLayout
      title="Iteration"
      intro="Go up to the curve, across to y = x, and repeat. The path closes in on the root only if the curve is not too steep there."
      stage={<SimCanvas ref={ref} width={W} height={H} label={`Cobweb diagram for the iteration x = ${current.text}, starting at ${start}. After ${steps} steps the value is ${show(last, 4)}.`} />}
      actions={
        <>
          <Button variant="primary" disabled={steps >= 20} onClick={() => setSteps(steps + 1)}>Next step</Button>
          <Button onClick={() => setSteps(0)}>Start again</Button>
        </>
      }
      readouts={
        <div className="space-y-4">
          <Readouts
            items={[
              { label: <>Root <MathTex math="\alpha" /></>, value: show(root, 4) },
              { label: <>Gradient <MathTex math="F'(\alpha)" /></>, value: show(gradient, 3), swatch: INK.velocity },
              { label: 'So it', value: Math.abs(gradient) < 1 ? 'converges near α' : 'moves away from α' },
              { label: 'Now', value: settled ? 'Settled to 4 d.p.' : 'Still moving' },
            ]}
          />
          <ol className="flex flex-wrap gap-x-5 gap-y-1 font-serif tabular-nums" aria-label="Terms">
            {terms.map((x, i) => (
              <li key={i}>
                <span className="text-pencil">{i + 1}:</span> {Math.abs(x) < 1e5 ? show(x, 4) : 'too large'}
              </li>
            ))}
          </ol>
        </div>
      }
      controls={
        <>
          <Select
            label="Iterative formula, F(x)"
            value={id}
            onChange={(next) => {
              const option = FORMULAE.find((o) => o.id === next) ?? FORMULAE[0];
              setId(next);
              setStart(option.start);
              setSteps(4);
            }}
            options={FORMULAE.map((option) => ({ value: option.id, label: option.text }))}
          />
          <p className="text-lg"><MathTex math={`x_{n+1}=${current.tex}`} /></p>
          <Slider label={<>First value <MathTex math="x_1" /></>} display={show(start)} min={current.min} max={current.max} step={0.05} value={start} onChange={setStart} />
          <Slider label="Steps" display={String(steps)} min={0} max={20} step={1} value={steps} onChange={setSteps} />
        </>
      }
      notes={
        <>
          <Note title="The limit solves the equation">
            <MathTex block math="\alpha=F(\alpha)" />
            <p className="text-pencil">To find the equation that α satisfies, write α for both <MathTex math="x_n" /> and <MathTex math="x_{n+1}" />.</p>
          </Note>
          <Note title="Staircase or cobweb">
            <p className="text-pencil">
              A positive gradient at α gives a staircase from one side. A negative gradient gives a cobweb that lands on
              alternate sides, so the root is always between two neighbouring terms.
            </p>
          </Note>
        </>
      }
    />
  );
};
