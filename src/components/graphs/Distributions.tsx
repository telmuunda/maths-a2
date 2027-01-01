import React, { useState } from 'react';
import { INK } from '../../utils/canvas';
import { createPlot, show, useDrawing } from '../../utils/plot';
import { binomialPmf, normalPdf, phi, poissonPmf } from '../../utils/stats';
import { MathTex } from '../MathTex';
import { Check, Choice, Note, Readouts, SimCanvas, SimLayout, Slider } from '../ui';

const W = 640;
const H = 400;

export const Distributions: React.FC = () => {
  const [kind, setKind] = useState<'binomial' | 'poisson'>('binomial');
  const [n, setN] = useState(20);
  const [p, setP] = useState(0.3);
  const [lambda, setLambda] = useState(6.5);
  const [tail, setTail] = useState<'upper' | 'lower'>('upper');
  const [level, setLevel] = useState(5);
  const [curve, setCurve] = useState(true);

  const binomial = kind === 'binomial';
  const mean = binomial ? n * p : lambda;
  const variance = binomial ? n * p * (1 - p) : lambda;
  const sd = Math.sqrt(variance);
  const top = binomial ? n : Math.ceil(lambda + 7 * Math.sqrt(lambda) + 6);
  const pmf = binomial ? binomialPmf(n, p) : poissonPmf(lambda, top);

  // Take results from the end of the tail for as long as their total stays within the level
  const order = tail === 'upper' ? pmf.map((_, r) => top - r) : pmf.map((_, r) => r);
  let size = 0;
  let edge: number | null = null;
  for (const r of order) {
    if (size + pmf[r] > level / 100) break;
    size += pmf[r];
    edge = r;
  }
  const critical = (r: number) => edge !== null && (tail === 'upper' ? r >= edge : r <= edge);
  const correction = edge === null ? NaN : edge + (tail === 'upper' ? -0.5 : 0.5);
  const approximate = tail === 'upper' ? 1 - phi((correction - mean) / sd) : phi((correction - mean) / sd);
  const suitable = binomial ? mean > 5 && n * (1 - p) > 5 : lambda > 15;

  const ref = useDrawing(W, H, (view) => {
    const from = Math.max(-1, Math.floor(mean - 4.5 * sd) - 1);
    const to = Math.min(top + 1, Math.ceil(mean + 4.5 * sd) + 1);
    const peak = Math.max(...pmf, normalPdf(mean, mean, sd));
    const step = peak > 0.4 ? 0.2 : peak > 0.16 ? 0.1 : peak > 0.08 ? 0.05 : 0.02;
    const pad = (to - from) * 0.07;
    const plot = createPlot(view, {
      width: W, height: H, x: [from - pad, to], y: [-peak * 0.12, peak * 1.15],
      stepX: to - from > 30 ? 5 : to - from > 14 ? 2 : 1, stepY: step, labelX: 'r', labelY: from < 0 ? 'P(X = r)' : '',
    });
    const { ctx } = view;
    pmf.forEach((height, r) => {
      if (r < from || r > to) return;
      const left = plot.X(r - 0.5);
      ctx.fillStyle = critical(r) ? INK.opposing : INK.shade;
      ctx.strokeStyle = INK.pencil;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.rect(left, plot.Y(height), plot.X(r + 0.5) - left, plot.Y(0) - plot.Y(height));
      ctx.fill();
      ctx.stroke();
    });
    if (curve) plot.curve((x) => normalPdf(x, mean, sd), INK.velocity);
    plot.axes();
  }, [kind, n, p, lambda, tail, level, curve]);

  return (
    <SimLayout
      title="Distributions and critical regions"
      intro="The red bars are the critical region: the most extreme results whose total probability does not go over the significance level."
      stage={<SimCanvas ref={ref} width={W} height={H} label={`Bar chart of a ${kind} distribution with mean ${show(mean)}. ${edge === null ? 'There is no critical region.' : `The critical region is X ${tail === 'upper' ? 'at least' : 'at most'} ${edge}.`}`} />}
      actions={
        <>
          <Choice label="Distribution" hideLabel value={kind} onChange={setKind} options={[{ value: 'binomial', label: 'Binomial' }, { value: 'poisson', label: 'Poisson' }]} />
          <Check label="Normal curve" checked={curve} onChange={setCurve} swatch={INK.velocity} />
        </>
      }
      readouts={
        <Readouts
          items={[
            { label: 'Mean', value: show(mean) },
            { label: 'Variance', value: show(variance) },
            { label: 'Critical region', value: edge === null ? 'None' : `X ${tail === 'upper' ? '≥' : '≤'} ${edge}`, swatch: INK.opposing },
            { label: 'P(Type I error)', value: show(size, 4) },
            { label: 'Normal approximation', value: edge === null ? 'None' : show(approximate, 4), swatch: INK.velocity },
            { label: 'Approximation is', value: suitable ? 'suitable' : 'not suitable' },
          ]}
        />
      }
      controls={
        <>
          {binomial ? (
            <>
              <Slider label={<MathTex math="n" />} display={String(n)} min={5} max={80} step={1} value={n} onChange={setN} />
              <Slider label={<MathTex math="p" />} display={show(p)} min={0.05} max={0.95} step={0.05} value={p} onChange={setP} />
            </>
          ) : (
            <Slider label={<MathTex math="\lambda" />} display={show(lambda, 1)} min={0.5} max={40} step={0.5} value={lambda} onChange={setLambda} />
          )}
          <Choice label="Tail" value={tail} onChange={setTail} options={[{ value: 'lower', label: 'Lower' }, { value: 'upper', label: 'Upper' }]} />
          <Choice label="Level" value={level} onChange={setLevel} options={[1, 2.5, 5, 10].map((v) => ({ value: v, label: `${v}%` }))} />
        </>
      }
      notes={
        <>
          <Note title="Why P(Type I error) is below the level">
            <p className="text-pencil">
              Each bar is all in or all out. The next one would take the total over the level, so the actual probability is
              usually smaller.
            </p>
          </Note>
          <Note title="The continuity correction">
            <p className="text-pencil">
              Each bar is one unit wide, centred on a whole number. To include the bar at 10, the area under the curve must
              start at 9.5.
            </p>
          </Note>
        </>
      }
    />
  );
};
