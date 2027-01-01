import type { Question } from './types.ts';

const r = String.raw;
const exact = true;

export const PAPER_1_QUESTIONS: Question[] = [
  {
    id: 'p1-completed-square',
    paper: 1,
    topic: 'Quadratics',
    title: 'Completing the square',
    parts: [
      {
        id: '(a)',
        text: r`Express $2x^2-12x+7$ in the form $a(x+b)^2+c$, where $a$, $b$ and $c$ are constants.`,
        fields: [
          { label: '$a=$', answer: '2' },
          { label: '$b=$', answer: '-3' },
          { label: '$c=$', answer: '-11' },
        ],
        scheme: [
          ['B1', r`State $a=2$`],
          ['B1', r`Obtain $b=-3$`],
          ['B1', r`Obtain $c=-11$`],
        ],
        solution: [r`$2x^2-12x+7=2(x^2-6x)+7$`, r`$=2\big((x-3)^2-9\big)+7$`, r`$=2(x-3)^2-11$`],
        pitfall: r`The $-9$ is inside the bracket, so it is multiplied by 2. Forgetting that gives $c=-2$.`,
      },
      {
        id: '(b)',
        text: r`Hence find the set of values of $k$ for which the equation $2x^2-12x+7=k$ has no real roots.`,
        fields: [{ label: 'Range of $k$', answer: 'k<-11', kind: 'range', exact }],
        scheme: [
          ['M1', r`Compare $k$ with the least value of the quadratic, or use $b^2-4ac<0$`],
          ['A1', r`Obtain $k<-11$`],
        ],
        solution: [r`$2(x-3)^2\ge0$, so the least value of the quadratic is $-11$.`, r`The line $y=k$ misses the curve when $k<-11$.`],
        pitfall: r`When $k=-11$ there is one repeated real root, so the inequality is strict.`,
      },
      {
        id: '(c)',
        text: r`Solve the inequality $2x^2-12x+7\le21$.`,
        fields: [{ label: 'Range of $x$', answer: '-1<=x<=7', kind: 'range', exact }],
        scheme: [
          ['M1', r`Form a 3-term quadratic and find two critical values`],
          ['A1', r`Obtain $-1\le x\le7$`],
        ],
        solution: [r`$2x^2-12x-14\le0$, so $x^2-6x-7\le0$.`, r`$(x-7)(x+1)\le0$`, r`The curve is below the axis between the roots: $-1\le x\le7$.`],
        pitfall: r`Write one connected inequality. “$x\le-1$, $x\le7$” comes from treating each bracket separately, and it is wrong.`,
      },
    ],
  },
  {
    id: 'p1-line-and-curve',
    paper: 1,
    topic: 'Quadratics',
    title: 'A line meeting a curve',
    context: r`A curve has equation $y=x^2-4x+6$ and a line has equation $y=kx-3$, where $k$ is a constant.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the set of values of $k$ for which the line meets the curve at two distinct points.`,
        fields: [{ label: 'Range of $k$', answer: 'k<-10 or k>2', kind: 'range', exact }],
        scheme: [
          ['M1', r`Equate the line and the curve and form a 3-term quadratic in $x$`],
          ['M1', r`Use $b^2-4ac$ with their $a$, $b$ and $c$`],
          ['A1', r`Obtain critical values $k=2$ and $k=-10$`],
          ['A1', r`Obtain $k<-10$ or $k>2$`],
        ],
        solution: [
          r`$x^2-4x+6=kx-3$, so $x^2-(k+4)x+9=0$.`,
          r`Two distinct points need $(k+4)^2-36>0$.`,
          r`The critical values are $k+4=\pm6$, so $k=2$ and $k=-10$.`,
          r`$k<-10$ or $k>2$`,
        ],
        pitfall: r`The coefficient of $x$ is $-(k+4)$, all of it. Collect the terms in $x$ before you use the discriminant.`,
      },
      {
        id: '(b)',
        text: r`For the case $k=2$, the line is a tangent to the curve. Find the coordinates of the point of contact.`,
        fields: [
          { label: '$x=$', answer: '3' },
          { label: '$y=$', answer: '3' },
        ],
        scheme: [
          ['M1', r`Substitute $k=2$ and solve the quadratic for $x$`],
          ['A1', r`Obtain $(3,3)$`],
        ],
        solution: [r`$x^2-6x+9=0$, so $(x-3)^2=0$ and $x=3$.`, r`$y=2(3)-3=3$`],
        pitfall: r`“Coordinates” needs both values. A tangent gives a repeated root, which is a useful check.`,
      },
    ],
  },
  {
    id: 'p1-hidden-quadratic',
    paper: 1,
    topic: 'Quadratics',
    title: 'A quadratic in the square root of x',
    parts: [
      {
        id: '',
        text: r`Solve the equation $2x-9\sqrt x+10=0$.`,
        fields: [{ label: '$x=$', answer: ['4', '25/4'], exact }],
        scheme: [
          ['M1', r`Use $u=\sqrt x$ to form a 3-term quadratic, or isolate $9\sqrt x$ and square`],
          ['M1', r`Solve the quadratic`],
          ['A1', r`Obtain $\sqrt x=2$ and $\sqrt x=\tfrac52$`],
          ['A1', r`Obtain $x=4$ and $x=\tfrac{25}{4}$`],
        ],
        solution: [
          r`Let $u=\sqrt x$. Then $2u^2-9u+10=0$.`,
          r`$(2u-5)(u-2)=0$, so $u=\tfrac52$ or $u=2$.`,
          r`$x=u^2$, so $x=\tfrac{25}{4}$ or $x=4$.`,
        ],
        pitfall: r`Square the values of $u$ at the end. Stopping at $2$ and $\tfrac52$ loses the last mark, and so does taking their square roots.`,
      },
    ],
  },
  {
    id: 'p1-functions',
    paper: 1,
    topic: 'Functions',
    title: 'Range, inverse and composite',
    context: r`The functions $f$ and $g$ are defined by $f(x)=x^2-6x+14$ for $x\ge3$, and $g(x)=2x+1$ for $x\in\mathbb R$.`,
    parts: [
      {
        id: '(a)',
        text: r`Express $f(x)$ in the form $(x-a)^2+b$ and hence state the range of $f$. Write the range as an inequality in $y$, where $y=f(x)$.`,
        fields: [{ label: 'Range of $f$', answer: 'y>=5', kind: 'range', exact }],
        scheme: [
          ['B1', r`Obtain $(x-3)^2+5$`],
          ['B1', r`State $y\ge5$`],
        ],
        solution: [r`$f(x)=(x-3)^2-9+14=(x-3)^2+5$`, r`$x=3$ is in the domain, so the least value is 5 and the range is $y\ge5$.`],
        pitfall: r`The range is about $f(x)$, not $x$. In the exam write $f(x)\ge5$ or $y\ge5$, never $x\ge5$.`,
      },
      {
        id: '(b)',
        text: r`Find an expression for $f^{-1}(x)$ and state the domain of $f^{-1}$.`,
        fields: [
          { label: '$f^{-1}(x)=$', answer: '3+sqrt(x-5)', exact },
          { label: 'Domain', answer: 'x>=5', kind: 'range', exact },
        ],
        scheme: [
          ['M1', r`Write $y=(x-3)^2+5$ and make $x$ the subject, or swap the letters first`],
          ['A1', r`Obtain $3+\sqrt{x-5}$ only`],
          ['B1', r`State the domain $x\ge5$`],
        ],
        solution: [
          r`$y-5=(x-3)^2$, so $x=3\pm\sqrt{y-5}$.`,
          r`The domain of $f$ is $x\ge3$, so take the positive root: $f^{-1}(x)=3+\sqrt{x-5}$.`,
          r`The domain of $f^{-1}$ is the range of $f$: $x\ge5$.`,
        ],
        pitfall: r`Do not leave $\pm$ in an inverse function. Choose the sign from the domain of $f$.`,
      },
      {
        id: '(c)',
        text: r`Solve the equation $gf(x)=21$, giving your answer in exact form.`,
        fields: [{ label: '$x=$', answer: '3+sqrt5', exact }],
        scheme: [
          ['M1', r`Form $2f(x)+1=21$`],
          ['M1', r`Solve for $x$ from $f(x)=10$`],
          ['A1', r`Obtain $x=3+\sqrt5$ only`],
        ],
        solution: [r`$2\big((x-3)^2+5\big)+1=21$, so $(x-3)^2=5$.`, r`$x=3\pm\sqrt5$, and $x\ge3$, so $x=3+\sqrt5$.`],
        pitfall: r`$gf(x)$ means do $f$ first. And $3-\sqrt5$ is less than 3, so it is not in the domain of $f$.`,
      },
    ],
  },
  {
    id: 'p1-transformations',
    paper: 1,
    topic: 'Functions',
    title: 'Transformations of graphs',
    parts: [
      {
        id: '(a)',
        text: r`The curve $y=x^2-4x+1$ is translated by $\begin{pmatrix}1\\3\end{pmatrix}$ and then stretched parallel to the $x$-axis with scale factor $\tfrac12$. Find the equation of the resulting curve, in the form $y=ax^2+bx+c$.`,
        fields: [{ label: '$y=$', answer: '4x^2-12x+9', exact }],
        scheme: [
          ['M1', r`Replace $x$ with $x-1$ and add 3`],
          ['A1', r`Obtain $y=x^2-6x+9$`],
          ['M1', r`Replace $x$ with $2x$ throughout`],
          ['A1', r`Obtain $y=4x^2-12x+9$`],
        ],
        solution: [
          r`Translation: $y=(x-1)^2-4(x-1)+1+3=x^2-6x+9$`,
          r`Stretch with factor $\tfrac12$: replace $x$ with $2x$.`,
          r`$y=(2x)^2-6(2x)+9=4x^2-12x+9$`,
        ],
        pitfall: r`Changes to $x$ work the opposite way round: a stretch with factor $\tfrac12$ uses $2x$, and a move to the right uses $x-1$.`,
      },
      {
        id: '(b)',
        text: r`The point $(4,-2)$ lies on the curve $y=f(x)$. Find the coordinates of the corresponding point on the curve $y=3f(2x)-1$.`,
        fields: [
          { label: '$x=$', answer: '2' },
          { label: '$y=$', answer: '-7' },
        ],
        scheme: [
          ['B1', r`Obtain $x=2$`],
          ['B1', r`Obtain $y=-7$`],
        ],
        solution: [r`$2x=4$, so $x=2$.`, r`$y=3f(4)-1=3(-2)-1=-7$`],
        pitfall: r`Multiply by 3 before you subtract 1. Changes outside $f$ happen in the normal order of operations.`,
      },
    ],
  },
  {
    id: 'p1-bisector',
    paper: 1,
    topic: 'Coordinate geometry',
    title: 'Perpendicular bisector',
    context: r`The points $A$ and $B$ have coordinates $(-2,5)$ and $(6,1)$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the equation of the perpendicular bisector of $AB$, in the form $y=mx+c$.`,
        fields: [{ label: '$y=$', answer: '2x-1', exact }],
        scheme: [
          ['B1', r`Obtain the midpoint $(2,3)$`],
          ['B1', r`Obtain the gradient of $AB$, $-\tfrac12$`],
          ['M1', r`Use $m_1m_2=-1$ and form a line through their midpoint`],
          ['A1', r`Obtain $y=2x-1$`],
        ],
        solution: [
          r`The midpoint is $\left(\tfrac{-2+6}{2},\tfrac{5+1}{2}\right)=(2,3)$.`,
          r`The gradient of $AB$ is $\dfrac{1-5}{6+2}=-\tfrac12$, so the perpendicular gradient is 2.`,
          r`$y-3=2(x-2)$, so $y=2x-1$.`,
        ],
        pitfall: r`A bisector goes through the midpoint, not through $A$ or $B$.`,
      },
      {
        id: '(b)',
        text: r`The perpendicular bisector meets the $y$-axis at $C$. Find the area of triangle $ABC$.`,
        fields: [{ label: 'Area', answer: '20' }],
        scheme: [
          ['B1', r`Obtain $C(0,-1)$`],
          ['M1', r`Use $\tfrac12\times AB\times MC$, where $M$ is the midpoint, or another complete method`],
          ['A1', r`Obtain 20`],
        ],
        solution: [
          r`$C$ is $(0,-1)$ and $M$ is $(2,3)$.`,
          r`$AB=\sqrt{8^2+4^2}=\sqrt{80}$ and $MC=\sqrt{2^2+4^2}=\sqrt{20}$.`,
          r`Area $=\tfrac12\sqrt{80}\sqrt{20}=\tfrac12\times40=20$`,
        ],
        pitfall: r`Keep the surds. They multiply to a whole number, and rounding them first may not give exactly 20.`,
      },
    ],
  },
  {
    id: 'p1-circle',
    paper: 1,
    topic: 'Coordinate geometry',
    title: 'Circle, tangent and line',
    context: r`A circle has equation $x^2+y^2-6x+4y-12=0$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the coordinates of the centre and the radius of the circle.`,
        fields: [
          { label: 'Centre, $x=$', answer: '3' },
          { label: 'Centre, $y=$', answer: '-2' },
          { label: 'Radius', answer: '5' },
        ],
        scheme: [
          ['M1', r`Complete the square for $x$ and for $y$`],
          ['A1', r`Obtain centre $(3,-2)$`],
          ['A1', r`Obtain radius 5`],
        ],
        solution: [r`$(x-3)^2-9+(y+2)^2-4-12=0$`, r`$(x-3)^2+(y+2)^2=25$`, r`The centre is $(3,-2)$ and the radius is 5.`],
        pitfall: r`The signs change: $(y+2)^2$ means the centre has $y=-2$. Take the square root of 25 for the radius.`,
      },
      {
        id: '(b)',
        text: r`The point $P(6,2)$ lies on the circle. Find the equation of the tangent to the circle at $P$.`,
        fields: [{ label: '$y=$', answer: '(26-3x)/4', exact }],
        scheme: [
          ['B1', r`Obtain the gradient of the radius, $\tfrac43$`],
          ['M1', r`Use the negative reciprocal to form a line through $P$`],
          ['A1', r`Obtain $3x+4y=26$, or equivalent`],
        ],
        solution: [
          r`The radius has gradient $\dfrac{2+2}{6-3}=\tfrac43$.`,
          r`The tangent has gradient $-\tfrac34$: $y-2=-\tfrac34(x-6)$.`,
          r`$3x+4y=26$, or $y=\tfrac{26-3x}{4}$`,
        ],
        pitfall: r`The tangent is perpendicular to the radius at $P$. Using $\tfrac43$ as its gradient gives a line through the centre.`,
      },
      {
        id: '(c)',
        text: r`The line $y=2x+k$ is also a tangent to the circle. Find the two possible values of $k$ in exact form.`,
        fields: [{ label: '$k=$', answer: ['-8+5sqrt5', '-8-5sqrt5'], exact }],
        scheme: [
          ['M1', r`Substitute $y=2x+k$ into the equation of the circle`],
          ['A1', r`Obtain $5x^2+(4k+2)x+k^2+4k-12=0$`],
          ['M1', r`Use $b^2-4ac=0$ to form an equation in $k$`],
          ['A1', r`Obtain $k=-8\pm5\sqrt5$`],
        ],
        solution: [
          r`$x^2+(2x+k)^2-6x+4(2x+k)-12=0$`,
          r`$5x^2+(4k+2)x+k^2+4k-12=0$`,
          r`$(4k+2)^2-20(k^2+4k-12)=0$`,
          r`$-4k^2-64k+244=0$, so $k^2+16k-61=0$.`,
          r`$k=-8\pm\sqrt{125}=-8\pm5\sqrt5$`,
        ],
        pitfall: r`Square the whole of $2x+k$: $(2x+k)^2=4x^2+4kx+k^2$. The middle term is the one that goes missing.`,
      },
    ],
  },
  {
    id: 'p1-sector',
    paper: 1,
    topic: 'Circular measure',
    title: 'Sector and segment',
    context: r`A sector $OAB$ of a circle with centre $O$ has radius $r$ cm and angle $\theta$ radians, where $\theta<2$. The perimeter of the sector is 28 cm and its area is 48 cm$^2$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the values of $r$ and $\theta$.`,
        fields: [
          { label: '$r=$', answer: '8' },
          { label: '$\\theta=$', answer: '1.5' },
        ],
        scheme: [
          ['B1', r`State $2r+r\theta=28$`],
          ['B1', r`State $\tfrac12r^2\theta=48$`],
          ['M1', r`Eliminate one variable to form a quadratic`],
          ['A1', r`Obtain $r=6$ and $r=8$`],
          ['A1', r`Choose $r=8$ and $\theta=1.5$`],
        ],
        solution: [
          r`$r\theta=28-2r$, and the area is $\tfrac12r(r\theta)=48$.`,
          r`$\tfrac12r(28-2r)=48$, so $r^2-14r+48=0$.`,
          r`$(r-6)(r-8)=0$, so $r=6$ or $r=8$.`,
          r`$r=6$ gives $\theta=\tfrac83>2$. $r=8$ gives $\theta=\tfrac{12}{8}=1.5$.`,
        ],
        pitfall: r`The perimeter includes the two radii as well as the arc.`,
      },
      {
        id: '(b)',
        text: r`Find the area of the segment between the chord $AB$ and the arc $AB$.`,
        fields: [{ label: 'Area (cm$^2$)', answer: '48-32sin(1.5)' }],
        scheme: [
          ['M1', r`Subtract $\tfrac12r^2\sin\theta$ from the area of the sector`],
          ['A1', r`Obtain 16.1`],
        ],
        solution: [r`Triangle: $\tfrac12\times8^2\times\sin1.5=31.92$`, r`Segment: $48-31.92=16.1$ cm$^2$`],
        pitfall: r`Put the calculator in radian mode. In degrees, $\sin1.5$ is $0.026$.`,
      },
    ],
  },
  {
    id: 'p1-trig-equation',
    paper: 1,
    topic: 'Trigonometry',
    title: 'Equation leading to a quadratic',
    parts: [
      {
        id: '(a)',
        text: r`Show that the equation $3\sin\theta\tan\theta=8$ can be written as $3\cos^2\theta+8\cos\theta-3=0$.`,
        scheme: [
          ['M1', r`Use $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$ and $\sin^2\theta=1-\cos^2\theta$`],
          ['A1', r`Obtain the given equation with no errors seen`],
        ],
        solution: [
          r`$\dfrac{3\sin^2\theta}{\cos\theta}=8$, so $3\sin^2\theta=8\cos\theta$.`,
          r`$3(1-\cos^2\theta)=8\cos\theta$`,
          r`$3\cos^2\theta+8\cos\theta-3=0$`,
        ],
        pitfall: r`Finish with the equation exactly as given, including “$=0$”.`,
      },
      {
        id: '(b)',
        text: r`Hence solve the equation $3\sin\theta\tan\theta=8$ for $0^\circ\le\theta\le360^\circ$.`,
        fields: [{ label: '$\\theta=$ (degrees)', answer: ['arccos(1/3)*180/pi', '360-arccos(1/3)*180/pi'], dp: 1 }],
        scheme: [
          ['M1', r`Solve the quadratic and reject $\cos\theta=-3$`],
          ['A1', r`Obtain $\theta=70.5^\circ$`],
          ['A1', r`Obtain $\theta=289.5^\circ$ and no others in the interval`],
        ],
        solution: [
          r`$(3\cos\theta-1)(\cos\theta+3)=0$`,
          r`$\cos\theta=-3$ is impossible, so $\cos\theta=\tfrac13$.`,
          r`$\theta=70.5^\circ$ or $360^\circ-70.5^\circ=289.5^\circ$`,
        ],
        pitfall: r`The second solution for cosine is $360^\circ-\theta$. Using $180^\circ-\theta$ is the rule for sine.`,
      },
    ],
  },
  {
    id: 'p1-trig-identity',
    paper: 1,
    topic: 'Trigonometry',
    title: 'Identity and equation',
    parts: [
      {
        id: '(a)',
        text: r`Prove the identity $\left(\dfrac{1}{\cos\theta}-\tan\theta\right)^2\equiv\dfrac{1-\sin\theta}{1+\sin\theta}$.`,
        scheme: [
          ['M1', r`Write the left side as one fraction, $\left(\dfrac{1-\sin\theta}{\cos\theta}\right)^2$`],
          ['M1', r`Use $\cos^2\theta=1-\sin^2\theta$ and factorise the denominator`],
          ['A1', r`Cancel $1-\sin\theta$ to reach the right side`],
        ],
        solution: [
          r`$\left(\dfrac{1}{\cos\theta}-\dfrac{\sin\theta}{\cos\theta}\right)^2\equiv\dfrac{(1-\sin\theta)^2}{\cos^2\theta}$`,
          r`$\equiv\dfrac{(1-\sin\theta)^2}{1-\sin^2\theta}\equiv\dfrac{(1-\sin\theta)^2}{(1-\sin\theta)(1+\sin\theta)}$`,
          r`$\equiv\dfrac{1-\sin\theta}{1+\sin\theta}$`,
        ],
        pitfall: r`Work on one side only until it becomes the other. Moving terms across assumes what you have to prove.`,
      },
      {
        id: '(b)',
        text: r`Hence solve the equation $\left(\dfrac{1}{\cos\theta}-\tan\theta\right)^2=\dfrac12$ for $0^\circ\le\theta\le360^\circ$.`,
        fields: [{ label: '$\\theta=$ (degrees)', answer: ['arcsin(1/3)*180/pi', '180-arcsin(1/3)*180/pi'], dp: 1 }],
        scheme: [
          ['M1', r`Use part (a) and solve to reach $\sin\theta=k$`],
          ['A1', r`Obtain $\sin\theta=\tfrac13$`],
          ['A1', r`Obtain $\theta=19.5^\circ$ and $160.5^\circ$`],
        ],
        solution: [
          r`$2(1-\sin\theta)=1+\sin\theta$, so $\sin\theta=\tfrac13$.`,
          r`$\theta=19.5^\circ$ or $180^\circ-19.5^\circ=160.5^\circ$`,
        ],
        pitfall: r`“Hence” tells you to replace the left side with part (a). Expanding the square again wastes the work you have done.`,
      },
    ],
  },
  {
    id: 'p1-trig-graph',
    paper: 1,
    topic: 'Trigonometry',
    title: 'Constants from a cosine graph',
    context: r`The function $f$ is defined by $f(x)=a+b\cos2x$ for $0\le x\le\pi$, where $a$ and $b$ are constants and $b>0$. The greatest value of $f(x)$ is 5 and the least value is $-1$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the values of $a$ and $b$.`,
        fields: [
          { label: '$a=$', answer: '2' },
          { label: '$b=$', answer: '3' },
        ],
        scheme: [
          ['B1', r`Obtain $a=2$`],
          ['B1', r`Obtain $b=3$`],
        ],
        solution: [r`$\cos2x$ goes from $-1$ to $1$, so $a+b=5$ and $a-b=-1$.`, r`Adding: $a=2$, and then $b=3$.`],
        pitfall: r`$b$ is half the distance from least to greatest, not the whole distance.`,
      },
      {
        id: '(b)',
        text: r`Solve the equation $f(x)=\tfrac12$, giving your answers in terms of $\pi$.`,
        fields: [{ label: '$x=$', answer: ['pi/3', '2pi/3'], exact }],
        scheme: [
          ['M1', r`Obtain $\cos2x=-\tfrac12$ from their $a$ and $b$`],
          ['A1', r`Obtain $x=\tfrac13\pi$`],
          ['A1', r`Obtain $x=\tfrac23\pi$ and no others in the interval`],
        ],
        solution: [
          r`$2+3\cos2x=\tfrac12$, so $\cos2x=-\tfrac12$.`,
          r`$0\le2x\le2\pi$, so $2x=\tfrac23\pi$ or $\tfrac43\pi$.`,
          r`$x=\tfrac13\pi$ or $x=\tfrac23\pi$`,
        ],
        pitfall: r`Find every value of $2x$ between 0 and $2\pi$ first, and divide by 2 last.`,
      },
    ],
  },
  {
    id: 'p1-binomial',
    paper: 1,
    topic: 'Series',
    title: 'Binomial expansion',
    parts: [
      {
        id: '(a)',
        text: r`Find the first three terms, in ascending powers of $x$, in the expansion of $(2-3x)^5$.`,
        fields: [{ label: 'First three terms', answer: '32-240x+720x^2', exact }],
        scheme: [
          ['B1', r`Obtain 32`],
          ['B1', r`Obtain $-240x$`],
          ['B1', r`Obtain $720x^2$`],
        ],
        solution: [
          r`$2^5+5(2^4)(-3x)+10(2^3)(-3x)^2+\dots$`,
          r`$=32-240x+720x^2+\dots$`,
        ],
        pitfall: r`Put brackets round $-3x$. $(-3x)^2=9x^2$, not $-3x^2$.`,
      },
      {
        id: '(b)',
        text: r`In the expansion of $(1+ax)(2-3x)^5$ the coefficient of $x^2$ is 240. Find the value of the constant $a$.`,
        fields: [{ label: '$a=$', answer: '2' }],
        scheme: [
          ['M1', r`Form $720-240a=240$, using two products`],
          ['A1', r`Obtain $a=2$`],
        ],
        solution: [r`The terms in $x^2$ come from $1\times720x^2$ and $ax\times(-240x)$.`, r`$720-240a=240$, so $a=2$.`],
        pitfall: r`Two pairs of terms make $x^2$. Using only one of them earns nothing here.`,
      },
    ],
  },
  {
    id: 'p1-progressions',
    paper: 1,
    topic: 'Series',
    title: 'Arithmetic and geometric progressions',
    parts: [
      {
        id: '(a)',
        text: r`The third term of an arithmetic progression is 11 and the sum of the first ten terms is 185. Find the first term and the common difference.`,
        fields: [
          { label: 'First term', answer: '5' },
          { label: 'Common difference', answer: '3' },
        ],
        scheme: [
          ['B1', r`State $a+2d=11$`],
          ['B1', r`State $5(2a+9d)=185$`],
          ['M1', r`Solve the equations simultaneously`],
          ['A1', r`Obtain $a=5$ and $d=3$`],
        ],
        solution: [
          r`$a+2d=11$ and $\tfrac{10}{2}(2a+9d)=185$, so $2a+9d=37$.`,
          r`$2(11-2d)+9d=37$, so $5d=15$ and $d=3$.`,
          r`$a=11-6=5$`,
        ],
        pitfall: r`The third term is $a+2d$, not $a+3d$.`,
      },
      {
        id: '(b)',
        text: r`The second term of a geometric progression is 12 and the sum to infinity is 50. Find the two possible values of the common ratio.`,
        fields: [{ label: '$r=$', answer: ['2/5', '3/5'] }],
        scheme: [
          ['B1', r`State $ar=12$ and $\dfrac{a}{1-r}=50$`],
          ['M1', r`Eliminate $a$`],
          ['A1', r`Obtain $25r^2-25r+6=0$, or equivalent`],
          ['A1', r`Obtain $r=\tfrac25$ and $r=\tfrac35$`],
        ],
        solution: [
          r`$a=50(1-r)$, so $50r(1-r)=12$.`,
          r`$25r^2-25r+6=0$`,
          r`$(5r-2)(5r-3)=0$, so $r=\tfrac25$ or $r=\tfrac35$.`,
        ],
        pitfall: r`Check that $|r|<1$ for each value. Both are allowed here, so give both.`,
      },
    ],
  },
  {
    id: 'p1-stationary',
    paper: 1,
    topic: 'Differentiation',
    title: 'Stationary point and rate of change',
    context: r`A curve has equation $y=4\sqrt x-x$, for $x>0$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the coordinates of the stationary point and determine its nature.`,
        fields: [
          { label: '$x=$', answer: '4' },
          { label: '$y=$', answer: '4' },
        ],
        scheme: [
          ['B1', r`Obtain $\dfrac{dy}{dx}=2x^{-\frac12}-1$`],
          ['M1', r`Equate the derivative to zero and solve for $x$`],
          ['A1', r`Obtain $(4,4)$`],
          ['M1', r`Find the second derivative and its sign at their $x$, or use another complete method`],
          ['A1', r`Obtain $-\tfrac18<0$ and state that the point is a maximum`],
        ],
        solution: [
          r`$\dfrac{dy}{dx}=2x^{-\frac12}-1=0$, so $\sqrt x=2$ and $x=4$.`,
          r`$y=4(2)-4=4$`,
          r`$\dfrac{d^2y}{dx^2}=-x^{-\frac32}$. At $x=4$ this is $-\tfrac18<0$, so $(4,4)$ is a maximum.`,
        ],
        pitfall: r`Give the value or the sign of the second derivative, and then the conclusion. The word “maximum” alone is not enough.`,
      },
      {
        id: '(b)',
        text: r`A point moves along the curve so that its $x$-coordinate increases at a constant rate of 0.06 units per second. Find the rate at which its $y$-coordinate is increasing when $x=\tfrac14$.`,
        fields: [{ label: 'Rate (units per second)', answer: '0.18' }],
        scheme: [
          ['B1', r`Obtain $\dfrac{dy}{dx}=3$ when $x=\tfrac14$`],
          ['M1', r`Use $\dfrac{dy}{dt}=\dfrac{dy}{dx}\times\dfrac{dx}{dt}$`],
          ['A1', r`Obtain 0.18`],
        ],
        solution: [r`At $x=\tfrac14$: $\dfrac{dy}{dx}=\dfrac{2}{\frac12}-1=3$`, r`$\dfrac{dy}{dt}=3\times0.06=0.18$ units per second`],
        pitfall: r`Write the chain rule first. Dividing 0.06 by 3 is the rate you would get for $x$ if you were given $y$.`,
      },
    ],
  },
  {
    id: 'p1-normal',
    paper: 1,
    topic: 'Differentiation',
    title: 'Equation of a normal',
    parts: [
      {
        id: '',
        text: r`Find the equation of the normal to the curve $y=(2x-5)^3$ at the point where $x=3$.`,
        fields: [{ label: '$y=$', answer: '(9-x)/6', exact }],
        scheme: [
          ['M1', r`Use the chain rule to obtain $k(2x-5)^2$`],
          ['A1', r`Obtain $6(2x-5)^2$`],
          ['M1', r`Use the negative reciprocal of the gradient at $x=3$ to form a line through $(3,1)$`],
          ['A1', r`Obtain $x+6y=9$, or equivalent`],
        ],
        solution: [
          r`$\dfrac{dy}{dx}=3(2x-5)^2\times2=6(2x-5)^2$`,
          r`At $x=3$: $y=1$ and the gradient is 6, so the normal has gradient $-\tfrac16$.`,
          r`$y-1=-\tfrac16(x-3)$, so $x+6y=9$.`,
        ],
        pitfall: r`Multiply by 2, the derivative of the bracket. And read the question: a normal, not a tangent.`,
      },
    ],
  },
  {
    id: 'p1-optimisation',
    paper: 1,
    topic: 'Differentiation',
    title: 'Least area of an open box',
    context: r`An open box has a square base of side $x$ cm and vertical sides. It has no lid. Its volume is 500 cm$^3$ and its total external surface area is $A$ cm$^2$.`,
    parts: [
      {
        id: '(a)',
        text: r`Show that $A=x^2+\dfrac{2000}{x}$.`,
        scheme: [
          ['B1', r`State $x^2h=500$, where $h$ is the height`],
          ['M1', r`Substitute for $h$ in $A=x^2+4xh$`],
          ['A1', r`Obtain the given result`],
        ],
        solution: [r`$x^2h=500$, so $h=\dfrac{500}{x^2}$.`, r`$A=x^2+4xh=x^2+4x\times\dfrac{500}{x^2}=x^2+\dfrac{2000}{x}$`],
        pitfall: r`There is no lid, so count one square and four sides.`,
      },
      {
        id: '(b)',
        text: r`Given that $x$ can vary, find the value of $x$ for which $A$ has a stationary value, and find this value of $A$. Show that it is a minimum.`,
        fields: [
          { label: '$x=$', answer: '10' },
          { label: '$A=$', answer: '300' },
        ],
        scheme: [
          ['M1', r`Differentiate and equate to zero`],
          ['A1', r`Obtain $x=10$`],
          ['A1', r`Obtain $A=300$`],
          ['B1', r`Show that $\dfrac{d^2A}{dx^2}=2+\dfrac{4000}{x^3}>0$, so $A$ is a minimum`],
        ],
        solution: [
          r`$\dfrac{dA}{dx}=2x-\dfrac{2000}{x^2}=0$, so $x^3=1000$ and $x=10$.`,
          r`$A=100+200=300$`,
          r`$\dfrac{d^2A}{dx^2}=2+\dfrac{4000}{x^3}=6>0$ at $x=10$, so this is a minimum.`,
        ],
        pitfall: r`Write $\dfrac{2000}{x}$ as $2000x^{-1}$ before differentiating, so the sign does not get lost.`,
      },
    ],
  },
  {
    id: 'p1-find-curve',
    paper: 1,
    topic: 'Integration',
    title: 'Equation of a curve from its gradient',
    context: r`A curve is such that $\dfrac{dy}{dx}=3\sqrt x-4$. The curve passes through the point $(4,3)$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the equation of the curve.`,
        fields: [{ label: '$y=$', answer: '2x^(3/2)-4x+3', exact }],
        scheme: [
          ['B1', r`Obtain $2x^{\frac32}$`],
          ['B1', r`Obtain $-4x$`],
          ['M1', r`Substitute $x=4$ and $y=3$ into an expression with $+c$`],
          ['A1', r`Obtain $y=2x^{\frac32}-4x+3$`],
        ],
        solution: [r`$y=\dfrac{3x^{\frac32}}{\frac32}-4x+c=2x^{\frac32}-4x+c$`, r`$3=16-16+c$, so $c=3$.`, r`$y=2x^{\frac32}-4x+3$`],
        pitfall: r`Without $+c$ the last two marks are gone. The point is given so that you can find $c$.`,
      },
      {
        id: '(b)',
        text: r`Find the $x$-coordinate of the stationary point of the curve.`,
        fields: [{ label: '$x=$', answer: '16/9', exact }],
        scheme: [
          ['M1', r`Equate $3\sqrt x-4$ to zero and solve for $x$`],
          ['A1', r`Obtain $x=\tfrac{16}{9}$`],
        ],
        solution: [r`$3\sqrt x=4$, so $\sqrt x=\tfrac43$ and $x=\tfrac{16}{9}$.`],
        pitfall: r`The gradient is given. Use it, rather than differentiating your answer to part (a).`,
      },
    ],
  },
  {
    id: 'p1-area',
    paper: 1,
    topic: 'Integration',
    title: 'Area between a curve and a line',
    context: r`The curve $y=6x-x^2$ and the line $y=2x$ intersect at the origin and at the point $P$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the coordinates of $P$.`,
        fields: [
          { label: '$x=$', answer: '4' },
          { label: '$y=$', answer: '8' },
        ],
        scheme: [
          ['M1', r`Equate the curve and the line and solve`],
          ['A1', r`Obtain $(4,8)$`],
        ],
        solution: [r`$6x-x^2=2x$, so $x(4-x)=0$ and $x=4$ at $P$.`, r`$y=8$`],
        pitfall: r`Factorise, do not divide by $x$. Here the lost root $x=0$ is the lower limit you need next.`,
      },
      {
        id: '(b)',
        text: r`Find the exact area of the region between the curve and the line.`,
        fields: [{ label: 'Area', answer: '32/3', exact }],
        scheme: [
          ['M1', r`Integrate the curve minus the line, or subtract the area of a triangle`],
          ['A1', r`Obtain $2x^2-\tfrac13x^3$, or equivalent`],
          ['M1', r`Substitute the limits 0 and 4 correctly`],
          ['A1', r`Obtain $\tfrac{32}{3}$`],
        ],
        solution: [
          r`$\displaystyle\int_0^4(6x-x^2-2x)\,dx=\Big[2x^2-\tfrac13x^3\Big]_0^4$`,
          r`$=32-\tfrac{64}{3}=\tfrac{32}{3}$`,
        ],
        pitfall: r`Upper minus lower. The curve is above the line here: at $x=1$ it is 5 and the line is 2.`,
      },
    ],
  },
  {
    id: 'p1-volume',
    paper: 1,
    topic: 'Integration',
    title: 'Volume of revolution and an infinite limit',
    context: r`A curve has equation $y=\dfrac{6}{3x-2}$, for $x>\tfrac23$.`,
    parts: [
      {
        id: '(a)',
        text: r`The region bounded by the curve, the $x$-axis and the lines $x=1$ and $x=2$ is rotated through $360^\circ$ about the $x$-axis. Find the exact volume obtained.`,
        fields: [{ label: 'Volume', answer: '9pi', exact }],
        scheme: [
          ['M1', r`Use $\pi\displaystyle\int y^2\,dx$ and integrate to the form $k(3x-2)^{-1}$`],
          ['A1', r`Obtain $-(3x-2)^{-1}$ from the bracket`],
          ['A1', r`Obtain the factor $\tfrac13$, giving $-12\pi(3x-2)^{-1}$`],
          ['M1', r`Substitute the limits 1 and 2 correctly`],
          ['A1', r`Obtain $9\pi$`],
        ],
        solution: [
          r`$V=\pi\displaystyle\int_1^236(3x-2)^{-2}\,dx$`,
          r`$=\pi\Big[-12(3x-2)^{-1}\Big]_1^2$`,
          r`$=\pi(-3+12)=9\pi$`,
        ],
        pitfall: r`Square $y$ before integrating, and square the 6 as well. Then divide by 3, the coefficient of $x$.`,
      },
      {
        id: '(b)',
        text: r`Find the exact value of $\displaystyle\int_1^\infty\frac{6}{(3x-2)^2}\,dx$.`,
        fields: [{ label: 'Value', answer: '2' }],
        scheme: [
          ['B1', r`Obtain $-2(3x-2)^{-1}$`],
          ['M1', r`Use the limits, with $(3x-2)^{-1}\to0$ as $x\to\infty$`],
          ['A1', r`Obtain 2`],
        ],
        solution: [
          r`$\displaystyle\int6(3x-2)^{-2}\,dx=-2(3x-2)^{-1}+c$`,
          r`As $x\to\infty$, $(3x-2)^{-1}\to0$.`,
          r`The value is $0-(-2)=2$.`,
        ],
        pitfall: r`Say what happens as $x\to\infty$. Writing $\dfrac{1}{\infty}$ is not accepted as working.`,
      },
    ],
  },
];
