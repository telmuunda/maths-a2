import React, { useState } from 'react';
import { drawGraphPaper, drawLabel, drawVector, INK } from '../../utils/canvas';
import { show, useDrawing } from '../../utils/plot';
import { MathTex } from '../MathTex';
import { Note, Readouts, SimCanvas, SimLayout, Slider } from '../ui';

const W = 620;
const H = 430;
const G = 10;

export const RoughPlane: React.FC = () => {
  const [degrees, setDegrees] = useState(30);
  const [mass, setMass] = useState(5);
  const [mu, setMu] = useState(0.4);
  const [pull, setPull] = useState(15);

  const t = (degrees * Math.PI) / 180;
  const weight = mass * G;
  const down = weight * Math.sin(t);
  const reaction = weight * Math.cos(t);
  const limit = mu * reaction;
  // Positive is up the plane. Without friction the block would move this way.
  const drive = pull - down;
  const moves = Math.abs(drive) > limit + 1e-9;
  const friction = moves ? -Math.sign(drive) * limit : -drive;
  const acceleration = moves ? (drive + friction) / mass : 0;
  const state = moves ? (drive > 0 ? 'Slides up' : 'Slides down') : Math.abs(Math.abs(drive) - limit) < 1e-6 ? 'Limiting equilibrium' : 'At rest';

  const ref = useDrawing(W, H, (view) => {
    const { ctx, k } = view;
    drawGraphPaper(ctx, W, H);
    const base = { x: 60, y: H - 50 };
    const length = Math.min((W - 110) / Math.cos(t), (H - 110) / Math.max(Math.sin(t), 0.01));
    const up = { x: Math.cos(t), y: -Math.sin(t) };
    const out = { x: -Math.sin(t), y: -Math.cos(t) };
    const top = { x: base.x + up.x * length, y: base.y + up.y * length };

    ctx.fillStyle = INK.shade;
    ctx.strokeStyle = INK.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(base.x, base.y);
    ctx.lineTo(top.x, top.y);
    ctx.lineTo(top.x, base.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (degrees > 0) {
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(base.x, base.y, 46, -t, 0);
      ctx.stroke();
      drawLabel(view, `${degrees}°`, base.x + 54, base.y - 12 * k, { size: 13 });
    }

    const half = 24;
    const foot = { x: base.x + up.x * length * 0.52, y: base.y + up.y * length * 0.52 };
    const centre = { x: foot.x + out.x * half, y: foot.y + out.y * half };
    ctx.save();
    ctx.translate(centre.x, centre.y);
    ctx.rotate(-t);
    ctx.fillStyle = INK.paper;
    ctx.lineWidth = 2;
    ctx.fillRect(-half * 1.3, -half, half * 2.6, half * 2);
    ctx.strokeRect(-half * 1.3, -half, half * 2.6, half * 2);
    ctx.restore();

    // One scale for every force, so the arrows can be compared
    const scale = 130 / Math.max(weight, pull, 1);
    const arrow = (from: { x: number; y: number }, way: { x: number; y: number }, size: number, color: string, label: string) => {
      const reach = Math.abs(size) * scale;
      if (reach < 2) return;
      const sign = Math.sign(size);
      const tip = { x: from.x + way.x * reach * sign, y: from.y + way.y * reach * sign };
      drawVector(view, from, tip, { color });
      drawLabel(view, label, tip.x + way.x * sign * 14 * k, tip.y + way.y * sign * 14 * k, { color, weight: 600, align: 'center' });
    };
    arrow(centre, { x: 0, y: 1 }, weight, INK.weight, 'mg');
    arrow({ x: centre.x + out.x * half, y: centre.y + out.y * half }, out, reaction, INK.contact, 'R');
    arrow({ x: centre.x + up.x * half * 1.3, y: centre.y + up.y * half * 1.3 }, up, pull, INK.velocity, 'P');
    // Friction acts along the surface, drawn from the side of the block it points away from
    const side = Math.sign(friction) * half * 1.3;
    const shift = friction > 0 && pull > 0 ? 16 : 6;
    arrow({ x: foot.x + up.x * side + out.x * shift - out.x * half * 0.3, y: foot.y + up.y * side + out.y * shift - out.y * half * 0.3 }, up, friction, INK.opposing, 'F');
  }, [degrees, mass, mu, pull]);

  return (
    <SimLayout
      title="Block on a rough plane"
      intro="Increase P slowly from zero. Friction shrinks, disappears, changes direction, and then reaches its limit."
      stage={<SimCanvas ref={ref} width={W} height={H} label={`A block on a plane at ${degrees} degrees with arrows for weight, normal reaction, the force P and friction. ${state}.`} />}
      readouts={
        <Readouts
          items={[
            { label: 'Block', value: state },
            { label: <>Acceleration <MathTex math="a" /></>, value: `${show(Math.abs(acceleration))} m s⁻²` },
            { label: <>Normal reaction <MathTex math="R" /></>, value: `${show(reaction, 1)} N`, swatch: INK.contact },
            { label: <>Friction <MathTex math="F" /></>, value: Math.abs(friction) < 0.05 ? 'None' : `${show(Math.abs(friction), 1)} N ${friction > 0 ? 'up' : 'down'}`, swatch: INK.opposing },
            { label: <>Limit <MathTex math="\mu R" /></>, value: `${show(limit, 1)} N` },
            { label: <>Equilibrium for <MathTex math="P" /></>, value: `${show(Math.max(0, down - limit), 1)} to ${show(down + limit, 1)} N` },
          ]}
        />
      }
      controls={
        <>
          <Slider label={<>Force up the plane <MathTex math="P" /></>} display={`${pull} N`} min={0} max={120} step={1} value={pull} onChange={setPull} />
          <Slider label="Angle of the plane" display={`${degrees}°`} min={0} max={50} step={1} value={degrees} onChange={setDegrees} />
          <Slider label={<>Mass <MathTex math="m" /></>} display={`${show(mass, 1)} kg`} min={1} max={10} step={0.5} value={mass} onChange={setMass} />
          <Slider label={<>Coefficient of friction <MathTex math="\mu" /></>} display={show(mu)} min={0} max={1} step={0.05} value={mu} onChange={setMu} hint="g = 10 m s⁻², as in Paper 4." />
        </>
      }
      notes={
        <>
          <Note title="Two limiting cases">
            <MathTex block math="P=mg\sin\theta\pm\mu mg\cos\theta" />
            <p className="text-pencil">
              Minus when the block is about to slide down, because friction helps P. Plus when it is about to slide up.
            </p>
          </Note>
          <Note title="When it stays put with no force">
            <MathTex block math="\tan\theta\le\mu" />
            <p className="text-pencil">The mass cancels, so a heavier block slides at the same angle.</p>
          </Note>
        </>
      }
    />
  );
};
