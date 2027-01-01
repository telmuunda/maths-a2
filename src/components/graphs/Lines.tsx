import React, { useRef, useState } from 'react';
import { drawLabel, INK } from '../../utils/canvas';
import { show, useDrawing } from '../../utils/plot';
import { MathTex } from '../MathTex';
import { Button, Choice, Note, Readouts, SimCanvas, SimLayout, Slider } from '../ui';

const W = 620;
const H = 480;
type V = [number, number, number];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const along = (a: V, t: number, d: V): V => [a[0] + t * d[0], a[1] + t * d[1], a[2] + t * d[2]];
const size = (a: V) => Math.sqrt(dot(a, a));
const column = (a: V) => `\\begin{pmatrix}${a.join('\\\\')}\\end{pmatrix}`;

const FIRST: { a: V; d: V } = { a: [-1, 0, 2], d: [2, 1, -1] };
const CASES: Record<'intersect' | 'skew' | 'parallel', { a: V; d: V }> = {
  intersect: { a: [2, -1, 0], d: [-1, 2, 1] },
  skew: { a: [2, -1, 2], d: [-1, 2, 1] },
  parallel: { a: [2, -1, 0], d: [2, 1, -1] },
};
type Case = keyof typeof CASES;

/** The parameters that bring P and Q closest together. Any pair will do for parallel lines, so λ stays at 0. */
function closest(m: { a: V; d: V }): [number, number] {
  const w = along(FIRST.a, -1, m.a);
  const [a, b, c, d, e] = [dot(FIRST.d, FIRST.d), dot(FIRST.d, m.d), dot(m.d, m.d), dot(FIRST.d, w), dot(m.d, w)];
  const det = a * c - b * b;
  return Math.abs(det) < 1e-9 ? [0, e / c] : [(b * e - c * d) / det, (a * e - b * d) / det];
}

export const Lines: React.FC = () => {
  const [kind, setKind] = useState<Case>('skew');
  const [lambda, setLambda] = useState(0);
  const [mu, setMu] = useState(0);
  const [turn, setTurn] = useState({ yaw: 35, pitch: 22 });
  const drag = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);

  const second = CASES[kind];
  const P = along(FIRST.a, lambda, FIRST.d);
  const Q = along(second.a, mu, second.d);
  const PQ = along(Q, -1, P);
  const best = closest(second);
  const least = size(along(along(second.a, best[1], second.d), -1, along(FIRST.a, best[0], FIRST.d)));
  const angle = (Math.acos(Math.min(1, Math.abs(dot(FIRST.d, second.d)) / (size(FIRST.d) * size(second.d)))) * 180) / Math.PI;

  const ref = useDrawing(W, H, (view) => {
    const { ctx, k } = view;
    const yaw = (turn.yaw * Math.PI) / 180;
    const pitch = (turn.pitch * Math.PI) / 180;
    const project = ([x, y, z]: V): [number, number] => {
      const across = y * Math.cos(yaw) - x * Math.sin(yaw);
      const towards = x * Math.cos(yaw) + y * Math.sin(yaw);
      return [W / 2 + across * 46, H / 2 + 20 - (z * Math.cos(pitch) - towards * Math.sin(pitch)) * 46];
    };
    const line = (from: V, to: V, color: string, width: number, dash: number[] = []) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(...project(from));
      ctx.lineTo(...project(to));
      ctx.stroke();
      ctx.setLineDash([]);
    };
    const point = (at: V, label: string, color: string) => {
      const [x, y] = project(at);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
      drawLabel(view, label, x + 10 * k, y - 12 * k, { color, weight: 600 });
    };

    ctx.fillStyle = INK.paper;
    ctx.fillRect(0, 0, W, H);
    for (let i = -4; i <= 4; i++) {
      line([i, -4, 0], [i, 4, 0], INK.graph, 1);
      line([-4, i, 0], [4, i, 0], INK.graph, 1);
    }
    for (const [axis, name] of [[[5, 0, 0], 'x'], [[0, 5, 0], 'y'], [[0, 0, 4], 'z']] as [V, string][]) {
      line([0, 0, 0], axis, INK.ink, 1.25);
      const [x, y] = project(axis);
      drawLabel(view, name, x, y - 8 * k, { align: 'center', weight: 600 });
    }
    line(along(FIRST.a, -2.5, FIRST.d), along(FIRST.a, 3.5, FIRST.d), INK.velocity, 2.5);
    line(along(second.a, -2.5, second.d), along(second.a, 3.5, second.d), INK.opposing, 2.5);
    // A drop to the grid shows how high each point is
    line(P, [P[0], P[1], 0], INK.pencil, 1, [2, 4]);
    line(Q, [Q[0], Q[1], 0], INK.pencil, 1, [2, 4]);
    line(P, Q, INK.resultant, 2, [6, 5]);
    point(P, 'P', INK.velocity);
    point(Q, 'Q', INK.opposing);
  }, [kind, lambda, mu, turn]);

  return (
    <SimLayout
      title="Lines in three dimensions"
      intro="Drag to turn the picture. Skew lines can look as if they cross, but from another side you can see the gap."
      stage={
        <SimCanvas
          ref={ref}
          width={W}
          height={H}
          className="cursor-grab touch-pan-y active:cursor-grabbing"
          label={`Two lines in three dimensions that ${kind === 'intersect' ? 'intersect' : `are ${kind}`}. P and Q are ${show(size(PQ))} apart.`}
          onPointerDown={(e) => {
            drag.current = { x: e.clientX, y: e.clientY, ...turn };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const from = drag.current;
            if (from)
              setTurn({
                yaw: (((from.yaw - (e.clientX - from.x) * 0.5) % 360) + 360) % 360,
                pitch: Math.min(85, Math.max(-10, from.pitch + (e.clientY - from.y) * 0.4)),
              });
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        />
      }
      actions={
        <>
          <Choice
            label="The lines"
            value={kind}
            onChange={setKind}
            options={[
              { value: 'intersect', label: 'Intersect' },
              { value: 'skew', label: 'Are skew' },
              { value: 'parallel', label: 'Are parallel' },
            ]}
          />
          <Button
            onClick={() => {
              setLambda(best[0]);
              setMu(best[1]);
            }}
          >
            Closest points
          </Button>
        </>
      }
      readouts={
        <Readouts
          items={[
            { label: 'P', value: `(${P.map((v) => show(v, 1)).join(', ')})`, swatch: INK.velocity },
            { label: 'Q', value: `(${Q.map((v) => show(v, 1)).join(', ')})`, swatch: INK.opposing },
            { label: 'PQ', value: show(size(PQ)), swatch: INK.resultant },
            { label: 'Least distance', value: show(least) },
            { label: 'Angle between', value: `${show(angle, 1)}°` },
          ]}
        />
      }
      controls={
        <>
          <MathTex block math={`\\mathbf r=${column(FIRST.a)}+\\lambda${column(FIRST.d)}`} />
          <Slider label={<MathTex math="\lambda" />} display={show(lambda)} min={-2.5} max={3.5} step={0.05} value={lambda} onChange={setLambda} />
          <MathTex block math={`\\mathbf r=${column(second.a)}+\\mu${column(second.d)}`} />
          <Slider label={<MathTex math="\mu" />} display={show(mu)} min={-2.5} max={3.5} step={0.05} value={mu} onChange={setMu} />
          <Slider label="Turn the view" display={`${show(turn.yaw, 0)}°`} min={0} max={360} step={1} value={turn.yaw} onChange={(yaw) => setTurn({ ...turn, yaw })} />
        </>
      }
      notes={
        <>
          <Note title="How to tell which case you have">
            <p className="text-pencil">
              First compare directions: if one is a multiple of the other, the lines are parallel. If not, solve two component
              equations and test the third. If it works they intersect, and if it fails they are skew.
            </p>
          </Note>
          <Note title="The angle does not need a crossing">
            <MathTex block math="\cos\theta=\frac{|\mathbf b\cdot\mathbf d|}{|\mathbf b||\mathbf d|}" />
            <p className="text-pencil">Only the directions matter, so skew lines also have an angle between them.</p>
          </Note>
        </>
      }
    />
  );
};
