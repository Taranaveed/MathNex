const html = String.raw;

module.exports = {
  slug: "further-pure-3",
  number: "07",
  code: "FP3",
  title: "Further Pure 3",
  tone: "gold",
  status: "ready",
  summary:
    "Edexcel IAL WFM03: Maclaurin and Taylor series, reduction formulae and arc length, first- and second-order differential equations, and coordinate systems of conics.",
  topics: [
    {
      slug: "maclaurin-and-taylor-series",
      code: "7.1",
      title: "Maclaurin and Taylor series",
      summary: html`Series expansions of functions by repeated differentiation, standard series, and using series to approximate values and evaluate limits.`,
      points: [
        html`Maclaurin: \(f(x)=f(0)+xf'(0)+\dfrac{x^2}{2!}f''(0)+\dfrac{x^3}{3!}f'''(0)+\cdots\)`,
        html`Taylor: \(f(x)=f(a)+(x-a)f'(a)+\dfrac{(x-a)^2}{2!}f''(a)+\cdots\)`,
        html`Standard: \(e^x\), \(\sin x\), \(\cos x\), \(\ln(1+x)\) (\(-1<x\le1\)), \((1+x)^n\)`,
        html`Multiply, substitute and differentiate known series; use for limits (L'Hôpital alternative)`,
      ],
      blocks: [
        {
          heading: "Building a series",
          body: html`<p>Differentiate repeatedly, evaluate at \(0\) (or at \(a\)), and substitute. For a function defined implicitly or by a differential equation, differentiate the equation repeatedly to get \(f''(0)\), \(f'''(0)\), etc.</p>`,
        },
        {
          heading: "Using standard series",
          body: html`<p>\(e^x=1+x+\dfrac{x^2}{2!}+\cdots\); \(\sin x=x-\dfrac{x^3}{3!}+\cdots\); \(\cos x=1-\dfrac{x^2}{2!}+\cdots\); \(\ln(1+x)=x-\dfrac{x^2}2+\dfrac{x^3}3-\cdots\). Combine by multiplication, composition or substitution, keeping only terms up to the required power.</p>`,
        },
        {
          heading: "Limits and approximations",
          body: html`<p>Replace functions by their series to evaluate limits like \(\lim_{x\to0}\dfrac{\sin x-x}{x^3}\): numerator \(\approx-\dfrac{x^3}6\), limit \(=-\dfrac16\). For approximations, state the range of validity and the order of the error.</p>`,
        },
      ],
      example: {
        prompt: html`Find the Maclaurin series of \(e^x\cos x\) up to and including the term in \(x^3\).`,
        steps: [
          html`\(e^x=1+x+\dfrac{x^2}2+\dfrac{x^3}6+\cdots\) and \(\cos x=1-\dfrac{x^2}2+\cdots\).`,
          html`Multiply: constant \(1\); \(x\): \(1\); \(x^2\): \(\tfrac12-\tfrac12=0\); \(x^3\): \(\tfrac16-\tfrac12=-\tfrac13\).`,
        ],
        answer: html`\(e^x\cos x\approx1+x-\dfrac{x^3}3\).`,
      },
      mistakes: [
        "Forgetting factorials in the denominators",
        "Truncating at the wrong power after multiplying series",
        "Using a series outside its range of validity",
      ],
      practice: [
        html`Find the first three non-zero terms of \(\ln(\cos x)\).`,
        html`Use a series to evaluate \(\lim_{x\to0}\dfrac{e^x-1-x}{x^2}\).`,
        html`Find the Taylor series of \(\sin x\) about \(\dfrac\pi6\) up to \((x-\tfrac\pi6)^3\).`,
      ],
    },
    {
      slug: "reduction-formulae-and-arc-length",
      code: "7.2",
      title: "Further integration: reduction formulae and arc length",
      summary: html`Reduction formulae derived by parts, evaluation of definite integrals for a given \(n\), and arc length and surface of revolution formulae.`,
      points: [
        html`Reduction formula: express \(I_n\) in terms of \(I_{n-1}\) or \(I_{n-2}\) via integration by parts`,
        html`Arc length \(s=\int\sqrt{1+\left(\dfrac{dy}{dx}\right)^2}\,dx\)`,
        html`Parametric: \(s=\int\sqrt{\left(\dfrac{dx}{dt}\right)^2+\left(\dfrac{dy}{dt}\right)^2}\,dt\)`,
        html`Surface area of revolution about the \(x\)-axis: \(S=2\pi\int y\,ds\)`,
      ],
      blocks: [
        {
          heading: "Deriving a reduction formula",
          body: html`<p>Choose parts so that the integral on the right is of the same form with a lower index. Example: \(I_n=\int_0^1x^ne^x\,dx=\left[x^ne^x\right]_0^1-nI_{n-1}=e-nI_{n-1}\). Keep the limits throughout and evaluate boundary terms.</p>`,
        },
        {
          heading: "Using the formula",
          body: html`<p>Compute the base case (\(I_0\) or \(I_1\)) directly, then step up: \(I_1=e-I_0\), \(I_2=e-2I_1\), etc. Show each step for the method marks.</p>`,
        },
        {
          heading: "Arc length and surface area",
          body: html`<p>Differentiate, square, add \(1\), and simplify (often a perfect square). For \(y=\cosh x\) the arc length uses \(1+\sinh^2x=\cosh^2x\). Surface of revolution multiplies each element of arc length by \(2\pi y\).</p>`,
        },
      ],
      example: {
        prompt: html`Let \(I_n=\displaystyle\int_0^1x^ne^x\,dx\). Show \(I_n=e-nI_{n-1}\) and find \(I_1\).`,
        steps: [
          html`By parts with \(u=x^n\), \(dv=e^xdx\): \(I_n=\left[x^ne^x\right]_0^1-n\int_0^1x^{n-1}e^x\,dx\).`,
          html`\(=e-nI_{n-1}\) for \(n\ge1\).`,
          html`\(I_0=\int_0^1e^x\,dx=e-1\), so \(I_1=e-1\cdot I_0=e-(e-1)=1\).`,
        ],
        answer: html`\(I_n=e-nI_{n-1}\); \(I_1=1\).`,
      },
      mistakes: [
        "Dropping the limits when evaluating the boundary term",
        "Wrong sign in the integration by parts step",
        "Forgetting the square root in the arc length formula",
      ],
      practice: [
        html`Show \(I_n=\int_0^{\pi/2}\sin^nx\,dx=\dfrac{n-1}nI_{n-2}\) and find \(I_4\).`,
        html`Find the arc length of \(y=\cosh x\) from \(x=0\) to \(x=\ln2\).`,
        html`Find the surface area when \(y=x\), \(0\le x\le1\), is rotated about the \(x\)-axis.`,
      ],
    },
    {
      slug: "first-order-differential-equations",
      code: "7.3",
      title: "First-order differential equations",
      summary: html`Separable equations and the integrating-factor method for linear equations \(\dfrac{dy}{dx}+P(x)y=Q(x)\), with initial conditions.`,
      points: [
        html`Separable: \(\int\dfrac{dy}{g(y)}=\int f(x)\,dx\)`,
        html`Linear: integrating factor \(\mu=e^{\int P\,dx}\)`,
        html`Then \(\dfrac d{dx}(\mu y)=\mu Q\) and \(y=\dfrac1\mu\int\mu Q\,dx\)`,
        html`General solution has one arbitrary constant; a particular solution uses initial data`,
      ],
      blocks: [
        {
          heading: "Integrating factor",
          body: html`<p>Write in the form \(\dfrac{dy}{dx}+Py=Q\) with the coefficient of \(\dfrac{dy}{dx}\) equal to \(1\). Compute \(\mu=e^{\int P\,dx}\) (ignore the constant), multiply through and recognise the left side as \(\dfrac d{dx}(\mu y)\).</p>`,
        },
        {
          heading: "Substitutions",
          body: html`<p>Some equations become linear or separable after a given substitution such as \(z=y/x\) or \(z=y^2\). Convert \(\dfrac{dy}{dx}\) carefully using the chain rule.</p>`,
        },
        {
          heading: "Modelling",
          body: html`<p>Growth, decay, mixing and cooling problems give equations of this type. Interpret the constant using the initial condition and describe long-term behaviour as \(x\to\infty\).</p>`,
        },
      ],
      example: {
        prompt: html`Solve \(\dfrac{dy}{dx}+2y=e^{-x}\).`,
        steps: [
          html`\(P=2\), so \(\mu=e^{2x}\).`,
          html`\(\dfrac d{dx}\left(ye^{2x}\right)=e^{2x}e^{-x}=e^x\).`,
          html`\(ye^{2x}=e^x+C\Rightarrow y=e^{-x}+Ce^{-2x}\).`,
        ],
        answer: html`\(y=e^{-x}+Ce^{-2x}\).`,
      },
      mistakes: [
        "Not dividing through to make the coefficient of dy/dx equal to 1",
        "Forgetting to multiply the right-hand side by the integrating factor",
        "Omitting the arbitrary constant or not dividing it by the integrating factor",
      ],
      practice: [
        html`Solve \(\dfrac{dy}{dx}-\dfrac yx=x^2\) given \(y(1)=2\).`,
        html`Solve \(\dfrac{dy}{dx}=xy\) with \(y(0)=3\).`,
        html`Solve \(x\dfrac{dy}{dx}+2y=x\) for \(x&gt;0\).`,
      ],
    },
    {
      slug: "second-order-differential-equations",
      code: "7.4",
      title: "Second-order differential equations",
      summary: html`Linear equations with constant coefficients \(a\ddot y+b\dot y+cy=f(x)\): complementary function, particular integral and applications.`,
      points: [
        html`Auxiliary equation \(am^2+bm+c=0\)`,
        html`Distinct real roots: \(y=Ae^{m_1x}+Be^{m_2x}\); repeated: \((A+Bx)e^{mx}\)`,
        html`Complex \(m=p\pm qi\): \(y=e^{px}(A\cos qx+B\sin qx)\)`,
        html`General solution \(=\) complementary function \(+\) particular integral`,
      ],
      blocks: [
        {
          heading: "Complementary function",
          body: html`<p>Solve the homogeneous equation \(a y''+by'+cy=0\) via the auxiliary equation. The three cases (real distinct, repeated, complex) cover everything.</p>`,
        },
        {
          heading: "Particular integral",
          body: html`<p>Try a form like the right-hand side: constant for a constant, \(px+q\) for linear, \(pe^{kx}\) for \(e^{kx}\), \(p\cos kx+q\sin kx\) for trig. If the trial form is already in the complementary function, multiply by \(x\). Substitute, equate coefficients.</p>`,
        },
        {
          heading: "Initial conditions and applications",
          body: html`<p>Apply conditions to the <em>general</em> solution (CF+PI), not to the CF alone. Mechanical (damped and forced oscillation) models use these equations: the sign of the discriminant shows light, critical or heavy damping.</p>`,
        },
      ],
      example: {
        prompt: html`Solve \(y''-3y'+2y=4\) given \(y(0)=3\), \(y'(0)=1\).`,
        steps: [
          html`Auxiliary: \(m^2-3m+2=0\Rightarrow m=1,2\); CF: \(Ae^x+Be^{2x}\).`,
          html`PI: try \(y=k\): \(2k=4\Rightarrow k=2\).`,
          html`General: \(y=Ae^x+Be^{2x}+2\). \(y(0)=3\Rightarrow A+B=1\); \(y'(0)=1\Rightarrow A+2B=1\Rightarrow B=0\), \(A=1\).`,
        ],
        answer: html`\(y=e^x+2\).`,
      },
      mistakes: [
        "Applying initial conditions to the CF before finding the PI",
        "Failing to modify the PI when it duplicates part of the CF",
        "Sign error in the auxiliary equation roots",
      ],
      practice: [
        html`Solve \(y''+4y=0\) with \(y(0)=1\), \(y'(0)=0\).`,
        html`Find the general solution of \(y''-2y'+y=e^{2x}\).`,
        html`Solve \(y''+y=\sin x\) (note the resonance, so try \(x\) times a trig PI).`,
      ],
    },
    {
      slug: "coordinate-systems",
      code: "7.5",
      title: "Coordinate systems: conics",
      summary: html`Standard forms, foci, eccentricity and directrices for parabolas, ellipses and hyperbolas, with parametric forms, tangents and normals.`,
      points: [
        html`Parabola \(y^2=4ax\): focus \((a,0)\), directrix \(x=-a\), \((at^2,2at)\)`,
        html`Ellipse \(\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1\): \(b^2=a^2(1-e^2)\), foci \((\pm ae,0)\), directrices \(x=\pm\dfrac ae\)`,
        html`Hyperbola \(\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1\): \(b^2=a^2(e^2-1)\), asymptotes \(y=\pm\dfrac bax\)`,
        html`Parametric: ellipse \((a\cos\theta,b\sin\theta)\), hyperbola \((a\sec\theta,b\tan\theta)\) or \((a\cosh t,b\sinh t)\)`,
      ],
      blocks: [
        {
          heading: "Focus–directrix property",
          body: html`<p>For any point \(P\) on a conic, \(PS=e\cdot PM\) where \(S\) is the focus and \(M\) the foot of the perpendicular to the directrix. \(e=1\) parabola, \(e&lt;1\) ellipse, \(e&gt;1\) hyperbola.</p>`,
        },
        {
          heading: "Tangents and normals",
          body: html`<p>Use implicit or parametric differentiation to find the gradient, then write the line. Ellipse tangent at \((a\cos\theta,b\sin\theta)\): \(\dfrac{x\cos\theta}a+\dfrac{y\sin\theta}b=1\). Parabola tangent at \(t\): \(ty=x+at^2\).</p>`,
        },
        {
          heading: "Loci and chords",
          body: html`<p>To find a locus (e.g. midpoint of a chord of fixed gradient), write coordinates in parameters or use the sum and product of intersections, then eliminate the parameter.</p>`,
        },
      ],
      example: {
        prompt: html`For the ellipse \(\dfrac{x^2}{25}+\dfrac{y^2}9=1\) find the eccentricity, foci and directrices.`,
        steps: [
          html`\(a^2=25\), \(b^2=9\): \(9=25(1-e^2)\Rightarrow e^2=\dfrac{16}{25}\Rightarrow e=\dfrac45\).`,
          html`Foci \((\pm ae,0)=(\pm4,0)\).`,
          html`Directrices \(x=\pm\dfrac ae=\pm\dfrac{25}4\).`,
        ],
        answer: html`\(e=\dfrac45\); foci \((\pm4,0)\); directrices \(x=\pm\dfrac{25}4\).`,
      },
      mistakes: [
        "Using the hyperbola relation b squared = a squared (1 - e squared) for an ellipse (or vice versa)",
        "Mixing up which axis the foci lie on",
        "Forgetting both foci and both directrices",
      ],
      practice: [
        html`Find the equation of the tangent to \(y^2=8x\) at \((2,4)\).`,
        html`The hyperbola \(\dfrac{x^2}{9}-\dfrac{y^2}{16}=1\): find \(e\), foci and asymptotes.`,
        html`Show that the normal to \(y^2=4ax\) at \((at^2,2at)\) is \(y+tx=2at+at^3\).`,
      ],
    },
  ],
};
