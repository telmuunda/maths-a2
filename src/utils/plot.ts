import { useEffect, useRef } from 'react';
import { CanvasView, drawLabel, INK, prepareCanvas, useFontsReady, useResizeCount } from './canvas';
import { useTheme } from './theme';

export type Point = [x: number, y: number];

/**
 * Runs `draw` whenever its dependencies, the theme, the fonts or the window size change. Returns the canvas ref.
 * A theme change also renders the caller again, so the INK swatches beside the drawing stay in step with it.
 */
export function useDrawing(
  width: number,
  height: number,
  draw: (view: CanvasView) => void,
  deps: React.DependencyList
) {
  const ref = useRef<HTMLCanvasElement>(null);
  const theme = useTheme();
  const fonts = useFontsReady();
  const resized = useResizeCount();
  useEffect(() => {
    const view = prepareCanvas(ref.current, width, height);
    if (view) draw(view);
    // `draw` is new on every render. The caller lists what it reads.
  }, [...deps, theme, fonts, resized, width, height]);
  return ref;
}

interface PlotOptions {
  width: number;
  height: number;
  x: [min: number, max: number];
  y: [min: number, max: number];
  /** Distance between numbered grid lines. */
  stepX?: number;
  stepY?: number;
  labelX?: string;
  labelY?: string;
  /** How a number on the axis is written. */
  tickX?: (value: number) => string;
  tickY?: (value: number) => string;
}

/** Axes on graph paper, and drawing in the units of the axes. */
export function createPlot(view: CanvasView, options: PlotOptions) {
  const { ctx, k } = view;
  const { width, height, x: [x0, x1], y: [y0, y1], stepX = 1, stepY = 1 } = options;
  const X = (x: number) => ((x - x0) / (x1 - x0)) * width;
  const Y = (y: number) => height - ((y - y0) / (y1 - y0)) * height;
  const plain = (value: number) => String(Number(value.toFixed(4))).replace('-', '−');

  const grid = (step: number, from: number, to: number, major: boolean, vertical: boolean) => {
    ctx.strokeStyle = major ? INK.graphMajor : INK.graph;
    ctx.beginPath();
    for (let i = Math.ceil(from / step - 1e-9); i * step <= to + 1e-9; i++) {
      if (vertical) {
        ctx.moveTo(X(i * step), 0);
        ctx.lineTo(X(i * step), height);
      } else {
        ctx.moveTo(0, Y(i * step));
        ctx.lineTo(width, Y(i * step));
      }
    }
    ctx.stroke();
  };

  ctx.fillStyle = INK.paper;
  ctx.fillRect(0, 0, width, height);
  ctx.lineWidth = 0.5;
  for (const major of [false, true]) {
    grid(major ? stepX : stepX / 5, x0, x1, major, true);
    grid(major ? stepY : stepY / 5, y0, y1, major, false);
  }

  const axes = () => {
    const { labelX = 'x', labelY = 'y', tickX = plain, tickY = plain } = options;
    ctx.strokeStyle = INK.ink;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(0, Y(0));
    ctx.lineTo(width, Y(0));
    ctx.moveTo(X(0), 0);
    ctx.lineTo(X(0), height);
    ctx.stroke();
    // On a narrow screen there is only room for some of the numbers
    const every = (gap: number, needed: number) => Math.max(1, Math.ceil(needed / gap));
    const skipX = every(X(stepX) - X(0), 30 * k);
    const skipY = every(Y(0) - Y(stepY), 20 * k);
    for (let i = Math.ceil(x0 / stepX); i * stepX <= x1; i++) {
      const at = X(i * stepX);
      if (i === 0 || i % skipX || at < 12 * k || at > width - 24 * k) continue;
      drawLabel(view, tickX(i * stepX), at, Y(0) + 12 * k, { align: 'center', size: 12, color: INK.pencil });
    }
    for (let i = Math.ceil(y0 / stepY); i * stepY <= y1; i++) {
      const at = Y(i * stepY);
      if (i === 0 || i % skipY || at < 20 * k || at > height - 10 * k) continue;
      drawLabel(view, tickY(i * stepY), X(0) - 6 * k, at, { align: 'right', size: 12, color: INK.pencil });
    }
    drawLabel(view, labelX, width - 8 * k, Y(0) - 12 * k, { align: 'right', weight: 600 });
    drawLabel(view, labelY, X(0) + 10 * k, 12 * k, { weight: 600 });
  };

  const line = (points: Point[], color: string, style: { width?: number; dash?: number[] } = {}) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = (style.width ?? 2.25) * Math.min(k, 1.5);
    ctx.lineJoin = 'round';
    ctx.setLineDash(style.dash ?? []);
    ctx.beginPath();
    let drawing = false;
    for (const [px, py] of points) {
      if (!Number.isFinite(py) || Math.abs(Y(py)) > height * 20) {
        drawing = false;
        continue;
      }
      if (drawing) ctx.lineTo(X(px), Y(py));
      else ctx.moveTo(X(px), Y(py));
      drawing = true;
    }
    ctx.stroke();
    ctx.restore();
  };

  return {
    X,
    Y,
    axes,
    line,
    curve: (f: (x: number) => number, color: string, style?: { width?: number; dash?: number[] }) =>
      line(
        Array.from({ length: 601 }, (_, i): Point => {
          const x = x0 + ((x1 - x0) * i) / 600;
          return [x, f(x)];
        }),
        color,
        style
      ),
    dot: (x: number, y: number, color: string = INK.ink, radius = 4.5) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(X(x), Y(y), radius * Math.min(k, 1.5), 0, Math.PI * 2);
      ctx.fill();
    },
    label: (text: string, x: number, y: number, style: Parameters<typeof drawLabel>[4] & { dx?: number; dy?: number } = {}) => {
      const { dx = 0, dy = 0, ...rest } = style;
      drawLabel(view, text, X(x) + dx * k, Y(y) + dy * k, { weight: 600, ...rest });
    },
    /** Fills the area between a curve and the x-axis, or a whole strip if no curve is given. */
    shade: (from: number, to: number, color: string, f?: (x: number) => number) => {
      const a = Math.max(x0, from);
      const b = Math.min(x1, to);
      if (b <= a) return;
      ctx.save();
      ctx.globalAlpha = 0.18;
      ctx.fillStyle = color;
      ctx.beginPath();
      if (!f) ctx.rect(X(a), 0, X(b) - X(a), height);
      else {
        ctx.moveTo(X(a), Y(0));
        for (let i = 0; i <= 200; i++) {
          const x = a + ((b - a) * i) / 200;
          ctx.lineTo(X(x), Y(f(x)));
        }
        ctx.lineTo(X(b), Y(0));
      }
      ctx.fill();
      ctx.restore();
    },
  };
}

/** Where the pointer is, in the units of a plot drawn with these options. */
export function pointerAt(
  event: React.PointerEvent<HTMLCanvasElement>,
  { x: [x0, x1], y: [y0, y1] }: Pick<PlotOptions, 'x' | 'y'>
): Point {
  const box = event.currentTarget.getBoundingClientRect();
  return [
    x0 + ((event.clientX - box.left) / box.width) * (x1 - x0),
    y1 - ((event.clientY - box.top) / box.height) * (y1 - y0),
  ];
}

/** A number as it is printed: a true minus sign and no −0. */
export const show = (value: number, places = 2) => {
  const text = value.toFixed(places);
  return (Number(text) === 0 ? text.replace('-', '') : text).replace('-', '−');
};
