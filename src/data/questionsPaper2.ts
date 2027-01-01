import type { Question } from './types.ts';

const r = String.raw;
const exact = true;

export const PAPER_2_QUESTIONS: Question[] = [
  {
    id: 'p2-modulus',
    paper: 2,
    topic: 'Algebra',
    title: 'Modulus equation',
    parts: [
      {
        id: '(a)',
        text: r`Solve the equation $|3x-2|=|x+6|$.`,
        fields: [{ label: '$x=$', answer: ['4', '-1'] }],
        scheme: [
          ['M1', r`Form two linear equations, or square both sides to form a quadratic`],
          ['A1', r`Obtain $x=4$`],
          ['A1', r`Obtain $x=-1$`],
        ],
        solution: [r`$3x-2=x+6$ gives $x=4$.`, r`$3x-2=-(x+6)$ gives $4x=-4$, so $x=-1$.`],
        pitfall: r`The minus sign applies to the whole of $x+6$.`,
      },
      {
        id: '(b)',
        text: r`Hence solve the equation $|3e^{2y}-2|=|e^{2y}+6|$, giving your answer in exact form.`,
        fields: [{ label: '$y=$', answer: 'ln2', exact }],
        scheme: [
          ['M1', r`Solve $e^{2y}=k$ for a positive $k$ from part (a)`],
          ['A1', r`Obtain $y=\ln2$ only`],
        ],
        solution: [r`$e^{2y}=4$ or $e^{2y}=-1$. The second is impossible.`, r`$2y=\ln4$, so $y=\tfrac12\ln4=\ln2$.`],
        pitfall: r`$e^{2y}$ is always positive. Say that you reject $-1$.`,
      },
    ],
  },
  {
    id: 'p2-polynomial',
    paper: 2,
    topic: 'Algebra',
    title: 'Polynomial with a trigonometric equation',
    context: r`The polynomial $p(x)$ is defined by $p(x)=2x^3+ax^2+bx-3$, where $a$ and $b$ are constants. It is given that $(2x+1)$ is a factor of $p(x)$, and that the remainder is 25 when $p(x)$ is divided by $(x-2)$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the values of $a$ and $b$.`,
        fields: [
          { label: '$a=$', answer: '5' },
          { label: '$b=$', answer: '-4' },
        ],
        scheme: [
          ['M1', r`Substitute $x=-\tfrac12$ and equate to zero`],
          ['A1', r`Obtain $a-2b=13$, or equivalent`],
          ['M1', r`Substitute $x=2$ and equate to 25`],
          ['A1', r`Obtain $2a+b=6$, or equivalent`],
          ['A1', r`Obtain $a=5$ and $b=-4$`],
        ],
        solution: [
          r`$p\big(-\tfrac12\big)=-\tfrac14+\tfrac14a-\tfrac12b-3=0$, so $a-2b=13$.`,
          r`$p(2)=16+4a+2b-3=25$, so $2a+b=6$.`,
          r`Solving: $a=5$ and $b=-4$.`,
        ],
        pitfall: r`$2x+1=0$ gives $x=-\tfrac12$. Substituting $x=-1$ or $x=\tfrac12$ loses the method mark.`,
      },
      {
        id: '(b)',
        text: r`When $a$ and $b$ have these values, factorise $p(x)$ completely. Hence solve the equation $p(x)=0$.`,
        fields: [{ label: '$x=$', answer: ['-1/2', '1', '-3'] }],
        scheme: [
          ['M1', r`Divide $p(x)$ by $(2x+1)$, reaching $x^2+kx$ or better`],
          ['A1', r`Obtain $(2x+1)(x+3)(x-1)$`],
          ['A1', r`Obtain $x=-\tfrac12$, $x=-3$ and $x=1$`],
        ],
        solution: [r`$2x^3+5x^2-4x-3=(2x+1)(x^2+2x-3)$`, r`$=(2x+1)(x+3)(x-1)$`, r`$x=-\tfrac12$, $x=-3$ or $x=1$`],
        pitfall: r`“Completely” means three linear factors here, not one linear and one quadratic.`,
      },
      {
        id: '(c)',
        text: r`Hence solve the equation $p(\operatorname{cosec}\theta)=0$ for $0^\circ<\theta<360^\circ$.`,
        fields: [{ label: '$\\theta=$ (degrees)', answer: ['90', '180+arcsin(1/3)*180/pi', '360-arcsin(1/3)*180/pi'], dp: 1 }],
        scheme: [
          ['M1', r`Use $\sin\theta=\dfrac{1}{\operatorname{cosec}\theta}$ and reject $\operatorname{cosec}\theta=-\tfrac12$`],
          ['A1', r`Obtain $\theta=90^\circ$`],
          ['A1', r`Obtain $\theta=199.5^\circ$ and $340.5^\circ$`],
        ],
        solution: [
          r`$\operatorname{cosec}\theta=-\tfrac12$ would need $\sin\theta=-2$, which is impossible.`,
          r`$\operatorname{cosec}\theta=1$ gives $\sin\theta=1$ and $\theta=90^\circ$.`,
          r`$\operatorname{cosec}\theta=-3$ gives $\sin\theta=-\tfrac13$, so $\theta=199.5^\circ$ or $340.5^\circ$.`,
        ],
        pitfall: r`Cosec is one over sine, not one over cosine.`,
      },
    ],
  },
  {
    id: 'p2-logarithms',
    paper: 2,
    topic: 'Logarithms and exponentials',
    title: 'Logarithmic and exponential equations',
    parts: [
      {
        id: '(a)',
        text: r`Solve the equation $2\ln x-\ln(x+4)=\ln2$.`,
        fields: [{ label: '$x=$', answer: '4' }],
        scheme: [
          ['B1', r`Use the power law to obtain $\ln x^2$`],
          ['M1', r`Use the law for addition or subtraction to remove the logarithms`],
          ['A1', r`Obtain $x^2-2x-8=0$`],
          ['A1', r`Obtain $x=4$ only`],
        ],
        solution: [
          r`$\ln\dfrac{x^2}{x+4}=\ln2$, so $x^2=2(x+4)$.`,
          r`$x^2-2x-8=0$, so $(x-4)(x+2)=0$.`,
          r`$\ln x$ needs $x>0$, so $x=4$.`,
        ],
        pitfall: r`Check each root in the original equation. $x=-2$ would need $\ln(-2)$.`,
      },
      {
        id: '(b)',
        text: r`Solve the equation $5^{2x-1}=3^{x+2}$, giving your answer correct to 3 significant figures.`,
        fields: [{ label: '$x=$', answer: '(2ln3+ln5)/(2ln5-ln3)' }],
        scheme: [
          ['M1', r`Take logarithms and bring both powers down`],
          ['A1', r`Obtain $(2x-1)\ln5=(x+2)\ln3$`],
          ['A1', r`Obtain $x=1.80$`],
        ],
        solution: [
          r`$(2x-1)\ln5=(x+2)\ln3$`,
          r`$x(2\ln5-\ln3)=2\ln3+\ln5$`,
          r`$x=\dfrac{2\ln3+\ln5}{2\ln5-\ln3}=1.80$`,
        ],
        pitfall: r`Keep the brackets: $2x-1$ and $x+2$ are whole powers. Write 1.80, because 1.8 has only 2 significant figures.`,
      },
    ],
  },
  {
    id: 'p2-linear-form',
    paper: 2,
    topic: 'Logarithms and exponentials',
    title: 'Reducing to a straight line',
    parts: [
      {
        id: '',
        text: r`The variables $x$ and $y$ satisfy the equation $y=Ae^{-kx}$, where $A$ and $k$ are constants. The graph of $\ln y$ against $x$ is a straight line passing through the points $(1,2.6)$ and $(5,1.0)$. Find the value of $k$, and the value of $A$ correct to 3 significant figures.`,
        fields: [
          { label: '$k=$', answer: '0.4' },
          { label: '$A=$', answer: 'e^3' },
        ],
        scheme: [
          ['B1', r`State or imply $\ln y=\ln A-kx$`],
          ['M1', r`Equate the gradient of the line to $-k$`],
          ['A1', r`Obtain $k=0.4$`],
          ['A1', r`Obtain $\ln A=3$ and $A=20.1$`],
        ],
        solution: [
          r`$\ln y=\ln A-kx$`,
          r`The gradient is $\dfrac{1.0-2.6}{5-1}=-0.4$, so $k=0.4$.`,
          r`$2.6=\ln A-0.4$, so $\ln A=3$ and $A=e^3=20.1$.`,
        ],
        pitfall: r`The points already give values of $\ln y$. Do not take logarithms of 2.6 and 1.0.`,
      },
    ],
  },
  {
    id: 'p2-harmonic',
    paper: 2,
    topic: 'Trigonometry',
    title: 'The form R sin(θ − α)',
    parts: [
      {
        id: '(a)',
        text: r`Express $5\sin\theta-12\cos\theta$ in the form $R\sin(\theta-\alpha)$, where $R>0$ and $0^\circ<\alpha<90^\circ$. Give the value of $\alpha$ correct to 2 decimal places.`,
        fields: [
          { label: '$R=$', answer: '13' },
          { label: '$\\alpha=$ (degrees)', answer: 'arctan(12/5)*180/pi', dp: 2 },
        ],
        scheme: [
          ['B1', r`State $R=13$`],
          ['M1', r`Use $\tan\alpha=\tfrac{12}{5}$, or equivalent`],
          ['A1', r`Obtain $\alpha=67.38^\circ$`],
        ],
        solution: [
          r`$R\sin(\theta-\alpha)=R\cos\alpha\sin\theta-R\sin\alpha\cos\theta$`,
          r`$R\cos\alpha=5$ and $R\sin\alpha=12$`,
          r`$R=\sqrt{25+144}=13$ and $\tan\alpha=\tfrac{12}{5}$, so $\alpha=67.38^\circ$.`,
        ],
        pitfall: r`Expand and compare. Guessing gives $\tan\alpha=\tfrac5{12}$, which is the wrong way up here.`,
      },
      {
        id: '(b)',
        text: r`Hence solve the equation $5\sin\theta-12\cos\theta=6$ for $0^\circ\le\theta\le360^\circ$.`,
        fields: [
          {
            label: '$\\theta=$ (degrees)',
            answer: ['(arctan(12/5)+arcsin(6/13))*180/pi', '180+(arctan(12/5)-arcsin(6/13))*180/pi'],
            dp: 1,
          },
        ],
        scheme: [
          ['M1', r`Evaluate $\sin^{-1}\tfrac{6}{13}$, which is $27.49^\circ$`],
          ['A1', r`Obtain $\theta=94.9^\circ$`],
          ['M1', r`Use a correct method for the second angle`],
          ['A1', r`Obtain $\theta=219.9^\circ$`],
        ],
        solution: [
          r`$\sin(\theta-67.38^\circ)=\tfrac{6}{13}$`,
          r`$\theta-67.38^\circ=27.49^\circ$ or $180^\circ-27.49^\circ=152.51^\circ$`,
          r`$\theta=94.9^\circ$ or $\theta=219.9^\circ$`,
        ],
        pitfall: r`Subtract from $180^\circ$ before you add $\alpha$, not after.`,
      },
      {
        id: '(c)',
        text: r`State the greatest possible value of $\dfrac{1}{20+5\sin\theta-12\cos\theta}$ as $\theta$ varies.`,
        fields: [{ label: 'Greatest value', answer: '1/7', exact }],
        scheme: [
          ['M1', r`Use the least value of the denominator, $20-R$`],
          ['A1', r`Obtain $\tfrac17$`],
        ],
        solution: [r`The denominator is between $20-13=7$ and $20+13=33$.`, r`The fraction is greatest when the denominator is least: $\tfrac17$.`],
        pitfall: r`The greatest value of a fraction comes from the least denominator.`,
      },
    ],
  },
  {
    id: 'p2-implicit',
    paper: 2,
    topic: 'Differentiation',
    title: 'Implicit differentiation',
    context: r`A curve has equation $2x^2+xy+y^2=14$.`,
    parts: [
      {
        id: '(a)',
        text: r`Show that $\dfrac{dy}{dx}=-\dfrac{4x+y}{x+2y}$.`,
        scheme: [
          ['B1', r`Obtain $y+x\dfrac{dy}{dx}$ as the derivative of $xy$`],
          ['B1', r`Obtain $2y\dfrac{dy}{dx}$ as the derivative of $y^2$`],
          ['M1', r`Equate the whole derivative to zero and solve for $\dfrac{dy}{dx}$`],
          ['A1', r`Obtain the given result`],
        ],
        solution: [
          r`$4x+y+x\dfrac{dy}{dx}+2y\dfrac{dy}{dx}=0$`,
          r`$(x+2y)\dfrac{dy}{dx}=-(4x+y)$`,
          r`$\dfrac{dy}{dx}=-\dfrac{4x+y}{x+2y}$`,
        ],
        pitfall: r`The right side becomes 0. Leaving 14 there is a common slip.`,
      },
      {
        id: '(b)',
        text: r`Find the equation of the tangent to the curve at the point $(1,3)$.`,
        fields: [{ label: '$y=$', answer: '4-x', exact }],
        scheme: [
          ['M1', r`Substitute $x=1$ and $y=3$ and form a line through $(1,3)$`],
          ['A1', r`Obtain $x+y=4$, or equivalent`],
        ],
        solution: [r`The gradient is $-\dfrac{4+3}{1+6}=-1$.`, r`$y-3=-(x-1)$, so $y=4-x$.`],
        pitfall: r`Both $x$ and $y$ go into the gradient.`,
      },
    ],
  },
  {
    id: 'p2-quotient',
    paper: 2,
    topic: 'Differentiation',
    title: 'Quotient rule with an exponential',
    context: r`A curve has equation $y=\dfrac{e^{2x}}{2x+1}$, for $x>-\tfrac12$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the coordinates of the stationary point of the curve.`,
        fields: [
          { label: '$x=$', answer: '0' },
          { label: '$y=$', answer: '1' },
        ],
        scheme: [
          ['M1', r`Use the quotient rule, or the product rule`],
          ['A1', r`Obtain $\dfrac{2e^{2x}(2x+1)-2e^{2x}}{(2x+1)^2}$, or equivalent`],
          ['M1', r`Equate the numerator to zero and solve for $x$`],
          ['A1', r`Obtain $(0,1)$`],
        ],
        solution: [
          r`$\dfrac{dy}{dx}=\dfrac{2e^{2x}(2x+1)-2e^{2x}}{(2x+1)^2}=\dfrac{4xe^{2x}}{(2x+1)^2}$`,
          r`$e^{2x}$ is never zero, so $x=0$.`,
          r`$y=\dfrac{e^0}{1}=1$`,
        ],
        pitfall: r`$e^{2x}=0$ has no solution, and $e^0=1$, not 0.`,
      },
      {
        id: '(b)',
        text: r`Find the exact gradient of the curve at the point where $x=\tfrac12$.`,
        fields: [{ label: 'Gradient', answer: 'e/2', exact }],
        scheme: [
          ['M1', r`Substitute $x=\tfrac12$ into their derivative`],
          ['A1', r`Obtain $\tfrac12e$`],
        ],
        solution: [r`$\dfrac{4\times\frac12\times e}{2^2}=\tfrac12e$`],
        pitfall: r`“Exact” means leave $e$ in the answer.`,
      },
    ],
  },
  {
    id: 'p2-log-integral',
    paper: 2,
    topic: 'Integration',
    title: 'Integral leading to a logarithm',
    parts: [
      {
        id: '',
        text: r`Given that $\displaystyle\int_1^5\frac{6}{2x-1}\,dx=\ln k$, find the value of the integer $k$.`,
        fields: [{ label: '$k=$', answer: '729' }],
        scheme: [
          ['B1', r`Obtain $3\ln(2x-1)$`],
          ['M1', r`Substitute the limits correctly into $a\ln(2x-1)$`],
          ['M1', r`Use the power law to write the result as a single logarithm`],
          ['A1', r`Obtain $k=729$`],
        ],
        solution: [r`$\Big[3\ln(2x-1)\Big]_1^5=3\ln9-3\ln1$`, r`$=3\ln9=\ln9^3=\ln729$`],
        pitfall: r`Divide 6 by 2, the coefficient of $x$. And $3\ln9$ is $\ln9^3$, not $\ln27$.`,
      },
    ],
  },
  {
    id: 'p2-trapezium',
    paper: 2,
    topic: 'Integration',
    title: 'Trigonometric integral and trapezium rule',
    parts: [
      {
        id: '(a)',
        text: r`Find the exact value of $\displaystyle\int_0^{\frac16\pi}4\cos^2x\,dx$.`,
        fields: [{ label: 'Value', answer: 'pi/3+sqrt3/2', exact }],
        scheme: [
          ['B1', r`Write $4\cos^2x$ as $2+2\cos2x$`],
          ['B1', r`Integrate to obtain $2x+\sin2x$`],
          ['M1', r`Substitute the limits correctly`],
          ['A1', r`Obtain $\tfrac13\pi+\tfrac12\sqrt3$`],
        ],
        solution: [
          r`$4\cos^2x=2(1+\cos2x)=2+2\cos2x$`,
          r`$\Big[2x+\sin2x\Big]_0^{\frac16\pi}=\tfrac13\pi+\sin\tfrac13\pi$`,
          r`$=\tfrac13\pi+\tfrac12\sqrt3$`,
        ],
        pitfall: r`There is no direct rule for $\cos^2x$. Change it to $\cos2x$ first.`,
      },
      {
        id: '(b)',
        text: r`Use the trapezium rule with 3 intervals to estimate $\displaystyle\int_0^3\sqrt{1+2^x}\,dx$. Give your answer correct to 3 significant figures.`,
        fields: [{ label: 'Estimate', answer: '(sqrt2+2(sqrt3+sqrt5)+3)/2' }],
        scheme: [
          ['B1', r`Use $x=0,1,2,3$ to obtain $\sqrt2,\ \sqrt3,\ \sqrt5,\ 3$`],
          ['M1', r`Use the correct formula with $h=1$`],
          ['A1', r`Obtain 6.18`],
        ],
        solution: [
          r`$h=1$, and the values of $y$ are $1.4142$, $1.7321$, $2.2361$ and $3$.`,
          r`$\tfrac12\big(1.4142+2(1.7321+2.2361)+3\big)=6.18$`,
        ],
        pitfall: r`3 intervals need 4 values of $y$. Only the middle ones are doubled.`,
      },
      {
        id: '(c)',
        text: r`The curve $y=\sqrt{1+2^x}$ bends upwards between $x=0$ and $x=3$. State, with a reason, whether your answer to part (b) is an over-estimate or an under-estimate.`,
        scheme: [['B1', r`State “over-estimate” because the tops of the trapezia are above the curve`]],
        solution: [r`The curve bends upwards, so each chord lies above it. The trapezia include extra area, and the answer is an over-estimate.`],
        pitfall: r`The reason is about the chords and the curve. “Because it is an approximation” earns nothing.`,
      },
    ],
  },
  {
    id: 'p2-iteration',
    paper: 2,
    topic: 'Numerical solution of equations',
    title: 'Iteration from an integral',
    context: r`It is given that $\displaystyle\int_0^a(2e^{2x}+1)\,dx=9$, where $a$ is a positive constant.`,
    parts: [
      {
        id: '(a)',
        text: r`Show that $a=\tfrac12\ln(10-a)$.`,
        scheme: [
          ['B1', r`Integrate to obtain $e^{2x}+x$`],
          ['M1', r`Substitute the limits and equate to 9`],
          ['A1', r`Obtain $e^{2a}+a-1=9$`],
          ['A1', r`Obtain the given result`],
        ],
        solution: [
          r`$\Big[e^{2x}+x\Big]_0^a=e^{2a}+a-1=9$`,
          r`$e^{2a}=10-a$, so $2a=\ln(10-a)$.`,
          r`$a=\tfrac12\ln(10-a)$`,
        ],
        pitfall: r`The lower limit is not zero in value: $e^0=1$.`,
      },
      {
        id: '(b)',
        text: r`Show by calculation that the value of $a$ lies between 1.0 and 1.2.`,
        scheme: [
          ['M1', r`Evaluate $a-\tfrac12\ln(10-a)$, or equivalent, at $a=1.0$ and $a=1.2$`],
          ['A1', r`Obtain correct values with a change of sign, and a conclusion`],
        ],
        solution: [
          r`Let $f(a)=a-\tfrac12\ln(10-a)$.`,
          r`$f(1.0)=-0.099<0$ and $f(1.2)=0.113>0$.`,
          r`There is a change of sign, so $a$ lies between 1.0 and 1.2.`,
        ],
        pitfall: r`Write both values and the words “change of sign”. The values alone do not finish the argument.`,
      },
      {
        id: '(c)',
        text: r`Use an iterative formula based on the equation in part (a) to find the value of $a$ correct to 3 significant figures. Give the result of each iteration to 5 significant figures.`,
        fields: [{ label: '$a=$', answer: '1.0933964848075355' }],
        scheme: [
          ['M1', r`Use $a_{n+1}=\tfrac12\ln(10-a_n)$ correctly at least once`],
          ['A1', r`Obtain the final answer 1.09`],
          ['A1', r`Show enough iterations to 5 significant figures to justify 1.09`],
        ],
        solution: [
          r`$a_{n+1}=\tfrac12\ln(10-a_n)$ with $a_1=1$`,
          r`$1.0986,\allowbreak\ 1.0931,\allowbreak\ 1.0934,\allowbreak\ 1.0934,\allowbreak\ \dots$`,
          r`So $a=1.09$ to 3 significant figures.`,
        ],
        pitfall: r`Keep the full calculator value from one step to the next. Round only what you write down.`,
      },
    ],
  },
];
