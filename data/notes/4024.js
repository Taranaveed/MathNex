const html = String.raw;

module.exports = {
  slug: "topics",
  number: "01",
  code: "Topics",
  title: "Mathematics",
  tone: "moss",
  status: "ready",
  summary:
    "Cambridge O Level Mathematics 4024 (Syllabus D, 2025–27) topic notes — Papers 1 and 2 examine the same nine topics, so revise by topic, not by paper.",
  topics: [
    {
      slug: "number",
      code: "O1",
      title: "Number",
      summary: html`Number is the foundation of every 4024 paper: you classify numbers, work fluently with fractions, decimals and percentages, use indices, standard form, bounds, ratio, rates and growth/decay, and manipulate surds. Marks are lost here mainly through rounding too early and mixing up percentage multipliers.`,
      points: [
        "Classify numbers (natural, integer, prime, rational, irrational, real) and use set notation with Venn diagrams",
        "Convert between fractions, decimals and percentages; order and compare; use the four operations accurately",
        "Use index laws, standard form, estimation and upper/lower bounds with correct rounding",
        "Handle ratio, proportion, rates, percentage change, compound growth/decay, time and money, and simplify surds",
      ],
      blocks: [
        {
          heading: "Teacher method",
          body: html`<p>Read the question and underline <em>what is being asked</em> (exact, 3 s.f., nearest dollar, standard form). Write the working line by line, keeping full calculator values until the final step. Round <em>only</em> at the end and state the degree of accuracy. Check the answer: is it a sensible size? Percentage problems should be turned into <strong>multipliers</strong> — it removes most mistakes.</p>
          <ol>
            <li>Identify the type of problem (sets, indices, percentage, ratio, bounds, surds).</li>
            <li>Choose the tool (Venn diagram, multiplier, index law, unitary method).</li>
            <li>Calculate with unrounded values; use brackets on the calculator.</li>
            <li>Round or convert to the required form, then sanity-check.</li>
          </ol>`,
        },
        {
          heading: "Types of number and sets",
          body: html`<p>Natural numbers \(\mathbb{N}=\{1,2,3,\dots\}\); integers \(\mathbb{Z}\); rational numbers can be written \(\dfrac{a}{b}\) (terminating or recurring decimals); irrational numbers (e.g. \(\pi,\sqrt2\)) cannot. Prime numbers have exactly two factors; 1 is not prime. Use prime factorisation to find HCF and LCM.</p>
          <p>Set language: \(\in\) belongs to, \(\cup\) union, \(\cap\) intersection, \(A'\) complement, \(\varnothing\) empty set, \(\mathcal{E}\) universal set, \(n(A)\) number of elements. For two sets \(n(A\cup B)=n(A)+n(B)-n(A\cap B)\). In a Venn diagram fill the <strong>intersection first</strong>, then the “only” regions, then the outside.</p>`,
        },
        {
          heading: "Fractions, decimals, percentages and ordering",
          body: html`<p>Add/subtract fractions with a common denominator; multiply across; divide by multiplying by the reciprocal. Convert mixed numbers to improper fractions before multiplying or dividing. To compare, convert to decimals or a common denominator. Recurring decimals: let \(x=0.\dot4\dot5\), multiply by 100, subtract: \(99x=45\), so \(x=\dfrac{5}{11}\).</p>
          <p>Use the symbols \(&lt;,&gt;,\le,\ge\) correctly; negative numbers order the “opposite way” (\(-5&lt;-2\)). BIDMAS applies in every calculation.</p>`,
        },
        {
          heading: "Indices, standard form and estimation",
          body: html`<p>Laws: \(a^m\times a^n=a^{m+n}\); \(a^m\div a^n=a^{m-n}\); \((a^m)^n=a^{mn}\); \(a^0=1\); \(a^{-n}=\dfrac1{a^n}\); \(a^{1/n}=\sqrt[n]{a}\); \(a^{m/n}=(\sqrt[n]{a})^m\).</p>
          <p>Standard form: \(A\times10^n\) with \(1\le A&lt;10\) and \(n\) an integer. Multiply/divide the numbers and combine the powers, then re-adjust. Estimate by rounding every value to <strong>1 significant figure</strong> before calculating.</p>`,
        },
        {
          heading: "Bounds and accuracy",
          body: html`<p>A value rounded to a given accuracy lies in an interval: \(3.4\) cm to 1 d.p. means \(3.35\le L&lt;3.45\). Rules for combining: sum/product — max with max, min with min; difference/quotient — max \(=\) max \(-\) min (or max \(\div\) min), and vice versa for min. Give the final answer to a sensible accuracy only after both bounds agree to it.</p>`,
        },
        {
          heading: "Ratio, rates and percentages",
          body: html`<ul>
            <li><strong>Ratio:</strong> share \(N\) in ratio \(a:b\) by dividing by \(a+b\) then multiplying. Simplify by dividing by the HCF. Direct proportion: unitary method.</li>
            <li><strong>Rates:</strong> speed \(=\dfrac{\text{distance}}{\text{time}}\); density \(=\dfrac{\text{mass}}{\text{volume}}\); convert units carefully (km/h \(\to\) m/s: \(\times\dfrac{1000}{3600}\)). Time: change \(0.4\) h to 24 min; use 24-hour clock.</li>
            <li><strong>Percentage change:</strong> \(\dfrac{\text{change}}{\text{original}}\times100\). Increase by \(r\%\): multiplier \(1+\dfrac{r}{100}\). Decrease: \(1-\dfrac{r}{100}\). <em>Reverse percentage</em>: divide by the multiplier.</li>
            <li><strong>Money:</strong> simple interest \(I=\dfrac{PRT}{100}\); exchange rates; profit/loss as a percentage of cost price.</li>
          </ul>`,
        },
        {
          heading: "Exponential growth and decay",
          body: html`<p>Repeated percentage change uses a power of the multiplier: \(\text{final}=\text{initial}\times\left(1\pm\dfrac{r}{100}\right)^n\). Compound interest is growth; depreciation is decay. To find the number of years, use trial and improvement with the multiplier. Always state the answer to 2 d.p. for money unless told otherwise.</p>`,
        },
        {
          heading: "Surds",
          body: html`<p>\(\sqrt{ab}=\sqrt a\sqrt b\); \(\sqrt{\dfrac ab}=\dfrac{\sqrt a}{\sqrt b}\). Simplify by extracting the largest square factor: \(\sqrt{50}=5\sqrt2\). Rationalise: \(\dfrac{1}{\sqrt5}=\dfrac{\sqrt5}{5}\) and \(\dfrac{1}{3+\sqrt2}=\dfrac{3-\sqrt2}{7}\) (multiply by the conjugate). Expand with FOIL: \((2+\sqrt3)^2=7+4\sqrt3\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Short calculation with standard form or an index equation (e.g. solve \(2^x=\dfrac18\)).</li>
            <li>Percentage multiplier question: reverse percentage, repeated change, or compound interest over several years.</li>
            <li>Venn diagram with \(n(A\cup B)\) or probability links; sets in context.</li>
            <li>Bounds: upper/lower bound of a calculated quantity such as speed or area.</li>
            <li>Simplify or rationalise a surd expression, often as an “exact value” request.</li>
          </ol>`,
        },
        {
          heading: "Checklist",
          body: html`<ul>
            <li>Did I keep unrounded values until the last line?</li>
            <li>Is my answer in the requested form (exact, standard form, d.p./s.f.)?</li>
            <li>For percentages, did I identify the correct “original” amount?</li>
            <li>Are bounds the right way round for the operation?</li>
            <li>Is every surd fully simplified with no root in the denominator?</li>
          </ul>`,
        },
      ],
      example: {
        prompt: html`A car is bought for \$12 000 and loses \(15\%\) of its value each year. Find its value after 3 years, correct to the nearest dollar, and the total percentage loss.`,
        steps: [
          html`Decay multiplier: \(1-\dfrac{15}{100}=0.85\).`,
          html`Value after 3 years: \(12\,000\times0.85^3=12\,000\times0.614125=7369.5\).`,
          html`To the nearest dollar: \(\$7370\).`,
          html`Total change: \(\dfrac{12\,000-7369.5}{12\,000}\times100\approx38.6\%\) loss (not \(3\times15\%=45\%\)).`,
        ],
        answer: html`Value \(\approx\$7370\); total loss \(\approx38.6\%\).`,
      },
      mistakes: [
        html`Rounding intermediate values (e.g. \(0.85^3\approx0.61\)), which destroys accuracy in the final answer.`,
        html`Adding percentages for repeated change instead of multiplying the multipliers; reverse-percentage by <em>subtracting</em> instead of dividing.`,
        html`Wrong bound direction: using the upper bound of the divisor when finding the upper bound of a quotient.`,
      ],
      practice: [
        html`Write \(\dfrac{3.6\times10^{-4}}{1.2\times10^{2}}\) in standard form.`,
        html`Rationalise and simplify \(\dfrac{6}{\sqrt3}+\sqrt{12}\).`,
        html`A rectangle has length \(12.5\) cm and width \(8.0\) cm, each correct to 1 d.p. Find the upper bound of its area.`,
      ],
    },
    {
      slug: "algebra-and-graphs",
      code: "O2",
      title: "Algebra and graphs",
      summary: html`The largest topic in 4024. It covers algebraic manipulation, fractions, indices, equations (linear, simultaneous, quadratic), inequalities, sequences, proportion, graphs of all required functions and function notation. Fluent, neat algebra earns method marks even when the final answer is wrong.`,
      points: [
        "Expand, factorise (including quadratics and difference of two squares), change the subject, and simplify algebraic fractions",
        "Solve linear, simultaneous (linear + linear/quadratic), quadratic equations and linear inequalities with set/number-line notation",
        "Find terms and \(n\)th terms of linear and quadratic sequences; use direct/inverse proportion",
        "Plot and sketch graphs (linear, quadratic, cubic, reciprocal, exponential), interpret practical graphs, and use \(f(x)\), \(f^{-1}\), \(fg\) with domain and range",
      ],
      blocks: [
        {
          heading: "Teacher method",
          body: html`<p>Algebra is a process of <strong>doing the same to both sides</strong>. For every question: (1) decide if it is an <em>expression</em> (simplify) or an <em>equation</em> (solve), (2) remove brackets/fractions first, (3) collect like terms, (4) isolate, (5) <strong>substitute back</strong> to check.</p>
          <ol>
            <li>Write each line of working under the previous one — one operation per line.</li>
            <li>For quadratics: rearrange to \(=0\), try factorising, otherwise use the formula.</li>
            <li>For graphs: table of values first, plot carefully, join with a smooth curve (no ruler on curves).</li>
            <li>For functions: work from the inside outward.</li>
          </ol>`,
        },
        {
          heading: "Manipulation and factorising",
          body: html`<p>Expand \((x+a)(x+b)=x^2+(a+b)x+ab\). Factorise: common factor first; then \(x^2+bx+c\) via two numbers with product \(c\) and sum \(b\); \(ax^2+bx+c\) by splitting the middle term; \(a^2-b^2=(a-b)(a+b)\); grouping \(ax+ay+bx+by=(a+b)(x+y)\).</p>
          <p>Change the subject: treat the formula as an equation and isolate the required letter. If the subject appears twice, collect those terms on one side and factorise.</p>`,
        },
        {
          heading: "Algebraic fractions and indices II",
          body: html`<p>Simplify by factorising top and bottom, then cancel <em>factors</em> (never terms). Add/subtract with a common denominator: \(\dfrac{2}{x+1}+\dfrac{3}{x-2}=\dfrac{2(x-2)+3(x+1)}{(x+1)(x-2)}=\dfrac{5x-1}{(x+1)(x-2)}\). To solve, multiply through by the common denominator.</p>
          <p>Algebraic indices: \(\dfrac{x^{a}}{x^{b}}=x^{a-b}\); exponential equations: write both sides with the same base, e.g. \(2^{x+1}=32\Rightarrow x+1=5\).</p>`,
        },
        {
          heading: "Equations and inequalities",
          body: html`<ul>
            <li><strong>Simultaneous:</strong> eliminate (add/subtract after matching coefficients) or substitute. For a line and a curve, substitute the linear expression into the quadratic: expect up to two solution pairs.</li>
            <li><strong>Quadratic:</strong> factorise, or \(x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}\); completing the square: \(x^2+bx+c=\left(x+\dfrac b2\right)^2+c-\dfrac{b^2}{4}\). Discriminant \(b^2-4ac\): positive (two roots), zero (one), negative (none).</li>
            <li><strong>Inequalities:</strong> solve like equations, but <em>reverse the sign when multiplying/dividing by a negative</em>. Show on a number line (open circle for \(&lt;,&gt;\), closed for \(\le,\ge\)). Quadratic inequalities: sketch the parabola and read off the region.</li>
          </ul>`,
        },
        {
          heading: "Sequences and proportion",
          body: html`<p>Linear sequence: \(T_n=a+(n-1)d=dn+(a-d)\). Quadratic sequence: second differences constant; \(T_n=an^2+bn+c\) with \(a=\dfrac{\text{second difference}}{2}\). Subtract \(an^2\) from the terms to find the linear remainder. Also recognise geometric sequences (constant ratio) and simple recurrence.</p>
          <p>Proportion: \(y\propto x\Rightarrow y=kx\); \(y\propto x^2\Rightarrow y=kx^2\); \(y\propto\dfrac1x\Rightarrow y=\dfrac kx\); \(y\propto\dfrac1{\sqrt x}\Rightarrow y=\dfrac k{\sqrt x}\). Find \(k\) from one pair of values, write the formula, then solve.</p>`,
        },
        {
          heading: "Graphs and functions",
          body: html`<ul>
            <li><strong>Practical graphs:</strong> read distance–time (gradient = speed) and speed–time (gradient = acceleration, area = distance) graphs; use a tangent to estimate the gradient (instantaneous rate) of a curve.</li>
            <li><strong>Types:</strong> \(y=ax^2+bx+c\) parabola; \(y=ax^3+\dots\) cubic; \(y=\dfrac ax\) reciprocal (two branches, asymptotes at the axes); \(y=a^x\) exponential (passes through \((0,1)\), asymptote \(y=0\)).</li>
            <li><strong>Sketch:</strong> label intercepts, turning points and asymptotes. Solve equations graphically by drawing a second line and reading intersections.</li>
            <li><strong>Functions:</strong> \(f(x)\) maps input to output; domain = allowed inputs, range = possible outputs. Composite \(fg(x)=f(g(x))\) (do \(g\) first). Inverse \(f^{-1}\): swap \(x\) and \(y\), make \(y\) the subject. Reflect in \(y=x\).</li>
          </ul>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Factorise fully or simplify a single algebraic fraction (often 3–4 marks).</li>
            <li>Quadratic equation “correct to 2 decimal places” (use the formula and show the substitution).</li>
            <li>Simultaneous equations, one linear and one quadratic.</li>
            <li>Table of values, plot a curve, then use it to solve an equation or find a tangent gradient.</li>
            <li>Function question: find \(f^{-1}(x)\), \(fg(x)\), or solve \(f(x)=g(x)\).</li>
            <li>Sequence \(n\)th term and a proportion “find \(k\) then \(y\)” problem.</li>
          </ol>`,
        },
        {
          heading: "Checklist",
          body: html`<ul>
            <li>Have I factorised <em>fully</em> (common factor taken out first)?</li>
            <li>For formula answers, did I write the unsimplified substitution (method mark)?</li>
            <li>Did I reverse the inequality sign when dividing by a negative?</li>
            <li>Are both solutions given and both checked in the original equation?</li>
            <li>Are curves smooth, plotted to the nearest half small square, with labelled axes?</li>
          </ul>`,
        },
      ],
      example: {
        prompt: html`Solve \(2x^2-3x-4=0\), giving your answers correct to 2 decimal places.`,
        steps: [
          html`Here \(a=2,\ b=-3,\ c=-4\); the equation does not factorise nicely, so use the formula.`,
          html`\(x=\dfrac{-(-3)\pm\sqrt{(-3)^2-4(2)(-4)}}{2(2)}=\dfrac{3\pm\sqrt{9+32}}{4}=\dfrac{3\pm\sqrt{41}}{4}\).`,
          html`\(\sqrt{41}\approx6.4031\), so \(x=\dfrac{3+6.4031}{4}=2.3508\) and \(x=\dfrac{3-6.4031}{4}=-0.8508\).`,
          html`Round to 2 d.p.`,
        ],
        answer: html`\(x=2.35\) or \(x=-0.85\).`,
      },
      mistakes: [
        html`Cancelling terms across a plus sign in a fraction (e.g. \(\dfrac{x+3}{3}=x\)); only common <em>factors</em> cancel.`,
        html`Sign errors in the quadratic formula: \(-b\) when \(b\) is negative, and \(b^2-4ac\) with \(c\) negative.`,
        html`Finding \(fg(x)\) in the wrong order (doing \(f\) first), or forgetting that the inverse swaps domain and range.`,
      ],
      practice: [
        html`Factorise fully \(6x^2+x-12\) and hence solve \(6x^2+x-12=0\).`,
        html`Find the \(n\)th term of \(7,\ 11,\ 15,\ 19,\dots\) and the first term greater than 100.`,
        html`\(f(x)=2x+1\) and \(g(x)=x^2\). Solve \(fg(x)=gf(x)\).`,
      ],
    },
    {
      slug: "coordinate-geometry",
      code: "O3",
      title: "Coordinate geometry",
      summary: html`Coordinate geometry links algebra and shape. You plot points, find gradients, lengths and midpoints, use parallel and perpendicular conditions, and write equations of straight lines. These skills reappear in graphs, vectors and geometry questions.`,
      points: [
        "Plot and read coordinates; draw straight-line graphs from \(y=mx+c\) or a table",
        "Gradient \(m=\dfrac{y_2-y_1}{x_2-x_1}\); length \(\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\); midpoint \(\left(\dfrac{x_1+x_2}{2},\dfrac{y_1+y_2}{2}\right)\)",
        "Parallel lines have equal gradients; perpendicular gradients multiply to \(-1\)",
        "Find the equation of a line from a point and gradient, two points, or a parallel/perpendicular condition",
      ],
      blocks: [
        {
          heading: "Teacher method",
          body: html`<p><strong>Always sketch.</strong> A quick sketch of the two points (or the line) shows whether a gradient should be positive or negative and whether your answer is sensible.</p>
          <ol>
            <li>Label points \((x_1,y_1)\) and \((x_2,y_2)\) — keep the subtraction in the same order top and bottom.</li>
            <li>Find the gradient \(m\) first; it unlocks parallel/perpendicular and the equation.</li>
            <li>Use \(y-y_1=m(x-x_1)\) with one known point, then rearrange to \(y=mx+c\).</li>
            <li>Check by substituting the other point.</li>
          </ol>`,
        },
        {
          heading: "Linear graphs and gradient",
          body: html`<p>Equation \(y=mx+c\): gradient \(m\), \(y\)-intercept \(c\). To draw, find any three points (or intercepts: set \(x=0\), then \(y=0\)). Lines such as \(ax+by=d\) rearrange to \(y=-\dfrac abx+\dfrac db\). Horizontal line \(y=k\) has gradient 0; vertical line \(x=k\) has undefined gradient.</p>
          <p>Gradient = rise/run. Positive slopes rise left to right. In context, the gradient is a rate (cost per item, speed, etc.).</p>`,
        },
        {
          heading: "Length and midpoint",
          body: html`<p>Length is Pythagoras on the horizontal and vertical differences. Midpoint averages the coordinates. If the midpoint \(M\) and one end \(A\) are known, find the other end \(B\) by “same step again”: \(B=2M-A\) coordinate-wise.</p>`,
        },
        {
          heading: "Parallel and perpendicular lines",
          body: html`<p>Parallel: \(m_1=m_2\). Perpendicular: \(m_1m_2=-1\), i.e. the perpendicular gradient is \(-\dfrac1m\) (flip and change sign). A <strong>perpendicular bisector</strong> of \(AB\) passes through the midpoint of \(AB\) with gradient \(-\dfrac{1}{m_{AB}}\). Intersection of two lines: solve simultaneously.</p>`,
        },
        {
          heading: "Equation of a straight line",
          body: html`<p>Forms: \(y=mx+c\); \(y-y_1=m(x-x_1)\); \(ax+by+c=0\). Give the form asked: “in the form \(y=mx+c\)” means divide through to make \(y\) the subject. A line through the origin has \(c=0\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Given \(A\) and \(B\): find the gradient, length \(AB\), midpoint, then the equation of \(AB\).</li>
            <li>Equation of a line <em>parallel</em> or <em>perpendicular</em> to a given line through a given point.</li>
            <li>Show that a triangle is right-angled (gradients or Pythagoras) or that a quadrilateral is a parallelogram.</li>
            <li>Find where a line meets the axes and the area of the triangle formed.</li>
          </ol>`,
        },
        {
          heading: "Checklist",
          body: html`<ul>
            <li>Same order of subtraction in numerator and denominator?</li>
            <li>Did the equation come out in the requested form?</li>
            <li>For perpendicular: did I both flip <em>and</em> change the sign?</li>
            <li>Does the line pass through <em>both</em> given points (check)?</li>
          </ul>`,
        },
      ],
      example: {
        prompt: html`\(A(-1,2)\) and \(B(5,10)\). Find the length of \(AB\) and the equation of the perpendicular bisector of \(AB\) in the form \(ax+by=c\).`,
        steps: [
          html`Differences: \(\Delta x=6,\ \Delta y=8\), so \(AB=\sqrt{6^2+8^2}=\sqrt{100}=10\).`,
          html`Midpoint \(M=\left(\dfrac{-1+5}{2},\dfrac{2+10}{2}\right)=(2,6)\).`,
          html`Gradient of \(AB=\dfrac86=\dfrac43\); perpendicular gradient \(=-\dfrac34\).`,
          html`\(y-6=-\dfrac34(x-2)\Rightarrow4y-24=-3x+6\Rightarrow3x+4y=30\).`,
        ],
        answer: html`\(AB=10\); perpendicular bisector: \(3x+4y=30\).`,
      },
      mistakes: [
        html`Using \(\dfrac{x_2-x_1}{y_2-y_1}\) (run over rise) for the gradient, or mixing the order of points between numerator and denominator.`,
        html`Taking the negative reciprocal incorrectly (only flipping, or only changing sign).`,
        html`Forgetting to square-root in the distance formula, or using the midpoint formula with subtraction.`,
      ],
      practice: [
        html`Find the length and midpoint of the line joining \((-2,3)\) and \((4,-5)\).`,
        html`Find the equation of the line through \((2,-1)\) parallel to \(3x-2y=5\).`,
        html`Show that the line through \((0,1)\) and \((4,3)\) is perpendicular to the line through \((1,5)\) and \((2,3)\).`,
      ],
    },
    {
      slug: "geometry",
      code: "O4",
      title: "Geometry",
      summary: html`Geometry tests reasoning with angles, polygons, symmetry, similarity and circle theorems, plus accurate use of ruler-and-compass constructions and loci. Method marks come from a stated geometrical reason at each step, so always write the theorem.`,
      points: [
        "Angle facts: on a line, around a point, vertically opposite, parallel lines (alternate, corresponding, co-interior), triangles and quadrilaterals",
        "Polygon angles: interior sum \((n-2)\times180^\circ\), exterior sum \(360^\circ\), regular polygons",
        "Symmetry, congruence and similarity (lengths, areas, volumes scale as \(k,k^2,k^3\)), and constructions/loci",
        "All required circle theorems, with reasons stated in words",
      ],
      blocks: [
        {
          heading: "Teacher method",
          body: html`<p>Geometry is <strong>angle-chasing with reasons</strong>. Mark every given angle on the diagram, find the easiest missing angle first, and write each reason in short words (“angles in a triangle sum to \(180^\circ\)”). Look for isosceles triangles (equal radii), parallel lines, and straight lines.</p>
          <ol>
            <li>Redraw/mark the diagram; label what you find in colour or with arcs.</li>
            <li>Write the angle then the reason: \(\angle ABC=70^\circ\) (alternate angles).</li>
            <li>For similarity, match corresponding vertices and write the ratio before solving.</li>
            <li>For constructions, keep all arcs visible — they carry the marks.</li>
          </ol>`,
        },
        {
          heading: "Angles and polygons",
          body: html`<p>Angles on a straight line sum to \(180^\circ\); at a point \(360^\circ\). Parallel lines: alternate (Z) equal, corresponding (F) equal, co-interior (C) supplementary. Triangle sum \(180^\circ\); exterior angle = sum of two opposite interior angles. Quadrilateral sum \(360^\circ\).</p>
          <p>Regular \(n\)-gon: exterior angle \(=\dfrac{360^\circ}{n}\), interior \(=180^\circ-\dfrac{360^\circ}{n}\). To find \(n\), use the exterior angle.</p>`,
        },
        {
          heading: "Symmetry, congruence and similarity",
          body: html`<p>Line symmetry (mirror lines) and rotational symmetry (order). Congruence tests: SSS, SAS, ASA/AAS, RHS. Similar shapes have equal angles and sides in the same ratio \(k\): lengths \(\times k\), areas \(\times k^2\), volumes \(\times k^3\). Find \(k\) from a pair of corresponding sides, then apply the right power.</p>`,
        },
        {
          heading: "Constructions and loci",
          body: html`<p>Using only ruler and compasses: perpendicular bisector of a line, bisector of an angle, triangles from three sides (SSS), perpendicular from a point to a line. <strong>Loci:</strong> equidistant from a point (circle), from two points (perpendicular bisector), from two lines (angle bisector), from a line (parallel lines). Shade the required region; use dashed/solid boundaries as the question asks. Do not rub out construction arcs.</p>`,
        },
        {
          heading: "Circle theorems",
          body: html`<ul>
            <li>Angle at the centre is twice the angle at the circumference (same arc).</li>
            <li>Angle in a semicircle is \(90^\circ\).</li>
            <li>Angles in the same segment are equal.</li>
            <li>Opposite angles of a cyclic quadrilateral sum to \(180^\circ\).</li>
            <li>Tangent is perpendicular to the radius at the point of contact; two tangents from a point are equal in length.</li>
            <li>Alternate segment theorem: angle between tangent and chord equals the angle in the alternate segment.</li>
            <li>The perpendicular from the centre to a chord bisects the chord.</li>
          </ul>
          <p>Radii are equal, so \(OA=OB\) makes triangle \(OAB\) isosceles — a frequent first step.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Several angles in a circle diagram with reasons (Paper 2 style “giving reasons”).</li>
            <li>Regular polygon: find \(n\) or an interior angle.</li>
            <li>Similar triangles/solids: find a missing length, area or volume using \(k,k^2,k^3\).</li>
            <li>Construct a triangle and a locus, then shade a region meeting two conditions.</li>
            <li>Congruence proof, or a “prove \(\angle=\angle\)” chain using parallel lines.</li>
          </ol>`,
        },
        {
          heading: "Checklist",
          body: html`<ul>
            <li>Is every angle line accompanied by a clear reason?</li>
            <li>Have I looked for isosceles triangles using two radii?</li>
            <li>Did I identify which are corresponding sides before forming a ratio?</li>
            <li>Are all construction arcs and shading present and neat?</li>
          </ul>`,
        },
      ],
      example: {
        prompt: html`\(O\) is the centre of a circle. \(A,B,C\) lie on the major arc side and \(D\) on the minor arc \(AB\). \(\angle AOB=112^\circ\), with \(C\) on the major arc. Find \(\angle ACB\) and \(\angle ADB\).`,
        steps: [
          html`Angle at centre is twice the angle at the circumference: \(\angle ACB=\dfrac{112^\circ}{2}=56^\circ\).`,
          html`\(ACBD\) is a cyclic quadrilateral (all four points on the circle), so opposite angles sum to \(180^\circ\).`,
          html`\(\angle ADB=180^\circ-56^\circ=124^\circ\).`,
        ],
        answer: html`\(\angle ACB=56^\circ\) (angle at centre = 2 × angle at circumference); \(\angle ADB=124^\circ\) (opposite angles of a cyclic quadrilateral).`,
      },
      mistakes: [
        html`Applying the “angle at centre” theorem to angles standing on different arcs, or using the reflex angle by mistake.`,
        html`Squaring only the length ratio for volume (using \(k^2\) instead of \(k^3\)), or using \(k\) for area.`,
        html`Writing numbers without reasons, or giving a vague reason like “because it’s parallel”.`,
      ],
      practice: [
        html`A regular polygon has an exterior angle of \(18^\circ\). How many sides does it have, and what is each interior angle?`,
        html`Two similar triangles have areas \(16\text{ cm}^2\) and \(36\text{ cm}^2\). The shorter side of the small triangle is \(6\) cm. Find the corresponding side of the large triangle.`,
        html`Tangents \(PA\) and \(PB\) touch a circle centre \(O\), with \(\angle APB=50^\circ\). Find \(\angle AOB\) and \(\angle OAB\).`,
      ],
    },
    {
      slug: "mensuration",
      code: "O5",
      title: "Mensuration",
      summary: html`Mensuration covers perimeter, area and volume of 2D and 3D shapes, including circles, arcs, sectors and compound solids. The key skill is choosing the right formula from the diagram, keeping units consistent and not mixing \(\pi\) with decimals too early.`,
      points: [
        "Perimeter and area of rectangles, triangles, parallelograms, trapezia and circles; compound plane shapes",
        "Arc length and sector area using \(\dfrac{\theta}{360}\); conversions between units (including \(\text{cm}^2\to\text{m}^2\))",
        "Surface area and volume of prisms, cylinders, spheres, hemispheres, cones and pyramids",
        "Compound solids and similar solids (scale factors \(k,k^2,k^3\))",
      ],
      blocks: [
        {
          heading: "Teacher method",
          body: html`<p>Label the diagram with every dimension you know. Decide <em>length</em> (units), <em>area</em> (units\(^2\)) or <em>volume</em> (units\(^3\)). Write the formula, substitute with units, and compute. Keep \(\pi\) in the answer if “in terms of \(\pi\)” is requested; otherwise use the calculator \(\pi\) and round at the end.</p>
          <ol>
            <li>Break compound shapes into standard pieces (rectangles, triangles, sectors).</li>
            <li>Convert all lengths to the <em>same</em> unit before calculating.</li>
            <li>Add or subtract areas/volumes depending on whether pieces join or are removed.</li>
            <li>Check the units and magnitude of the answer.</li>
          </ol>`,
        },
        {
          heading: "Plane shapes and circles",
          body: html`<ul>
            <li>Rectangle \(lw\); triangle \(\dfrac12bh\); parallelogram \(bh\); trapezium \(\dfrac12(a+b)h\).</li>
            <li>Circle: circumference \(C=2\pi r=\pi d\); area \(A=\pi r^2\).</li>
            <li>Arc length \(=\dfrac{\theta}{360}\times2\pi r\); sector area \(=\dfrac{\theta}{360}\times\pi r^2\). Perimeter of a sector = arc + \(2r\).</li>
            <li>Unit conversions: \(1\text{ m}^2=10\,000\text{ cm}^2\); \(1\text{ m}^3=10^6\text{ cm}^3\); \(1\text{ litre}=1000\text{ cm}^3\).</li>
          </ul>`,
        },
        {
          heading: "Solids: volume and surface area",
          body: html`<ul>
            <li>Prism: \(V=\text{cross-section area}\times\text{length}\).</li>
            <li>Cylinder: \(V=\pi r^2h\); curved surface \(2\pi rh\); total \(2\pi rh+2\pi r^2\).</li>
            <li>Cone: \(V=\dfrac13\pi r^2h\); curved surface \(\pi rl\) where \(l=\sqrt{r^2+h^2}\).</li>
            <li>Sphere: \(V=\dfrac43\pi r^3\); surface \(4\pi r^2\). Hemisphere: half the volume; curved surface \(2\pi r^2\), plus \(\pi r^2\) if the flat base is included.</li>
            <li>Pyramid: \(V=\dfrac13\times\text{base area}\times\text{perpendicular height}\).</li>
          </ul>`,
        },
        {
          heading: "Compound and similar solids",
          body: html`<p>For a cylinder with a hemisphere on top, add the volumes and include only the <em>exposed</em> surfaces (the joined face disappears). A hollow shape subtracts the cavity. Water-level problems: volume of an immersed object equals the volume of water displaced (\(V=\text{area of surface}\times\text{rise}\)). Mass \(=\) density \(\times\) volume.</p>
          <p>Similar solids: if lengths scale by \(k\), then area \(\times k^2\) and volume \(\times k^3\). For a volume ratio \(8:27\), length ratio is \(2:3\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Shaded region of a compound plane figure involving a sector or semicircle.</li>
            <li>Volume or surface area of a solid made from a cylinder, cone and hemisphere.</li>
            <li>Rearranging a volume formula to find a radius or height.</li>
            <li>Similar solids with a given ratio of areas/volumes.</li>
            <li>Mass from density and a unit conversion; cost from surface area.</li>
          </ol>`,
        },
        {
          heading: "Checklist",
          body: html`<ul>
            <li>Are all dimensions in the same units, and does my answer carry the right units (cm, \(\text{cm}^2\), \(\text{cm}^3\))?</li>
            <li>Did I use radius (not diameter) in every formula?</li>
            <li>For the cone: did I use <em>vertical height</em> for volume and <em>slant height</em> for curved area?</li>
            <li>Did I remove hidden faces in surface area?</li>
          </ul>`,
        },
      ],
      example: {
        prompt: html`A sector of a circle has radius \(12\) cm and angle \(75^\circ\). Find its perimeter and its area (leave \(\pi\) in your working; give final answers to 3 s.f.).`,
        steps: [
          html`Arc length \(=\dfrac{75}{360}\times2\pi\times12=5\pi\approx15.71\) cm.`,
          html`Perimeter \(=\text{arc}+2r=5\pi+24\approx39.7\) cm.`,
          html`Area \(=\dfrac{75}{360}\times\pi\times12^2=30\pi\approx94.2\text{ cm}^2\).`,
        ],
        answer: html`Perimeter \(\approx39.7\) cm; area \(\approx94.2\text{ cm}^2\).`,
      },
      mistakes: [
        html`Forgetting to add the two straight radii when asked for the perimeter of a sector.`,
        html`Using diameter instead of radius, or the slant height instead of the vertical height in the cone volume.`,
        html`Applying a length scale factor to volume (using \(k\) or \(k^2\) instead of \(k^3\)).`,
      ],
      practice: [
        html`A closed cylinder has radius \(5\) cm and height \(12\) cm. Find its total surface area in terms of \(\pi\).`,
        html`A cone has base radius \(6\) cm and slant height \(10\) cm. Find its vertical height, volume and curved surface area.`,
        html`Two similar bottles have heights \(15\) cm and \(20\) cm. The smaller holds \(300\) ml. How much does the larger hold?`,
      ],
    },
    {
      slug: "trigonometry",
      code: "O6",
      title: "Trigonometry",
      summary: html`Trigonometry begins with right-angled triangles (SOH CAH TOA) and extends to bearings, the sine and cosine rules, the area formula \(\tfrac12ab\sin C\), and 3D problems. The skill is choosing the right rule and setting out a clear diagram.`,
      points: [
        "Use \(\sin\), \(\cos\), \(\tan\) in right-angled triangles, Pythagoras, angles of elevation and depression",
        "Use bearings (three-figure, measured clockwise from north) with trigonometry",
        "Apply the sine rule, cosine rule and area \(=\dfrac12ab\sin C\) in non-right-angled triangles",
        "Solve 3D problems by extracting right-angled triangles; know graphs of \(\sin x,\cos x,\tan x\)",
      ],
      blocks: [
        {
          heading: "Teacher method",
          body: html`<p>Draw a clear diagram and mark known values. Identify the <strong>type of triangle</strong>:</p>
          <ol>
            <li>Right-angled → SOH CAH TOA (or Pythagoras if only sides are involved).</li>
            <li>Not right-angled with an angle–opposite-side pair → <strong>sine rule</strong>.</li>
            <li>Two sides and the angle <em>between</em> them, or all three sides → <strong>cosine rule</strong>.</li>
            <li>Two sides and the included angle, asked for area → \(\dfrac12ab\sin C\).</li>
          </ol>
          <p>Check calculator is in <strong>degree mode</strong>. When finding an angle, use the inverse function and sense-check (the largest side is opposite the largest angle).</p>`,
        },
        {
          heading: "Right-angled trigonometry",
          body: html`<p>\(\sin\theta=\dfrac{\text{opp}}{\text{hyp}}\), \(\cos\theta=\dfrac{\text{adj}}{\text{hyp}}\), \(\tan\theta=\dfrac{\text{opp}}{\text{adj}}\). Label sides relative to the angle. To find an angle use \(\sin^{-1},\cos^{-1},\tan^{-1}\). Angle of elevation is measured up from the horizontal; depression is measured down from the horizontal. Exact values worth knowing: \(\sin30^\circ=\dfrac12\), \(\cos60^\circ=\dfrac12\), \(\tan45^\circ=1\), \(\sin45^\circ=\dfrac{\sqrt2}{2}\).</p>`,
        },
        {
          heading: "Bearings",
          body: html`<p>Bearings are measured clockwise from north and written with three figures (e.g. \(045^\circ\)). The bearing of \(B\) from \(A\) is measured <em>at A</em>. Back-bearing: add or subtract \(180^\circ\) (use co-interior angles at the parallel north lines). Draw the north line at each point, then form a triangle and apply the sine or cosine rule.</p>`,
        },
        {
          heading: "Sine rule, cosine rule and area",
          body: html`<p>Sine rule: \(\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}\) (flip for angles: \(\dfrac{\sin A}{a}=\dfrac{\sin B}{b}\)). Cosine rule: \(a^2=b^2+c^2-2bc\cos A\) and \(\cos A=\dfrac{b^2+c^2-a^2}{2bc}\). Area \(=\dfrac12ab\sin C\). When \(\cos A\) is negative the angle is obtuse; the sine rule can give an obtuse alternative \(180^\circ-\theta\).</p>`,
        },
        {
          heading: "3D problems and trig graphs",
          body: html`<p>In a cuboid or pyramid, pick a right-angled triangle on the base (to find a diagonal by Pythagoras), then a vertical right-angled triangle to find an angle or height. The angle between a line and a plane is the angle between the line and its <em>projection</em> onto the plane. A cuboid \(a\times b\times c\) has space diagonal \(\sqrt{a^2+b^2+c^2}\).</p>
          <p>Graphs: \(\sin x\) and \(\cos x\) oscillate between \(-1\) and \(1\) with period \(360^\circ\); \(\tan x\) has period \(180^\circ\) with asymptotes at \(90^\circ,270^\circ\). Solve \(\sin x=k\) for \(0^\circ\le x\le360^\circ\) using symmetry: \(x\) and \(180^\circ-x\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Right-angled triangle with angle of elevation/depression in context.</li>
            <li>Bearings problem forming a non-right-angled triangle (cosine rule then sine rule).</li>
            <li>Find an area using \(\dfrac12ab\sin C\), often as part (b) after the cosine rule.</li>
            <li>3D pyramid/cuboid: find a length, then an angle with a plane.</li>
            <li>Solve a trig equation and read the graph for two solutions in \(0^\circ\) to \(360^\circ\).</li>
          </ol>`,
        },
        {
          heading: "Checklist",
          body: html`<ul>
            <li>Is the calculator in degrees?</li>
            <li>Did I match the correct included angle for the cosine rule?</li>
            <li>Is my bearing three figures and measured clockwise from north?</li>
            <li>For 3D, did I draw the 2D triangle separately and label it?</li>
          </ul>`,
        },
      ],
      example: {
        prompt: html`In triangle \(ABC\), \(AB=9\) cm, \(BC=7\) cm and \(\angle ABC=62^\circ\). Find \(AC\) and the area of the triangle, each to 3 s.f.`,
        steps: [
          html`Cosine rule (two sides and included angle): \(AC^2=9^2+7^2-2(9)(7)\cos62^\circ=130-126\cos62^\circ\).`,
          html`\(126\cos62^\circ\approx59.15\), so \(AC^2\approx70.85\) and \(AC\approx8.42\) cm.`,
          html`Area \(=\dfrac12(9)(7)\sin62^\circ=31.5\times0.8829\approx27.8\text{ cm}^2\).`,
        ],
        answer: html`\(AC\approx8.42\) cm; area \(\approx27.8\text{ cm}^2\).`,
      },
      mistakes: [
        html`Using the cosine rule with the wrong angle (it must be the angle <em>between</em> the two sides used) or forgetting the minus sign.`,
        html`Writing bearings as angles from the east/south, or giving a back-bearing without adding/subtracting \(180^\circ\).`,
        html`Using the sine rule in a configuration where the obtuse alternative exists, or leaving the calculator in radian mode.`,
      ],
      practice: [
        html`The bearing of \(B\) from \(A\) is \(072^\circ\). Find the bearing of \(A\) from \(B\).`,
        html`In triangle \(PQR\), \(\angle P=48^\circ\), \(\angle Q=65^\circ\), \(QR=10\) cm. Find \(PR\).`,
        html`A cuboid measures \(6\text{ cm}\times8\text{ cm}\times10\text{ cm}\). Find the angle between the space diagonal and the base.`,
      ],
    },
    {
      slug: "transformations-and-vectors",
      code: "O7",
      title: "Transformations and vectors",
      summary: html`This topic combines the four transformations (reflection, rotation, translation, enlargement) with column vectors, magnitude, and vector geometry. Descriptions must be complete — each transformation needs specific information to earn full marks.`,
      points: [
        "Draw and describe reflections, rotations, translations and enlargements (including negative and fractional scale factors)",
        "Use column vectors \(\dbinom{x}{y}\): add, subtract, multiply by a scalar, and find magnitude \(\sqrt{x^2+y^2}\)",
        "Use position vectors and \(\vec{AB}=\mathbf b-\mathbf a\); express routes in terms of given vectors",
        "Use vectors to show parallel lines, collinear points, midpoints and ratios",
      ],
      blocks: [
        {
          heading: "Teacher method",
          body: html`<p>For transformations, pick <strong>two or three key vertices</strong> and track them. For vectors, define a route: any route from \(A\) to \(B\) gives \(\vec{AB}\) (add vectors along the route, reverse arrows with a minus sign). Always simplify your final vector in terms of the given letters.</p>
          <ol>
            <li>Describe a transformation by name <em>and</em> its detail (see below) — a single word earns few marks.</li>
            <li>Check the shape: reflection/rotation/translation give congruent shapes; enlargement gives similar shapes.</li>
            <li>For vector routes, write \(\vec{OP}=\vec{OA}+\vec{AP}\) and substitute ratios.</li>
          </ol>`,
        },
        {
          heading: "Describing transformations",
          body: html`<ul>
            <li><strong>Reflection:</strong> mirror line (e.g. \(x=2\), \(y=-x\)). Each point is the same perpendicular distance from the mirror, opposite side.</li>
            <li><strong>Rotation:</strong> angle, direction (clockwise/anticlockwise) and <em>centre</em>. Use tracing paper; find the centre where perpendicular bisectors of corresponding points meet.</li>
            <li><strong>Translation:</strong> column vector \(\dbinom{a}{b}\) (right/up positive). Shape does not turn.</li>
            <li><strong>Enlargement:</strong> scale factor \(k\) and centre. Image point \(=\) centre \(+k\times\)(object \(-\) centre). Negative \(k\) puts the image on the opposite side of the centre and inverted; \(|k|&lt;1\) is a reduction. Area scale factor is \(k^2\).</li>
          </ul>`,
        },
        {
          heading: "Column vectors",
          body: html`<p>\(\dbinom{x_1}{y_1}+\dbinom{x_2}{y_2}=\dbinom{x_1+x_2}{y_1+y_2}\); \(k\dbinom xy=\dbinom{kx}{ky}\). Magnitude \(|\mathbf v|=\sqrt{x^2+y^2}\) (a scalar). Vectors are equal if they have the same magnitude and direction (position doesn’t matter). A translation by \(\mathbf v\) moves every point by \(\mathbf v\).</p>`,
        },
        {
          heading: "Vector geometry",
          body: html`<p>\(\vec{AB}=\vec{OB}-\vec{OA}=\mathbf b-\mathbf a\); \(\vec{BA}=-\vec{AB}\). Midpoint \(M\) of \(AB\): \(\vec{OM}=\dfrac12(\mathbf a+\mathbf b)\). If \(P\) divides \(AB\) with \(AP:PB=m:n\), then \(\vec{AP}=\dfrac{m}{m+n}\vec{AB}\). <strong>Parallel:</strong> one vector is a scalar multiple of the other. <strong>Collinear:</strong> \(\vec{AB}=k\vec{BC}\) with a common point \(B\). Prove by finding two different routes to the same point.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Draw the image of a triangle under a described transformation on a grid.</li>
            <li>“Describe fully the single transformation that maps A to B”.</li>
            <li>Column vector arithmetic and magnitude of a combined vector.</li>
            <li>Vector proof: express \(\vec{OP},\vec{AB}\) in terms of \(\mathbf a,\mathbf b\), then show points are collinear or lines parallel.</li>
          </ol>`,
        },
        {
          heading: "Checklist",
          body: html`<ul>
            <li>Did I give name, centre/line, angle/factor or vector as required?</li>
            <li>Is every vector written “end minus start” (\(B-A\) for \(\vec{AB}\))?</li>
            <li>Did I simplify, and use bold/underline or arrow notation consistently?</li>
            <li>For proofs, did I conclude with a statement (“parallel, because…”)?</li>
          </ul>`,
        },
      ],
      example: {
        prompt: html`\(\vec{OA}=\mathbf a\) and \(\vec{OB}=\mathbf b\). \(P\) lies on \(AB\) such that \(AP:PB=2:1\). Express \(\vec{OP}\) in terms of \(\mathbf a\) and \(\mathbf b\).`,
        steps: [
          html`\(\vec{AB}=\vec{OB}-\vec{OA}=\mathbf b-\mathbf a\).`,
          html`\(AP=\dfrac23AB\), so \(\vec{AP}=\dfrac23(\mathbf b-\mathbf a)\).`,
          html`\(\vec{OP}=\vec{OA}+\vec{AP}=\mathbf a+\dfrac23(\mathbf b-\mathbf a)=\dfrac13\mathbf a+\dfrac23\mathbf b\).`,
        ],
        answer: html`\(\vec{OP}=\dfrac13\mathbf a+\dfrac23\mathbf b=\dfrac13(\mathbf a+2\mathbf b)\).`,
      },
      mistakes: [
        html`Incomplete description: giving only “rotation” without centre, angle and direction, or “enlargement” without a centre.`,
        html`Writing \(\vec{AB}=\mathbf a-\mathbf b\) instead of \(\mathbf b-\mathbf a\), and sign errors on reversed routes.`,
        html`Adding magnitudes: \(|\mathbf a+\mathbf b|\neq|\mathbf a|+|\mathbf b|\) in general.`,
      ],
      practice: [
        html`The point \(A(2,3)\) is enlarged with centre \((1,1)\) and scale factor \(3\). Find the image of \(A\).`,
        html`\(\mathbf p=\dbinom{2}{-3}\) and \(\mathbf q=\dbinom{-1}{4}\). Find \(|\mathbf p+2\mathbf q|\).`,
        html`Describe fully the single transformation mapping \(A(1,1),B(3,1),C(3,2)\) onto \(A'(-1,-1),B'(-3,-1),C'(-3,-2)\).`,
      ],
    },
    {
      slug: "probability",
      code: "O8",
      title: "Probability",
      summary: html`Probability measures chance on a scale from 0 to 1. You work with single and combined events using lists, tables, Venn diagrams and tree diagrams, with and without replacement, and use relative frequency to estimate probabilities from experiments.`,
      points: [
        "Calculate \(P(A)=\dfrac{\text{favourable outcomes}}{\text{total outcomes}}\); use \(P(A')=1-P(A)\)",
        "Use sample-space tables, Venn diagrams and tree diagrams for combined events",
        "Apply AND (multiply) and OR (add, for mutually exclusive) rules; handle conditional probability and no replacement",
        "Use relative frequency to estimate probabilities and expected frequency \(=n\times P\)",
      ],
      blocks: [
        {
          heading: "Teacher method",
          body: html`<p>First decide: <em>are the events independent, mutually exclusive, or does the first outcome change the second?</em> Draw a diagram — table, Venn or tree — and label probabilities as fractions. Keep fractions unsimplified until the end.</p>
          <ol>
            <li>List the outcomes or branches; check each set of branches adds to 1.</li>
            <li>Along a path <strong>multiply</strong> (AND); across paths <strong>add</strong> (OR).</li>
            <li>For “at least one”, use \(1-P(\text{none})\).</li>
            <li>Give answers as a fraction, decimal or percentage as the question asks.</li>
          </ol>`,
        },
        {
          heading: "Basic ideas and relative frequency",
          body: html`<p>\(0\le P(A)\le1\): \(0\) impossible, \(1\) certain. Relative frequency \(=\dfrac{\text{number of times event occurs}}{\text{total trials}}\); more trials give a better estimate. Expected number of successes \(=n\times P(A)\). Equally likely outcomes (fair die, coin) allow theoretical probability.</p>`,
        },
        {
          heading: "Combined events and Venn diagrams",
          body: html`<p>Sample-space tables list all pairs for two dice or spinners. Venn diagrams: \(P(A\cup B)=P(A)+P(B)-P(A\cap B)\). Mutually exclusive events cannot happen together (\(P(A\cap B)=0\)). Independent events: \(P(A\cap B)=P(A)\times P(B)\).</p>
          <p>Conditional probability: \(P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}\) — shrink the sample space to \(B\) and count within it.</p>`,
        },
        {
          heading: "Tree diagrams and replacement",
          body: html`<p>First-stage branches use the original probabilities. <strong>With replacement:</strong> second branches are identical. <strong>Without replacement:</strong> the denominator drops by 1 and the numerator changes for the item taken. Label each branch, and multiply along branches. Example: bag of 5 red and 3 blue, two taken without replacement: first-stage \(\dfrac58,\dfrac38\); after a red, \(\dfrac47,\dfrac37\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Complete a two-stage tree and find the probability of “different colours” or “at least one”.</li>
            <li>Two-way table or Venn diagram: find \(P(A\cap B)\), \(P(A\mid B)\).</li>
            <li>Relative-frequency question: estimate probability from a table, then expected number.</li>
            <li>Without replacement: spell out the changed denominator in the second stage.</li>
          </ol>`,
        },
        {
          heading: "Checklist",
          body: html`<ul>
            <li>Do all branches at each stage sum to 1?</li>
            <li>Did the denominator change for events without replacement?</li>
            <li>Multiply along, add between — have I used both correctly?</li>
            <li>Is my probability between 0 and 1?</li>
          </ul>`,
        },
      ],
      example: {
        prompt: html`A bag has 5 red and 3 blue counters. Two are taken at random, without replacement. Find the probability that they are different colours.`,
        steps: [
          html`Red then blue: \(\dfrac58\times\dfrac37=\dfrac{15}{56}\).`,
          html`Blue then red: \(\dfrac38\times\dfrac57=\dfrac{15}{56}\).`,
          html`Add the two routes: \(\dfrac{15}{56}+\dfrac{15}{56}=\dfrac{30}{56}=\dfrac{15}{28}\).`,
        ],
        answer: html`\(\dfrac{15}{28}\).`,
      },
      mistakes: [
        html`Keeping the denominator at 8 for the second pick when there is no replacement.`,
        html`Adding probabilities along a branch instead of multiplying (or multiplying across branches instead of adding).`,
        html`Forgetting one of the routes (e.g. only RB, not BR) for “different colours”.`,
      ],
      practice: [
        html`A component fails with probability \(0.04\). In a batch of \(500\), how many are expected to fail?`,
        html`Two fair dice are rolled. Find the probability that the sum is \(7\), and the probability that the sum is greater than \(9\).`,
        html`\(40\) students: \(24\) study French, \(15\) study Spanish, \(7\) study both. Find \(P(\text{Spanish}\mid\text{French})\) using a Venn diagram.`,
      ],
    },
    {
      slug: "statistics",
      code: "O9",
      title: "Statistics",
      summary: html`Statistics covers collecting and displaying data, measures of average and spread, cumulative frequency, histograms (with unequal widths) and scatter diagrams with correlation. Many marks are for interpretation in context, not only calculation.`,
      points: [
        "Draw and interpret bar charts, pictograms, pie charts, stem-and-leaf diagrams and frequency tables",
        "Calculate mean, median, mode and range from lists, tables and grouped data (using midpoints)",
        "Use cumulative frequency curves to find median, quartiles, IQR and percentiles",
        "Draw and read histograms with frequency density; use scatter diagrams, correlation and lines of best fit",
      ],
      blocks: [
        {
          heading: "Teacher method",
          body: html`<p>Identify the data type (discrete, continuous, categorical) and choose the right display. For calculations, build a table with extra columns (midpoint, \(f\times x\), cumulative frequency). Always <strong>comment in context</strong> when asked to compare (“On average the girls scored higher, but their scores were more spread out”).</p>
          <ol>
            <li>Write the formula first, then fill in the totals.</li>
            <li>For grouped data use <em>class midpoints</em> and state that the answer is an estimate.</li>
            <li>Plot cumulative frequency at the <strong>upper class boundary</strong>.</li>
            <li>For histograms, calculate frequency density first.</li>
          </ol>`,
        },
        {
          heading: "Averages and spread",
          body: html`<p>Mean \(=\dfrac{\sum fx}{\sum f}\); median = middle value (position \(\dfrac{n+1}{2}\) for a list); mode = most frequent; range = highest \(-\) lowest. The mean uses every value but is affected by outliers; the median is resistant to outliers; the mode suits categorical data. Pie chart: angle \(=\dfrac{\text{frequency}}{\text{total}}\times360^\circ\).</p>`,
        },
        {
          heading: "Cumulative frequency",
          body: html`<p>Running totals plotted at upper boundaries and joined with a smooth S-shaped curve. Read the median at \(\dfrac n2\), lower quartile \(Q_1\) at \(\dfrac n4\), upper quartile \(Q_3\) at \(\dfrac{3n}{4}\). Interquartile range \(=Q_3-Q_1\) (spread of the middle 50%). A percentile is read at the matching fraction of \(n\). “How many more than \(x\)?” = \(n-\)(cf at \(x\)).</p>`,
        },
        {
          heading: "Histograms",
          body: html`<p>For unequal class widths the vertical axis is <strong>frequency density</strong> \(=\dfrac{\text{frequency}}{\text{class width}}\). The <em>area</em> of a bar equals the frequency. No gaps between bars for continuous data. To find a frequency from a bar, multiply height by width. Estimate the median by finding the position \(\dfrac n2\) and using cumulative areas.</p>`,
        },
        {
          heading: "Scatter diagrams and correlation",
          body: html`<p>Positive correlation (both rise), negative (one rises, the other falls), or none. The line of best fit passes through the mean point \((\bar x,\bar y)\) and has roughly equal points on each side. Use it to estimate within the data range (interpolation); be cautious extrapolating. Correlation shows association, not necessarily cause.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Mean of grouped data using midpoints, then a comment on reliability (an estimate).</li>
            <li>Cumulative frequency table, curve, then median/IQR and “number of students above…”.</li>
            <li>Complete a histogram with unequal widths or find a frequency from the area.</li>
            <li>Describe correlation from a scatter graph and draw/use a line of best fit.</li>
            <li>Compare two distributions using a measure of average and spread.</li>
          </ol>`,
        },
        {
          heading: "Checklist",
          body: html`<ul>
            <li>Did I use midpoints for grouped data and class boundaries for cumulative frequency?</li>
            <li>For histograms, did I plot frequency density, not frequency?</li>
            <li>Did I compare both an average <em>and</em> a spread in context?</li>
            <li>Are quartile positions read at \(\dfrac n4\) and \(\dfrac{3n}{4}\) on the vertical axis?</li>
          </ul>`,
        },
      ],
      example: {
        prompt: html`The table shows the times (minutes) taken by 30 students to complete a task. Estimate the mean.<br/>\(10&lt;x\le20\): 4 students; \(20&lt;x\le30\): 9; \(30&lt;x\le40\): 12; \(40&lt;x\le50\): 5.`,
        steps: [
          html`Midpoints: \(15,\ 25,\ 35,\ 45\).`,
          html`\(\sum fx=4(15)+9(25)+12(35)+5(45)=60+225+420+225=930\).`,
          html`\(\sum f=30\), so mean \(\approx\dfrac{930}{30}=31\).`,
        ],
        answer: html`Estimated mean \(=31\) minutes (an estimate because midpoints were used).`,
      },
      mistakes: [
        html`Using class boundaries instead of midpoints for the mean, or plotting cumulative frequency at the midpoint or lower boundary.`,
        html`Plotting frequency (not frequency density) on a histogram with unequal class widths.`,
        html`Reading quartiles from the horizontal axis position, or comparing two data sets with only the mean and no mention of spread.`,
      ],
      practice: [
        html`A histogram bar for \(5\le x&lt;10\) has frequency density \(2.4\). Find the frequency.`,
        html`For \(n=60\) values, state the cumulative frequency values at which you read \(Q_1\), the median and \(Q_3\), and say what the IQR measures.`,
        html`A scatter graph shows strong negative correlation between hours of TV watched and test score. Describe the relationship and explain one limitation of using the line of best fit to predict the score for \(12\) hours when the data goes up to \(8\).`,
      ],
    },
  ],
};
