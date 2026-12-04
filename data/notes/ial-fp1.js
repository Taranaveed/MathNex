const html = String.raw;

module.exports = {
  slug: "further-pure-1",
  number: "05",
  code: "FP1",
  title: "Further Pure 1",
  tone: "moss",
  status: "ready",
  summary:
    "Edexcel IAL WFM01: complex numbers, roots of polynomial equations, summation of series, matrices and linear transformations, and proof by induction.",
  topics: [
    {
      slug: "complex-numbers",
      code: "5.1",
      title: "Complex numbers",
      summary: html`Arithmetic of \(z=x+iy\), conjugates, modulus and argument, the Argand diagram and solving quadratics with complex roots.`,
      points: [
        html`\(i^2=-1\); \(z=x+iy\), \(\mathrm{Re}(z)=x\), \(\mathrm{Im}(z)=y\)`,
        html`Conjugate \(z^*=x-iy\); \(zz^*=x^2+y^2=|z|^2\)`,
        html`Modulus \(|z|=\sqrt{x^2+y^2}\); argument \(\theta=\arg z\) with \(-\pi<\theta\le\pi\)`,
        html`Complex roots of real polynomials occur in conjugate pairs`,
      ],
      blocks: [
        {
          heading: "Arithmetic",
          body: html`<p>Add and subtract real and imaginary parts separately. Multiply as with brackets, using \(i^2=-1\). Divide by multiplying numerator and denominator by the conjugate of the denominator: \(\dfrac{a+bi}{c+di}=\dfrac{(a+bi)(c-di)}{c^2+d^2}\).</p>`,
        },
        {
          heading: "Argand diagram, modulus and argument",
          body: html`<p>Plot \(x+iy\) as the point \((x,y)\). \(|z|\) is its distance from the origin; \(\arg z\) is the angle from the positive real axis. Find \(\theta=\tan^{-1}\left|\dfrac yx\right|\) then adjust for the quadrant. Sketch to check.</p>`,
        },
        {
          heading: "Quadratic equations",
          body: html`<p>If the discriminant is negative, roots are \(\dfrac{-b\pm i\sqrt{4ac-b^2}}{2a}\), a conjugate pair. Given one complex root of a real polynomial, its conjugate is also a root, so a quadratic factor with real coefficients can be formed.</p>`,
        },
        {
          heading: "Equating parts",
          body: html`<p>If \(a+bi=c+di\) for real \(a,b,c,d\), then \(a=c\) and \(b=d\). Use this to solve equations like \((x+iy)^2=3+4i\) by expanding and matching real and imaginary parts.</p>`,
        },
      ],
      example: {
        prompt: html`Express \(\dfrac{3+2i}{1-i}\) in the form \(a+bi\) and find its modulus.`,
        steps: [
          html`Multiply by the conjugate: \(\dfrac{(3+2i)(1+i)}{(1-i)(1+i)}\).`,
          html`Numerator: \(3+3i+2i+2i^2=1+5i\); denominator: \(2\).`,
          html`So the value is \(\dfrac12+\dfrac52i\).`,
          html`\(|z|=\dfrac12\sqrt{1+25}=\dfrac{\sqrt{26}}{2}\).`,
        ],
        answer: html`\(\dfrac12+\dfrac52i\), modulus \(\dfrac{\sqrt{26}}2\).`,
      },
      mistakes: [
        "Forgetting i squared equals minus 1 when expanding",
        "Giving arg z without checking the quadrant",
        "Finding only one of a conjugate pair of roots",
      ],
      practice: [
        html`Solve \(z^2-4z+13=0\).`,
        html`Find \(\arg(-1-\sqrt3 i)\) in radians.`,
        html`Find real \(x,y\) with \((x+iy)^2=5+12i\).`,
      ],
    },
    {
      slug: "roots-of-polynomial-equations",
      code: "5.2",
      title: "Roots of polynomial equations",
      summary: html`Relationships between the roots and coefficients of quadratics and cubics, and forming new equations with transformed roots.`,
      points: [
        html`Quadratic \(ax^2+bx+c=0\): \(\alpha+\beta=-\dfrac ba\), \(\alpha\beta=\dfrac ca\)`,
        html`Cubic \(ax^3+bx^2+cx+d=0\): \(\sum\alpha=-\dfrac ba\), \(\sum\alpha\beta=\dfrac ca\), \(\alpha\beta\gamma=-\dfrac da\)`,
        html`Symmetric functions: \(\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta\)`,
        html`New equation from roots \(f(\alpha)\): use sum and product, or substitute \(x=g(y)\)`,
      ],
      blocks: [
        {
          heading: "Sum and product of roots",
          body: html`<p>Memorise the signs. For a cubic the alternating signs come from expanding \(a(x-\alpha)(x-\beta)(x-\gamma)\). Use these to find expressions in \(\alpha,\beta,\gamma\) without solving the equation.</p>`,
        },
        {
          heading: "Symmetric expressions",
          body: html`<p>Rewrite in terms of sum, pair-sum and product: \(\alpha^3+\beta^3=(\alpha+\beta)^3-3\alpha\beta(\alpha+\beta)\); \(\dfrac1\alpha+\dfrac1\beta=\dfrac{\alpha+\beta}{\alpha\beta}\).</p>`,
        },
        {
          heading: "Forming new equations",
          body: html`<p>Method A: find the new sum and product, then use \(x^2-(\text{sum})x+\text{product}=0\). Method B: if the new root is \(y=g(x)\), solve for \(x\) in terms of \(y\) and substitute into the original equation (best for cubics).</p>`,
        },
      ],
      example: {
        prompt: html`The roots of \(x^2-6x+13=0\) are \(\alpha,\beta\). Find \(\alpha^2+\beta^2\) and an equation with roots \(2\alpha,2\beta\).`,
        steps: [
          html`\(\alpha+\beta=6\), \(\alpha\beta=13\).`,
          html`\(\alpha^2+\beta^2=36-26=10\).`,
          html`New roots \(2\alpha,2\beta\): sum \(=12\), product \(=4\times13=52\).`,
          html`Equation: \(x^2-12x+52=0\).`,
        ],
        answer: html`\(\alpha^2+\beta^2=10\); new equation \(x^2-12x+52=0\).`,
      },
      mistakes: [
        "Wrong sign on the sum or product of roots",
        "Forgetting to divide by the leading coefficient",
        "Squaring only part of the sum when computing alpha squared plus beta squared",
      ],
      practice: [
        html`Roots of \(2x^2+3x-5=0\) are \(\alpha,\beta\). Find \(\alpha^2+\beta^2\).`,
        html`Form an equation with roots \(\dfrac1\alpha,\dfrac1\beta\) for \(x^2-5x+2=0\).`,
        html`The cubic \(x^3-2x^2+4x-8=0\) has roots \(\alpha,\beta,\gamma\). Find \(\alpha^2+\beta^2+\gamma^2\).`,
      ],
    },
    {
      slug: "summation-of-series",
      code: "5.3",
      title: "Summation of series",
      summary: html`Standard results for \(\sum r\), \(\sum r^2\), \(\sum r^3\) and how to apply them to sum finite series given by a general term.`,
      points: [
        html`\(\sum_{r=1}^nr=\dfrac{n(n+1)}2\)`,
        html`\(\sum_{r=1}^nr^2=\dfrac{n(n+1)(2n+1)}6\)`,
        html`\(\sum_{r=1}^nr^3=\dfrac{n^2(n+1)^2}4\)`,
        html`\(\sum_{r=1}^n1=n\); sums are linear: \(\sum(af+bg)=a\sum f+b\sum g\)`,
      ],
      blocks: [
        {
          heading: "Using standard results",
          body: html`<p>Expand the general term into powers of \(r\), split the sum, substitute each standard result, then factorise. Take out the common factor \(n(n+1)\) early to keep the algebra neat.</p>`,
        },
        {
          heading: "Changing limits",
          body: html`<p>\(\sum_{r=a}^{b}f(r)=\sum_{r=1}^bf(r)-\sum_{r=1}^{a-1}f(r)\). To sum from \(n+1\) to \(2n\), subtract two standard sums.</p>`,
        },
        {
          heading: "Checking",
          body: html`<p>Test your final formula with \(n=1\) and \(n=2\). It must agree with direct addition. This catches most algebra slips.</p>`,
        },
      ],
      example: {
        prompt: html`Show that \(\displaystyle\sum_{r=1}^nr(r+2)=\dfrac{n(n+1)(2n+7)}{6}\).`,
        steps: [
          html`\(\sum r(r+2)=\sum r^2+2\sum r\).`,
          html`\(=\dfrac{n(n+1)(2n+1)}6+n(n+1)\).`,
          html`\(=\dfrac{n(n+1)}6\left[(2n+1)+6\right]=\dfrac{n(n+1)(2n+7)}6\).`,
          html`Check \(n=2\): \(3+8=11\) and \(\dfrac{2\times3\times11}6=11\). ✓`,
        ],
        answer: html`Shown: \(\dfrac{n(n+1)(2n+7)}6\).`,
      },
      mistakes: [
        "Forgetting that the sum of 1 over n terms is n (not 1)",
        "Not factorising the final answer",
        "Misusing limits when the sum does not start at r = 1",
      ],
      practice: [
        html`Find \(\sum_{r=1}^n(3r^2-1)\) in factorised form.`,
        html`Evaluate \(\sum_{r=1}^{20}r(r+1)\).`,
        html`Find \(\sum_{r=n+1}^{2n}r^2\) in terms of \(n\).`,
      ],
    },
    {
      slug: "matrices-and-linear-transformations",
      code: "5.4",
      title: "Matrices and linear transformations",
      summary: html`\(2\times2\) matrix algebra, determinants and inverses, and the matrices for rotations, reflections, enlargements and their combinations.`,
      points: [
        html`\(\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc\)`,
        html`Inverse: \(\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}\)`,
        html`\((AB)^{-1}=B^{-1}A^{-1}\); \(AB\) means apply \(B\) first, then \(A\)`,
        html`Area scale factor \(=|\det M|\); \(\det=0\) means singular`,
      ],
      blocks: [
        {
          heading: "Transformation matrices",
          body: html`<p>Columns are the images of \((1,0)\) and \((0,1)\). Rotation anticlockwise \(\theta\): \(\begin{pmatrix}\cos\theta&amp;-\sin\theta\\\sin\theta&amp;\cos\theta\end{pmatrix}\). Reflection in \(y=x\): \(\begin{pmatrix}0&amp;1\\1&amp;0\end{pmatrix}\). Enlargement scale factor \(k\): \(kI\).</p>`,
        },
        {
          heading: "Combining transformations",
          body: html`<p>"\(A\) followed by \(B\)" has matrix \(BA\) (right-to-left). Matrix multiplication is not commutative, so order matters. Check with a test point such as \((1,0)\).</p>`,
        },
        {
          heading: "Determinants and invariance",
          body: html`<p>\(|\det M|\) is the area scale factor; a negative determinant indicates a reflection (orientation reversed). Invariant points satisfy \(M\mathbf x=\mathbf x\). Singular matrices have no inverse and map the plane onto a line or a point.</p>`,
        },
      ],
      example: {
        prompt: html`Find the inverse of \(A=\begin{pmatrix}2&amp;1\\5&amp;3\end{pmatrix}\) and use it to solve \(2x+y=4\), \(5x+3y=9\).`,
        steps: [
          html`\(\det A=6-5=1\), so \(A^{-1}=\begin{pmatrix}3&amp;-1\\-5&amp;2\end{pmatrix}\).`,
          html`\(\begin{pmatrix}x\\y\end{pmatrix}=A^{-1}\begin{pmatrix}4\\9\end{pmatrix}=\begin{pmatrix}12-9\\-20+18\end{pmatrix}=\begin{pmatrix}3\\-2\end{pmatrix}\).`,
          html`Check: \(2(3)+(-2)=4\) ✓ and \(5(3)+3(-2)=9\) ✓.`,
        ],
        answer: html`\(A^{-1}=\begin{pmatrix}3&amp;-1\\-5&amp;2\end{pmatrix}\); \(x=3\), \(y=-2\).`,
      },
      mistakes: [
        "Swapping the wrong entries when forming the inverse",
        "Reading the order of combined transformations left-to-right instead of right-to-left",
        "Forgetting that determinant can be negative for area scale factor",
      ],
      practice: [
        html`Write the matrix for a \(90^\circ\) anticlockwise rotation followed by a reflection in the \(x\)-axis.`,
        html`Find \(k\) for which \(\begin{pmatrix}k&amp;2\\3&amp;6\end{pmatrix}\) is singular.`,
        html`A shape of area \(5\) is transformed by a matrix of determinant \(-3\). State the new area.`,
      ],
    },
    {
      slug: "proof-by-induction",
      code: "5.5",
      title: "Proof by induction",
      summary: html`Mathematical induction for summation formulae, divisibility results, recurrence relations and matrix powers.`,
      points: [
        html`Basis: show the statement is true for \(n=1\) (or the first value)`,
        html`Assumption: suppose true for \(n=k\)`,
        html`Inductive step: show true for \(n=k+1\) using the assumption`,
        html`Conclusion: true for all positive integers \(n\) by induction`,
      ],
      blocks: [
        {
          heading: "Structure",
          body: html`<p>Always write all four stages. In the conclusion use the phrase: "If true for \(n=k\), then true for \(n=k+1\). Since true for \(n=1\), true for all positive integers \(n\) by mathematical induction."</p>`,
        },
        {
          heading: "Series proofs",
          body: html`<p>Add the \((k+1)\)th term to the assumed sum: \(\sum_{r=1}^{k+1}=\sum_{r=1}^k+(k+1)\text{th term}\). Factorise to reach the same formula with \(k\) replaced by \(k+1\).</p>`,
        },
        {
          heading: "Divisibility proofs",
          body: html`<p>Write \(f(k+1)-f(k)\) (or \(f(k+1)-af(k)\)) and show it is a multiple of the divisor. Then \(f(k+1)=f(k)+\text{multiple}\), which is divisible by the assumption. Recurrence relations and matrix powers use the same pattern with the recursion substituted.</p>`,
        },
      ],
      example: {
        prompt: html`Prove by induction that \(7^n-1\) is divisible by \(6\) for all positive integers \(n\).`,
        steps: [
          html`Basis: \(n=1\): \(7-1=6\), divisible by \(6\).`,
          html`Assume \(7^k-1=6m\) for some integer \(m\).`,
          html`\(7^{k+1}-1=7\cdot7^k-1=7(6m+1)-1=42m+6=6(7m+1)\).`,
          html`Divisible by \(6\). True for \(n=1\) and true for \(k\Rightarrow k+1\), so true for all positive integers \(n\).`,
        ],
        answer: html`Proved: \(7^n-1\) is divisible by \(6\) for all \(n\ge1\).`,
      },
      mistakes: [
        "Omitting the base case or the final conclusion statement",
        "Using the result for k + 1 in the assumption (circular reasoning)",
        "Not clearly stating the inductive hypothesis",
      ],
      practice: [
        html`Prove \(\sum_{r=1}^nr^2=\dfrac{n(n+1)(2n+1)}6\).`,
        html`Prove that \(5^n+3\) is divisible by \(4\) for all \(n\ge1\).`,
        html`Prove \(\begin{pmatrix}1&amp;1\\0&amp;1\end{pmatrix}^n=\begin{pmatrix}1&amp;n\\0&amp;1\end{pmatrix}\).`,
      ],
    },
  ],
};
