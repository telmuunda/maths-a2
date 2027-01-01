import type { AnswerField } from '../utils/marking.ts';

const r = String.raw;

interface Option {
  text: string;
  /** Why it is wrong. The right option has none. */
  wrong?: string;
}

export type TestStep =
  | { kind: 'choose'; title: string; ask: string; options: Option[]; explain: string }
  | { kind: 'type'; title: string; ask: string; field: AnswerField; explain: string };

export interface HypothesisTest {
  id: string;
  name: string;
  context: string;
  steps: TestStep[];
}

export const TESTS: HypothesisTest[] = [
  {
    id: 'binomial',
    name: 'Seeds (binomial)',
    context: r`A company claims that 80% of its seeds germinate. Mei thinks the true proportion is lower. She plants a random sample of 18 seeds and 11 germinate. Test Mei's belief at the 10% significance level.`,
    steps: [
      {
        kind: 'choose',
        title: 'Hypotheses',
        ask: 'Which pair is correct?',
        options: [
          { text: r`$H_0\!:p=0.8$, $\;H_1\!:p<0.8$` },
          { text: r`$H_0\!:p=0.8$, $\;H_1\!:p\ne0.8$`, wrong: 'Mei thinks it is lower, not just different, so the test is one-tailed.' },
          { text: r`$H_0\!:p<0.8$, $\;H_1\!:p=0.8$`, wrong: 'The null hypothesis is the claim with the equals sign.' },
          { text: r`$H_0\!:\bar x=11$, $\;H_1\!:\bar x<11$`, wrong: 'Hypotheses are about the population parameter, never about the sample.' },
        ],
        explain: r`“Lower” gives a one-tailed test. $p$ is the probability that a seed germinates.`,
      },
      {
        kind: 'choose',
        title: 'Distribution',
        ask: r`If $H_0$ is true, what is the distribution of $X$, the number that germinate?`,
        options: [
          { text: r`$X\sim\mathrm B(18,\,0.8)$` },
          { text: r`$X\sim\mathrm B\!\left(18,\,\tfrac{11}{18}\right)$`, wrong: 'Use the value from H₀, not the proportion in the sample.' },
          { text: r`$X\sim\mathrm{Po}(14.4)$`, wrong: 'A Poisson approximation needs n > 50 and np < 5.' },
        ],
        explain: r`There is a fixed number of independent trials, and $H_0$ gives the probability.`,
      },
      {
        kind: 'type',
        title: 'Tail probability',
        ask: r`Find $P(X\le11)$.`,
        field: { label: r`$P(X\le11)=$`, answer: '0.0512783' },
        explain: r`$P(X\le11)=1-P(X\ge12)=0.0513$. Use the whole tail from the observed value, not $P(X=11)$.`,
      },
      {
        kind: 'choose',
        title: 'Comparison',
        ask: 'What do you compare, and what follows?',
        options: [
          { text: r`$0.0513<0.10$, so reject $H_0$` },
          { text: r`$0.0513>0.05$, so do not reject $H_0$`, wrong: 'A one-tailed test puts the whole 10% in one tail.' },
          { text: r`$0.0513<0.10$, so accept $H_0$`, wrong: 'A small probability means the result would be unlikely if H₀ were true.' },
        ],
        explain: r`State the comparison as an inequality. It carries a mark.`,
      },
      {
        kind: 'choose',
        title: 'Conclusion',
        ask: 'Which conclusion earns the last mark?',
        options: [
          { text: 'There is sufficient evidence, at the 10% level, that the proportion of seeds that germinate is less than 80%.' },
          { text: 'The proportion of seeds that germinate is less than 80%.', wrong: 'This is too certain. A test gives evidence, not proof.' },
          { text: 'Reject H₀.', wrong: 'This is not in context. Mention the seeds.' },
        ],
        explain: 'In context, and not definite.',
      },
    ],
  },
  {
    id: 'poisson',
    name: 'Accidents (Poisson)',
    context: r`The number of accidents at a junction had a Poisson distribution with mean 1.3 per month. After new signs are put up, there are 2 accidents in a randomly chosen 5-month period. Test, at the 5% significance level, whether the mean number of accidents has decreased.`,
    steps: [
      {
        kind: 'choose',
        title: 'Hypotheses',
        ask: 'Which pair is correct?',
        options: [
          { text: r`$H_0\!:\lambda=6.5$, $\;H_1\!:\lambda<6.5$` },
          { text: r`$H_0\!:\lambda=6.5$, $\;H_1\!:\lambda=2$`, wrong: 'The alternative is a range of values. The sample value never appears in the hypotheses.' },
          { text: r`$H_0\!:\lambda=6.5$, $\;H_1\!:\lambda>6.5$`, wrong: 'The question asks about a decrease.' },
        ],
        explain: r`For 5 months, $\lambda=5\times1.3=6.5$. You may also write $\lambda=1.3$ per month.`,
      },
      {
        kind: 'choose',
        title: 'Distribution',
        ask: r`If $H_0$ is true, what is the distribution of $X$, the number of accidents in 5 months?`,
        options: [
          { text: r`$X\sim\mathrm{Po}(6.5)$` },
          { text: r`$X\sim\mathrm{Po}(1.3)$`, wrong: 'That is the distribution for one month. The data cover five.' },
          { text: r`$X\sim\mathrm N(6.5,\,6.5)$`, wrong: 'The normal approximation needs λ > 15.' },
        ],
        explain: r`Match $\lambda$ to the period of the observation.`,
      },
      {
        kind: 'type',
        title: 'Tail probability',
        ask: r`Find $P(X\le2)$.`,
        field: { label: r`$P(X\le2)=$`, answer: '28.625e^(-6.5)' },
        explain: r`$e^{-6.5}\left(1+6.5+\dfrac{6.5^2}{2}\right)=0.0430$`,
      },
      {
        kind: 'choose',
        title: 'Comparison',
        ask: 'What do you compare, and what follows?',
        options: [
          { text: r`$0.0430<0.05$, so reject $H_0$` },
          { text: r`$0.0430>0.025$, so do not reject $H_0$`, wrong: 'That would be right for a two-tailed test. This one is one-tailed.' },
          { text: r`$2<6.5$, so reject $H_0$`, wrong: 'Compare probabilities, or compare 2 with a critical region.' },
        ],
        explain: r`The probability is below the significance level.`,
      },
      {
        kind: 'choose',
        title: 'Conclusion',
        ask: 'Which conclusion earns the last mark?',
        options: [
          { text: 'There is sufficient evidence, at the 5% level, that the mean number of accidents has decreased.' },
          { text: 'The new signs caused the number of accidents to fall.', wrong: 'The test says nothing about the cause, and this is too certain.' },
          { text: 'There is insufficient evidence that the mean number of accidents has decreased.', wrong: 'You rejected H₀, so there is evidence for H₁.' },
        ],
        explain: 'Say what the evidence supports, and nothing about the cause.',
      },
    ],
  },
  {
    id: 'normal',
    name: 'Batteries (mean, σ known)',
    context: r`The lifetimes of a type of battery are normally distributed with mean 42.0 hours and standard deviation 3.5 hours. After a change to the process, a random sample of 36 batteries has a mean lifetime of 43.1 hours. Assume the standard deviation is unchanged. Test, at the 5% significance level, whether the mean lifetime has changed.`,
    steps: [
      {
        kind: 'choose',
        title: 'Hypotheses',
        ask: 'Which pair is correct?',
        options: [
          { text: r`$H_0\!:\mu=42.0$, $\;H_1\!:\mu\ne42.0$` },
          { text: r`$H_0\!:\mu=42.0$, $\;H_1\!:\mu>42.0$`, wrong: 'The question says “changed”, not “increased”. Do not let the data choose the tail.' },
          { text: r`$H_0\!:\mu=43.1$, $\;H_1\!:\mu\ne43.1$`, wrong: 'H₀ uses the original population mean, not the sample mean.' },
        ],
        explain: r`“Changed” gives a two-tailed test.`,
      },
      {
        kind: 'choose',
        title: 'Distribution',
        ask: r`If $H_0$ is true, what is the distribution of the sample mean $\bar X$?`,
        options: [
          { text: r`$\bar X\sim\mathrm N\!\left(42.0,\,\tfrac{3.5^2}{36}\right)$` },
          { text: r`$\bar X\sim\mathrm N(42.0,\,3.5^2)$`, wrong: 'That is one battery. Divide the variance by n for the mean.' },
          { text: r`$\bar X\sim\mathrm N\!\left(42.0,\,\tfrac{3.5}{36}\right)$`, wrong: 'Square the standard deviation first.' },
        ],
        explain: r`The population is normal, so the Central Limit theorem is not needed.`,
      },
      {
        kind: 'type',
        title: 'Test statistic',
        ask: r`Find the value of $z$.`,
        field: { label: '$z=$', answer: '1.1/(3.5/6)' },
        explain: r`$z=\dfrac{43.1-42.0}{3.5/\sqrt{36}}=1.886$`,
      },
      {
        kind: 'choose',
        title: 'Comparison',
        ask: 'What do you compare, and what follows?',
        options: [
          { text: r`$1.886<1.96$, so do not reject $H_0$` },
          { text: r`$1.886>1.645$, so reject $H_0$`, wrong: '1.645 is for a one-tailed 5% test.' },
          { text: r`$1.886>0.05$, so reject $H_0$`, wrong: 'Do not compare a z-value with a probability.' },
        ],
        explain: r`Two tails of 2.5% give critical values $\pm1.96$.`,
      },
      {
        kind: 'choose',
        title: 'Conclusion',
        ask: 'Which conclusion earns the last mark?',
        options: [
          { text: 'There is insufficient evidence, at the 5% level, that the mean lifetime has changed.' },
          { text: 'The mean lifetime has not changed.', wrong: 'Failing to reject H₀ does not prove that it is true.' },
          { text: 'There is sufficient evidence that the mean lifetime is still 42.0 hours.', wrong: 'A test never gives evidence for H₀.' },
        ],
        explain: 'Say that there is not enough evidence for H₁.',
      },
    ],
  },
  {
    id: 'large-sample',
    name: 'Commutes (large sample)',
    context: r`The mean time taken by workers in a city to travel to work was 27.5 minutes. A random sample of 120 workers this year gave an unbiased estimate of the population mean of 29.1 minutes and of the population variance of 64.8 minutes². Test, at the 1% significance level, whether the mean time has increased.`,
    steps: [
      {
        kind: 'choose',
        title: 'Hypotheses',
        ask: 'Which pair is correct?',
        options: [
          { text: r`$H_0\!:\mu=27.5$, $\;H_1\!:\mu>27.5$` },
          { text: r`$H_0\!:\bar x=27.5$, $\;H_1\!:\bar x>27.5$`, wrong: 'Use the population mean μ. The sample mean is known, so there is nothing to test.' },
          { text: r`$H_0\!:\mu=27.5$, $\;H_1\!:\mu\ne27.5$`, wrong: '“Increased” gives a one-tailed test.' },
        ],
        explain: r`Define $\mu$ as the population mean time this year.`,
      },
      {
        kind: 'choose',
        title: 'Distribution',
        ask: 'Why can you use a normal distribution for the sample mean?',
        options: [
          { text: 'The sample is large, so the Central Limit theorem applies.' },
          { text: 'The times are normally distributed.', wrong: 'The question does not say so.' },
          { text: 'The large sample makes the population normal.', wrong: 'The theorem is about the sample mean. The population does not change.' },
        ],
        explain: r`$\bar X$ is approximately $\mathrm N\!\left(27.5,\,\dfrac{64.8}{120}\right)$, using the estimate of the variance.`,
      },
      {
        kind: 'type',
        title: 'Test statistic',
        ask: r`Find the value of $z$.`,
        field: { label: '$z=$', answer: '1.6/sqrt(0.54)' },
        explain: r`$z=\dfrac{29.1-27.5}{\sqrt{64.8/120}}=2.177$. 64.8 is already a variance, so do not square it.`,
      },
      {
        kind: 'choose',
        title: 'Comparison',
        ask: 'What do you compare, and what follows?',
        options: [
          { text: r`$2.177<2.326$, so do not reject $H_0$` },
          { text: r`$2.177<2.576$, so do not reject $H_0$`, wrong: '2.576 is for a two-tailed 1% test.' },
          { text: r`$2.177>1.645$, so reject $H_0$`, wrong: '1.645 is for a 5% test.' },
        ],
        explain: r`One tail of 1% gives the critical value 2.326.`,
      },
      {
        kind: 'choose',
        title: 'Conclusion',
        ask: 'Which conclusion earns the last mark?',
        options: [
          { text: 'There is insufficient evidence, at the 1% level, that the mean travel time has increased.' },
          { text: 'There is insufficient evidence that the sample mean has increased.', wrong: 'The conclusion is about the population mean.' },
          { text: 'The mean travel time is the same as before.', wrong: 'This is too certain. The test only fails to find evidence.' },
        ],
        explain: 'Population mean, in context, not definite.',
      },
    ],
  },
];
