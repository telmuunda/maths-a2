import type { Question } from './types.ts';

const r = String.raw;

export const PURE_QUESTIONS: Question[] = [
  {
    id: 'modulus-inequality',
    paper: 3,
    topic: 'Algebra',
    title: 'Modulus inequality',
    parts: [
      {
        id: '(a)',
        text: r`Solve the inequality $|2x-5|<|x+1|$.`,
        fields: [{ label: 'Range of $x$', answer: '4/3<x<6', kind: 'range', exact: true }],
        scheme: [
          ['B1', r`State or imply the non-modular inequality $(2x-5)^2<(x+1)^2$, or the pair of linear equations $2x-5=\pm(x+1)$`],
          ['M1', r`Solve a 3-term quadratic, or both linear equations, for $x$`],
          ['A1', r`Obtain critical values $x=\tfrac43$ and $x=6$`],
          ['A1', r`State the final answer $\tfrac43<x<6$`],
        ],
        solution: [
          r`Both sides are non-negative, so squaring keeps the inequality: $(2x-5)^2<(x+1)^2$.`,
          r`$4x^2-20x+25<x^2+2x+1$, so $3x^2-22x+24<0$.`,
          r`$(3x-4)(x-6)<0$, which gives $\tfrac43<x<6$.`,
        ],
        pitfall: r`Squaring only works because both sides are moduli. For $|2x-5|<x+1$ you would also have to reject values that make the right side negative.`,
      },
      {
        id: '(b)',
        text: r`Hence solve the inequality $|2\times3^y-5|<|3^y+1|$, giving your answer correct to 3 significant figures.`,
        fields: [{ label: 'Range of $y$', answer: 'ln(4/3)/ln3<y<ln6/ln3', kind: 'range' }],
        scheme: [
          ['M1', r`Use $3^y$ in place of $x$ and take logarithms to solve $3^y=k$ with $k>0$`],
          ['A1', r`Obtain $0.262<y<1.63$`],
        ],
        solution: [
          r`Replace $x$ with $3^y$: $\tfrac43<3^y<6$.`,
          r`$\dfrac{\ln\frac43}{\ln3}<y<\dfrac{\ln6}{\ln3}$, so $0.262<y<1.63$.`,
        ],
        pitfall: r`“Hence” means use part (a). Starting again from the moduli costs time and usually the method mark.`,
      },
    ],
  },
  {
    id: 'polynomial',
    paper: 3,
    topic: 'Algebra',
    title: 'Factor and remainder theorems',
    context: r`The polynomial $2x^3+ax^2+bx-6$, where $a$ and $b$ are constants, is denoted by $p(x)$. It is given that $(x+2)$ is a factor of $p(x)$, and that when $p(x)$ is divided by $(x-1)$ the remainder is $-18$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the values of $a$ and $b$.`,
        fields: [
          { label: '$a=$', answer: '-1' },
          { label: '$b=$', answer: '-13' },
        ],
        scheme: [
          ['M1', r`Substitute $x=-2$ and equate the result to zero`],
          ['A1', r`Obtain a correct equation, e.g. $4a-2b=22$`],
          ['M1', r`Substitute $x=1$ and equate the result to $-18$`],
          ['A1', r`Obtain a correct equation, e.g. $a+b=-14$`],
          ['A1', r`Obtain $a=-1$ and $b=-13$`],
        ],
        solution: [
          r`$p(-2)=-16+4a-2b-6=0$, so $2a-b=11$.`,
          r`$p(1)=2+a+b-6=-18$, so $a+b=-14$.`,
          r`Adding: $3a=-3$, so $a=-1$ and $b=-13$.`,
        ],
        pitfall: r`A factor $(x+2)$ means substitute $x=-2$. Using $x=2$ loses the first two marks.`,
      },
      {
        id: '(b)',
        text: r`When $a$ and $b$ have these values, solve the equation $p(x)=0$.`,
        fields: [{ label: '$x=$', answer: ['-2', '-1/2', '3'] }],
        scheme: [
          ['M1', r`Divide $p(x)$ by $(x+2)$, reaching $2x^2+kx$ or better`],
          ['A1', r`Obtain the quotient $2x^2-5x-3$`],
          ['A1', r`Obtain $x=-2$, $x=-\tfrac12$ and $x=3$`],
        ],
        solution: [
          r`$2x^3-x^2-13x-6=(x+2)(2x^2-5x-3)$`,
          r`$=(x+2)(2x+1)(x-3)$`,
          r`So $x=-2$, $-\tfrac12$ or $3$.`,
        ],
        pitfall: r`“Solve” wants roots, not factors. Do not stop at the factorised form, and do not forget the root $x=-2$ you were given.`,
      },
    ],
  },
  {
    id: 'partial-fractions-binomial',
    paper: 3,
    topic: 'Algebra',
    title: 'Partial fractions and expansion',
    context: r`Let $f(x)=\dfrac{6-7x-x^2}{(1-2x)(2+x^2)}$.`,
    parts: [
      {
        id: '(a)',
        text: r`Express $f(x)$ in partial fractions.`,
        fields: [{ label: '$f(x)=$', answer: '1/(1-2x)+(x+4)/(2+x^2)', exact: true }],
        scheme: [
          ['B1', r`State or imply the form $\dfrac{A}{1-2x}+\dfrac{Bx+C}{2+x^2}$`],
          ['M1', r`Use a correct method to find a constant`],
          ['A1', r`Obtain one of $A=1$, $B=1$, $C=4$`],
          ['A1', r`Obtain a second value`],
          ['A1', r`Obtain the third value`],
        ],
        solution: [
          r`$6-7x-x^2\equiv A(2+x^2)+(Bx+C)(1-2x)$`,
          r`$x=\tfrac12$: $6-\tfrac72-\tfrac14=\tfrac94A$, so $A=1$.`,
          r`Constant term: $6=2A+C$, so $C=4$.`,
          r`Coefficient of $x^2$: $-1=A-2B$, so $B=1$.`,
          r`$f(x)=\dfrac{1}{1-2x}+\dfrac{x+4}{2+x^2}$`,
        ],
        pitfall: r`A quadratic that does not factorise needs $Bx+C$ on top. Writing only a constant there earns no B1 and limits the marks that follow.`,
      },
      {
        id: '(b)',
        text: r`Hence obtain the expansion of $f(x)$ in ascending powers of $x$, up to and including the term in $x^2$.`,
        fields: [{ label: '$f(x)\\approx$', answer: '3+5x/2+3x^2', exact: true }],
        scheme: [
          ['M1', r`Use a correct method to expand $(1-2x)^{-1}$ or $(1+\tfrac12x^2)^{-1}$`],
          ['A1', r`Obtain $1+2x+4x^2$`],
          ['A1', r`Obtain $\tfrac12\left(1-\tfrac12x^2\right)$ for the second bracket`],
          ['M1', r`Multiply the second expansion by $(x+4)$, up to the term in $x^2$`],
          ['A1', r`Obtain $3+\tfrac52x+3x^2$`],
        ],
        solution: [
          r`$(1-2x)^{-1}=1+2x+4x^2+\dots$`,
          r`$(2+x^2)^{-1}=\tfrac12\left(1+\tfrac12x^2\right)^{-1}=\tfrac12-\tfrac14x^2+\dots$`,
          r`$(x+4)\left(\tfrac12-\tfrac14x^2\right)=2+\tfrac12x-x^2+\dots$`,
          r`Adding: $f(x)=3+\tfrac52x+3x^2+\dots$`,
        ],
        pitfall: r`Take the 2 out as $2^{-1}=\tfrac12$, not as 2.`,
      },
    ],
  },
  {
    id: 'exponential-equations',
    paper: 3,
    topic: 'Logarithms and exponentials',
    title: 'Logarithmic and exponential equations',
    parts: [
      {
        id: '(a)',
        text: r`Solve the equation $\ln(x+5)=1+\ln x$, giving your answer correct to 3 significant figures.`,
        fields: [{ label: '$x=$', answer: '5/(e-1)' }],
        scheme: [
          ['M1', r`Use a law of logarithms, or $1=\ln e$, to remove the logarithms`],
          ['A1', r`Obtain a correct equation such as $x+5=ex$`],
          ['A1', r`Obtain $x=2.91$`],
        ],
        solution: [
          r`$\ln\dfrac{x+5}{x}=1$, so $\dfrac{x+5}{x}=e$.`,
          r`$x+5=ex$, so $x=\dfrac{5}{e-1}=2.91$.`,
        ],
        pitfall: r`Exponentiating term by term gives $x+5=e+x$, which is wrong. $e^{1+\ln x}$ is $e\times x$.`,
      },
      {
        id: '(b)',
        text: r`Solve the equation $2\times9^x-7\times3^x+3=0$. Give answers correct to 3 significant figures where they are not exact.`,
        fields: [{ label: '$x=$', answer: ['1', '-ln2/ln3'] }],
        scheme: [
          ['B1', r`State or imply $9^x=(3^x)^2$, e.g. by writing $2u^2-7u+3=0$`],
          ['M1', r`Solve the quadratic for $u$`],
          ['M1', r`Use logarithms correctly to solve $3^x=k$ with $k>0$`],
          ['A1', r`Obtain $x=1$ and $x=-0.631$`],
        ],
        solution: [
          r`Let $u=3^x$: $2u^2-7u+3=(2u-1)(u-3)=0$.`,
          r`$3^x=3$ gives $x=1$.`,
          r`$3^x=\tfrac12$ gives $x=\dfrac{\ln\frac12}{\ln3}=-0.631$.`,
        ],
        pitfall: r`$3^x=\tfrac12$ does have a solution. Only zero or negative values of $3^x$ are rejected.`,
      },
    ],
  },
  {
    id: 'linear-form',
    paper: 3,
    topic: 'Logarithms and exponentials',
    title: 'Reducing a relationship to a straight line',
    context: r`The variables $x$ and $y$ satisfy the equation $y=Ax^n$, where $A$ and $n$ are constants. The graph of $\ln y$ against $\ln x$ is a straight line passing through the points $(0.5,\,1.9)$ and $(2.5,\,4.9)$.`,
    parts: [
      {
        id: '',
        text: r`Find the values of $A$ and $n$, giving $A$ correct to 3 significant figures.`,
        fields: [
          { label: '$n=$', answer: '1.5' },
          { label: '$A=$', answer: 'e^1.15' },
        ],
        scheme: [
          ['B1', r`State or imply $\ln y=\ln A+n\ln x$`],
          ['M1', r`Equate $n$ to the gradient of the line`],
          ['A1', r`Obtain $n=1.5$`],
          ['M1', r`Substitute a point to find $\ln A$`],
          ['A1', r`Obtain $A=3.16$`],
        ],
        solution: [
          r`$\ln y=\ln A+n\ln x$, so the gradient is $n$ and the intercept is $\ln A$.`,
          r`$n=\dfrac{4.9-1.9}{2.5-0.5}=1.5$`,
          r`$\ln A=1.9-1.5\times0.5=1.15$, so $A=e^{1.15}=3.16$.`,
        ],
        pitfall: r`The coordinates are already values of $\ln x$ and $\ln y$. Do not take logarithms of them again.`,
      },
    ],
  },
  {
    id: 'harmonic-form',
    paper: 3,
    topic: 'Trigonometry',
    title: r`The form R cos(θ − α)`,
    parts: [
      {
        id: '(a)',
        text: r`Express $3\cos\theta+2\sin\theta$ in the form $R\cos(\theta-\alpha)$, where $R>0$ and $0^\circ<\alpha<90^\circ$. State the exact value of $R$ and give $\alpha$ correct to 2 decimal places.`,
        fields: [
          { label: '$R=$', answer: 'sqrt13', exact: true },
          { label: '$\\alpha=$ (degrees)', answer: 'arctan(2/3)*180/pi', dp: 2 },
        ],
        scheme: [
          ['B1', r`State $R=\sqrt{13}$`],
          ['M1', r`Use a correct trigonometric formula to find $\alpha$, e.g. $\tan\alpha=\tfrac23$`],
          ['A1', r`Obtain $\alpha=33.69^\circ$`],
        ],
        solution: [
          r`$R\cos(\theta-\alpha)=R\cos\alpha\cos\theta+R\sin\alpha\sin\theta$`,
          r`So $R\cos\alpha=3$ and $R\sin\alpha=2$.`,
          r`$R=\sqrt{3^2+2^2}=\sqrt{13}$ and $\tan\alpha=\tfrac23$, so $\alpha=33.69^\circ$.`,
        ],
        pitfall: r`Writing $\cos\alpha=3$ and $\sin\alpha=2$ loses the method mark, even if $\alpha$ comes out right. Keep the $R$.`,
      },
      {
        id: '(b)',
        text: r`Hence solve the equation $3\cos\theta+2\sin\theta=1.5$, for $0^\circ<\theta<360^\circ$.`,
        fields: [
          {
            label: '$\\theta=$ (degrees)',
            answer: ['(arctan(2/3)+arccos(1.5/sqrt13))*180/pi', '360+(arctan(2/3)-arccos(1.5/sqrt13))*180/pi'],
            dp: 1,
          },
        ],
        scheme: [
          ['B1', r`Evaluate $\cos^{-1}\dfrac{1.5}{\sqrt{13}}=65.4^\circ$`],
          ['M1', r`Carry out a correct method for one value of $\theta$ in the interval`],
          ['A1', r`Obtain one answer, e.g. $99.1^\circ$`],
          ['A1', r`Obtain the second answer, $328.3^\circ$, and no others in the interval`],
        ],
        solution: [
          r`$\cos(\theta-33.69^\circ)=\dfrac{1.5}{\sqrt{13}}$`,
          r`$\theta-33.69^\circ=65.42^\circ$ or $-65.42^\circ$ or $294.58^\circ$`,
          r`$\theta=99.1^\circ$ or $328.3^\circ$`,
        ],
        pitfall: r`Use $\alpha=33.69^\circ$, not $33.7^\circ$, in the working. Rounding early can change the last decimal place of the answer.`,
      },
      {
        id: '(c)',
        text: r`State the greatest value of $(3\cos\theta+2\sin\theta)^2+4$.`,
        fields: [{ label: 'Greatest value', answer: '17' }],
        scheme: [['B1', r`State 17`]],
        solution: [r`The greatest value of $R^2\cos^2(\theta-\alpha)$ is $R^2=13$, so the greatest value is $13+4=17$.`],
        pitfall: r`Square the whole of $R$: $(\sqrt{13})^2=13$.`,
      },
    ],
  },
  {
    id: 'trig-identity',
    paper: 3,
    topic: 'Trigonometry',
    title: 'Proving and using an identity',
    parts: [
      {
        id: '(a)',
        text: r`Prove the identity $\operatorname{cosec}2\theta-\cot2\theta\equiv\tan\theta$.`,
        scheme: [
          ['B1', r`Write the left side as $\dfrac{1-\cos2\theta}{\sin2\theta}$`],
          ['M1', r`Use correct double angle formulae in the numerator and the denominator`],
          ['A1', r`Obtain $\tan\theta$ with every step shown`],
        ],
        solution: [
          r`$\operatorname{cosec}2\theta-\cot2\theta\equiv\dfrac{1}{\sin2\theta}-\dfrac{\cos2\theta}{\sin2\theta}\equiv\dfrac{1-\cos2\theta}{\sin2\theta}$`,
          r`$\equiv\dfrac{1-(1-2\sin^2\theta)}{2\sin\theta\cos\theta}\equiv\dfrac{2\sin^2\theta}{2\sin\theta\cos\theta}$`,
          r`$\equiv\dfrac{\sin\theta}{\cos\theta}\equiv\tan\theta$`,
        ],
        pitfall: r`Work on one side only until it becomes the other. Moving terms across the identity assumes what you are trying to prove.`,
      },
      {
        id: '(b)',
        text: r`Hence find the exact value of $\tan15^\circ$.`,
        fields: [{ label: '$\\tan15^\\circ=$', answer: '2-sqrt3', exact: true }],
        scheme: [
          ['M1', r`Substitute $\theta=15^\circ$ and use exact values for $30^\circ$`],
          ['A1', r`Obtain $2-\sqrt3$`],
        ],
        solution: [r`$\tan15^\circ=\operatorname{cosec}30^\circ-\cot30^\circ=2-\sqrt3$`],
        pitfall: r`$\cot30^\circ=\sqrt3$, not $\tfrac{1}{\sqrt3}$.`,
      },
      {
        id: '(c)',
        text: r`Solve the equation $\operatorname{cosec}2\theta-\cot2\theta=4\sin2\theta$, for $0^\circ<\theta<180^\circ$.`,
        fields: [
          {
            label: '$\\theta=$ (degrees)',
            answer: ['arccos(1/sqrt8)*180/pi', '180-arccos(1/sqrt8)*180/pi'],
            dp: 1,
          },
        ],
        scheme: [
          ['M1', r`Use part (a) to reach $\tan\theta=8\sin\theta\cos\theta$`],
          ['A1', r`Obtain $\cos^2\theta=\tfrac18$, or an equivalent such as $\tan^2\theta=7$`],
          ['A1', r`Obtain $69.3^\circ$`],
          ['A1', r`Obtain $110.7^\circ$ and no others in the interval`],
        ],
        solution: [
          r`$\tan\theta=4\times2\sin\theta\cos\theta$`,
          r`$\sin\theta\ne0$ in this interval, so $\dfrac{1}{\cos\theta}=8\cos\theta$ and $\cos^2\theta=\tfrac18$.`,
          r`$\cos\theta=\pm0.35355$, so $\theta=69.3^\circ$ or $110.7^\circ$.`,
        ],
        pitfall: r`Taking only the positive square root loses $110.7^\circ$.`,
      },
    ],
  },
  {
    id: 'compound-angle',
    paper: 3,
    topic: 'Trigonometry',
    title: 'Equation using a compound angle',
    parts: [
      {
        id: '',
        text: r`Solve the equation $\tan(\theta+45^\circ)=6\tan\theta$, for $0^\circ<\theta<180^\circ$.`,
        fields: [{ label: '$\\theta=$ (degrees)', answer: ['arctan(1/2)*180/pi', 'arctan(1/3)*180/pi'], dp: 1 }],
        scheme: [
          ['M1', r`Use the $\tan(A+B)$ formula to obtain an equation in $\tan\theta$`],
          ['A1', r`Obtain $\dfrac{\tan\theta+1}{1-\tan\theta}=6\tan\theta$`],
          ['A1', r`Obtain $6\tan^2\theta-5\tan\theta+1=0$`],
          ['M1', r`Solve a 3-term quadratic in $\tan\theta$ and find a value of $\theta$`],
          ['A1', r`Obtain $18.4^\circ$ and $26.6^\circ$ and no others in the interval`],
        ],
        solution: [
          r`$\dfrac{\tan\theta+1}{1-\tan\theta}=6\tan\theta$`,
          r`$\tan\theta+1=6\tan\theta-6\tan^2\theta$, so $6\tan^2\theta-5\tan\theta+1=0$.`,
          r`$(2\tan\theta-1)(3\tan\theta-1)=0$, so $\tan\theta=\tfrac12$ or $\tfrac13$.`,
          r`$\theta=26.6^\circ$ or $18.4^\circ$`,
        ],
        pitfall: r`$\tan(\theta+45^\circ)$ is not $\tan\theta+\tan45^\circ$.`,
      },
    ],
  },
  {
    id: 'implicit',
    paper: 3,
    topic: 'Differentiation',
    title: 'Implicit differentiation',
    context: r`The equation of a curve is $2x^2-xy+y^2=14$.`,
    parts: [
      {
        id: '(a)',
        text: r`Show that $\dfrac{dy}{dx}=\dfrac{y-4x}{2y-x}$.`,
        scheme: [
          ['B1', r`State or imply that the derivative of $xy$ is $y+x\dfrac{dy}{dx}$`],
          ['B1', r`State or imply that the derivative of $y^2$ is $2y\dfrac{dy}{dx}$`],
          ['M1', r`Equate the derivative of the left side to zero and solve for $\dfrac{dy}{dx}$`],
          ['A1', r`Obtain the given answer correctly`],
        ],
        solution: [
          r`$4x-\left(y+x\dfrac{dy}{dx}\right)+2y\dfrac{dy}{dx}=0$`,
          r`$(2y-x)\dfrac{dy}{dx}=y-4x$`,
          r`$\dfrac{dy}{dx}=\dfrac{y-4x}{2y-x}$`,
        ],
        pitfall: r`The minus sign applies to both terms from the product rule. Use the bracket.`,
      },
      {
        id: '(b)',
        text: r`Find the coordinates of the points on the curve at which the tangent is parallel to the $x$-axis.`,
        fields: [
          { label: 'The point with $x>0$: $x=$', answer: '1' },
          { label: '$y=$', answer: '4' },
          { label: 'The point with $x<0$: $x=$', answer: '-1' },
          { label: '$y=$', answer: '-4' },
        ],
        scheme: [
          ['M1', r`Set the numerator equal to zero, giving $y=4x$`],
          ['M1', r`Substitute into the equation of the curve to obtain an equation in one variable`],
          ['A1', r`Obtain $(1,4)$`],
          ['A1', r`Obtain $(-1,-4)$`],
        ],
        solution: [
          r`$\dfrac{dy}{dx}=0$ when $y=4x$.`,
          r`$2x^2-4x^2+16x^2=14$, so $x^2=1$.`,
          r`The points are $(1,4)$ and $(-1,-4)$.`,
        ],
        pitfall: r`Substitute back into the curve, not into $\dfrac{dy}{dx}$. Setting the denominator to zero finds tangents parallel to the $y$-axis instead.`,
      },
    ],
  },
  {
    id: 'parametric',
    paper: 3,
    topic: 'Differentiation',
    title: 'Parametric equations',
    context: r`The parametric equations of a curve are $x=2t+\ln t$, $y=t^2+t$, for $t>0$.`,
    parts: [
      {
        id: '(a)',
        text: r`Show that $\dfrac{dy}{dx}=t$.`,
        scheme: [
          ['B1', r`State $\dfrac{dx}{dt}=2+\dfrac1t$ and $\dfrac{dy}{dt}=2t+1$`],
          ['M1', r`Use $\dfrac{dy}{dx}=\dfrac{dy}{dt}\div\dfrac{dx}{dt}$`],
          ['A1', r`Obtain $t$ with the cancelling shown`],
        ],
        solution: [
          r`$\dfrac{dx}{dt}=2+\dfrac1t=\dfrac{2t+1}{t}$ and $\dfrac{dy}{dt}=2t+1$`,
          r`$\dfrac{dy}{dx}=(2t+1)\times\dfrac{t}{2t+1}=t$`,
        ],
        pitfall: r`The answer is given, so write $2+\tfrac1t$ as a single fraction and show the factor that cancels.`,
      },
      {
        id: '(b)',
        text: r`Find the equation of the tangent to the curve at the point where the gradient is 2. Give your answer in the form $y=mx+c$, where $c$ is exact.`,
        fields: [{ label: '$y=$', answer: '2x-2-2ln2', exact: true }],
        scheme: [
          ['B1', r`State or imply that $t=2$, so the point is $(4+\ln2,\,6)$`],
          ['M1', r`Form the equation of a line with gradient 2 through their point`],
          ['A1', r`Obtain $y=2x-2-2\ln2$`],
        ],
        solution: [
          r`$t=2$, so $x=4+\ln2$ and $y=6$.`,
          r`$y-6=2(x-4-\ln2)$`,
          r`$y=2x-2-2\ln2$`,
        ],
        pitfall: r`Multiply the whole bracket by 2, including $\ln2$.`,
      },
    ],
  },
  {
    id: 'stationary-point',
    paper: 3,
    topic: 'Differentiation',
    title: 'Stationary point of a product',
    context: r`A curve has equation $y=e^{-2x}\tan x$, for $0\le x<\tfrac12\pi$.`,
    parts: [
      {
        id: '(a)',
        text: r`Show that $\dfrac{dy}{dx}=e^{-2x}(1-\tan x)^2$.`,
        scheme: [
          ['M1', r`Use the product rule`],
          ['A1', r`Obtain $e^{-2x}\sec^2x-2e^{-2x}\tan x$`],
          ['M1', r`Use $\sec^2x=1+\tan^2x$`],
          ['A1', r`Obtain the given answer correctly`],
        ],
        solution: [
          r`$\dfrac{dy}{dx}=e^{-2x}\sec^2x-2e^{-2x}\tan x$`,
          r`$=e^{-2x}(1+\tan^2x-2\tan x)$`,
          r`$=e^{-2x}(1-\tan x)^2$`,
        ],
        pitfall: r`The derivative of $e^{-2x}$ is $-2e^{-2x}$. Losing the $-2$ is the most common slip here.`,
      },
      {
        id: '(b)',
        text: r`Find the exact coordinates of the stationary point.`,
        fields: [
          { label: '$x=$', answer: 'pi/4', exact: true },
          { label: '$y=$', answer: 'e^(-pi/2)', exact: true },
        ],
        scheme: [
          ['B1', r`Obtain $x=\tfrac14\pi$`],
          ['B1', r`Obtain $y=e^{-\frac12\pi}$`],
        ],
        solution: [
          r`$e^{-2x}\ne0$, so $\tan x=1$ and $x=\tfrac14\pi$.`,
          r`$y=e^{-\frac12\pi}\times1=e^{-\frac12\pi}$`,
        ],
        pitfall: r`Work in radians. Calculus with trigonometric functions is only valid in radians, so $x=45^\circ$ earns nothing.`,
      },
    ],
  },
  {
    id: 'parts-area',
    paper: 3,
    topic: 'Integration',
    title: 'Integration by parts',
    context: r`A curve has equation $y=x^2\ln x$, for $x>0$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the exact coordinates of the minimum point of the curve.`,
        fields: [
          { label: '$x=$', answer: 'e^(-1/2)', exact: true },
          { label: '$y=$', answer: '-1/(2e)', exact: true },
        ],
        scheme: [
          ['M1', r`Use the product rule`],
          ['A1', r`Obtain $2x\ln x+x$`],
          ['M1', r`Equate to zero and solve for $x$, reaching $\ln x=k$`],
          ['A1', r`Obtain $x=e^{-\frac12}$`],
          ['A1', r`Obtain $y=-\dfrac{1}{2e}$`],
        ],
        solution: [
          r`$\dfrac{dy}{dx}=2x\ln x+x^2\times\dfrac1x=x(2\ln x+1)$`,
          r`$x\ne0$, so $\ln x=-\tfrac12$ and $x=e^{-\frac12}$.`,
          r`$y=\left(e^{-\frac12}\right)^2\times\left(-\tfrac12\right)=-\dfrac{1}{2e}$`,
        ],
        pitfall: r`“Exact” means leave $e$ in the answer. $0.607$ and $-0.184$ lose both accuracy marks.`,
      },
      {
        id: '(b)',
        text: r`Find the exact area of the region bounded by the curve, the $x$-axis and the line $x=e$.`,
        fields: [{ label: 'Area', answer: '(2e^3+1)/9', exact: true }],
        scheme: [
          ['M1', r`Integrate by parts, reaching $ax^3\ln x+b\displaystyle\int x^3\times\frac1x\,dx$`],
          ['A1', r`Obtain $\tfrac13x^3\ln x-\tfrac13\displaystyle\int x^2\,dx$`],
          ['A1', r`Obtain $\tfrac13x^3\ln x-\tfrac19x^3$`],
          ['M1', r`Use limits $1$ and $e$ correctly, having integrated twice`],
          ['A1', r`Obtain $\tfrac19(2e^3+1)$`],
        ],
        solution: [
          r`The curve meets the $x$-axis at $x=1$.`,
          r`$\displaystyle\int_1^e x^2\ln x\,dx=\left[\tfrac13x^3\ln x\right]_1^e-\int_1^e\tfrac13x^2\,dx$`,
          r`$=\left[\tfrac13x^3\ln x-\tfrac19x^3\right]_1^e$`,
          r`$=\tfrac13e^3-\tfrac19e^3+\tfrac19=\tfrac19(2e^3+1)$`,
        ],
        pitfall: r`The lower limit gives $-\tfrac19$, not zero. Subtracting it adds $\tfrac19$.`,
      },
    ],
  },
  {
    id: 'substitution',
    paper: 3,
    topic: 'Integration',
    title: 'Integration by substitution',
    parts: [
      {
        id: '',
        text: r`Use the substitution $u=2+\sin x$ to find the exact value of $\displaystyle\int_0^{\frac12\pi}\frac{\sin2x}{2+\sin x}\,dx$.`,
        fields: [{ label: 'Value', answer: '2-4ln(3/2)', exact: true }],
        scheme: [
          ['B1', r`State or imply $du=\cos x\,dx$`],
          ['B1', r`Use $\sin2x=2\sin x\cos x$`],
          ['M1', r`Substitute throughout for $x$ and $dx$`],
          ['A1', r`Obtain $\displaystyle\int\frac{2(u-2)}{u}\,du$`],
          ['A1', r`Integrate to obtain $2u-4\ln u$`],
          ['A1', r`Use limits $2$ and $3$ to obtain $2-4\ln\tfrac32$`],
        ],
        solution: [
          r`$u=2+\sin x$, so $du=\cos x\,dx$ and $\sin x=u-2$.`,
          r`The limits become $u=2$ and $u=3$.`,
          r`$\displaystyle\int_0^{\frac12\pi}\frac{2\sin x\cos x}{2+\sin x}\,dx=\int_2^3\frac{2(u-2)}{u}\,du=\int_2^3\left(2-\frac4u\right)du$`,
          r`$=\Big[2u-4\ln u\Big]_2^3=2-4\ln\tfrac32$`,
        ],
        pitfall: r`Change the limits as soon as you change the variable. Using $0$ and $\tfrac12\pi$ with $u$ loses the last mark.`,
      },
    ],
  },
  {
    id: 'trig-powers',
    paper: 3,
    topic: 'Integration',
    title: 'Integrating a power of cosine',
    parts: [
      {
        id: '(a)',
        text: r`Show that $\cos^4x\equiv\tfrac18(3+4\cos2x+\cos4x)$.`,
        scheme: [
          ['M1', r`Use $\cos^2x\equiv\tfrac12(1+\cos2x)$`],
          ['A1', r`Obtain $\tfrac14(1+2\cos2x+\cos^22x)$`],
          ['M1', r`Use $\cos^22x\equiv\tfrac12(1+\cos4x)$`],
          ['A1', r`Obtain the given answer correctly`],
        ],
        solution: [
          r`$\cos^4x\equiv\left(\tfrac12(1+\cos2x)\right)^2\equiv\tfrac14(1+2\cos2x+\cos^22x)$`,
          r`$\equiv\tfrac14\left(1+2\cos2x+\tfrac12+\tfrac12\cos4x\right)$`,
          r`$\equiv\tfrac18(3+4\cos2x+\cos4x)$`,
        ],
        pitfall: r`$\cos^22x$ becomes $\cos4x$, not $\cos2x$. The angle doubles each time.`,
      },
      {
        id: '(b)',
        text: r`Hence find the exact value of $\displaystyle\int_0^{\frac14\pi}\cos^4x\,dx$.`,
        fields: [{ label: 'Value', answer: '3pi/32+1/4', exact: true }],
        scheme: [
          ['B1', r`Obtain $\tfrac18\big(3x+2\sin2x+\tfrac14\sin4x\big)$`],
          ['M1', r`Use limits correctly in an integral of the form $ax+b\sin2x+c\sin4x$`],
          ['A1', r`Obtain $\tfrac{3}{32}\pi+\tfrac14$`],
        ],
        solution: [
          r`$\tfrac18\Big[3x+2\sin2x+\tfrac14\sin4x\Big]_0^{\frac14\pi}$`,
          r`$=\tfrac18\left(\tfrac34\pi+2+0\right)=\tfrac{3}{32}\pi+\tfrac14$`,
        ],
        pitfall: r`Divide by the coefficient of $x$ when you integrate $\cos2x$ and $\cos4x$. Multiplying is the derivative.`,
      },
    ],
  },
  {
    id: 'iteration-stationary',
    paper: 3,
    topic: 'Numerical solution of equations',
    title: 'Iteration for a stationary point',
    context: r`The curve $y=x^2\cos x$, for $0<x<\tfrac12\pi$, has one stationary point, at $x=a$.`,
    parts: [
      {
        id: '(a)',
        text: r`Show that $a$ satisfies the equation $\tan x=\dfrac2x$.`,
        scheme: [
          ['M1', r`Use the product rule and equate the derivative to zero`],
          ['A1', r`Obtain $2x\cos x-x^2\sin x=0$`],
          ['A1', r`Obtain the given equation, showing the division by $\cos x$ and $x^2$`],
        ],
        solution: [
          r`$\dfrac{dy}{dx}=2x\cos x-x^2\sin x=0$`,
          r`$x\ne0$, so $x\sin x=2\cos x$.`,
          r`$\cos x\ne0$, so $\tan x=\dfrac2x$.`,
        ],
        pitfall: r`Show the line before the answer. Going straight from the derivative to the given equation loses the last mark.`,
      },
      {
        id: '(b)',
        text: r`Verify by calculation that $a$ lies between 1 and 1.2.`,
        scheme: [
          ['M1', r`Calculate the values of a relevant expression at $x=1$ and $x=1.2$`],
          ['A1', r`Complete the argument with correct values and a statement about the change of sign`],
        ],
        solution: [
          r`Let $f(x)=\tan x-\dfrac2x$.`,
          r`$f(1)=1.557-2=-0.443$ and $f(1.2)=2.572-1.667=0.905$.`,
          r`$f$ is continuous and changes sign, so $a$ lies between 1 and 1.2.`,
        ],
        pitfall: r`Write both values and the words “change of sign”. Degree mode gives $f(1)=-1.98$ and $f(1.2)=-1.65$, with no change.`,
      },
      {
        id: '(c)',
        text: r`Use the iterative formula $x_{n+1}=\tan^{-1}\left(\dfrac{2}{x_n}\right)$ to determine $a$ correct to 2 decimal places. Give the result of each iteration to 4 decimal places.`,
        fields: [{ label: '$a=$', answer: '1.08' }],
        scheme: [
          ['M1', r`Use the iterative formula correctly at least once`],
          ['A1', r`Obtain final answer 1.08`],
          ['A1', r`Show enough iterations to 4 d.p. to justify 1.08, or show a sign change in $(1.075,\,1.085)$`],
        ],
        solution: [
          r`Starting at $x_1=1.1$: $1.0680,\allowbreak\ 1.0803,\allowbreak\ 1.0755,\allowbreak\ 1.0774,\allowbreak\ 1.0767,\allowbreak\ \dots$`,
          r`The values settle on $1.08$ to 2 decimal places.`,
        ],
        pitfall: r`Give each iterate to the 4 decimal places asked for. Iterates to 2 decimal places do not justify the answer.`,
      },
    ],
  },
  {
    id: 'iteration-segment',
    paper: 3,
    topic: 'Numerical solution of equations',
    title: 'Iteration from a circle problem',
    context: r`A sector of a circle with radius $r$ and centre $O$ has angle $\theta$ radians, where $0<\theta<\pi$. The chord $AB$ divides the sector into a triangle and a segment of equal area.`,
    parts: [
      {
        id: '(a)',
        text: r`Show that $\theta=2\sin\theta$.`,
        scheme: [
          ['B1', r`State $\tfrac12r^2\theta$ for the sector and $\tfrac12r^2\sin\theta$ for the triangle`],
          ['M1', r`Form an equation using equal areas, e.g. triangle is half of sector`],
          ['A1', r`Obtain the given answer correctly`],
        ],
        solution: [
          r`The triangle is half of the sector: $\tfrac12r^2\sin\theta=\tfrac12\times\tfrac12r^2\theta$.`,
          r`So $\theta=2\sin\theta$.`,
        ],
        pitfall: r`State the two area formulae before you use them. In a “show that” question the examiner has to see where each term comes from.`,
      },
      {
        id: '(b)',
        text: r`Use the iterative formula $\theta_{n+1}=2\sin\theta_n$, with initial value $\theta_1=1.9$, to determine $\theta$ correct to 2 decimal places. Give the result of each iteration to 4 decimal places.`,
        fields: [{ label: '$\\theta=$', answer: '1.90' }],
        scheme: [
          ['M1', r`Use the iterative formula correctly at least once`],
          ['A1', r`Obtain final answer 1.90`],
          ['A1', r`Show enough iterations to 4 d.p. to justify 1.90, or show a sign change in $(1.895,\,1.905)$`],
        ],
        solution: [
          r`$1.9,\allowbreak\ 1.8926,\allowbreak\ 1.8973,\allowbreak\ 1.8943,\allowbreak\ 1.8962,\allowbreak\ 1.8950,\allowbreak\ 1.8958,\allowbreak\ 1.8953,\allowbreak\ \dots$`,
          r`The values close in on $1.8955$, which is $1.90$ to 2 decimal places.`,
        ],
        pitfall: r`Some early iterates round to 1.89, so two terms are not enough. Keep going, or prove it with a sign change.`,
      },
    ],
  },
  {
    id: 'vector-lines',
    paper: 3,
    topic: 'Vectors',
    title: 'Two intersecting lines',
    context: r`The lines $l$ and $m$ have equations $\mathbf r=\begin{pmatrix}3\\-1\\2\end{pmatrix}+\lambda\begin{pmatrix}1\\2\\-1\end{pmatrix}$ and $\mathbf r=\begin{pmatrix}1\\5\\-2\end{pmatrix}+\mu\begin{pmatrix}2\\-1\\1\end{pmatrix}$.`,
    parts: [
      {
        id: '(a)',
        text: r`Show that $l$ and $m$ intersect, and find the position vector of their point of intersection.`,
        fields: [{ label: 'Position vector', answer: '(5,3,0)', kind: 'vector' }],
        scheme: [
          ['M1', r`Equate at least two pairs of components and solve for $\lambda$ or $\mu$`],
          ['A1', r`Obtain $\lambda=2$ or $\mu=2$`],
          ['A1', r`Verify that all three component equations are satisfied`],
          ['A1', r`State that the position vector is $5\mathbf i+3\mathbf j$`],
        ],
        solution: [
          r`$3+\lambda=1+2\mu$ and $-1+2\lambda=5-\mu$`,
          r`From the first, $\lambda=2\mu-2$. Substituting: $4\mu-5=5-\mu$, so $\mu=2$ and $\lambda=2$.`,
          r`Third component: $2-\lambda=0$ and $-2+\mu=0$. These agree, so the lines intersect.`,
          r`The point of intersection is $5\mathbf i+3\mathbf j+0\mathbf k$.`,
        ],
        pitfall: r`Two equations always give values of $\lambda$ and $\mu$. Only the check in the third shows that the lines meet.`,
      },
      {
        id: '(b)',
        text: r`Find the acute angle between $l$ and $m$, in degrees.`,
        fields: [{ label: 'Angle (degrees)', answer: 'arccos(1/6)*180/pi', dp: 1 }],
        scheme: [
          ['M1', r`Evaluate the scalar product of the two direction vectors`],
          ['M1', r`Divide by the product of the moduli and use inverse cosine`],
          ['A1', r`Obtain $80.4^\circ$`],
        ],
        solution: [
          r`$\begin{pmatrix}1\\2\\-1\end{pmatrix}\cdot\begin{pmatrix}2\\-1\\1\end{pmatrix}=2-2-1=-1$`,
          r`$\cos\theta=\dfrac{-1}{\sqrt6\sqrt6}=-\dfrac16$, so $\theta=99.6^\circ$.`,
          r`The acute angle is $180^\circ-99.6^\circ=80.4^\circ$.`,
        ],
        pitfall: r`Use the direction vectors, not the position vectors, and subtract from $180^\circ$ if the cosine is negative.`,
      },
    ],
  },
  {
    id: 'vector-foot',
    paper: 3,
    topic: 'Vectors',
    title: 'Foot of a perpendicular',
    context: r`The line $l$ has equation $\mathbf r=\mathbf i+2\mathbf k+\lambda(2\mathbf i+\mathbf j+2\mathbf k)$. The point $P$ has position vector $6\mathbf i+4\mathbf j+4\mathbf k$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the position vector of the foot of the perpendicular from $P$ to $l$.`,
        fields: [{ label: 'Position vector', answer: '(5,2,6)', kind: 'vector' }],
        scheme: [
          ['B1', r`Express $\overrightarrow{PN}$ in terms of $\lambda$ for a general point $N$ on $l$`],
          ['M1', r`Equate the scalar product of $\overrightarrow{PN}$ and the direction of $l$ to zero`],
          ['A1', r`Obtain $\lambda=2$`],
          ['A1', r`Obtain $5\mathbf i+2\mathbf j+6\mathbf k$`],
        ],
        solution: [
          r`$\overrightarrow{PN}=\begin{pmatrix}1+2\lambda\\\lambda\\2+2\lambda\end{pmatrix}-\begin{pmatrix}6\\4\\4\end{pmatrix}=\begin{pmatrix}2\lambda-5\\\lambda-4\\2\lambda-2\end{pmatrix}$`,
          r`$2(2\lambda-5)+(\lambda-4)+2(2\lambda-2)=0$, so $9\lambda=18$ and $\lambda=2$.`,
          r`$\overrightarrow{ON}=5\mathbf i+2\mathbf j+6\mathbf k$`,
        ],
        pitfall: r`The perpendicular vector is $\overrightarrow{PN}$, not $\overrightarrow{ON}$. Setting $\overrightarrow{ON}\cdot\mathbf d=0$ finds the point closest to the origin.`,
      },
      {
        id: '(b)',
        text: r`Find the perpendicular distance from $P$ to $l$.`,
        fields: [{ label: 'Distance', answer: '3' }],
        scheme: [
          ['M1', r`Find the modulus of $\overrightarrow{PN}$`],
          ['A1', r`Obtain 3`],
        ],
        solution: [r`$\overrightarrow{PN}=\begin{pmatrix}-1\\-2\\2\end{pmatrix}$, so the distance is $\sqrt{1+4+4}=3$.`],
        pitfall: r`Square the negative components before adding. The distance cannot be less than the largest of them.`,
      },
      {
        id: '(c)',
        text: r`Find the position vector of the reflection of $P$ in $l$.`,
        fields: [{ label: 'Position vector', answer: '(4,0,8)', kind: 'vector' }],
        scheme: [
          ['M1', r`Use a correct method, e.g. $\overrightarrow{OP'}=\overrightarrow{OP}+2\overrightarrow{PN}$`],
          ['A1', r`Obtain $4\mathbf i+8\mathbf k$`],
        ],
        solution: [
          r`$\overrightarrow{OP'}=\begin{pmatrix}6\\4\\4\end{pmatrix}+2\begin{pmatrix}-1\\-2\\2\end{pmatrix}=\begin{pmatrix}4\\0\\8\end{pmatrix}$`,
        ],
        pitfall: r`Check that $N$ is the midpoint of $P$ and its reflection.`,
      },
    ],
  },
  {
    id: 'de-separable',
    paper: 3,
    topic: 'Differential equations',
    title: 'Separating the variables',
    context: r`The variables $x$ and $y$ satisfy the differential equation $\cos^2x\,\dfrac{dy}{dx}=y^2\tan x$, for $0\le x<\tfrac14\pi$. It is given that $y=2$ when $x=0$.`,
    parts: [
      {
        id: '(a)',
        text: r`Solve the differential equation, obtaining an expression for $y$ in terms of $x$.`,
        fields: [{ label: '$y=$', answer: '2/(1-(tan x)^2)', exact: true }],
        scheme: [
          ['B1', r`Separate variables correctly: $\displaystyle\int\frac{1}{y^2}\,dy=\int\tan x\sec^2x\,dx$`],
          ['B1', r`Obtain the term $-\dfrac1y$`],
          ['M1', r`Obtain a term of the form $k\tan^2x$ or $k\sec^2x$`],
          ['A1', r`Obtain $\tfrac12\tan^2x$ or $\tfrac12\sec^2x$`],
          ['M1', r`Use $x=0$, $y=2$ to find a constant`],
          ['A1', r`Obtain $y=\dfrac{2}{1-\tan^2x}$, or an equivalent`],
        ],
        solution: [
          r`$\displaystyle\int\frac{1}{y^2}\,dy=\int\tan x\sec^2x\,dx$`,
          r`$-\dfrac1y=\tfrac12\tan^2x+c$`,
          r`$x=0$, $y=2$: $c=-\tfrac12$.`,
          r`$\dfrac1y=\tfrac12(1-\tan^2x)$, so $y=\dfrac{2}{1-\tan^2x}$.`,
        ],
        pitfall: r`Add $+c$ as soon as you integrate. Adding it after rearranging gives a different, wrong equation.`,
      },
      {
        id: '(b)',
        text: r`Find the value of $y$ when $x=\tfrac16\pi$.`,
        fields: [{ label: '$y=$', answer: '3' }],
        scheme: [['B1', r`Obtain $y=3$`]],
        solution: [r`$\tan^2\tfrac16\pi=\tfrac13$, so $y=\dfrac{2}{1-\frac13}=3$.`],
        pitfall: r`Use radian mode, or the exact value $\tan\tfrac16\pi=\tfrac{1}{\sqrt3}$.`,
      },
    ],
  },
  {
    id: 'de-logistic',
    paper: 3,
    topic: 'Differential equations',
    title: 'Modelling a population',
    context: r`The number of fish in a lake after $t$ years is modelled as a continuous variable $N$ that satisfies the differential equation $\dfrac{dN}{dt}=\dfrac{N(1800-N)}{3600}$. When $t=0$, $N=300$.`,
    parts: [
      {
        id: '(a)',
        text: r`Solve the differential equation, obtaining an expression for $N$ in terms of $t$.`,
        fields: [{ label: '$N=$', answer: '1800/(1+5e^(-t/2))', exact: true }],
        scheme: [
          ['B1', r`Separate variables correctly`],
          ['M1', r`Express $\dfrac{1}{N(1800-N)}$ in partial fractions`],
          ['A1', r`Obtain $\dfrac{1}{1800}\Big(\dfrac1N+\dfrac{1}{1800-N}\Big)$`],
          ['A1', r`Integrate to obtain $\ln N-\ln(1800-N)=\tfrac12t+c$, or an equivalent`],
          ['M1', r`Use $t=0$, $N=300$ to find a constant`],
          ['M1', r`Remove logarithms and rearrange to make $N$ the subject`],
          ['A1', r`Obtain $N=\dfrac{1800}{1+5e^{-\frac12t}}$, or an equivalent`],
        ],
        solution: [
          r`$\displaystyle\int\frac{1}{N(1800-N)}\,dN=\int\frac{1}{3600}\,dt$`,
          r`$\dfrac{1}{1800}\displaystyle\int\Big(\frac1N+\frac{1}{1800-N}\Big)dN=\frac{t}{3600}+\text{constant}$`,
          r`$\ln\dfrac{N}{1800-N}=\tfrac12t+c$, and $t=0$, $N=300$ gives $c=\ln\tfrac15$.`,
          r`$\dfrac{N}{1800-N}=\tfrac15e^{\frac12t}$`,
          r`$N=\dfrac{1800e^{\frac12t}}{5+e^{\frac12t}}=\dfrac{1800}{1+5e^{-\frac12t}}$`,
        ],
        pitfall: r`$\displaystyle\int\frac{1}{1800-N}\,dN=-\ln(1800-N)$. Missing the minus sign loses every accuracy mark after it.`,
      },
      {
        id: '(b)',
        text: r`Find the time taken for the number of fish to reach 900.`,
        fields: [{ label: '$t=$ (years)', answer: '2ln5' }],
        scheme: [
          ['M1', r`Substitute $N=900$ and solve for $t$ using logarithms`],
          ['A1', r`Obtain $t=3.22$`],
        ],
        solution: [r`$1+5e^{-\frac12t}=2$, so $e^{\frac12t}=5$ and $t=2\ln5=3.22$.`],
        pitfall: r`Substituting into $\ln\dfrac{N}{1800-N}=\tfrac12t+\ln\tfrac15$ is quicker and avoids errors made when rearranging.`,
      },
      {
        id: '(c)',
        text: r`State what happens to the number of fish when $t$ becomes large.`,
        fields: [{ label: 'The number approaches', answer: '1800' }],
        scheme: [['B1', r`State that $N$ approaches 1800`]],
        solution: [r`As $t\to\infty$, $e^{-\frac12t}\to0$, so $N\to1800$.`],
        pitfall: r`Say “approaches 1800”. “Increases” alone is not enough, and the model never reaches 1800.`,
      },
    ],
  },
  {
    id: 'complex-roots',
    paper: 3,
    topic: 'Complex numbers',
    title: 'Square roots of a complex number',
    context: r`The complex number $u$ is defined by $u=\dfrac{7+i}{1-i}$.`,
    parts: [
      {
        id: '(a)',
        text: r`Showing all your working and without using a calculator, express $u$ in the form $x+iy$, where $x$ and $y$ are real.`,
        fields: [{ label: '$u=$', answer: '3+4i' }],
        scheme: [
          ['M1', r`Multiply the numerator and denominator by $1+i$`],
          ['A1', r`Obtain numerator $6+8i$ or denominator 2`],
          ['A1', r`Obtain $3+4i$`],
        ],
        solution: [
          r`$u=\dfrac{(7+i)(1+i)}{(1-i)(1+i)}=\dfrac{7+7i+i+i^2}{2}$`,
          r`$=\dfrac{6+8i}{2}=3+4i$`,
        ],
        pitfall: r`“Without using a calculator” means each step of the multiplication must be visible. The answer alone earns nothing.`,
      },
      {
        id: '(b)',
        text: r`Find the square roots of $u$, giving your answers in the form $a+ib$, where $a$ and $b$ are real.`,
        fields: [{ label: 'Square roots', answer: ['2+i', '-2-i'] }],
        scheme: [
          ['M1', r`Square $a+ib$ and equate real and imaginary parts to 3 and 4`],
          ['A1', r`Obtain $a^2-b^2=3$ and $2ab=4$`],
          ['M1', r`Eliminate one unknown and solve for the other`],
          ['A1', r`Obtain $a^4-3a^2-4=0$ or $b^4+3b^2-4=0$`],
          ['A1', r`Obtain $2+i$ and $-2-i$`],
        ],
        solution: [
          r`$(a+ib)^2=a^2-b^2+2abi=3+4i$`,
          r`$a^2-b^2=3$ and $b=\dfrac2a$, so $a^2-\dfrac{4}{a^2}=3$.`,
          r`$a^4-3a^2-4=(a^2-4)(a^2+1)=0$`,
          r`$a$ is real, so $a=\pm2$ and $b=\pm1$.`,
          r`The square roots are $2+i$ and $-2-i$.`,
        ],
        pitfall: r`Reject $a^2=-1$, because $a$ is real. Pair the signs using $ab=2$: $2-i$ is not a root.`,
      },
    ],
  },
  {
    id: 'complex-cubic',
    paper: 3,
    topic: 'Complex numbers',
    title: 'Cubic with a complex root',
    context: r`The complex number $1+2i$ is a root of the equation $z^3+z^2-z+k=0$, where $k$ is real.`,
    parts: [
      {
        id: '(a)',
        text: r`Showing your working, find the value of $k$.`,
        fields: [{ label: '$k=$', answer: '15' }],
        scheme: [
          ['M1', r`Substitute $1+2i$ and attempt to expand both $z^2$ and $z^3$`],
          ['A1', r`Obtain $z^2=-3+4i$ and $z^3=-11-2i$`],
          ['A1', r`Obtain $k=15$`],
        ],
        solution: [
          r`$(1+2i)^2=1+4i-4=-3+4i$`,
          r`$(1+2i)^3=(1+2i)(-3+4i)=-3+4i-6i-8=-11-2i$`,
          r`$(-11-2i)+(-3+4i)-(1+2i)+k=0$, so $-15+k=0$ and $k=15$.`,
        ],
        pitfall: r`Use $i^2=-1$ at every step. The imaginary parts must cancel, which is a free check.`,
      },
      {
        id: '(b)',
        text: r`Find the other two roots of the equation.`,
        fields: [{ label: 'Other roots', answer: ['1-2i', '-3'] }],
        scheme: [
          ['B1', r`State that $1-2i$ is a root`],
          ['M1', r`Use a correct method to find a quadratic factor with zeros $1\pm2i$`],
          ['A1', r`Obtain $z^2-2z+5$`],
          ['A1', r`Obtain the root $-3$`],
        ],
        solution: [
          r`The coefficients are real, so $1-2i$ is also a root.`,
          r`Sum of this pair $=2$ and product $=5$, so $z^2-2z+5$ is a factor.`,
          r`$z^3+z^2-z+15=(z^2-2z+5)(z+3)$, so the third root is $-3$.`,
        ],
        pitfall: r`Say why $1-2i$ is a root: complex roots come in conjugate pairs when the coefficients are real.`,
      },
    ],
  },
  {
    id: 'argand-circle',
    paper: 3,
    topic: 'Complex numbers',
    title: 'Region on an Argand diagram',
    parts: [
      {
        id: '(a)',
        text: r`On a sketch of an Argand diagram, shade the region whose points represent complex numbers $z$ satisfying the inequality $|z-3-4i|\le2$.`,
        scheme: [
          ['B1', r`Show a circle with centre $3+4i$`],
          ['B1', r`Show a circle with radius 2, and shade its interior`],
        ],
        solution: [
          r`$|z-(3+4i)|$ is the distance from $z$ to $3+4i$.`,
          r`The region is the inside of the circle with centre $(3,4)$ and radius 2, including the boundary. The circle does not reach either axis.`,
        ],
        pitfall: r`Use the same scale on both axes and mark the centre and radius. A circle that touches an axis here shows the wrong radius.`,
      },
      {
        id: '(b)',
        text: r`Find the greatest value of $|z|$ for points in this region.`,
        fields: [{ label: 'Greatest $|z|$', answer: '7' }],
        scheme: [
          ['M1', r`Add the radius to the distance from the origin to the centre`],
          ['A1', r`Obtain 7`],
        ],
        solution: [r`The centre is $\sqrt{3^2+4^2}=5$ from the origin, so the greatest value is $5+2=7$.`],
        pitfall: r`The furthest point lies on the line from the origin through the centre, not at the top of the circle.`,
      },
      {
        id: '(c)',
        text: r`Find the greatest value of $\arg z$ for points in this region, in radians.`,
        fields: [{ label: 'Greatest $\\arg z$', answer: 'arctan(4/3)+arcsin(2/5)' }],
        scheme: [
          ['M1', r`Identify the tangent from the origin to the circle`],
          ['M1', r`Evaluate $\tan^{-1}\tfrac43+\sin^{-1}\tfrac25$`],
          ['A1', r`Obtain 1.34`],
        ],
        solution: [
          r`The argument is greatest where a line from $O$ is a tangent to the circle.`,
          r`The centre has argument $\tan^{-1}\tfrac43=0.9273$.`,
          r`The tangent makes an angle $\sin^{-1}\tfrac25=0.4115$ with the line to the centre.`,
          r`Greatest $\arg z=0.9273+0.4115=1.34$`,
        ],
        pitfall: r`The right angle is at the point of contact, so the 5 is the hypotenuse. Use $\sin^{-1}\tfrac25$, not $\tan^{-1}\tfrac25$.`,
      },
    ],
  },
  {
    id: 'complex-polar',
    paper: 3,
    topic: 'Complex numbers',
    title: 'Modulus and argument',
    context: r`The complex numbers $u$ and $v$ are given by $u=-\sqrt3+i$ and $v=1+i$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the modulus and argument of $u$. Give the argument in the interval $-\pi<\theta\le\pi$.`,
        fields: [
          { label: '$|u|=$', answer: '2' },
          { label: '$\\arg u=$', answer: '5pi/6', exact: true },
        ],
        scheme: [
          ['B1', r`State that the modulus is 2`],
          ['B1', r`State that the argument is $\tfrac56\pi$`],
        ],
        solution: [
          r`$|u|=\sqrt{3+1}=2$`,
          r`$u$ is in the second quadrant, so $\arg u=\pi-\tan^{-1}\tfrac{1}{\sqrt3}=\tfrac56\pi$.`,
        ],
        pitfall: r`A calculator gives $\tan^{-1}\left(-\tfrac{1}{\sqrt3}\right)=-\tfrac16\pi$, which is in the wrong quadrant. Sketch the point first.`,
      },
      {
        id: '(b)',
        text: r`Hence find the exact modulus and argument of $\dfrac{u^2}{v}$. Give the argument in the interval $-\pi<\theta\le\pi$.`,
        fields: [
          { label: 'Modulus', answer: '2sqrt2', exact: true },
          { label: 'Argument', answer: '-7pi/12', exact: true },
        ],
        scheme: [
          ['B1', r`State or imply $|v|=\sqrt2$ and $\arg v=\tfrac14\pi$`],
          ['B1', r`Obtain modulus $2\sqrt2$`],
          ['M1', r`Use $2\arg u-\arg v$`],
          ['A1', r`Obtain argument $-\tfrac{7}{12}\pi$`],
        ],
        solution: [
          r`$\left|\dfrac{u^2}{v}\right|=\dfrac{2^2}{\sqrt2}=2\sqrt2$`,
          r`$2\times\tfrac56\pi-\tfrac14\pi=\tfrac{17}{12}\pi$`,
          r`This is greater than $\pi$, so subtract $2\pi$: the argument is $-\tfrac{7}{12}\pi$.`,
        ],
        pitfall: r`Bring the argument back into the interval. $\tfrac{17}{12}\pi$ loses the last mark.`,
      },
    ],
  },
];
