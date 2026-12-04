const html = String.raw;

module.exports = {
  slug: "statistics-3",
  number: "10",
  code: "S3",
  title: "Statistics 3",
  tone: "gold",
  status: "ready",
  summary:
    "Edexcel IAL WST03: combinations of random variables, sampling and estimation, confidence intervals and tests for means, chi-squared goodness of fit and contingency tables, and rank correlation.",
  topics: [
    {
      slug: "combinations-of-random-variables",
      code: "10.1",
      title: "Combinations of random variables",
      summary: html`Expectation and variance of linear combinations, sums and differences of independent normal variables, and the sample mean as a combination.`,
      points: [
        html`\(E(aX+bY)=aE(X)+bE(Y)\)`,
        html`Independent: \(\mathrm{Var}(aX\pm bY)=a^2\mathrm{Var}(X)+b^2\mathrm{Var}(Y)\)`,
        html`Independent normals: any linear combination is normal`,
        html`\(X_1+\dots+X_n\) vs \(nX\): variances are \(n\sigma^2\) and \(n^2\sigma^2\)`,
      ],
      blocks: [
        {
          heading: "Rules",
          body: html`<p>Means combine linearly <em>always</em>. Variances add (with squared coefficients) only for <strong>independent</strong> variables, and always add even for a difference: \(\mathrm{Var}(X-Y)=\mathrm{Var}(X)+\mathrm{Var}(Y)\).</p>`,
        },
        {
          heading: "Normal combinations",
          body: html`<p>If \(X\sim N(\mu_1,\sigma_1^2)\) and \(Y\sim N(\mu_2,\sigma_2^2)\) independent, then \(aX+bY\sim N(a\mu_1+b\mu_2,\,a^2\sigma_1^2+b^2\sigma_2^2)\). To compare two quantities, define the difference \(D=X-Y\) and find \(P(D&gt;0)\).</p>`,
        },
        {
          heading: "Several copies versus one multiple",
          body: html`<p>Total of \(n\) independent observations \(X_1+\dots+X_n\) has variance \(n\sigma^2\). Doubling a single observation \(2X\) has variance \(4\sigma^2\). This distinction is a favourite exam trap.</p>`,
        },
      ],
      example: {
        prompt: html`\(X\sim N(10,4)\) and \(Y\sim N(8,9)\) are independent. Find \(P(X&gt;Y)\).`,
        steps: [
          html`Let \(D=X-Y\). \(E(D)=10-8=2\), \(\mathrm{Var}(D)=4+9=13\), so \(D\sim N(2,13)\).`,
          html`\(P(D&gt;0)=P\!\left(Z&gt;\dfrac{0-2}{\sqrt{13}}\right)=P(Z&gt;-0.555)\).`,
          html`\(=\Phi(0.555)\approx0.710\).`,
        ],
        answer: html`\(P(X&gt;Y)\approx0.710\).`,
      },
      mistakes: [
        "Subtracting variances when finding Var(X - Y)",
        "Treating 2X as X1 + X2 (or the reverse) when finding variance",
        "Using the rules for variance without independence",
      ],
      practice: [
        html`\(X\sim N(20,5)\), \(Y\sim N(15,3)\) independent. Find the distribution of \(2X-3Y\).`,
        html`Packets weigh \(N(250,6^2)\) g. Find the probability that \(4\) packets weigh over \(1010\) g.`,
        html`If \(\mathrm{Var}(X)=9\), find \(\mathrm{Var}(5X)\) and the variance of the sum of \(5\) independent copies.`,
      ],
    },
    {
      slug: "sampling-and-estimation",
      code: "10.2",
      title: "Sampling and estimation",
      summary: html`Populations and samples, random sampling methods, unbiased estimators for the mean and variance, the sampling distribution of \(\bar X\) and the central limit theorem.`,
      points: [
        html`Unbiased estimates: \(\hat\mu=\bar x\), \(s^2=\dfrac{S_{xx}}{n-1}\)`,
        html`\(\bar X\sim N\!\left(\mu,\dfrac{\sigma^2}{n}\right)\) for normal population`,
        html`Central limit theorem: for large \(n\), \(\bar X\) is approximately normal`,
        html`Standard error \(=\dfrac{\sigma}{\sqrt n}\)`,
      ],
      blocks: [
        {
          heading: "Sampling",
          body: html`<p>A <strong>census</strong> measures the whole population; a <strong>sample</strong> a subset. Random, simple, systematic, stratified and quota methods each have advantages: random samples avoid bias, but need a sampling frame. Always link the issue to the context.</p>`,
        },
        {
          heading: "Unbiased estimators",
          body: html`<p>An estimator is unbiased if its expectation equals the parameter. Use \(s^2=\dfrac{\sum x^2-n\bar x^2}{n-1}\) as the unbiased estimate of \(\sigma^2\). The \(n-1\) divisor is used because the sample is centred about \(\bar x\), not \(\mu\).</p>`,
        },
        {
          heading: "Sampling distribution of the mean",
          body: html`<p>If the population is \(N(\mu,\sigma^2)\) then \(\bar X\sim N(\mu,\sigma^2/n)\) exactly. For other populations with finite variance, the central limit theorem gives an approximate normal distribution for large \(n\) (roughly \(n\ge30\)). Larger \(n\) means a narrower sampling distribution.</p>`,
        },
      ],
      example: {
        prompt: html`A population has \(\mu=50\), \(\sigma=12\). A sample of \(n=36\) is taken. Find \(P(\bar X&gt;52)\).`,
        steps: [
          html`Standard error \(=\dfrac{12}{\sqrt{36}}=2\), so \(\bar X\approx N(50,4)\).`,
          html`\(z=\dfrac{52-50}{2}=1\).`,
          html`\(P(\bar X&gt;52)=1-\Phi(1)=0.1587\).`,
        ],
        answer: html`\(\approx0.159\).`,
      },
      mistakes: [
        "Using sigma instead of sigma/sqrt(n) for the sample mean",
        "Dividing by n rather than n - 1 for the unbiased variance estimate",
        "Quoting the CLT for tiny samples from a clearly non-normal population",
      ],
      practice: [
        html`From \(n=10\), \(\sum x=84\), \(\sum x^2=745\). Find unbiased estimates of \(\mu\) and \(\sigma^2\).`,
        html`\(X\sim N(100,15^2)\). Find \(P(\bar X&lt;96)\) for \(n=25\).`,
        html`Explain why a stratified sample may be better than a simple random sample of a school.`,
      ],
    },
    {
      slug: "confidence-intervals-and-tests-for-a-mean",
      code: "10.3",
      title: "Confidence intervals and tests for a mean",
      summary: html`Confidence intervals and hypothesis tests for \(\mu\) using the normal distribution (known \(\sigma\) or large \(n\)) and the \(t\)-distribution (small samples), including two-sample tests for a difference in means.`,
      points: [
        html`CI for \(\mu\): \(\bar x\pm z\dfrac{\sigma}{\sqrt n}\) (\(z=1.645,1.96,2.576\) for 90%, 95%, 99%)`,
        html`Test statistic \(Z=\dfrac{\bar X-\mu_0}{\sigma/\sqrt n}\)`,
        html`Unknown \(\sigma\), small normal sample: \(t=\dfrac{\bar x-\mu_0}{s/\sqrt n}\) with \(n-1\) d.f.`,
        html`Two-sample \(z\)-test: \(\dfrac{\bar X-\bar Y-(\mu_x-\mu_y)}{\sqrt{\sigma_x^2/n_x+\sigma_y^2/n_y}}\)`,
      ],
      blocks: [
        {
          heading: "Confidence intervals",
          body: html`<p>Compute \(\bar x\), the standard error, then the margin of error \(z\times\text{SE}\). Interpret: "we are 95% confident that the population mean lies in this interval". A wider interval comes from a higher confidence level or smaller \(n\).</p>`,
        },
        {
          heading: "Hypothesis test for a mean",
          body: html`<p>State \(H_0:\mu=\mu_0\) and \(H_1\). Compute the test statistic and compare with the critical value or find the \(p\)-value (double for two-tailed). Conclude in context.</p>`,
        },
        {
          heading: "Small samples and t",
          body: html`<p>Population must be normal; use \(s\) and \(\nu=n-1\) degrees of freedom with \(t\)-tables. Critical values are larger than for \(z\) to allow for extra uncertainty.</p>`,
        },
        {
          heading: "Difference of two means",
          body: html`<p>For independent samples with known variances, \(\bar X-\bar Y\) is normal with mean \(\mu_x-\mu_y\) and variance \(\sigma_x^2/n_x+\sigma_y^2/n_y\). Test \(H_0:\mu_x=\mu_y\) or build a CI for \(\mu_x-\mu_y\).</p>`,
        },
      ],
      example: {
        prompt: html`\(n=40\), \(\bar x=25.3\), \(\sigma=4\) known. Find a \(95\%\) confidence interval for \(\mu\).`,
        steps: [
          html`SE \(=\dfrac{4}{\sqrt{40}}=0.6325\).`,
          html`Margin \(=1.96\times0.6325=1.240\).`,
          html`Interval: \(25.3\pm1.240=(24.06,\,26.54)\).`,
        ],
        answer: html`\((24.06,\,26.54)\).`,
      },
      mistakes: [
        "Using the 95% critical value of 1.645 (that is one-tailed 5%)",
        "Interpreting a CI as the probability that a particular sample mean lies in it",
        "Using z when n is small and sigma is estimated from the sample",
      ],
      practice: [
        html`A sample of \(25\) has \(\bar x=104\), \(s=10\). Test \(H_0:\mu=100\) vs \(H_1:\mu\ne100\) at 5% (normal population, use \(t\)).`,
        html`Find a \(99\%\) CI from \(n=64\), \(\bar x=18.2\), \(\sigma=3.2\).`,
        html`How large must \(n\) be for a \(95\%\) CI to have width at most \(1\) when \(\sigma=5\)?`,
      ],
    },
    {
      slug: "goodness-of-fit",
      code: "10.4",
      title: "Chi-squared goodness of fit",
      summary: html`Testing whether observed frequencies fit a proposed model (uniform, binomial, Poisson, normal) using \(\chi^2=\sum\dfrac{(O-E)^2}{E}\).`,
      points: [
        html`\(\chi^2=\sum\dfrac{(O_i-E_i)^2}{E_i}\)`,
        html`Degrees of freedom \(\nu=\)(number of cells) \(-1-\)(parameters estimated)`,
        html`All expected frequencies should be \(\ge5\); otherwise combine classes`,
        html`Reject \(H_0\) when \(\chi^2\) exceeds the critical value (upper tail)`,
      ],
      blocks: [
        {
          heading: "Method",
          body: html`<p>State \(H_0\): the model fits; \(H_1\): it does not. Find expected frequencies \(E=n\times P\). Check \(E\ge5\) in every cell, combining adjacent cells if not. Calculate \(\chi^2\), find \(\nu\), compare with the critical value, conclude in context.</p>`,
        },
        {
          heading: "Degrees of freedom",
          body: html`<p>Subtract one for the fixed total and one for <strong>each parameter estimated from the data</strong> (e.g. \(p\) for a binomial, \(\lambda\) for Poisson, \(\mu\) and \(\sigma\) for a normal). A fully specified model (like a fair die) has no estimated parameters.</p>`,
        },
        {
          heading: "Interpretation",
          body: html`<p>A small \(\chi^2\) means observed and expected are close, so the model is plausible. A large \(\chi^2\) means a poor fit, so the model is not suitable. Comment on which cells contribute most.</p>`,
        },
      ],
      example: {
        prompt: html`A die is rolled \(120\) times: \(O=25,17,15,23,24,16\). Test at \(5\%\) whether it is fair.`,
        steps: [
          html`\(H_0\): die is fair, so \(E=20\) for each face; \(H_1\): not fair.`,
          html`\(\chi^2=\dfrac{25+9+25+9+16+16}{20}=\dfrac{100}{20}=5.0\).`,
          html`\(\nu=6-1=5\); critical value \(\chi^2_5(5\%)=11.07\).`,
          html`\(5.0&lt;11.07\): do not reject \(H_0\). No evidence the die is unfair.`,
        ],
        answer: html`\(\chi^2=5.0&lt;11.07\): the fair-die model is acceptable.`,
      },
      mistakes: [
        "Not combining cells when an expected frequency is below 5",
        "Forgetting to subtract for estimated parameters in the degrees of freedom",
        "Using a two-tailed critical value for a chi-squared test",
      ],
      practice: [
        html`Frequencies \(18,22,30,30\) (total \(100\)) are claimed to be in ratio \(1:1:2:2\). Find the expected frequencies and \(\nu\).`,
        html`Poisson fit with \(\lambda\) estimated from data and \(6\) cells after combining: find \(\nu\).`,
        html`Observed \(\chi^2=14.2\) with \(\nu=6\). State the conclusion at 5% (critical \(12.59\)).`,
      ],
    },
    {
      slug: "contingency-tables",
      code: "10.5",
      title: "Contingency tables",
      summary: html`Testing independence between two categorical variables with expected frequencies \(\dfrac{\text{row total}\times\text{column total}}{\text{grand total}}\).`,
      points: [
        html`\(H_0\): the variables are independent (no association)`,
        html`\(E_{ij}=\dfrac{R_i\times C_j}{N}\)`,
        html`\(\nu=(r-1)(c-1)\)`,
        html`Combine rows or columns if any \(E\) is below \(5\)`,
      ],
      blocks: [
        {
          heading: "Setting up",
          body: html`<p>Write the hypotheses in words: "\(H_0\): there is no association between \(\ldots\) and \(\ldots\)". Build the table of expected values from the marginal totals, then calculate \(\sum\dfrac{(O-E)^2}{E}\).</p>`,
        },
        {
          heading: "Degrees of freedom",
          body: html`<p>For an \(r\times c\) table \(\nu=(r-1)(c-1)\). A \(2\times2\) table has \(\nu=1\), critical value \(3.841\) at \(5\%\). Check that all expected values are at least \(5\).</p>`,
        },
        {
          heading: "Conclusion",
          body: html`<p>If \(\chi^2\) exceeds the critical value, there is evidence of association. Say which cells deviate most from expectation to describe the direction of the association.</p>`,
        },
      ],
      example: {
        prompt: html`Table of \(100\) people: row A \((30,20)\), row B \((20,30)\). Test for association at \(5\%\).`,
        steps: [
          html`Row totals \(50,50\), column totals \(50,50\), so every \(E=\dfrac{50\times50}{100}=25\).`,
          html`\(\chi^2=\dfrac{25}{25}\times4=4\).`,
          html`\(\nu=1\), critical \(3.841\). Since \(4&gt;3.841\), reject \(H_0\).`,
        ],
        answer: html`Reject \(H_0\): evidence of association between the two variables.`,
      },
      mistakes: [
        "Using the wrong degrees of freedom (r c - 1 instead of (r - 1)(c - 1))",
        "Computing expected values from the observed cell rather than marginal totals",
        "Writing 'accept H0' as proof of independence",
      ],
      practice: [
        html`Find the expected frequency for a cell with row total \(40\), column total \(60\), grand total \(200\).`,
        html`A \(3\times4\) table: state \(\nu\) and the 5% critical value from tables (\(12.59\)).`,
        html`Write hypotheses for testing whether preferred sport is associated with gender.`,
      ],
    },
    {
      slug: "rank-correlation",
      code: "10.6",
      title: "Rank correlation",
      summary: html`Spearman's rank correlation coefficient for ordinal data or non-linear monotonic relationships, with hypothesis testing against critical values.`,
      points: [
        html`\(r_s=1-\dfrac{6\sum d^2}{n(n^2-1)}\)`,
        html`\(-1\le r_s\le1\); \(+1\) perfect agreement, \(-1\) perfect reversal`,
        html`Test \(H_0:\rho=0\) with tables of critical values for \(n\)`,
        html`Use when data are ranked or the relationship is monotonic but not linear`,
      ],
      blocks: [
        {
          heading: "Ranking",
          body: html`<p>Rank each variable (1 = smallest or largest, consistently). For ties give each tied value the mean of the ranks they occupy. Find \(d=\) difference in ranks and \(\sum d^2\).</p>`,
        },
        {
          heading: "Calculation and testing",
          body: html`<p>Substitute into the formula. State hypotheses (\(H_0:\rho=0\); \(H_1:\rho&gt;0\), \(&lt;0\) or \(\ne0\)). Compare \(|r_s|\) with the critical value for \(n\) at the given level; if larger, reject \(H_0\).</p>`,
        },
        {
          heading: "Spearman vs product moment",
          body: html`<p>PMCC suits linear association between normally distributed variables. Spearman is less affected by outliers and works with ordinal data.</p>`,
        },
      ],
      example: {
        prompt: html`Two judges rank \(5\) performers, giving \(\sum d^2=6\). Find \(r_s\) and test for positive correlation at \(5\%\) (critical value \(0.900\) for \(n=5\)).`,
        steps: [
          html`\(r_s=1-\dfrac{6\times6}{5\times24}=1-0.3=0.7\).`,
          html`\(0.7&lt;0.900\), so there is insufficient evidence of positive rank correlation.`,
        ],
        answer: html`\(r_s=0.7\); not significant at 5% for \(n=5\).`,
      },
      mistakes: [
        "Ranking one variable ascending and the other descending",
        "Not averaging ranks for ties",
        "Forgetting to square the rank differences",
      ],
      practice: [
        html`Rank \(\{12,7,15,9\}\) and \(\{20,11,18,14\}\) and find \(r_s\).`,
        html`For \(n=10\), \(\sum d^2=40\): find \(r_s\).`,
        html`When would you choose Spearman over the product moment coefficient?`,
      ],
    },
  ],
};
