const html = String.raw;

module.exports = {
  slug: "pure-mathematics-2",
  number: "02",
  code: "P2",
  title: "Pure Mathematics 2",
  tone: "ember",
  status: "ready",
  summary:
    "Edexcel International A Level WMA12: proof, polynomial algebra and partial fractions, circles, sequences and series, exponentials and logarithms, trigonometric identities and equations, and calculus of exponential, logarithmic and trigonometric functions.",
  topics: [
    {
      slug: "proof",
      code: "2.1",
      title: "Proof",
      summary: html`Proof is about logical structure: start from known facts, move by valid steps, and end with exactly what was asked. You must also know how to disprove a claim.`,
      points: [
        "Construct proofs by deduction using algebra",
        "Use proof by exhaustion for a finite number of cases",
        "Disprove a statement with a counter-example",
        "Represent integers algebraically (even \(2n\), odd \(2n+1\), consecutive integers \(n,n+1,n+2\))",
        "Present a proof with a clear conclusion in words",
      ],
      blocks: [
        {
          heading: "Teacher method: proof by deduction",
          body: html`<p>Translate the claim into algebra, simplify, and show the result has the required form. Useful representations:</p>
          <ul>
            <li>Even: \(2n\). Odd: \(2n+1\) (or \(2n-1\)).</li>
            <li>Two <em>different</em> integers: use different letters, e.g. \(2m\) and \(2n\).</li>
            <li>Consecutive integers: \(n,\,n+1\). Consecutive odds: \(2n+1,\,2n+3\).</li>
            <li>Multiple of \(k\): \(kn\).</li>
          </ul>
          <p><strong>Finish with a sentence:</strong> "Hence the sum is of the form \(2(\dots)\), so it is even."</p>
          <p>Mini-example: Prove the sum of the squares of two consecutive integers is odd. \(n^2+(n+1)^2=2n^2+2n+1=2(n^2+n)+1\), which is odd because \(n^2+n\) is an integer.</p>`,
        },
        {
          heading: "Teacher method: exhaustion and counter-examples",
          body: html`<p><strong>Exhaustion:</strong> split into finitely many cases that cover every possibility, and check each. Example: for every integer \(n\), \(n^2\) leaves remainder \(0\) or \(1\) when divided by \(4\): if \(n=2k\), \(n^2=4k^2\); if \(n=2k+1\), \(n^2=4k^2+4k+1=4(k^2+k)+1\). The two cases cover all integers.</p>
          <p><strong>Counter-example:</strong> one case that breaks the statement is enough to disprove it. To disprove "\(n^2+n+41\) is prime for all positive integers \(n\)", take \(n=41\): \(41^2+41+41=41(43)\), which is composite. Always <em>show the calculation</em> and state the conclusion.</p>
          <p>Proving a statement requires a general argument; testing numbers is never a proof.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>"Prove that \(\dots\) for all positive integers \(n\)" using factorising to show a multiple.</li>
            <li>"Show that \((n+3)^2-(n-1)^2\) is a multiple of 8 for all \(n\)" (expand, factorise).</li>
            <li>"Find a counter-example to the statement \(\dots\)" with a specific value and a check.</li>
            <li>Prove or disprove an inequality such as \((a+b)^2\ge4ab\), using completing the square.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Prove that \(n^3-n\) is divisible by \(6\) for every positive integer \(n\).`,
        steps: [
          html`Factorise: \(n^3-n=n(n^2-1)=(n-1)\,n\,(n+1)\).`,
          html`This is a product of three consecutive integers.`,
          html`Among any three consecutive integers, at least one is even, so the product is divisible by \(2\).`,
          html`Among any three consecutive integers exactly one is a multiple of \(3\), so the product is divisible by \(3\).`,
          html`\(2\) and \(3\) share no common factor, so the product is divisible by \(2\times3=6\).`,
        ],
        answer: html`\(n^3-n\) is a multiple of \(6\) for all positive integers \(n\). (Proved.)`,
      },
      mistakes: [
        html`"Proving" a statement by checking a few values.`,
        html`Using the same letter for two different integers, which forces them to be equal.`,
        html`Giving a counter-example without evaluating and showing why it contradicts the claim.`,
        html`Ending without stating the conclusion in words.`,
      ],
      practice: [
        html`Prove that the sum of any three consecutive integers is a multiple of \(3\).`,
        html`Prove that \((2n+1)^2-(2n-1)^2\) is a multiple of \(8\) for all integers \(n\).`,
        html`Disprove: "if \(n\) is a positive integer then \(2^n+1\) is prime".`,
      ],
    },
    {
      slug: "algebra-and-functions",
      code: "2.2",
      title: "Algebra and functions",
      summary: html`Polynomial algebra: use the factor and remainder theorems, divide polynomials, simplify rational expressions, and split simple algebraic fractions into partial fractions.`,
      points: [
        "Factor theorem: \((x-a)\) is a factor of \(f(x)\) iff \(f(a)=0\)",
        "Remainder theorem: remainder on dividing by \((x-a)\) is \(f(a)\); by \((ax-b)\) is \(f(b/a)\)",
        "Divide cubics and quartics by linear factors and factorise completely",
        "Simplify rational expressions by factorising and cancelling",
        "Introduction to partial fractions with distinct linear factors",
      ],
      blocks: [
        {
          heading: "Teacher method: factor and remainder theorems",
          body: html`<p>To test \((x-a)\) as a factor, calculate \(f(a)\); try \(a=\pm1,\pm2,\dots\) and fractions that divide the constant over the leading coefficient. For \((ax-b)\) substitute \(x=\dfrac ba\).</p>
          <p>Once one factor is known, divide (by long division or inspection) to get a quadratic, then factorise or use the formula. To find unknown constants, substitute the given factor/remainder conditions to form equations.</p>`,
        },
        {
          heading: "Teacher method: algebraic division and rational expressions",
          body: html`<p>Set out algebraic long division with every power of \(x\) represented (insert \(0x^2\) if absent). Result: \(f(x)=(\text{divisor})(\text{quotient})+\text{remainder}\).</p>
          <p>To simplify \(\dfrac{x^2-9}{x^2+x-12}\), factorise: \(\dfrac{(x-3)(x+3)}{(x+4)(x-3)}=\dfrac{x+3}{x+4}\), \(x\ne3\). To add fractions, find a common denominator of all linear factors.</p>`,
        },
        {
          heading: "Teacher method: partial fractions (introduction)",
          body: html`<p>For a proper fraction with distinct linear factors:
          \[\frac{px+q}{(x-a)(x-b)}\equiv\frac{A}{x-a}+\frac{B}{x-b}\]
          Multiply through: \(px+q\equiv A(x-b)+B(x-a)\). Substitute \(x=a\) and \(x=b\) (the "cover-up" values) to read off \(A\) and \(B\).</p>
          <p>Mini-example: \(\dfrac{5x+1}{(x-1)(x+2)}\): \(5x+1\equiv A(x+2)+B(x-1)\). \(x=1\): \(6=3A\Rightarrow A=2\). \(x=-2\): \(-9=-3B\Rightarrow B=3\). So \(\dfrac2{x-1}+\dfrac3{x+2}\). Check by substituting another value, e.g. \(x=0\): \(-\tfrac12\) matches \(\tfrac{1}{-2}\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Show \((x+2)\) is a factor of a cubic, factorise completely, and solve \(f(x)=0\).</li>
            <li>Find constants \(a\) and \(b\) given a factor and a remainder.</li>
            <li>Simplify a rational expression; find a quotient and a remainder.</li>
            <li>Express a fraction in partial fractions, then use it to integrate or expand.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`\(f(x)=2x^3-x^2-13x-6\). (a) Show that \((x+2)\) is a factor. (b) Factorise \(f(x)\) completely. (c) Find the remainder when \(f(x)\) is divided by \((2x-1)\).`,
        steps: [
          html`(a) \(f(-2)=2(-8)-4+26-6=-16-4+26-6=0\), so \((x+2)\) is a factor.`,
          html`(b) Divide: \(f(x)=(x+2)(2x^2-5x-3)\). Check: \((x+2)(2x^2-5x-3)=2x^3-5x^2-3x+4x^2-10x-6=2x^3-x^2-13x-6\).`,
          html`Factorise the quadratic: \(2x^2-5x-3=(2x+1)(x-3)\).`,
          html`(c) Remainder \(=f\left(\tfrac12\right)=2\cdot\tfrac18-\tfrac14-\tfrac{13}2-6=-\tfrac{25}{2}\).`,
        ],
        answer: html`(b) \(f(x)=(x+2)(2x+1)(x-3)\). (c) Remainder \(=-\dfrac{25}{2}\).`,
      },
      mistakes: [
        html`Using \(f(2)\) to test \((x+2)\); the factor \((x+2)\) requires \(f(-2)\).`,
        html`Using \(f(1/2)\) with the wrong sign for \((2x+1)\); it needs \(f(-\tfrac12)\).`,
        html`Skipping a missing power of \(x\) in long division.`,
        html`Cancelling terms rather than factors in a rational expression.`,
      ],
      practice: [
        html`Given \(g(x)=x^3+ax^2-4x+b\) has a factor \((x-2)\) and leaves remainder \(15\) on division by \((x+1)\), find \(a\) and \(b\).`,
        html`Express \(\dfrac{7x-1}{(x-3)(x+1)}\) in partial fractions.`,
        html`Simplify \(\dfrac{2x^2+x-6}{x^2-4}\).`,
      ],
    },
    {
      slug: "coordinate-geometry-circles",
      code: "2.3",
      title: "Coordinate geometry (circles)",
      summary: html`Circles combine algebra and geometry: centre-radius form, completing the square, tangent and normal conditions, and circle theorems.`,
      points: [
        "Use \((x-a)^2+(y-b)^2=r^2\) and the expanded form \(x^2+y^2+2gx+2fy+c=0\)",
        "Find centre and radius by completing the square",
        "Use circle theorems: angle in a semicircle, perpendicular from the centre to a chord, tangent perpendicular to radius",
        "Find the tangent and normal at a point on a circle",
        "Find intersections of a line and a circle and use the discriminant",
      ],
      blocks: [
        {
          heading: "Teacher method: equation and completing the square",
          body: html`<p>Centre \((a,b)\), radius \(r\): \((x-a)^2+(y-b)^2=r^2\). From a general equation, complete the square in both \(x\) and \(y\). For \(x^2+y^2-6x+4y-12=0\): \((x-3)^2+(y+2)^2=12+9+4=25\), centre \((3,-2)\), radius \(5\). Always check that the right-hand side is positive.</p>
          <p>Keep the coefficients of \(x^2\) and \(y^2\) equal to \(1\) before completing the square.</p>`,
        },
        {
          heading: "Teacher method: circle theorems in coordinates",
          body: html`<ul>
            <li><strong>Tangent \(\perp\) radius:</strong> gradient of the tangent is the negative reciprocal of the gradient from the centre to the point of contact.</li>
            <li><strong>Perpendicular from centre to chord</strong> bisects the chord: the foot is the midpoint of the chord.</li>
            <li><strong>Angle in a semicircle</strong> is \(90^\circ\): if \(AB\) is a diameter and \(P\) is on the circle, then \(AP\perp BP\) (gradients multiply to \(-1\)).</li>
            <li>A circle through three points: use the general form with three equations, or find the centre as the intersection of two perpendicular bisectors.</li>
          </ul>`,
        },
        {
          heading: "Teacher method: line and circle intersections",
          body: html`<p>Substitute the line into the circle to obtain a quadratic in one variable. Then \(\Delta&gt;0\): two intersection points, \(\Delta=0\): tangent, \(\Delta&lt;0\): no intersection. For the length of a chord, find the two intersection points and use the distance formula, or use the right-triangle from the centre to the chord midpoint.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Find the equation of the circle with given diameter endpoints or given centre and a point on the circle.</li>
            <li>Show a point lies on the circle; find the tangent or normal there.</li>
            <li>Determine a parameter \(k\) so that a line is tangent to a circle (discriminant).</li>
            <li>Use an angle in a semicircle or tangent/radius fact to show that a triangle is right-angled and find its area.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`A circle has centre \(C(3,-2)\) and passes through \(P(7,1)\). Find (a) its equation and (b) the equation of the tangent at \(P\) in the form \(ax+by+c=0\).`,
        steps: [
          html`(a) \(r^2=CP^2=(7-3)^2+(1+2)^2=16+9=25\). Equation: \((x-3)^2+(y+2)^2=25\).`,
          html`(b) Gradient of \(CP=\dfrac{1-(-2)}{7-3}=\dfrac34\).`,
          html`Tangent gradient \(=-\dfrac43\). Equation: \(y-1=-\dfrac43(x-7)\).`,
          html`Multiply by 3: \(3y-3=-4x+28\Rightarrow4x+3y-31=0\).`,
        ],
        answer: html`(a) \((x-3)^2+(y+2)^2=25\). (b) \(4x+3y-31=0\).`,
      },
      mistakes: [
        html`Reading the centre of \((x+3)^2+(y-2)^2=25\) as \((3,-2)\); the signs flip, so the centre is \((-3,2)\).`,
        html`Using \(r\) instead of \(r^2\) on the right-hand side.`,
        html`Using the gradient of the radius as the gradient of the tangent.`,
        html`Completing the square without first making the coefficients of \(x^2\) and \(y^2\) equal to \(1\).`,
      ],
      practice: [
        html`Find the centre and radius of \(x^2+y^2-8x+2y-8=0\).`,
        html`\(A(1,2)\) and \(B(7,10)\) are the ends of a diameter. Find the equation of the circle.`,
        html`Find the values of \(k\) for which \(y=x+k\) is tangent to \(x^2+y^2=18\).`,
      ],
    },
    {
      slug: "sequences-and-series",
      code: "2.4",
      title: "Sequences and series",
      summary: html`Sequences and series use formulae for arithmetic and geometric progressions, sigma notation, and the binomial expansion for positive integer powers.`,
      points: [
        "Arithmetic progressions: \(u_n=a+(n-1)d\), \(S_n=\tfrac n2[2a+(n-1)d]\)",
        "Geometric progressions: \(u_n=ar^{n-1}\), \(S_n=\dfrac{a(1-r^n)}{1-r}\), \(S_\infty=\dfrac a{1-r}\) for \(|r|&lt;1\)",
        "Use sigma notation and recurrence relations \(u_{n+1}=f(u_n)\)",
        "Expand \((a+bx)^n\) for positive integer \(n\) using \(\binom nr\) and Pascal's triangle",
        "Solve problems with unknown terms and conditions on sums",
      ],
      blocks: [
        {
          heading: "Teacher method: AP and GP",
          body: html`<p><strong>AP:</strong> constant difference. \(u_n=a+(n-1)d\), and \(S_n=\dfrac n2(a+l)\) with last term \(l\). <strong>GP:</strong> constant ratio. \(u_n=ar^{n-1}\), \(S_n=\dfrac{a(r^n-1)}{r-1}\), and the sum to infinity \(\dfrac a{1-r}\) exists only if \(|r|&lt;1\).</p>
          <p>Write each condition as an equation in \(a\) and \(d\) (or \(a\) and \(r\)). For a GP, divide two terms to eliminate \(a\): \(\dfrac{u_6}{u_3}=r^3\). For an AP, subtract to find \(d\).</p>
          <p>"Find the smallest \(n\) such that \(S_n&gt;\dots\)": for a GP set up an exponential inequality and use logarithms; for an AP solve a quadratic inequality.</p>`,
        },
        {
          heading: "Teacher method: sigma notation and recurrence",
          body: html`<p>\(\displaystyle\sum_{r=1}^{n}u_r\) means \(u_1+\dots+u_n\). Write the first few terms out to see which series it is. A recurrence \(u_{n+1}=pu_n+q\) is generated by repeated substitution; for a limit \(L\) (if it exists) solve \(L=pL+q\).</p>`,
        },
        {
          heading: "Teacher method: binomial expansion (positive integer n)",
          body: html`<p>\[(a+b)^n=\sum_{r=0}^{n}\binom nr a^{n-r}b^r,\qquad \binom nr=\frac{n!}{r!(n-r)!}.\]</p>
          <p>The general term is \(\binom nr a^{n-r}b^r\). For \((a+bx)^n\) <em>include the numerical factors of each term inside the brackets</em>, i.e. use \(b^r\) with its coefficient, not just \(x^r\).</p>
          <p>Mini-example: \((2+3x)^4=16+4(8)(3x)+6(4)(9x^2)+4(2)(27x^3)+81x^4=16+96x+216x^2+216x^3+81x^4\).</p>
          <p>For a product like \((1+x)(2-x)^5\), expand the power to the required number of terms, then collect the coefficient of the target term from each product.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>AP: given two terms, find \(a\), \(d\), then a sum \(S_n\).</li>
            <li>GP: given two terms, find \(a\) and \(r\); show \(S_\infty\) exists; find \(S_n\) or \(n\) via logarithms.</li>
            <li>Binomial: find a coefficient of \(x^k\); find an unknown constant from a coefficient condition.</li>
            <li>Real-life modelling (savings, salaries) with an AP or GP and "after how many years" questions.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`A geometric series has third term \(18\) and sixth term \(486\). Find the first term, the common ratio, and the sum of the first \(8\) terms.`,
        steps: [
          html`\(ar^2=18\) and \(ar^5=486\).`,
          html`Divide: \(r^3=\dfrac{486}{18}=27\Rightarrow r=3\).`,
          html`\(a(9)=18\Rightarrow a=2\).`,
          html`\(S_8=\dfrac{2(3^8-1)}{3-1}=3^8-1=6561-1=6560\).`,
        ],
        answer: html`\(a=2\), \(r=3\), \(S_8=6560\).`,
      },
      mistakes: [
        html`Using \(ar^n\) as the \(n\)th term instead of \(ar^{n-1}\).`,
        html`Using \(S_\infty\) without checking \(|r|&lt;1\).`,
        html`In \((2+3x)^n\), forgetting to raise \(2\) and \(3\) to the appropriate powers.`,
        html`Mixing up \(\binom nr\) with \({}^nP_r\) or incorrectly reading Pascal's triangle rows.`,
      ],
      practice: [
        html`An AP has \(u_4=17\) and \(u_9=42\). Find \(a\), \(d\) and \(S_{20}\).`,
        html`Find the coefficient of \(x^3\) in the expansion of \((1+2x)^6\).`,
        html`The sum to infinity of a GP is \(12\) and the first term is \(8\). Find \(r\) and the sum of the first \(5\) terms.`,
      ],
    },
    {
      slug: "exponentials-and-logarithms",
      code: "2.5",
      title: "Exponentials and logarithms",
      summary: html`Exponentials and logarithms are inverses. Mastering the laws of logs lets you solve exponential equations and linearise real data.`,
      points: [
        "Graphs of \(y=a^x\) and \(y=\log_a x\), and \(y=e^x\), \(y=\ln x\) as inverses",
        "Laws of logarithms: product, quotient, power",
        "Solve equations of the form \(a^x=b\) and equations involving logs",
        "Change of base: \(\log_ab=\dfrac{\log_cb}{\log_ca}\)",
        "Use logarithms to reduce \(y=ax^n\) and \(y=ab^x\) to linear form",
      ],
      blocks: [
        {
          heading: "Teacher method: laws of logarithms",
          body: html`<p>\(\log_ax+\log_ay=\log_a(xy)\); \(\log_ax-\log_ay=\log_a\dfrac xy\); \(\log_ax^k=k\log_ax\); \(\log_a1=0\); \(\log_aa=1\); and \(a^{\log_ax}=x\). The same laws apply for \(\ln\) (base \(e\)).</p>
          <p>To solve \(\log_2(x+3)+\log_2x=2\): combine to \(\log_2[x(x+3)]=2\Rightarrow x(x+3)=4\Rightarrow x^2+3x-4=0\Rightarrow x=1\) or \(x=-4\). Reject \(x=-4\) because \(\log_2x\) is undefined for negative \(x\).</p>`,
        },
        {
          heading: "Teacher method: solving exponential equations",
          body: html`<p>If you can match bases, do so (e.g. \(4^x=8\Rightarrow2^{2x}=2^3\)). Otherwise take logs of both sides and bring down the power: \(a^x=b\Rightarrow x=\dfrac{\ln b}{\ln a}\). For \(a^{2x}\) forms or mixed bases \(3^{x}\) and \(5^{x}\) use a substitution \(y=a^x\) or collect \(x\)-terms after logging.</p>`,
        },
        {
          heading: "Teacher method: reduction to linear form",
          body: html`<p>For \(y=ab^x\): take logs, \(\log y=\log a+x\log b\), so plotting \(\log y\) against \(x\) gives gradient \(\log b\) and intercept \(\log a\). For \(y=ax^n\): \(\log y=\log a+n\log x\), so \(\log y\) against \(\log x\) has gradient \(n\) and intercept \(\log a\). Convert the line's gradient and intercept back: \(b=10^{\text{gradient}}\), \(a=10^{\text{intercept}}\) (for base 10 logs).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Solve \(a^x=b\) to 3 s.f., sometimes after a substitution (quadratic in \(2^x\)).</li>
            <li>Combine logs and solve, rejecting invalid roots.</li>
            <li>Growth/decay model \(N=Ae^{kt}\): find constants and times, e.g. doubling time.</li>
            <li>Read a straight-line graph of \(\log y\) against \(x\) (or \(\log x\)) and deduce \(a\) and \(b\).</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Solve \(3^{2x+1}=5^x\), giving your answer to 3 significant figures.`,
        steps: [
          html`Take natural logs: \((2x+1)\ln3=x\ln5\).`,
          html`Expand: \(2x\ln3+\ln3=x\ln5\).`,
          html`Collect \(x\) terms: \(x(2\ln3-\ln5)=-\ln3\).`,
          html`\(x=\dfrac{-\ln3}{2\ln3-\ln5}=\dfrac{-1.0986}{0.5878}=-1.869\ldots\)`,
        ],
        answer: html`\(x\approx-1.87\).`,
      },
      mistakes: [
        html`Writing \(\ln(a+b)=\ln a+\ln b\).`,
        html`Writing \(\dfrac{\ln a}{\ln b}=\ln a-\ln b\).`,
        html`Failing to reject a root that makes a log argument negative.`,
        html`Taking logs of a sum, e.g. \(\ln(2^x+3)\), as if it were a product.`,
      ],
      practice: [
        html`Solve \(2^{x}=15\) correct to 3 s.f. and solve \(\log_3(2x-1)=2\).`,
        html`Solve \(\log_2x+\log_2(x-2)=3\).`,
        html`A population is modelled by \(N=500e^{0.04t}\). Find when \(N=2000\), and the time it takes to double.`,
      ],
    },
    {
      slug: "trigonometry",
      code: "2.6",
      title: "Trigonometry (identities and equations)",
      summary: html`P2 trigonometry extends equation solving to identities, reciprocal functions and multiple angles, with careful listing of all solutions in the given interval.`,
      points: [
        "Use \(\tan\theta\equiv\dfrac{\sin\theta}{\cos\theta}\) and \(\sin^2\theta+\cos^2\theta\equiv1\)",
        "Use \(\sec^2\theta\equiv1+\tan^2\theta\) and \(\operatorname{cosec}^2\theta\equiv1+\cot^2\theta\)",
        "Solve equations that become quadratic in \(\sin\), \(\cos\) or \(\tan\)",
        "Solve equations with multiple angles \(\sin(kx+c)\) in a given interval",
        "Prove simple identities by working on one side",
      ],
      blocks: [
        {
          heading: "Teacher method: use the identity to match a single function",
          body: html`<p>When an equation contains both \(\sin^2\theta\) and \(\cos\theta\), replace \(\sin^2\theta\) with \(1-\cos^2\theta\) (or vice versa) to obtain a quadratic in one function. Likewise for \(\tan^2\theta\) and \(\sec\theta\), use \(\sec^2\theta=1+\tan^2\theta\).</p>
          <p>Reciprocals: \(\sec\theta=\dfrac1{\cos\theta}\), \(\operatorname{cosec}\theta=\dfrac1{\sin\theta}\), \(\cot\theta=\dfrac1{\tan\theta}\).</p>`,
        },
        {
          heading: "Teacher method: solving quadratics and multiple angles",
          body: html`<p>Factorise or use the formula, then treat each factor separately; <strong>never divide by a trig function</strong> unless you know it is non-zero (otherwise you lose solutions). Reject values outside \([-1,1]\) for \(\sin\) and \(\cos\).</p>
          <p>For \(\sin2x=0.5\) with \(0\le x&lt;360^\circ\): expand the interval to \(0\le2x&lt;720^\circ\), find all \(2x\) values (\(30^\circ,150^\circ,390^\circ,510^\circ\)), then halve each: \(x=15^\circ,75^\circ,195^\circ,255^\circ\). For \(\sin(x+30^\circ)\) shift the interval by \(+30^\circ\) and subtract at the end.</p>`,
        },
        {
          heading: "Teacher method: proving identities",
          body: html`<p>Pick the more complicated side, rewrite in terms of \(\sin\) and \(\cos\), combine fractions, and use \(\sin^2+\cos^2=1\). Do not manipulate both sides simultaneously (that assumes the result).</p>
          <p>Mini-example: \(\dfrac{\sin\theta}{1+\cos\theta}+\dfrac{1+\cos\theta}{\sin\theta}=\dfrac{\sin^2\theta+(1+\cos\theta)^2}{\sin\theta(1+\cos\theta)}=\dfrac{2+2\cos\theta}{\sin\theta(1+\cos\theta)}=\dfrac2{\sin\theta}\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Solve \(2\sin^2\theta+\cos\theta=1\) in a given interval.</li>
            <li>Solve \(\tan^2\theta=\dots\) or \(3\tan\theta=\sin\theta\) type equations by factorising.</li>
            <li>Show that an expression with \(\sec\) and \(\tan\) simplifies to a stated form, then solve.</li>
            <li>Equations with \(\sin2x\), \(\cos(x-\alpha)\) giving four solutions in \(0\le x&lt;360^\circ\).</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Solve \(2\sin^2\theta+\cos\theta=1\) for \(0\le\theta&lt;360^\circ\).`,
        steps: [
          html`Replace \(\sin^2\theta=1-\cos^2\theta\): \(2(1-\cos^2\theta)+\cos\theta=1\).`,
          html`Rearrange: \(2\cos^2\theta-\cos\theta-1=0\).`,
          html`Factorise: \((2\cos\theta+1)(\cos\theta-1)=0\).`,
          html`\(\cos\theta=-\tfrac12\Rightarrow\theta=120^\circ,240^\circ\); \(\cos\theta=1\Rightarrow\theta=0^\circ\).`,
        ],
        answer: html`\(\theta=0^\circ,\ 120^\circ,\ 240^\circ\).`,
      },
      mistakes: [
        html`Dividing by \(\cos\theta\) or \(\sin\theta\) and losing solutions.`,
        html`Squaring both sides and not checking for extra solutions.`,
        html`Forgetting that \(\sin^2\theta=k\) yields \(\sin\theta=\pm\sqrt k\).`,
        html`Using the original interval for \(\sin2x\) instead of doubling it first.`,
      ],
      practice: [
        html`Solve \(3\cos^2\theta+5\sin\theta-1=0\) for \(0\le\theta&lt;360^\circ\).`,
        html`Solve \(\tan2x=\sqrt3\) for \(0\le x\le\pi\).`,
        html`Prove that \(\dfrac{\cos\theta}{1-\sin\theta}-\tan\theta\equiv\sec\theta\). Hint: write \(\tan\theta=\dfrac{\sin\theta}{\cos\theta}\) and combine over the common denominator \(\cos\theta(1-\sin\theta)\).`,
      ],
    },
    {
      slug: "differentiation-and-integration",
      code: "2.7",
      title: "Differentiation and integration",
      summary: html`P2 extends calculus to \(e^{kx}\), \(a^{kx}\), \(\ln x\) and \(\sin kx\), \(\cos kx\), with applications to gradients, stationary points, areas and the trapezium rule.`,
      points: [
        "Differentiate \(e^{kx}\), \(a^x\), \(\ln x\), \(\sin kx\), \(\cos kx\) and sums/multiples of them",
        "Integrate \(e^{kx}\), \(\dfrac1x\), \(\sin kx\), \(\cos kx\), \(\dfrac1{ax+b}\)",
        "Find tangents, normals and stationary points for such functions",
        "Evaluate definite integrals in exact form and areas under curves",
        "Use the trapezium rule to approximate an area",
      ],
      blocks: [
        {
          heading: "Teacher method: standard results",
          body: html`<ul>
            <li>\(\dfrac{d}{dx}e^{kx}=ke^{kx}\)</li>
            <li>\(\dfrac{d}{dx}a^x=a^x\ln a\)</li>
            <li>\(\dfrac{d}{dx}\ln x=\dfrac1x\)</li>
            <li>\(\dfrac{d}{dx}\sin kx=k\cos kx\)</li>
            <li>\(\dfrac{d}{dx}\cos kx=-k\sin kx\)</li>
          </ul>
          <p>Here \(k\) is a constant. Differentiation with a non-linear inside (e.g. \(e^{x^2}\)) needs the chain rule, covered in P3.</p>
          <p>Reversing: \(\int e^{kx}dx=\dfrac1ke^{kx}+C\); \(\int\dfrac1xdx=\ln|x|+C\); \(\int\sin kx\,dx=-\dfrac1k\cos kx+C\); \(\int\cos kx\,dx=\dfrac1k\sin kx+C\); \(\int\dfrac1{ax+b}dx=\dfrac1a\ln|ax+b|+C\).</p>`,
        },
        {
          heading: "Teacher method: applications",
          body: html`<p>Use the same procedures as P1: tangent/normal via \(y-y_0=m(x-x_0)\); stationary points when \(\dfrac{dy}{dx}=0\), often leading to equations like \(e^{kx}=c\) solved with \(\ln\); trig stationary points in a given interval.</p>
          <p>Exact definite integrals: \(\displaystyle\int_0^{\pi/6}\cos2x\,dx=\left[\tfrac12\sin2x\right]_0^{\pi/6}=\tfrac12\cdot\tfrac{\sqrt3}2=\tfrac{\sqrt3}4\). Work in radians for all calculus with trig.</p>
          <p>For \(\displaystyle\int_1^3\frac{2}{2x+1}dx=\left[\ln|2x+1|\right]_1^3=\ln7-\ln3=\ln\tfrac73\).</p>`,
        },
        {
          heading: "Teacher method: trapezium rule",
          body: html`<p>For \(n\) strips of width \(h=\dfrac{b-a}n\) with \(y_i=f(x_0+ih)\):
          \[\int_a^bf(x)\,dx\approx\frac h2\left[y_0+y_n+2(y_1+\dots+y_{n-1})\right].\]
          Tabulate the \(y\)-values to the required accuracy first. The estimate is an over-estimate if the curve is convex (\(f''&gt;0\)) and an under-estimate if concave. Increasing strips improves accuracy.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Find the exact coordinates of a stationary point of \(y=e^{2x}-4x\) or \(y=x-\ln x\) and determine its nature.</li>
            <li>Find a tangent equation to \(y=e^{kx}\) or \(y=\ln x\) at a point and where it meets the axes.</li>
            <li>Evaluate an exact area under \(\sin x\), \(\cos2x\) or \(e^{kx}\) between limits.</li>
            <li>Use the trapezium rule with 4 strips and comment on over/under-estimate.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Find the coordinates of the stationary point of the curve \(y=e^{2x}-4x\) and determine its nature.`,
        steps: [
          html`\(\dfrac{dy}{dx}=2e^{2x}-4\). Set equal to \(0\): \(e^{2x}=2\).`,
          html`Take logs: \(2x=\ln2\Rightarrow x=\tfrac12\ln2\).`,
          html`\(y=e^{\ln2}-4\cdot\tfrac12\ln2=2-2\ln2\).`,
          html`\(\dfrac{d^2y}{dx^2}=4e^{2x}\), which is \(8&gt;0\) at the point, so it is a minimum.`,
        ],
        answer: html`Minimum at \(\left(\tfrac12\ln2,\ 2-2\ln2\right)\).`,
      },
      mistakes: [
        html`Differentiating \(a^x\) as \(xa^{x-1}\).`,
        html`Integrating \(e^{3x}\) as \(e^{3x}\) with no \(\dfrac13\), or \(\cos2x\) as \(\sin2x\) without \(\dfrac12\).`,
        html`Using degrees when integrating or differentiating trig functions.`,
        html`Leaving the answer as a decimal when an exact form is required, e.g. \(\ln\tfrac73\).`,
      ],
      practice: [
        html`Find \(\dfrac{dy}{dx}\) for \(y=3e^{-2x}+\ln x-\sin3x\).`,
        html`Evaluate \(\displaystyle\int_0^{\ln2}\left(e^{2x}+1\right)dx\) exactly.`,
        html`Use the trapezium rule with 4 strips to estimate \(\displaystyle\int_0^2e^{x/2}\,dx\) and state whether it is an over-estimate or under-estimate.`,
      ],
    },
  ],
};
