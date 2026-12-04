const html = String.raw;

module.exports = {
  slug: "topics",
  number: "01",
  code: "Topics",
  title: "Additional Mathematics",
  tone: "moss",
  status: "ready",
  summary:
    "All 14 syllabus topics for Papers 1 and 2 — same content on both papers (non-calculator and calculator).",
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
{
      slug: "coordinate-geometry-of-the-circle",
      code: "8",
      title: "Coordinate geometry of the circle",
      summary: html`Centre–radius and general form, line–circle intersection (chord/tangent/miss), tangent equations without calculus, and two-circle problems including the common chord.`,
      points: [
        "Identify centre and radius from \((x-a)^2+(y-b)^2=r^2\) or \(x^2+y^2+2gx+2fy+c=0\)",
        "Find intersection of a line and a circle; classify tangent/chord/no meet",
        "Find tangent equations (geometry, not calculus)",
        "Solve two-circle intersection / common chord problems",
      ],
      blocks: [
        {
          heading: "Teacher method: complete the square",
          body: html`<p>General form \(x^2+y^2+2gx+2fy+c=0\) → centre \((-g,-f)\), radius \(\sqrt{g^2+f^2-c}\) (formula in List of formulas). Always complete the square if the form is expanded.</p>
          <p>Line into circle: substitute \(y=mx+k\) (or \(x=\ldots\)), get a quadratic in one variable. \(\Delta&gt;0\) chord (two points), \(\Delta=0\) tangent, \(\Delta&lt;0\) no intersection.</p>`,
        },
        {
          heading: "Tangents and two circles",
          body: html`<p>Radius to tangent is perpendicular: gradient of radius \(m_r\), tangent gradient \(-1/m_r\), then point–gradient form at the contact point. Alternatively use the condition that distance from centre to line equals radius.</p>
          <p>Two circles: subtract equations to get the common chord (radical axis). Centres and radii decide intersect / touch / separate.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Read centre and radius; write equation given centre and a point.</li>
            <li>Show a line is a tangent and find the contact point.</li>
            <li>Find common chord or decide how two circles meet.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Find the centre and radius of \(x^2+y^2-6x+4y-12=0\).`,
        steps: [
          html`Complete square: \((x-3)^2+(y+2)^2=12+9+4=25\).`,
          html`Centre \((3,-2)\), radius \(5\).`,
        ],
        answer: html`Centre \((3,-2)\), radius \(5\).`,
      },
      mistakes: [
        html`Writing centre as \((g,f)\) instead of \((-g,-f)\).`,
        html`Using calculus for a tangent when geometry is required.`,
        html`Forgetting that \(\Delta=0\) means exactly one intersection (tangent).`,
      ],
      practice: [
        html`Show that \(y=x+1\) is a tangent to \(x^2+y^2=1\) or find the correct tangent line to a given circle.`,
        html`Find points of intersection of \(x^2+y^2=25\) and \(x+y=7\).`,
        html`Find the equation of the common chord of two intersecting circles.`,
      ],
    },
    {
      slug: "circular-measure",
      code: "9",
      title: "Circular measure",
      summary: html`Radians throughout: arc length and sector area, including compound shapes. Formulas are not given in the paper.`,
      points: [
        "Convert between degrees and radians when needed",
        "Use \(s=r\theta\) and sector area \(\dfrac{1}{2}r^2\theta\) with \(\theta\) in radians",
        "Combine sectors, triangles, and segments in compound diagrams",
      ],
      blocks: [
        {
          heading: "Teacher method: radians only in formulas",
          body: html`<p>Arc length \(s=r\theta\), sector area \(A=\dfrac{1}{2}r^2\theta\), with \(\theta\) in radians. Convert: \(\pi\) rad \(=180^\circ\). Segment area = sector − triangular piece (or \(+\) if major).</p>
          <p>Compound problems: sketch, mark radii and central angles, add/subtract areas or perimeters carefully. Units: leave answers in exact form with \(\pi\) when possible on Paper 1.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Find arc length or sector area from \(r\) and \(\theta\).</li>
            <li>Perimeter of a region made from arcs and chords.</li>
            <li>Shaded area = sector ± triangle.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`A sector has radius \(6\) and angle \(\dfrac{\pi}{3}\). Find the arc length and sector area.`,
        steps: [
          html`Arc \(s=6\cdot\dfrac{\pi}{3}=2\pi\).`,
          html`Area \(A=\dfrac{1}{2}\cdot 36\cdot\dfrac{\pi}{3}=6\pi\).`,
        ],
        answer: html`Arc \(2\pi\), area \(6\pi\).`,
      },
      mistakes: [
        html`Using degree measure inside \(s=r\theta\) without converting.`,
        html`Using \(\dfrac{1}{2}r^2\theta\) with \(\theta\) in degrees.`,
        html`Mixing major and minor sector in a shaded-area question.`,
      ],
      practice: [
        html`Convert \(150^\circ\) to radians and find the arc length on a circle of radius \(4\).`,
        html`Find the area of the segment for \(r=5\), \(\theta=\dfrac{2\pi}{3}\).`,
        html`A shape is a sector minus an isosceles triangle; find its perimeter.`,
      ],
    },
    {
      slug: "trigonometry",
      code: "10",
      title: "Trigonometry",
      summary: html`All six trig functions for any magnitude, amplitude/period and graphs, the three Pythagorean identities, solving equations, and proving identities.`,
      points: [
        "Use \(\sin,\cos,\tan,\sec,\operatorname{cosec},\cot\) for any angle",
        "Read amplitude and period; sketch \(a\sin bx+c\) etc.",
        "Apply \(\sin^2A+\cos^2A=1\), \(\sec^2A=1+\tan^2A\), \(\operatorname{cosec}^2A=1+\cot^2A\)",
        "Solve trig equations on a given domain; prove identities",
      ],
      blocks: [
        {
          heading: "Teacher method: identity → quadratic in one function",
          body: html`<p>Identities are in the List of formulas. Rewrite everything in \(\sin/\cos\) or in \(\tan\) before solving. Example: \(2\sec^2\theta+\tan\theta-3=0\) → use \(\sec^2=1+\tan^2\) → quadratic in \(\tan\theta\).</p>
          <p>Graphs: \(y=a\sin bx+c\) has amplitude \(a\), period \(\dfrac{2\pi}{|b|}\) (radians) or \(\dfrac{360^\circ}{|b|}\). For tan graphs, label asymptotes clearly. Domain may be degrees or radians — match the question.</p>`,
        },
        {
          heading: "Proofs and CAST",
          body: html`<p>Proofs: start from the more complicated side, use the three identities, reach the other side. For equations, find the principal value then use period and CAST (or unit circle) for all solutions in the interval.</p>
          <p>Angles for differentiation/integration later are always in radians; here either unit may appear.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Sketch a trig graph over a stated domain.</li>
            <li>Solve an equation using an identity.</li>
            <li>Prove a given identity in a structured few lines.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Solve \(4\cot\theta=\tan\theta\) for \(0^\circ\le\theta\le 180^\circ\), \(\theta\ne 90^\circ\).`,
        steps: [
          html`\(4\dfrac{\cos\theta}{\sin\theta}=\dfrac{\sin\theta}{\cos\theta}\Rightarrow 4\cos^2\theta=\sin^2\theta\).`,
          html`\(4(1-\sin^2\theta)=\sin^2\theta\Rightarrow 4=5\sin^2\theta\Rightarrow\sin\theta=\pm\dfrac{2}{\sqrt{5}}\).`,
          html`In \([0^\circ,180^\circ]\), \(\sin&gt;0\): \(\theta=\arcsin\dfrac{2}{\sqrt{5}}\) and \(180^\circ-\theta\).`,
        ],
        answer: html`\(\theta=\arcsin\dfrac{2}{\sqrt{5}}\) and \(180^\circ-\arcsin\dfrac{2}{\sqrt{5}}\) (exact/decimal as required).`,
      },
      mistakes: [
        html`Losing solutions by dividing by \(\sin\theta\) or \(\cos\theta\) without checking zeros.`,
        html`Using period \(2\pi\) for \(\tan\) (period is \(\pi\)).`,
        html`Forgetting asymptotes on \(y=a\tan bx+c\).`,
      ],
      practice: [
        html`Prove \(\sin x\tan x+\cos x=\sec x\).`,
        html`Solve \(2\sec^2\theta+\tan\theta-3=0\) for \(0\le\theta\le 2\pi\).`,
        html`State amplitude and period of \(y=3\cos 2x-1\).`,
      ],
    },
    {
      slug: "permutations-and-combinations",
      code: "11",
      title: "Permutations and combinations",
      summary: html`Order matters → permutations; order does not → combinations. Use \(n!\), \({}^nP_r\), \({}^nC_r\). No repetition, no circular arrangements, no mixed P+C in one problem.`,
      points: [
        "Decide permutation vs combination from the wording",
        "Use \(n!\), permutations and combinations of \(n\) taken \(r\)",
        "Solve everyday or algebraic arrangement/selection problems",
      ],
      blocks: [
        {
          heading: "Teacher method: ask “does order matter?”",
          body: html`<p>Permutations: arrangements, passwords, finishing positions → \({}^nP_r=\dfrac{n!}{(n-r)!}\). Combinations: teams, committees, choosing a subset → \({}^nC_r=\dfrac{n!}{r!(n-r)!}\). Remember \(0!=1\).</p>
          <p>Syllabus exclusions: repetition of objects, circular arrangements, and questions that force both P and C in one go — so stay within simple selection/arrangement.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>State whether the problem is P or C and why.</li>
            <li>Evaluate an expression with factorials.</li>
            <li>Word problem → single permutation or combination count.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`How many ways can 5 students be chosen from 12 for a project group?`,
        steps: [
          html`Order does not matter → combination.`,
          html`\({}^{12}C_5=\dfrac{12!}{5!7!}=792\).`,
        ],
        answer: html`\(792\).`,
      },
      mistakes: [
        html`Using permutations when choosing a committee (order irrelevant).`,
        html`Writing \({}^nC_r=\dfrac{n!}{(n-r)!}\) (missing \(r!\)).`,
        html`Treating \(0!\) as \(0\).`,
      ],
      practice: [
        html`In how many ways can 4 books be arranged on a shelf from 9 distinct books?`,
        html`Evaluate \({}^8C_3\) and \({}^8P_3\).`,
        html`A code uses 3 distinct digits from \(0\)–\(9\) in order; how many codes?`,
      ],
    },
    {
      slug: "series",
      code: "12",
      title: "Series",
      summary: html`Binomial expansion for positive integer \(n\), general term, AP/GP formulas, and sum to infinity for convergent geometric series.`,
      points: [
        "Expand \((a+b)^n\) for positive integer \(n\)",
        "Use the general term \(\displaystyle\binom{n}{r}a^{n-r}b^r\)",
        "Work with arithmetic and geometric progressions",
        "Apply \(|r|&lt;1\) and \(S_\infty=\dfrac{a}{1-r}\) for convergent GPs",
      ],
      blocks: [
        {
          heading: "Teacher method: identify AP or GP first",
          body: html`<p>Binomial: formula in List of formulas. General term \(T_{r+1}=\binom{n}{r}a^{n-r}b^r\). For “term independent of \(x\)”, set the power of \(x\) to zero and solve for \(r\).</p>
          <p>AP: \(u_n=a+(n-1)d\), \(S_n=\dfrac{n}{2}[2a+(n-1)d]\). GP: \(u_n=ar^{n-1}\), \(S_n=\dfrac{a(1-r^n)}{1-r}\) (\(r\ne 1\)). Convergence: \(|r|&lt;1\), then \(S_\infty=\dfrac{a}{1-r}\). Explain in words when a GP has no sum to infinity.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Expand and simplify coefficients; find a specific term.</li>
            <li>Find \(n\), \(d\), or \(r\) from given terms/sums in context.</li>
            <li>Decide convergence and evaluate \(S_\infty\).</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Find the term independent of \(x\) in \(\left(x+\dfrac{1}{x}\right)^{10}\).`,
        steps: [
          html`General term \(\binom{10}{r}x^{10-r}\left(\dfrac{1}{x}\right)^r=\binom{10}{r}x^{10-2r}\).`,
          html`Need \(10-2r=0\Rightarrow r=5\).`,
          html`Term \(\binom{10}{5}=252\).`,
        ],
        answer: html`\(252\).`,
      },
      mistakes: [
        html`Using binomial with non-integer \(n\) (not in this syllabus).`,
        html`Claiming \(S_\infty\) exists when \(|r|\ge 1\).`,
        html`Mixing AP and GP formulas.`,
      ],
      practice: [
        html`Expand \((2-x)^5\) fully.`,
        html`An AP has \(a=3\), \(d=4\); find \(S_{20}\).`,
        html`For \(a=5\), \(r=\dfrac{1}{3}\), find \(S_\infty\) and explain why it converges.`,
      ],
    },
    {
      slug: "vectors-in-two-dimensions",
      code: "13",
      title: "Vectors in two dimensions",
      summary: html`Column and \(\mathbf{i},\mathbf{j}\) notation, position and unit vectors, magnitude, addition/scalar multiplication, and velocity/resultant problems including collisions.`,
      points: [
        "Use column, \(\overrightarrow{AB}\), and \(a\mathbf{i}+b\mathbf{j}\) notation correctly",
        "Find magnitude and unit vectors; add/subtract and scale",
        "Solve vector geometry by equating components",
        "Compose/resolve velocities; use velocity to track position and collisions",
      ],
      blocks: [
        {
          heading: "Teacher method: components side by side",
          body: html`<p>Write every vector as \(\begin{pmatrix}x\\y\end{pmatrix}\) or \(x\mathbf{i}+y\mathbf{j}\). Magnitude \(|\mathbf{a}|=\sqrt{x^2+y^2}\). Unit vector \(\hat{\mathbf{a}}=\dfrac{\mathbf{a}}{|\mathbf{a}|}\). Position vector of \(A\) is \(\overrightarrow{OA}\); \(\overrightarrow{AB}=\mathbf{b}-\mathbf{a}\).</p>
          <p>Equate like components when two expressions for the same vector are equal. Resultant = vector sum. Velocity \(\mathbf{v}\) with constant velocity: position \(\mathbf{r}=\mathbf{r}_0+\mathbf{v}t\). Collisions: set positions equal and solve for \(t\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Magnitude / unit vector / resultant of two velocities.</li>
            <li>Geometry: express a point dividing a segment in a ratio.</li>
            <li>Two particles; find if/when they collide.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Find the unit vector in the direction of \(\mathbf{a}=3\mathbf{i}-4\mathbf{j}\).`,
        steps: [
          html`\(|\mathbf{a}|=\sqrt{9+16}=5\).`,
          html`Unit vector \(\dfrac{3}{5}\mathbf{i}-\dfrac{4}{5}\mathbf{j}\).`,
        ],
        answer: html`\(\dfrac{3}{5}\mathbf{i}-\dfrac{4}{5}\mathbf{j}\).`,
      },
      mistakes: [
        html`Writing unit vector as \(\mathbf{a}/a\) with \(a\) a scalar that is not the magnitude.`,
        html`Adding magnitudes instead of adding vectors for a resultant.`,
        html`Forgetting relative position \(\mathbf{r}_B-\mathbf{r}_A\) in geometry.`,
      ],
      practice: [
        html`If \(\overrightarrow{OA}=\begin{pmatrix}2\\5\end{pmatrix}\) and \(\overrightarrow{OB}=\begin{pmatrix}-1\\3\end{pmatrix}\), find \(\overrightarrow{AB}\) and its magnitude.`,
        html`Velocities \(\mathbf{v}_1=\begin{pmatrix}3\\0\end{pmatrix}\), \(\mathbf{v}_2=\begin{pmatrix}0\\4\end{pmatrix}\); find the resultant speed.`,
        html`Particle at \(\begin{pmatrix}0\\0\end{pmatrix}\) with velocity \(\begin{pmatrix}2\\1\end{pmatrix}\); write position at time \(t\).`,
      ],
    },
    {
      slug: "calculus",
      code: "14",
      title: "Calculus",
      summary: html`Differentiation (chain, product, quotient) of standard functions, tangents/normals, stationary points, rates and maxima/minima, integration of the listed forms, plane areas, and straight-line kinematics with graphs.`,
      points: [
        "Differentiate \(x^n\), trig, \(e^x\), \(\ln x\) with chain/product/quotient",
        "Find tangents, normals, and stationary points (no inflexions)",
        "Apply rates of change, small increments, and max/min problems",
        "Integrate the listed forms; evaluate areas; link \(s,v,a\) and motion graphs",
      ],
      blocks: [
        {
          heading: "Teacher method: differentiate with radians",
          body: html`<p>No calculus formulas are printed. Know \(\dfrac{d}{dx}(x^n)=nx^{n-1}\), \(\sin x\to\cos x\), \(\cos x\to-\sin x\), \(\tan x\to\sec^2 x\), \(e^x\to e^x\), \(\ln x\to\dfrac{1}{x}\), plus constant multiples, sums, chain, product, and quotient rules. Trig derivatives always use radians.</p>
          <p>Stationary points: \(f'(x)=0\). Discriminate max/min with first-derivative sign change or \(f''(x)\). Justify fully. Tangents/normals: gradient \(m=f'(x_0)\), normal \(-1/m\).</p>`,
        },
        {
          heading: "Integration, area, kinematics",
          body: html`<p>Integrate powers of \(x\) (including \(\dfrac{1}{x}\) and \(\dfrac{1}{ax+b}\)), \((ax+b)^n\), \(\sin(ax+b)\), \(\cos(ax+b)\), \(\sec^2(ax+b)\), \(e^{ax+b}\). Indefinite integrals need \(+C\). Definite integrals give area between curve and line, between curves, or a sum of regions.</p>
          <p>Kinematics: \(v=\dfrac{ds}{dt}\), \(a=\dfrac{dv}{dt}=\dfrac{d^2s}{dt^2}\). Integrate to reverse. Sketch and use \(s\)–\(t\), distance–time, \(v\)–\(t\), speed–time, \(a\)–\(t\) graphs for \(0\le t\le T\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Differentiate a composite/product/quotient; find tangent or stationary point.</li>
            <li>Max/min word problem with justification.</li>
            <li>Integrate and find an area; or given \(v(t)\), find \(a\) or \(s\).</li>
          </ol>`,
        },
        {
          heading: "Checklist",
          body: html`<ul>
            <li>\(+C\) on every indefinite integral.</li>
            <li>Radians for any trig calculus.</li>
            <li>No points of inflexion required.</li>
            <li>Speed is \(|v|\); distance travelled is not always \(|s|\).</li>
          </ul>`,
        },
      ],
      example: {
        prompt: html`Differentiate \(y=(3x^2+1)^4\).`,
        steps: [
          html`Chain rule: let \(u=3x^2+1\), \(y=u^4\).`,
          html`\(\dfrac{dy}{dx}=4u^3\cdot 6x=24x(3x^2+1)^3\).`,
        ],
        answer: html`\(24x(3x^2+1)^3\).`,
      },
      mistakes: [
        html`Omitting \(+C\).`,
        html`Using degrees inside \(\dfrac{d}{dx}(\sin x)\).`,
        html`Calling a stationary point a max without the second-derivative or sign test.`,
      ],
      practice: [
        html`Find the equation of the tangent to \(y=x^3-3x\) at \(x=2\).`,
        html`Evaluate \(\displaystyle\int_0^{\pi/2}\cos 2x\,dx\).`,
        html`Given \(v=3t^2-30t+72\), find acceleration at \(t=2\).`,
      ],
    },
  ],
};
