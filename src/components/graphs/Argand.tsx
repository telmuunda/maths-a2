import React, { useRef, useState } from 'react';
import { INK } from '../../utils/canvas';
import { createPlot, pointerAt, show, useDrawing } from '../../utils/plot';
import { MathTex } from '../MathTex';
import { Choice, Note, Readouts, SimCanvas, SimLayout, Slider } from '../ui';

const W = 600;
const H = 500;
const RANGE = { x: [-6, 9] as [number, number], y: [-4.5, 8] as [number, number] };
type Locus = 'circle' | 'bisector' | 'ray';

const text = (re: number, im: number) => `${show(re, 1)} ${im < 0 ? '−' : '+'} ${show(Math.abs(im), 1)}i`;

export const Argand: React.FC = () => {
  const [locus, setLocus] = useState<Locus>('circle');
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const [radius, setRadius] = useState(2);
  const [angle, setAngle] = useState(45);
  const [z, setZ] = useState<[number, number]>([2, 1]);
  const dragging = useRef(false);

  const distance = Math.hypot(a, b);
  const argument = Math.atan2(b, a);
  const outside = distance > radius + 1e-9;
  const half = outside ? Math.asin(radius / distance) : 0;
  const fromU = Math.hypot(z[0] - a, z[1] - b);
  const fromO = Math.hypot(...z);
  const argFromU = Math.atan2(z[1] - b, z[0] - a) * (180 / Math.PI);
  const inside =
    locus === 'circle' ? fromU <= radius : locus === 'bisector' ? fromU <= fromO : Math.abs(argFromU - angle) < 2 && fromU > 0.05;

  const ref = useDrawing(W, H, (view) => {
    const plot = createPlot(view, { width: W, height: H, ...RANGE, labelX: 'Re', labelY: 'Im' });
    const { ctx } = view;
    if (locus === 'circle') {
      ctx.save();
      ctx.beginPath();
      ctx.arc(plot.X(a), plot.Y(b), plot.X(radius) - plot.X(0), 0, Math.PI * 2);
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = INK.velocity;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = INK.velocity;
      ctx.lineWidth = 2.25;
      ctx.stroke();
      ctx.restore();
      if (outside) {
        const reach = Math.sqrt(distance ** 2 - radius ** 2);
        for (const t of [argument + half, argument - half]) {
          plot.line([[0, 0], [20 * Math.cos(t), 20 * Math.sin(t)]], INK.resultant, { width: 1.5, dash: [6, 5] });
          plot.dot(reach * Math.cos(t), reach * Math.sin(t), INK.resultant);
        }
      }
      const unit = [Math.cos(argument), Math.sin(argument)];
      const far = distance + radius;
      const near = distance - radius;
      plot.line([[Math.min(near, 0) * unit[0], Math.min(near, 0) * unit[1]], [far * unit[0], far * unit[1]]], INK.weight, { width: 1.5 });
      plot.dot(far * unit[0], far * unit[1], INK.weight);
      plot.dot(near * unit[0], near * unit[1], INK.weight);
    } else if (locus === 'bisector' && distance > 0.01) {
      const [nx, ny] = [-b / distance, a / distance];
      plot.line([[0, 0], [a, b]], INK.pencil, { width: 1, dash: [4, 4] });
      plot.line([[a / 2 - 30 * nx, b / 2 - 30 * ny], [a / 2 + 30 * nx, b / 2 + 30 * ny]], INK.velocity);
    } else if (locus === 'ray') {
      const t = (angle * Math.PI) / 180;
      plot.line([[a, b], [a + 30, b]], INK.pencil, { width: 1, dash: [4, 4] });
      plot.line([[a, b], [a + 30 * Math.cos(t), b + 30 * Math.sin(t)]], INK.velocity);
    }
    plot.axes();
    plot.line([[a, b], z], INK.opposing, { width: 1.5, dash: [3, 4] });
    plot.dot(a, b);
    if (locus === 'ray') {
      // The end point is not part of the half-line
      ctx.fillStyle = INK.paper;
      ctx.beginPath();
      ctx.arc(plot.X(a), plot.Y(b), 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    plot.label('u', a, b, { dx: 10, dy: 12 });
    plot.dot(...z, INK.opposing, 6);
    plot.label('z', ...z, { dx: 10, dy: -12, color: INK.opposing });
  }, [locus, a, b, radius, angle, z]);

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const [x, y] = pointerAt(e, RANGE);
    setZ([Math.round(Math.min(8.5, Math.max(-5.5, x)) * 10) / 10, Math.round(Math.min(7.5, Math.max(-4, y)) * 10) / 10]);
  };

  return (
    <SimLayout
      title="Loci on an Argand diagram"
      intro="Drag z, or use its sliders. |z − u| is the length of the red line, and arg(z − u) is its direction."
      stage={
        <SimCanvas
          ref={ref}
          width={W}
          height={H}
          className="cursor-grab touch-pan-y active:cursor-grabbing"
          label={`Argand diagram with u = ${text(a, b)} and z = ${text(...z)}. z is ${inside ? '' : 'not '}in the locus.`}
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            move(e);
          }}
          onPointerMove={(e) => dragging.current && move(e)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        />
      }
      actions={
        <Choice
          label="Locus"
          value={locus}
          onChange={setLocus}
          options={[
            { value: 'circle', label: <MathTex math="|z-u|\le r" /> },
            { value: 'bisector', label: <MathTex math="|z-u|=|z|" /> },
            { value: 'ray', label: <MathTex math="\arg(z-u)=\theta" /> },
          ]}
        />
      }
      readouts={
        <Readouts
          items={[
            { label: <MathTex math="|z-u|" />, value: show(fromU), swatch: INK.opposing },
            ...(locus === 'bisector' ? [{ label: <MathTex math="|z|" />, value: show(fromO) }] : []),
            ...(locus === 'ray' ? [{ label: <MathTex math="\arg(z-u)" />, value: `${show(argFromU, 1)}°` }] : []),
            ...(locus === 'circle'
              ? [
                  { label: <>Least and greatest <MathTex math="|z|" /></>, value: `${show(Math.max(0, distance - radius))}, ${show(distance + radius)}`, swatch: INK.weight },
                  { label: <>Least and greatest <MathTex math="\arg z" /></>, value: outside ? `${show(argument - half)}, ${show(argument + half)}` : 'Circle contains O', swatch: INK.resultant },
                ]
              : []),
            ...(locus === 'bisector' ? [] : [{ label: 'z is', value: inside ? 'in the locus' : 'not in the locus' }]),
            ...(locus === 'bisector' ? [{ label: 'z is nearer to', value: Math.abs(fromU - fromO) < 0.05 ? 'neither' : fromU < fromO ? 'u' : 'O' }] : []),
          ]}
        />
      }
      controls={
        <>
          <Slider label={<>Real part of <MathTex math="u" /></>} display={show(a, 1)} min={-4} max={6} step={0.5} value={a} onChange={setA} />
          <Slider label={<>Imaginary part of <MathTex math="u" /></>} display={show(b, 1)} min={-3} max={6} step={0.5} value={b} onChange={setB} />
          {locus === 'circle' && <Slider label={<>Radius <MathTex math="r" /></>} display={show(radius, 1)} min={0.5} max={4} step={0.5} value={radius} onChange={setRadius} />}
          {locus === 'ray' && <Slider label={<MathTex math="\theta" />} display={`${show(angle, 0)}°`} min={-165} max={180} step={15} value={angle} onChange={setAngle} />}
          <Slider label={<>Real part of <MathTex math="z" /></>} display={show(z[0], 1)} min={-5.5} max={8.5} step={0.1} value={z[0]} onChange={(x) => setZ([x, z[1]])} />
          <Slider label={<>Imaginary part of <MathTex math="z" /></>} display={show(z[1], 1)} min={-4} max={7.5} step={0.1} value={z[1]} onChange={(y) => setZ([z[0], y])} />
        </>
      }
      notes={
        <>
          <Note title="Greatest and least modulus">
            <MathTex block math="|u|-r\le|z|\le|u|+r" />
            <p className="text-pencil">Draw the line from O through the centre. The ochre points are where it meets the circle.</p>
          </Note>
          <Note title="Greatest and least argument">
            <MathTex block math="\arg u\pm\sin^{-1}\frac{r}{|u|}" />
            <p className="text-pencil">Draw the two tangents from O. The radius meets each one at a right angle.</p>
          </Note>
        </>
      }
    />
  );
};
