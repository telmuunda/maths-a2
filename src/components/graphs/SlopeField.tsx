import React, { useState } from 'react';
import { INK } from '../../utils/canvas';
import { createPlot, Point, pointerAt, show, useDrawing } from '../../utils/plot';
import { MathTex } from '../MathTex';
import { Note, Readouts, Select, SimCanvas, SimLayout, Slider } from '../ui';

const W = 640;
const H = 480;
const RANGE = { x: [-4, 4] as [number, number], y: [-3, 3] as [number, number] };

const EQUATIONS = [
  { id: 'growth', text: 'dy/dx = y', tex: '\\dfrac{dy}{dx}=y', general: 'y=Ae^x', f: (_: number, y: number) => y, constant: (x: number, y: number) => ({ name: 'A', value: y * Math.exp(-x) }) },
  { id: 'xy', text: 'dy/dx = −xy', tex: '\\dfrac{dy}{dx}=-xy', general: 'y=Ae^{-\\frac12x^2}', f: (x: number, y: number) => -x * y, constant: (x: number, y: number) => ({ name: 'A', value: y * Math.exp((x * x) / 2) }) },
  { id: 'circle', text: 'dy/dx = −x ÷ y', tex: '\\dfrac{dy}{dx}=-\\dfrac xy', general: 'x^2+y^2=k', f: (x: number, y: number) => -x / y, constant: (x: number, y: number) => ({ name: 'k', value: x * x + y * y }) },
  { id: 'logistic', text: 'dy/dx = y(2 − y)', tex: '\\dfrac{dy}{dx}=y(2-y)', general: 'y=\\dfrac{2}{1+Be^{-2x}}', f: (_: number, y: number) => y * (2 - y), constant: (x: number, y: number) => ({ name: 'B', value: y === 0 ? NaN : (2 / y - 1) * Math.exp(2 * x) }) },
];

/** Follows the solution through a point in both directions (fourth-order Runge-Kutta). */
function solve(f: (x: number, y: number) => number, [x0, y0]: Point): Point[] {
  const run = (h: number) => {
    const points: Point[] = [];
    let [x, y] = [x0, y0];
    while (Math.abs(x + h) <= 4.05 && Math.abs(y) < 8) {
      const k1 = f(x, y);
      const k2 = f(x + h / 2, y + (h / 2) * k1);
      const k3 = f(x + h / 2, y + (h / 2) * k2);
      const k4 = f(x + h, y + h * k3);
      const next = y + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
      // −x/y is not defined on y = 0, so a solution stops there
      if (!Number.isFinite(next) || (Math.abs(k4) > 60 && Math.abs(next - y) > 0.02) || (y0 !== 0 && next * y0 < 0)) break;
      [x, y] = [x + h, next];
      points.push([x, y]);
    }
    return points;
  };
  return [...run(-0.004).reverse(), [x0, y0], ...run(0.004)];
}

export const SlopeField: React.FC = () => {
  const [id, setId] = useState('xy');
  const [start, setStart] = useState<Point>([0, 2]);
  const equation = EQUATIONS.find((e) => e.id === id) ?? EQUATIONS[0];
  const slope = equation.f(...start);
  const constant = equation.constant(...start);

  const ref = useDrawing(W, H, (view) => {
    const plot = createPlot(view, { width: W, height: H, ...RANGE });
    plot.axes();
    for (let x = -3.8; x <= 3.9; x += 0.4) {
      for (let y = -2.8; y <= 2.9; y += 0.4) {
        const t = Math.atan(equation.f(x, y));
        const [dx, dy] = [0.13 * Math.cos(t), 0.13 * Math.sin(t)];
        plot.line([[x - dx, y - dy], [x + dx, y + dy]], INK.pencil, { width: 1.25 });
      }
    }
    plot.line(solve(equation.f, start), INK.velocity, { width: 2.75 });
    plot.dot(...start, INK.opposing, 6);
  }, [id, start]);

  const place = (x: number, y: number) =>
    setStart([Math.round(Math.min(3.8, Math.max(-3.8, x)) * 10) / 10, Math.round(Math.min(2.8, Math.max(-2.8, y)) * 10) / 10]);

  return (
    <SimLayout
      title="Differential equations"
      intro="Each short line has the gradient that the equation gives at that point. Click anywhere to draw the solution through it."
      stage={
        <SimCanvas
          ref={ref}
          width={W}
          height={H}
          className="cursor-crosshair"
          label={`Slope field for ${equation.text}, with the solution through (${start.join(', ')}).`}
          onPointerDown={(e) => place(...pointerAt(e, RANGE))}
        />
      }
      readouts={
        <Readouts
          items={[
            { label: 'Starting point', value: `(${show(start[0], 1)}, ${show(start[1], 1)})`, swatch: INK.opposing },
            { label: 'Gradient there', value: Number.isFinite(slope) ? show(slope) : 'Not defined' },
            { label: <>Constant <MathTex math={constant.name} /></>, value: Number.isFinite(constant.value) ? show(constant.value, 3) : 'None: y = 0', swatch: INK.velocity },
          ]}
        />
      }
      controls={
        <>
          <Select label="Equation" value={id} onChange={setId} options={EQUATIONS.map((e) => ({ value: e.id, label: e.text }))} />
          <div className="space-y-3 py-2">
            <MathTex block math={`\\displaystyle ${equation.tex}`} />
            <p className="text-sm text-pencil">General solution</p>
            <MathTex block math={equation.general} className="text-lg" />
          </div>
          <Slider label={<>Start at <MathTex math="x" /></>} display={show(start[0], 1)} min={-3.8} max={3.8} step={0.1} value={start[0]} onChange={(x) => place(x, start[1])} />
          <Slider label={<>Start at <MathTex math="y" /></>} display={show(start[1], 1)} min={-2.8} max={2.8} step={0.1} value={start[1]} onChange={(y) => place(start[0], y)} />
        </>
      }
      notes={
        <>
          <Note title="One equation, many curves">
            <p className="text-pencil">
              The general solution is the whole family. The given values of <MathTex math="x" /> and <MathTex math="y" /> pick out one curve by fixing the
              constant.
            </p>
          </Note>
          <Note title="Long-term behaviour">
            <p className="text-pencil">
              For <MathTex math="y(2-y)" />, every curve that starts above zero levels off at 2. Population questions ask for exactly this limit.
            </p>
          </Note>
        </>
      }
    />
  );
};
