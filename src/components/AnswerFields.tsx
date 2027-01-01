import React, { useId, useMemo } from 'react';
import { Check, X } from 'lucide-react';
import { AnswerField, checkAnswer, FieldResult } from '../utils/marking';
import { MathTex } from './MathTex';
import { Rich } from './Rich';

const HINTS = {
  range: 'For example 1 < x < 4, or x < 1 or x > 4. You can type <= for ≤.',
  vector: 'Type (1, 2, 3) or i + 2j + 3k.',
  integral: 'Type ln(x) for ln|x|. Remember the constant.',
};

/** What to type, when it is not obvious. */
function hintFor(field: AnswerField) {
  if (field.kind) return HINTS[field.kind];
  if (Array.isArray(field.answer)) return 'Separate values with commas.';
  if (/[a-z]/i.test(field.answer) && field.exact) return 'For example 2ln3, sqrt(5), pi/4, e^(-2x), tan^-1(x).';
  return undefined;
}

/** A ruled space for a final answer, with a live copy of how the maths was read. */
const Field: React.FC<{
  field: AnswerField;
  value: string;
  onChange: (value: string) => void;
  result?: FieldResult;
  name: string;
  inputRef?: React.Ref<HTMLInputElement>;
  onEnter: () => void;
}> = ({ field, value, onChange, result, name, inputRef, onEnter }) => {
  const id = useId();
  const live = useMemo(() => (value.trim() ? checkAnswer(value, field) : undefined), [value, field]);
  const hint = hintFor(field);
  const right = result?.status === 'right';
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <label htmlFor={id} className="font-serif text-lg">
          {field.label ? <Rich>{field.label}</Rich> : <span className="font-sans text-sm text-pencil">Answer</span>}
          <span className="sr-only"> {name}</span>
        </label>
        <input
          ref={inputRef}
          id={id}
          type="text"
          value={value}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          aria-describedby={`${id}-note`}
          aria-invalid={(result && !right) || undefined}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              onEnter();
            }
          }}
          className="min-h-11 w-full min-w-0 flex-1 basis-48 rounded-md border border-edge bg-paper px-3 text-base text-pen sm:max-w-sm"
        />
        {live?.tex && (
          <span className="max-w-full overflow-x-auto overflow-y-hidden py-1 text-lg text-pen">
            <span className="sr-only">Read as </span>
            <MathTex math={live.tex} />
          </span>
        )}
      </div>
      <p id={`${id}-note`} className="mt-1 text-sm text-pencil">
        {result ? (
          <span className={`inline-flex gap-1.5 ${right ? 'text-tick' : result.status === 'wrong' ? 'text-marker' : 'text-ochre'}`}>
            {right ? (
              <Check aria-hidden="true" strokeWidth={3} className="mt-0.5 size-4 shrink-0" />
            ) : (
              <X aria-hidden="true" strokeWidth={3} className="mt-0.5 size-4 shrink-0" />
            )}
            {result.note}
          </span>
        ) : (
          hint
        )}
      </p>
    </div>
  );
};

export const AnswerFields: React.FC<{
  fields: AnswerField[];
  values: string[];
  onChange: (values: string[]) => void;
  results?: FieldResult[];
  /** Completes the label for screen readers: "to part (a)". */
  name?: string;
  firstRef?: React.Ref<HTMLInputElement>;
  onSubmit: () => void;
}> = ({ fields, values, onChange, results, name = '', firstRef, onSubmit }) => (
  <div className="space-y-3">
    {fields.map((field, i) => (
      <Field
        key={i}
        field={field}
        value={values[i] ?? ''}
        onChange={(value) => onChange(fields.map((_, j) => (j === i ? value : (values[j] ?? ''))))}
        result={results?.[i]}
        name={name}
        inputRef={i === 0 ? firstRef : undefined}
        onEnter={onSubmit}
      />
    ))}
  </div>
);
