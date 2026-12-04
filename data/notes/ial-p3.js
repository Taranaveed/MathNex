const html = String.raw;

module.exports = {
  slug: "pure-mathematics-3",
  number: "03",
  code: "P3",
  title: "Pure Mathematics 3",
  tone: "gold",
  status: "ready",
  summary:
    "Edexcel International A Level WMA13: algebraic methods and partial fractions, functions and modulus, compound-angle trigonometry, the full set of differentiation rules, integration techniques, and numerical methods.",
  topics: [
    {
      slug: "algebraic-methods",
      code: "3.1",
      title: "Algebraic methods and partial fractions",
      summary: html`P3 algebra upgrades P2 skills: proof by contradiction, simplifying algebraic fractions, and partial fractions with repeated and improper forms.`,
      points: [
        "Prove statements by contradiction (e.g. irrationality of \(\sqrt2\), infinitude of primes)",
        "Simplify, add, subtract, multiply and divide algebraic fractions",
        "Divide polynomials when the numerator degree is at least the denominator degree",
        "Decompose into partial fractions: distinct linear factors, repeated factor \((ax+b)^2\), and improper fractions",
        "Choose between substitution of values and equating coefficients",
      ],
      blocks: [
        {
          heading: "Teacher method: proof by contradiction",
          body: html`<p>Assume the opposite of what you want to prove, derive a contradiction, and conclude the original statement is true.</p>
          <p><strong>\(\sqrt2\) is irrational.</strong> Suppose \(\sqrt2=\dfrac pq\) with \(p,q\) integers having no common factor. Then \(p^2=2q^2\), so \(p^2\) is even, so \(p\) is even: \(p=2k\). Then \(4k^2=2q^2\Rightarrow q^2=2k^2\), so \(q\) is even. Both \(p\) and \(q\) are even, contradicting "no common factor". Hence \(\sqrt2\) is irrational.</p>
          <p>Write each stage as a sentence: "Assume...", "Then...", "This contradicts...", "Therefore...".</p>`,
        },
        {
          heading: "Teacher method: algebraic fractions",
          body: html`<p>Factorise numerators and denominators first, cancel common <em>factors</em>, and find the lowest common denominator when adding. To divide by a fraction, multiply by its reciprocal. Example: \(\dfrac{2}{x-1}-\dfrac{3}{x+2}=\dfrac{2(x+2)-3(x-1)}{(x-1)(x+2)}=\dfrac{7-x}{(x-1)(x+2)}\).</p>`,
        },
        {
          heading: "Teacher method: partial fractions in four cases",
          body: html`<ol>
            <li><strong>Distinct linear:</strong> \(\dfrac{f(x)}{(x-a)(x-b)}=\dfrac A{x-a}+\dfrac B{x-b}\).</li>
            <li><strong>Repeated linear:</strong> \(\dfrac{f(x)}{(x-a)(x-b)^2}=\dfrac A{x-a}+\dfrac B{x-b}+\dfrac C{(x-b)^2}\).</li>
            <li><strong>Quadratic factor (irreducible):</strong> \(\dfrac{f(x)}{(x-a)(x^2+c)}=\dfrac A{x-a}+\dfrac{Bx+C}{x^2+c}\).</li>
            <li><strong>Improper fraction:</strong> degree of numerator \(\ge\) degree of denominator: divide first, then decompose the proper remainder.</li>
          </ol>
          <p>To find constants: <strong>substitute convenient \(x\)-values</strong> (roots of the denominator factors) for the easy constants, then compare coefficients (e.g. of \(x^2\)) or use another value of \(x\) for the rest.</p>
          <p>Improper example: \(\dfrac{2x^2+3}{(x-1)(x+1)}=2+\dfrac{5}{(x-1)(x+1)}=2+\dfrac{5}{2}\left(\dfrac1{x-1}-\dfrac1{x+1}\right)\), because \(2(x^2-1)+5=2x^2+3\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Express \(\dfrac{\dots}{(x+1)(x-2)^2}\) in partial fractions, then integrate or expand using the binomial series.</li>
            <li>Simplify a combination of algebraic fractions to a single fraction.</li>
            <li>A short proof by contradiction (irrational number or "no integers satisfy...").</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Express \(\dfrac{3x^2-5x+10}{(x+1)(x-2)^2}\) in partial fractions.`,
        steps: [
          html`Write \(\dfrac{3x^2-5x+10}{(x+1)(x-2)^2}\equiv\dfrac A{x+1}+\dfrac B{x-2}+\dfrac C{(x-2)^2}\).`,
          html`Multiply through: \(3x^2-5x+10\equiv A(x-2)^2+B(x+1)(x-2)+C(x+1)\).`,
          html`Let \(x=-1\): \(3+5+10=18=9A\Rightarrow A=2\).`,
          html`Let \(x=2\): \(12-10+10=12=3C\Rightarrow C=4\).`,
          html`Compare \(x^2\) coefficients: \(3=A+B\Rightarrow B=1\).`,
          html`Check at \(x=0\): LHS \(\dfrac{10}{4}=2.5\); RHS \(2-\dfrac12+1=2.5\). \(\checkmark\)`,
        ],
        answer: html`\(\dfrac{2}{x+1}+\dfrac1{x-2}+\dfrac{4}{(x-2)^2}\).`,
      },
      mistakes: [
        html`Leaving out the \(\dfrac{B}{x-b}\) term when a factor is repeated.`,
        html`Attempting partial fractions on an improper fraction before dividing.`,
        html`In a contradiction proof, assuming the wrong negation or forgetting to state the contradiction.`,
        html`Algebraic slip in expanding \((x-2)^2\) when comparing coefficients; verify with a spare value of \(x\).`,
      ],
      practice: [
        html`Express \(\dfrac{4x+5}{(x-1)(x+2)}\) in partial fractions.`,
        html`Express \(\dfrac{x^2+2x+5}{(x+1)(x+3)}\) in the form \(A+\dfrac{B}{x+1}+\dfrac{C}{x+3}\).`,
        html`Prove by contradiction that \(\sqrt3\) is irrational. State clearly your assumption and where the contradiction arises.`,
      ],
    },
    {
      slug: "functions-and-graphs",
      code: "3.2",
      title: "Functions and graphs",
      summary: html`Formal function work: domain, range, composition, inverses (including \(e^x\) and \(\ln x\)), the modulus function, and graph transformations.`,
      points: [
        "Define a function: domain, range, one-one and many-one mappings",
        "Find \(fg(x)\) and \(f^{-1}(x)\); relate graphs of \(f\) and \(f^{-1}\)",
        "Use the modulus function \(|x|\); sketch \(y=|f(x)|\) and \(y=f(|x|)\)",
        "Solve equations and inequalities with \(|ax+b|\)",
        "Apply combined transformations and describe them precisely",
      ],
      blocks: [
        {
          heading: "Teacher method: composite and inverse functions",
          body: html`<p>\(fg(x)=f(g(x))\): apply \(g\) first. It exists only if the range of \(g\) lies within the domain of \(f\). For \(f^{-1}\): put \(y=f(x)\), make \(x\) the subject, swap letters. The graph of \(f^{-1}\) is the reflection of \(f\) in \(y=x\); the domain and range swap. Only one-one functions have inverses (restrict the domain if needed, for example \(x\ge0\) for \(x^2\)).</p>
          <p>Useful pairs: \(f(x)=e^{x}\Leftrightarrow f^{-1}(x)=\ln x\). For \(f(x)=\ln(2x-1)\): \(y=\ln(2x-1)\Rightarrow e^y=2x-1\Rightarrow f^{-1}(x)=\dfrac{e^x+1}2\), domain \(\mathbb R\).</p>`,
        },
        {
          heading: "Teacher method: the modulus function",
          body: html`<p>\(|x|=x\) if \(x\ge0\), \(-x\) if \(x&lt;0\). Graph \(y=|f(x)|\): keep the parts of \(y=f(x)\) above the \(x\)-axis and reflect the parts below in the \(x\)-axis. Graph \(y=f(|x|)\): keep the \(x\ge0\) part and reflect it in the \(y\)-axis.</p>
          <p><strong>Solving \(|ax+b|=c\):</strong> \(ax+b=c\) or \(ax+b=-c\) (need \(c\ge0\)). <strong>Solving \(|f(x)|=g(x)\):</strong> either square both sides (and check) or solve \(f(x)=g(x)\) and \(f(x)=-g(x)\), then reject any solution with \(g(x)&lt;0\).</p>
          <p><strong>Inequalities:</strong> \(|x-a|&lt;k\iff a-k&lt;x&lt;a+k\); \(|x-a|&gt;k\iff x&lt;a-k\) or \(x&gt;a+k\). A sketch of both graphs usually shows the solution region.</p>`,
        },
        {
          heading: "Teacher method: transformations in sequence",
          body: html`<p>For \(y=af(bx+c)+d\): handle the <strong>inside of the bracket first</strong>. Write \(f(bx+c)=f\bigl(b(x+\tfrac cb)\bigr)\): stretch parallel to the \(x\)-axis with scale factor \(\tfrac1b\), then translate by \(-\tfrac cb\) in the \(x\)-direction. Then the outside: stretch parallel to the \(y\)-axis with scale factor \(a\), then translate by \(d\) in the \(y\)-direction. Track a few key points, intercepts and asymptotes, and describe every transformation precisely, e.g. "stretch, scale factor 2, parallel to the \(y\)-axis".</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Find \(fg\), \(gf\), the range of a function, and the inverse with domain.</li>
            <li>Solve \(|2x-3|=x+1\) or \(|2x-3|&lt;x+1\).</li>
            <li>Sketch \(y=|f(x)|\) for a given curve and solve a related equation.</li>
            <li>Describe a sequence of transformations mapping \(y=f(x)\) to \(y=f(2x)+3\).</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Solve the inequality \(|2x-3|&lt;x+1\).`,
        steps: [
          html`For \(|A|&lt;B\) we need \(-B&lt;A&lt;B\): \(-(x+1)&lt;2x-3&lt;x+1\).`,
          html`Right inequality: \(2x-3&lt;x+1\Rightarrow x&lt;4\).`,
          html`Left inequality: \(-x-1&lt;2x-3\Rightarrow2&lt;3x\Rightarrow x&gt;\tfrac23\).`,
          html`Both must hold: \(\tfrac23&lt;x&lt;4\). Check \(x=2\): \(|1|&lt;3\) true. \(\checkmark\)`,
        ],
        answer: html`\(\dfrac23&lt;x&lt;4\).`,
      },
      mistakes: [
        html`Not rejecting solutions of \(|f(x)|=g(x)\) that make \(g(x)\) negative.`,
        html`Reading \(f(2x)\) as a stretch factor \(2\) instead of \(\tfrac12\) in the \(x\)-direction.`,
        html`Forgetting that \(gf\) means apply \(f\) first.`,
        html`Giving an inverse without stating its domain (the range of the original function).`,
      ],
      practice: [
        html`\(f(x)=e^{2x}+3\), \(x\in\mathbb R\). Find the range of \(f\), \(f^{-1}(x)\) and its domain.`,
        html`Solve \(|3x+1|=2x+5\).`,
        html`The curve \(y=f(x)\) has a single minimum at \((2,-3)\) and crosses the \(x\)-axis at \(x=0\) and \(x=4\). Write down the coordinates of the maximum point of \(y=|f(x)|\) in \(0\le x\le4\), and the coordinates of the minimum point of \(y=2f(x-1)+4\).`,
      ],
    },
    {
      slug: "trigonometry",
      code: "3.3",
      title: "Trigonometry (compound angles, Rcos(θ±α))",
      summary: html`P3 trigonometry adds addition formulae, double-angle formulae, and the \(R\cos(\theta\pm\alpha)\) form for maxima, minima and equations.`,
      points: [
        "Use \(\sin(A\pm B)\), \(\cos(A\pm B)\), \(\tan(A\pm B)\)",
        "Use double-angle formulae for \(\sin2A\), \(\cos2A\), \(\tan2A\)",
        "Write \(a\sin\theta+b\cos\theta\) as \(R\sin(\theta\pm\alpha)\) or \(R\cos(\theta\pm\alpha)\)",
        "Use \(R\) form to solve equations and find maximum/minimum values",
        "Prove identities and solve equations using the new formulae",
      ],
      blocks: [
        {
          heading: "Teacher method: compound and double angle formulae",
          body: html`<p>\[\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B\]
          \[\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B\]
          \[\tan(A\pm B)=\frac{\tan A\pm\tan B}{1\mp\tan A\tan B}\]
          Setting \(B=A\):
          \[\sin2A=2\sin A\cos A,\quad\cos2A=\cos^2A-\sin^2A=2\cos^2A-1=1-2\sin^2A,\quad\tan2A=\frac{2\tan A}{1-\tan^2A}\]
          </p>
          <p>Exact values: \(\sin75^\circ=\sin(45^\circ+30^\circ)=\dfrac{\sqrt2}{2}\cdot\dfrac{\sqrt3}{2}+\dfrac{\sqrt2}{2}\cdot\dfrac12=\dfrac{\sqrt6+\sqrt2}{4}\).</p>
          <p>Choose the form of \(\cos2A\) that matches the rest of the problem: use \(1-2\sin^2A\) if only \(\sin\) is present, \(2\cos^2A-1\) if only \(\cos\).</p>`,
        },
        {
          heading: "Teacher method: R-form",
          body: html`<p>To write \(a\sin\theta+b\cos\theta\) in the form \(R\sin(\theta+\alpha)\) with \(R&gt;0\), \(0&lt;\alpha&lt;90^\circ\):</p>
          <ol>
            <li>Expand \(R\sin(\theta+\alpha)=R\cos\alpha\sin\theta+R\sin\alpha\cos\theta\).</li>
            <li>Match coefficients: \(R\cos\alpha=a\), \(R\sin\alpha=b\).</li>
            <li>\(R=\sqrt{a^2+b^2}\), \(\tan\alpha=\dfrac ba\).</li>
          </ol>
          <p>The same matching approach works for \(R\cos(\theta\pm\alpha)\) and for \(a\sin\theta-b\cos\theta\) (use \(R\sin(\theta-\alpha)\)). <strong>Always expand and match; do not rely on memorised results.</strong> The maximum value of the expression is \(R\) and the minimum \(-R\).</p>
          <p>To solve \(R\sin(\theta+\alpha)=k\): \(\sin(\theta+\alpha)=\dfrac kR\); find all values of \(\theta+\alpha\) in the shifted interval, then subtract \(\alpha\).</p>`,
        },
        {
          heading: "Teacher method: proofs and equations",
          body: html`<p>To prove identities, rewrite using the formulae, then simplify. E.g. \(\dfrac{\sin2\theta}{1+\cos2\theta}\equiv\tan\theta\): the denominator is \(2\cos^2\theta\), numerator \(2\sin\theta\cos\theta\), ratio \(\tan\theta\).</p>
          <p>Equations: express in a single trig function (e.g. \(\cos2\theta+3\sin\theta=2\Rightarrow1-2\sin^2\theta+3\sin\theta=2\)). Factorise carefully.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Use \(\tan(A+B)\) to prove a result with given \(\tan A\), \(\tan B\) or to find an exact value.</li>
            <li>Express \(3\sin\theta+4\cos\theta\) in \(R\sin(\theta+\alpha)\) form, state the maximum, and solve an equation.</li>
            <li>Prove identities with double angles; solve \(\cos2\theta=\sin\theta\) type equations.</li>
            <li>Find the greatest/least value of \(\dfrac1{k+R\sin(\theta+\alpha)}\) or a modelled quantity.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`(a) Express \(3\sin\theta+4\cos\theta\) in the form \(R\sin(\theta+\alpha)\), \(R&gt;0\), \(0&lt;\alpha&lt;90^\circ\). (b) Solve \(3\sin\theta+4\cos\theta=2\) for \(0\le\theta&lt;360^\circ\), correct to 1 decimal place.`,
        steps: [
          html`(a) \(R\cos\alpha=3\), \(R\sin\alpha=4\). \(R=\sqrt{9+16}=5\), \(\tan\alpha=\tfrac43\Rightarrow\alpha=53.13^\circ\).`,
          html`So \(3\sin\theta+4\cos\theta=5\sin(\theta+53.13^\circ)\).`,
          html`(b) \(\sin(\theta+53.13^\circ)=0.4\). The range of \(\theta+53.13^\circ\) is \([53.13^\circ,413.13^\circ)\).`,
          html`\(\arcsin0.4=23.58^\circ\), so \(\theta+53.13^\circ=156.42^\circ\) or \(383.58^\circ\) (\(23.58^\circ\) is out of range).`,
          html`\(\theta=156.42^\circ-53.13^\circ=103.3^\circ\) or \(383.58^\circ-53.13^\circ=330.4^\circ\).`,
        ],
        answer: html`(a) \(5\sin(\theta+53.13^\circ)\). (b) \(\theta=103.3^\circ,\ 330.4^\circ\).`,
      },
      mistakes: [
        html`Writing \(\sin(A+B)=\sin A+\sin B\).`,
        html`Using the wrong sign pairing in \(\cos(A\pm B)\); the sign flips for cosine.`,
        html`Missing solutions because the \(R\)-form shift of the interval was ignored.`,
        html`Taking \(\tan\alpha=\dfrac ab\) instead of \(\dfrac ba\) in \(R\sin(\theta+\alpha)\).`,
      ],
      practice: [
        html`Given \(\sin A=\tfrac35\) (acute) and \(\cos B=\tfrac5{13}\) (acute), find \(\sin(A+B)\) and \(\tan(A-B)\).`,
        html`Prove that \(\dfrac{1-\cos2\theta}{\sin2\theta}\equiv\tan\theta\).`,
        html`Express \(\sqrt3\cos\theta-\sin\theta\) in the form \(R\cos(\theta+\alpha)\) and hence find its minimum value and the smallest positive \(\theta\) at which it occurs.`,
      ],
    },
    {
      slug: "differentiation",
      code: "3.4",
      title: "Differentiation (product, quotient, chain, implicit, parametric)",
      summary: html`P3 completes the differentiation toolkit: product, quotient and chain rules; derivatives of \(\tan x\), \(\sec x\) and friends; implicit and parametric differentiation.`,
      points: [
        "Chain rule: \(\dfrac{dy}{dx}=\dfrac{dy}{du}\dfrac{du}{dx}\)",
        "Product rule and quotient rule",
        "Derivatives of \(e^{f(x)}\), \(\ln f(x)\), \(\sin f(x)\), \(\cos f(x)\), \(\tan x\), \(\sec x\), \(\operatorname{cosec}x\), \(\cot x\)",
        "Implicit differentiation of equations in \(x\) and \(y\)",
        "Parametric differentiation \(\dfrac{dy}{dx}=\dfrac{dy/dt}{dx/dt}\)",
      ],
      blocks: [
        {
          heading: "Teacher method: chain, product and quotient",
          body: html`<ul>
            <li><strong>Chain:</strong> differentiate the outside, keep the inside, multiply by the derivative of the inside. \(\dfrac{d}{dx}(2x+1)^5=10(2x+1)^4\); \(\dfrac d{dx}e^{x^2}=2xe^{x^2}\); \(\dfrac d{dx}\sin(3x^2)=6x\cos(3x^2)\).</li>
            <li><strong>Product:</strong> \((uv)'=u'v+uv'\). \(\dfrac d{dx}(x^2e^{3x})=2xe^{3x}+3x^2e^{3x}=xe^{3x}(2+3x)\).</li>
            <li><strong>Quotient:</strong> \(\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}\). \(\dfrac d{dx}\dfrac{\sin x}x=\dfrac{x\cos x-\sin x}{x^2}\).</li>
          </ul>
          <p>Standard results: \((\tan x)'=\sec^2x\), \((\sec x)'=\sec x\tan x\), \((\operatorname{cosec}x)'=-\operatorname{cosec}x\cot x\), \((\cot x)'=-\operatorname{cosec}^2x\), \((\ln f(x))'=\dfrac{f'(x)}{f(x)}\), \((a^x)'=a^x\ln a\).</p>
          <p>After a product rule, <strong>factorise</strong> the result before setting it to zero for stationary points.</p>`,
        },
        {
          heading: "Teacher method: implicit differentiation",
          body: html`<p>Differentiate every term with respect to \(x\). Whenever you differentiate a \(y\)-term, multiply by \(\dfrac{dy}{dx}\): \(\dfrac d{dx}(y^2)=2y\dfrac{dy}{dx}\). A product such as \(xy\) uses the product rule: \(y+x\dfrac{dy}{dx}\). Collect \(\dfrac{dy}{dx}\) terms on one side, factorise, divide.</p>`,
        },
        {
          heading: "Teacher method: parametric differentiation",
          body: html`<p>Differentiate \(x\) and \(y\) separately with respect to the parameter: \(\dfrac{dy}{dx}=\dfrac{dy}{dt}\div\dfrac{dx}{dt}\). For tangents or normals, find \(t\) at the point first, then the point and the gradient.</p>
          <p>Mini-example: \(x=t^2\), \(y=t^3-3t\). \(\dfrac{dy}{dx}=\dfrac{3t^2-3}{2t}\). At \(t=2\): \(\dfrac{9}{4}\); the point is \((4,2)\). Stationary points: \(3t^2-3=0\Rightarrow t=\pm1\).</p>
          <p>Cartesian equation: eliminate \(t\) (use an identity for trig parameters, e.g. \(\cos^2t+\sin^2t=1\)).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Differentiate \(x^2e^{3x}\), \(\dfrac{\ln x}{x^2}\) or \(\tan2x\), and find a stationary point exactly.</li>
            <li>Use implicit differentiation to find the gradient at a point and the tangent equation.</li>
            <li>A parametric curve: find \(\dfrac{dy}{dx}\) in terms of \(t\), a tangent equation, and a Cartesian form.</li>
            <li>Show that a stationary point satisfies an equation (used later in iteration).</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`The curve \(C\) has equation \(x^2+xy+y^2=7\). Find \(\dfrac{dy}{dx}\) and the equation of the tangent at the point \((1,2)\).`,
        steps: [
          html`Check \((1,2)\) lies on \(C\): \(1+2+4=7\). \(\checkmark\)`,
          html`Differentiate implicitly: \(2x+y+x\dfrac{dy}{dx}+2y\dfrac{dy}{dx}=0\).`,
          html`Collect: \(\dfrac{dy}{dx}(x+2y)=-(2x+y)\Rightarrow\dfrac{dy}{dx}=-\dfrac{2x+y}{x+2y}\).`,
          html`At \((1,2)\): \(-\dfrac{2+2}{1+4}=-\dfrac45\).`,
          html`Tangent: \(y-2=-\dfrac45(x-1)\Rightarrow4x+5y-14=0\).`,
        ],
        answer: html`\(\dfrac{dy}{dx}=-\dfrac{2x+y}{x+2y}\); tangent \(4x+5y-14=0\).`,
      },
      mistakes: [
        html`Forgetting the \(\dfrac{dy}{dx}\) factor when differentiating \(y^2\) or \(\ln y\).`,
        html`Applying the quotient rule with the numerator order reversed.`,
        html`Forgetting the chain rule factor, e.g. writing \(\dfrac d{dx}\tan2x=\sec^22x\) instead of \(2\sec^22x\).`,
        html`In parametric work, inverting the quotient: \(\dfrac{dx}{dt}\div\dfrac{dy}{dt}\).`,
      ],
      practice: [
        html`Differentiate \(y=\dfrac{e^{2x}}{x^2+1}\) and \(y=\ln(\sin x)\).`,
        html`Find the gradient of \(x^3+3xy^2=y^3+13\) at the point \((2,1)\) (verify it lies on the curve first).`,
        html`A curve has parametric equations \(x=3\cos t\), \(y=2\sin t\). Find \(\dfrac{dy}{dx}\), the tangent equation at \(t=\tfrac\pi4\), and the Cartesian equation.`,
      ],
    },
    {
      slug: "integration",
      code: "3.5",
      title: "Integration (substitution, parts, trigonometric)",
      summary: html`P3 integration is a decision exercise: recognise reverse chain rule, apply substitution, integrate by parts, use trig identities, or split with partial fractions.`,
      points: [
        "Integrate \(\dfrac{f'(x)}{f(x)}\), \(e^{kx}\), \(\sec^2kx\), \(\sin kx\), \(\cos kx\) and linear compositions",
        "Use trig identities (\(\sin^2x\), \(\cos^2x\)) to integrate even powers",
        "Integrate using a given substitution (indefinite and definite, changing limits)",
        "Integrate by parts, including twice",
        "Use partial fractions then integrate; find areas and exact values",
      ],
      blocks: [
        {
          heading: "Teacher method: recognition before technique",
          body: html`<p>First ask: is the integrand \(\dfrac{f'}{f}\) or \(f'\times g(f)\)? E.g. \(\displaystyle\int\dfrac{2x}{x^2+1}dx=\ln(x^2+1)+C\), \(\displaystyle\int\sec^2(3x)dx=\tfrac13\tan3x+C\), \(\displaystyle\int\dfrac{5x+1}{(x-1)(x+2)}dx\) (partial fractions) \(=2\ln|x-1|+3\ln|x+2|+C\).</p>
          <p>Even powers of trig: \(\sin^2x=\dfrac{1-\cos2x}2\), \(\cos^2x=\dfrac{1+\cos2x}2\). So \(\displaystyle\int\sin^2x\,dx=\dfrac x2-\dfrac{\sin2x}4+C\).</p>`,
        },
        {
          heading: "Teacher method: substitution",
          body: html`<p>For \(u=g(x)\): replace \(dx\) using \(\dfrac{du}{dx}=g'(x)\), change <em>every</em> \(x\) into \(u\), integrate, and substitute back (indefinite) or <strong>change the limits</strong> (definite).</p>
          <p>Mini-example: \(\displaystyle\int_0^1x(x^2+1)^3dx\) with \(u=x^2+1\), \(du=2x\,dx\): limits \(x=0\to u=1\), \(x=1\to u=2\). \(=\dfrac12\displaystyle\int_1^2u^3du=\dfrac12\left[\dfrac{u^4}{4}\right]_1^2=\dfrac12\cdot\dfrac{15}4=\dfrac{15}{8}\).</p>`,
        },
        {
          heading: "Teacher method: integration by parts",
          body: html`<p>\[\int u\frac{dv}{dx}\,dx=uv-\int v\frac{du}{dx}\,dx.\]</p>
          <p>Choose \(u\) to be the part that becomes simpler when differentiated: \(\ln x\) (then \(dv/dx\) is the rest), or a polynomial with \(e^{kx}\), \(\sin kx\), \(\cos kx\). For \(\int x^2e^x\,dx\), apply by parts twice. For \(\int\ln x\,dx\) take \(u=\ln x\), \(\dfrac{dv}{dx}=1\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>"Use the substitution \(u=\dots\) to find \(\int\dots\)" including a definite integral in exact form.</li>
            <li>Integration by parts with \(x\sin x\), \(xe^{2x}\), \(x\ln x\), or \(\ln x\) alone.</li>
            <li>Find an exact area of a region under a curve involving \(\sin^2x\) or \(\sec^2x\).</li>
            <li>Partial fractions followed by integration and simplification using log laws.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Find the exact value of \(\displaystyle\int_1^ex\ln x\,dx\).`,
        steps: [
          html`Take \(u=\ln x\), \(\dfrac{dv}{dx}=x\). Then \(\dfrac{du}{dx}=\dfrac1x\), \(v=\dfrac{x^2}{2}\).`,
          html`\(\displaystyle\int x\ln x\,dx=\dfrac{x^2}{2}\ln x-\int\dfrac{x^2}{2}\cdot\dfrac1x\,dx=\dfrac{x^2}2\ln x-\dfrac{x^2}{4}\).`,
          html`Limits: at \(e\): \(\dfrac{e^2}{2}\cdot1-\dfrac{e^2}4=\dfrac{e^2}4\). At \(1\): \(0-\dfrac14\).`,
          html`Subtract: \(\dfrac{e^2}{4}+\dfrac14=\dfrac{e^2+1}{4}\).`,
        ],
        answer: html`\(\dfrac{e^2+1}{4}\).`,
      },
      mistakes: [
        html`Not changing limits after a substitution in a definite integral (or failing to change back for an indefinite one).`,
        html`Choosing \(u=e^{x}\) in by parts with a polynomial, making the integral harder.`,
        html`Omitting the \(\dfrac1k\) factor in \(\int\sec^2kx\,dx\) or \(\int e^{kx}dx\).`,
        html`Writing \(\int\dfrac{f'}{f}=\dfrac{1}{f}\) or forgetting absolute value in the logarithm when sign is negative.`,
      ],
      practice: [
        html`Find \(\displaystyle\int xe^{2x}dx\).`,
        html`Use \(u=1+\sqrt x\) to find \(\displaystyle\int_0^4\dfrac{1}{1+\sqrt x}dx\).`,
        html`Find the exact area under \(y=\sin^2x\) between \(x=0\) and \(x=\dfrac\pi2\).`,
      ],
    },
    {
      slug: "numerical-methods",
      code: "3.6",
      title: "Numerical methods",
      summary: html`When an equation cannot be solved exactly, locate roots by sign change and refine with iteration or Newton-Raphson, showing the justification each time.`,
      points: [
        "Locate roots by a change of sign of a continuous function",
        "Understand why sign change can fail (asymptotes, even roots)",
        "Use iteration \(x_{n+1}=g(x_n)\) and rearrange \(f(x)=0\) into \(x=g(x)\)",
        "Use staircase and cobweb diagrams to show convergence and divergence",
        "Use the Newton-Raphson formula \(x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}\)",
      ],
      blocks: [
        {
          heading: "Teacher method: change of sign",
          body: html`<p>If \(f\) is continuous on \([a,b]\) and \(f(a)\), \(f(b)\) have opposite signs, then \(f(x)=0\) has a root in \((a,b)\). <strong>Always state:</strong> the function values (with sign), "\(f\) is continuous", and the conclusion. To give a root to \(n\) d.p., evaluate \(f\) at the interval ends \(\alpha\pm\tfrac12\times10^{-n}\) and show a sign change.</p>
          <p>Warning: a function with an asymptote (e.g. \(\tan x\), \(\dfrac1x\)) can change sign without a root; a repeated root (touching the axis) does not change sign.</p>`,
        },
        {
          heading: "Teacher method: iteration",
          body: html`<p>Rearrange \(f(x)=0\) into \(x=g(x)\) in a way the question specifies (e.g. \(x^3+x-3=0\Rightarrow x=\sqrt[3]{3-x}\)). Start with \(x_0\), compute \(x_1=g(x_0)\), \(x_2=g(x_1)\)... Use the <strong>ANS</strong> key. The iteration converges to the root if \(|g'(\alpha)|&lt;1\) near it: staircase if \(0&lt;g'&lt;1\), cobweb if \(-1&lt;g'&lt;0\), diverging otherwise.</p>`,
        },
        {
          heading: "Teacher method: Newton-Raphson",
          body: html`<p>\(x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}\) uses the tangent at \(x_n\): where the tangent crosses the \(x\)-axis. It typically converges faster than simple iteration, but fails if \(f'(x_n)=0\) or the starting value is poor. Write out \(f\) and \(f'\) explicitly in your working.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Show that \(f(x)=0\) has a root in a given interval (sign change).</li>
            <li>Show that the equation can be rearranged as \(x=g(x)\), then perform 3–4 iterations to a stated accuracy.</li>
            <li>Use the iteration to find the root to 3 decimal places and prove the accuracy by sign change.</li>
            <li>Apply Newton-Raphson for a given \(x_0\), or sketch graphs to explain the iteration behaviour.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`\(f(x)=x^3+x-3\). (a) Show that \(f(x)=0\) has a root \(\alpha\) between \(1.2\) and \(1.3\). (b) Show that \(f(x)=0\) can be rearranged as \(x=\sqrt[3]{3-x}\) and use \(x_{n+1}=\sqrt[3]{3-x_n}\) with \(x_0=1.2\) to find \(x_1,x_2,x_3\) to 4 d.p. (c) Use Newton-Raphson once from \(x_0=1.2\).`,
        steps: [
          html`(a) \(f(1.2)=1.728+1.2-3=-0.072&lt;0\); \(f(1.3)=2.197+1.3-3=0.497&gt;0\). \(f\) is continuous, so there is a root in \((1.2,1.3)\).`,
          html`(b) \(x^3+x-3=0\Rightarrow x^3=3-x\Rightarrow x=\sqrt[3]{3-x}\).`,
          html`\(x_1=\sqrt[3]{1.8}=1.2164\), \(x_2=\sqrt[3]{1.7836}=1.2127\), \(x_3=\sqrt[3]{1.7873}=1.2136\) (the values oscillate around the root, a cobweb pattern).`,
          html`(c) \(f'(x)=3x^2+1\), so \(f'(1.2)=5.32\). \(x_1=1.2-\dfrac{-0.072}{5.32}=1.2135\).`,
          html`The root is \(\alpha\approx1.2134\) (check: \(f(1.21335)&lt;0\) and \(f(1.21345)&gt;0\) would give 4 d.p.).`,
        ],
        answer: html`(b) \(x_1=1.2164\), \(x_2=1.2127\), \(x_3=1.2136\) (to 4 d.p.). (c) Newton-Raphson gives \(1.2135\); \(\alpha\approx1.2134\).`,
      },
      mistakes: [
        html`Quoting a sign change without stating that \(f\) is continuous.`,
        html`Rounding \(x_n\) at each step; keep full calculator values using ANS.`,
        html`Computing \(f'\) incorrectly (e.g. \(3x^2\) instead of \(3x^2+1\)) in Newton-Raphson.`,
        html`Claiming a root exists when the sign change comes from an asymptote.`,
      ],
      practice: [
        html`Show that \(x^3-4x-2=0\) has a root between \(2\) and \(2.2\).`,
        html`Starting with \(x_0=1\), use \(x_{n+1}=\sqrt{2x_n+3}\) to find \(x_1,x_2,x_3\) to 4 d.p. Show that the sequence is heading towards the root \(x=3\) of \(x^2-2x-3=0\).`,
        html`Apply Newton-Raphson twice to \(f(x)=e^x-3x\) starting at \(x_0=0.5\) and give the result to 4 d.p.`,
      ],
    },
  ],
};
