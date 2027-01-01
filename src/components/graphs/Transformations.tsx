import React, { useState } from 'react';
import { INK } from '../../utils/canvas';
import { createPlot, show, useDrawing } from '../../utils/plot';
import { MathTex } from '../MathTex';
import { Note, Readouts, Select, SimCanvas, SimLayout, Slider } from '../ui';

const W = 640;
const H = 480;

/** Each curve has one marked point, so its journey can be followed. */
const CURVES = {
  cubic: { name: 'x³ − 3x', f: (x: number) => x ** 3 - 3 * x, point: [-1, 2] },
  square: { name: 'x²', f: (x: number) => x * x, point: [1, 1] },
  root: { name: '√x', f: (x: number) => (x < 0 ? NaN : Math.sqrt(x)), point: [1, 1] },
  sine: { name: 'sin x', f: Math.sin, point: [Math.PI / 2, 1] },
} as const;
type CurveId = keyof typeof CURVES;

const signed = (n: number) => (n === 0 ? '' : n < 0 ? `${n}` : `+${n}`);
const factor = (n: number) => (n === 1 ? '' : n === -1 ? '-' : `${n}`);

export const Transformations: React.FC = () => {
  const [id, setId] = useState<CurveId>('cubic');
  const [a, setA] = useState(1);
  const [b, setB] = useState(1);
  const [c, setC] = useState(2);
  const [d, setD] = useState(1);
  const { f, point } = CURVES[id];
  const g = (x: number) => a * f(b * (x - c)) + d;
  const image = [point[0] / b + c, a * point[1] + d];

  const ref = useDrawing(W, H, (view) => {
    const plot = createPlot(view, { width: W, height: H, x: [-8, 8], y: [-6, 6] });
    plot.axes();
    plot.curve(f, INK.pencil, { width: 1.75, dash: [6, 5] });
    plot.curve(g, INK.velocity);
    plot.dot(point[0], point[1], INK.pencil);
    plot.dot(image[0], image[1], INK.opposing);
  }, [id, a, b, c, d]);

  // Zero would flatten the curve, so the two factors step over it
  const scale = (set: (n: number) => void, old: number) => (n: number) => set(n === 0 ? (old > 0 ? -0.5 : 0.5) : n);
  const inside = c === 0 ? `${factor(b)}x` : b === 1 ? `x${signed(-c)}` : `${factor(b)}(x${signed(-c)})`;
  const equation = `y=${factor(a)}f\\big(${inside}\\big)${signed(d)}`;
  const pair = ([x, y]: readonly number[]) => `(${show(x)}, ${show(y)})`;

  return (
    <SimLayout
      title="Transformations of graphs"
      intro="The dashed curve is y = f(x). The blue curve is what the four numbers turn it into."
      stage={
        <SimCanvas ref={ref} width={W} height={H} label={`The curve ${CURVES[id].name} and its image. The marked point moves from ${pair(point)} to ${pair(image)}.`} />
      }
      readouts={
        <Readouts
          items={[
            { label: 'Equation', value: <MathTex math={equation} />, swatch: INK.velocity },
            { label: 'Marked point', value: pair(point), swatch: INK.pencil },
            { label: 'Its image', value: pair(image), swatch: INK.opposing },
          ]}
        />
      }
      controls={
        <>
          <Select
            label="f(x)"
            value={id}
            onChange={(value) => setId(value as CurveId)}
            options={Object.entries(CURVES).map(([value, { name }]) => ({ value, label: name }))}
          />
          <p className="font-semibold"><MathTex math="y=a\,f\big(b(x-c)\big)+d" /></p>
          <Slider label={<><MathTex math="a" />, vertical stretch</>} display={show(a, 1)} min={-3} max={3} step={0.5} value={a} onChange={scale(setA, a)} />
          <Slider label={<><MathTex math="b" />, horizontal stretch by <MathTex math="\tfrac1b" /></>} display={show(b, 1)} min={-3} max={3} step={0.5} value={b} onChange={scale(setB, b)} />
          <Slider label={<><MathTex math="c" />, move right</>} display={show(c, 0)} min={-5} max={5} step={1} value={c} onChange={setC} />
          <Slider label={<><MathTex math="d" />, move up</>} display={show(d, 0)} min={-5} max={5} step={1} value={d} onChange={setD} />
        </>
      }
      notes={
        <>
          <Note title="Inside works backwards">
            <p className="text-pencil">
              Numbers inside the bracket change <MathTex math="x" /> the opposite way: <MathTex math="f(2x)" /> is half as wide,
              and <MathTex math="f(x-2)" /> moves right.
            </p>
          </Note>
          <Note title="Negative factors reflect">
            <p className="text-pencil">
              <MathTex math="a=-1" /> reflects in the <MathTex math="x" />-axis and <MathTex math="b=-1" /> reflects in
              the <MathTex math="y" />-axis, before the translation.
            </p>
          </Note>
        </>
      }
    />
  );
};
