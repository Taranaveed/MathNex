const html = String.raw;

module.exports = {
  slug: "pure-mathematics-1",
  number: "01",
  code: "P1",
  title: "Pure Mathematics 1",
  tone: "moss",
  status: "ready",
  summary:
    "Quadratics, functions, coordinate geometry, circular measure, trigonometry, series, differentiation, and integration.",
  topics: [
    {
      slug: "quadratics",
      code: "1.1",
      title: "Quadratics",
      summary: html`Quadratics are about structure: vertex form for shape, discriminant for root type, and sign charts for inequalities.`,
      points: [
        "Convert between standard and completed-square forms",
        "Use discriminant conditions to control number of roots",
        "Solve equations and inequalities with graph logic",
        "Read turning point, axis of symmetry, and intercepts quickly",
      ],
      blocks: [
        {
          heading: "Teacher method: shape first, algebra second",
          body: html`<p>When you see \(ax^2+bx+c\), ask immediately: does it open up or down, and where is the axis? Completing the square gives both:</p>
          <p>\[ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2+\left(c-\frac{b^2}{4a}\right).\]</p>
          <p>Axis \(x=-\dfrac{b}{2a}\). Turning point \(\bigl(-\dfrac{b}{2a},\,c-\dfrac{b^2}{4a}\bigr)\). If \(a&gt;0\), it is a minimum; if \(a&lt;0\), it is a maximum.</p>`,
        },
        {
          heading: "Discriminant as a decision tool",
          body: html`<p>For \(ax^2+bx+c=0\), \(\Delta=b^2-4ac\):</p>
          <ul>
            <li>\(\Delta&gt;0\): two distinct real roots</li>
            <li>\(\Delta=0\): one repeated real root</li>
            <li>\(\Delta&lt;0\): no real roots</li>
          </ul>
          <p>In parameter questions, convert the wording directly to a discriminant inequality.</p>`,
        },
        {
          heading: "Inequalities with interval logic",
          body: html`<p>To solve \(f(x)&gt;0\) or \(f(x)\ge 0\), find roots, sketch sign by intervals, and include/exclude endpoints correctly. Never divide both sides by a quadratic expression.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<p>Most P1 questions are one of these:</p>
          <ol>
            <li>Find values of \(k\) for which roots are distinct/equal/not real.</li>
            <li>Find minimum/maximum and range using completed-square form.</li>
            <li>Solve quadratic inequalities and present interval answers cleanly.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Find the set of values of \(k\) for which \(x^2-(k+1)x+k=0\) has two distinct real roots.`,
        steps: [
          html`Use condition for two distinct roots: \(\Delta&gt;0\).`,
          html`\(\Delta=(k+1)^2-4k=k^2-2k+1=(k-1)^2\).`,
          html`Need \((k-1)^2&gt;0\), which is true for all real \(k\) except \(k=1\).`,
        ],
        answer: html`\(k\in\mathbb{R},\ k\ne 1\).`,
      },
      mistakes: [
        html`Using \(\Delta\ge 0\) when the question says <em>distinct</em> roots.`,
        html`Forgetting to reverse inequality when dividing by a negative in a discriminant simplification.`,
        html`Giving one interval where two separate intervals are required.`,
      ],
      practice: [
        html`Write \(3x^2-12x+17\) in completed-square form and state its minimum value.`,
        html`Solve \(2x^2-7x+3\le 0\).`,
        html`Find \(k\) such that \(x^2+2(k-1)x+k=0\) has no real roots.`,
      ],
    },
    {
      slug: "functions",
      code: "1.2",
      title: "Functions",
      summary: html`P1 functions are about precision: domain, range, valid composition, inverse existence, and exact graph transformations.`,
      points: [
        "Function, domain, range, one-one, inverse, and composition",
        "Determine range in simple cases and check whether composites are valid",
        "Find inverses of one-one functions and connect to symmetry in \(y=x\)",
        "Use and describe transformations with correct Cambridge terms",
      ],
      blocks: [
        {
          heading: "Domain and range discipline",
          body: html`<p>State the domain before calculation. Range depends on domain restrictions. For quadratics, use turning points; for rational functions, use asymptotic behavior and restrictions.</p>`,
        },
        {
          heading: "Composition requires compatibility",
          body: html`<p>\(gf\) exists only when every output of \(f\) lies in the domain of \(g\). Write this condition explicitly; it is often where method marks are awarded.</p>`,
        },
        {
          heading: "One-one and inverse",
          body: html`<p>A one-one function has a unique output for each output value (horizontal line test). To find \(f^{-1}\): set \(y=f(x)\), solve for \(x\), then swap letters. Domain/range swap between \(f\) and \(f^{-1}\).</p>`,
        },
        {
          heading: "Transformations and language",
          body: html`<ul>
            <li>\(y=f(x)+a\): translation by \((0,a)\)</li>
            <li>\(y=f(x+a)\): translation by \((-a,0)\)</li>
            <li>\(y=af(x)\): stretch parallel to \(y\)-axis by factor \(a\)</li>
            <li>\(y=f(ax)\): stretch parallel to \(x\)-axis by factor \(1/a\)</li>
          </ul>
          <p>Inside first, outside second.</p>`,
        },
      ],
      example: {
        prompt: html`Given \(h(x)=\dfrac{2x+3}{x-4}\) for \(x&gt;4\), find \(h^{-1}\) and the domain of \(h^{-1}\).`,
        steps: [
          html`Set \(y=\dfrac{2x+3}{x-4}\). Then \(yx-4y=2x+3\Rightarrow x(y-2)=4y+3\Rightarrow x=\dfrac{4y+3}{y-2}\).`,
          html`So \(h^{-1}(x)=\dfrac{4x+3}{x-2}\).`,
          html`For \(x&gt;4\), \(h(x)&lt;2\), so range of \(h\) is \(( -\infty,2)\).`,
          html`Hence domain of \(h^{-1}\) is \(x&lt;2\).`,
        ],
        answer: html`\(h^{-1}(x)=\dfrac{4x+3}{x-2}\), domain \(x&lt;2\).`,
      },
      mistakes: [
        html`Building \(gf\) without checking range\((f)\subseteq\)domain\((g)\).`,
        html`Claiming \(y=f(x+a)\) shifts right by \(a\) (it shifts left).`,
        html`Forgetting to state restricted domain when finding inverse of a many-one function.`,
      ],
      practice: [
        html`Find the range of \(f(x)=x^2-6x+13\), \(x\in\mathbb{R}\).`,
        html`Given \(f(x)=2x-5\), \(g(x)=x^2+1\), find \(fg(x)\) and \(gf(x)\).`,
        html`Describe transformation from \(y=f(x)\) to \(y=-3f(2x-4)+1\).`,
      ],
    },
    {
      slug: "coordinate-geometry",
      code: "1.3",
      title: "Coordinate geometry",
      summary: html`Coordinate geometry in P1 is algebraic geometry: clean form conversion, then substitutions and discriminants.`,
      points: [
        "Straight-line equations from points and gradients",
        "Distance, midpoint, and parallel/perpendicular conditions",
        "Circle forms and centre-radius extraction",
        "Line-circle and line-curve intersection analysis",
      ],
      blocks: [
        {
          heading: "Straight-line core toolkit",
          body: html`<p>Gradient \(m=\dfrac{y_2-y_1}{x_2-x_1}\), midpoint \(\left(\dfrac{x_1+x_2}{2},\dfrac{y_1+y_2}{2}\right)\), distance \(\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\). Parallel lines share gradient; perpendicular gradients satisfy \(m_1m_2=-1\).</p>`,
        },
        {
          heading: "Circle conversion and interpretation",
          body: html`<p>\((x-a)^2+(y-b)^2=r^2\) is most useful for geometry. From \(x^2+y^2+2gx+2fy+c=0\), centre is \((-g,-f)\), radius is \(\sqrt{g^2+f^2-c}\).</p>`,
        },
        {
          heading: "Intersections with parameters",
          body: html`<p>Substitute line into curve and reduce to one-variable quadratic. Use discriminant to decide two intersections / tangent / no intersection. This is a standard A Level technique.</p>`,
        },
        {
          heading: "No implicit differentiation in P1",
          body: html`<p>Stay with algebra and geometry properties: tangent perpendicular to radius, symmetry, and known angle/chord facts.</p>`,
        },
      ],
      example: {
        prompt: html`The circle \(x^2+y^2-4x+6y-12=0\) and line \(y=x+k\) intersect at two points. Find \(k\).`,
        steps: [
          html`Complete square: \((x-2)^2+(y+3)^2=25\).`,
          html`Substitute \(y=x+k\): \(2x^2+(2k+2)x+(k^2+6k-12)=0\).`,
          html`Need \(\Delta&gt;0\): \((2k+2)^2-8(k^2+6k-12)&gt;0\Rightarrow k^2+10k-25&lt;0\).`,
          html`Roots are \(-5\pm5\sqrt2\), so inequality holds between roots.`,
        ],
        answer: html`\(-5-5\sqrt2&lt;k&lt;-5+5\sqrt2\).`,
      },
      mistakes: [
        html`Using radius formula \(\sqrt{g^2+f^2+c}\) instead of \(\sqrt{g^2+f^2-c}\).`,
        html`Incorrect perpendicular condition \(m_1m_2=1\).`,
        html`Losing inequality direction after dividing by a negative coefficient.`,
      ],
      practice: [
        html`Find equation of line through \((2,-1)\) perpendicular to \(3x+2y-7=0\).`,
        html`Find centre and radius of \(x^2+y^2-6x+4y-3=0\).`,
        html`Determine values of \(p\) for which line \(y=2x+p\) is tangent to \(x^2+y^2=20\).`,
      ],
    },
    {
      slug: "circular-measure",
      code: "1.4",
      title: "Circular measure",
      summary: html`Circular measure is mostly unit discipline: radians for formulas, then combine sector and triangle geometry accurately.`,
      points: [
        "Radian definition and degree-radian conversion",
        "Arc length and sector area formulas",
        "Segment area via sector minus triangle",
        "Mixed geometry in sectors and triangles",
      ],
      blocks: [
        {
          heading: "Radians first",
          body: html`<p>Formulas \(s=r\theta\) and \(A=\dfrac12 r^2\theta\) require \(\theta\) in radians. Convert early and keep exact \(\pi\)-forms unless decimal is requested.</p>`,
        },
        {
          heading: "Sector, segment, triangle",
          body: html`<p>Minor segment area = sector area \(-\) triangle area. Triangle with two radii and included angle \(\theta\): \(\dfrac12 r^2\sin\theta\).</p>`,
        },
        {
          heading: "Typical exam structure",
          body: html`<p>P1 often combines arc length, central angle, and one trig area step in the same question. Keep units (cm, cm\(^2\)) and formula labels visible.</p>`,
        },
      ],
      example: {
        prompt: html`A sector has radius \(6\) cm and angle \(1.2\) rad. Find arc length and area.`,
        steps: [
          html`Arc: \(s=r\theta=6(1.2)=7.2\) cm.`,
          html`Area: \(A=\dfrac12 r^2\theta=\dfrac12(36)(1.2)=21.6\) cm\(^2\).`,
        ],
        answer: html`\(s=7.2\) cm, \(A=21.6\) cm\(^2\).`,
      },
      mistakes: [
        html`Using degree angles directly in radian formulas.`,
        html`Confusing \(\dfrac12 r^2\theta\) with \(\dfrac12 r^2\sin\theta\).`,
        html`Dropping units in final answers.`,
      ],
      practice: [
        html`Convert \(210^\circ\) to radians in simplest \(\pi\)-form.`,
        html`Find area of minor segment for \(r=8\), \(\theta=\frac{\pi}{4}\).`,
        html`A sector has area \(18\) cm\(^2\) and radius \(3\) cm. Find \(\theta\).`,
      ],
    },
    {
      slug: "trigonometry",
      code: "1.5",
      title: "Trigonometry",
      summary: html`P1 trigonometry is graph fluency, exact values, key identities, and complete solution sets over a stated interval.`,
      points: [
        "Graphs of sine, cosine, tangent (degrees or radians)",
        "Exact values at 30, 45, 60 and related angles",
        "Principal inverse trig values",
        "Use of \(\tan\theta=\sin\theta/\cos\theta\) and \(\sin^2\theta+\cos^2\theta=1\)",
        "Solve equations in specified intervals",
      ],
      blocks: [
        {
          heading: "Graphs and transformed shapes",
          body: html`<p>Know amplitude, period, phase shift, and vertical shift by inspection. For tangent, remember asymptotes move under shifts and stretches.</p>`,
        },
        {
          heading: "Exact-value control",
          body: html`<p>Memorize base angles and build related angles with symmetry/CAST. This avoids rounding drift and keeps identity proofs clean.</p>`,
        },
        {
          heading: "Identity workflow",
          body: html`<p>Convert to \(\sin\) and \(\cos\), simplify, then recast if needed. For equations, isolate one trig function before inverse trig step.</p>`,
        },
        {
          heading: "Interval solutions only",
          body: html`<p>P1 asks for all solutions in a given interval, not general solutions. List them in ascending order and check each one satisfies the original equation.</p>`,
        },
      ],
      example: {
        prompt: html`Solve \(3\sin x+2=0\) for \(-\pi\le x\le\pi\).`,
        steps: [
          html`\(\sin x=-\dfrac23\). Let \(\alpha=\sin^{-1}(\frac23)\approx0.7297\).`,
          html`Sine is negative in quadrants III and IV, so in the target interval values are \(x=-\alpha\) and \(x=-\pi+\alpha\).`,
          html`Numerically: \(x\approx-0.730\), \(x\approx-2.412\).`,
        ],
        answer: html`\(x=-\sin^{-1}(2/3)\) and \(x=-\pi+\sin^{-1}(2/3)\).`,
      },
      mistakes: [
        html`Keeping only the principal inverse-trig value and missing second solution.`,
        html`Mixing degrees and radians within one question.`,
        html`Using \(\sin^2\theta+\cos^2\theta=1\) incorrectly as \(\sin\theta+\cos\theta=1\).`,
      ],
      practice: [
        html`Sketch \(y=2\sin(x-\pi/3)\) on \([0,2\pi]\).`,
        html`Prove \(\dfrac{1-\cos^2\theta}{\cos^2\theta}=\tan^2\theta\).`,
        html`Solve \(\cos 2x=\frac12\) for \(0^\circ\le x\le180^\circ\).`,
      ],
    },
    {
      slug: "series",
      code: "1.6",
      title: "Series",
      summary: html`Series combines binomial expansion with AP and GP fluency, including convergence and sum to infinity.`,
      points: [
        "Expand \((a+b)^n\), \(n\in\mathbb{Z}^+\)",
        "Use \(\binom{n}{r}\), factorial notation",
        "AP formulas for term and sum",
        "GP formulas, convergence test \(|r|&lt;1\), sum to infinity",
      ],
      blocks: [
        {
          heading: "Binomial expansion",
          body: html`<p>\[(a+b)^n=\sum_{r=0}^{n}\binom{n}{r}a^{n-r}b^r.\]</p>
          <p>Write middle terms carefully and control signs, especially when \(b\) is negative.</p>`,
        },
        {
          heading: "Arithmetic progression",
          body: html`<p>\(u_n=a+(n-1)d\), \(S_n=\frac n2[2a+(n-1)d]\). Condition for \(a,b,c\) in AP: \(2b=a+c\).</p>`,
        },
        {
          heading: "Geometric progression",
          body: html`<p>\(u_n=ar^{n-1}\), \(S_n=\dfrac{a(1-r^n)}{1-r}\), \(S_\infty=\dfrac{a}{1-r}\) if \(|r|&lt;1\).</p>`,
        },
      ],
      example: {
        prompt: html`The first term of a GP is \(5\), common ratio \(\frac25\). Find \(S_\infty\), and least \(n\) such that \(S_n&gt;8\).`,
        steps: [
          html`\(|r|&lt;1\), so \(S_\infty=\dfrac{5}{1-2/5}=\dfrac{25}{3}\).`,
          html`\(S_n=\dfrac{5(1-(2/5)^n)}{1-2/5}=\dfrac{25}{3}(1-(2/5)^n)\).`,
          html`\(\dfrac{25}{3}(1-(2/5)^n)&gt;8\Rightarrow (2/5)^n&lt;1/25\).`,
          html`Taking logs gives \(n&gt;\dfrac{\ln(1/25)}{\ln(2/5)}\approx3.51\), so least \(n=4\).`,
        ],
        answer: html`\(S_\infty=\dfrac{25}{3}\), least \(n=4\).`,
      },
      mistakes: [
        html`Applying \(S_\infty\) when \(|r|\ge1\).`,
        html`Dropping \((n-r)!\) in \(\binom{n}{r}\).`,
        html`Using AP formulas in GP settings (or vice versa).`,
      ],
      practice: [
        html`Expand \((1-2x)^5\).`,
        html`Given AP with \(a=11\), \(d=-2\), find \(S_{15}\).`,
        html`A GP has first term \(9\), sum to infinity \(12\). Find \(r\).`,
      ],
    },
    {
      slug: "differentiation",
      code: "1.7",
      title: "Differentiation",
      summary: html`Differentiation in P1 is accurate rule use plus interpretation: gradients, tangents, normals, rates, and stationary behavior.`,
      points: [
        "Derivative notation and geometric meaning",
        "Power rule, chain rule, and linearity",
        "Tangents, normals, monotonicity, connected rates",
        "Stationary points and second-derivative classification",
      ],
      blocks: [
        {
          heading: "Core derivative rules",
          body: html`<p>Differentiate \(x^n\) for rational \(n\): \(\dfrac d{dx}(x^n)=nx^{n-1}\). For composites, chain rule is essential.</p>
          <p>Formal first-principles derivations are not required in P1, but geometric meaning as gradient of tangent is required.</p>`,
        },
        {
          heading: "Tangents, normals, and rates",
          body: html`<p>Tangent gradient at \(x=a\) is \(f'(a)\); normal gradient is \(-1/f'(a)\) if defined. For linked variables, use differentiation with respect to time.</p>`,
        },
        {
          heading: "Stationary point routine",
          body: html`<p>Step 1: solve \(f'(x)=0\). Step 2: find \(y\)-values. Step 3: classify using \(f''\) or sign change of \(f'\).</p>`,
        },
      ],
      example: {
        prompt: html`For \(y=x^3-3x^2-9x+1\), find stationary points and their nature.`,
        steps: [
          html`\(y'=3x^2-6x-9=3(x-3)(x+1)\Rightarrow x=3,-1\).`,
          html`Coordinates: \((3,-26)\), \((-1,6)\).`,
          html`\(y''=6x-6\). At \(x=3\), \(y''&gt;0\): local minimum. At \(x=-1\), \(y''&lt;0\): local maximum.`,
        ],
        answer: html`Local max at \((-1,6)\), local min at \((3,-26)\).`,
      },
      mistakes: [
        html`Missing chain-rule inner derivative.`,
        html`Giving only \(x\)-coordinates for stationary points.`,
        html`Using tangent gradient for normal without taking negative reciprocal.`,
      ],
      practice: [
        html`Differentiate \(y=(4x-1)^{3/2}\).`,
        html`Find equation of normal to \(y=x^2+2x\) at \(x=1\).`,
        html`If \(A=\pi r^2\) and \(dr/dt=0.3\), find \(dA/dt\) at \(r=4\).`,
      ],
    },
    {
      slug: "integration",
      code: "1.8",
      title: "Integration",
      summary: html`Integration in P1 combines anti-differentiation with area and volume setup using correct bounds and signs.`,
      points: [
        "Integrate \((ax+b)^n\), \(n\ne-1\)",
        "Use a point condition to determine constant of integration",
        "Evaluate definite and simple improper integrals",
        "Find area between curves and volumes of revolution",
      ],
      blocks: [
        {
          heading: "Indefinite integration and constants",
          body: html`<p>\[\int(ax+b)^n\,dx=\frac{(ax+b)^{n+1}}{a(n+1)}+C,\quad n\ne-1.\]</p>
          <p>Always include \(+C\) for indefinite integrals; use given points to determine its value.</p>`,
        },
        {
          heading: "Definite integrals and signed area",
          body: html`<p>\(\int_a^b f(x)dx=F(b)-F(a)\). If geometry asks area, take absolute contributions where curve is below axis.</p>`,
        },
        {
          heading: "Volumes of revolution",
          body: html`<p>About \(x\)-axis: \(V=\pi\int_a^b y^2dx\). Use outer-minus-inner if there is a gap from axis.</p>`,
        },
        {
          heading: "Teacher routine",
          body: html`<p>Sketch first, find intersection bounds, choose correct top/bottom or outer/inner expression, then integrate with clear limits.</p>`,
        },
      ],
      example: {
        prompt: html`Given \(dy/dx=2x+1\) and curve passes through \((1,-2)\), find curve equation and area between curve and \(x\)-axis for \(0\le x\le1\).`,
        steps: [
          html`Integrate: \(y=x^2+x+C\).`,
          html`Use \((1,-2)\): \(-2=1+1+C\Rightarrow C=-4\), so \(y=x^2+x-4\).`,
          html`On \([0,1]\), \(y&lt;0\), so area is absolute value of integral: \(\left|\int_0^1(x^2+x-4)dx\right|\).`,
          html`\(=\left|\left[\frac{x^3}{3}+\frac{x^2}{2}-4x\right]_0^1\right|=\left|\frac13+\frac12-4\right|=\frac{19}{6}.\)`,
        ],
        answer: html`Curve: \(y=x^2+x-4\). Area: \(\frac{19}{6}\).`,
      },
      mistakes: [
        html`Forgetting division by inner linear coefficient in \(\int(ax+b)^n dx\).`,
        html`Dropping \(+C\) in indefinite integration before applying a point condition.`,
        html`Using \(\pi\int y\,dx\) instead of \(\pi\int y^2\,dx\) for volumes.`,
      ],
      practice: [
        html`Find \(\int(3x+2)^4dx\).`,
        html`Evaluate \(\int_1^9 x^{-1/2}dx\).`,
        html`Find volume when region under \(y=x^2\), \(0\le x\le2\), is rotated about \(x\)-axis.`,
      ],
    },
  ],
};
