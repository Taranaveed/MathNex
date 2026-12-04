const html = String.raw;

module.exports = {
  slug: "statistics-1",
  number: "08",
  code: "S1",
  title: "Statistics 1",
  tone: "moss",
  status: "ready",
  summary:
    "Edexcel IAL WST01: modelling, representing and summarising data, probability, correlation and regression, and discrete random variables.",
  topics: [
    {
      slug: "mathematical-models-in-probability-and-statistics",
      code: "8.1",
      title: "Mathematical models in probability and statistics",
      summary: html`How a real situation is simplified into a model (a fair die, independent trials, a normal curve), what assumptions that involves, and how to criticise a model with data.`,
      points: [
        html`A model is a simplified description of a real situation using mathematics`,
        html`State assumptions explicitly, e.g. "the die is fair" gives \(P(\text{each face})=\tfrac16\)`,
        html`Compare observed results with model predictions and comment on suitability`,
        html`Refine the model if predictions and observations disagree materially`,
      ],
      blocks: [
        {
          heading: "The modelling cycle",
          body: html`<p>Teachers love this loop: <strong>(1)</strong> describe the real problem, <strong>(2)</strong> make assumptions and build the model, <strong>(3)</strong> use it to make predictions, <strong>(4)</strong> collect data and compare, <strong>(5)</strong> refine or accept. Exam questions usually ask for steps 2 and 4 in words.</p>`,
        },
        {
          heading: "Typical assumptions",
          body: html`<p>Coin or die: fair (equally likely outcomes). Repeated trials: independent, constant probability of success. Measurements: symmetric and bell-shaped (normal). Always tie each assumption to the context, e.g. "the probability a customer buys is the same for every customer".</p>`,
        },
        {
          heading: "Advantages and limitations",
          body: html`<p>Models are cheap, fast and allow prediction and experiment. But they ignore detail, depend on assumptions and may fail for unusual cases. A good comment names a <em>specific</em> real-world feature the model ignores.</p>`,
        },
        {
          heading: "Comparing model and data",
          body: html`<p>Find the expected frequency \(=n\times P(\text{outcome})\) and compare with observed. Small random differences are normal; a large and consistent gap suggests the model is not suitable (formal tests come later in S2 and S3).</p>`,
        },
      ],
      example: {
        prompt: html`A die is modelled as fair. It is rolled \(60\) times and a six appears \(18\) times. Comment on the model.`,
        steps: [
          html`Model: \(P(6)=\tfrac16\), so expected number of sixes \(=60\times\tfrac16=10\).`,
          html`Observed \(18\) is much larger than \(10\).`,
          html`This suggests the die may be biased towards six, so the "fair" assumption may be unsuitable; a larger sample or a formal test is needed to be sure.`,
        ],
        answer: html`Observed \(18\) vs expected \(10\): evidence the fair-die model may not be suitable, but not conclusive without a test.`,
      },
      mistakes: [
        "Listing assumptions without relating them to the context given",
        "Saying a model is 'wrong' rather than 'not suitable because ...'",
        "Declaring a model rejected from one small difference between expected and observed",
      ],
      practice: [
        html`State two assumptions needed to model the number of faulty items in a batch of \(20\) by a binomial distribution.`,
        html`A coin is tossed \(200\) times giving \(112\) heads. Compare with the fair-coin model.`,
        html`Give one advantage and one limitation of modelling daily rainfall by a normal distribution.`,
      ],
    },
    {
      slug: "representation-of-data",
      code: "8.2",
      title: "Representation of data",
      summary: html`Stem-and-leaf diagrams, histograms with unequal widths, box plots, outliers and skewness, and choosing the right display.`,
      points: [
        html`Stem-and-leaf (with key) and back-to-back diagrams`,
        html`Histogram: frequency density \(=\dfrac{\text{frequency}}{\text{class width}}\), area \(\propto\) frequency`,
        html`Box plot using min, \(Q_1\), \(Q_2\), \(Q_3\), max; outliers beyond \(Q_1-1.5\text{IQR}\) or \(Q_3+1.5\text{IQR}\)`,
        html`Skewness: positive, negative or symmetric from shape or from \(Q_2-Q_1\) vs \(Q_3-Q_2\)`,
      ],
      blocks: [
        {
          heading: "Stem-and-leaf diagrams",
          body: html`<p>Order the leaves, include a key such as \(3\mid 4\) means \(3.4\), and keep equal spacing. Back-to-back diagrams compare two groups sharing one stem; read the median by counting to the \(\tfrac{n+1}{2}\)th value.</p>`,
        },
        {
          heading: "Histograms",
          body: html`<p>The vertical axis is <strong>frequency density</strong>, not frequency. A bar with width \(w\) and height \(h\) represents frequency \(w\times h\). Use a known bar to find the scale: if a bar of area \(A\) cm\(^2\) is \(f\) people then \(1\) person \(=A/f\) cm\(^2\). Treat class boundaries carefully for continuous data (e.g. \(10\le x&lt;20\)).</p>`,
        },
        {
          heading: "Box plots and outliers",
          body: html`<p>Draw whiskers to the smallest and largest <em>non-outlier</em> values. Standard test: a value is an outlier if it is below \(Q_1-1.5(Q_3-Q_1)\) or above \(Q_3+1.5(Q_3-Q_1)\). Mark outliers with a cross. (Some questions give their own rule, e.g. \(k\) standard deviations from the mean, so read the wording.)</p>`,
        },
        {
          heading: "Skewness and comparison",
          body: html`<p>Positive skew: long tail to the right, \(Q_3-Q_2&gt;Q_2-Q_1\), and typically mean \(&gt;\) median. Negative skew is the reverse. When comparing two data sets, give one comment on location (median) and one on spread (IQR), both in context.</p>`,
        },
      ],
      example: {
        prompt: html`A data set has \(Q_1=20\), \(Q_2=26\), \(Q_3=32\), smallest value \(8\) and largest value \(55\). Test whether \(55\) is an outlier and describe the skew.`,
        steps: [
          html`\(\text{IQR}=32-20=12\), so \(1.5\times\text{IQR}=18\).`,
          html`Upper limit \(=32+18=50\). Since \(55&gt;50\), \(55\) is an outlier.`,
          html`Lower limit \(=20-18=2\); \(8&gt;2\) so \(8\) is not an outlier.`,
          html`\(Q_2-Q_1=6\) and \(Q_3-Q_2=6\): the quartiles are symmetric, so the middle half is roughly symmetric (the outlier alone stretches the upper tail).`,
        ],
        answer: html`\(55\) is an outlier; quartile skew is approximately zero.`,
      },
      mistakes: [
        "Plotting frequency instead of frequency density on a histogram with unequal widths",
        "Drawing whiskers all the way to an outlier",
        "Omitting a key on a stem-and-leaf diagram or leaving leaves unordered",
      ],
      practice: [
        html`A histogram bar for \(20\le x&lt;30\) has height \(1.8\). Find its frequency.`,
        html`Draw a box plot for \(Q_1=14\), \(Q_2=18\), \(Q_3=25\), min \(9\), max \(41\) after testing for outliers.`,
        html`Two classes have medians \(62\) and \(58\) with IQR \(14\) and \(9\). Write two comparisons in context.`,
      ],
    },
    {
      slug: "measures-of-location-and-spread",
      code: "8.3",
      title: "Measures of location and spread",
      summary: html`Mean, median, mode, quartiles and percentiles, then variance and standard deviation from raw, frequency and coded data.`,
      points: [
        html`\(\bar x=\dfrac{\sum fx}{\sum f}\); median and quartiles from raw and grouped data`,
        html`\(S_{xx}=\sum x^2-\dfrac{(\sum x)^2}{n}\); variance \(\sigma^2=\dfrac{S_{xx}}{n}\); standard deviation \(\sigma=\sqrt{\sigma^2}\)`,
        html`Coding \(y=\dfrac{x-a}{b}\): \(\bar x=a+b\bar y\), \(\sigma_x=b\,\sigma_y\)`,
        html`Linear interpolation for grouped median, quartiles and percentiles`,
      ],
      blocks: [
        {
          heading: "Measures of location",
          body: html`<p>Mean uses every value (affected by outliers); median is the middle value (robust); mode is the most common. For grouped data the class midpoints give an estimate of the mean: \(\bar x\approx\dfrac{\sum f x_m}{\sum f}\).</p>`,
        },
        {
          heading: "Variance and standard deviation",
          body: html`<p>\[\sigma^2=\frac{\sum fx^2}{\sum f}-\bar x^2\]</p><p>The IAL S1 formula uses divisor \(n\) (population form) \(\Rightarrow\) "mean of squares minus square of mean". Always take the square root for standard deviation, and keep full calculator precision until the end.</p>`,
        },
        {
          heading: "Coding",
          body: html`<p>If \(y=\dfrac{x-a}{b}\) then adding \(a\) and multiplying by \(b\) reverses it. Location transforms fully (\(\bar x=a+b\bar y\)); spread ignores the shift: \(\sigma_x=|b|\sigma_y\) and \(\sigma_x^2=b^2\sigma_y^2\).</p>`,
        },
        {
          heading: "Interpolation for grouped data",
          body: html`<p>To find the \(p\)th percentile locate the class containing the \(\tfrac{p}{100}n\)th value and interpolate: \(\text{lower bound}+\dfrac{\text{position inside class}}{f}\times\text{width}\). The median is \(\tfrac n2\), not \(\tfrac{n+1}{2}\), for grouped data.</p>`,
        },
      ],
      example: {
        prompt: html`For \(10\) values, \(\sum x=520\) and \(\sum x^2=28\,000\). Find the mean and standard deviation.`,
        steps: [
          html`\(\bar x=\dfrac{520}{10}=52\).`,
          html`\(\sigma^2=\dfrac{28\,000}{10}-52^2=2800-2704=96\).`,
          html`\(\sigma=\sqrt{96}\approx9.80\).`,
        ],
        answer: html`Mean \(52\), standard deviation \(\approx9.80\).`,
      },
      mistakes: [
        "Forgetting to square the mean in the variance formula",
        "Applying the shift part of coding to the standard deviation",
        "Reporting variance when standard deviation is asked (or the reverse)",
      ],
      practice: [
        html`Given \(\sum x=135\), \(\sum x^2=2475\), \(n=9\), find \(\bar x\) and \(\sigma\).`,
        html`Data coded by \(y=\dfrac{x-40}{5}\) has \(\bar y=2.4\), \(\sigma_y=1.5\). Find \(\bar x\) and \(\sigma_x\).`,
        html`Use interpolation to estimate the median of grouped data with \(n=80\).`,
      ],
    },
    {
      slug: "probability",
      code: "8.4",
      title: "Probability",
      summary: html`Sample spaces, Venn diagrams, mutually exclusive and independent events, tree diagrams and conditional probability.`,
      points: [
        html`\(P(A\cup B)=P(A)+P(B)-P(A\cap B)\); \(P(A')=1-P(A)\)`,
        html`Mutually exclusive: \(P(A\cap B)=0\); independent: \(P(A\cap B)=P(A)P(B)\)`,
        html`Conditional: \(P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}\)`,
        html`Tree diagrams multiply along branches and add between paths`,
      ],
      blocks: [
        {
          heading: "Venn diagrams",
          body: html`<p>Fill the intersection first, then the single-set regions, then the outside. Check that all regions total \(1\) (or the sample size). Shade carefully for \(A\cap B'\), \((A\cup B)'\), etc.</p>`,
        },
        {
          heading: "Exclusive versus independent",
          body: html`<p>Exclusive: cannot happen together. Independent: one gives no information about the other. If \(P(A),P(B)&gt;0\), events cannot be <em>both</em> exclusive and independent. To prove independence compute \(P(A)P(B)\) and compare with \(P(A\cap B)\).</p>`,
        },
        {
          heading: "Tree diagrams",
          body: html`<p>Label branches with probabilities that sum to \(1\) at each node. Without replacement, the second-stage probabilities change. Total probability = sum over all relevant paths.</p>`,
        },
        {
          heading: "Conditional probability",
          body: html`<p>Think "restricted sample space": for \(P(A\mid B)\) only the \(B\) region matters. Reverse conditioning (e.g. given the final outcome, find the first stage) uses \(P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}\) with \(P(B)\) from a full tree.</p>`,
        },
      ],
      example: {
        prompt: html`\(P(A)=0.5\), \(P(B)=0.4\), \(P(A\cup B)=0.7\). Find \(P(A\cap B)\), decide whether \(A\) and \(B\) are independent, and find \(P(A\mid B)\).`,
        steps: [
          html`\(P(A\cap B)=0.5+0.4-0.7=0.2\).`,
          html`\(P(A)P(B)=0.5\times0.4=0.2=P(A\cap B)\), so \(A\) and \(B\) are independent.`,
          html`\(P(A\mid B)=\dfrac{0.2}{0.4}=0.5=P(A)\), consistent with independence.`,
        ],
        answer: html`\(P(A\cap B)=0.2\); independent; \(P(A\mid B)=0.5\).`,
      },
      mistakes: [
        "Using P(A and B) = P(A)P(B) without proving independence first",
        "Confusing mutually exclusive with independent",
        "Not adjusting second-stage probabilities in without-replacement problems",
      ],
      practice: [
        html`\(P(A)=0.6\), \(P(B)=0.3\), \(A\) and \(B\) exclusive. Find \(P(A\cup B)\) and \(P(A\mid B')\).`,
        html`A bag has \(4\) red and \(6\) blue counters; two are drawn without replacement. Find P(different colours).`,
        html`Given \(P(A\cap B)=0.12\) and \(P(B)=0.3\), find \(P(A\mid B)\) and test independence if \(P(A)=0.4\).`,
      ],
    },
    {
      slug: "correlation-and-regression",
      code: "8.5",
      title: "Correlation and regression",
      summary: html`Scatter diagrams, the product moment correlation coefficient and the least squares regression line \(y=a+bx\).`,
      points: [
        html`\(S_{xy}=\sum xy-\dfrac{\sum x\sum y}{n}\), \(S_{xx}\), \(S_{yy}\)`,
        html`\(r=\dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}\) with \(-1\le r\le1\)`,
        html`Regression line of \(y\) on \(x\): \(b=\dfrac{S_{xy}}{S_{xx}}\), \(a=\bar y-b\bar x\)`,
        html`Interpret \(b\) and \(a\) in context; reliability of interpolation vs extrapolation`,
      ],
      blocks: [
        {
          heading: "Sums of squares and products",
          body: html`<p>\(S_{xx}=\sum x^2-\dfrac{(\sum x)^2}{n}\), \(S_{yy}=\sum y^2-\dfrac{(\sum y)^2}{n}\), \(S_{xy}=\sum xy-\dfrac{\sum x\sum y}{n}\). Compute these first; everything else follows.</p>`,
        },
        {
          heading: "Interpreting r",
          body: html`<p>\(r\) near \(+1\): strong positive linear correlation; near \(-1\): strong negative; near \(0\): little <em>linear</em> correlation. Correlation does not prove causation. Coding \(x\) or \(y\) linearly does not change \(|r|\) (the sign flips only if one variable is multiplied by a negative).</p>`,
        },
        {
          heading: "Regression line",
          body: html`<p>The line \(y=a+bx\) minimises the sum of squared vertical distances and passes through \((\bar x,\bar y)\). \(b\) is the predicted change in \(y\) per unit increase in \(x\); \(a\) is the predicted \(y\) at \(x=0\) (only meaningful if \(x=0\) is sensible).</p>`,
        },
        {
          heading: "Using the line",
          body: html`<p>Interpolation (within the data range) is reasonably reliable if \(|r|\) is large. Extrapolation is unreliable because the relationship may change. The line of \(y\) on \(x\) predicts \(y\) from \(x\); do not use it to predict \(x\).</p>`,
        },
      ],
      example: {
        prompt: html`\(n=5\), \(\sum x=15\), \(\sum y=20\), \(\sum x^2=55\), \(\sum y^2=86\), \(\sum xy=66\). Find \(r\) and the regression line of \(y\) on \(x\).`,
        steps: [
          html`\(S_{xx}=55-\dfrac{15^2}{5}=10\), \(S_{yy}=86-\dfrac{20^2}{5}=6\), \(S_{xy}=66-\dfrac{15\times20}{5}=6\).`,
          html`\(r=\dfrac{6}{\sqrt{10\times6}}=\dfrac{6}{\sqrt{60}}\approx0.775\).`,
          html`\(b=\dfrac{6}{10}=0.6\); \(\bar x=3\), \(\bar y=4\) so \(a=4-0.6(3)=2.2\).`,
        ],
        answer: html`\(r\approx0.775\); \(y=2.2+0.6x\).`,
      },
      mistakes: [
        "Using the y-on-x line to estimate x from y",
        "Treating a high r as proof of cause and effect",
        "Extrapolating far outside the data range and trusting the result",
      ],
      practice: [
        html`Given \(S_{xx}=40\), \(S_{yy}=90\), \(S_{xy}=-48\), find \(r\) and the gradient \(b\).`,
        html`Interpret \(b=1.8\) in the model \(\text{cost}=12+1.8\times\text{distance}\) (cost in pounds, distance in km).`,
        html`Explain why predicting at \(x\) well outside the data range is unreliable.`,
      ],
    },
    {
      slug: "discrete-random-variables",
      code: "8.6",
      title: "Discrete random variables",
      summary: html`Probability distributions, \(E(X)\), \(\mathrm{Var}(X)\), the effect of \(aX+b\), and the discrete uniform distribution.`,
      points: [
        html`\(\sum P(X=x)=1\), each \(0\le P(X=x)\le1\)`,
        html`\(E(X)=\sum xP(X=x)\), \(E(g(X))=\sum g(x)P(X=x)\)`,
        html`\(\mathrm{Var}(X)=E(X^2)-[E(X)]^2\)`,
        html`\(E(aX+b)=aE(X)+b\), \(\mathrm{Var}(aX+b)=a^2\mathrm{Var}(X)\)`,
      ],
      blocks: [
        {
          heading: "Probability distribution tables",
          body: html`<p>List values and probabilities. Unknown constants come from \(\sum p=1\). The cumulative distribution \(F(x)=P(X\le x)\) is found by running totals; \(P(X=x)\) is the difference between consecutive values.</p>`,
        },
        {
          heading: "Expectation",
          body: html`<p>\(E(X)\) is the long-run average, a weighted mean. Compute \(E(X^2)\) by squaring the <em>values</em> only, not the probabilities.</p>`,
        },
        {
          heading: "Variance and linear coding",
          body: html`<p>\(\mathrm{Var}(X)=E(X^2)-[E(X)]^2\ge0\). Adding a constant does not change spread; multiplying by \(a\) multiplies variance by \(a^2\). Standard deviation scales by \(|a|\).</p>`,
        },
        {
          heading: "Discrete uniform",
          body: html`<p>For \(X\) taking \(1,2,\dots,n\) each with probability \(\tfrac1n\): \(E(X)=\dfrac{n+1}{2}\), \(\mathrm{Var}(X)=\dfrac{n^2-1}{12}\). Be ready to derive or use these for a fair die (\(n=6\)).</p>`,
        },
      ],
      example: {
        prompt: html`\(X\) takes values \(1,2,3,4\) with \(P(X=x)=0.1,\;0.3,\;k,\;0.2\). Find \(k\), \(E(X)\), \(\mathrm{Var}(X)\) and \(\mathrm{Var}(3X-2)\).`,
        steps: [
          html`\(0.1+0.3+k+0.2=1\Rightarrow k=0.4\).`,
          html`\(E(X)=1(0.1)+2(0.3)+3(0.4)+4(0.2)=2.7\).`,
          html`\(E(X^2)=1(0.1)+4(0.3)+9(0.4)+16(0.2)=8.1\), so \(\mathrm{Var}(X)=8.1-2.7^2=0.81\).`,
          html`\(\mathrm{Var}(3X-2)=3^2\times0.81=7.29\).`,
        ],
        answer: html`\(k=0.4\), \(E(X)=2.7\), \(\mathrm{Var}(X)=0.81\), \(\mathrm{Var}(3X-2)=7.29\).`,
      },
      mistakes: [
        "Using E(X^2) = [E(X)]^2",
        "Adding the constant when finding Var(aX + b)",
        "Forgetting to use total probability 1 to find an unknown first",
      ],
      practice: [
        html`\(P(X=x)=kx\) for \(x=1,2,3,4\). Find \(k\), \(E(X)\) and \(\mathrm{Var}(X)\).`,
        html`Given \(E(X)=5\), \(\mathrm{Var}(X)=4\), find \(E(2X+1)\) and \(\mathrm{Var}(2X+1)\).`,
        html`A fair die is thrown. Find \(E(X)\) and \(\mathrm{Var}(X)\) using the discrete uniform results.`,
      ],
    },
  ],
};
