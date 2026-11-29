const html = String.raw;

module.exports = {
  slug: "probability-and-statistics-1",
  number: "05",
  code: "S1",
  title: "Probability & Statistics 1",
  tone: "moss",
  status: "ready",
  summary:
    "Data representation, counting, probability rules, discrete distributions, and the normal distribution with standardisation.",
  topics: [
    {
      slug: "representation-of-data",
      code: "5.1",
      title: "Representation of data",
      summary: html`Stem-and-leaf, boxplots, histograms, cumulative frequency, and measures of location and spread from raw or grouped data.`,
      points: [
        "Stem-and-leaf and back-to-back comparisons",
        "Histograms: area \(\propto\) frequency (frequency density)",
        "Boxplot: quartiles, median, outliers",
        "Mean, median, mode, range, IQR, variance, standard deviation",
      ],
      blocks: [
        {
          heading: "Histograms",
          body: html`<p>Class width matters: frequency density \(=\dfrac{\text{frequency}}{\text{class width}}\). Area of bar = frequency. Unequal widths need density, not height = frequency.</p>`,
        },
        {
          heading: "Cumulative frequency",
          body: html`<p>Plot upper class boundaries vs cumulative frequency. Read median as \(n/2\); quartiles at \(n/4\) and \(3n/4\) from graph or data.</p>`,
        },
        {
          heading: "Mean and variance from frequency",
          body: html`<p>\(\bar x=\dfrac{\sum fx}{\sum f}\). Variance \(\sigma^2=\dfrac{\sum fx^2}{\sum f}-\bar x^2\) (or frequency variant). SD is \(\sqrt{\text{variance}}\).</p>`,
        },
        {
          heading: "Interpretation",
          body: html`<p>Compare distributions using median/IQR (robust) or mean/SD (symmetric). Comment on skew from boxplot shape.</p>`,
        },
      ],
      example: {
        prompt: html`Find mean and variance of data: \(x=2,3,5\) with frequencies \(4,1,2\).`,
        steps: [
          html`\(\sum f=7\), \(\sum fx=8+3+10=21\Rightarrow \bar x=3\).`,
          html`\(\sum fx^2=16+3+50=69\Rightarrow \sigma^2=\dfrac{69}{7}-9=\dfrac{12}{7}\).`,
        ],
        answer: html`Mean \(3\); variance \(\dfrac{12}{7}\approx1.71\).`,
      },
      mistakes: [
        html`Histogram heights equal to frequency with unequal class widths.`,
        html`Using \(\dfrac{\sum f^2x}{\sum f}-\bar x^2\) instead of \(\sum fx^2\).`,
        html`Range as a spread measure when outliers exist — prefer IQR.`,
      ],
      practice: [
        html`Draw boxplot from min, Q1, median, Q3, max given.`,
        html`Estimate median from cumulative frequency curve, \(n=50\).`,
        html`Calculate SD of five raw values with calculator formula.`,
      ],
    },
    {
      slug: "permutations-and-combinations",
      code: "5.2",
      title: "Permutations and combinations",
      summary: html`Factorial notation, \({}^nP_r\), \({}^nC_r\), and arrangements with restrictions (together/apart, ends, repetition limits).`,
      points: [
        "\(n!=n\times(n-1)\times\cdots\times1\); \(0!=1\)",
        "Permutations \({}^nP_r=\dfrac{n!}{(n-r)!}\) when order matters",
        "Combinations \({}^nC_r=\binom nr=\dfrac{n!}{r!(n-r)!}\) when order does not",
        "Multiplication principle and handling restrictions",
      ],
      blocks: [
        {
          heading: "When to use which",
          body: html`<p>Order matters → permutations (races, codes with distinct positions). Order irrelevant → combinations (teams, subsets).</p>`,
        },
        {
          heading: "Restriction strategies",
          body: html`<p>“Together”: treat block as one item. “Apart”: total − together. Fixed positions: fill those first, permute remainder.</p>`,
        },
        {
          heading: "Identical objects",
          body: html`<p>Arrangements with repeats: \(\dfrac{n!}{n_1!n_2!\cdots}\). Cambridge S1 often uses distinct objects; watch wording.</p>`,
        },
        {
          heading: "Calculator vs formula",
          body: html`<p>Show logical structure for method marks; \(\binom nr\) button acceptable but justify choice of \(r\).</p>`,
        },
      ],
      example: {
        prompt: html`How many ways can 5 people line up if two specific people must not stand next to each other?`,
        steps: [
          html`Total \(5!=120\).`,
          html`Together: treat pair as one → \(4!\times2!=48\).`,
          html`Not together: \(120-48=72\).`,
        ],
        answer: html`\(72\) arrangements.`,
      },
      mistakes: [
        html`Using combination when order in line matters.`,
        html`Forgetting internal order of “block” (\(\times2!\) for pair).`,
        html`Double-counting symmetric cases.`,
      ],
      practice: [
        html`Evaluate \(\binom{8}{3}\) and \({}^8P_3\).`,
        html`Committee of 4 from 7 men and 5 women with at least 2 women.`,
        html`4-digit codes from 0–9, no repeat, even last digit.`,
      ],
    },
    {
      slug: "probability",
      code: "5.3",
      title: "Probability",
      summary: html`Equally likely outcomes, addition for mutually exclusive events, multiplication for independent, trees, conditional probability, Venn diagrams.`,
      points: [
        "\(P(A)=\dfrac{\text{favourable}}{\text{equally likely outcomes}}\)",
        "\(P(A\cup B)=P(A)+P(B)\) if exclusive; general: subtract intersection",
        "Independent: \(P(A\cap B)=P(A)P(B)\)",
        "Conditional: \(P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}\)",
      ],
      blocks: [
        {
          heading: "Exclusive and independent",
          body: html`<p>Mutually exclusive \(\Rightarrow P(A\cap B)=0\). Independent \(\Rightarrow\) joint is product — different ideas.</p>`,
        },
        {
          heading: "Tree diagrams",
          body: html`<p>Multiply along branches; add disjoint paths. Label first/second stage clearly for without-replacement problems.</p>`,
        },
        {
          heading: "Venn and two-set formula",
          body: html`<p>\(P(A\cup B)=P(A)+P(B)-P(A\cap B)\). Three-set inclusion–exclusion appears less often but structure is similar.</p>`,
        },
        {
          heading: "Conditional reasoning",
          body: html`<p>Restrict sample space to \(B\) or use formula. Check \(P(B)&gt;0\). Bayes-style reversal uses same ingredients.</p>`,
        },
      ],
      example: {
        prompt: html`Box: 3 red, 2 blue. Two draws without replacement. Find P(both red).`,
        steps: [
          html`\(P(R_1)=\dfrac35\).`,
          html`Given first red: \(P(R_2\mid R_1)=\dfrac24=\dfrac12\).`,
          html`\(P=\dfrac35\cdot\dfrac12=\dfrac{3}{10}\).`,
        ],
        answer: html`\(\dfrac{3}{10}\).`,
      },
      mistakes: [
        html`Treating without-replacement draws as independent.`,
        html`Adding probabilities on tree when stages multiply.`,
        html`Conditional probability inverted without Bayes structure.`,
      ],
      practice: [
        html`Fair die: P(at least one six in two throws) using complement.`,
        html`Venn: given \(P(A)\), \(P(B)\), \(P(A\cap B)\), find \(P(A\mid B)\).`,
        html`Card drawn from pack: P(heart given face card).`,
      ],
    },
    {
      slug: "discrete-random-variables",
      code: "5.4",
      title: "Discrete random variables",
      summary: html`Probability distribution table, \(E(X)=\sum xp(x)\), \(\mathrm{Var}(X)=E(X^2)-[E(X)]^2\), and linear \(E(aX+b)\).`,
      points: [
        "Valid distribution: all \(p(x)\ge0\), \(\sum p(x)=1\)",
        "Expectation and variance formulas",
        "\(E(aX+b)=aE(X)+b\); \(\mathrm{Var}(aX+b)=a^2\mathrm{Var}(X)\)",
        "Function of X: build distribution of \(Y=g(X)\) by listing values",
      ],
      blocks: [
        {
          heading: "Expectation",
          body: html`<p>\[E(X)=\sum x\,p(x).\]</p>
          <p>Interpret as long-run mean for repeated trials.</p>`,
        },
        {
          heading: "Variance",
          body: html`<p>Compute \(E(X^2)=\sum x^2 p(x)\), then \(\mathrm{Var}(X)=E(X^2)-\mu^2\). SD \(=\sqrt{\mathrm{Var}(X)}\).</p>`,
        },
        {
          heading: "Linear transform",
          body: html`<p>Shifts add to expectation only; scaling affects both mean and spread (\(a^2\) on variance).</p>`,
        },
        {
          heading: "Finding missing probability",
          body: html`<p>Use \(\sum p=1\) and given \(E(X)\) to form simultaneous equations for unknown \(p_i\).</p>`,
        },
      ],
      example: {
        prompt: html`\(X\) takes values 0, 1, 2 with probabilities \(0.2\), \(0.5\), \(0.3\). Find \(E(X)\) and \(\mathrm{Var}(X)\).`,
        steps: [
          html`\(E(X)=0(0.2)+1(0.5)+2(0.3)=1.1\).`,
          html`\(E(X^2)=0+0.5+1.2=1.7\).`,
          html`\(\mathrm{Var}(X)=1.7-1.1^2=0.49\).`,
        ],
        answer: html`\(E(X)=1.1\), \(\mathrm{Var}(X)=0.49\).`,
      },
      mistakes: [
        html`\(\mathrm{Var}(aX+b)=a\mathrm{Var}(X)+b^2\) — wrong; \(b\) does not affect variance.`,
        html`Forgetting to square deviations when using definition \(\sum(x-\mu)^2p(x)\) arithmetically.`,
        html`Distribution not summing to 1 after finding unknown \(p\).`,
      ],
      practice: [
        html`Given \(E(X)=2.4\), find \(E(5X-3)\).`,
        html`Two-dice sum distribution: find \(P(X\ge10)\).`,
        html`Fair coin thrice, \(X\)=number of heads — variance.`,
      ],
    },
    {
      slug: "normal-distribution",
      code: "5.5",
      title: "Normal distribution",
      summary: html`\(X\sim N(\mu,\sigma^2)\); standardise \(Z=\dfrac{X-\mu}{\sigma}\); use tables; inverse problems for \(x\) from given probability.`,
      points: [
        "Bell curve, symmetry about mean",
        "Standard normal \(Z\sim N(0,1)\) and table of \(\Phi(z)=P(Z\le z)\)",
        "Standardisation for any normal",
        "Single normal contexts; continuity correction not used in S1",
      ],
      blocks: [
        {
          heading: "Standardisation",
          body: html`<p>\[Z=\frac{X-\mu}{\sigma}\quad\Rightarrow\quad P(X\le a)=P\left(Z\le\frac{a-\mu}{\sigma}\right).\]</p>
          <p>Reverse: \(x=\mu+\sigma z\) from table \(z\).</p>`,
        },
        {
          heading: "Symmetry tricks",
          body: html`<p>\(P(Z\le -a)=1-P(Z\le a)\). \(P(\mu-a&lt;X&lt;\mu+a)=2P(Z\le a)\) for symmetric interval about mean.</p>`,
        },
        {
          heading: "Inverse problems",
          body: html`<p>Given \(P(X&gt;k)=0.05\), find \(k\) via \(z\) with tail area 0.05. Watch \(P(X&lt;a)\) vs \(P(X&gt;a)\).</p>`,
        },
        {
          heading: "Modelling assumptions",
          body: html`<p>Data approximately normal if histogram/boxplot symmetric. S1 typically uses given \(\mu,\sigma\) without fitting.</p>`,
        },
      ],
      example: {
        prompt: html`\(X\sim N(80,16)\). Find \(P(X&gt;85)\).`,
        steps: [
          html`\(\sigma=4\). \(Z=\dfrac{85-80}{4}=1.25\).`,
          html`\(P(X&gt;85)=P(Z&gt;1.25)=1-\Phi(1.25)\approx1-0.8944=0.1056\).`,
        ],
        answer: html`Approximately \(0.106\) (use table in paper).`,
      },
      mistakes: [
        html`Using \(\sigma^2\) instead of \(\sigma\) in standardisation.`,
        html`Reading table for wrong tail (greater vs less).`,
        html`Assuming normality for heavily skewed data without justification.`,
      ],
      practice: [
        html`\(N(50,25)\): \(P(45&lt;X&lt;55)\).`,
        html`Find \(c\) such that \(P(X\le c)=0.9\) for \(N(12,4)\).`,
        html`Compare two candidates’ scores using \(z\)-scores.`,
      ],
    },
  ],
};