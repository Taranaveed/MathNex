const html = String.raw;

module.exports = {
  slug: "pure-mathematics-3",
  number: "03",
  code: "P3",
  title: "Pure Mathematics 3",
  tone: "gold",
  status: "ready",
  summary:
    "Advanced algebra, logs, compound-angle trigonometry, implicit and parametric calculus, integration techniques, vectors, differential equations, and complex numbers.",
  topics: [
    {
      slug: "algebra",
      code: "3.1",
      title: "Algebra",
      summary: html`Improper and repeated-factor partial fractions, harder modulus equations \(|f(x)|=g(x)\) and inequalities with critical points.`,
      points: [
        "Partial fractions: repeated linear and quadratic factors; improper → polynomial + proper",
        "Modulus equations solved by squaring or case splits with domain care",
        "Inequalities \(|ax+b|&lt;|cx+d|\) via critical values and interval tests",
        "Polynomial division before decomposing",
      ],
      blocks: [
        {
          heading: "Improper rationals",
          body: html`<p>If degree of numerator \(\ge\) degree of denominator, divide first: \(P/D=Q+R/D\) with \(\deg R&lt;\deg D\). Then decompose \(R/D\) only.</p>`,
        },
        {
          heading: "Repeated linear factors",
          body: html`<p>For \((x-a)^2\): \(\dfrac{A}{x-a}+\dfrac{B}{(x-a)^2}\). For \((x-a)^3\) extend to three terms up to \((x-a)^3\) in the denominator.</p>`,
        },
        {
          heading: "Modulus equations",
          body: html`<p>Sketch or split: \(|f(x)|=g(x)\) gives \(f(x)=g(x)\) or \(f(x)=-g(x)\) when \(g(x)\ge0\). Squaring is valid only when solutions are checked in the original equation.</p>`,
        },
        {
          heading: "Modulus inequalities",
          body: html`<p>Find zeros of each side, build sign table on intervals, test one point per interval. Squaring \(|a|&lt;|b|\) can work when both sides are non-negative definitions allow.</p>`,
        },
      ],
      example: {
        prompt: html`Express \(\dfrac{x^2+3x+5}{(x-1)(x+2)^2}\) in partial fractions.`,
        steps: [
          html`Proper fraction. Set \(\dfrac{x^2+3x+5}{(x-1)(x+2)^2}=\dfrac{A}{x-1}+\dfrac{B}{x+2}+\dfrac{C}{(x+2)^2}\).`,
          html`Multiply through and compare coefficients or substitute \(x=1,-2\).`,
          html`Typical result: \(A=1\), \(B=0\), \(C=1\) after verification (check by recombining).`,
        ],
        answer: html`\(\dfrac{1}{x-1}+\dfrac{1}{(x+2)^2}\) (verify by adding fractions).`,
      },
      mistakes: [
        html`Missing the squared term for repeated linear factors.`,
        html`Accepting extraneous roots from squaring \(|f|=|g|\).`,
        html`Skipping division on improper fractions.`,
      ],
      practice: [
        html`Decompose \(\dfrac{2x^3+x+1}{(x+1)^2(x-2)}\).`,
        html`Solve \(|2x-3|=|x+1|\).`,
        html`Solve \(|x+2|&lt;2x-1\) (state valid domain first).`,
      ],
    },
    {
      slug: "logarithmic-and-exponential-functions",
      code: "3.2",
      title: "Logarithmic and exponential functions",
      summary: html`P2 skills plus change of base, harder modelling, and laws applied in proof-style questions.`,
      points: [
        "Change of base: \(\log_a b=\dfrac{\ln b}{\ln a}\)",
        "Linearise data via \(\ln y\) vs \(x\) for exponential models",
        "Inequalities involving logs on both sides",
        "Interpret parameters in \(A=B e^{kt}\)",
      ],
      blocks: [
        {
          heading: "Change of base",
          body: html`<p>Use \(\log_a b=\dfrac{\log_c b}{\log_c a}\) for any valid base \(c\). Essential when bases differ in one equation.</p>`,
        },
        {
          heading: "Modelling workflow",
          body: html`<p>Given \(N=N_0 e^{kt}\), take \(\ln N=\ln N_0+kt\) — plot \(\ln N\) against \(t\) for a straight line with gradient \(k\), intercept \(\ln N_0\).</p>`,
        },
        {
          heading: "Solving harder equations",
          body: html`<p>Combine log laws with factorisation; watch for hidden quadratics in \(e^x\) or \(u=\ln x\).</p>`,
        },
        {
          heading: "Exam language",
          body: html`<p>Explain whether a model predicts unbounded growth; comment on limitations when \(t\) is large or when discrete data is used.</p>`,
        },
      ],
      example: {
        prompt: html`Solve \(2^x=5^{x-1}\) using change of base.`,
        steps: [
          html`Take logs: \(x\ln 2=(x-1)\ln 5\Rightarrow x(\ln 2-\ln 5)=-\ln 5\).`,
          html`\(x=\dfrac{\ln 5}{\ln 5-\ln 2}=\dfrac{\ln 5}{\ln(5/2)}\).`,
        ],
        answer: html`\(x=\dfrac{\ln 5}{\ln(5/2)}\approx2.32\).`,
      },
      mistakes: [
        html`Changing base with inverted fraction.`,
        html`Linearising \(y=ab^x\) with wrong log (need \(\ln y\) not \(\log x\)).`,
      ],
      practice: [
        html`Prove \(\log_2 3\times\log_3 4=2\).`,
        html`Solve \(3^{2x+1}=4^{x-2}\).`,
        html`Find \(k\) if \(P=500e^{kt}\) doubles in 8 hours.`,
      ],
    },
    {
      slug: "trigonometry",
      code: "3.3",
      title: "Trigonometry",
      summary: html`Compound and double angles; \(a\sin\theta+b\cos\theta\) as \(R\sin(\theta\pm\alpha)\) or \(R\cos(\theta\pm\beta)\); prove identities and solve equations.`,
      points: [
        "\(\sin(A\pm B)\), \(\cos(A\pm B)\), \(\tan(A\pm B)\)",
        "Double angle: \(\sin2A\), \(\cos2A\) in multiple forms, \(\tan2A\)",
        "R-form with correct quadrant for \(\alpha\)",
        "Prove identities and solve over stated intervals",
      ],
      blocks: [
        {
          heading: "Compound angles",
          body: html`<p>\[\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B,\]
          \[\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B.\]</p>
          <p>Derive \(\tan(A\pm B)\) by dividing, with domain restrictions on \(\cos(A\pm B)\neq0\).</p>`,
        },
        {
          heading: "Double angle",
          body: html`<p>\(\sin2A=2\sin A\cos A\). \(\cos2A=\cos^2 A-\sin^2 A=2\cos^2 A-1=1-2\sin^2 A\). Choose form to match the given expression.</p>`,
        },
        {
          heading: "R-form (full P3)",
          body: html`<p>May use \(R\sin(\theta-\alpha)\) or \(R\cos(\theta+\beta)\). State \(R\) and a specific \(\alpha\) in the correct quadrant using \(\tan\alpha=|b/a|\) with sign reasoning.</p>`,
        },
        {
          heading: "Proof and solve",
          body: html`<p>Proofs: work from the more complex side or express everything in \(\sin\) and \(\cos\). Equations: use identities to reach one function, then general solutions pruned to the interval.</p>`,
        },
      ],
      example: {
        prompt: html`Show that \(\cos2\theta=2\cos^2\theta-1\) and solve \(\cos2\theta=\cos\theta\) for \(0\le\theta\le2\pi\).`,
        steps: [
          html`Identity from \(\cos(\theta+\theta)=\cos^2\theta-\sin^2\theta=2\cos^2\theta-1\).`,
          html`Equation: \(2\cos^2\theta-1=\cos\theta\Rightarrow 2\cos^2\theta-\cos\theta-1=0\).`,
          html`\((2\cos\theta+1)(\cos\theta-1)=0\Rightarrow \cos\theta=-\dfrac12\) or \(\cos\theta=1\).`,
          html`In \([0,2\pi]\): \(\theta=0,\,\dfrac{2\pi}3,\,\dfrac{4\pi}3\).`,
        ],
        answer: html`\(\theta=0,\,\dfrac{2\pi}3,\,\dfrac{4\pi}3\).`,
      },
      mistakes: [
        html`Sign errors in \(\cos(A+B)\).`,
        html`Using \(\cos2A=1-2\cos^2 A\) instead of \(2\cos^2 A-1\).`,
        html`Incomplete solution set on \([0,2\pi]\).`,
      ],
      practice: [
        html`Expand \(\sin(3x+2y)\) using compound angle twice.`,
        html`Express \(8\sin\theta+15\cos\theta\) as \(R\sin(\theta+\alpha)\).`,
        html`Prove \(\dfrac{1-\cos2x}{\sin2x}=\tan x\).`,
      ],
    },
    {
      slug: "differentiation",
      code: "3.4",
      title: "Differentiation",
      summary: html`Implicit, parametric, related rates, and full use of product, quotient, and chain rules on mixed functions.`,
      points: [
        "Implicit differentiation: differentiate both sides w.r.t. \(x\)",
        "Parametric: \(\dfrac{dy}{dx}=\dfrac{dy/dt}{dx/dt}\), second derivative care",
        "Connected rates via chain rule",
        "Stationary points on curves given parametrically",
      ],
      blocks: [
        {
          heading: "Implicit",
          body: html`<p>Differentiate \(y^n\), \(xy\), etc. treating \(y\) as a function of \(x\): multiply by \(dy/dx\) where needed. Collect \(dy/dx\) and solve.</p>`,
        },
        {
          heading: "Parametric",
          body: html`<p>\[\frac{dy}{dx}=\frac{dy/dt}{dx/dt}.\]</p>
          <p>Second derivative: \(\dfrac{d^2y}{dx^2}=\dfrac{d}{dt}\bigl(\dfrac{dy}{dx}\bigr)\big/\dfrac{dx}{dt}\), not just differentiate \(\dfrac{dy}{dx}\) w.r.t. \(x\) without \(dx/dt\).</p>`,
        },
        {
          heading: "Related rates",
          body: html`<p>Relate \(\dfrac{dx}{dt}\), \(\dfrac{dy}{dt}\) through \(\dfrac{dy}{dx}\). Differentiate geometric relations (e.g. \(x^2+y^2=r^2\)) with respect to time.</p>`,
        },
        {
          heading: "Exam checklist",
          body: html`<p>State parameter domain; give gradient in terms of \(t\) if required; find tangent when curve crosses axis.</p>`,
        },
      ],
      example: {
        prompt: html`Find \(\dfrac{dy}{dx}\) if \(x^3+y^3=3xy\).`,
        steps: [
          html`Differentiate: \(3x^2+3y^2\dfrac{dy}{dx}=3y+3x\dfrac{dy}{dx}\).`,
          html`Collect: \(3y^2\dfrac{dy}{dx}-3x\dfrac{dy}{dx}=3y-3x^2\).`,
          html`\(\dfrac{dy}{dx}=\dfrac{y-x^2}{y^2-x}\).`,
        ],
        answer: html`\(\dfrac{dy}{dx}=\dfrac{y-x^2}{y^2-x}\).`,
      },
      mistakes: [
        html`Forgetting to multiply by \(dy/dx\) when differentiating \(y\) terms.`,
        html`Parametric \(\dfrac{d^2y}{dx^2}\) without dividing by \(dx/dt\).`,
        html`Undefined gradient on denominators — note and exclude.`,
      ],
      practice: [
        html`Find \(\dfrac{dy}{dx}\) for \(x=2t^2\), \(y=t^3-t\).`,
        html`A spherical balloon radius increases at 2 cm/s. Find \(dV/dt\) at \(r=10\).`,
        html`Tangent to \(x=t-\sin t\), \(y=1-\cos t\) at \(t=\pi/2\).`,
      ],
    },
    {
      slug: "integration",
      code: "3.5",
      title: "Integration",
      summary: html`Integration by parts, substitution, partial fractions after P3 algebra, definite integrals, and volumes of revolution about either axis.`,
      points: [
        "By parts: \(\int u\,dv=uv-\int v\,du\) with strategic choice of \(u\)",
        "Substitution: reverse chain rule or trig subs as guided",
        "Integrate using partial fraction decomposition",
        "Volume: \(\pi\int y^2dx\) or \(\pi\int x^2dy\) with correct bounds",
      ],
      blocks: [
        {
          heading: "Integration by parts",
          body: html`<p>LIATE hint for \(u\): Log, Inverse trig, Algebraic, Trig, Exponential. Tabular method optional; show each step for marks.</p>`,
        },
        {
          heading: "Substitution",
          body: html`<p>Change \(dx\) to \(du\) and adjust limits if definite. Common: \(u=ax+b\), \(u=\sin x\) when cosine appears, etc.</p>`,
        },
        {
          heading: "Partial fractions integration",
          body: html`<p>Decompose then integrate each term: \(\int\dfrac{1}{x-a}dx=\ln|x-a|\); repeated factors use \(\int(x-a)^{-2}dx\).</p>`,
        },
        {
          heading: "Volumes",
          body: html`<p>Rotation about \(x\)-axis: \(V=\pi\int_a^b y^2dx\). About \(y\)-axis with \(x=g(y)\): \(V=\pi\int_c^d x^2dy\). Washer between curves if a hole from the axis.</p>`,
        },
      ],
      example: {
        prompt: html`Find \(\displaystyle\int x e^{2x}\,dx\).`,
        steps: [
          html`Parts: \(u=x\), \(dv=e^{2x}dx\Rightarrow du=dx\), \(v=\dfrac12 e^{2x}\).`,
          html`\(\int x e^{2x}dx=\dfrac x2 e^{2x}-\dfrac12\int e^{2x}dx=\dfrac x2 e^{2x}-\dfrac14 e^{2x}+C\).`,
        ],
        answer: html`\(\dfrac{e^{2x}(2x-1)}{4}+C\).`,
      },
      mistakes: [
        html`Wrong sign in integration by parts.`,
        html`Failing to change limits after substitution in definite integrals.`,
        html`Volume using \(\pi\int y\,dx\) not \(y^2\).`,
      ],
      practice: [
        html`Evaluate \(\int_0^1 xe^{-x}dx\).`,
        html`Find \(\int\dfrac{2}{x^2-4}dx\).`,
        html`Volume when \(y=\sqrt x\), \(0\le x\le4\), rotates about \(x\)-axis.`,
      ],
    },
    {
      slug: "numerical-solution-of-equations",
      code: "3.6",
      title: "Numerical solution of equations",
      summary: html`P2 iteration plus the trapezium rule for \(\int_a^b f(x)\,dx\) and error awareness.`,
      points: [
        "Sign change and iteration as in P2",
        "Trapezium rule: \(\dfrac h2\bigl(y_0+y_n+2\sum_{i=1}^{n-1}y_i\bigr)\)",
        "Choose strip width \(h=(b-a)/n\)",
        "Overestimate/underestimate for concave up/down with increasing \(f\) (standard cases)",
      ],
      blocks: [
        {
          heading: "Trapezium setup",
          body: html`<p>Divide \([a,b]\) into \(n\) equal strips, \(h=\dfrac{b-a}{n}\), \(x_i=a+ih\), \(y_i=f(x_i)\).</p>
          <p>\[T=\frac h2\bigl(y_0+y_n+2(y_1+y_2+\cdots+y_{n-1})\bigr).\]</p>`,
        },
        {
          heading: "Accuracy",
          body: html`<p>More strips improve accuracy. For convex \(f\) on \([a,b]\), trapezium rule overestimates; for concave, underestimates (sign of \(f''\) on interval).</p>`,
        },
        {
          heading: "Combined questions",
          body: html`<p>Sometimes estimate an area numerically then compare with exact integral from P3 methods.</p>`,
        },
        {
          heading: "Iteration recap",
          body: html`<p>Same presentation as P2: bracket, formula, table, answer to required accuracy.</p>`,
        },
      ],
      example: {
        prompt: html`Use the trapezium rule with 4 strips to estimate \(\displaystyle\int_0^2 x^2\,dx\).`,
        steps: [
          html`\(h=0.5\); \(x=0,0.5,1,1.5,2\Rightarrow y=0,0.25,1,2.25,4\).`,
          html`\(T=\dfrac{0.5}{2}(0+4+2(0.25+1+2.25))=2.75\).`,
          html`Exact \(\int_0^2 x^2dx=\dfrac83\approx2.667\) — modest overestimate (convex \(f\)).`,
        ],
        answer: html`\(T=2.75\).`,
      },
      mistakes: [
        html`Wrong \(h\) or missing factor 2 on interior ordinates.`,
        html`Using Simpson’s rule when syllabus asks trapezium.`,
      ],
      practice: [
        html`Trapezium estimate for \(\int_1^3 \dfrac1x dx\) with \(n=4\).`,
        html`Iterate \(x_{n+1}=\dfrac12(x_n+7/x_n)\) for \(\sqrt7\).`,
        html`Compare trapezium and exact \(\int_0^{\pi/2}\sin xdx\) with \(n=2\).`,
      ],
    },
    {
      slug: "vectors",
      code: "3.7",
      title: "Vectors",
      summary: html`2D and 3D vectors: magnitude, unit vectors, scalar product, angle, lines \(r=a+tb\), intersections, perpendicularity.`,
      points: [
        "Position and displacement; \(\mathbf{a}+\mathbf{b}\), \(k\mathbf{a}\)",
        "Magnitude \(|\mathbf{a}|=\sqrt{a_1^2+a_2^2+a_3^2}\); unit vector \(\hat{\mathbf{a}}=\mathbf{a}/|\mathbf{a}|\)",
        "Scalar product \(\mathbf{a}\cdot\mathbf{b}=|\mathbf{a}||\mathbf{b}|\cos\theta\)",
        "Line equation and test for intersection / skew in 3D",
      ],
      blocks: [
        {
          heading: "Basics",
          body: html`<p>Component form \(\mathbf{v}=\begin{pmatrix}x\\y\\z\end{pmatrix}\). Distance between points \(A\) and \(B\) is \(|\overrightarrow{AB}|\).</p>`,
        },
        {
          heading: "Scalar product",
          body: html`<p>Algebraically \(\mathbf{a}\cdot\mathbf{b}=a_1b_1+a_2b_2+a_3b_3\). Perpendicular \(\Leftrightarrow\mathbf{a}\cdot\mathbf{b}=0\). Angle \(\cos\theta=\dfrac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{a}||\mathbf{b}|}\).</p>`,
        },
        {
          heading: "Lines",
          body: html`<p>Vector form \(\mathbf{r}=\mathbf{a}+t\mathbf{b}\). Point on line: substitute \(t\). Intersection: equate two \(\mathbf{r}\) expressions or solve simultaneous linear equations from components.</p>`,
        },
        {
          heading: "Perpendicular distance ideas",
          body: html`<p>Foot of perpendicular from point to line uses projection or \(\overrightarrow{AP}\cdot\mathbf{b}=0\) where \(P\) is on line.</p>`,
        },
      ],
      example: {
        prompt: html`Find angle between \(\mathbf{a}=\begin{pmatrix}1\\2\\-2\end{pmatrix}\) and \(\mathbf{b}=\begin{pmatrix}3\\-1\\1\end{pmatrix}\).`,
        steps: [
          html`\(\mathbf{a}\cdot\mathbf{b}=3-2-2=-1\).`,
          html`\(|\mathbf{a}|=3\), \(|\mathbf{b}|=\sqrt{11}\).`,
          html`\(\cos\theta=\dfrac{-1}{3\sqrt{11}}\Rightarrow \theta\approx96.0^\circ\).`,
        ],
        answer: html`\(\theta\approx96.0^\circ\).`,
      },
      mistakes: [
        html`Confusing scalar product with vector product (not on syllabus at this level as cross product focus).`,
        html`Using \(\cos\theta=\mathbf{a}\cdot\mathbf{b}\) without dividing by magnitudes.`,
        html`Assuming two lines in 3D must intersect (they may be skew).`,
      ],
      practice: [
        html`Unit vector in direction of \((4,-3)\).`,
        html`Find intersection of \(\mathbf{r}=\mathbf{i}+t(2\mathbf{j}-\mathbf{k})\) and \(\mathbf{r}=2\mathbf{i}+\mathbf{j}+s(\mathbf{i}+\mathbf{k})\) if it exists.`,
        html`Show vectors \((1,2,1)\) and \((2,1,-1)\) are perpendicular.`,
      ],
    },
    {
      slug: "differential-equations",
      code: "3.8",
      title: "Differential equations",
      summary: html`Form a DE from context, solve by separating variables, apply initial condition for a particular solution.`,
      points: [
        "Set up \(\dfrac{dy}{dx}\) or \(\dfrac{dy}{dt}\) from wording",
        "Separable: \(\dfrac{dy}{g(y)}=h(x)dx\) then integrate both sides",
        "General solution includes constant \(C\); particular from initial/boundary data",
        "Interpret solution in context (e.g. limiting value)",
      ],
      blocks: [
        {
          heading: "Modelling",
          body: html`<p>Rate proportional to quantity → \(\dfrac{dN}{dt}=kN\). Rate proportional to difference → cooling type \(\dfrac{dT}{dt}=-k(T-T_0)\). Read constants from assumptions.</p>`,
        },
        {
          heading: "Separation of variables",
          body: html`<p>Rearrange so all \(y\) terms with \(dy\) and \(x\) terms with \(dx\). Integrate with \(+C\) on one side only is fine, then use initial condition.</p>`,
        },
        {
          heading: "Log solutions",
          body: html`<p>\(\int\dfrac{dy}{y}=\ln|y|+C\) — apply laws to match given form. Exponential forms often cleaner after exponentiating.</p>`,
        },
        {
          heading: "Validity",
          body: html`<p>State restrictions e.g. \(y&gt;0\) if \(\ln y\) appeared; comment if model breaks for large \(t\).</p>`,
        },
      ],
      example: {
        prompt: html`Solve \(\dfrac{dy}{dx}=3y\) given \(y=2\) when \(x=0\).`,
        steps: [
          html`\(\dfrac{dy}{y}=3dx\Rightarrow \ln|y|=3x+C\).`,
          html`\(y=Ae^{3x}\); \(x=0\Rightarrow y=2= A\).`,
        ],
        answer: html`\(y=2e^{3x}\).`,
      },
      mistakes: [
        html`Integrating \(\int dy/y\) as \(y\) instead of \(\ln|y|\).`,
        html`Forgetting \(+C\) before applying initial condition.`,
        html`Separating incorrectly when \(x\) and \(y\) are entangled non-separably.`,
      ],
      practice: [
        html`Solve \(\dfrac{dy}{dx}=\dfrac{x}{y}\), \(y&gt;0\), \(y(1)=2\).`,
        html`Form and solve DE: rate of cooling proportional to excess temperature.`,
        html`Find \(\lim_{t\to\infty} N(t)\) for \(\dfrac{dN}{dt}=2-0.1N\), \(N(0)=50\).`,
      ],
    },
    {
      slug: "complex-numbers",
      code: "3.9",
      title: "Complex numbers",
      summary: html`Argand diagram, modulus–argument form, multiply/divide in mod-arg, loci \(|z-a|=k\) and \(\arg(z-a)=\theta\).`,
      points: [
        "Algebra \(z=a+bi\); conjugate \(z^*=a-bi\), \(zz^*=|z|^2\)",
        "Modulus \(r=|z|\), argument \(\theta=\arg z\), \(z=r(\cos\theta+i\sin\theta)=re^{i\theta}\)",
        "Multiply: moduli multiply, arguments add; divide: moduli divide, arguments subtract",
        "Loci: circle centre \(a\) radius \(k\); half-line from \(a\) at angle \(\theta\)",
      ],
      blocks: [
        {
          heading: "Forms and Argand",
          body: html`<p>Plot \(a+bi\) as \((a,b)\). \(|z|=\sqrt{a^2+b^2}\), \(\arg z\) by quadrant from \(\tan^{-1}(b/a)\) with care at \(a=0\).</p>`,
        },
        {
          heading: "Mod-arg arithmetic",
          body: html`<p>If \(z_1=r_1 e^{i\theta_1}\), \(z_2=r_2 e^{i\theta_2}\), then \(z_1z_2=r_1r_2 e^{i(\theta_1+\theta_2)}\), \(z_1/z_2=\dfrac{r_1}{r_2}e^{i(\theta_1-\theta_2)}\).</p>`,
        },
        {
          heading: "Loci",
          body: html`<p>\(|z-a|=k\): circle centre \(a\), radius \(k\). \(\arg(z-a)=\alpha\): ray from \(a\) in direction \(\alpha\) (often a half-line excluding \(z=a\)).</p>
          <p>Combination loci appear as arcs or points satisfying both conditions.</p>`,
        },
        {
          heading: "Converting forms",
          body: html`<p>Cartesian \(\leftrightarrow\) mod-arg for multiplication/division; return to \(a+bi\) for addition or geometry questions.</p>`,
        },
      ],
      example: {
        prompt: html`Given \(z_1=1+i\sqrt3\) and \(z_2=2i\), find \(z_1/z_2\) in the form \(a+bi\).`,
        steps: [
          html`\(z_1=2e^{i\pi/3}\), \(z_2=2e^{i\pi/2}\Rightarrow z_1/z_2=e^{-i\pi/6}=\cos(-\pi/6)+i\sin(-\pi/6)\).`,
          html`\(=\dfrac{\sqrt3}{2}-\dfrac12 i\).`,
        ],
        answer: html`\(\dfrac{\sqrt3}{2}-\dfrac12 i\).`,
      },
      mistakes: [
        html`Wrong quadrant for \(\arg z\) when \(a&lt;0\).`,
        html`Adding arguments when the operation is addition of complex numbers in Cartesian form.`,
        html`Drawing \(\arg(z-a)=\theta\) as full circle instead of ray.`,
      ],
      practice: [
        html`Find \(|3-4i|\) and \(\arg(3-4i)\).`,
        html`Sketch \(|z-2i|=3\) on an Argand diagram.`,
        html`Solve \(z^2+4=0\) in the form \(a+bi\).`,
      ],
    },
  ],
};