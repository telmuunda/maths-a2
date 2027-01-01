import React, { useState } from 'react';
import { INK } from '../../utils/canvas';
import { createPlot, show, useDrawing } from '../../utils/plot';
import { MathTex } from '../MathTex';
import { Check, Note, Readouts, SimCanvas, SimLayout, Slider } from '../ui';

const W = 640;
const H = 400;
const RAD = Math.PI / 180;

export const Harmonic: React.FC = () => {
  const [a, setA] = useState(3);
  const [b, setB] = useState(2);
  const [k, setK] = useState(1.5);
  const [parts, setParts] = useState(true);

  const R = Math.hypot(a, b);
  const alpha = Math.atan2(b, a) / RAD;
  const f = (t: number) => a * Math.cos(t * RAD) + b * Math.sin(t * RAD);
  const offset = Math.acos(k / R) / RAD;
  const solutions = Number.isNaN(offset)
    ? []
    : [...new Set([alpha + offset, alpha - offset].map((t) => Number((((t % 360) + 360) % 360).toFixed(6))))].sort((p, q) => p - q);

  const ref = useDrawing(W, H, (view) => {
    const plot = createPlot(view, {
      width: W, height: H, x: [-25, 385], y: [-8, 8], stepX: 90, stepY: 2, labelX: 'θ', tickX: (t) => `${t}°`,
    });
    plot.axes();
    if (parts) {
      plot.curve((t) => a * Math.cos(t * RAD), INK.weight, { width: 1.5, dash: [6, 5] });
      plot.curve((t) => b * Math.sin(t * RAD), INK.contact, { width: 1.5, dash: [6, 5] });
    }
    plot.line([[-25, k], [385, k]], INK.opposing, { width: 1.5 });
    plot.curve(f, INK.velocity, { width: 2.75 });
    plot.line([[alpha, 0], [alpha, R]], INK.pencil, { width: 1, dash: [4, 4] });
    plot.dot(alpha, R, INK.velocity);
    plot.label(`(α, R)`, alpha, R, { dy: -14, align: 'center', color: INK.velocity });
    for (const t of solutions) plot.dot(t, k, INK.opposing);
  }, [a, b, k, parts]);

  return (
    <SimLayout
      title="Adding a sine and a cosine"
      intro="Two waves with the same period always add up to one wave. Its height is R, and it is shifted right by α."
      stage={<SimCanvas ref={ref} width={W} height={H} label={`The graph of ${a} cos θ + ${b} sin θ, a cosine wave with amplitude ${show(R)} shifted by ${show(alpha, 1)} degrees.`} />}
      actions={<Check label="Show the two parts" checked={parts} onChange={setParts} />}
      readouts={
        <Readouts
          items={[
            { label: <MathTex math="R=\sqrt{a^2+b^2}" />, value: show(R, 3), swatch: INK.velocity },
            { label: <MathTex math="\alpha" />, value: `${show(alpha)}°` },
            { label: <MathTex math="a\cos\theta+b\sin\theta=k" />, value: solutions.length ? solutions.map((t) => `${show(t, 1)}°`).join(', ') : 'No solutions', swatch: INK.opposing },
            { label: 'Greatest and least', value: `±${show(R, 3)}` },
          ]}
        />
      }
      controls={
        <>
          <Slider label={<MathTex math="a" />} display={show(a, 1)} min={0.5} max={5} step={0.5} value={a} onChange={setA} />
          <Slider label={<MathTex math="b" />} display={show(b, 1)} min={0.5} max={5} step={0.5} value={b} onChange={setB} />
          <Slider label={<MathTex math="k" />} display={show(k, 1)} min={-7.5} max={7.5} step={0.5} value={k} onChange={setK} hint="Solutions are for 0° ≤ θ < 360°." />
        </>
      }
      notes={
        <>
          <Note title="Comparing coefficients">
            <MathTex block math="R\cos(\theta-\alpha)=R\cos\alpha\cos\theta+R\sin\alpha\sin\theta" />
            <p className="text-pencil">
              So <MathTex math="R\cos\alpha=a" /> and <MathTex math="R\sin\alpha=b" />, which give <MathTex math="\tan\alpha=\tfrac ba" />.
            </p>
          </Note>
          <Note title="When the equation has no solution">
            <p className="text-pencil">
              If <MathTex math="|k|>R" /> the red line misses the wave. This is often the last part of the question.
            </p>
          </Note>
        </>
      }
    />
  );
};
