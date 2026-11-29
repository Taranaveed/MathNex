const html = String.raw;

module.exports = {
  slug: "probability-and-statistics-2",
  number: "06",
  code: "S2",
  title: "Probability & Statistics 2",
  tone: "ember",
  status: "ready",
  summary:
    "Poisson distribution, linear combinations of variables, continuous PDFs, sampling and confidence intervals, and hypothesis testing.",
  topics: [
    {
      slug: "poisson-distribution",
      code: "6.1",
      title: "Poisson distribution",
      summary: html`Events at constant average rate: \(X\sim\mathrm{Po}(\lambda)\) with mean = variance = \(\lambda\); Poisson probabilities and normal approximation when appropriate.`,
      points: [
        "Conditions: events rare, independent, constant average rate in time/space",
        "\(P(X=k)=e^{-\lambda}\dfrac{\lambda^k}{k!}\)",
        "Mean \(E(X)=\lambda\), \(\mathrm{Var}(X)=\lambda\)",
        "Add independent Poissons: sums are Poisson with rate sum",
      ],
      blocks: [
        {
          heading: "Modelling",
          body: html`<p>Use for counts per fixed interval (calls per hour, flaws per metre) when rate is stable and events do not cluster artificially.</p>`,
        },
        {
          heading: "Calculations",
          body: html`<p>\(P(X\ge1)=1-e^{-\lambda}\). \(P(X\le k)\) sum terms or complement. Calculator may help but show \(\lambda\) and structure.</p>`,
        },
        {
          heading: "Poisson as binomial limit",
          body: html`<p>\(B(n,p)\approx\mathrm{Po}(np)\) when \(n\) large, \(p\) small, \(np\) moderate — exam states when approximation allowed.</p>`,
        },
        {
          heading: "Normal approximation",
          body: html`<p>For large \(\lambda\), \(\mathrm{Po}(\lambda)\approx N(\lambda,\lambda)\) with continuity correction \(P(X\le k)\approx P(Y\le k+0.5)\) if requested (check paper rules).</p>`,
        },
      ],
      example: {
        prompt: html`Calls arrive at mean rate 4 per hour. Find P(no calls in 30 minutes).`,
        steps: [
          html`Half hour: \(\lambda=2\) for \(X\sim\mathrm{Po}(2)\).`,
          html`\(P(X=0)=e^{-2}\approx0.135\).`,
        ],
        answer: html`\(e^{-2}\approx0.135\).`,
      },
      mistakes: [
        html`Scaling \(\lambda\) incorrectly when time interval changes.`,
        html`Using mean \(\ne\) variance check on wrong distribution.`,
        html`Binomial approximation without checking \(np\) suitability.`,
      ],
      practice: [
        html`Flaws: \(\lambda=1.5\) per sheet, P(at most 2 flaws).`,
        html`Compare exact Poisson and \(B(100,0.02)\) for \(P(X=0)\).`,
        html`Two independent Poissons rates 3 and 5 — distribution of total count.`,
      ],
    },
    {
      slug: "linear-combinations",
      code: "6.2",
      title: "Linear combinations of random variables",
      summary: html`For independent \(X,Y\): \(E(aX+bY)=aE(X)+bE(Y)\), \(\mathrm{Var}(aX+bY)=a^2\mathrm{Var}(X)+b^2\mathrm{Var}(Y)\); normal closure.`,
      points: [
        "Expectation linear even without independence",
        "Variance of sum/difference needs independence (no covariance term)",
        "Independent normals: \(aX+bY\) normal",
        "Apply to totals and differences in exam contexts",
      ],
      blocks: [
        {
          heading: "Expectation",
          body: html`<p>\(E(aX+b)=aE(X)+b\) always. \(E(X\pm Y)=E(X)\pm E(Y)\) without independence.</p>`,
        },
        {
          heading: "Variance",
          body: html`<p>If independent: \(\mathrm{Var}(X\pm Y)=\mathrm{Var}(X)+\mathrm{Var}(Y)\). For \(aX+bY\): \(a^2\mathrm{Var}(X)+b^2\mathrm{Var}(Y)\).</p>
          <p>Dependent case not in standard S2 unless correlation given (usually not).</p>`,
        },
        {
          heading: "Normal distribution",
          body: html`<p>If \(X\sim N(\mu_X,\sigma_X^2)\), \(Y\sim N(\mu_Y,\sigma_Y^2)\) independent, then \(aX+bY\sim N(a\mu_X+b\mu_Y,\,a^2\sigma_X^2+b^2\sigma_Y^2)\).</p>`,
        },
        {
          heading: "Exam contexts",
          body: html`<p>Total cost, difference in measurements, sample mean building blocks — state independence explicitly.</p>`,
        },
      ],
      example: {
        prompt: html`Independent \(X\sim N(30,9)\), \(Y\sim N(20,16)\). Find distribution of \(T=X-2Y\).`,
        steps: [
          html`\(E(T)=30-40=-10\).`,
          html`\(\mathrm{Var}(T)=9+4\cdot16=9+64=73\).`,
          html`\(T\sim N(-10,73)\).`,
        ],
        answer: html`\(T\sim N(-10,73)\), \(\sigma=\sqrt{73}\approx8.54\).`,
      },
      mistakes: [
        html`Using \(\mathrm{Var}(X-Y)=\mathrm{Var}(X)-\mathrm{Var}(Y)\).`,
        html`Forgetting to square coefficients on variances.`,
        html`Assuming normality of sum without normal inputs.`,
      ],
      practice: [
        html`Independent Poisson \(\lambda=2\) and \(\lambda=5\) — mean and var of sum.`,
        html`\(E(3X-2Y)\), \(\mathrm{Var}(3X-2Y)\) given \(\mu,\sigma^2\) independent.`,
        html`Weekly sales \(X,Y\) independent normals — P(total exceeds threshold).`,
      ],
    },
    {
      slug: "continuous-random-variables",
      code: "6.3",
      title: "Continuous random variables",
      summary: html`PDF \(f(x)\), CDF \(F(x)\), \(E(X)=\int xf(x)dx\), \(\mathrm{Var}(X)\), median and mode from density.`,
      points: [
        "\(f(x)\ge0\), \(\int_{-\infty}^{\infty}f(x)dx=1\) over stated support",
        "\(P(a\le X\le b)=\int_a^b f(x)dx\)",
        "\(F(x)=P(X\le x)=\int_{-\infty}^x f(t)dt\), \(f=F'\) where differentiable",
        "Median \(m\): \(F(m)=0.5\); mode at local max of \(f\)",
      ],
      blocks: [
        {
          heading: "PDF rules",
          body: html`<p>Probabilities are areas. Single points have probability 0; use intervals.</p>`,
        },
        {
          heading: "Expectation and variance",
          body: html`<p>\[E(X)=\int x f(x)\,dx,\quad E(X^2)=\int x^2 f(x)\,dx,\quad \mathrm{Var}(X)=E(X^2)-[E(X)]^2.\]</p>
          <p>Limits match support of \(f\).</p>`,
        },
        {
          heading: "CDF link",
          body: html`<p>Differentiate \(F\) to recover \(f\); integrate \(f\) to get \(F\) up to constant, use \(F(-\infty)=0\).</p>`,
        },
        {
          heading: "Piecewise densities",
          body: html`<p>Find constants from total area = 1 on each piece definition; split integrals at breakpoints.</p>`,
        },
      ],
      example: {
        prompt: html`\(f(x)=kx\) for \(0\le x\le2\), else 0. Find \(k\) and \(E(X)\).`,
        steps: [
          html`\(\int_0^2 kx\,dx=k\left[\dfrac{x^2}{2}\right]_0^2=2k=1\Rightarrow k=\dfrac12\).`,
          html`\(E(X)=\int_0^2 x\cdot\dfrac x2\,dx=\dfrac12\int_0^2 x^2dx=\dfrac12\cdot\dfrac83=\dfrac43\).`,
        ],
        answer: html`\(k=\dfrac12\), \(E(X)=\dfrac43\).`,
      },
      mistakes: [
        html`Probability at a point non-zero for continuous RV.`,
        html`Wrong integration limits outside support.`,
        html`Median solved with mean value by mistake.`,
      ],
      practice: [
        html`Given \(F(x)=x^2/4\) on \(0\le x\le2\), find \(f\) and \(P(1\le X\le1.5)\).`,
        html`Piecewise linear \(f\) on \([0,3]\) — find \(c\) and \(\mathrm{Var}(X)\).`,
        html`Find median of \(f(x)=\dfrac{3}{8}x^2\) on \([0,2]\).`,
      ],
    },
    {
      slug: "sampling-and-estimation",
      code: "6.4",
      title: "Sampling and estimation",
      summary: html`Distribution of \(\bar X\) for samples from normal or large \(n\); unbiased estimators; confidence intervals for mean when \(\sigma\) known or \(n\) large.`,
      points: [
        "\(\bar X\sim N(\mu,\sigma^2/n)\) if \(X_i\sim N(\mu,\sigma^2)\)",
        "Central Limit Theorem role for large samples (as stated in syllabus)",
        "Unbiased: \(E(\hat\mu)=\mu\), \(E(s^2)=\sigma^2\) with divisor \(n-1\) for sample variance",
        "CI: \(\bar x\pm z_{\alpha/2}\dfrac{\sigma}{\sqrt n}\) (known \(\sigma\) or given large-sample \(z\))",
      ],
      blocks: [
        {
          heading: "Sample mean distribution",
          body: html`<p>Variance of \(\bar X\) is \(\sigma^2/n\). Standard error \(\sigma/\sqrt n\) shrinks with larger \(n\).</p>`,
        },
        {
          heading: "Estimators",
          body: html`<p>\(\bar X\) unbiased for \(\mu\). Sample variance with \((n-1)\) divisor unbiased for \(\sigma^2\).</p>`,
        },
        {
          heading: "Confidence intervals",
          body: html`<p>95% CI often \(z=1.96\). Interpretation: method captures true \(\mu\) in 95% of repeated samples — not “95% chance \(\mu\) in this interval”.</p>`,
        },
        {
          heading: "Width and \(n\)",
          body: html`<p>Halving margin of error requires quadrupling \(n\) (fixed \(\sigma\)).</p>`,
        },
      ],
      example: {
        prompt: html`Sample \(n=36\), \(\bar x=42\), population \(\sigma=6\). 95% CI for \(\mu\).`,
        steps: [
          html`Margin \(=1.96\cdot\dfrac{6}{\sqrt{36}}=1.96=1.96\).`,
          html`CI: \(42\pm1.96\Rightarrow(40.04,\,43.96)\).`,
        ],
        answer: html`Approximately \((40.0,\,44.0)\).`,
      },
      mistakes: [
        html`Using \(\sigma^2/n\) as standard error without square root.`,
        html`Divisor \(n\) instead of \(n-1\) for unbiased variance when question expects S2 form.`,
        html`Misinterpreting confidence level as probability about one fixed interval.`,
      ],
      practice: [
        html`Find \(n\) for margin 2 when \(\sigma=10\), 95% CI.`,
        html`Show \(E(\bar X)=\mu\) for random sample.`,
        html`Given sample SD \(s\), when is \(z\) CI still valid in paper rubric?`,
      ],
    },
    {
      slug: "hypothesis-tests",
      code: "6.5",
      title: "Hypothesis tests",
      summary: html`Null and alternative hypotheses, test statistic, critical region or \(p\)-value style via tables; binomial, Poisson, and normal tests as appropriate.`,
      points: [
        "\(H_0\) and \(H_1\); one-tailed or two-tailed",
        "Significance level \(\alpha\); compare calculated probability to \(\alpha\)",
        "Types: single observation Poisson/binomial; mean with known \(\sigma\) normal test on \(\bar x\)",
        "Conclusion in context: reject or fail to reject \(H_0\) — never “accept” casually",
      ],
      blocks: [
        {
          heading: "Procedure",
          body: html`<p>State hypotheses → define test statistic → assume \(H_0\) → find \(P(\text{observed or more extreme})\) → compare with \(\alpha\) → contextual conclusion.</p>`,
        },
        {
          heading: "Binomial/Poisson exact tests",
          body: html`<p>For \(X\sim B(n,p_0)\) under \(H_0:p=p_0\), \(P(X\ge k)\) or two-tailed double tail. Poisson similarly with \(\mathrm{Po}(\lambda_0)\).</p>`,
        },
        {
          heading: "Normal test for mean",
          body: html`<p>Under \(H_0:\mu=\mu_0\) with known \(\sigma\), \(Z=\dfrac{\bar X-\mu_0}{\sigma/\sqrt n}\sim N(0,1)\). Critical values \(\pm1.96\) at 5% two-tailed.</p>`,
        },
        {
          heading: "Language",
          body: html`<p>“Insufficient evidence to reject \(H_0\)” vs “evidence to reject”. Link to context (defect rate, mean weight, etc.).</p>`,
        },
      ],
      example: {
        prompt: html`Historically \(p=0.05\) defect rate. In 200 items, 14 defective. Test at 5% whether rate has increased (one-tailed).`,
        steps: [
          html`\(H_0:p=0.05\), \(H_1:p&gt;0.05\). \(X\sim B(200,0.05)\) under \(H_0\), \(\lambda=10\).`,
          html`\(P(X\ge14)=1-P(X\le13)\) — use Poisson approx \(\mathrm{Po}(10)\) if allowed or binomial cumulative.`,
          html`If \(P&gt;0.05\), fail to reject \(H_0\); else reject. (Calculate with tables in exam.)`,
        ],
        answer: html`Compare \(P(X\ge14)\) with \(0.05\) for conclusion (typical outcome near border — full numeric from paper tables).`,
      },
      mistakes: [
        html`Two-tailed critical region when question asks one-tailed increase/decrease.`,
        html`Stating “\(H_0\) is true/false” instead of evidence wording.`,
        html`Wrong null parameter embedded in test statistic.`,
      ],
      practice: [
        html`Poisson \(\lambda=3\): test if new rate exceeds 3 with 8 events observed one week.`,
        html`One-sample \(z\)-test: \(\mu_0=100\), \(\sigma=12\), \(n=25\), \(\bar x=104\), 2% level.`,
        html`Define Type I error in context of defect test.`,
      ],
    },
  ],
};