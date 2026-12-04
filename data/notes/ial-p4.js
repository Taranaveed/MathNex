const html = String.raw;

module.exports = {
  slug: "pure-mathematics-4",
  number: "04",
  code: "P4",
  title: "Pure Mathematics 4",
  tone: "ink",
  status: "ready",
  summary:
    "Edexcel International A Level WMA14: proof by induction, further partial fractions, the binomial series for rational powers, connected rates and further differentiation, volumes and parametric integration, vectors in 2D and 3D, and first-order differential equations.",
  topics: [
    {
      slug: "proof-by-induction",
      code: "4.1",
      title: "Proof by induction",
      summary: html`Induction proves a statement for all positive integers by showing a base case and a step that passes truth from \(n=k\) to \(n=k+1\).`,
      points: [
        "Understand the structure: basis, assumption, inductive step, conclusion",
        "Prove summation formulae such as \(\sum r^2\) and \(\sum r^3\)",
        "Prove divisibility results, e.g. \(7^n-1\) is divisible by \(6\)",
        "Prove statements about recurrence relations and matrix powers (where given)",
        "Write a complete, correctly worded conclusion",
      ],
      blocks: [
        {
          heading: "Teacher method: the four-part structure",
          body: html`<ol>
            <li><strong>Basis:</strong> show the statement is true for \(n=1\) (or the stated starting value).</li>
            <li><strong>Assumption:</strong> assume it is true for \(n=k\), where \(k\) is a positive integer.</li>
            <li><strong>Step:</strong> show it then holds for \(n=k+1\), using the assumption explicitly.</li>
            <li><strong>Conclusion:</strong> "If the statement is true for \(n=k\) then it is true for \(n=k+1\). Since it is true for \(n=1\), it is true for all positive integers \(n\) by mathematical induction."</li>
          </ol>
          <p>Marks depend on this wording; do not omit the conclusion.</p>`,
        },
        {
          heading: "Teacher method: sums and divisibility",
          body: html`<p><strong>Sums:</strong> \(\displaystyle\sum_{r=1}^{k+1}f(r)=\sum_{r=1}^{k}f(r)+f(k+1)\). Replace the first part by the assumed formula, then factorise to match the target formula with \(n=k+1\). Work towards the known target; factorise common factors like \((k+1)\).</p>
          <p><strong>Divisibility:</strong> for "\(f(n)\) divisible by \(m\)", assume \(f(k)=mP\) for some integer \(P\). Compute \(f(k+1)-af(k)\) (choose \(a\) to cancel the unwanted term) and show it is a multiple of \(m\). Example: \(7^{k+1}-1=7(7^k-1)+6\); with \(7^k-1=6P\) this gives \(6(7P+1)\).</p>
          <p><strong>Recurrence:</strong> given \(u_{n+1}=2u_n+1\), \(u_1=1\), prove \(u_n=2^n-1\) by assuming \(u_k=2^k-1\) then \(u_{k+1}=2(2^k-1)+1=2^{k+1}-1\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>"Prove by induction that \(\displaystyle\sum_{r=1}^nr(r+1)=\tfrac13n(n+1)(n+2)\)."</li>
            <li>"Prove that \(3^{2n}+7\) is divisible by 8 (or \(n^3+2n\) is divisible by 3)."</li>
            <li>"Given \(u_{n+1}=\dots\), prove that \(u_n=\dots\)."</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Prove by induction that \(\displaystyle\sum_{r=1}^{n}r^2=\dfrac{n(n+1)(2n+1)}{6}\) for all positive integers \(n\).`,
        steps: [
          html`Basis \(n=1\): LHS \(=1\); RHS \(=\dfrac{1\cdot2\cdot3}{6}=1\). True.`,
          html`Assume true for \(n=k\): \(\displaystyle\sum_{r=1}^kr^2=\dfrac{k(k+1)(2k+1)}{6}\).`,
          html`For \(n=k+1\): \(\displaystyle\sum_{r=1}^{k+1}r^2=\dfrac{k(k+1)(2k+1)}6+(k+1)^2=\dfrac{(k+1)\left[k(2k+1)+6(k+1)\right]}{6}\).`,
          html`Simplify the bracket: \(2k^2+k+6k+6=2k^2+7k+6=(k+2)(2k+3)\).`,
          html`So the sum \(=\dfrac{(k+1)(k+2)(2k+3)}{6}=\dfrac{(k+1)((k+1)+1)(2(k+1)+1)}{6}\), which is the formula with \(n=k+1\).`,
          html`Conclusion: true for \(n=1\) and if true for \(n=k\) then true for \(n=k+1\), so true for all positive integers \(n\).`,
        ],
        answer: html`\(\displaystyle\sum_{r=1}^nr^2=\dfrac{n(n+1)(2n+1)}6\) (proved by induction).`,
      },
      mistakes: [
        html`Omitting the base case, or the conclusion sentence.`,
        html`Not stating the assumption "assume true for \(n=k\)".`,
        html`Starting the step by assuming the \(n=k+1\) result (circular reasoning).`,
        html`Writing \(f(k+1)\) incorrectly, e.g. forgetting to change every \(n\) to \(k+1\).`,
      ],
      practice: [
        html`Prove by induction that \(\displaystyle\sum_{r=1}^{n}r(r+1)=\tfrac13n(n+1)(n+2)\).`,
        html`Prove that \(5^n+3\) is divisible by \(4\) for all positive integers \(n\).`,
        html`Given \(u_1=3\) and \(u_{n+1}=3u_n-2\), prove that \(u_n=2\times3^{n-1}+1\).`,
      ],
    },
    {
      slug: "partial-fractions-further-algebra",
      code: "4.2",
      title: "Partial fractions and further algebra",
      summary: html`P4 consolidates partial fractions, including improper forms and repeated factors, and uses them as a first step in integration, expansion and differential equations.`,
      points: [
        "Resolve improper fractions by division, then decompose the remainder",
        "Handle repeated linear factors and combinations of types",
        "Use partial fractions for integration, e.g. \(\int\dfrac{A}{x-a}dx\)",
        "Use partial fractions to build series (binomial) and to solve separable equations",
        "Check results by substituting a value of \(x\)",
      ],
      blocks: [
        {
          heading: "Teacher method: improper fractions",
          body: html`<p>If the degree of the numerator is at least that of the denominator, divide first. For \(\dfrac{2x^2+7x+7}{(x+1)(x+3)}\) the denominator expands to \(x^2+4x+3\), so
          \[\frac{2x^2+7x+7}{x^2+4x+3}=2+\frac{-x+1}{(x+1)(x+3)}.\]
          Then decompose the proper remainder. Alternatively, write \(\equiv A+\dfrac B{x+1}+\dfrac C{x+3}\) and find \(A\) by comparing \(x^2\) coefficients.</p>`,
        },
        {
          heading: "Teacher method: general strategy",
          body: html`<ol>
            <li>Factorise the denominator completely.</li>
            <li>Decide the form of decomposition (linear, repeated, quadratic, improper).</li>
            <li>Multiply through by the denominator to form an identity.</li>
            <li>Substitute roots for easy constants, equate coefficients for the rest.</li>
            <li>Verify by substituting another \(x\) value.</li>
          </ol>
          <p>Integration: \(\displaystyle\int\dfrac{A}{x-a}dx=A\ln|x-a|\) and \(\displaystyle\int\dfrac{B}{(x-a)^2}dx=-\dfrac{B}{x-a}\). Combine logs at the end using \(a\ln p-b\ln q=\ln\dfrac{p^a}{q^b}\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Partial fractions followed by exact integration with limits.</li>
            <li>Partial fractions followed by binomial expansion of each part, then collecting.</li>
            <li>Partial fractions used to separate variables and integrate in a differential equation.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`(a) Express \(\dfrac{2x^2+7x+7}{(x+1)(x+3)}\) in the form \(A+\dfrac{B}{x+1}+\dfrac{C}{x+3}\). (b) Hence find \(\displaystyle\int_0^1\dfrac{2x^2+7x+7}{(x+1)(x+3)}dx\), giving the answer as \(p+\ln q\).`,
        steps: [
          html`(a) \(2x^2+7x+7\equiv A(x+1)(x+3)+B(x+3)+C(x+1)\). Comparing \(x^2\): \(A=2\).`,
          html`\(x=-1\): \(2-7+7=2=2B\Rightarrow B=1\). \(x=-3\): \(18-21+7=4=-2C\Rightarrow C=-2\).`,
          html`So the expression is \(2+\dfrac1{x+1}-\dfrac2{x+3}\). Check at \(x=0\): \(\dfrac73=2+1-\dfrac23\). \(\checkmark\)`,
          html`(b) \(\displaystyle\int_0^1\left(2+\dfrac1{x+1}-\dfrac2{x+3}\right)dx=\left[2x+\ln(x+1)-2\ln(x+3)\right]_0^1\).`,
          html`At \(1\): \(2+\ln2-2\ln4=2-3\ln2\). At \(0\): \(-2\ln3\).`,
          html`Difference: \(2-3\ln2+2\ln3=2+\ln\dfrac98\).`,
        ],
        answer: html`(a) \(2+\dfrac1{x+1}-\dfrac2{x+3}\). (b) \(2+\ln\dfrac98\).`,
      },
      mistakes: [
        html`Integrating \(\dfrac1{x+3}\) as \(\ln x+3\) rather than \(\ln|x+3|\).`,
        html`Forgetting the constant \(A\) in an improper fraction, so the \(x^2\) coefficient does not match.`,
        html`Not combining logs into a single \(\ln\) when the question asks for \(p+\ln q\) form.`,
        html`Decomposing before dividing an improper fraction.`,
      ],
      practice: [
        html`Express \(\dfrac{3x^2+x-2}{(x+2)(x-1)}\) in partial fractions.`,
        html`Find \(\displaystyle\int\dfrac{x+7}{(x+1)(x-2)}dx\).`,
        html`Express \(\dfrac{8}{x(x+2)^2}\) in partial fractions and hence find \(\displaystyle\int_1^2\dfrac{8}{x(x+2)^2}dx\).`,
      ],
    },
    {
      slug: "binomial-rational-powers",
      code: "4.3",
      title: "Binomial expansion for rational powers",
      summary: html`The binomial series for any rational \(n\) gives an infinite expansion valid only when \(|x|\) is small enough; it supports approximations and partial-fraction expansions.`,
      points: [
        "State and use \((1+x)^n=1+nx+\dfrac{n(n-1)}{2!}x^2+\dots\) for rational \(n\)",
        "State the validity condition \(|x|&lt;1\) (or \(\left|\dfrac{bx}{a}\right|&lt;1\))",
        "Expand \((a+bx)^n\) by factoring out \(a^n\)",
        "Use expansions to approximate numbers and roots",
        "Expand fractions after resolving into partial fractions",
      ],
      blocks: [
        {
          heading: "Teacher method: always reduce to (1+X)ⁿ",
          body: html`<p>\[(1+X)^n=1+nX+\frac{n(n-1)}{2!}X^2+\frac{n(n-1)(n-2)}{3!}X^3+\cdots,\quad|X|&lt;1.\]</p>
          <p>For \((a+bx)^n\): factor out \(a\) first, \((a+bx)^n=a^n\left(1+\dfrac bax\right)^n\), then set \(X=\dfrac bax\). The expansion is valid when \(\left|\dfrac{bx}{a}\right|&lt;1\), i.e. \(|x|&lt;\left|\dfrac ab\right|\). <strong>Do not forget \(a^n\)</strong> as a multiplier of the whole series.</p>
          <p>Expansions are infinite, so unlike the positive integer case there are no coefficients "\(\binom nr\)": use the falling product directly.</p>
          <p>Mini-example: \((1+2x)^{1/2}=1+x-\dfrac{x^2}2+\dfrac{x^3}2-\cdots\) valid for \(|x|&lt;\tfrac12\).</p>`,
        },
        {
          heading: "Teacher method: approximations and fractions",
          body: html`<p>To approximate \(\sqrt{1.04}\) use \((1+x)^{1/2}\) with \(x=0.04\): \(1+0.02-0.0002=1.0198\). The substitution must lie in the validity range. For fractions \(\dfrac{1}{(2+3x)^2}\) rewrite as \((2+3x)^{-2}\). For combined fractions, decompose into partial fractions, expand each term separately, then add the series (the validity is the intersection of the individual ranges).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Expand \((4+x)^{-1/2}\) or \((2-3x)^{-2}\) up to \(x^3\), with the range of validity.</li>
            <li>Use an expansion to estimate a root or fraction to a given accuracy, then comment on error.</li>
            <li>Partial fractions then expansion to \(x^2\) or \(x^3\).</li>
            <li>Find an unknown constant from a given coefficient in an expansion.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Expand \(\dfrac{1}{(2+3x)^2}\) in ascending powers of \(x\) up to and including the term in \(x^3\), and state the range of validity.`,
        steps: [
          html`\((2+3x)^{-2}=2^{-2}\left(1+\dfrac{3x}{2}\right)^{-2}=\dfrac14\left(1+\dfrac{3x}2\right)^{-2}\).`,
          html`With \(X=\tfrac{3x}2\): \((1+X)^{-2}=1-2X+3X^2-4X^3+\cdots\).`,
          html`\(=1-3x+\dfrac{27x^2}{4}-\dfrac{27x^3}{2}+\cdots\)`,
          html`Multiply by \(\tfrac14\): \(\dfrac14-\dfrac{3x}4+\dfrac{27x^2}{16}-\dfrac{27x^3}{8}+\cdots\)`,
          html`Valid when \(\left|\dfrac{3x}{2}\right|&lt;1\), i.e. \(|x|&lt;\dfrac23\).`,
        ],
        answer: html`\(\dfrac14-\dfrac34x+\dfrac{27}{16}x^2-\dfrac{27}8x^3+\cdots\), valid for \(|x|&lt;\dfrac23\).`,
      },
      mistakes: [
        html`Forgetting to factor out \(a^n\) before expanding \((a+bx)^n\).`,
        html`Using the validity condition \(|x|&lt;1\) rather than \(\left|\dfrac{bx}{a}\right|&lt;1\).`,
        html`Mis-signing the coefficients with negative powers, e.g. \((-2)(-3)/2!=+3\).`,
        html`Using the expansion for \(x\) outside the range of validity.`,
      ],
      practice: [
        html`Expand \((1-4x)^{1/2}\) up to \(x^3\) and state the validity range.`,
        html`Expand \(\dfrac{1}{\sqrt{4+x}}\) in ascending powers of \(x\) up to \(x^2\), and use it to estimate \(\dfrac1{\sqrt{4.1}}\).`,
        html`Express \(\dfrac{5x+1}{(1+x)(1-2x)}\) in partial fractions and expand in ascending powers of \(x\) up to \(x^2\).`,
      ],
    },
    {
      slug: "differentiation-further",
      code: "4.4",
      title: "Differentiation (further)",
      summary: html`P4 applies differentiation to connected rates of change, second derivatives for parametric and implicit curves, and building models used in differential equations.`,
      points: [
        "Connected rates of change using the chain rule \(\dfrac{dy}{dt}=\dfrac{dy}{dx}\dfrac{dx}{dt}\)",
        "Differentiate parametric equations twice: \(\dfrac{d^2y}{dx^2}\)",
        "Find stationary points and tangents/normals of parametric and implicit curves",
        "Differentiate \(a^x\), and use \(\dfrac{dx}{dy}=1\Big/\dfrac{dy}{dx}\)",
        "Form differential equations from rate statements",
      ],
      blocks: [
        {
          heading: "Teacher method: connected rates",
          body: html`<p>Identify three quantities: the rate you want, the rate you know, and the link between the variables. Then write the chain:
          \[\frac{dr}{dt}=\frac{dr}{dV}\times\frac{dV}{dt}\quad\text{or equivalently}\quad\frac{dV}{dt}=\frac{dV}{dr}\frac{dr}{dt}.\]
          Steps: (1) write the formula connecting the variables (volume, area); (2) differentiate it with respect to the radius (or other variable); (3) substitute the given rate and the instantaneous value; (4) <strong>include units and the sign</strong> (a negative sign indicates decreasing).</p>`,
        },
        {
          heading: "Teacher method: second derivative for parametric curves",
          body: html`<p>First \(\dfrac{dy}{dx}=\dfrac{dy/dt}{dx/dt}\). Then
          \[\frac{d^2y}{dx^2}=\frac{\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)}{\dfrac{dx}{dt}}.\]
          Mini-example: \(x=t^2\), \(y=t^3\). \(\dfrac{dy}{dx}=\dfrac{3t^2}{2t}=\dfrac{3t}{2}\); \(\dfrac d{dt}\left(\dfrac{3t}2\right)=\dfrac32\); \(\dfrac{d^2y}{dx^2}=\dfrac{3/2}{2t}=\dfrac3{4t}\). Use the sign of this at a stationary point to classify it.</p>
          <p>For implicit curves, differentiate the result for \(\dfrac{dy}{dx}\) again with respect to \(x\), substituting \(\dfrac{dy}{dx}\) whenever it appears.</p>`,
        },
        {
          heading: "Teacher method: inverse rate and tangents",
          body: html`<p>If \(\dfrac{dy}{dx}\) is known: \(\dfrac{dx}{dy}=\dfrac{1}{dy/dx}\) (gradient of the curve viewed with \(y\) as the input). A vertical tangent occurs where \(\dfrac{dy}{dx}\) is undefined (\(\dfrac{dx}{dt}=0\) for parametrics). For \(y=a^x\) use \(\dfrac{dy}{dx}=a^x\ln a\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Sphere/cone/cylinder with volume or area changing at a stated rate; find the rate of change of radius, height or surface area.</li>
            <li>Parametric curve: tangent, normal, stationary points, and where the tangent meets the axes.</li>
            <li>Show that a tangent/normal passes through a given point; find a parameter value.</li>
            <li>Form a differential equation from a word statement such as "the rate of increase is proportional to the square root of the volume".</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`The volume of a sphere is increasing at a constant rate of \(20\ \text{cm}^3\text{s}^{-1}\). Find (a) the rate of increase of the radius when \(r=5\) cm, (b) the rate of increase of the surface area at that instant.`,
        steps: [
          html`\(V=\dfrac43\pi r^3\Rightarrow\dfrac{dV}{dr}=4\pi r^2\). Given \(\dfrac{dV}{dt}=20\).`,
          html`(a) \(\dfrac{dr}{dt}=\dfrac{dV/dt}{dV/dr}=\dfrac{20}{4\pi r^2}\). At \(r=5\): \(\dfrac{20}{100\pi}=\dfrac1{5\pi}\approx0.0637\ \text{cm s}^{-1}\).`,
          html`(b) \(S=4\pi r^2\Rightarrow\dfrac{dS}{dr}=8\pi r\).`,
          html`\(\dfrac{dS}{dt}=\dfrac{dS}{dr}\dfrac{dr}{dt}=8\pi(5)\cdot\dfrac1{5\pi}=8\ \text{cm}^2\text{s}^{-1}\).`,
        ],
        answer: html`(a) \(\dfrac1{5\pi}\approx0.0637\ \text{cm s}^{-1}\). (b) \(8\ \text{cm}^2\text{s}^{-1}\).`,
      },
      mistakes: [
        html`Treating \(\dfrac{dV}{dt}\) as \(\dfrac{dV}{dr}\), skipping the chain.`,
        html`Substituting the instant value of \(r\) before differentiating the formula.`,
        html`Leaving out units or a negative sign for a decreasing quantity.`,
        html`Differentiating \(\dfrac{dy}{dx}\) with respect to \(t\) and calling it \(\dfrac{d^2y}{dx^2}\) without dividing by \(\dfrac{dx}{dt}\).`,
      ],
      practice: [
        html`A circular oil slick has radius \(r\) m with area increasing at \(3\) m\(^2\)s\(^{-1}\). Find \(\dfrac{dr}{dt}\) when \(r=10\).`,
        html`For \(x=2t+1\), \(y=t^2-4t\), find \(\dfrac{dy}{dx}\), \(\dfrac{d^2y}{dx^2}\) and the coordinates of the stationary point.`,
        html`Water leaks from a cube of side \(x\) cm with the volume decreasing at \(12\) cm\(^3\)s\(^{-1}\). Find \(\dfrac{dx}{dt}\) when \(x=4\).`,
      ],
    },
    {
      slug: "integration-further",
      code: "4.5",
      title: "Integration (volumes, parametric, rates)",
      summary: html`Further integration applies calculus to volumes of revolution, areas given by parametric equations, and accumulated change from a rate.`,
      points: [
        "Volume of revolution about the \(x\)-axis: \(V=\pi\int y^2\,dx\)",
        "Volume about the \(y\)-axis: \(V=\pi\int x^2\,dy\)",
        "Volumes of regions bounded by two curves (outer minus inner)",
        "Area under a parametric curve: \(\displaystyle\int y\dfrac{dx}{dt}dt\)",
        "Use integration to model total change from a rate and recover quantities from derivatives",
      ],
      blocks: [
        {
          heading: "Teacher method: volumes of revolution",
          body: html`<p>Rotating the region under \(y=f(x)\) from \(x=a\) to \(x=b\) through \(2\pi\) about the \(x\)-axis gives
          \[V=\pi\int_a^by^2\,dx.\]
          About the \(y\)-axis: express \(x^2\) in terms of \(y\) and use \(V=\pi\int_{c}^{d}x^2\,dy\) with \(y\)-limits. For a region between two curves, subtract the <em>squares</em>, outer minus inner: \(V=\pi\int(y_{\text{outer}}^2-y_{\text{inner}}^2)dx\). Not \((y_{\text{outer}}-y_{\text{inner}})^2\).</p>
          <p>Simple mini-example: \(y=e^{x}\), \(0\le x\le1\): \(V=\pi\int_0^1e^{2x}dx=\dfrac\pi2(e^2-1)\). About the \(y\)-axis for \(y=x^2\) with \(0\le y\le4\): \(V=\pi\int_0^4y\,dy=8\pi\).</p>`,
        },
        {
          heading: "Teacher method: parametric integration",
          body: html`<p>For \(x=x(t)\), \(y=y(t)\), area under the curve between \(t_1\) and \(t_2\): \(\displaystyle A=\int_{t_1}^{t_2}y\frac{dx}{dt}\,dt\). Convert the \(x\)-limits into \(t\)-limits by solving \(x(t)=\dots\). Volume: \(V=\pi\displaystyle\int y^2\frac{dx}{dt}\,dt\).</p>
          <p>Example: \(x=t^2\), \(y=2t\), \(0\le t\le2\): \(A=\int_0^22t\cdot2t\,dt=\left[\dfrac{4t^3}{3}\right]_0^2=\dfrac{32}{3}\). (Check with \(y=2\sqrt x\): \(\int_0^42\sqrt x\,dx=\dfrac{32}{3}\).)</p>`,
        },
        {
          heading: "Teacher method: rates and accumulation",
          body: html`<p>If \(\dfrac{dV}{dt}=f(t)\), then \(V=\int f(t)\,dt\) with the constant fixed by an initial condition. The change over \([t_1,t_2]\) is \(\int_{t_1}^{t_2}f(t)\,dt\). Use integration by parts, substitution or partial fractions as needed; give exact answers if requested.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Find the exact volume when the region under \(y=\dots\) is rotated about the \(x\)-axis.</li>
            <li>Region between a curve and a line, rotated: subtract squares.</li>
            <li>Parametric area or volume, with limits found from the parameter.</li>
            <li>A tank, population or concentration whose rate of change is given; find the total after a time.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`The region \(R\) is bounded by the curve \(y=\sqrt x\) and the line \(y=x\). Find the exact volume generated when \(R\) is rotated through \(2\pi\) radians about the \(x\)-axis.`,
        steps: [
          html`Intersections: \(\sqrt x=x\Rightarrow x=0\) or \(x=1\).`,
          html`On \((0,1)\), \(\sqrt x\ge x\), so \(y=\sqrt x\) is the outer curve and \(y=x\) the inner.`,
          html`\(V=\pi\displaystyle\int_0^1\left[(\sqrt x)^2-x^2\right]dx=\pi\int_0^1(x-x^2)\,dx\).`,
          html`\(=\pi\left[\dfrac{x^2}{2}-\dfrac{x^3}{3}\right]_0^1=\pi\left(\dfrac12-\dfrac13\right)=\dfrac\pi6\).`,
        ],
        answer: html`\(V=\dfrac{\pi}{6}\).`,
      },
      mistakes: [
        html`Using \(\pi\int y\,dx\) rather than \(\pi\int y^2\,dx\).`,
        html`Squaring the difference \((y_1-y_2)^2\) instead of subtracting the squares.`,
        html`Forgetting to change the limits to \(t\)-values in a parametric integral.`,
        html`Using \(x^2\) in terms of \(x\) for a rotation about the \(y\)-axis, instead of rewriting in terms of \(y\).`,
      ],
      practice: [
        html`The region under \(y=\sqrt{4-x}\), \(0\le x\le4\), is rotated about the \(x\)-axis. Find the exact volume.`,
        html`Find the area under the curve \(x=t^3\), \(y=t^2\) from \(t=1\) to \(t=2\) (area under the curve between the corresponding \(x\)-values).`,
        html`Water flows into a tank at rate \(\dfrac{dV}{dt}=20+6t\) litres per minute. If \(V=50\) when \(t=0\), find \(V\) after \(10\) minutes.`,
      ],
    },
    {
      slug: "vectors",
      code: "4.6",
      title: "Vectors",
      summary: html`Vectors in two and three dimensions: magnitude, position vectors, the scalar product, vector equations of lines, and the angle and intersection of lines.`,
      points: [
        "Use \(\mathbf i,\mathbf j,\mathbf k\) notation and column vectors; magnitude \(|\mathbf a|=\sqrt{x^2+y^2+z^2}\)",
        "Position vectors and the vector \(\overrightarrow{AB}=\mathbf b-\mathbf a\)",
        "Scalar product \(\mathbf a\cdot\mathbf b=|\mathbf a||\mathbf b|\cos\theta\) and components form",
        "Vector equation of a line \(\mathbf r=\mathbf a+\lambda\mathbf d\) and the angle between lines",
        "Determine whether lines intersect, are parallel or skew; find the perpendicular distance from a point to a line",
      ],
      blocks: [
        {
          heading: "Teacher method: vectors, magnitude, scalar product",
          body: html`<p>For \(\mathbf a=\begin{pmatrix}a_1\\a_2\\a_3\end{pmatrix}\), \(|\mathbf a|=\sqrt{a_1^2+a_2^2+a_3^2}\). Unit vector in the direction of \(\mathbf a\): \(\hat{\mathbf a}=\dfrac{\mathbf a}{|\mathbf a|}\). The scalar product in components: \(\mathbf a\cdot\mathbf b=a_1b_1+a_2b_2+a_3b_3\), and
          \[\cos\theta=\frac{\mathbf a\cdot\mathbf b}{|\mathbf a||\mathbf b|}.\]
          Perpendicular vectors have \(\mathbf a\cdot\mathbf b=0\); parallel vectors are scalar multiples. For the angle at a vertex \(B\) of triangle \(ABC\) use \(\overrightarrow{BA}\) and \(\overrightarrow{BC}\) (both pointing <em>away</em> from \(B\)).</p>`,
        },
        {
          heading: "Teacher method: lines",
          body: html`<p>\(\mathbf r=\mathbf a+\lambda\mathbf d\): \(\mathbf a\) is a point on the line, \(\mathbf d\) the direction vector. Line through points \(A\) and \(B\): \(\mathbf r=\mathbf a+\lambda(\mathbf b-\mathbf a)\). To check if point \(P\) lies on a line, find \(\lambda\) from one component and verify the others.</p>
          <p><strong>Intersection of two lines:</strong> equate components of \(\mathbf r_1\) and \(\mathbf r_2\) (using different parameters \(\lambda,\mu\)). Solve two equations; <strong>test the third</strong>. If it holds, the lines intersect at that point; if not, they are skew (unless the direction vectors are parallel, in which case the lines are parallel or coincident).</p>
          <p><strong>Angle between lines:</strong> use the direction vectors and the scalar product (take the acute angle if asked). <strong>Distance from a point \(P\) to a line:</strong> find the foot \(F\) with \(\overrightarrow{PF}\cdot\mathbf d=0\), then \(|\overrightarrow{PF}|\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Given position vectors, show a triangle is right-angled or find an angle using the scalar product.</li>
            <li>Show that two lines intersect (or do not) and find the point of intersection and the angle between them.</li>
            <li>Find the foot of the perpendicular from a point to a line; the shortest distance.</li>
            <li>Find the position vector of a point dividing a line in a ratio, or the area of a triangle using \(\tfrac12|\overrightarrow{AB}||\overrightarrow{AC}|\sin\theta\).</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Lines \(l_1\) and \(l_2\) have equations \(\mathbf r=\begin{pmatrix}1\\2\\3\end{pmatrix}+\lambda\begin{pmatrix}1\\1\\2\end{pmatrix}\) and \(\mathbf r=\begin{pmatrix}1\\5\\4\end{pmatrix}+\mu\begin{pmatrix}2\\-1\\3\end{pmatrix}\). Show that they intersect, find the point of intersection, and the acute angle between the lines.`,
        steps: [
          html`Equate components: \(1+\lambda=1+2\mu\), \(2+\lambda=5-\mu\), \(3+2\lambda=4+3\mu\).`,
          html`First: \(\lambda=2\mu\). Into second: \(2+2\mu=5-\mu\Rightarrow\mu=1\), \(\lambda=2\).`,
          html`Check third: LHS \(3+4=7\); RHS \(4+3=7\). Consistent, so the lines intersect.`,
          html`Point: \(\lambda=2\) in \(l_1\): \(\begin{pmatrix}3\\4\\7\end{pmatrix}\).`,
          html`Directions \(\mathbf d_1=(1,1,2)\), \(\mathbf d_2=(2,-1,3)\): \(\mathbf d_1\cdot\mathbf d_2=2-1+6=7\); \(|\mathbf d_1|=\sqrt6\), \(|\mathbf d_2|=\sqrt{14}\).`,
          html`\(\cos\theta=\dfrac{7}{\sqrt{84}}=0.7638\Rightarrow\theta=40.2^\circ\).`,
        ],
        answer: html`Intersect at \((3,4,7)\); acute angle \(\approx40.2^\circ\).`,
      },
      mistakes: [
        html`Using the same parameter for both lines when equating components.`,
        html`Declaring lines intersect after solving only two of the three component equations.`,
        html`Finding the angle with the position-vector part instead of the direction vectors.`,
        html`Using \(\overrightarrow{AB}=\mathbf a-\mathbf b\) (order reversed).`,
      ],
      practice: [
        html`\(A(1,2,3)\), \(B(3,-1,4)\), \(C(2,0,6)\). Find \(\angle ABC\) to 1 d.p.`,
        html`Show that the lines \(\mathbf r=(1,0,2)+\lambda(1,1,1)\) and \(\mathbf r=(0,3,1)+\mu(2,-1,0)\) are skew.`,
        html`Find the shortest distance from \(P(4,1,2)\) to the line \(\mathbf r=(1,2,3)+\lambda(1,1,2)\).`,
      ],
    },
    {
      slug: "differential-equations",
      code: "4.7",
      title: "Differential equations",
      summary: html`First-order differential equations by separation of variables: forming equations from context, finding general and particular solutions, and interpreting the model.`,
      points: [
        "Recognise a separable equation \(\dfrac{dy}{dx}=f(x)g(y)\)",
        "Separate variables and integrate both sides, keeping a single constant",
        "Find particular solutions from initial conditions; express in the requested form",
        "Form equations from rates of change (growth, decay, tanks, cooling, proportion statements)",
        "Interpret solutions and limiting behaviour in context",
      ],
      blocks: [
        {
          heading: "Teacher method: separate and integrate",
          body: html`<p>For \(\dfrac{dy}{dx}=f(x)g(y)\): \(\displaystyle\int\frac{1}{g(y)}\,dy=\int f(x)\,dx\). Include one constant \(C\) after integrating, and apply the initial condition as soon as the general solution is found. For \(\dfrac{dy}{dx}=ky\): \(\ln|y|=kx+C\Rightarrow y=Ae^{kx}\) with \(A=\pm e^C\).</p>
          <p>When logs appear on both sides, combine them into the final form (e.g. \(\ln y=\tfrac12\ln(1+x^2)+C\Rightarrow y=A\sqrt{1+x^2}\)). Use partial fractions when the left side is something like \(\dfrac{1}{y(1-y)}\).</p>`,
        },
        {
          heading: "Teacher method: forming equations from words",
          body: html`<ul>
            <li>"The rate of increase of \(P\) is proportional to \(P\)": \(\dfrac{dP}{dt}=kP\).</li>
            <li>"The rate of decrease is proportional to the square root of \(h\)": \(\dfrac{dh}{dt}=-k\sqrt h\), with \(k&gt;0\).</li>
            <li>Tank problems: \(\dfrac{dV}{dt}=\text{rate in}-\text{rate out}\), with \(V=Ah\) for a tank of cross-sectional area \(A\).</li>
            <li>Newton cooling: \(\dfrac{d\theta}{dt}=-k(\theta-\theta_0)\); let \(u=\theta-\theta_0\).</li>
          </ul>
          <p>The sign of \(k\) is controlled by the context: write \(-k\) explicitly when the quantity decreases and keep \(k&gt;0\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Solve \(\dfrac{dy}{dx}=\dots\) given \(y=\dots\) at \(x=\dots\) and present \(y\) in terms of \(x\).</li>
            <li>Form a differential equation from a word model, then solve with two conditions to find \(k\) and a constant.</li>
            <li>Use the solution to predict long-term behaviour or time to reach a value.</li>
            <li>Partial fractions in separation, e.g. logistic-type models.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Solve \((1+x^2)\dfrac{dy}{dx}=xy\), given that \(y=2\) when \(x=0\), and \(y&gt;0\).`,
        steps: [
          html`Separate: \(\dfrac{1}{y}\,dy=\dfrac{x}{1+x^2}\,dx\).`,
          html`Integrate: \(\ln y=\tfrac12\ln(1+x^2)+C\) (using \(y>0\)).`,
          html`At \((0,2)\): \(\ln2=0+C\Rightarrow C=\ln2\).`,
          html`So \(\ln y=\ln\sqrt{1+x^2}+\ln2=\ln\left(2\sqrt{1+x^2}\right)\).`,
        ],
        answer: html`\(y=2\sqrt{1+x^2}\).`,
      },
      mistakes: [
        html`Integrating \(x\) and \(y\) terms with respect to the wrong variable, or failing to separate properly.`,
        html`Adding a constant on both sides, or forgetting it, which then produces the wrong particular solution.`,
        html`Using \(\ln y=\ln x+C\) and writing \(y=x+C\) instead of \(y=Ax\).`,
        html`Taking the wrong sign for a decreasing quantity, so the model grows instead of decays.`,
      ],
      practice: [
        html`Find the general solution of \(\dfrac{dy}{dx}=\dfrac{2x}{y}\) and the particular solution through \((0,3)\).`,
        html`The mass of a radioactive sample decays at a rate proportional to its mass \(m\). Initially \(m=80\) g and after 4 days \(m=40\) g. Form and solve the equation, then find \(m\) after 10 days.`,
        html`Solve \(\dfrac{dy}{dx}=y\cos x\) given \(y=1\) when \(x=0\).`,
      ],
    },
  ],
};
