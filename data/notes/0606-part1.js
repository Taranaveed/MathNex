const html = String.raw;

module.exports = {
  slug: "topics-1-7",
  number: "01",
  code: "1–7",
  title: "Functions to straight lines",
  tone: "moss",
  status: "ready",
  summary:
    "Topics 1–7 for Papers 1 and 2 (non-calculator and calculator): functions, quadratics, polynomials, modulus equations, simultaneous equations, logs/exponentials, and straight-line graphs.",
  topics: [
    {
      slug: "functions",
      code: "1",
      title: "Functions",
      summary: html`0606 functions are about precise language: domain, range, one–one vs many–one, when an inverse exists, and careful composition order.`,
      points: [
        "Use domain, range, one–one, many–one, inverse, and composition correctly",
        "Restrict domain so that \(f^{-1}\) or \(gf\) exists",
        "Form composites and inverses with correct notation",
        "Relate \(y=f(x)\) and \(y=|f(x)|\) on sketches",
      ],
      blocks: [
        {
          heading: "Teacher method: domain first",
          body: html`<p>Before anything else, write the domain. A mapping is a function only if every allowed input has exactly one output. Many–one maps are functions; one–many are not.</p>
          <p>For \(gf\) to exist you need \(\mathrm{Range}(f)\subseteq\mathrm{Domain}(g)\), equivalently \(\mathrm{Domain}(gf)\subseteq\mathrm{Domain}(f)\). Order matters: \(fg\) and \(gf\) are usually different.</p>`,
        },
        {
          heading: "Inverses and modulus graphs",
          body: html`<p>An inverse exists only for a one–one function on the stated domain. Explain in words when it fails (e.g. a parabola on \(\mathbb{R}\) is many–one). Find \(f^{-1}\) by setting \(y=f(x)\), swap, solve for \(y\), and write \(f^{-1}(x)=\ldots\). Graphically, \(y=f^{-1}(x)\) is the reflection of \(y=f(x)\) in \(y=x\).</p>
          <p>For \(y=|f(x)|\): keep parts above the \(x\)-axis; reflect parts below. \(f\) may be linear, quadratic, cubic, or trig of the forms \(a\sin bx+c\), \(a\cos bx+c\), \(a\tan bx+c\) with the syllabus restrictions on \(a,b,c\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>State domain/range of \(f\), \(f^{-1}\), or \(gf\).</li>
            <li>Explain why \(f\) has no inverse, then restrict the domain to make it one–one.</li>
            <li>Sketch \(y=f(x)\) and \(y=|f(x)|\) with key points labelled.</li>
          </ol>`,
        },
        {
          heading: "Checklist",
          body: html`<ul>
            <li>Composite: apply inner function first.</li>
            <li>\(f^2(x)\) means \(f(f(x))\), not \([f(x)]^2\) (and is not used with trig).</li>
            <li>Inverse domain = original range; inverse range = original domain.</li>
          </ul>`,
        },
      ],
      example: {
        prompt: html`Let \(f(x)=e^{2x}\) for \(x\in\mathbb{R}\). Find \(f^{-1}(x)\) and state its domain.`,
        steps: [
          html`Set \(y=e^{2x}\). Then \(x=\dfrac{1}{2}\ln y\).`,
          html`Swap: \(f^{-1}(x)=\dfrac{1}{2}\ln x\).`,
          html`Range of \(f\) is \((0,\infty)\), so domain of \(f^{-1}\) is \(x&gt;0\).`,
        ],
        answer: html`\(f^{-1}(x)=\dfrac{1}{2}\ln x\), domain \(x&gt;0\).`,
      },
      mistakes: [
        html`Writing \(fg=gf\) without checking.`,
        html`Claiming a many–one function has an inverse on the full domain.`,
        html`Reflecting in the \(y\)-axis instead of \(y=x\) for the inverse graph.`,
      ],
      practice: [
        html`For \(f(x)=x^2-4\) on \(\mathbb{R}\), explain why \(f^{-1}\) does not exist, then restrict the domain so it does.`,
        html`If \(f(x)=2x+1\) and \(g(x)=x^2\), find \(fg(x)\) and \(gf(x)\).`,
        html`Sketch \(y=|x^2-1|\) for \(-2\le x\le 2\).`,
      ],
    },
    {
      slug: "quadratic-functions",
      code: "2",
      title: "Quadratic functions",
      summary: html`Completing the square (or differentiating) for max/min and range, discriminant for root type and line–curve contact, then quadratic inequalities in set notation.`,
      points: [
        "Find max/min by completing the square or differentiation",
        "Use max/min to sketch and write the range",
        "Link discriminant to roots and to line–curve intersection",
        "Solve quadratic equations and inequalities cleanly",
      ],
      blocks: [
        {
          heading: "Teacher method: vertex then discriminant",
          body: html`<p>Complete the square: \(ax^2+bx+c=a\bigl(x+\dfrac{b}{2a}\bigr)^2+\bigl(c-\dfrac{b^2}{4a}\bigr)\). Read turning point and range for a given domain from this form. Differentiation gives the same stationary \(x=-\dfrac{b}{2a}\).</p>
          <p>For \(f(x)=0\): \(\Delta=b^2-4ac&gt;0\) two distinct real roots; \(=0\) equal roots; \(&lt;0\) none. Same conditions decide whether a line intersects a curve, is tangent, or misses.</p>`,
        },
        {
          heading: "Inequalities",
          body: html`<p>Solve \(ax^2+bx+c&gt;0\) (or \(\ge,\le,&lt;\)) by finding roots, sketching the parabola, and reading intervals. Write answers as \(-3&lt;x&lt;4\) or \(x&lt;1\) or \(x&gt;6\). Never divide by a quadratic expression of unknown sign.</p>
          <p>Quadratic formula is in the List of formulas; factorisation and completing the square are expected. On Paper 2, a correct answer without working can score, but show method on Paper 1.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Complete the square → turning point → range.</li>
            <li>Find \(k\) so a line is tangent to a curve (\(\Delta=0\)).</li>
            <li>Solve a quadratic inequality and present the set carefully.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Find the range of \(f(x)=x^2-6x+10\) for \(x\in\mathbb{R}\).`,
        steps: [
          html`\(f(x)=(x-3)^2+1\).`,
          html`Minimum value is \(1\) at \(x=3\).`,
          html`So range is \(f(x)\ge 1\), i.e. \([1,\infty)\).`,
        ],
        answer: html`\(f(x)\ge 1\) (or \([1,\infty)\)).`,
      },
      mistakes: [
        html`Using \(\Delta\ge 0\) when the question asks for distinct roots.`,
        html`Writing range as \(x\ge 1\) instead of \(f(x)\ge 1\).`,
        html`Including endpoints incorrectly in a strict inequality.`,
      ],
      practice: [
        html`By completing the square, find the minimum of \(2x^2-8x+9\).`,
        html`Find \(k\) so \(y=kx+1\) is tangent to \(y=x^2-3x+4\).`,
        html`Solve \(x^2-5x+6\le 0\).`,
      ],
    },
    {
      slug: "factors-of-polynomials",
      code: "3",
      title: "Factors of polynomials",
      summary: html`Remainder and factor theorems, then factorise cubics into linear × quadratic and solve.`,
      points: [
        "Apply the remainder and factor theorems",
        "Factorise polynomials (cubic → linear × quadratic)",
        "Solve cubic equations completely",
      ],
      blocks: [
        {
          heading: "Teacher method: try small integers",
          body: html`<p>Remainder theorem: when \(f(x)\) is divided by \(x-a\), remainder is \(f(a)\). Factor theorem: \(x-a\) is a factor iff \(f(a)=0\).</p>
          <p>For a cubic, test \(x=\pm 1,\pm 2,\ldots\) to find a linear factor, then divide (or compare coefficients) to get a quadratic factor, then factorise or use the formula.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Show \(x-a\) is a factor by evaluating \(f(a)=0\).</li>
            <li>Fully factorise and solve \(f(x)=0\).</li>
            <li>Find an unknown coefficient given a remainder or factor.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Solve \(x^3-2x^2-5x+6=0\).`,
        steps: [
          html`\(f(1)=0\), so \(x-1\) is a factor.`,
          html`Divide: \(x^3-2x^2-5x+6=(x-1)(x^2-x-6)=(x-1)(x-3)(x+2)\).`,
          html`Roots \(x=1,\ 3,\ -2\).`,
        ],
        answer: html`\(x=-2,\ 1,\ 3\).`,
      },
      mistakes: [
        html`Stopping after one root when the cubic has three real roots.`,
        html`Sign errors in algebraic long division.`,
        html`Using \(f(a)\) as the remainder when dividing by \(x+a\) without substituting \(x=-a\).`,
      ],
      practice: [
        html`Find the remainder when \(x^3-4x+1\) is divided by \(x-2\).`,
        html`Factorise \(2x^3+x^2-5x+2\) completely.`,
        html`Given \(x+1\) is a factor of \(x^3+ax^2-x+2\), find \(a\).`,
      ],
    },
    {
      slug: "equations-inequalities-graphs",
      code: "4",
      title: "Equations, inequalities and graphs",
      summary: html`Modulus equations and inequalities (algebraic or graphical), substitutions that create quadratics, and cubic factor graphs with modulus.`,
      points: [
        "Solve modulus equations of the listed linear/quadratic types",
        "Solve modulus inequalities graphically or algebraically",
        "Use substitution to reduce related equations to quadratics",
        "Sketch cubics given as three linear factors, and their moduli",
      ],
      blocks: [
        {
          heading: "Teacher method: cases or graphs",
          body: html`<p>For \(|ax+b|=c\) with \(c\ge 0\): \(ax+b=\pm c\). For \(|A|=|B|\): \(A=\pm B\). For \(|ax+b|=cx+d\), also check the right-hand side is non-negative at each candidate (or sketch).</p>
          <p>Inequalities: \(k|ax+b|\le c\) becomes a closed interval when \(c&gt;0\); compare distances on a number line. Graphical solutions need an accurate sketch with intersections clear.</p>`,
        },
        {
          heading: "Substitution and cubic sketches",
          body: html`<p>Spot the repeated chunk: e.g. \(x^3+x^{-3}\), \((\ln 5x)^2+\ln 5x\), or \(3e^x=12-5e^{-x}\) → multiply by \(e^x\) then let \(u=e^x\). Solve the quadratic in \(u\), then back-substitute and reject impossible values.</p>
          <p>Cubic \(y=(x-a)(x-b)(x-c)\): mark intercepts; for \(y=|f(x)|\) reflect negative parts. Solve \(f(x)\ge d\) etc. from the sketch.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Solve a modulus equation; show both algebraic cases.</li>
            <li>Substitution → quadratic → original variable.</li>
            <li>Sketch a factored cubic / modulus and read an inequality.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Solve \(|2x-1|=|x+4|\).`,
        steps: [
          html`Case 1: \(2x-1=x+4\Rightarrow x=5\).`,
          html`Case 2: \(2x-1=-(x+4)\Rightarrow 2x-1=-x-4\Rightarrow 3x=-3\Rightarrow x=-1\).`,
          html`Both satisfy the original (absolute values match).`,
        ],
        answer: html`\(x=-1\) or \(x=5\).`,
      },
      mistakes: [
        html`Accepting solutions of \(|A|=B\) when \(B&lt;0\).`,
        html`Forgetting to reject \(u\le 0\) when \(u=e^x\) or \(u=\ln(\ldots)\) is undefined.`,
        html`Sketching a cubic without labelling axis intercepts.`,
      ],
      practice: [
        html`Solve \(|3x+2|=5\).`,
        html`Solve \(2(\ln 5x)^2+\ln 5x-6=0\).`,
        html`Sketch \(y=|(x+1)(x-2)(x-4)|\) and solve \(y\le 2\) graphically.`,
      ],
    },
    {
      slug: "simultaneous-equations",
      code: "5",
      title: "Simultaneous equations",
      summary: html`Two unknowns by elimination or substitution — typically one linear with one quadratic, or product-style pairs.`,
      points: [
        "Solve linear–quadratic simultaneous systems",
        "Handle product / reciprocal-style pairs by substitution",
        "Check both equations and discard spurious roots",
      ],
      blocks: [
        {
          heading: "Teacher method: isolate then substitute",
          body: html`<p>From the linear equation, express one variable and substitute into the quadratic. Expand carefully, collect, solve, then find the partner variable. For \(xy=k\) style pairs, substitute \(y=k/x\) (watch \(x=0\)).</p>
          <p>Geometrically you are finding intersection points of a line and a curve (or two curves). Expect zero, one, or two real solutions — link to discriminant when useful.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Line + circle/parabola → substitute → quadratic in one variable.</li>
            <li>Two product relations → reduce to a single quadratic.</li>
            <li>Present all solution pairs \((x,y)\).</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Solve \(y=x+1\) and \(x^2+y^2=25\).`,
        steps: [
          html`Substitute \(y=x+1\): \(x^2+(x+1)^2=25\Rightarrow 2x^2+2x+1=25\).`,
          html`\(2x^2+2x-24=0\Rightarrow x^2+x-12=0\Rightarrow (x+4)(x-3)=0\).`,
          html`\(x=-4\Rightarrow y=-3\); \(x=3\Rightarrow y=4\).`,
        ],
        answer: html`\((-4,-3)\) and \((3,4)\).`,
      },
      mistakes: [
        html`Losing a factor of \(x\) when clearing \(xy=k\).`,
        html`Finding \(x\) but forgetting to find matching \(y\).`,
        html`Not checking solutions in both original equations.`,
      ],
      practice: [
        html`Solve \(y=x+1\) and \(x^2+y^2=25\).`,
        html`Solve \(xy=6\) and \(x+y=5\).`,
        html`Solve \(y=2x\) and \(x^2-xy+y^2=7\).`,
      ],
    },
    {
      slug: "logarithmic-and-exponential-functions",
      code: "6",
      title: "Logarithmic and exponential functions",
      summary: html`Graphs of \(e^x\) and \(\ln x\) (and related forms), laws of logs including change of base, and solving \(a^x=b\).`,
      points: [
        "Sketch \(y=ke^{nx}+a\) and \(y=k\ln(ax+b)\) with asymptotes",
        "Use log laws and change of base",
        "Solve exponential equations \(a^x=b\)",
        "Know \(e^x\) and \(\ln x\) are inverses",
      ],
      blocks: [
        {
          heading: "Teacher method: laws then isolate",
          body: html`<p>Laws: \(\log a+\log b=\log(ab)\), \(\log a-\log b=\log(a/b)\), \(n\log a=\log(a^n)\). Change of base: \(\log_b a=\dfrac{\log_k a}{\log_k b}\). Natural log \(\ln=\log_e\); \(\lg=\log_{10}\).</p>
          <p>To solve \(a^x=b\): take logs, \(x=\dfrac{\log b}{\log a}\), or write as \(e^{x\ln a}\). Graphs: \(y=e^x\) horizontal asymptote \(y=0\); \(y=\ln x\) vertical asymptote \(x=0\). For \(y=k\ln(ax+b)\), asymptote \(ax+b=0\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Compress an expression into a single logarithm.</li>
            <li>Solve \(a^x=b\) exactly or to a given accuracy.</li>
            <li>Sketch an exponential/log graph and state asymptotes.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Write \(3+2\lg p-\lg q\) as a single base-10 logarithm.`,
        steps: [
          html`\(3=\lg 1000\), \(2\lg p=\lg(p^2)\).`,
          html`\(3+2\lg p-\lg q=\lg 1000+\lg(p^2)-\lg q=\lg\dfrac{1000p^2}{q}\).`,
        ],
        answer: html`\(\lg\dfrac{1000p^2}{q}\).`,
      },
      mistakes: [
        html`Writing \(\log(a+b)=\log a+\log b\).`,
        html`Taking \(\ln\) of both sides without restricting the domain.`,
        html`Missing asymptotes on log/exponential sketches.`,
      ],
      practice: [
        html`Solve \(3^x=20\), leaving the answer in log form.`,
        html`Express \(\log_e 5\) in terms of \(\ln\).`,
        html`Sketch \(y=2e^{-x}+1\) and state the asymptote.`,
      ],
    },
    {
      slug: "straight-line-graphs",
      code: "7",
      title: "Straight-line graphs",
      summary: html`Line equations, parallel/perpendicular conditions, midpoint and length, perpendicular bisectors, and transforming relations to linear form to read gradient and intercept.`,
      points: [
        "Use \(y=mx+c\) and other line forms fluently",
        "Apply parallel (\(m_1=m_2\)) and perpendicular (\(m_1m_2=-1\)) conditions",
        "Find midpoint, length, and perpendicular bisector",
        "Linearise \(y=Ax^n\), \(y=Ab^x\), etc., and read unknowns from gradient/intercept",
      ],
      blocks: [
        {
          heading: "Teacher method: gradient is the story",
          body: html`<p>Gradient \(m=\dfrac{y_2-y_1}{x_2-x_1}\). Parallel: equal gradients. Perpendicular: product \(-1\). Midpoint \(\bigl(\dfrac{x_1+x_2}{2},\dfrac{y_1+y_2}{2}\bigr)\); length \(\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\). Perpendicular bisector: through midpoint with gradient \(-1/m\).</p>`,
        },
        {
          heading: "Linearisation",
          body: html`<p>To straight-line form: \(y=Ax^n\Rightarrow \ln y=\ln A+n\ln x\) (plot \(\ln y\) against \(\ln x\)); \(y=Ab^x\Rightarrow \ln y=\ln A+x\ln b\). From a plotted straight line, gradient and intercept recover the unknowns. Reverse: given a linear plot, reconstruct \(y^2=Ax^3+B\), \(e^{2y}=Ax^2+B\), etc.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Find equation of a line given two points or point + gradient.</li>
            <li>Perpendicular bisector of a segment.</li>
            <li>Transform a relation, plot, and find \(A\) and \(n\) (or \(b\)).</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Find the equation of the perpendicular bisector of \(A(1,2)\) and \(B(5,6)\).`,
        steps: [
          html`Midpoint \(M=(3,4)\). Gradient \(AB=1\), so perpendicular gradient \(-1\).`,
          html`Line: \(y-4=-1(x-3)\Rightarrow y=-x+7\).`,
        ],
        answer: html`\(y=-x+7\) (or \(x+y-7=0\)).`,
      },
      mistakes: [
        html`Using \(m_1m_2=1\) for perpendicular instead of \(-1\).`,
        html`Plotting \(y\) against \(x\) when the linear form needs \(\ln y\) against \(\ln x\).`,
        html`Reading intercept as \(A\) when the plot is \(\ln y\) vs \(x\) (intercept is \(\ln A\)).`,
      ],
      practice: [
        html`Show that \(2x-y+1=0\) is perpendicular to \(x+2y-3=0\).`,
        html`Linearise \(y=3\times 2^x\) and state the gradient of \(\ln y\) against \(x\).`,
        html`Find the length and midpoint of the segment joining \((-1,4)\) and \((3,-2)\).`,
      ],
    },
  ],
};
