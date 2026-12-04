const html = String.raw;

module.exports = {
  slug: "topics-8-14",
  number: "02",
  code: "8–14",
  title: "Circles to calculus",
  tone: "ember",
  status: "ready",
  summary:
    "Topics 8–14 for Papers 1 and 2: circle geometry, circular measure, trigonometry, permutations and combinations, series, vectors, and calculus (including kinematics).",
  topics: [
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
