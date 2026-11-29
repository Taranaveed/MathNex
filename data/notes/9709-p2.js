const html = String.raw;

module.exports = {
  slug: "pure-mathematics-2",
  number: "02",
  code: "P2",
  title: "Pure Mathematics 2",
  tone: "ember",
  status: "ready",
  summary:
    "Algebra, logarithms and exponentials, trigonometry with R-form, differentiation of standard functions, integration by recognition, and numerical root finding.",
  topics: [
    {
      slug: "algebra",
      code: "2.1",
      title: "Algebra",
      summary: html`P2 algebra centres on polynomials: factor and remainder, cubic/quartic factorisation, modulus inequalities, and proper partial fractions.`,
      points: [
        "Factor theorem and remainder theorem for polynomials",
        "Solve cubics and quartics by factorisation after finding one root",
        "Modulus equations and inequalities such as \(|ax+b|&gt;c\) and \(|ax+b|&lt;c\)",
        "Partial fractions for proper rational functions with distinct linear factors",
      ],
      blocks: [
        {
          heading: "Factor and remainder theorem",
          body: html`<p>If \(f(a)=0\), then \((x-a)\) is a factor of \(f(x)\); conversely, if \((x-a)\) is a factor, \(f(a)=0\). For remainder when dividing by \((x-a)\), evaluate \(f(a)\).</p>
          <p>For integer-coefficient cubics, try small integer roots from factors of the constant term over factors of the leading coefficient (\(p/q\) test).</p>`,
        },
        {
          heading: "Solving higher-degree equations",
          body: html`<p>Routine: find one linear factor by trial or theorem → polynomial division or equating coefficients → factor the quadratic quotient. For quartics, repeat until quadratics or linear factors appear.</p>
          <p>State all roots clearly; include multiplicity when a factor is repeated (less common in P2 proper-fraction work).</p>`,
        },
        {
          heading: "Modulus inequalities",
          body: html`<p>For \(|ax+b|&gt;c\): split to \(ax+b&gt;c\) OR \(ax+b&lt;-c\) (when \(c\ge0\)). For \(|ax+b|&lt;c\): solve \(-c&lt;ax+b&lt;c\) as a double inequality.</p>
          <p>Sketch the V-shaped graph of \(|ax+b|\) against horizontal line \(y=c\) to check interval answers.</p>`,
        },
        {
          heading: "Partial fractions (proper)",
          body: html`<p>When \(\deg(\text{numerator})&lt;\deg(\text{denominator})\) and denominator factorises into distinct linear factors, write</p>
          <p>\[\frac{P(x)}{(x-a)(x-b)(x-c)}=\frac{A}{x-a}+\frac{B}{x-b}+\frac{C}{x-c}\]</p>
          <p>Multiply through by the denominator and compare coefficients or substitute convenient \(x\)-values to find constants.</p>`,
        },
      ],
      example: {
        prompt: html`Solve \(2x^3-3x^2-11x+6=0\).`,
        steps: [
          html`Try \(x=3\): \(54-27-33+6=0\), so \((x-3)\) is a factor.`,
          html`Divide: quotient is \(2x^2+3x-2\), which factors as \((2x-1)(x+2)\).`,
          html`Hence \(2x^3-3x^2-11x+6=(x-3)(2x-1)(x+2)\).`,
        ],
        answer: html`\(x=3\), \(x=\dfrac12\), \(x=-2\).`,
      },
      mistakes: [
        html`Using factor theorem with the wrong sign: \((x-a)\) factor means \(f(a)=0\), not \(f(-a)=0\).`,
        html`Forgetting both branches when solving \(|u|&gt;k\).`,
        html`Attempting partial fractions before the fraction is proper (degree check first).`,
      ],
      practice: [
        html`Show \((x+1)\) is a factor of \(x^3+4x^2+x-6\) and solve fully.`,
        html`Solve \(|2x-5|&gt;3\).`,
        html`Express \(\dfrac{5x+7}{(x-1)(x+2)}\) in partial fractions.`,
      ],
    },
    {
      slug: "logarithmic-and-exponential-functions",
      code: "2.2",
      title: "Logarithmic and exponential functions",
      summary: html`Laws of logs, graphs of \(y=e^x\) and \(y=\ln x\), solving exponential/log equations, and simple growth/decay models.`,
      points: [
        "Laws: \(\log_a(xy)=\log_a x+\log_a y\), \(\log_a(x^n)=n\log_a x\), change between ln and log",
        "Graph shapes, domains, asymptotes, and inverse relationship",
        "Solve \(a^{f(x)}=b^{g(x)}\) and equations reducible to quadratics in \(e^x\) or \(\ln x\)",
        "Modelling \(N=N_0 e^{kt}\) or similar for growth/decay",
      ],
      blocks: [
        {
          heading: "Log laws without ambiguity",
          body: html`<p>Valid only for positive arguments. \(\ln(ab)=\ln a+\ln b\), \(\ln(a^n)=n\ln a\). Remember \(\ln e=1\) and \(e^{\ln x}=x\) for \(x&gt;0\).</p>`,
        },
        {
          heading: "Graphs and asymptotes",
          body: html`<p>\(y=e^x\): range \((0,\infty)\), horizontal asymptote \(y=0\) as \(x\to-\infty\). \(y=\ln x\): domain \(x&gt;0\), vertical asymptote \(x=0\). They are reflections in \(y=x\).</p>`,
        },
        {
          heading: "Solving equations",
          body: html`<p>Take logs of both sides when variables appear in exponents; exponentiate when logs appear on both sides. Substitute \(u=e^x\) or \(u=\ln x\) if the equation becomes quadratic in \(u\).</p>`,
        },
        {
          heading: "Simple modelling",
          body: html`<p>Exponential growth: \(N=N_0 e^{kt}\) with \(k&gt;0\); decay with \(k&lt;0\). Find \(k\) from two data points; interpret doubling time or half-life in context.</p>`,
        },
      ],
      example: {
        prompt: html`Solve \(3^{2x-1}=5^{x+2}\), giving \(x\) in terms of logs.`,
        steps: [
          html`Take natural logs: \((2x-1)\ln 3=(x+2)\ln 5\).`,
          html`Expand: \(2x\ln 3-\ln 3=x\ln 5+2\ln 5\).`,
          html`Collect \(x\): \(x(2\ln 3-\ln 5)=\ln 3+2\ln 5\Rightarrow x=\dfrac{\ln 3+2\ln 5}{2\ln 3-\ln 5}\).`,
        ],
        answer: html`\(x=\dfrac{\ln 3+2\ln 5}{2\ln 3-\ln 5}\).`,
      },
      mistakes: [
        html`Applying \(\log(a+b)=\log a+\log b\) — this is false.`,
        html`Taking \(\ln\) of a negative number or zero.`,
        html`Losing a solution when squaring after taking logs.`,
      ],
      practice: [
        html`Simplify \(\ln(8e^{3x})-\ln(2e^x)\).`,
        html`Solve \(e^{2x}-5e^x+6=0\).`,
        html`A population grows as \(P=1200e^{0.04t}\). Find \(t\) when \(P=2000\).`,
      ],
    },
    {
      slug: "trigonometry",
      code: "2.3",
      title: "Trigonometry",
      summary: html`Know sec, csc, cot; identities \(1+\tan^2=\sec^2\) and \(1+\cot^2=\csc^2\); R-form for \(a\sin\theta+b\cos\theta\); solve equations in an interval.`,
      points: [
        "Definitions \(\sec\theta=1/\cos\theta\), \(\csc\theta=1/\sin\theta\), \(\cot\theta=1/\tan\theta\)",
        "Pythagorean-type identities for sec and csc",
        "Express \(a\sin\theta+b\cos\theta\) as \(R\sin(\theta+\alpha)\) or \(R\cos(\theta-\beta)\)",
        "Solve trig equations using identities, R-form, and CAST",
      ],
      blocks: [
        {
          heading: "Reciprocal functions",
          body: html`<p>Domain restrictions: \(\sec\theta\) and \(\tan\theta\) undefined where \(\cos\theta=0\); \(\csc\theta\) and \(\cot\theta\) where \(\sin\theta=0\). Sketch with asymptotes in mind.</p>`,
        },
        {
          heading: "Key identities",
          body: html`<p>Divide \(\sin^2\theta+\cos^2\theta=1\) by \(\cos^2\theta\) to get \(1+\tan^2\theta=\sec^2\theta\); divide by \(\sin^2\theta\) to get \(1+\cot^2\theta=\csc^2\theta\). Use these to simplify equations involving sec/csc.</p>`,
        },
        {
          heading: "R-form routine",
          body: html`<p>\(a\sin\theta+b\cos\theta=R\sin(\theta+\alpha)\) with \(R=\sqrt{a^2+b^2}\), \(\cos\alpha=\dfrac{a}{R}\), \(\sin\alpha=\dfrac{b}{R}\) (adjust quadrant of \(\alpha\) from signs of \(a,b\)). Equivalently \(R\cos(\theta-\beta)\) form is acceptable if consistent.</p>
          <p>Max/min values follow immediately: max \(R\), min \(-R\) for the sine form on unrestricted \(\theta\).</p>`,
        },
        {
          heading: "Solving equations (P2 level)",
          body: html`<p>Rewrite to a single trig function when possible; use R-form for \(a\sin x+b\cos x=k\). List all solutions in the stated interval — do not stop at the calculator principal value.</p>`,
        },
      ],
      example: {
        prompt: html`Express \(3\sin\theta-4\cos\theta\) in the form \(R\sin(\theta-\alpha)\), \(R&gt;0\), \(0&lt;\alpha&lt;\frac{\pi}{2}\).`,
        steps: [
          html`\(R=\sqrt{3^2+(-4)^2}=5\).`,
          html`Compare with \(R\sin(\theta-\alpha)=R\sin\theta\cos\alpha-R\cos\theta\sin\alpha\).`,
          html`\(R\cos\alpha=3\), \(R\sin\alpha=4\Rightarrow \cos\alpha=\dfrac35\), \(\sin\alpha=\dfrac45\Rightarrow \alpha=\tan^{-1}(4/3)\).`,
        ],
        answer: html`\(5\sin(\theta-\tan^{-1}(4/3))\) or \(5\sin(\theta-\alpha)\) with \(\alpha=\arctan\frac43\).`,
      },
      mistakes: [
        html`Wrong quadrant for \(\alpha\) when \(a\) or \(b\) is negative.`,
        html`Using compound-angle formulas not on the P2 list without need.`,
        html`Defining \(\sec\theta=\cos\theta\) instead of \(1/\cos\theta\).`,
      ],
      practice: [
        html`Prove \(1+\tan^2\theta=\sec^2\theta\) starting from \(\sin^2+\cos^2=1\).`,
        html`Write \(5\sin x+12\cos x\) as \(R\sin(x+\alpha)\).`,
        html`Solve \(\sec^2\theta=4\) for \(0\le\theta\le2\pi\).`,
      ],
    },
    {
      slug: "differentiation",
      code: "2.4",
      title: "Differentiation",
      summary: html`Deepen product and quotient rules; differentiate \(e^x\), \(\ln x\), \(\sin\), \(\cos\), \(\tan\) and composites. No parametric in P2.`,
      points: [
        "Product rule \((uv)'=u'v+uv'\); quotient rule \((u/v)'=(u'v-uv')/v^2\)",
        "Standard derivatives: \(e^x\), \(\ln x\), \(\sin x\), \(\cos x\), \(\tan x\)",
        "Chain rule on composites such as \(e^{3x^2}\), \(\ln(2x+1)\), \(\sin(5x)\)",
        "Tangents, normals, and stationary points for mixed functions",
      ],
      blocks: [
        {
          heading: "Product and quotient discipline",
          body: html`<p>Write \(u\) and \(v\) explicitly before differentiating. For quotients, keep denominator squared intact and simplify only after applying the rule.</p>`,
        },
        {
          heading: "Exponential and logarithmic",
          body: html`<p>\(\dfrac d{dx}(e^x)=e^x\). For \(e^{g(x)}\), derivative is \(g'(x)e^{g(x)}\). \(\dfrac d{dx}(\ln x)=\dfrac1x\) on \(x&gt;0\); for \(\ln(g(x))\), use \(\dfrac{g'(x)}{g(x)}\).</p>`,
        },
        {
          heading: "Trig and composites",
          body: html`<p>\((\sin x)'=\cos x\), \((\cos x)'=-\sin x\), \((\tan x)'=\sec^2 x\). Chain rule: \((\sin(3x))'=3\cos(3x)\), etc.</p>`,
        },
        {
          heading: "Exam structure",
          body: html`<p>Often: differentiate a quotient involving \(e^x\) or \(\ln x\) → find gradient at a point → equation of tangent. Show derivative clearly for method marks.</p>`,
        },
      ],
      example: {
        prompt: html`Differentiate \(y=\dfrac{e^{2x}\sin x}{x+1}\).`,
        steps: [
          html`Quotient rule: \(u=e^{2x}\sin x\), \(v=x+1\).`,
          html`\(u'=2e^{2x}\sin x+e^{2x}\cos x=e^{2x}(2\sin x+\cos x)\).`,
          html`\(v'=1\Rightarrow y'=\dfrac{e^{2x}(2\sin x+\cos x)(x+1)-e^{2x}\sin x}{(x+1)^2}\).`,
        ],
        answer: html`\(y'=\dfrac{e^{2x}\bigl((2\sin x+\cos x)(x+1)-\sin x\bigr)}{(x+1)^2}\).`,
      },
      mistakes: [
        html`Treating \(\ln(ax)\) as \(\ln a+\ln x\) then forgetting the chain rule on \(ax\).`,
        html`Quotient rule with wrong sign: must be \(u'v-uv'\).`,
        html`Using \((e^{kx})'=e^{kx}\) without factor \(k\).`,
      ],
      practice: [
        html`Find \(\dfrac d{dx}\bigl(x^2\ln x\bigr)\).`,
        html`Differentiate \(y=e^{-3x}\cos 2x\).`,
        html`Find gradient of \(y=\ln(x^2+1)\) at \(x=1\).`,
      ],
    },
    {
      slug: "integration",
      code: "2.5",
      title: "Integration",
      summary: html`Integrate \(e^{ax+b}\), \(1/(ax+b)\), \(\sin\) and \(\cos\) forms; recognise reverse chain rule; definite integrals with meaning.`,
      points: [
        "\(\int e^{ax+b}dx=\dfrac1a e^{ax+b}+C\)",
        "\(\int\dfrac{1}{ax+b}dx=\dfrac1a\ln|ax+b|+C\)",
        "\(\int\sin(ax+b)dx\), \(\int\cos(ax+b)dx\) with coefficient \(1/a\)",
        "Definite integration and area interpretation (volumes mainly in P1)",
      ],
      blocks: [
        {
          heading: "Standard forms",
          body: html`<p>Memorise the three families with inner linear \(ax+b\): always divide by \(a\) after integrating the outer function.</p>
          <p>\[\int e^{ax+b}\,dx=\frac{e^{ax+b}}{a}+C,\quad \int\frac{dx}{ax+b}=\frac{1}{a}\ln|ax+b|+C.\]</p>`,
        },
        {
          heading: "Recognition (reverse chain rule)",
          body: html`<p>If integrand is \(f'(x)\cdot g(f(x))\) with \(g\) easy to integrate — e.g. \(3x^2 e^{x^3}\) — substitute mentally: answer is \(e^{x^3}+C\).</p>`,
        },
        {
          heading: "Definite integrals",
          body: html`<p>\(\int_a^b f(x)\,dx=F(b)-F(a)\). If the question is area and the curve dips below the axis, split at roots or use absolute value.</p>`,
        },
        {
          heading: "Link to differentiation",
          body: html`<p>After integrating, differentiating your answer should recover the integrand — use this to check missing \(1/a\) factors.</p>`,
        },
      ],
      example: {
        prompt: html`Evaluate \(\displaystyle\int_0^1 e^{2-3x}\,dx\).`,
        steps: [
          html`\(\int e^{2-3x}dx=-\dfrac13 e^{2-3x}+C\).`,
          html`Definite: \(\left[-\dfrac13 e^{2-3x}\right]_0^1=-\dfrac13(e^{-1}-e^2)=\dfrac13(e^2-e^{-1})\).`,
        ],
        answer: html`\(\dfrac13(e^2-e^{-1})\).`,
      },
      mistakes: [
        html`Writing \(\int e^{2x}dx=e^{2x}+C\) instead of \(\dfrac12 e^{2x}+C\).`,
        html`Using \(\ln(ax+b)\) without \(1/a\) when \(a\ne1\).`,
        html`Sign errors when integrating \(\cos(ax+b)\) with negative \(a\).`,
      ],
      practice: [
        html`Find \(\int\dfrac{3}{\,2x-5\,}dx\).`,
        html`Evaluate \(\int_{\pi/6}^{\pi/3}\cos(2x)dx\).`,
        html`Find \(\int x e^{x^2}dx\).`,
      ],
    },
    {
      slug: "numerical-solution-of-equations",
      code: "2.6",
      title: "Numerical solution of equations",
      summary: html`Locate roots by sign change, iterate \(x_{n+1}=F(x_n)\), and justify convergence with a cobweb/sketch argument.`,
      points: [
        "Root bracketing: \(f(a)f(b)&lt;0\) and continuity imply a root in \((a,b)\)",
        "Iterative formulas and fixed points",
        "Convergence when \(|F'(x)|&lt;1\) near the root (qualitative/graphical)",
        "Accuracy to stated decimal places; record iterations clearly",
      ],
      blocks: [
        {
          heading: "Location of roots",
          body: html`<p>Tabulate \(f(x)\) over an interval; a sign change indicates a root between consecutive \(x\)-values. For \(f(x)=g(x)\), consider \(h(x)=f(x)-g(x)\).</p>`,
        },
        {
          heading: "Iteration mechanics",
          body: html`<p>From \(x_{n+1}=F(x_n)\), start from \(x_0\) in the syllabus question, compute successive terms until the required accuracy. Show at least three iterations unless told otherwise.</p>`,
        },
        {
          heading: "Convergence intuition",
          body: html`<p>At a fixed point \(\alpha\) with \(F(\alpha)=\alpha\), if \(|F'(\alpha)|&lt;1\) iterations often converge; if \(|F'(\alpha)|&gt;1\), they may diverge. Sketch \(y=x\) and \(y=F(x)\) to show cobweb behaviour.</p>`,
        },
        {
          heading: "Exam presentation",
          body: html`<p>State the interval where the root lies, name the iteration formula, tabulate \(x_n\), and quote the final root to the required number of significant figures or decimal places.</p>`,
        },
      ],
      example: {
        prompt: html`Show that \(x^3-x-1=0\) has a root in \([1,2]\), and use \(x_{n+1}=\sqrt[3]{x_n+1}\) with \(x_0=1.5\) to find the root to 2 d.p.`,
        steps: [
          html`\(f(1)=-1\), \(f(2)=5\) — sign change, so root in \([1,2]\).`,
          html`\(x_1=\sqrt[3]{2.5}\approx1.357\), \(x_2\approx1.329\), \(x_3\approx1.324\), \(x_4\approx1.324\).`,
          html`Values stabilise: root \(\approx1.32\) to 2 d.p.`,
        ],
        answer: html`Root in \([1,2]\); \(\alpha\approx1.32\) (2 d.p.).`,
      },
      mistakes: [
        html`Claiming convergence without a sign-change bracket where asked.`,
        html`Quoting too many figures when fewer d.p. are requested.`,
        html`Using the wrong rearrangement so \(F'(x)&gt;1\) at the root and iteration diverges.`,
      ],
      practice: [
        html`Show \(e^x=3-x\) has a root between \(0\) and \(1\).`,
        html`Use \(x_{n+1}=\cos x_n\) with \(x_0=0.5\) for a solution of \(x=\cos x\).`,
        html`Sketch \(y=x\) and \(y=\dfrac12(x+\dfrac2x)\) to illustrate iterating for \(\sqrt2\).`,
      ],
    },
  ],
};