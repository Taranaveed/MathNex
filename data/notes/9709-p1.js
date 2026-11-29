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
      summary: html`Complete the square, read the discriminant, and turn inequalities into careful sketches of the parabola.`,
      points: [
        "Completing the square and the vertex form",
        "The discriminant and the nature of the roots",
        "Solving quadratic equations and inequalities",
        "Sketching \(y=ax^2+bx+c\) and reading information from it",
      ],
      blocks: [
        {
          heading: "Completing the square",
          body: html`<p>Write \(ax^2+bx+c\) as \(a\bigl(x+\dfrac{b}{2a}\bigr)^2+k\). The completed-square form shows the turning point \(\bigl(-\dfrac{b}{2a},\,k\bigr)\) at once, and it is the cleanest route into the range of a quadratic function.</p>
          <p>Example: \(x^2-6x+10=(x-3)^2+1\), so the minimum value is \(1\) at \(x=3\).</p>`,
        },
        {
          heading: "The discriminant",
          body: html`<p>For \(ax^2+bx+c=0\), \(\Delta=b^2-4ac\).</p>
          <ul>
            <li>\(\Delta>0\): two distinct real roots</li>
            <li>\(\Delta=0\): one repeated real root (the line or curve touches)</li>
            <li>\(\Delta&lt;0\): no real roots</li>
          </ul>
          <p>Use \(\Delta\) when a question asks for values of \(k\) that make an equation have real roots, equal roots, or none.</p>`,
        },
        {
          heading: "Quadratic inequalities",
          body: html`<p>Solve \(ax^2+bx+c&gt;0\) (or \(\ge\), \(&lt;\), \(\le\)) by finding the roots, sketching the parabola, and reading where it sits above or below the \(x\)-axis. Do not “divide by a quadratic” — the inequality direction and the intervals both matter.</p>`,
        },
      ],
      example: {
        prompt: html`Find the set of values of \(k\) for which \(x^2-(k+1)x+k=0\) has two distinct real roots.`,
        steps: [
          html`Discriminant \(\Delta=(k+1)^2-4k=k^2+2k+1-4k=k^2-2k+1=(k-1)^2\).`,
          html`Need \(\Delta&gt;0\), so \((k-1)^2&gt;0\).`,
          html`This fails only when \(k=1\). For every other real \(k\) there are two distinct roots.`,
        ],
        answer: html`\(k\in\mathbb{R},\ k\neq 1\).`,
      },
      mistakes: [
        html`Forgetting that a repeated root means \(\Delta=0\), not \(\Delta&gt;0\).`,
        html`Completing the square for \(ax^2+\ldots\) without factoring \(a\) out first.`,
        html`Writing the solution of a quadratic inequality as a single interval when the parabola is above the axis on two separate rays.`,
      ],
      practice: [
        html`Express \(2x^2-8x+11\) in completed-square form and state its minimum value.`,
        html`Solve \(x^2-5x+6&lt;0\).`,
        html`Find \(k\) so that \(kx^2+2x+k=0\) has equal roots.`,
      ],
    },
    {
      slug: "functions",
      code: "1.2",
      title: "Functions",
      summary: html`Domain, range, one-one maps, inverses, composition, and the graph transformations Cambridge expects by name.`,
      points: [
        "Function, domain, range, one-one, inverse, and composition",
        "Finding the range in simple cases and forming \(gf\)",
        "Inverses of one-one functions and the mirror line \(y=x\)",
        "Transformations: \(y=f(x)+a\), \(y=f(x+a)\), \(y=af(x)\), \(y=f(ax)\)",
      ],
      blocks: [
        {
          heading: "Domain, range, and composition",
          body: html`<p>A function assigns exactly one output to each input in its domain. The range is the set of outputs that actually occur. A composite \(gf\) is defined only when the range of \(f\) sits inside the domain of \(g\).</p>
          <p>Example: if \(f:x\mapsto\dfrac{1}{x}\) for \(x\ge 1\) and \(g:x\mapsto x^2+1\) for \(x\in\mathbb{R}\), then \(gf\) is fine because every value of \(f\) is positive and therefore in the domain of \(g\).</p>`,
        },
        {
          heading: "One-one and inverses",
          body: html`<p>A function is one-one if different inputs give different outputs (a horizontal line meets the graph at most once). Restrict the domain if you need a one-one piece of a many-one curve, such as \(y=x^2\) on \(x\ge 0\).</p>
          <p>To find \(f^{-1}\), set \(y=f(x)\), solve for \(x\), then swap the letters. The graphs of \(y=f(x)\) and \(y=f^{-1}(x)\) are reflections in \(y=x\).</p>`,
        },
        {
          heading: "Transformations",
          body: html`<p>Describe each change with the Cambridge wording:</p>
          <ul>
            <li>\(y=f(x)+a\): translation by \(\begin{pmatrix}0\\a\end{pmatrix}\)</li>
            <li>\(y=f(x+a)\): translation by \(\begin{pmatrix}-a\\0\end{pmatrix}\)</li>
            <li>\(y=af(x)\): stretch parallel to the \(y\)-axis, scale factor \(a\) (a negative \(a\) also reflects in the \(x\)-axis)</li>
            <li>\(y=f(ax)\): stretch parallel to the \(x\)-axis, scale factor \(\dfrac{1}{a}\)</li>
          </ul>
          <p>Combine them in the order the algebra forces — inside the function first for \(x\)-changes, then outside for \(y\)-changes.</p>`,
        },
      ],
      example: {
        prompt: html`\(h:x\mapsto\dfrac{2x+3}{x-4}\) for \(x&gt;4\). Show that \(h\) is one-one, find \(h^{-1}\), and state its domain.`,
        steps: [
          html`Solve \(y=\dfrac{2x+3}{x-4}\): \(y(x-4)=2x+3\Rightarrow yx-2x=3+4y\Rightarrow x(y-2)=4y+3\Rightarrow x=\dfrac{4y+3}{y-2}\).`,
          html`So \(h^{-1}:x\mapsto\dfrac{4x+3}{x-2}\).`,
          html`Range of \(h\): as \(x\to 4^+\), \(h\to-\infty\); as \(x\to\infty\), \(h\to 2\). For \(x&gt;4\), \(h(x)&lt;2\), so range is \(y&lt;2\).`,
          html`Domain of \(h^{-1}\) is that range: \(x&lt;2\). A unique inverse exists, so \(h\) is one-one on its domain.`,
        ],
        answer: html`\(h^{-1}(x)=\dfrac{4x+3}{x-2}\) for \(x&lt;2\).`,
      },
      mistakes: [
        html`Forming \(gf\) when some outputs of \(f\) lie outside the domain of \(g\).`,
        html`Saying \(y=f(x+a)\) is a translation by \(+a\) in \(x\) — it is by \(-a\).`,
        html`Forgetting to restrict the domain before claiming an inverse for \(y=x^2\) or \(y=\sin x\).`,
      ],
      practice: [
        html`Find the range of \(f:x\mapsto x^2-4x+7\) for \(x\in\mathbb{R}\).`,
        html`Given \(f(x)=3x-1\) and \(g(x)=x^2\), find \(fg(x)\) and \(gf(x)\).`,
        html`Describe fully the transformation that maps \(y=x^2\) to \(y=2(x-3)^2+1\).`,
      ],
    },
    {
      slug: "coordinate-geometry",
      code: "1.3",
      title: "Coordinate geometry",
      summary: html`Lines in every standard form, circles from centre-radius or expanded equations, and intersections that turn into discriminants.`,
      points: [
        "Equation of a line from two points or a point and a gradient",
        "Forms \(y=mx+c\), \(y-y_1=m(x-x_1)\), \(ax+by+c=0\)",
        "Circle \((x-a)^2+(y-b)^2=r^2\) and \(x^2+y^2+2gx+2fy+c=0\)",
        "Tangents, chords, and intersections of lines with curves",
      ],
      blocks: [
        {
          heading: "Straight lines",
          body: html`<p>Gradient \(m=\dfrac{y_2-y_1}{x_2-x_1}\). Midpoint \(\bigl(\dfrac{x_1+x_2}{2},\dfrac{y_1+y_2}{2}\bigr)\). Distance \(\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\).</p>
          <p>Parallel lines share \(m\). Perpendicular lines satisfy \(m_1m_2=-1\).</p>`,
        },
        {
          heading: "Circles",
          body: html`<p>Centre \((a,b)\) and radius \(r\) give \((x-a)^2+(y-b)^2=r^2\). Expanding gives \(x^2+y^2+2gx+2fy+c=0\) with centre \((-g,-f)\) and radius \(\sqrt{g^2+f^2-c}\).</p>
          <p>Useful geometry without calculus: a tangent is perpendicular to the radius; the angle in a semicircle is a right angle; the perpendicular from the centre to a chord bisects the chord.</p>`,
        },
        {
          heading: "Intersections",
          body: html`<p>Substitute the line into the circle (or quadratic curve). The resulting quadratic in one variable has discriminant that decides intersect / touch / miss. Cambridge often asks for the set of \(k\) for which \(y=x+k\) meets a given curve.</p>
          <p>Implicit differentiation is <strong>not</strong> in P1 — stay algebraic.</p>`,
        },
      ],
      example: {
        prompt: html`The circle \(x^2+y^2-4x+6y-12=0\) and the line \(y=x+k\) intersect at two distinct points. Find the set of values of \(k\).`,
        steps: [
          html`Complete the square: \((x-2)^2+(y+3)^2=25\), centre \((2,-3)\), radius \(5\).`,
          html`Substitute \(y=x+k\): \(x^2+(x+k)^2-4x+6(x+k)-12=0\Rightarrow 2x^2+(2k+2)x+(k^2+6k-12)=0\).`,
          html`Need \(\Delta&gt;0\): \((2k+2)^2-8(k^2+6k-12)&gt;0\Rightarrow 4k^2+8k+4-8k^2-48k+96&gt;0\Rightarrow -4k^2-40k+100&gt;0\).`,
          html`Divide by \(-4\) (reverse inequality): \(k^2+10k-25&lt;0\). Roots of \(k^2+10k-25=0\) are \(-5\pm 5\sqrt{2}\).`,
        ],
        answer: html`\(-5-5\sqrt{2}&lt;k&lt;-5+5\sqrt{2}\).`,
      },
      mistakes: [
        html`Using radius \(\sqrt{g^2+f^2+c}\) instead of \(\sqrt{g^2+f^2-c}\).`,
        html`Saying perpendicular gradients multiply to \(+1\).`,
        html`Forgetting to reverse the inequality when dividing a discriminant condition by a negative number.`,
      ],
      practice: [
        html`Find the equation of the line through \((1,-2)\) perpendicular to \(2x-3y+4=0\).`,
        html`Find the centre and radius of \(x^2+y^2+8x-2y-8=0\).`,
        html`Show that \(x+y=1\) is a tangent to \(x^2+y^2=2\).`,
      ],
    },
    {
      slug: "circular-measure",
      code: "1.4",
      title: "Circular measure",
      summary: html`Radians first, then arc length and sector area — usually mixed with a triangle inside the sector.`,
      points: [
        "Definition of a radian and conversion with degrees",
        "Arc length \(s=r\theta\)",
        "Sector area \(A=\dfrac{1}{2}r^2\theta\)",
        "Mixed problems with triangles inside sectors",
      ],
      blocks: [
        {
          heading: "Radians",
          body: html`<p>One radian is the angle at the centre when the arc length equals the radius. Full turn: \(2\pi\) radians \(=360^\circ\). Convert with \(\pi\text{ rad}=180^\circ\).</p>
          <p>Leave answers in terms of \(\pi\) unless the question asks for a decimal.</p>`,
        },
        {
          heading: "Arc and sector",
          body: html`<p>With \(\theta\) in radians:</p>
          <p>\[s=r\theta,\qquad A=\dfrac12 r^2\theta.\]</p>
          <p>A segment area is sector area minus (or plus) the triangular area \(\dfrac12 r^2\sin\theta\), depending on whether you want the minor or major segment.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<p>Typical P1 questions give a sector with a triangle from the two radii, or an inscribed triangle. Find the shaded region by combining sector area with \(\dfrac12 ab\sin C\).</p>`,
        },
      ],
      example: {
        prompt: html`A sector of a circle of radius \(6\) cm has angle \(1.2\) radians. Find the arc length and the area of the sector.`,
        steps: [
          html`Arc \(s=r\theta=6\times 1.2=7.2\) cm.`,
          html`Area \(A=\dfrac12 r^2\theta=\dfrac12\times 36\times 1.2=21.6\) cm\(^2\).`,
        ],
        answer: html`Arc \(7.2\) cm; area \(21.6\) cm\(^2\).`,
      },
      mistakes: [
        html`Using \(s=r\theta\) with \(\theta\) still in degrees.`,
        html`Writing sector area as \(\pi r^2\theta\) instead of \(\dfrac12 r^2\theta\).`,
        html`Finding the triangle area with \(\dfrac12 r^2\theta\) — that formula is for the sector, not the triangle.`,
      ],
      practice: [
        html`Convert \(150^\circ\) to radians, leaving \(\pi\) in the answer.`,
        html`A sector has arc \(10\) cm and radius \(8\) cm. Find \(\theta\) and the sector area.`,
        html`Radius \(5\) cm, angle \(\dfrac{\pi}{3}\). Find the area of the minor segment.`,
      ],
    },
    {
      slug: "trigonometry",
      code: "1.5",
      title: "Trigonometry",
      summary: html`Graphs of sine, cosine and tangent, exact values, the two core identities, and every solution in a given interval.`,
      points: [
        "Graphs of \(\sin\), \(\cos\), \(\tan\) in degrees or radians",
        "Exact values for \(30^\circ\), \(45^\circ\), \(60^\circ\) and related angles",
        "Principal values \(\sin^{-1}\), \(\cos^{-1}\), \(\tan^{-1}\)",
        "Identities \(\tan\theta=\dfrac{\sin\theta}{\cos\theta}\) and \(\sin^2\theta+\cos^2\theta=1\)",
        "All solutions of simple trig equations in a stated interval",
      ],
      blocks: [
        {
          heading: "Graphs and exact values",
          body: html`<p>Know the shapes of \(y=\sin x\), \(y=\cos x\), \(y=\tan x\), including asymptotes of tangent. Transformations such as \(y=3\sin x\), \(y=1-\cos 2x\), \(y=\dfrac14\tan\bigl(x+\dfrac{\pi}{2}\bigr)\) are fair game.</p>
          <p>Exact values: \(\sin 30^\circ=\dfrac12\), \(\sin 45^\circ=\dfrac{\sqrt2}{2}\), \(\sin 60^\circ=\dfrac{\sqrt3}{2}\), and the matching cosine and tangent values. Related angles use CAST / symmetry, e.g. \(\cos 150^\circ=-\dfrac{\sqrt3}{2}\).</p>`,
        },
        {
          heading: "Identities",
          body: html`<p>The only two identities required in P1 are</p>
          <p>\[\tan\theta=\dfrac{\sin\theta}{\cos\theta},\qquad \sin^2\theta+\cos^2\theta=1.\]</p>
          <p>Use them to prove identities, simplify expressions, and rewrite equations as a single trig function.</p>`,
        },
        {
          heading: "Solving equations",
          body: html`<p>Find the principal solution with \(\sin^{-1}\), \(\cos^{-1}\) or \(\tan^{-1}\), then use the graph (or CAST) to collect every solution in the given interval. General solutions are <strong>not</strong> required — only the solutions inside the stated range.</p>`,
        },
      ],
      example: {
        prompt: html`Solve \(3\sin x+2=0\) for \(-\pi\le x\le\pi\).`,
        steps: [
          html`\(\sin x=-\dfrac23\). Principal value \(\alpha=\sin^{-1}\bigl(\dfrac23\bigr)\approx 0.7297\) rad, so one negative solution is \(x=-\alpha\).`,
          html`In \([-\pi,\pi]\), sine is also negative in the third quadrant equivalent: \(x=-\pi+\alpha\).`,
          html`Check both lie in the interval: \(x\approx -0.730\) and \(x\approx -2.412\).`,
        ],
        answer: html`\(x=-\sin^{-1}\bigl(\dfrac23\bigr)\) and \(x=-\pi+\sin^{-1}\bigl(\dfrac23\bigr)\).`,
      },
      mistakes: [
        html`Giving only the calculator’s principal value and missing the second solution in the interval.`,
        html`Using \(\sin^2\theta+\cos^2\theta=1\) incorrectly as \(\sin\theta+\cos\theta=1\).`,
        html`Mixing degrees and radians in the same working.`,
      ],
      practice: [
        html`Sketch \(y=1+\cos 2x\) for \(0\le x\le\pi\).`,
        html`Prove \(\dfrac{1-\cos^2\theta}{\cos^2\theta}=\tan^2\theta\).`,
        html`Solve \(\tan 2x=\sqrt3\) for \(0^\circ\le x\le 180^\circ\).`,
      ],
    },
    {
      slug: "series",
      code: "1.6",
      title: "Series",
      summary: html`Binomial expansions for positive integers, then arithmetic and geometric progressions including the sum to infinity.`,
      points: [
        "Expansion of \((a+b)^n\) for positive integer \(n\)",
        "Notations \(\dbinom{n}{r}\) and \(n!\)",
        "Arithmetic and geometric progressions: \(n\)th term and sum of \(n\) terms",
        "Convergence of a geometric progression and sum to infinity",
      ],
      blocks: [
        {
          heading: "Binomial theorem",
          body: html`<p>For positive integer \(n\),</p>
          <p>\[(a+b)^n=\sum_{r=0}^{n}\dbinom{n}{r}a^{n-r}b^r,\qquad \dbinom{n}{r}=\dfrac{n!}{r!(n-r)!}.\]</p>
          <p>Greatest-term questions and deeper coefficient identities are not required.</p>`,
        },
        {
          heading: "Arithmetic progressions",
          body: html`<p>Common difference \(d\). \(n\)th term \(a+(n-1)d\). Sum of \(n\) terms</p>
          <p>\[S_n=\dfrac{n}{2}\bigl(2a+(n-1)d\bigr)=\dfrac{n}{2}(a+l).\]</p>
          <p>Numbers \(a,b,c\) are in AP if \(2b=a+c\).</p>`,
        },
        {
          heading: "Geometric progressions",
          body: html`<p>Common ratio \(r\). \(n\)th term \(ar^{n-1}\). Sum</p>
          <p>\[S_n=\dfrac{a(1-r^n)}{1-r}\quad(r\neq 1).\]</p>
          <p>If \(|r|&lt;1\), the series converges and \(S_\infty=\dfrac{a}{1-r}\). Numbers \(a,b,c\) are in GP if \(b^2=ac\).</p>`,
        },
      ],
      example: {
        prompt: html`The first term of a geometric progression is \(5\) and the common ratio is \(\dfrac25\). Find the sum to infinity, and the least \(n\) such that \(S_n&gt;8\).`,
        steps: [
          html`Since \(\bigl|\frac25\bigr|&lt;1\), \(S_\infty=\dfrac{5}{1-\frac25}=\dfrac{5}{\frac35}=\dfrac{25}{3}\).`,
          html`\(S_n=\dfrac{5\bigl(1-(\frac25)^n\bigr)}{1-\frac25}=\dfrac{25}{3}\bigl(1-(\frac25)^n\bigr)\).`,
          html`Need \(\dfrac{25}{3}\bigl(1-(\frac25)^n\bigr)&gt;8\Rightarrow 1-(\frac25)^n&gt;\dfrac{24}{25}\Rightarrow (\frac25)^n&lt;\dfrac{1}{25}\).`,
          html`Take logs: \(n\ln\frac25&lt;\ln\frac{1}{25}\). Divide by \(\ln\frac25&lt;0\) (reverse): \(n&gt;\dfrac{\ln(1/25)}{\ln(2/5)}\approx 3.51\). Least integer \(n=4\).`,
        ],
        answer: html`\(S_\infty=\dfrac{25}{3}\); least \(n=4\).`,
      },
      mistakes: [
        html`Using \(S_\infty\) when \(|r|\ge 1\).`,
        html`Writing \(\dbinom{n}{r}=\dfrac{n!}{r!}\) and dropping \((n-r)!\).`,
        html`Mixing AP and GP formulae in a question that uses both progressions.`,
      ],
      practice: [
        html`Expand \((2-3x)^4\) fully.`,
        html`An AP has first term \(7\) and common difference \(-3\). Find \(S_{20}\).`,
        html`Find the common ratio if the sum to infinity is \(20\) and the first term is \(4\).`,
      ],
    },
    {
      slug: "differentiation",
      code: "1.7",
      title: "Differentiation",
      summary: html`Derivatives of powers and composites, tangents and normals, rates of change, and stationary points with the second derivative.`,
      points: [
        "Gradient as a limit of chords; notations \(f'(x)\), \(\dfrac{dy}{dx}\), \(\dfrac{d^2y}{dx^2}\)",
        "Derivative of \(x^n\) (rational \(n\)), sums, differences, constant multiples, chain rule",
        "Tangents, normals, increasing/decreasing functions, connected rates",
        "Stationary points and their nature (second derivative; points of inflexion not required)",
      ],
      blocks: [
        {
          heading: "What you must differentiate",
          body: html`<p>Informal limits only — formal first-principles proofs are not required. Differentiate \(x^n\) for any rational \(n\), together with constant multiples, sums and differences. For composites such as \(y=(2x+5)^3\), use the chain rule:</p>
          <p>\[\dfrac{dy}{dx}=\dfrac{dy}{du}\dfrac{du}{dx}.\]</p>`,
        },
        {
          heading: "Tangents, normals, rates",
          body: html`<p>At \(x=x_0\), tangent gradient is \(f'(x_0)\); normal gradient is \(-1/f'(x_0)\) when \(f'(x_0)\neq 0\). A function is increasing where \(f'(x)&gt;0\) and decreasing where \(f'(x)&lt;0\).</p>
          <p>Connected rates: if \(A=\pi r^2\) and \(\dfrac{dr}{dt}\) is known, then \(\dfrac{dA}{dt}=2\pi r\dfrac{dr}{dt}\).</p>`,
        },
        {
          heading: "Stationary points",
          body: html`<p>Solve \(f'(x)=0\). The second derivative test: \(f''&lt;0\) local max, \(f''&gt;0\) local min. If the question does not force a method, a sign analysis of \(f'\) is also acceptable. Points of inflexion are outside P1.</p>`,
        },
      ],
      example: {
        prompt: html`For \(y=x^3-3x^2-9x+1\), find the stationary points and determine their nature.`,
        steps: [
          html`\(\dfrac{dy}{dx}=3x^2-6x-9=3(x^2-2x-3)=3(x-3)(x+1)\). Stationary at \(x=3\) and \(x=-1\).`,
          html`\(y(3)=-26\), \(y(-1)=6\).`,
          html`\(\dfrac{d^2y}{dx^2}=6x-6\). At \(x=3\), \(f''=12&gt;0\) (local min). At \(x=-1\), \(f''=-12&lt;0\) (local max).`,
        ],
        answer: html`Local maximum \((-1,6)\); local minimum \((3,-26)\).`,
      },
      mistakes: [
        html`Forgetting the chain rule factor when differentiating \((ax+b)^n\).`,
        html`Writing the normal gradient as \(f'(x_0)\) instead of the negative reciprocal.`,
        html`Calling a stationary point a point of inflexion — not examinable in P1.`,
      ],
      practice: [
        html`Differentiate \(y=\sqrt{3x-1}\).`,
        html`Find the equation of the tangent to \(y=x^2-4x\) at \(x=3\).`,
        html`A circle has radius increasing at \(0.2\) cm/s. Find \(\dfrac{dA}{dt}\) when \(r=5\).`,
      ],
    },
    {
      slug: "integration",
      code: "1.8",
      title: "Integration",
      summary: html`Reverse of differentiation for powers, definite integrals (including simple improper ones), area between curves, and volumes of revolution.`,
      points: [
        "Integrate \((ax+b)^n\) for rational \(n\neq -1\), with multiples, sums, differences",
        "Finding the constant of integration from a point on the curve",
        "Definite integrals, including simple improper cases",
        "Area between a curve and lines / another curve; volume of revolution about an axis",
      ],
      blocks: [
        {
          heading: "Indefinite integrals",
          body: html`<p>Integration reverses differentiation. For rational \(n\neq -1\),</p>
          <p>\[\int (ax+b)^n\,dx=\dfrac{1}{a(n+1)}(ax+b)^{n+1}+C.\]</p>
          <p>Constant multiples, sums and differences pass through the integral sign. Given a point on the curve, substitute to fix \(C\).</p>`,
        },
        {
          heading: "Definite integrals and area",
          body: html`<p>\[\int_a^b f(x)\,dx=\bigl[F(x)\bigr]_a^b=F(b)-F(a).\]</p>
          <p>Area between a curve and the \(x\)-axis uses absolute value if the curve crosses the axis. Area between two curves is \(\int(y_{\text{upper}}-y_{\text{lower}})\,dx\). Simple improper integrals such as \(\int_0^1 x^{-1/2}\,dx\) are allowed.</p>`,
        },
        {
          heading: "Volumes of revolution",
          body: html`<p>About the \(x\)-axis: \(V=\pi\int_a^b y^2\,dx\). About the \(y\)-axis: \(V=\pi\int_c^d x^2\,dy\). The region need not touch the axis of rotation — e.g. the band between \(y=9-x^2\) and \(y=5\) rotated about the \(x\)-axis uses \(\pi\int(y_{\text{outer}}^2-y_{\text{inner}}^2)\,dx\).</p>`,
        },
      ],
      example: {
        prompt: html`The gradient of a curve is \(\dfrac{dy}{dx}=2x+1\), and the curve passes through \((1,-2)\). Find the equation of the curve, then find the area between the curve and the \(x\)-axis from \(x=0\) to \(x=1\).`,
        steps: [
          html`\(y=x^2+x+C\). Through \((1,-2)\): \(-2=1+1+C\Rightarrow C=-4\). So \(y=x^2+x-4\).`,
          html`At \(x=0\), \(y=-4\); at \(x=1\), \(y=-2\). The curve is below the axis on \([0,1]\).`,
          html`Area \(=\Bigl|\int_0^1(x^2+x-4)\,dx\Bigr|=\Bigl|\bigl[\dfrac{x^3}{3}+\dfrac{x^2}{2}-4x\bigr]_0^1\Bigr|=\Bigl|\dfrac13+\dfrac12-4\Bigr|=\dfrac{19}{6}\).`,
        ],
        answer: html`\(y=x^2+x-4\); area \(\dfrac{19}{6}\).`,
      },
      mistakes: [
        html`Integrating \((ax+b)^n\) and forgetting to divide by \(a\).`,
        html`Dropping the constant \(C\) when the curve must pass through a given point.`,
        html`Using \(\pi\int y\,dx\) instead of \(\pi\int y^2\,dx\) for a volume of revolution.`,
      ],
      practice: [
        html`Find \(\int(2x-3)^5\,dx\).`,
        html`Evaluate \(\int_1^4\dfrac{1}{\sqrt{x}}\,dx\).`,
        html`The region bounded by \(y=x^2\), the \(x\)-axis, and \(x=2\) is rotated about the \(x\)-axis. Find the volume.`,
      ],
    },
  ],
};
