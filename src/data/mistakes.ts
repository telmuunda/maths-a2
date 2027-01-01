import type { Paper } from './types.ts';

const r = String.raw;

export interface Mistake {
  id: string;
  paper: Paper;
  topic: string;
  title: string;
  wrote: string;
  earns: string;
  reason: string;
}

export const MISTAKES: Mistake[] = [
  { id: 'log-sum', paper: 3, topic: 'Logarithms and exponentials', title: 'Splitting the logarithm of a sum', wrote: r`$\ln(x+5)=\ln x+\ln5$`, earns: r`$\ln x+\ln5=\ln5x$. Leave $\ln(x+5)$ as it is, or exponentiate the whole equation.`, reason: r`The laws turn products into sums. There is no law for the logarithm of a sum.` },
  { id: 'log-exp', paper: 3, topic: 'Logarithms and exponentials', title: 'Exponentiating term by term', wrote: r`$\ln y=x^2+c$, so $y=e^{x^2}+e^c$`, earns: r`$y=e^{x^2+c}=Ae^{x^2}$, where $A=e^c$.`, reason: r`$e^{a+b}=e^a\times e^b$. This error loses the final marks in many differential equations.` },
  { id: 'modulus-square', paper: 3, topic: 'Algebra', title: 'Squaring one side of a modulus inequality', wrote: r`$|x-3|<2|x+1|$, so $(x-3)^2<2(x+1)^2$`, earns: r`$(x-3)^2<4(x+1)^2$`, reason: r`The 2 must be squared as well.` },
  { id: 'binomial-factor', paper: 3, topic: 'Algebra', title: 'Taking out a factor in a binomial expansion', wrote: r`$(4+x)^{-\frac12}=4\left(1+\tfrac14x\right)^{-\frac12}$`, earns: r`$(4+x)^{-\frac12}=4^{-\frac12}\left(1+\tfrac14x\right)^{-\frac12}=\tfrac12\left(1+\tfrac14x\right)^{-\frac12}$`, reason: r`The power applies to the factor too. Check with $x=0$: the value is $\tfrac12$, not 4.` },
  { id: 'trig-cancel', paper: 3, topic: 'Trigonometry', title: 'Cancelling a factor that can be zero', wrote: r`$2\sin\theta\cos\theta=\sin\theta$, so $\cos\theta=\tfrac12$`, earns: r`$\sin\theta(2\cos\theta-1)=0$, so $\sin\theta=0$ or $\cos\theta=\tfrac12$.`, reason: r`Dividing by $\sin\theta$ throws away every solution of $\sin\theta=0$. Factorise instead.` },
  { id: 'trig-range', paper: 3, topic: 'Trigonometry', title: 'Losing solutions when the angle is multiplied', wrote: r`$\tan2\theta=1$ for $0^\circ<\theta<180^\circ$, so $2\theta=45^\circ$ and $\theta=22.5^\circ$`, earns: r`$0^\circ<2\theta<360^\circ$, so $2\theta=45^\circ$ or $225^\circ$, and $\theta=22.5^\circ$ or $112.5^\circ$.`, reason: r`Change the interval first, list every value of $2\theta$ in it, and divide last.` },
  { id: 'implicit-product', paper: 3, topic: 'Differentiation', title: 'Forgetting the product rule in implicit differentiation', wrote: r`The derivative of $x^2y$ is $2x\dfrac{dy}{dx}$`, earns: r`$2xy+x^2\dfrac{dy}{dx}$`, reason: r`$x^2y$ is a product of two functions of $x$, because $y$ depends on $x$.` },
  { id: 'chain', paper: 3, topic: 'Differentiation', title: 'Leaving out the chain rule', wrote: r`$\dfrac{d}{dx}\cos^3x=3\cos^2x$`, earns: r`$\dfrac{d}{dx}\cos^3x=-3\cos^2x\sin x$`, reason: r`Multiply by the derivative of the inside function, including its sign.` },
  { id: 'integral-log', paper: 3, topic: 'Integration', title: 'Using a logarithm for every fraction', wrote: r`$\displaystyle\int\frac{1}{x^2+4}\,dx=\ln(x^2+4)+c$`, earns: r`$\displaystyle\int\frac{1}{x^2+4}\,dx=\tfrac12\tan^{-1}\tfrac x2+c$`, reason: r`The logarithm needs the derivative of the denominator, $2x$, on top.` },
  { id: 'integral-square', paper: 3, topic: 'Integration', title: 'Integrating a power of a trigonometric function', wrote: r`$\displaystyle\int\sin^2x\,dx=\tfrac13\sin^3x+c$`, earns: r`$\displaystyle\int\tfrac12(1-\cos2x)\,dx=\tfrac12x-\tfrac14\sin2x+c$`, reason: r`Differentiate your answer to check. $\tfrac13\sin^3x$ gives $\sin^2x\cos x$.` },
  { id: 'limits', paper: 3, topic: 'Integration', title: 'Keeping the old limits after a substitution', wrote: r`$u=x^2+1$: $\displaystyle\int_0^2\dots dx=\int_0^2\dots du$`, earns: r`$\displaystyle\int_0^2\dots dx=\int_1^5\dots du$`, reason: r`The limits are values of $x$. Put each one into the formula for $u$.` },
  { id: 'calculator', paper: 3, topic: 'Integration', title: 'Decimals when the answer should be exact', wrote: r`Area $=4.57$`, earns: r`Area $=\tfrac19(2e^3+1)$`, reason: r`“Exact” means surds, $\pi$, $e$ and logarithms stay in the answer. A decimal from a calculator loses the accuracy mark and can lose the method.` },
  { id: 'sign-change', paper: 3, topic: 'Numerical solution of equations', title: 'An unfinished sign-change argument', wrote: r`$f(1)=-0.44$ and $f(1.2)=0.91$`, earns: r`$f(1)=-0.44<0$ and $f(1.2)=0.91>0$. There is a change of sign, so the root lies between 1 and 1.2.`, reason: r`The values earn the method mark. The statement about the change of sign earns the accuracy mark.` },
  { id: 'vector-check', paper: 3, topic: 'Vectors', title: 'Not checking the third component', wrote: r`$\lambda=2$ and $\mu=1$, so the lines intersect`, earns: r`Substitute $\lambda=2$ and $\mu=1$ into the third equation and show that it is, or is not, satisfied.`, reason: r`Skew lines also give values of $\lambda$ and $\mu$ from two equations.` },
  { id: 'de-constant', paper: 3, topic: 'Differential equations', title: 'Adding the constant too late', wrote: r`$\ln y=x^2$, so $y=e^{x^2}+c$`, earns: r`$\ln y=x^2+c$, so $y=Ae^{x^2}$.`, reason: r`The constant belongs to the integration. Adding it at the end gives something that does not satisfy the equation.` },
  { id: 'arg-quadrant', paper: 3, topic: 'Complex numbers', title: 'Argument in the wrong quadrant', wrote: r`$\arg(-1-i)=\tan^{-1}1=\tfrac14\pi$`, earns: r`$\arg(-1-i)=-\pi+\tfrac14\pi=-\tfrac34\pi$`, reason: r`$\tan^{-1}$ cannot tell opposite points apart. Plot the number first.` },

  { id: 'mass-weight', paper: 4, topic: 'Forces and equilibrium', title: 'Mass used as a force', wrote: r`$T-3=3a$ for a hanging particle of mass 3 kg`, earns: r`$T-30=3a$, with $g=10$`, reason: r`The force is the weight, $mg$. Paper 4 uses $g=10$ m s⁻² unless the question says otherwise.` },
  { id: 'reaction', paper: 4, topic: 'Forces and equilibrium', title: 'Normal reaction with an angled force', wrote: r`A rope pulls a block at $25^\circ$ above the horizontal, and $R=mg$`, earns: r`$R=mg-T\sin25^\circ$`, reason: r`Resolve vertically every time. The upward part of the tension reduces the reaction, and so the friction.` },
  { id: 'suvat-variable', paper: 4, topic: 'Kinematics', title: 'Constant acceleration formulae with calculus', wrote: r`$a=6t-4$, so $v=u+at=(6t-4)t$`, earns: r`$v=\displaystyle\int(6t-4)\,dt=3t^2-4t+c$`, reason: r`The formulae need constant acceleration. If $a$ contains $t$, integrate.` },
  { id: 'driving', paper: 4, topic: 'Work, energy and power', title: 'Power and the resultant force', wrote: r`$P=Fv$ with $F=ma$`, earns: r`$\dfrac Pv-\text{resistance}=ma$`, reason: r`$\dfrac Pv$ is the driving force only. Newton's second law needs every force.` },

  { id: 'continuity', paper: 5, topic: 'The normal distribution', title: 'Continuity correction in the wrong place', wrote: r`$P(X\ge30)\approx P\left(Z>\dfrac{30.5-\mu}{\sigma}\right)$`, earns: r`$P(X\ge30)\approx P\left(Z>\dfrac{29.5-\mu}{\sigma}\right)$`, reason: r`30 is included, so start at 29.5. Use a correction only when a discrete variable is approximated by a normal one.` },
  { id: 'variance-sd', paper: 5, topic: 'The normal distribution', title: 'Dividing by the variance', wrote: r`$X\sim\mathrm N(50,16)$, so $z=\dfrac{54-50}{16}$`, earns: r`$z=\dfrac{54-50}{4}=1$`, reason: r`The second number in $\mathrm N(\mu,\sigma^2)$ is the variance.` },
  { id: 'independent', paper: 5, topic: 'Probability', title: 'Mixing up independent and mutually exclusive', wrote: r`$P(A\cap B)=0$, so $A$ and $B$ are independent`, earns: r`Independent: $P(A\cap B)=P(A)\times P(B)$. Mutually exclusive: $P(A\cap B)=0$.`, reason: r`To test for independence, work out both sides and compare the numbers.` },

  { id: 'var-sum', paper: 6, topic: 'Linear combinations of random variables', title: 'Variance of a sum and of a multiple', wrote: r`The total of 5 items has variance $5^2\sigma^2$`, earns: r`$\operatorname{Var}(X_1+\dots+X_5)=5\sigma^2$, but $\operatorname{Var}(5X)=25\sigma^2$.`, reason: r`Five different items are not one item counted five times.` },
  { id: 'biased', paper: 6, topic: 'Sampling and estimation', title: 'Dividing by n for an unbiased estimate', wrote: r`$\dfrac{\Sigma x^2}{n}-\bar x^2$`, earns: r`$\dfrac{1}{n-1}\left(\Sigma x^2-\dfrac{(\Sigma x)^2}{n}\right)$`, reason: r`“Unbiased” or “estimate of the population variance” means $n-1$.` },
  { id: 'definite', paper: 6, topic: 'Hypothesis tests', title: 'A conclusion that is too certain', wrote: r`The mean has increased`, earns: r`There is sufficient evidence, at the 5% level, that the mean has increased.`, reason: r`A test can be wrong. The wording must show that, and must mention the context.` },
  { id: 'single-prob', paper: 6, topic: 'Hypothesis tests', title: 'Using one probability instead of a tail', wrote: r`$P(X=10)=0.031<0.05$, so reject $H_0$`, earns: r`$P(X\ge10)=0.048<0.05$, so reject $H_0$.`, reason: r`Include every result at least as extreme as the one observed.` },
];
