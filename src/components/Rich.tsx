import React from 'react';
import { MathTex } from './MathTex';

const MATHS = 'inline-block max-w-full whitespace-normal overflow-x-auto overflow-y-hidden py-0.5 align-middle';
const PUNCTUATION = /^[,.;:?!)]+/;

/** Text from the data files, with maths between dollar signs. */
export const Rich: React.FC<{ children: string }> = ({ children }) => {
  const pieces = children.split('$');
  return (
    <>
      {pieces.map((piece, i) => {
        if (i % 2 === 0) return i ? piece.replace(PUNCTUATION, '') : piece;
        // Punctuation stays with the maths before it, so a line never starts with a comma
        const mark = pieces[i + 1]?.match(PUNCTUATION)?.[0];
        if (!mark) return <MathTex key={i} math={piece} className={MATHS} />;
        return (
          <span key={i} className="whitespace-nowrap">
            <MathTex math={piece} className={MATHS} />
            {mark}
          </span>
        );
      })}
    </>
  );
};

/** A worked solution, one step per line. */
export const Steps: React.FC<{ lines: string[] }> = ({ lines }) => (
  <div className="mt-1 max-w-[70ch] space-y-2 font-serif text-lg">
    {lines.map((line) => (
      <p key={line}>
        <Rich>{line}</Rich>
      </p>
    ))}
  </div>
);

/** The examiner's margin note. */
export const Pitfall: React.FC<{ children: string; as?: 'h3' | 'h4' }> = ({ children, as: Heading = 'h4' }) => (
  <section className="max-w-[70ch] border-l-[3px] border-marker pl-4">
    <Heading className="font-semibold text-marker">Where marks are lost</Heading>
    <p className="mt-1">
      <Rich>{children}</Rich>
    </p>
  </section>
);
