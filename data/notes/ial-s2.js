const html = String.raw;

module.exports = {
  slug: "statistics-2",
  number: "09",
  code: "S2",
  title: "Statistics 2",
  tone: "ember",
  status: "ready",
  summary:
    "Edexcel IAL WST02: binomial and Poisson distributions, continuous random variables with PDF and CDF, the normal distribution, and hypothesis testing.",
  topics: [
    {
      slug: "binomial-distribution",
      code: "9.1",
      title: "Binomial distribution",
      summary: html`Modelling a fixed number of independent trials with constant success probability, using \(X\sim B(n,p)\), tables and the mean and variance formulae.`,
      points: [
        html`\(X\sim B(n,p)\): \(P(X=r)=\binom nr p^r(1-p)^{n-r}\)`,
        html`\(E(X)=np\), \(\mathrm{Var}(X)=np(1-p)\)`,
        html`Cumulative tables: \(P(X\ge r)=1-P(X\le r-1)\)`,
        html`Conditions: fixed \(n\), two outcomes, independent trials, constant \(p\)`,
      ],
      blocks: [
        {
          heading: "When is it binomial?",
          body: html`<p>Check the four conditions: <strong>fixed number</strong> of trials, each trial <strong>success or failure</strong>, trials <strong>independent</strong>, and <strong>constant</strong> probability. In questions, say these in context, e.g. "each seed germinates independently with probability \(0.8\)".</p>`,
        },
        {
          heading: "Calculating probabilities",
          body: html`<p>Use the formula for single values and cumulative tables or a calculator for ranges. Convert carefully: \(P(X&lt;5)=P(X\le4)\), \(P(X&gt;5)=1-P(X\le5)\), \(P(3\le X\le6)=P(X\le6)-P(X\le2)\).</p>`,
        },
        {
          heading: "Mean and variance",
          body: html`<p>\(E(X)=np\) and \(\mathrm{Var}(X)=npq\) where \(q=1-p\). The variance is always less than the mean for a binomial; use this as a quick check on whether data might be binomial.</p>`,
        },
        {
          heading: "Shape and use",
          body: html`<p>\(p&lt;0.5\) gives positive skew, \(p=0.5\) symmetry, \(p&gt;0.5\) negative skew. Binomial results feed straight into hypothesis tests later in this unit.</p>`,
        },
      ],
      example: {
        prompt: html`\(X\sim B(10,0.3)\). Find \(P(X=3)\), \(E(X)\) and \(\mathrm{Var}(X)\).`,
        steps: [
          html`\(P(X=3)=\binom{10}{3}(0.3)^3(0.7)^7=120\times0.027\times0.0823543\).`,
          html`\(=0.2668\) (4 d.p.).`,
          html`\(E(X)=10\times0.3=3\), \(\mathrm{Var}(X)=10\times0.3\times0.7=2.1\).`,
        ],
        answer: html`\(P(X=3)\approx0.2668\), \(E(X)=3\), \(\mathrm{Var}(X)=2.1\).`,
      },
      mistakes: [
        "Using P(X > r) = 1 - P(X <= r - 1) (off-by-one)",
        "Forgetting the binomial coefficient",
        "Calling a situation binomial without checking independence and constant p",
      ],
      practice: [
        html`\(X\sim B(12,0.25)\). Find \(P(X\le3)\) and \(P(X\ge5)\).`,
        html`Find \(n\) and \(p\) if \(E(X)=6\) and \(\mathrm{Var}(X)=4.2\).`,
        html`Give two reasons why the number of red cars in a car park might not be binomial.`,
      ],
    },
    {
      slug: "poisson-distribution",
      code: "9.2",
      title: "Poisson distribution",
      summary: html`Events occurring randomly in time or space at a constant average rate: \(X\sim\mathrm{Po}(\lambda)\), rate scaling, sums, and approximation to the binomial.`,
      points: [
        html`\(X\sim\mathrm{Po}(\lambda)\): \(P(X=r)=\dfrac{e^{-\lambda}\lambda^r}{r!}\)`,
        html`\(E(X)=\mathrm{Var}(X)=\lambda\)`,
        html`If \(X\sim\mathrm{Po}(\lambda)\), \(Y\sim\mathrm{Po}(\mu)\) independent, then \(X+Y\sim\mathrm{Po}(\lambda+\mu)\)`,
        html`\(B(n,p)\approx\mathrm{Po}(np)\) for large \(n\), small \(p\)`,
      ],
      blocks: [
        {
          heading: "Conditions",
          body: html`<p>Events occur <strong>singly</strong>, <strong>independently</strong>, at a <strong>constant average rate</strong> in the interval. Say "randomly" and "at a constant rate" in context. Typical: calls per minute, flaws per metre.</p>`,
        },
        {
          heading: "Scaling the rate",
          body: html`<p>Always match \(\lambda\) to the interval asked. If the rate is \(3\) per hour, then in \(20\) minutes \(\lambda=1\); in \(2\) hours \(\lambda=6\). Write the new distribution before calculating.</p>`,
        },
        {
          heading: "Using tables and the formula",
          body: html`<p>Single values: use the formula. Ranges: cumulative table or calculator. \(P(X\ge r)=1-P(X\le r-1)\). Mean equal to variance is the classic sign data may be Poisson.</p>`,
        },
        {
          heading: "Approximating the binomial",
          body: html`<p>For \(X\sim B(n,p)\) with \(n\) large (about \(n&gt;50\)) and \(p\) small (about \(p&lt;0.1\)), use \(X\approx\mathrm{Po}(np)\). The approximation worsens as \(p\) grows. Say clearly why it is allowed.</p>`,
        },
      ],
      example: {
        prompt: html`Calls arrive at a switchboard at an average of \(2.5\) per minute, modelled as Poisson. Find the probability of (a) no calls in a minute, (b) at least two calls in a minute.`,
        steps: [
          html`\(X\sim\mathrm{Po}(2.5)\).`,
          html`(a) \(P(X=0)=e^{-2.5}\approx0.0821\).`,
          html`(b) \(P(X\ge2)=1-P(0)-P(1)=1-e^{-2.5}(1+2.5)=1-3.5\times0.082085\approx0.7127\).`,
        ],
        answer: html`(a) \(\approx0.0821\); (b) \(\approx0.7127\).`,
      },
      mistakes: [
        "Using the given rate without rescaling to the new time interval",
        "Writing P(X >= r) = 1 - P(X <= r) instead of 1 - P(X <= r - 1)",
        "Applying the Poisson approximation when p is not small",
      ],
      practice: [
        html`\(X\sim\mathrm{Po}(4)\). Find \(P(X=2)\) and \(P(X&gt;6)\).`,
        html`Flaws occur at \(0.2\) per metre. Find the probability of exactly one flaw in \(5\) m.`,
        html`\(X\sim B(200,0.02)\). Use a Poisson approximation to find \(P(X\le2)\).`,
      ],
    },
    {
      slug: "continuous-random-variables",
      code: "9.3",
      title: "Continuous random variables",
      summary: html`Probability density functions, cumulative distribution functions, mean, variance, median and quartiles, and the continuous uniform distribution.`,
      points: [
        html`PDF \(f(x)\ge0\) and \(\int_{-\infty}^{\infty}f(x)\,dx=1\)`,
        html`CDF \(F(x)=\int_{-\infty}^{x}f(t)\,dt\); \(f(x)=F'(x)\)`,
        html`\(E(X)=\int xf(x)\,dx\), \(\mathrm{Var}(X)=\int x^2f(x)\,dx-[E(X)]^2\)`,
        html`Median \(m\): \(F(m)=\tfrac12\); uniform on \([a,b]\): \(f=\tfrac1{b-a}\)`,
      ],
      blocks: [
        {
          heading: "PDF properties",
          body: html`<p>\(P(a&lt;X&lt;b)=\int_a^bf(x)\,dx\) = area under the curve. For a continuous variable \(P(X=a)=0\) so \(&lt;\) and \(\le\) are interchangeable. Use total area \(=1\) to find unknown constants.</p>`,
        },
        {
          heading: "From PDF to CDF",
          body: html`<p>Integrate piece by piece, adding the accumulated area from earlier pieces. State \(F(x)=0\) below the range and \(F(x)=1\) above it. Check continuity at the boundaries. Going back, differentiate: \(f(x)=F'(x)\).</p>`,
        },
        {
          heading: "Mean, variance and measures of location",
          body: html`<p>Mean from \(\int xf\,dx\) over the range where \(f\ne0\). Mode: maximum of \(f\) (differentiate, or inspect). Median: solve \(F(m)=0.5\). Quartiles: \(F(Q_1)=0.25\), \(F(Q_3)=0.75\). Skewness: compare mean, median, mode.</p>`,
        },
        {
          heading: "Continuous uniform distribution",
          body: html`<p>For \(X\sim U[a,b]\): \(f(x)=\dfrac1{b-a}\), \(E(X)=\dfrac{a+b}2\), \(\mathrm{Var}(X)=\dfrac{(b-a)^2}{12}\), \(F(x)=\dfrac{x-a}{b-a}\).</p>`,
        },
      ],
      example: {
        prompt: html`\(f(x)=kx(4-x)\) for \(0\le x\le4\), otherwise \(0\). Find \(k\), \(F(x)\), \(P(X&lt;1)\) and the median.`,
        steps: [
          html`\(\int_0^4(4x-x^2)\,dx=32-\dfrac{64}{3}=\dfrac{32}{3}\), so \(k=\dfrac3{32}\).`,
          html`\(F(x)=\dfrac3{32}\left(2x^2-\dfrac{x^3}{3}\right)=\dfrac{6x^2-x^3}{32}\) for \(0\le x\le4\).`,
          html`\(P(X&lt;1)=F(1)=\dfrac5{32}\).`,
          html`The pdf is symmetric about \(x=2\), and \(F(2)=\dfrac{24-8}{32}=\dfrac12\), so the median is \(2\).`,
        ],
        answer: html`\(k=\dfrac3{32}\); \(F(x)=\dfrac{6x^2-x^3}{32}\); \(P(X&lt;1)=\dfrac5{32}\); median \(=2\).`,
      },
      mistakes: [
        "Not defining F(x) = 0 and F(x) = 1 outside the range",
        "Forgetting to subtract E(X) squared when finding variance",
        "Integrating the pdf with wrong limits for a piecewise function",
      ],
      practice: [
        html`\(f(x)=\dfrac{x}{8}\) for \(0\le x\le4\). Verify it is a pdf and find \(E(X)\).`,
        html`\(X\sim U[2,10]\). Find \(P(X&gt;7)\), \(E(X)\), \(\mathrm{Var}(X)\).`,
        html`Given \(F(x)=\dfrac{x^2}{9}\) for \(0\le x\le3\), find the pdf, median and \(P(1&lt;X&lt;2)\).`,
      ],
    },
    {
      slug: "normal-distribution",
      code: "9.4",
      title: "Normal distribution",
      summary: html`Standardising \(X\sim N(\mu,\sigma^2)\), using tables and inverse tables, solving for unknown \(\mu\) or \(\sigma\), and normal approximations to the binomial and Poisson.`,
      points: [
        html`\(Z=\dfrac{X-\mu}{\sigma}\sim N(0,1)\)`,
        html`Symmetry: \(P(Z<-z)=1-P(Z<z)\)`,
        html`Inverse tables: find \(z\) from \(P(Z<z)\); common values \(1.2816\), \(1.6449\), \(1.96\), \(2.5758\)`,
        html`Approximation: \(B(n,p)\approx N(np,npq)\), \(\mathrm{Po}(\lambda)\approx N(\lambda,\lambda)\) with continuity correction`,
      ],
      blocks: [
        {
          heading: "Standardising",
          body: html`<p>Convert to \(Z\), look up \(\Phi(z)\), and use symmetry for negative \(z\). A quick sketch of the bell curve with the shaded region avoids many errors. Remember the second parameter is the <strong>variance</strong>, so \(N(50,16)\) has \(\sigma=4\).</p>`,
        },
        {
          heading: "Inverse problems",
          body: html`<p>Given a probability, find \(z\) first, then rearrange \(x=\mu+z\sigma\). With two conditions, form two equations \(\dfrac{a-\mu}{\sigma}=z_1\) and \(\dfrac{b-\mu}{\sigma}=z_2\) and solve simultaneously.</p>`,
        },
        {
          heading: "Normal approximation to the binomial",
          body: html`<p>Use when \(n\) is large and \(p\) is close to \(0.5\) (conditions \(np&gt;5\) and \(nq&gt;5\) are typical). Use \(N(np,npq)\) and apply a <strong>continuity correction</strong>: \(P(X\le r)\to P(Y&lt;r+0.5)\), \(P(X\ge r)\to P(Y&gt;r-0.5)\), \(P(X=r)\to P(r-0.5&lt;Y&lt;r+0.5)\).</p>`,
        },
        {
          heading: "Normal approximation to the Poisson",
          body: html`<p>For \(\lambda\) large (about \(\lambda&gt;10\)), use \(N(\lambda,\lambda)\) with continuity correction. State the approximation and its parameters before calculating.</p>`,
        },
      ],
      example: {
        prompt: html`\(X\sim N(50,16)\). Find (a) \(P(X&gt;56)\), (b) the value \(a\) with \(P(X&lt;a)=0.9\).`,
        steps: [
          html`\(\sigma=4\). (a) \(z=\dfrac{56-50}{4}=1.5\), so \(P(X&gt;56)=1-\Phi(1.5)=1-0.9332=0.0668\).`,
          html`(b) \(\Phi(z)=0.9\Rightarrow z=1.2816\).`,
          html`\(a=50+1.2816\times4=55.13\).`,
        ],
        answer: html`(a) \(0.0668\); (b) \(a\approx55.1\).`,
      },
      mistakes: [
        "Using the variance as if it were the standard deviation",
        "Omitting the continuity correction or applying it in the wrong direction",
        "Reading a table value for a negative z without using symmetry",
      ],
      practice: [
        html`\(X\sim N(120,25)\). Find \(P(112&lt;X&lt;128)\).`,
        html`\(P(X&lt;20)=0.1\) and \(P(X&gt;32)=0.05\). Find \(\mu\) and \(\sigma\) for a normal variable.`,
        html`\(X\sim B(80,0.5)\). Use a normal approximation to estimate \(P(X\ge45)\).`,
      ],
    },
    {
      slug: "hypothesis-testing",
      code: "9.5",
      title: "Hypothesis testing",
      summary: html`Null and alternative hypotheses, significance levels, critical regions and one- and two-tailed tests for a binomial proportion and a Poisson mean (with normal approximation where allowed).`,
      points: [
        html`State \(H_0\) and \(H_1\) in terms of the parameter (\(p\) or \(\lambda\))`,
        html`Significance level \(\alpha\): probability of rejecting \(H_0\) when it is true`,
        html`Critical region: set of values leading to rejection; actual significance level is its probability under \(H_0\)`,
        html`Two-tailed test: split \(\alpha\) between the two tails (\(\tfrac\alpha2\) each)`,
      ],
      blocks: [
        {
          heading: "Setting up",
          body: html`<p>\(H_0\): parameter equals the claimed value (e.g. \(p=0.3\)); \(H_1\): one-tailed (\(p&gt;0.3\) or \(p&lt;0.3\)) or two-tailed (\(p\ne0.3\)). The direction is decided by the <em>question</em> before looking at the data, and use the parameter symbol, not words.</p>`,
        },
        {
          heading: "Method: p-value approach",
          body: html`<p>Assume \(H_0\) true and define the distribution (e.g. \(X\sim B(20,0.3)\)). Find the probability of a result at least as extreme as observed. Compare with \(\alpha\) (halve \(\alpha\) for two tails). Write the conclusion in context: "there is sufficient/insufficient evidence at the 5% level to ...".</p>`,
        },
        {
          heading: "Critical regions",
          body: html`<p>Find the largest region whose probability is \(\le\alpha\) under \(H_0\). Upper tail: \(X\ge c\) where \(P(X\ge c)\le\alpha\) as large as possible region. Report the actual significance level (the probability of the region), which is generally below \(\alpha\) for discrete distributions.</p>`,
        },
        {
          heading: "Poisson and normal approximation",
          body: html`<p>Tests for a Poisson mean use \(X\sim\mathrm{Po}(\lambda_0)\), scaled to the sample interval. For large \(n\) binomial or large \(\lambda\) Poisson, a normal approximation with continuity correction may be used when the question permits.</p>`,
        },
      ],
      example: {
        prompt: html`A manufacturer claims \(30\%\) of items are faulty. A sample of \(20\) contains \(10\) faulty items. Test at the \(5\%\) level whether the proportion is higher than claimed.`,
        steps: [
          html`\(H_0:p=0.3\), \(H_1:p&gt;0.3\). Under \(H_0\), \(X\sim B(20,0.3)\).`,
          html`\(P(X\ge10)=1-P(X\le9)=1-0.9520=0.0480\).`,
          html`\(0.0480&lt;0.05\), so reject \(H_0\).`,
          html`There is sufficient evidence at the 5% level that the proportion of faulty items exceeds \(30\%\).`,
        ],
        answer: html`Reject \(H_0\): evidence the proportion faulty is greater than \(0.3\).`,
      },
      mistakes: [
        "Writing hypotheses in words or using the sample statistic instead of the parameter",
        "Comparing P(X <= x) with alpha for an upper-tail test",
        "Stating 'accept H0' or a conclusion without reference to context",
      ],
      practice: [
        html`\(X\sim B(25,p)\), \(H_0:p=0.4\), \(H_1:p\ne0.4\). Find the critical region at the \(10\%\) level.`,
        html`A Poisson rate of \(3\) calls per hour is claimed; \(1\) call is received in an hour. Test whether the rate has decreased (\(5\%\)).`,
        html`Explain the difference between significance level and actual significance level.`,
      ],
    },
  ],
};
