const html = String.raw;

module.exports = {
  slug: "pure-mathematics-1",
  number: "01",
  code: "P1",
  title: "Pure Mathematics 1",
  tone: "moss",
  status: "ready",
  summary:
    "Edexcel International A Level WMA11: algebra and functions, straight-line geometry, trigonometry and radians, differentiation of polynomials, and basic integration.",
  topics: [
    {
      slug: "algebra-and-functions",
      code: "1.1",
      title: "Algebra and functions",
      summary: html`P1 algebra is the toolkit for every later unit: laws of indices, exact surds, quadratic structure, inequalities, and sketching graphs with correct transformations.`,
      points: [
        "Use the laws of indices for rational exponents and simplify expressions in index form",
        "Simplify and rationalise surds and give exact answers",
        "Complete the square, use the discriminant, and solve quadratics and simultaneous equations (one linear, one quadratic)",
        "Solve linear and quadratic inequalities and present answers in set or interval notation",
        "Sketch cubics, quadratics and \(y=a/x\); apply translations and stretches to \(y=f(x)\)",
      ],
      blocks: [
        {
          heading: "Teacher method: indices and surds",
          body: html`<p>Convert everything to <strong>powers of a common base</strong> before simplifying. The laws are \(a^m a^n=a^{m+n}\), \(a^m\div a^n=a^{m-n}\), \((a^m)^n=a^{mn}\), \(a^{-n}=\dfrac1{a^n}\) and \(a^{p/q}=\left(\sqrt[q]{a}\right)^p\).</p>
          <p>For surds: \(\sqrt{ab}=\sqrt a\sqrt b\), and to <em>rationalise</em> a denominator of the form \(a+\sqrt b\), multiply top and bottom by the conjugate \(a-\sqrt b\), because \((a+\sqrt b)(a-\sqrt b)=a^2-b\).</p>
          <p>Worked mini-example: \(\left(\dfrac{27}{8}\right)^{-2/3}=\left(\dfrac{8}{27}\right)^{2/3}=\left(\dfrac23\right)^2=\dfrac49\). Root first, power second keeps the numbers small.</p>`,
        },
        {
          heading: "Teacher method: quadratics and simultaneous equations",
          body: html`<p>Completing the square: \(x^2+bx+c=\left(x+\dfrac b2\right)^2+c-\dfrac{b^2}{4}\). The vertex is read directly, and the minimum value of the expression is \(c-\dfrac{b^2}{4}\).</p>
          <p>Discriminant \(\Delta=b^2-4ac\): \(\Delta&gt;0\) two distinct real roots, \(\Delta=0\) repeated root (tangent to the \(x\)-axis), \(\Delta&lt;0\) no real roots.</p>
          <p><strong>Simultaneous equations (linear + quadratic):</strong> make one variable the subject of the linear equation, substitute into the quadratic, solve, then substitute back into the <em>linear</em> equation to pair the coordinates. Always present answers as pairs.</p>`,
        },
        {
          heading: "Teacher method: inequalities",
          body: html`<p>Linear inequalities behave like equations except that <strong>multiplying or dividing by a negative reverses the inequality sign</strong>.</p>
          <p>For a quadratic inequality, <em>sketch the parabola</em>. For \(x^2-5x-6&gt;0\): roots \(x=-1,6\); the curve is above the axis outside the roots, so \(x&lt;-1\) or \(x&gt;6\). For \(\le0\) or \(&lt;0\) the answer is one interval between the roots, e.g. \(-1&lt;x&lt;6\).</p>`,
        },
        {
          heading: "Teacher method: graphs and transformations",
          body: html`<ul>
            <li>\(y=f(x)+a\): translation \(\begin{pmatrix}0\\a\end{pmatrix}\)</li>
            <li>\(y=f(x+a)\): translation \(\begin{pmatrix}-a\\0\end{pmatrix}\)</li>
            <li>\(y=af(x)\): stretch parallel to the \(y\)-axis, scale factor \(a\)</li>
            <li>\(y=f(ax)\): stretch parallel to the \(x\)-axis, scale factor \(\dfrac1a\)</li>
            <li>\(y=-f(x)\): reflection in the \(x\)-axis; \(y=f(-x)\): reflection in the \(y\)-axis</li>
          </ul>
          <p>When sketching a cubic, find the \(y\)-intercept (set \(x=0\)), factorise to find \(x\)-intercepts, then use the sign of the \(x^3\) coefficient for end behaviour. For \(y=\dfrac ax\), draw both branches with asymptotes on the axes (\(a&gt;0\): quadrants 1 and 3). After a transformation, <strong>transform the key points and asymptotes</strong> and label them.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Rationalise a surd fraction and give the answer in the form \(a+b\sqrt c\).</li>
            <li>Find \(k\) from a discriminant condition (equal roots, no real roots, line meets curve).</li>
            <li>Solve a quadratic inequality; sometimes combined with a linear one (find the common region).</li>
            <li>Solve a linear/quadratic simultaneous pair, often after a line-curve intersection setup.</li>
            <li>Sketch a cubic or reciprocal graph and give coordinates of intersections; describe a transformation of a given curve.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Express \(\dfrac{3+\sqrt5}{2-\sqrt5}\) in the form \(a+b\sqrt5\), where \(a,b\) are integers.`,
        steps: [
          html`Multiply numerator and denominator by the conjugate \(2+\sqrt5\): \(\dfrac{(3+\sqrt5)(2+\sqrt5)}{(2-\sqrt5)(2+\sqrt5)}\).`,
          html`Denominator: \(2^2-(\sqrt5)^2=4-5=-1\).`,
          html`Numerator: \(6+3\sqrt5+2\sqrt5+5=11+5\sqrt5\).`,
          html`Divide by \(-1\): \(-11-5\sqrt5\).`,
        ],
        answer: html`\(-11-5\sqrt5\), so \(a=-11,\ b=-5\).`,
      },
      mistakes: [
        html`Writing \((a+b)^2=a^2+b^2\); you must expand to \(a^2+2ab+b^2\), including with surds.`,
        html`Using the wrong conjugate sign, so the denominator is not rationalised.`,
        html`Writing a quadratic inequality answer as \(-1&gt;x&gt;6\) instead of \(x&lt;-1\) or \(x&gt;6\).`,
        html`Giving only the \(x\)-values in simultaneous equations instead of the full coordinate pairs.`,
      ],
      practice: [
        html`Simplify \(\dfrac{(2x^{3/2})^4}{8x^{-2}}\).`,
        html`Solve \(y=x-1\), \(x^2+y^2=13\) simultaneously.`,
        html`Find the values of \(k\) for which \(x^2+kx+(k+3)=0\) has equal roots.`,
        html`Solve \(3-2x&lt;x+9\) and \(x^2-x-12\le0\) together and state the set of \(x\) that satisfy both.`,
      ],
    },
    {
      slug: "coordinate-geometry-straight-lines",
      code: "1.2",
      title: "Coordinate geometry (straight lines)",
      summary: html`Straight lines are algebra with a picture: gradient, equation forms, parallel and perpendicular conditions, and intersections of two lines or a line and a curve.`,
      points: [
        "Find the gradient, midpoint and length of a line segment",
        "Write the equation of a line in the forms \(y=mx+c\), \(y-y_1=m(x-x_1)\) and \(ax+by+c=0\)",
        "Use \(m_1=m_2\) for parallel and \(m_1m_2=-1\) for perpendicular lines",
        "Find perpendicular bisectors and intersections of lines",
        "Use coordinate methods for areas of triangles and quadrilaterals",
      ],
      blocks: [
        {
          heading: "Teacher method: the three-line toolkit",
          body: html`<p>Gradient \(m=\dfrac{y_2-y_1}{x_2-x_1}\). Midpoint \(\left(\dfrac{x_1+x_2}{2},\dfrac{y_1+y_2}{2}\right)\). Distance \(d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\).</p>
          <p>For the equation, use <strong>point-gradient form</strong> \(y-y_1=m(x-x_1)\): it needs only one point and the gradient. Rearrange into \(ax+by+c=0\) with integer coefficients if the question asks for that form.</p>`,
        },
        {
          heading: "Teacher method: parallel, perpendicular, bisectors",
          body: html`<p>Parallel lines have equal gradients. For perpendicular lines the gradients satisfy \(m_1m_2=-1\); equivalently, take the <em>negative reciprocal</em>. To get the gradient of \(ax+by+c=0\) rearrange to \(y=-\dfrac abx-\dfrac cb\), so \(m=-\dfrac ab\).</p>
          <p><strong>Perpendicular bisector of AB:</strong> (1) midpoint of AB; (2) gradient of AB; (3) negative reciprocal; (4) equation through the midpoint.</p>`,
        },
        {
          heading: "Teacher method: intersections and areas",
          body: html`<p>To intersect two lines, solve the pair simultaneously. To find where a line meets the axes, put \(x=0\) or \(y=0\).</p>
          <p>For the area of a triangle with vertices \(A,B,C\), draw a sketch, then use \(\tfrac12\times\)base\(\times\)height, a rectangle-subtraction method, or the determinant formula \(\tfrac12|x_A(y_B-y_C)+x_B(y_C-y_A)+x_C(y_A-y_B)|\). The sketch lets you check that your answer is reasonable.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<p>Typical multi-part question: given \(A\) and \(B\), (a) find the equation of \(AB\); (b) find the perpendicular bisector; (c) find where it meets an axis or another line; (d) find the area of a triangle formed. Each part feeds the next, so <strong>keep exact fractions</strong> rather than rounded decimals.</p>`,
        },
      ],
      example: {
        prompt: html`The points \(A(2,7)\) and \(B(8,3)\) are given. Find the equation of the perpendicular bisector of \(AB\) in the form \(ax+by+c=0\) with integer coefficients, and the coordinates of the point where it crosses the \(x\)-axis.`,
        steps: [
          html`Midpoint \(M=\left(\dfrac{2+8}{2},\dfrac{7+3}{2}\right)=(5,5)\).`,
          html`Gradient of \(AB=\dfrac{3-7}{8-2}=-\dfrac23\), so the perpendicular gradient is \(\dfrac32\).`,
          html`Line: \(y-5=\dfrac32(x-5)\Rightarrow 2y-10=3x-15\Rightarrow 3x-2y-5=0\).`,
          html`On the \(x\)-axis \(y=0\): \(3x-5=0\Rightarrow x=\dfrac53\).`,
        ],
        answer: html`\(3x-2y-5=0\); crosses the \(x\)-axis at \(\left(\dfrac53,0\right)\).`,
      },
      mistakes: [
        html`Using the reciprocal without changing sign (or the sign change without the reciprocal) for a perpendicular gradient.`,
        html`Finding the midpoint with a difference instead of a sum.`,
        html`Reading the gradient of \(3x-2y-5=0\) as \(3\) or \(-\tfrac32\) without rearranging.`,
        html`Rounding intermediate gradients to decimals and losing accuracy marks.`,
      ],
      practice: [
        html`Find the equation of the line through \((2,-1)\) perpendicular to \(3x+2y-7=0\).`,
        html`\(P(-1,2)\), \(Q(3,6)\), \(R(7,2)\) are vertices of a triangle. Show that \(PQR\) is right-angled and find its area.`,
        html`Lines \(l_1: 2x+y=8\) and \(l_2: x-3y=3\) meet at \(C\). Find \(C\) and the area of the triangle formed by \(l_1\), \(l_2\) and the \(y\)-axis.`,
      ],
    },
    {
      slug: "trigonometry",
      code: "1.3",
      title: "Trigonometry",
      summary: html`P1 trigonometry combines triangle methods (sine rule, cosine rule, area), radian measure with arcs and sectors, and the shapes of the sine, cosine and tangent graphs.`,
      points: [
        "Use the sine rule, the cosine rule and area \(=\tfrac12ab\sin C\), including the ambiguous case",
        "Convert between degrees and radians and use \(s=r\theta\), \(A=\tfrac12r^2\theta\)",
        "Calculate segment areas and perimeters of composite shapes",
        "Sketch and use graphs of \(\sin x\), \(\cos x\), \(\tan x\) with symmetry and period",
        "Use \(\tan\theta\equiv\dfrac{\sin\theta}{\cos\theta}\) and \(\sin^2\theta+\cos^2\theta\equiv1\) in simple equations",
      ],
      blocks: [
        {
          heading: "Teacher method: choosing the correct triangle rule",
          body: html`<p>Label the triangle with side \(a\) opposite angle \(A\), etc.</p>
          <ul>
            <li><strong>Sine rule:</strong> \(\dfrac a{\sin A}=\dfrac b{\sin B}=\dfrac c{\sin C}\). Use when you have a side and its opposite angle (two angles and a side, or two sides and a non-included angle).</li>
            <li><strong>Cosine rule:</strong> \(a^2=b^2+c^2-2bc\cos A\), or \(\cos A=\dfrac{b^2+c^2-a^2}{2bc}\). Use for two sides and the included angle, or three sides.</li>
            <li><strong>Area:</strong> \(\tfrac12ab\sin C\).</li>
          </ul>
          <p>Ambiguous case: when finding an angle with the sine rule, \(\sin B=k\) gives \(B\) and \(180^\circ-B\). Check whether the second angle fits (angles must sum to \(180^\circ\)).</p>
          <p>Mini-example: \(a=7,\ b=9,\ C=60^\circ\). Then \(c^2=49+81-2(7)(9)\cos60^\circ=130-63=67\), so \(c=\sqrt{67}\approx8.19\).</p>`,
        },
        {
          heading: "Teacher method: radians, arcs and sectors",
          body: html`<p>\(\pi\) radians \(=180^\circ\), so multiply degrees by \(\dfrac{\pi}{180}\) to get radians. Key values: \(30^\circ=\dfrac\pi6\), \(45^\circ=\dfrac\pi4\), \(60^\circ=\dfrac\pi3\), \(90^\circ=\dfrac\pi2\).</p>
          <p>With \(\theta\) in radians: arc length \(s=r\theta\); sector area \(A=\dfrac12r^2\theta\); triangle in a sector \(\dfrac12r^2\sin\theta\); so <strong>segment area</strong> \(=\dfrac12r^2(\theta-\sin\theta)\).</p>
          <p>Remember to put your calculator in the correct mode and to include radii in perimeters (perimeter of a sector \(=2r+r\theta\)).</p>`,
        },
        {
          heading: "Teacher method: graphs and simple equations",
          body: html`<p>\(\sin x\) and \(\cos x\) have period \(360^\circ\) (\(2\pi\)) and range \([-1,1]\); \(\tan x\) has period \(180^\circ\) (\(\pi\)) with asymptotes at \(90^\circ,270^\circ,\dots\)</p>
          <p>To solve \(\sin\theta=k\) in a range, find the principal value \(\alpha\), then use symmetry: \(\sin\): \(\theta=\alpha\) or \(180^\circ-\alpha\); \(\cos\): \(\theta=\pm\alpha\) (plus multiples of \(360^\circ\)); \(\tan\): \(\theta=\alpha+180^\circ n\). Use a graph or CAST diagram to list every solution in the interval.</p>
          <p>For equations like \(2\sin\theta=\cos\theta\) divide by \(\cos\theta\): \(\tan\theta=\tfrac12\). For \(\sin^2\theta=\tfrac14\), take \(\sin\theta=\pm\tfrac12\) (both signs).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Triangle problems using both rules, ending with an area or a missing angle.</li>
            <li>Sector with an unknown angle given by a perimeter or area condition, then a segment area (exact answer in terms of \(\pi\) or \(\sqrt3\) when angles are standard).</li>
            <li>Solve equations such as \(\tan\theta=\dots\) or \(\sin\theta=\dots\) in \(0\le\theta&lt;360^\circ\) or \(0\le x\le2\pi\).</li>
            <li>Sketch \(y=\sin x\), \(y=\cos x\) or \(y=\tan x\) with a transformation, labelling intercepts and maximum points.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`A sector \(OAB\) of a circle with centre \(O\) and radius \(10\) cm has angle \(AOB=0.8\) radians. Find the area of the minor segment cut off by chord \(AB\), correct to 3 significant figures.`,
        steps: [
          html`Sector area \(=\dfrac12(10)^2(0.8)=40\) cm\(^2\).`,
          html`Triangle \(OAB\) area \(=\dfrac12(10)^2\sin0.8=50(0.71736)=35.868\) cm\(^2\).`,
          html`Segment area \(=40-35.868=4.132\) cm\(^2\).`,
          html`Check with the formula \(\dfrac12r^2(\theta-\sin\theta)=50(0.8-0.71736)=4.13\).`,
        ],
        answer: html`\(4.13\) cm\(^2\).`,
      },
      mistakes: [
        html`Using degrees in \(s=r\theta\) or \(A=\tfrac12r^2\theta\); the formulas require radians.`,
        html`Leaving the second solution out when solving \(\sin\theta=k\) or \(\tan\theta=k\) in a range.`,
        html`Applying the sine rule to find an angle and ignoring the ambiguous obtuse alternative.`,
        html`Forgetting the two radii when finding the perimeter of a sector or segment region.`,
      ],
      practice: [
        html`In triangle \(ABC\), \(a=8\), \(b=11\), \(C=40^\circ\). Find \(c\) and the area of the triangle.`,
        html`A sector has radius \(6\) cm and perimeter \(21\) cm. Find its angle in radians and its area.`,
        html`Solve \(2\sin\theta=3\cos\theta\) for \(0\le\theta&lt;360^\circ\), and solve \(\cos x=-\tfrac{\sqrt3}{2}\) for \(0\le x\le2\pi\).`,
      ],
    },
    {
      slug: "differentiation",
      code: "1.4",
      title: "Differentiation",
      summary: html`P1 differentiation covers polynomial and power functions only: the gradient function, tangents and normals, stationary points, and optimisation. The chain rule comes later in P3.`,
      points: [
        "Understand the derivative as the gradient of a curve and the rate of change of \(y\) with respect to \(x\)",
        "Differentiate \(x^n\) for any rational \(n\), and sums and multiples of such terms",
        "Find equations of tangents and normals at a point",
        "Find stationary points and determine their nature (second derivative or sign change)",
        "Identify increasing/decreasing intervals and solve simple optimisation problems",
      ],
      blocks: [
        {
          heading: "Teacher method: differentiate term by term",
          body: html`<p>If \(y=ax^n\) then \(\dfrac{dy}{dx}=anx^{n-1}\). <strong>Before differentiating, expand brackets and rewrite roots and fractions as powers:</strong> \(\sqrt x=x^{1/2}\), \(\dfrac1{x^2}=x^{-2}\), \(\dfrac{x^2+3}{\sqrt x}=x^{3/2}+3x^{-1/2}\). There is no quotient or product rule in P1; algebra comes first.</p>
          <p>The derivative arises from the limit \(\displaystyle f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}\); you may be asked to differentiate \(x^2\) or \(x^3\) from first principles by expanding and letting \(h\to0\).</p>`,
        },
        {
          heading: "Teacher method: tangent and normal",
          body: html`<p>At the point \((x_0,y_0)\): gradient of tangent \(m=f'(x_0)\); gradient of normal \(=-\dfrac1m\) (if \(m\ne0\)). Use \(y-y_0=m(x-x_0)\). If the \(y\)-value is not given, substitute into the curve first.</p>`,
        },
        {
          heading: "Teacher method: stationary points and optimisation",
          body: html`<p>Stationary points: solve \(\dfrac{dy}{dx}=0\). Nature: if \(\dfrac{d^2y}{dx^2}&gt;0\) it is a minimum; if \(&lt;0\) a maximum. If \(\dfrac{d^2y}{dx^2}=0\) the test is inconclusive: check the sign of \(\dfrac{dy}{dx}\) either side.</p>
          <p>A function is increasing where \(f'(x)&gt;0\) and decreasing where \(f'(x)&lt;0\), so solve a quadratic inequality for its derivative.</p>
          <p><strong>Optimisation:</strong> (1) write the quantity \(Q\) in terms of two variables; (2) use the constraint to eliminate one; (3) differentiate and set \(\tfrac{dQ}{dx}=0\); (4) prove max/min using \(\tfrac{d^2Q}{dx^2}\); (5) answer the question that was asked (usually the value of \(Q\), not just \(x\)).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Differentiate an expression needing algebra first (fractions or roots), then find the gradient at a point.</li>
            <li>Find tangent and normal equations; then find where they meet an axis or each other.</li>
            <li>Locate stationary points of a cubic and justify the nature of each.</li>
            <li>Show that a function is increasing for all \(x\), or find the range of \(x\) where it is decreasing.</li>
            <li>A box, cylinder or fence problem requiring a stated minimum or maximum with a justification.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`The curve \(C\) has equation \(y=2x^3-5x^2+4\). Find the equations of the tangent and the normal to \(C\) at the point where \(x=2\).`,
        steps: [
          html`At \(x=2\): \(y=16-20+4=0\), so the point is \((2,0)\).`,
          html`\(\dfrac{dy}{dx}=6x^2-10x\). At \(x=2\): \(24-20=4\).`,
          html`Tangent: \(y-0=4(x-2)\Rightarrow y=4x-8\).`,
          html`Normal gradient \(=-\dfrac14\): \(y=-\dfrac14(x-2)\Rightarrow x+4y-2=0\).`,
        ],
        answer: html`Tangent \(y=4x-8\); normal \(x+4y-2=0\).`,
      },
      mistakes: [
        html`Differentiating \(\dfrac{x^2+3}{\sqrt x}\) term-by-term without first dividing each term by \(\sqrt x\).`,
        html`Using the gradient of the tangent as the gradient of the normal.`,
        html`Assuming \(\dfrac{d^2y}{dx^2}=0\) means a point of inflection without checking the sign of the gradient.`,
        html`Finding \(x\) in an optimisation question and not the quantity requested.`,
      ],
      practice: [
        html`Find \(\dfrac{dy}{dx}\) for \(y=\dfrac{x^3-4x}{\sqrt x}\) and evaluate it at \(x=4\).`,
        html`Find the coordinates of the stationary points of \(y=x^3-6x^2+9x+2\) and determine their nature.`,
        html`A closed box with a square base of side \(x\) cm has volume \(500\) cm\(^3\). Show that the surface area is \(2x^2+\dfrac{2000}{x}\) and find the minimum surface area.`,
      ],
    },
    {
      slug: "integration",
      code: "1.5",
      title: "Integration",
      summary: html`Integration in P1 is the reverse of differentiation for powers of \(x\), together with definite integrals and areas under curves or between a curve and a line.`,
      points: [
        "Integrate \(x^n\) (\(n\ne-1\)), sums and multiples, including after expanding or simplifying",
        "Use a point on the curve to find the constant of integration",
        "Evaluate definite integrals",
        "Find areas between a curve and the \(x\)-axis, taking care with regions below the axis",
        "Find areas between a curve and a line",
      ],
      blocks: [
        {
          heading: "Teacher method: reverse differentiation",
          body: html`<p>\(\displaystyle\int ax^n\,dx=\dfrac{ax^{n+1}}{n+1}+C\) for \(n\ne-1\): <strong>add one to the power, divide by the new power</strong>. Always rewrite first: \(\displaystyle\int\dfrac{x^3+2}{x^2}dx=\int(x+2x^{-2})dx=\dfrac{x^2}2-\dfrac2x+C\).</p>
          <p>If \(\dfrac{dy}{dx}=f(x)\) and the curve passes through a given point, integrate, substitute the point, and solve for \(C\).</p>`,
        },
        {
          heading: "Teacher method: definite integrals and area",
          body: html`<p>\(\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)\); the constant cancels. The area between \(y=f(x)\), the \(x\)-axis and \(x=a,b\) equals \(\int_a^bf(x)dx\) when \(f\ge0\) on \([a,b]\).</p>
          <p>If the curve crosses the \(x\)-axis in the interval, <strong>split the integral at the roots</strong>: regions below the axis give negative values, and the area is the sum of the absolute values.</p>
          <p>Area between a curve \(y=f(x)\) and a line \(y=g(x)\): find intersection \(x\)-values, decide which is on top, then \(\displaystyle A=\int_a^b\left(\text{top}-\text{bottom}\right)dx\).</p>`,
        },
        {
          heading: "Scope reminder",
          body: html`<p>P1 integration excludes substitution, parts, volumes of revolution (P4) and the trapezium rule (P2). Keep to powers of \(x\) and standard algebra.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Given \(f'(x)\) and a point, find \(f(x)\).</li>
            <li>Evaluate a definite integral that requires simplifying a fraction or root first.</li>
            <li>Find the area enclosed by a curve and a line (often a cubic and the \(x\)-axis, or a parabola and a chord).</li>
            <li>Show that the area of a region equals a stated exact value.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Find the exact area of the region enclosed by the curve \(y=x^2\) and the line \(y=2x+3\).`,
        steps: [
          html`Intersections: \(x^2=2x+3\Rightarrow x^2-2x-3=0\Rightarrow(x-3)(x+1)=0\), so \(x=-1,3\).`,
          html`On \((-1,3)\) the line is above the curve, so \(A=\displaystyle\int_{-1}^3(2x+3-x^2)\,dx\).`,
          html`Antiderivative: \(\left[x^2+3x-\dfrac{x^3}{3}\right]_{-1}^{3}\).`,
          html`At \(3\): \(9+9-9=9\). At \(-1\): \(1-3+\dfrac13=-\dfrac53\).`,
          html`\(A=9-\left(-\dfrac53\right)=\dfrac{32}{3}\).`,
        ],
        answer: html`Area \(=\dfrac{32}{3}\).`,
      },
      mistakes: [
        html`Forgetting \(+C\) in an indefinite integral, which then makes the particular solution impossible.`,
        html`Integrating \(\dfrac1{x^2}\) as \(\dfrac{x^{-1}}{-1}\) but then dropping the negative index or minus sign.`,
        html`Treating the area as zero when positive and negative regions cancel instead of splitting at the roots.`,
        html`Using \(\text{bottom}-\text{top}\) and reporting a negative area.`,
      ],
      practice: [
        html`Find \(\displaystyle\int\left(3x^2-\dfrac{4}{\sqrt x}+5\right)dx\).`,
        html`Given \(\dfrac{dy}{dx}=6x^2-4x+1\) and \(y=5\) when \(x=1\), find \(y\) in terms of \(x\).`,
        html`The curve \(y=x(x-4)(x-6)\) is sketched. Find the total area enclosed between the curve and the \(x\)-axis.`,
      ],
    },
  ],
};
