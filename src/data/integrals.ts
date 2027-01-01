const r = String.raw;

export const METHODS = {
  standard: 'Standard result',
  log: 'Derivative over function',
  identity: 'Trig identity first',
  fractions: 'Partial fractions',
  parts: 'By parts',
  substitution: 'Substitution',
} as const;

export type Method = keyof typeof METHODS;

export interface Integral {
  id: string;
  /** LaTeX, without dollar signs. */
  integral: string;
  method: Method;
  /** What gives it away. */
  clue: string;
  firstStep: string;
  /** As a student would type it, without the constant. */
  answer: string;
  answerTex: string;
}

/** The domain is always one where the logarithms are defined. */
export const INTEGRALS: Integral[] = [
  { id: 'xcosx', integral: r`\int x\cos2x\,dx`, method: 'parts', clue: r`A power of $x$ multiplied by a trigonometric function. Differentiating $x$ makes it disappear.`, firstStep: r`$u=x$ and $\dfrac{dv}{dx}=\cos2x$, giving $\tfrac12x\sin2x-\displaystyle\int\tfrac12\sin2x\,dx$`, answer: 'x sin(2x)/2+cos(2x)/4', answerTex: r`\tfrac12x\sin2x+\tfrac14\cos2x+c` },
  { id: 'log1', integral: r`\int\frac{x^2}{x^3+2}\,dx`, method: 'log', clue: r`The numerator is a multiple of the derivative of the denominator, $3x^2$.`, firstStep: r`$\tfrac13\displaystyle\int\frac{3x^2}{x^3+2}\,dx$`, answer: 'ln(x^3+2)/3', answerTex: r`\tfrac13\ln|x^3+2|+c` },
  { id: 'sin2', integral: r`\int\sin^23x\,dx`, method: 'identity', clue: r`An even power of sine on its own. There is no $\cos3x$ to go with it, so it has to be reduced.`, firstStep: r`$\sin^23x\equiv\tfrac12(1-\cos6x)$`, answer: 'x/2-sin(6x)/12', answerTex: r`\tfrac12x-\tfrac1{12}\sin6x+c` },
  { id: 'pf1', integral: r`\int\frac{5}{(x+1)(x-4)}\,dx`, method: 'fractions', clue: r`The denominator is already in linear factors, and the numerator is not its derivative, $2x-3$.`, firstStep: r`$\dfrac{5}{(x+1)(x-4)}\equiv\dfrac{1}{x-4}-\dfrac{1}{x+1}$`, answer: 'ln(x-4)-ln(x+1)', answerTex: r`\ln|x-4|-\ln|x+1|+c` },
  { id: 'exp', integral: r`\int e^{1-4x}\,dx`, method: 'standard', clue: r`A single exponential with a linear power. Divide by the coefficient of $x$.`, firstStep: r`$\displaystyle\int e^{ax+b}\,dx=\tfrac1ae^{ax+b}+c$ with $a=-4$`, answer: '-e^(1-4x)/4', answerTex: r`-\tfrac14e^{1-4x}+c` },
  { id: 'lnx', integral: r`\int\ln x\,dx`, method: 'parts', clue: r`$\ln x$ is not in the list of integrals. Write it as $1\times\ln x$ and differentiate the logarithm.`, firstStep: r`$u=\ln x$ and $\dfrac{dv}{dx}=1$, giving $x\ln x-\displaystyle\int1\,dx$`, answer: 'x ln(x)-x', answerTex: r`x\ln x-x+c` },
  { id: 'arctan', integral: r`\int\frac{1}{x^2+16}\,dx`, method: 'standard', clue: r`A constant over $x^2+a^2$. The quadratic does not factorise, and there is no $x$ on top.`, firstStep: r`$\displaystyle\int\frac{1}{x^2+a^2}\,dx=\tfrac1a\tan^{-1}\frac xa+c$ with $a=4$`, answer: 'arctan(x/4)/4', answerTex: r`\tfrac14\tan^{-1}\frac x4+c` },
  { id: 'root', integral: r`\int x\sqrt{x-1}\,dx`, method: 'substitution', clue: r`A linear expression under a root, multiplied by $x$. Replacing what is under the root leaves powers only.`, firstStep: r`$u=x-1$, so $x=u+1$ and the integral is $\displaystyle\int(u+1)u^{\frac12}\,du$`, answer: '2(x-1)^(5/2)/5+2(x-1)^(3/2)/3', answerTex: r`\tfrac25(x-1)^{\frac52}+\tfrac23(x-1)^{\frac32}+c` },
  { id: 'tan2', integral: r`\int\tan^2x\,dx`, method: 'identity', clue: r`$\tan^2x$ has no standard integral, but $\sec^2x$ does.`, firstStep: r`$\tan^2x\equiv\sec^2x-1$`, answer: 'tan(x)-x', answerTex: r`\tan x-x+c` },
  { id: 'cot', integral: r`\int\cot x\,dx`, method: 'log', clue: r`Write it as $\dfrac{\cos x}{\sin x}$. The top is the derivative of the bottom.`, firstStep: r`$\displaystyle\int\frac{\cos x}{\sin x}\,dx$`, answer: 'ln(sin x)', answerTex: r`\ln|\sin x|+c` },
  { id: 'pf2', integral: r`\int\frac{x+5}{x^2+2x-3}\,dx`, method: 'fractions', clue: r`The derivative of the denominator is $2x+2$, which does not match. The denominator factorises.`, firstStep: r`$\dfrac{x+5}{(x-1)(x+3)}\equiv\dfrac{3}{2(x-1)}-\dfrac{1}{2(x+3)}$`, answer: '3ln(x-1)/2-ln(x+3)/2', answerTex: r`\tfrac32\ln|x-1|-\tfrac12\ln|x+3|+c` },
  { id: 'xexp', integral: r`\int xe^{-x}\,dx`, method: 'parts', clue: r`A power of $x$ multiplied by an exponential. The power of the exponential is linear, so no substitution helps.`, firstStep: r`$u=x$ and $\dfrac{dv}{dx}=e^{-x}$, giving $-xe^{-x}+\displaystyle\int e^{-x}\,dx$`, answer: '-x e^(-x)-e^(-x)', answerTex: r`-xe^{-x}-e^{-x}+c` },
  { id: 'eu', integral: r`\int\frac{e^{2x}}{e^x+1}\,dx`, method: 'substitution', clue: r`Every term is a power of $e^x$. The derivative of the bottom is $e^x$, which is not what is on top.`, firstStep: r`$u=e^x+1$, so $du=e^x\,dx$ and the integral is $\displaystyle\int\frac{u-1}{u}\,du$`, answer: 'e^x-ln(e^x+1)', answerTex: r`e^x-\ln(e^x+1)+c` },
  { id: 'sec2', integral: r`\int\sec^2\left(\tfrac12x\right)dx`, method: 'standard', clue: r`$\sec^2$ is the derivative of $\tan$. Dividing by $\tfrac12$ means multiplying by 2.`, firstStep: r`$\displaystyle\int\sec^2kx\,dx=\tfrac1k\tan kx+c$ with $k=\tfrac12$`, answer: '2tan(x/2)', answerTex: r`2\tan\tfrac12x+c` },
  { id: 'sincos', integral: r`\int\sin^2x\cos^2x\,dx`, method: 'identity', clue: r`Both powers are even, so neither function can be used up by a substitution.`, firstStep: r`$\sin^2x\cos^2x\equiv\tfrac14\sin^22x\equiv\tfrac18(1-\cos4x)$`, answer: 'x/8-sin(4x)/32', answerTex: r`\tfrac18x-\tfrac1{32}\sin4x+c` },
  { id: 'log2', integral: r`\int\frac{2x+3}{x^2+3x+7}\,dx`, method: 'log', clue: r`The numerator is exactly the derivative of the denominator. The denominator does not factorise, so partial fractions would not help.`, firstStep: r`$\displaystyle\int\frac{f'(x)}{f(x)}\,dx=\ln|f(x)|+c$`, answer: 'ln(x^2+3x+7)', answerTex: r`\ln(x^2+3x+7)+c` },
];
