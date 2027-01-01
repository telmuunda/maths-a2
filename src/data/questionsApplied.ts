import type { Question } from './types.ts';

const r = String.raw;

/** Mechanics uses g = 10 m s⁻², as Paper 4 does. */
export const APPLIED_QUESTIONS: Question[] = [
  {
    id: 'resultant',
    paper: 4,
    topic: 'Forces and equilibrium',
    title: 'Resultant of three forces',
    context: r`Three coplanar forces of magnitudes 12 N, 10 N and 8 N act at a point. Their directions make angles of $0^\circ$, $60^\circ$ and $150^\circ$ respectively with the positive $x$-axis, measured anticlockwise.`,
    parts: [
      {
        id: '',
        text: r`Find the magnitude of the resultant of the three forces and the angle it makes with the positive $x$-axis.`,
        fields: [
          { label: 'Magnitude (N)', answer: 'sqrt((17-4sqrt3)^2+(4+5sqrt3)^2)' },
          { label: 'Angle (degrees)', answer: 'arctan((4+5sqrt3)/(17-4sqrt3))*180/pi', dp: 1 },
        ],
        scheme: [
          ['M1', r`Resolve forces in two perpendicular directions`],
          ['A1', r`Obtain $X=12+10\cos60^\circ-8\cos30^\circ=10.07$`],
          ['A1', r`Obtain $Y=10\sin60^\circ+8\sin30^\circ=12.66$`],
          ['M1', r`Use Pythagoras for the magnitude, or $\tan^{-1}$ for the angle`],
          ['A1', r`Obtain 16.2 N and $51.5^\circ$`],
        ],
        solution: [
          r`$X=12+10\cos60^\circ+8\cos150^\circ=10.072$`,
          r`$Y=10\sin60^\circ+8\sin150^\circ=12.660$`,
          r`Magnitude $=\sqrt{10.072^2+12.660^2}=16.2$ N`,
          r`Angle $=\tan^{-1}\dfrac{12.660}{10.072}=51.5^\circ$ anticlockwise from the $x$-axis`,
        ],
        pitfall: r`$8\cos150^\circ$ is negative. Draw the 8 N force before you resolve it.`,
      },
    ],
  },
  {
    id: 'rough-plane',
    paper: 4,
    topic: 'Forces and equilibrium',
    title: 'Block on a rough plane',
    context: r`A block of mass 5 kg is on a rough plane inclined at $30^\circ$ to the horizontal. The coefficient of friction between the block and the plane is 0.4. A force of magnitude $P$ N acts on the block, up the plane and parallel to a line of greatest slope.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the least value of $P$ for which the block stays in equilibrium.`,
        fields: [{ label: '$P=$', answer: '25-10sqrt3' }],
        scheme: [
          ['B1', r`Obtain $R=50\cos30^\circ$`],
          ['M1', r`Use $F=0.4R$`],
          ['M1', r`Resolve along the plane with friction acting up the plane`],
          ['A1', r`Obtain $P=7.68$`],
        ],
        solution: [
          r`$R=50\cos30^\circ=43.30$ N, so the greatest friction is $0.4\times43.30=17.32$ N.`,
          r`For the least $P$ the block is about to slide down, so friction acts up the plane.`,
          r`$P+17.32=50\sin30^\circ$, so $P=7.68$.`,
        ],
        pitfall: r`Friction opposes the motion that is about to happen. With friction down the plane you find the greatest $P$, 42.3, instead.`,
      },
      {
        id: '(b)',
        text: r`The force $P$ is removed. Find the acceleration of the block.`,
        fields: [{ label: 'Acceleration (m s⁻²)', answer: '5-2sqrt3' }],
        scheme: [
          ['M1', r`Apply Newton's second law along the plane, with the component of weight and friction`],
          ['A1', r`Obtain $50\sin30^\circ-17.32=5a$`],
          ['A1', r`Obtain $1.54$ m s⁻²`],
        ],
        solution: [
          r`$50\sin30^\circ-17.32=5a$`,
          r`$a=\dfrac{7.68}{5}=1.54$ m s⁻² down the plane`,
        ],
        pitfall: r`Use 17.32 or the exact value in the working. A rounded 17 gives 1.6, which loses the last mark.`,
      },
    ],
  },
  {
    id: 'variable-acceleration',
    paper: 4,
    topic: 'Kinematics',
    title: 'Motion with a variable velocity',
    context: r`A particle moves in a straight line from a point $O$. Its velocity $t$ seconds after leaving $O$ is $v$ m s⁻¹, where $v=3t^2-12t+9$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the times at which the particle is at instantaneous rest.`,
        fields: [{ label: '$t=$ (s)', answer: ['1', '3'] }],
        scheme: [
          ['M1', r`Set $v=0$ and solve the quadratic`],
          ['A1', r`Obtain $t=1$ and $t=3$`],
        ],
        solution: [r`$3(t^2-4t+3)=3(t-1)(t-3)=0$, so $t=1$ or $t=3$.`],
        pitfall: r`Instantaneous rest means $v=0$, not $a=0$.`,
      },
      {
        id: '(b)',
        text: r`Find the acceleration of the particle when $t=4$.`,
        fields: [{ label: 'Acceleration (m s⁻²)', answer: '12' }],
        scheme: [
          ['M1', r`Differentiate $v$`],
          ['A1', r`Obtain 12 m s⁻²`],
        ],
        solution: [r`$a=\dfrac{dv}{dt}=6t-12$, so $a=12$ m s⁻² when $t=4$.`],
        pitfall: r`The equation $v=u+at$ does not apply, because the acceleration is not constant.`,
      },
      {
        id: '(c)',
        text: r`Find the total distance travelled in the first 4 seconds.`,
        fields: [{ label: 'Distance (m)', answer: '12' }],
        scheme: [
          ['M1', r`Integrate $v$`],
          ['A1', r`Obtain $s=t^3-6t^2+9t$`],
          ['M1', r`Evaluate $s$ at $t=1$, $3$ and $4$, and add the separate distances`],
          ['A1', r`Obtain 12 m`],
        ],
        solution: [
          r`$s=t^3-6t^2+9t$`,
          r`$s(0)=0$, $s(1)=4$, $s(3)=0$ and $s(4)=4$.`,
          r`The particle moves 4 m forwards, 4 m back and 4 m forwards: a total of 12 m.`,
        ],
        pitfall: r`Integrating from 0 to 4 gives the displacement, 4 m. Split the motion where the velocity changes sign.`,
      },
    ],
  },
  {
    id: 'velocity-time',
    paper: 4,
    topic: 'Kinematics',
    title: 'Velocity-time graph',
    context: r`A tram starts from rest at stop $A$ and accelerates at 1.6 m s⁻² to a speed of $V$ m s⁻¹. It travels at this speed, then decelerates at 2.4 m s⁻² to rest at stop $B$. The journey takes 60 s and the distance from $A$ to $B$ is 1140 m.`,
    parts: [
      {
        id: '(a)',
        text: r`Show that the time for which the tram travels at constant speed is $\left(60-\tfrac{25}{24}V\right)$ seconds.`,
        scheme: [
          ['M1', r`Use $v=u+at$ for the acceleration or deceleration stage`],
          ['A1', r`Obtain times $\dfrac{V}{1.6}$ and $\dfrac{V}{2.4}$`],
          ['A1', r`Subtract the sum from 60 to obtain the given answer`],
        ],
        solution: [
          r`Accelerating: $\dfrac{V}{1.6}=\tfrac58V$. Decelerating: $\dfrac{V}{2.4}=\tfrac{5}{12}V$.`,
          r`The sum is $\tfrac58V+\tfrac5{12}V=\tfrac{25}{24}V$, so the time at constant speed is $60-\tfrac{25}{24}V$.`,
        ],
        pitfall: r`Keep fractions. Decimals such as $0.417$ do not lead exactly to the given answer.`,
      },
      {
        id: '(b)',
        text: r`Find the value of $V$.`,
        fields: [{ label: '$V=$', answer: '24' }],
        scheme: [
          ['M1', r`Equate the area under the velocity-time graph to 1140`],
          ['A1', r`Obtain $\tfrac12V\big(60+60-\tfrac{25}{24}V\big)=1140$`],
          ['M1', r`Solve a 3-term quadratic`],
          ['A1', r`Obtain $V=24$ only, with a reason for rejecting the other root`],
        ],
        solution: [
          r`Area of the trapezium: $\tfrac12V\big(60+60-\tfrac{25}{24}V\big)=1140$.`,
          r`$25V^2-2880V+54720=0$, so $V=24$ or $V=91.2$.`,
          r`$V=91.2$ makes the time at constant speed negative, so $V=24$.`,
        ],
        pitfall: r`Give the reason for rejecting $91.2$. Crossing it out without one can lose the last mark.`,
      },
    ],
  },
  {
    id: 'connected-particles',
    paper: 4,
    topic: "Newton's laws of motion",
    title: 'Particles connected over a pulley',
    context: r`Particle $A$, of mass 3 kg, is on a rough horizontal table. It is attached to one end of a light inextensible string that passes over a smooth pulley at the edge of the table. Particle $B$, of mass 2 kg, hangs freely from the other end, 0.875 m above the floor. The coefficient of friction between $A$ and the table is 0.2. The system is released from rest with the string taut.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the acceleration of the particles and the tension in the string.`,
        fields: [
          { label: 'Acceleration (m s⁻²)', answer: '2.8' },
          { label: 'Tension (N)', answer: '14.4' },
        ],
        scheme: [
          ['B1', r`Obtain friction $=0.2\times30=6$ N`],
          ['M1', r`Apply Newton's second law to $A$ or to $B$`],
          ['A1', r`Obtain $T-6=3a$ and $20-T=2a$`],
          ['M1', r`Solve simultaneously for $a$ or $T$`],
          ['A1', r`Obtain $a=2.8$ m s⁻² and $T=14.4$ N`],
        ],
        solution: [
          r`$A$: $T-6=3a$. $B$: $20-T=2a$.`,
          r`Adding: $14=5a$, so $a=2.8$ m s⁻².`,
          r`$T=6+3\times2.8=14.4$ N`,
        ],
        pitfall: r`The tension is not 20 N. If it were, $B$ would not accelerate.`,
      },
      {
        id: '(b)',
        text: r`$B$ reaches the floor and does not rebound. $A$ does not reach the pulley. Find the total distance moved by $A$.`,
        fields: [{ label: 'Distance (m)', answer: '2.1' }],
        scheme: [
          ['M1', r`Use $v^2=u^2+2as$ with $a=2.8$ and $s=0.875$`],
          ['A1', r`Obtain $v^2=4.9$`],
          ['B1', r`State that $A$ then decelerates at 2 m s⁻²`],
          ['A1', r`Obtain a further 1.225 m and a total of 2.1 m`],
        ],
        solution: [
          r`When $B$ lands, $v^2=2\times2.8\times0.875=4.9$.`,
          r`The string is now slack, so only friction acts: $-6=3a$ and $a=-2$ m s⁻².`,
          r`$0=4.9-2\times2s$, so $s=1.225$ m.`,
          r`Total distance $=0.875+1.225=2.1$ m`,
        ],
        pitfall: r`When $B$ lands the tension becomes zero. Using $a=2.8$ for the second stage is the usual error.`,
      },
    ],
  },
  {
    id: 'momentum',
    paper: 4,
    topic: 'Momentum',
    title: 'Direct collision',
    context: r`Particles $A$ and $B$, of masses 2 kg and 3 kg, move in the same direction in a straight line on a smooth horizontal plane. $A$ has speed 6 m s⁻¹ and $B$, in front of it, has speed 1 m s⁻¹. The particles collide and coalesce.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the speed of the combined particle.`,
        fields: [{ label: 'Speed (m s⁻¹)', answer: '3' }],
        scheme: [
          ['M1', r`Use conservation of momentum`],
          ['A1', r`Obtain 3 m s⁻¹`],
        ],
        solution: [r`$2\times6+3\times1=5v$, so $v=3$ m s⁻¹.`],
        pitfall: r`Choose a positive direction and keep to it. If the particles had been moving towards each other, one velocity would be negative.`,
      },
      {
        id: '(b)',
        text: r`Find the loss of kinetic energy in the collision.`,
        fields: [{ label: 'Loss of kinetic energy (J)', answer: '15' }],
        scheme: [
          ['M1', r`Find the total kinetic energy before or after the collision`],
          ['A1', r`Obtain 37.5 J before and 22.5 J after`],
          ['A1', r`Obtain 15 J`],
        ],
        solution: [
          r`Before: $\tfrac12\times2\times6^2+\tfrac12\times3\times1^2=37.5$ J`,
          r`After: $\tfrac12\times5\times3^2=22.5$ J`,
          r`Loss $=15$ J`,
        ],
        pitfall: r`Square each speed before you subtract. $\tfrac12m(u-v)^2$ is not a change in kinetic energy.`,
      },
    ],
  },
  {
    id: 'power',
    paper: 4,
    topic: 'Work, energy and power',
    title: 'Power of a car',
    context: r`A car of mass 1200 kg has an engine working at a constant 24 kW. The resistance to motion is a constant 600 N.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the acceleration of the car on a horizontal road when its speed is 20 m s⁻¹.`,
        fields: [{ label: 'Acceleration (m s⁻²)', answer: '0.5' }],
        scheme: [
          ['B1', r`Obtain driving force $=\dfrac{24000}{20}=1200$ N`],
          ['M1', r`Apply Newton's second law with the driving force and resistance`],
          ['A1', r`Obtain 0.5 m s⁻²`],
        ],
        solution: [
          r`Driving force $=\dfrac Pv=\dfrac{24000}{20}=1200$ N`,
          r`$1200-600=1200a$, so $a=0.5$ m s⁻².`,
        ],
        pitfall: r`Convert kilowatts to watts first.`,
      },
      {
        id: '(b)',
        text: r`The car climbs a hill inclined at an angle $\theta$ to the horizontal, where $\sin\theta=0.05$. Find the greatest steady speed of the car up the hill.`,
        fields: [{ label: 'Speed (m s⁻¹)', answer: '20' }],
        scheme: [
          ['M1', r`Equate the driving force to the resistance plus the component of weight`],
          ['A1', r`Obtain driving force $=600+12000\times0.05=1200$ N`],
          ['A1', r`Obtain 20 m s⁻¹`],
        ],
        solution: [
          r`At the greatest steady speed the acceleration is zero.`,
          r`Driving force $=600+1200\times10\times0.05=1200$ N`,
          r`$v=\dfrac{24000}{1200}=20$ m s⁻¹`,
        ],
        pitfall: r`Include both the resistance and the component of the weight. Leaving out either loses the method mark.`,
      },
    ],
  },

  {
    id: 'coded-data',
    paper: 5,
    topic: 'Representation of data',
    title: 'Coded data',
    context: r`The masses, $x$ grams, of 40 apples are summarised by $\Sigma(x-50)=120$ and $\Sigma(x-50)^2=1960$.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the mean and standard deviation of $x$.`,
        fields: [
          { label: 'Mean', answer: '53' },
          { label: 'Standard deviation', answer: 'sqrt40' },
        ],
        scheme: [
          ['B1', r`Obtain mean $=53$`],
          ['M1', r`Use $\dfrac{1960}{40}-\left(\dfrac{120}{40}\right)^2$`],
          ['A1', r`Obtain standard deviation $=6.32$`],
        ],
        solution: [
          r`$\bar x=50+\dfrac{120}{40}=53$`,
          r`Variance $=\dfrac{1960}{40}-3^2=40$`,
          r`Standard deviation $=\sqrt{40}=6.32$`,
        ],
        pitfall: r`Subtract $3^2$, not $53^2$. Coding by subtraction moves the mean but does not change the spread.`,
      },
      {
        id: '(b)',
        text: r`Find $\Sigma x^2$.`,
        fields: [{ label: '$\\Sigma x^2=$', answer: '113960' }],
        scheme: [
          ['M1', r`Substitute into $\dfrac{\Sigma x^2}{40}-53^2=40$`],
          ['A1', r`Obtain 113 960`],
        ],
        solution: [r`$\Sigma x^2=40(40+53^2)=40\times2849=113\,960$`],
        pitfall: r`Use the variance 40, not the rounded $6.32^2$. An answer that should be a whole number is a check.`,
      },
    ],
  },
  {
    id: 'arrangements',
    paper: 5,
    topic: 'Permutations and combinations',
    title: 'Arrangements of letters',
    context: r`The 10 letters of the word STATISTICS are arranged in a row.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the number of different arrangements.`,
        fields: [{ label: 'Arrangements', answer: '50400' }],
        scheme: [
          ['M1', r`Divide $10!$ by at least one of $3!$, $3!$ and $2!$`],
          ['A1', r`Obtain 50 400`],
        ],
        solution: [r`There are 3 S, 3 T, 2 I, 1 A and 1 C: $\dfrac{10!}{3!\,3!\,2!}=50\,400$.`],
        pitfall: r`Count the letters first and check that they add up to 10.`,
      },
      {
        id: '(b)',
        text: r`Find the number of arrangements in which the two Is are together.`,
        fields: [{ label: 'Arrangements', answer: '10080' }],
        scheme: [
          ['M1', r`Treat II as one item, giving $9!$ divided by repeats`],
          ['A1', r`Obtain 10 080`],
        ],
        solution: [r`$\dfrac{9!}{3!\,3!}=10\,080$`],
        pitfall: r`The Is are identical, so do not multiply by 2 for swapping them.`,
      },
      {
        id: '(c)',
        text: r`Find the number of arrangements in which no two Ss are next to each other.`,
        fields: [{ label: 'Arrangements', answer: '23520' }],
        scheme: [
          ['B1', r`Arrange the other 7 letters: $\dfrac{7!}{3!\,2!}=420$`],
          ['M1', r`Multiply by $^8\mathrm C_3$ for the gaps`],
          ['A1', r`Obtain 23 520`],
        ],
        solution: [
          r`The other 7 letters, TTTIIAC, can be arranged in $\dfrac{7!}{3!\,2!}=420$ ways.`,
          r`They leave 8 gaps, counting both ends. Choose 3 for the Ss: $^8\mathrm C_3=56$.`,
          r`$420\times56=23\,520$`,
        ],
        pitfall: r`“No two together” is not the same as “not all three together”. Subtracting the arrangements with SSS in a block still leaves some with SS.`,
      },
    ],
  },
  {
    id: 'committee',
    paper: 5,
    topic: 'Permutations and combinations',
    title: 'Choosing a committee',
    context: r`A committee of 5 people is chosen from 7 men and 5 women.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the number of different committees that include at least 3 women.`,
        fields: [{ label: 'Committees', answer: '246' }],
        scheme: [
          ['M1', r`Use a product of two combinations for one case, e.g. $^5\mathrm C_3\times{^7\mathrm C_2}$`],
          ['M1', r`Add the three correct cases`],
          ['A1', r`Obtain 246`],
        ],
        solution: [
          r`3 women and 2 men: $10\times21=210$`,
          r`4 women and 1 man: $5\times7=35$`,
          r`5 women: $1$`,
          r`Total $=246$`,
        ],
        pitfall: r`Choosing 3 women and then any 2 from everyone left, $^5\mathrm C_3\times{^9\mathrm C_2}$, counts some committees more than once.`,
      },
      {
        id: '(b)',
        text: r`One of the men and one of the women are married to each other. Find the number of committees that do not include both of them.`,
        fields: [{ label: 'Committees', answer: '672' }],
        scheme: [
          ['M1', r`Subtract from $^{12}\mathrm C_5$`],
          ['M1', r`Use $^{10}\mathrm C_3$ for committees with both`],
          ['A1', r`Obtain 672`],
        ],
        solution: [
          r`All committees: $^{12}\mathrm C_5=792$.`,
          r`Committees with both: $^{10}\mathrm C_3=120$.`,
          r`$792-120=672$`,
        ],
        pitfall: r`“Not both” includes committees with neither of them. $2\times{^{10}\mathrm C_4}=420$ covers only the committees with exactly one.`,
      },
    ],
  },
  {
    id: 'conditional-probability',
    paper: 5,
    topic: 'Probability',
    title: 'Conditional probability',
    context: r`A factory makes bulbs on three machines. Machine $A$ makes 40%, $B$ makes 35% and $C$ makes 25% of the bulbs. The probabilities that a bulb from $A$, $B$ and $C$ is faulty are 0.05, 0.08 and 0.02 respectively. A bulb is chosen at random.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the probability that the bulb is faulty.`,
        fields: [{ label: 'Probability', answer: '0.053' }],
        scheme: [
          ['M1', r`Add three products of two probabilities`],
          ['A1', r`Obtain 0.053`],
        ],
        solution: [r`$0.4\times0.05+0.35\times0.08+0.25\times0.02=0.02+0.028+0.005=0.053$`],
        pitfall: r`Multiply along the branches of the tree and add between them.`,
      },
      {
        id: '(b)',
        text: r`Given that the bulb is faulty, find the probability that it was made on machine $B$.`,
        fields: [{ label: 'Probability', answer: '28/53' }],
        scheme: [
          ['M1', r`Divide $P(B\cap\text{faulty})$ by their answer to part (a)`],
          ['A1', r`Obtain $\tfrac{28}{53}$ or 0.528`],
        ],
        solution: [
          r`$P(B\,|\,\text{faulty})=\dfrac{P(B\cap\text{faulty})}{P(\text{faulty})}=\dfrac{0.028}{0.053}=0.528$`,
        ],
        pitfall: r`0.08 is $P(\text{faulty}\,|\,B)$. The question asks for the condition the other way round.`,
      },
    ],
  },
  {
    id: 'discrete-variable',
    paper: 5,
    topic: 'Discrete random variables',
    title: 'Probability distribution',
    context: r`The random variable $X$ takes the values 1, 2, 3 and 4 only, with $P(X=x)=kx(5-x)$, where $k$ is a constant.`,
    parts: [
      {
        id: '(a)',
        text: r`Show that $k=\tfrac{1}{20}$.`,
        scheme: [
          ['M1', r`Find the four probabilities in terms of $k$ and equate the sum to 1`],
          ['A1', r`Obtain $20k=1$ and the given answer`],
        ],
        solution: [r`$4k+6k+6k+4k=20k=1$, so $k=\tfrac1{20}$.`],
        pitfall: r`Write “$=1$”. Without it there is no equation to solve.`,
      },
      {
        id: '(b)',
        text: r`Find $E(X)$ and $\operatorname{Var}(X)$.`,
        fields: [
          { label: '$E(X)=$', answer: '2.5' },
          { label: '$\\operatorname{Var}(X)=$', answer: '1.05' },
        ],
        scheme: [
          ['B1', r`Obtain $E(X)=2.5$`],
          ['M1', r`Use $\Sigma x^2p-\{E(X)\}^2$`],
          ['A1', r`Obtain $\operatorname{Var}(X)=1.05$`],
        ],
        solution: [
          r`$E(X)=\tfrac{1}{20}(1\times4+2\times6+3\times6+4\times4)=2.5$`,
          r`$E(X^2)=\tfrac{1}{20}(1\times4+4\times6+9\times6+16\times4)=7.3$`,
          r`$\operatorname{Var}(X)=7.3-2.5^2=1.05$`,
        ],
        pitfall: r`Square $x$, not the probability, in $\Sigma x^2p$. Then remember to subtract the square of the mean.`,
      },
    ],
  },
  {
    id: 'binomial-geometric',
    paper: 5,
    topic: 'Discrete random variables',
    title: 'Binomial and geometric distributions',
    context: r`In a large town, 30% of people have a library card. People are chosen at random.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the probability that fewer than 4 people in a random sample of 12 have a library card.`,
        fields: [{ label: 'Probability', answer: '0.7^12+12*0.3*0.7^11+66*0.3^2*0.7^10+220*0.3^3*0.7^9' }],
        scheme: [
          ['M1', r`Use a binomial term $^{12}\mathrm C_r(0.3)^r(0.7)^{12-r}$`],
          ['A1', r`Give a correct expression for $P(X=0)+P(X=1)+P(X=2)+P(X=3)$`],
          ['A1', r`Obtain 0.493`],
        ],
        solution: [
          r`$X\sim\mathrm B(12,\,0.3)$ and $P(X<4)=P(X\le3)$.`,
          r`$0.7^{12}+12(0.3)(0.7)^{11}+66(0.3)^2(0.7)^{10}+220(0.3)^3(0.7)^9=0.493$`,
        ],
        pitfall: r`“Fewer than 4” does not include 4. Underline the inequality before you start.`,
      },
      {
        id: '(b)',
        text: r`Find the probability that the first person found with a library card is the 5th person chosen.`,
        fields: [{ label: 'Probability', answer: '0.7^4*0.3' }],
        scheme: [
          ['M1', r`Use $(0.7)^4(0.3)$`],
          ['A1', r`Obtain 0.0720`],
        ],
        solution: [r`Four people without a card, then one with: $0.7^4\times0.3=0.0720$.`],
        pitfall: r`There is no $^5\mathrm C_1$. The order is fixed, because the person with the card must be last.`,
      },
      {
        id: '(c)',
        text: r`Use a suitable approximation to find the probability that more than 52 people in a random sample of 150 have a library card.`,
        fields: [{ label: 'Probability', answer: '0.090726' }],
        scheme: [
          ['B1', r`Obtain mean 45 and variance 31.5`],
          ['M1', r`Standardise with their mean and standard deviation`],
          ['M1', r`Use a continuity correction, 52.5 or 51.5`],
          ['M1', r`Use the correct tail, $1-\Phi(z)$`],
          ['A1', r`Obtain 0.0907`],
        ],
        solution: [
          r`$np=45$ and $np(1-p)=31.5$, so $X$ is approximately $\mathrm N(45,\,31.5)$.`,
          r`$P(X>52)\approx P\left(Z>\dfrac{52.5-45}{\sqrt{31.5}}\right)=P(Z>1.336)$`,
          r`$=1-0.9093=0.0907$`,
        ],
        pitfall: r`“More than 52” starts at 53, so the boundary is 52.5. Also check and state $np>5$ and $n(1-p)>5$.`,
      },
    ],
  },
  {
    id: 'normal',
    paper: 5,
    topic: 'The normal distribution',
    title: 'Normal distribution',
    parts: [
      {
        id: '(a)',
        text: r`The heights, in cm, of a group of adults are normally distributed with mean 172 and standard deviation 8. Find the probability that a randomly chosen adult has a height between 166 cm and 180 cm.`,
        fields: [{ label: 'Probability', answer: '0.614717' }],
        scheme: [
          ['M1', r`Standardise 166 or 180, with no continuity correction`],
          ['M1', r`Use the correct area, $\Phi(1)-\Phi(-0.75)$`],
          ['A1', r`Obtain 0.615`],
        ],
        solution: [
          r`$P\Big(\dfrac{166-172}{8}<Z<\dfrac{180-172}{8}\Big)=P(-0.75<Z<1)$`,
          r`$=\Phi(1)-(1-\Phi(0.75))=0.8413-0.2266=0.615$`,
        ],
        pitfall: r`Height is continuous, so there is no continuity correction.`,
      },
      {
        id: '(b)',
        text: r`90% of these adults are shorter than $h$ cm. Find the value of $h$.`,
        fields: [{ label: '$h=$', answer: '182.2524' }],
        scheme: [
          ['B1', r`State $z=1.282$`],
          ['M1', r`Equate $\dfrac{h-172}{8}$ to a $z$-value`],
          ['A1', r`Obtain $h=182$`],
        ],
        solution: [r`$\dfrac{h-172}{8}=1.282$, so $h=182$.`],
        pitfall: r`0.9 is a probability, not a $z$-value. Use the critical values table to find 1.282.`,
      },
      {
        id: '(c)',
        text: r`The random variable $Y$ is normally distributed with mean $\mu$ and standard deviation $\sigma$. It is given that $P(Y<20)=0.1$ and $P(Y>35)=0.25$. Find $\mu$ and $\sigma$.`,
        fields: [
          { label: '$\\mu=$', answer: '29.8277' },
          { label: '$\\sigma=$', answer: '7.66855' },
        ],
        scheme: [
          ['B1', r`State $z=\pm1.282$ and $z=\pm0.674$`],
          ['M1', r`Form one equation with $\mu$, $\sigma$ and a $z$-value`],
          ['A1', r`Obtain $20-\mu=-1.282\sigma$ and $35-\mu=0.674\sigma$`],
          ['M1', r`Solve simultaneously`],
          ['A1', r`Obtain $\mu=29.8$ and $\sigma=7.67$`],
        ],
        solution: [
          r`$\dfrac{20-\mu}{\sigma}=-1.282$ and $\dfrac{35-\mu}{\sigma}=0.674$`,
          r`Subtracting: $15=1.956\sigma$, so $\sigma=7.67$.`,
          r`$\mu=35-0.674\times7.669=29.8$`,
        ],
        pitfall: r`20 is below the mean, so its $z$-value is negative. If $\sigma$ comes out negative, a sign is wrong.`,
      },
    ],
  },

  {
    id: 'poisson',
    paper: 6,
    topic: 'The Poisson distribution',
    title: 'Calls to a help desk',
    context: r`Calls arrive at a help desk at random, at a constant average rate of 2.4 per hour.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the probability that at least 3 calls arrive in a one-hour period.`,
        fields: [{ label: 'Probability', answer: '1-6.28e^(-2.4)' }],
        scheme: [
          ['M1', r`Use $1-P(X\le2)$ with Poisson terms`],
          ['A1', r`Obtain $1-e^{-2.4}\left(1+2.4+\dfrac{2.4^2}{2}\right)$`],
          ['A1', r`Obtain 0.430`],
        ],
        solution: [
          r`$P(X\ge3)=1-e^{-2.4}\left(1+2.4+\dfrac{2.4^2}{2!}\right)=1-0.5697=0.430$`,
        ],
        pitfall: r`“At least 3” is $1-P(X\le2)$. Subtracting $P(X=3)$ as well is the usual slip.`,
      },
      {
        id: '(b)',
        text: r`Find the probability that exactly 5 calls arrive in a two-hour period.`,
        fields: [{ label: 'Probability', answer: 'e^(-4.8)*4.8^5/120' }],
        scheme: [
          ['B1', r`Use $\lambda=4.8$`],
          ['A1', r`Obtain 0.175`],
        ],
        solution: [r`$\lambda=2\times2.4=4.8$, so $P(X=5)=e^{-4.8}\times\dfrac{4.8^5}{5!}=0.175$.`],
        pitfall: r`Change $\lambda$ to match the length of time before you do anything else.`,
      },
      {
        id: '(c)',
        text: r`Use a suitable approximation to find the probability that more than 115 calls arrive in a 40-hour week.`,
        fields: [{ label: 'Probability', answer: '0.0232842' }],
        scheme: [
          ['B1', r`State or imply $\mathrm N(96,\,96)$`],
          ['M1', r`Standardise with their values, with a continuity correction attempted`],
          ['A1', r`Obtain $\dfrac{115.5-96}{\sqrt{96}}=1.990$`],
          ['A1', r`Obtain 0.0233`],
        ],
        solution: [
          r`$\lambda=96$, which is greater than 15, so $X$ is approximately $\mathrm N(96,\,96)$.`,
          r`$P(X>115)\approx P\left(Z>\dfrac{115.5-96}{\sqrt{96}}\right)=P(Z>1.990)=0.0233$`,
        ],
        pitfall: r`The variance of a Poisson distribution equals its mean, so divide by $\sqrt{96}$, not by 96.`,
      },
    ],
  },
  {
    id: 'poisson-approximation',
    paper: 6,
    topic: 'The Poisson distribution',
    title: 'Poisson approximation to a binomial',
    context: r`The probability that a microchip is faulty is 0.0015. Microchips are faulty independently of each other.`,
    parts: [
      {
        id: '(a)',
        text: r`Use a suitable approximation to find the probability that more than 4 microchips in a random sample of 2000 are faulty.`,
        fields: [{ label: 'Probability', answer: '1-16.375e^(-3)' }],
        scheme: [
          ['B1', r`State or imply $\mathrm{Po}(3)$`],
          ['M1', r`Use $1-P(X\le4)$`],
          ['A1', r`Obtain 0.185`],
        ],
        solution: [
          r`$\lambda=2000\times0.0015=3$`,
          r`$P(X>4)=1-e^{-3}\Big(1+3+\dfrac{9}{2}+\dfrac{27}{6}+\dfrac{81}{24}\Big)=0.185$`,
        ],
        pitfall: r`Write down the distribution you are using. $\mathrm{Po}(3)$ earns a mark before any calculation.`,
      },
      {
        id: '(b)',
        text: r`Justify the use of this approximation.`,
        scheme: [['B1', r`State that $n=2000>50$ and $np=3<5$`]],
        solution: [r`$n=2000$ is large ($n>50$) and $np=3$ is small ($np<5$).`],
        pitfall: r`Use the numbers from the question. “$n$ is large and $p$ is small” with no values may not earn the mark.`,
      },
      {
        id: '(c)',
        text: r`A random sample of $n$ microchips is taken. Use a Poisson approximation to find the least value of $n$ for which the probability that at least one is faulty is greater than 0.95.`,
        fields: [{ label: '$n=$', answer: '1998' }],
        scheme: [
          ['M1', r`Form $1-e^{-0.0015n}>0.95$`],
          ['M1', r`Use logarithms to solve for $n$`],
          ['A1', r`Obtain $n=1998$`],
        ],
        solution: [
          r`$e^{-0.0015n}<0.05$`,
          r`$0.0015n>-\ln0.05=2.9957$, so $n>1997.2$.`,
          r`The least value is $n=1998$.`,
        ],
        pitfall: r`Dividing by a negative number reverses the inequality. $n$ must be a whole number, rounded up.`,
      },
    ],
  },
  {
    id: 'linear-combinations',
    paper: 6,
    topic: 'Linear combinations of random variables',
    title: 'Combining normal variables',
    context: r`The masses, in grams, of large and small biscuits have the independent distributions $X\sim\mathrm N(50,\,2^2)$ and $Y\sim\mathrm N(30,\,1.5^2)$ respectively.`,
    parts: [
      {
        id: '(a)',
        text: r`Find the probability that the total mass of 4 randomly chosen large biscuits is less than 195 g.`,
        fields: [{ label: 'Probability', answer: '0.10564977' }],
        scheme: [
          ['B1', r`State mean 200 and variance 16`],
          ['M1', r`Standardise with their values`],
          ['A1', r`Obtain 0.106`],
        ],
        solution: [
          r`Total $\sim\mathrm N(4\times50,\;4\times2^2)=\mathrm N(200,\,16)$`,
          r`$P\left(Z<\dfrac{195-200}{4}\right)=P(Z<-1.25)=0.106$`,
        ],
        pitfall: r`The total of 4 biscuits is $X_1+X_2+X_3+X_4$ with variance $4\sigma^2$. It is not $4X$, which has variance $16\sigma^2$.`,
      },
      {
        id: '(b)',
        text: r`Find the probability that the mass of a randomly chosen large biscuit is more than 1.5 times the mass of a randomly chosen small biscuit.`,
        fields: [{ label: 'Probability', answer: '0.95163' }],
        scheme: [
          ['B1', r`Use $X-1.5Y$ with mean 5`],
          ['M1', r`Use variance $2^2+1.5^2\times1.5^2$`],
          ['A1', r`Obtain variance 9.0625`],
          ['M1', r`Standardise 0 with their values`],
          ['A1', r`Obtain 0.952`],
        ],
        solution: [
          r`Let $D=X-1.5Y$. We need $P(D>0)$.`,
          r`$E(D)=50-1.5\times30=5$`,
          r`$\operatorname{Var}(D)=2^2+1.5^2\times1.5^2=9.0625$`,
          r`$P\left(Z>\dfrac{0-5}{\sqrt{9.0625}}\right)=P(Z>-1.661)=0.952$`,
        ],
        pitfall: r`Variances always add, even for a difference, and the multiplier is squared.`,
      },
    ],
  },
  {
    id: 'continuous-variable',
    paper: 6,
    topic: 'Continuous random variables',
    title: 'Probability density function',
    context: r`The random variable $X$ has probability density function given by $f(x)=k(4-x^2)$ for $0\le x\le2$, and $f(x)=0$ otherwise, where $k$ is a constant.`,
    parts: [
      {
        id: '(a)',
        text: r`Show that $k=\tfrac{3}{16}$.`,
        scheme: [
          ['M1', r`Integrate $f(x)$ and equate to 1, with limits 0 and 2`],
          ['A1', r`Obtain $\tfrac{16}{3}k=1$ and the given answer`],
        ],
        solution: [
          r`$k\displaystyle\int_0^2(4-x^2)\,dx=k\left[4x-\tfrac13x^3\right]_0^2=k\left(8-\tfrac83\right)=\tfrac{16}3k$`,
          r`$\tfrac{16}3k=1$, so $k=\tfrac3{16}$.`,
        ],
        pitfall: r`State that the integral equals 1 before you use it.`,
      },
      {
        id: '(b)',
        text: r`Find $P(X<1)$.`,
        fields: [{ label: '$P(X<1)=$', answer: '11/16' }],
        scheme: [
          ['M1', r`Integrate $f(x)$ with limits 0 and 1`],
          ['A1', r`Obtain $\tfrac{11}{16}$ or 0.688`],
        ],
        solution: [r`$\tfrac3{16}\left[4x-\tfrac13x^3\right]_0^1=\tfrac3{16}\times\tfrac{11}3=\tfrac{11}{16}$`],
        pitfall: r`The probability is the area under the curve. $f(1)=\tfrac9{16}$ is a height, not a probability.`,
      },
      {
        id: '(c)',
        text: r`Find $E(X)$ and $\operatorname{Var}(X)$.`,
        fields: [
          { label: '$E(X)=$', answer: '3/4' },
          { label: '$\\operatorname{Var}(X)=$', answer: '19/80' },
        ],
        scheme: [
          ['M1', r`Integrate $xf(x)$ with limits 0 and 2`],
          ['A1', r`Obtain $E(X)=\tfrac34$`],
          ['M1', r`Integrate $x^2f(x)$ and subtract $\{E(X)\}^2$`],
          ['A1', r`Obtain $\operatorname{Var}(X)=\tfrac{19}{80}$ or 0.2375`],
        ],
        solution: [
          r`$E(X)=\tfrac3{16}\displaystyle\int_0^2(4x-x^3)\,dx=\tfrac3{16}(8-4)=\tfrac34$`,
          r`$E(X^2)=\tfrac3{16}\displaystyle\int_0^2(4x^2-x^4)\,dx=\tfrac3{16}\left(\tfrac{32}3-\tfrac{32}5\right)=\tfrac45$`,
          r`$\operatorname{Var}(X)=\tfrac45-\tfrac9{16}=\tfrac{19}{80}$`,
        ],
        pitfall: r`Multiply by $x$ before integrating. Integrating first and then multiplying by $x$ is wrong.`,
      },
    ],
  },
  {
    id: 'confidence-interval',
    paper: 6,
    topic: 'Sampling and estimation',
    title: 'Estimates and a confidence interval',
    context: r`The times, $x$ minutes, taken by a random sample of 80 students to complete a puzzle are summarised by $\Sigma x=1944$ and $\Sigma x^2=47\,960$.`,
    parts: [
      {
        id: '(a)',
        text: r`Calculate unbiased estimates of the population mean and variance.`,
        fields: [
          { label: 'Mean', answer: '24.3' },
          { label: 'Variance', answer: '720.8/79' },
        ],
        scheme: [
          ['B1', r`Obtain mean $=24.3$`],
          ['M1', r`Use $\dfrac{1}{79}\left(47\,960-\dfrac{1944^2}{80}\right)$`],
          ['A1', r`Obtain variance $=9.12$`],
        ],
        solution: [
          r`$\bar x=\dfrac{1944}{80}=24.3$`,
          r`$s^2=\dfrac{1}{79}\left(47\,960-\dfrac{1944^2}{80}\right)=\dfrac{720.8}{79}=9.12$`,
        ],
        pitfall: r`“Unbiased” means divide by $n-1$. Dividing by 80 gives 9.01 and loses both marks for the variance.`,
      },
      {
        id: '(b)',
        text: r`Calculate a 95% confidence interval for the population mean.`,
        fields: [
          { label: 'Lower limit', answer: '24.3-1.95996sqrt(720.8/6320)' },
          { label: 'Upper limit', answer: '24.3+1.95996sqrt(720.8/6320)' },
        ],
        scheme: [
          ['M1', r`Use the form $\bar x\pm z\sqrt{\dfrac{s^2}{n}}$`],
          ['B1', r`Use $z=1.96$`],
          ['A1', r`Obtain 23.6 to 25.0`],
        ],
        solution: [r`$24.3\pm1.96\sqrt{\dfrac{9.124}{80}}=24.3\pm0.662$, so the interval is 23.6 to 25.0.`],
        pitfall: r`Divide the variance by $n$ inside the square root. Leaving out $\div80$ gives an interval for one student, not the mean.`,
      },
      {
        id: '(c)',
        text: r`Explain whether it was necessary to use the Central Limit theorem in part (b).`,
        scheme: [['B1', r`Yes, because the distribution of the times in the population is not known to be normal`]],
        solution: [
          r`Yes. The population is not stated to be normal, so the theorem is needed for the sample mean to be approximately normal. It applies because $n=80$ is large.`,
        ],
        pitfall: r`“Because $n$ is large” explains why the theorem can be used, not why it is needed.`,
      },
    ],
  },
  {
    id: 'test-mean',
    paper: 6,
    topic: 'Hypothesis tests',
    title: 'Test of a mean and a Type II error',
    context: r`The masses of oranges from a farm are normally distributed with standard deviation 4.5 g. Last year the mean mass was 32.4 g. This year a random sample of 50 oranges has mean mass 31.1 g. Assume that the standard deviation is unchanged.`,
    parts: [
      {
        id: '(a)',
        text: r`Test, at the 5% significance level, whether the mean mass has changed.`,
        fields: [{ label: 'Test statistic $z=$', answer: '-1.3/(4.5/sqrt50)' }],
        scheme: [
          ['B1', r`State $H_0\!:\mu=32.4$ and $H_1\!:\mu\ne32.4$`],
          ['M1', r`Standardise using $\dfrac{4.5}{\sqrt{50}}$`],
          ['A1', r`Obtain $z=-2.04$`],
          ['M1', r`Compare with $-1.96$, or compare 0.0205 with 0.025`],
          ['A1', r`Reject $H_0$. There is evidence, at the 5% level, that the mean mass has changed`],
        ],
        solution: [
          r`$H_0\!:\mu=32.4$, $H_1\!:\mu\ne32.4$`,
          r`$z=\dfrac{31.1-32.4}{4.5/\sqrt{50}}=-2.04$`,
          r`$-2.04<-1.96$, so the result is in the critical region.`,
          r`Reject $H_0$. There is sufficient evidence, at the 5% level, that the mean mass has changed.`,
        ],
        pitfall: r`“Has changed” is two-tailed, so each tail is 2.5%. The conclusion must be in context and not certain: “the mean has changed” is too definite.`,
      },
      {
        id: '(b)',
        text: r`State the probability of a Type I error in this test.`,
        fields: [{ label: 'Probability', answer: '0.05' }],
        scheme: [['B1', r`State 0.05`]],
        solution: [r`For a continuous distribution, $P(\text{Type I error})$ equals the significance level, 0.05.`],
        pitfall: r`This shortcut works for the normal distribution only. For binomial and Poisson tests, find the actual probability of the critical region.`,
      },
      {
        id: '(c)',
        text: r`The mean mass is in fact 31.0 g. Find the probability of a Type II error when another random sample of 50 oranges is used in the same test.`,
        fields: [{ label: 'Probability', answer: '0.40518' }],
        scheme: [
          ['M1', r`Find the boundaries of the acceptance region, $32.4\pm1.96\times\dfrac{4.5}{\sqrt{50}}$`],
          ['A1', r`Obtain 31.15 (and 33.65)`],
          ['M1', r`Standardise using mean 31.0`],
          ['A1', r`Obtain 0.405`],
        ],
        solution: [
          r`$H_0$ is accepted when $31.153<\bar X<33.647$.`,
          r`With $\mu=31.0$: $P\left(Z>\dfrac{31.153-31.0}{0.6364}\right)=P(Z>0.240)=0.405$.`,
          r`The upper boundary gives $z=4.16$, which makes no difference.`,
        ],
        pitfall: r`A Type II error is accepting $H_0$ when it is false. Find the acceptance region first, then use the true mean.`,
      },
    ],
  },
  {
    id: 'test-binomial',
    paper: 6,
    topic: 'Hypothesis tests',
    title: 'Test of a proportion',
    context: r`A spinner is claimed to land on red with probability 0.3. Dina suspects that the probability is greater than this. She spins it 20 times and it lands on red 10 times.`,
    parts: [
      {
        id: '(a)',
        text: r`Test Dina's suspicion at the 5% significance level.`,
        fields: [{ label: 'Tail probability', answer: '0.0479619' }],
        scheme: [
          ['B1', r`State $H_0\!:p=0.3$ and $H_1\!:p>0.3$`],
          ['M1', r`Use $\mathrm B(20,\,0.3)$ to find $P(X\ge10)$`],
          ['A1', r`Obtain 0.0480`],
          ['M1', r`Compare with 0.05`],
          ['A1', r`Reject $H_0$. There is evidence that the probability of red is greater than 0.3`],
        ],
        solution: [
          r`$H_0\!:p=0.3$, $H_1\!:p>0.3$. Under $H_0$, $X\sim\mathrm B(20,\,0.3)$.`,
          r`$P(X\ge10)=1-P(X\le9)=0.0480$`,
          r`$0.0480<0.05$, so reject $H_0$.`,
          r`There is sufficient evidence, at the 5% level, that the spinner lands on red with probability greater than 0.3.`,
        ],
        pitfall: r`Find $P(X\ge10)$, the whole tail. Comparing $P(X=10)=0.0308$ with 0.05 loses every mark after the hypotheses.`,
      },
      {
        id: '(b)',
        text: r`Dina repeats the test with another 20 spins. Find the probability of a Type I error.`,
        fields: [{ label: 'Probability', answer: '0.0479619' }],
        scheme: [
          ['M1', r`Identify the critical region, $X\ge10$, showing that $P(X\ge9)>0.05$`],
          ['A1', r`Obtain 0.0480`],
        ],
        solution: [
          r`$P(X\ge9)=0.113>0.05$ and $P(X\ge10)=0.0480<0.05$.`,
          r`The critical region is $X\ge10$, so $P(\text{Type I error})=0.0480$.`,
        ],
        pitfall: r`It is not 0.05. For a discrete distribution the critical region rarely has a probability of exactly 5%.`,
      },
    ],
  },
];
