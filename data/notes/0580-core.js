const html = String.raw;

module.exports = {
  slug: "core",
  number: "01",
  code: "Core",
  title: "Core Mathematics",
  tone: "moss",
  status: "ready",
  summary:
    "Core topic notes (Number through Statistics) — the same topics appear on Papers 1 and 3.",
  topics: [
    {
      slug: "number",
      code: "C1",
      title: "Number",
      summary: html`Core number work is about correct type, clean conversion between fractions/decimals/percentages, and confident use of indices and standard form without calculator overload.`,
      points: [
        "Classify numbers (natural, integer, rational, irrational) and use sets at a basic level",
        "Apply powers, roots, and index laws including negative and zero indices",
        "Convert and compare using F/D/%, ordering on a number line",
        "Use four operations, standard form, and sensible estimation",
      ],
      blocks: [
        {
          heading: "Teacher method: type and conversion first",
          body: html`<p>Before calculating, name the number type and the form you need. For ordering, convert everything to one form (usually decimal or common denominator). For percentages of amounts: find 1% then scale, or use multiplier \(\dfrac{p}{100}\).</p>
          <p>Index laws (same base): \(a^m\times a^n=a^{m+n}\), \(\dfrac{a^m}{a^n}=a^{m-n}\), \((a^m)^n=a^{mn}\), \(a^0=1\), \(a^{-n}=\dfrac{1}{a^n}\).</p>`,
        },
        {
          heading: "Standard form and estimation",
          body: html`<p>Standard form: \(a\times 10^n\) with \(1\le a&lt;10\). Multiply/divide by combining powers of 10; add/subtract only when powers match (adjust \(a\) first).</p>
          <p>Estimate by rounding to 1 significant figure, do the operation, then check magnitude is reasonable.</p>`,
        },
        {
          heading: "Exam pattern (Papers 1 &amp; 3)",
          body: html`<ol>
            <li>Order a mixed list of fractions, decimals, and surd-like values.</li>
            <li>Simplify expressions with indices (numeric or simple algebraic).</li>
            <li>Calculate in standard form or estimate a product/quotient.</li>
          </ol>`,
        },
        {
          heading: "Core checklist",
          body: html`<ul>
            <li>BODMAS respected; brackets before powers.</li>
            <li>Negative indices flipped to denominator.</li>
            <li>Final standard form has \(a\) not \(\ge 10\) or \(&lt;1\).</li>
          </ul>`,
        },
      ],
      example: {
        prompt: html`Write \(\dfrac{(2\times 10^3)^2\times 4\times 10^{-5}}{8\times 10^{-2}}\) in standard form.`,
        steps: [
          html`\((2\times 10^3)^2=4\times 10^6\).`,
          html`Numerator: \(4\times 10^6\times 4\times 10^{-5}=16\times 10^{1}=1.6\times 10^2\).`,
          html`Divide: \(\dfrac{1.6\times 10^2}{8\times 10^{-2}}=0.2\times 10^{4}=2\times 10^3\).`,
        ],
        answer: html`\(2\times 10^3\).`,
      },
      mistakes: [
        html`Treating \(a^{-n}\) as \(-a^n\) instead of \(\dfrac{1}{a^n}\).`,
        html`Leaving standard form as \(16\times 10^2\) instead of adjusting \(a\).`,
        html`Adding numbers in standard form without matching powers of 10.`,
      ],
      practice: [
        html`Order: \(\dfrac{3}{7}\), \(0.42\), \(42\%\), \(\dfrac{5}{12}\).`,
        html`Simplify \(\dfrac{3^4\times 3^{-2}}{3^3}\).`,
        html`Estimate \(\dfrac{4.8\times 10^5}{6.1\times 10^{-3}}\) to 1 s.f.`,
      ],
    },
    {
      slug: "algebra-and-graphs",
      code: "C2",
      title: "Algebra and graphs",
      summary: html`Core algebra is manipulation, linear equations and simple pairs, inequalities on a line, sequences by rule, and reading practical graphs—stay linear unless the syllabus explicitly extends.`,
      points: [
        "Substitute, expand brackets, and collect like terms",
        "Solve linear equations and simple simultaneous pairs",
        "Solve and represent linear inequalities; use nth-term rules for sequences",
        "Sketch and interpret travel, conversion, and other practical graphs",
      ],
      blocks: [
        {
          heading: "Teacher method: isolate the unknown",
          body: html`<p>Equations: one operation per line; keep balance. Simultaneous (Core): substitution or elimination for two linear equations. Always check a solution in both originals.</p>
          <p>Index laws in algebra: \(x^a\times x^b=x^{a+b}\), \(\dfrac{x^a}{x^b}=x^{a-b}\), \((x^a)^b=x^{ab}\) when bases match.</p>`,
        },
        {
          heading: "Inequalities and sequences",
          body: html`<p>Inequalities: treat like equations but reverse the sign when multiplying/dividing by a negative. Show solution on a number line (open circle for \(&lt;\), closed for \(\le\)).</p>
          <p>Linear sequence: if second difference is zero, \(n\)th term is \(dn+c\) where \(d\) is common difference; use two terms to find \(c\).</p>`,
        },
        {
          heading: "Practical graphs",
          body: html`<p>Read gradient as rate of change (speed from distance–time). Stationary sections mean zero gradient. Conversion graphs: read scales and units carefully.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Expand/simplify and solve linear or simple simultaneous equations.</li>
            <li>Find nth term or a specific term of a linear sequence.</li>
            <li>Interpret a real-life graph (distance–time, etc.).</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Solve \(3x-2y=7\) and \(x+4y=1\) simultaneously.`,
        steps: [
          html`From second: \(x=1-4y\).`,
          html`Substitute: \(3(1-4y)-2y=7\Rightarrow 3-14y=7\Rightarrow y=-\dfrac{2}{7}\).`,
          html`Then \(x=1-4\left(-\dfrac{2}{7}\right)=\dfrac{15}{7}\).`,
        ],
        answer: html`\(x=\dfrac{15}{7},\ y=-\dfrac{2}{7}\).`,
      },
      mistakes: [
        html`Forgetting to reverse the inequality sign when dividing by \(-1\).`,
        html`Using \(+\,c\) in nth term when the sequence decreases (negative \(d\)).`,
        html`Reading distance–time gradient as distance instead of speed.`,
      ],
      practice: [
        html`Expand and simplify \(4(2x-3)-2(x+5)\).`,
        html`Solve \(5-3(x+2)&gt;2x+1\).`,
        html`Nth term of \(7,4,1,-2,\ldots\) and find which term is \(-20\).`,
      ],
    },
    {
      slug: "coordinate-geometry",
      code: "C3",
      title: "Coordinate geometry",
      summary: html`Core coordinate geometry links tables, plotting, gradient, and \(y=mx+c\)—including parallel lines through shared gradient, not Extended perpendicular length work.`,
      points: [
        "Plot and read coordinates in all four quadrants",
        "Find gradient from two points or from a graph",
        "Form and use equations of straight lines",
        "Recognise parallel lines from equal gradients",
      ],
      blocks: [
        {
          heading: "Gradient and line equation",
          body: html`<p>Gradient \(m=\dfrac{y_2-y_1}{x_2-x_1}\). Line through \((x_1,y_1)\) with gradient \(m\): \(y-y_1=m(x-x_1)\), or rearrange to \(y=mx+c\).</p>
          <p>From \(ax+by+c=0\): \(m=-\dfrac{a}{b}\) when \(b\ne 0\).</p>`,
        },
        {
          heading: "Drawing and tables",
          body: html`<p>Build a table of \(x\)–\(y\) values, plot points, join for a straight graph. Intercepts: set \(x=0\) for \(y\)-intercept (\(c\) in \(y=mx+c\)); set \(y=0\) for \(x\)-intercept.</p>`,
        },
        {
          heading: "Parallel lines",
          body: html`<p>Parallel lines have the same \(m\). If line \(L\) is \(y=2x+1\), any parallel line is \(y=2x+k\). Use a given point to find \(k\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Find gradient and equation through two points.</li>
            <li>Write equation of a line parallel to a given line through a point.</li>
            <li>Read gradient/intercept from a sketched graph.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Find the equation of the line through \((2,5)\) parallel to \(3x-y=4\).`,
        steps: [
          html`Rewrite: \(y=3x-4\), so \(m=3\).`,
          html`Parallel line: \(y=3x+c\) through \((2,5)\): \(5=6+c\Rightarrow c=-1\).`,
        ],
        answer: html`\(y=3x-1\) or \(3x-y=1\).`,
      },
      mistakes: [
        html`Gradient as \(\dfrac{x_2-x_1}{y_2-y_1}\) (inverted).`,
        html`Assuming parallel lines must have the same \(c\) (only same \(m\)).`,
        html`Sign error when rearranging \(ax+by+c=0\) to \(y=mx+c\).`,
      ],
      practice: [
        html`Gradient of line through \((-1,4)\) and \((5,-2)\).`,
        html`Equation of line with gradient \(-\dfrac12\) through \((6,1)\).`,
        html`Line \(L\): \(2y=8x-3\). Equation through \((0,-2)\) parallel to \(L\).`,
      ],
    },
    {
      slug: "geometry",
      code: "C4",
      title: "Geometry",
      summary: html`Core geometry combines vocabulary, constructions, scale drawings, similarity, symmetry, angle rules, and entry-level circle theorems—always state reasons on Paper 3 when asked.`,
      points: [
        "Use correct geometric terms and angle facts (parallel lines, polygons)",
        "Construct triangles and bisectors with ruler and compasses",
        "Apply similarity scale factor to lengths and areas",
        "Use simple circle theorems (angle in semicircle, tangent-radius)",
      ],
      blocks: [
        {
          heading: "Angles and symmetry",
          body: html`<p>Angles on a line sum to \(180^\circ\); at a point \(360^\circ\). Corresponding/alternate angles with parallel lines. Polygon sum: \((n-2)\times 180^\circ\).</p>
          <p>Recognise line and rotational symmetry from diagrams.</p>`,
        },
        {
          heading: "Similarity and scale",
          body: html`<p>Similar shapes: equal angles, sides in proportion. Length scale factor \(k\Rightarrow\) area factor \(k^2\). In scale drawings, write the scale and convert measurements consistently.</p>`,
        },
        {
          heading: "Circle theorems I (Core)",
          body: html`<ul>
            <li>Angle in a semicircle is \(90^\circ\).</li>
            <li>Tangent perpendicular to radius at point of contact.</li>
            <li>Angles at centre twice angle at circumference (same arc).</li>
          </ul>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Find missing angles giving reasons.</li>
            <li>Use similarity to find a missing length.</li>
            <li>Explain a construction step or read a scale drawing.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Triangles \(ABC\) and \(DEF\) are similar. \(AB=6\) cm, \(BC=9\) cm, \(DE=4\) cm. Find \(EF\).`,
        steps: [
          html`\(\dfrac{DE}{AB}=\dfrac{4}{6}=\dfrac{2}{3}\) is the length scale factor \(DE\to AB\).`,
          html`So \(\dfrac{EF}{BC}=\dfrac{2}{3}\Rightarrow EF=\dfrac{2}{3}\times 9=6\) cm.`,
        ],
        answer: html`\(EF=6\) cm.`,
      },
      mistakes: [
        html`Using area scale factor \(k\) instead of \(k^2\) for similar areas.`,
        html`Assuming any two triangles with equal angles are congruent (they are similar only).`,
        html`Missing the right angle from a diameter subtended at the circumference.`,
      ],
      practice: [
        html`Exterior angle of regular pentagon; each interior angle.`,
        html`Scale \(1:200\): drawing length 3.5 cm represents what real length?`,
        html`\(PA\) tangent at \(A\), \(O\) centre. \(\angle OAB=35^\circ\). Find \(\angle BPA\) if \(B\) on circle.`,
      ],
    },
    {
      slug: "mensuration",
      code: "C5",
      title: "Mensuration",
      summary: html`Mensuration at Core is unit discipline plus standard area, arc/sector, volume, and surface area formulas applied to compound 2D and straightforward 3D shapes.`,
      points: [
        "Convert metric units and use consistent units in formulas",
        "Perimeter, area, circumference, arc length, sector area",
        "Volume and surface area of prisms, cylinders, pyramids, cones, spheres",
        "Split compound shapes into known pieces",
      ],
      blocks: [
        {
          heading: "2D formulas",
          body: html`<p>Circle: \(C=2\pi r=\pi d\), \(A=\pi r^2\). Arc length \(\dfrac{\theta}{360}\times 2\pi r\); sector area \(\dfrac{\theta}{360}\times \pi r^2\) for \(\theta\) in degrees at Core.</p>
          <p>Trapezium area \(\dfrac12(a+b)h\); triangle \(\dfrac12 bh\).</p>`,
        },
        {
          heading: "3D formulas",
          body: html`<p>Prism/cylinder volume \(V=Ah\). Pyramid/cone \(V=\dfrac13 Ah\). Sphere \(V=\dfrac43\pi r^3\), \(SA=4\pi r^2\).</p>
          <p>Curved surface of cylinder: \(2\pi rh\); cone: \(\pi rl\) (slant \(l\)).</p>`,
        },
        {
          heading: "Compound shapes method",
          body: html`<p>Draw auxiliaries; label radii/heights; add/subtract areas or volumes. Show each part’s formula before substituting.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Shaded area with semicircles or sectors on a rectangle.</li>
            <li>Volume of a compound solid (e.g. cylinder + hemisphere).</li>
            <li>Convert units (cm\(^3\) to litres via \(1000\) cm\(^3\)=1 L).</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`A door is a rectangle 2 m by 0.8 m with a semicircle on top (diameter 0.8 m). Find total area.`,
        steps: [
          html`Rectangle: \(2\times 0.8=1.6\) m\(^2\).`,
          html`Semicircle radius \(0.4\) m: area \(\dfrac12\pi(0.4)^2=0.08\pi\) m\(^2\).`,
          html`Total \(=1.6+0.08\pi\approx 1.85\) m\(^2\).`,
        ],
        answer: html`\(1.6+0.08\pi\) m\(^2\) (≈ \(1.85\) m\(^2\)).`,
      },
      mistakes: [
        html`Using diameter instead of radius in \(\pi r^2\).`,
        html`Forgetting factor \(\dfrac13\) on pyramid/cone volume.`,
        html`Mixing cm and m in one calculation without converting.`,
      ],
      practice: [
        html`Arc length for \(r=5\) cm, \(\theta=72^\circ\).`,
        html`Volume of cylinder \(r=3\) cm, \(h=10\) cm.`,
        html`L-shaped area: rectangle 8×5 with 3×3 corner removed.`,
      ],
    },
    {
      slug: "trigonometry",
      code: "C6",
      title: "Trigonometry",
      summary: html`Core trigonometry is Pythagoras on right triangles and SOHCAHTOA for finding sides and angles—always label opposite, adjacent, and hypotenuse relative to the chosen angle.`,
      points: [
        "Use \(a^2+b^2=c^2\) for right-angled triangles",
        "Apply \(\sin\theta=\dfrac{O}{H}\), \(\cos\theta=\dfrac{A}{H}\), \(\tan\theta=\dfrac{O}{A}\)",
        "Find an angle with inverse trig on calculator",
        "Solve multi-step problems with one right triangle",
      ],
      blocks: [
        {
          heading: "Teacher routine",
          body: html`<p>Step 1: mark the right angle. Step 2: label \(O,A,H\) from \(\theta\). Step 3: pick the ratio with the two known sides. Step 4: solve and check triangle inequality.</p>`,
        },
        {
          heading: "Finding sides and angles",
          body: html`<p>Unknown side: multiply hypotenuse by \(\sin/\cos\) or use \(\tan\) with opposite/adjacent. Unknown angle: \(\theta=\tan^{-1}\left(\dfrac{O}{A}\right)\) etc., with calculator in degree mode unless told otherwise.</p>`,
        },
        {
          heading: "Pythagoras first?",
          body: html`<p>If you have two sides of a right triangle and need the third, Pythagoras may be faster than trig. Use trig when an acute angle is involved.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Ladder/wall or height problems with one right triangle.</li>
            <li>Find \(\theta\) after drawing a diagram from worded data.</li>
            <li>Combined with area (find height then area).</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`A 5 m ladder leans on a wall with foot 2 m from the wall. Find the angle between ladder and ground.`,
        steps: [
          html`Hypotenuse \(=5\), adjacent to angle at ground \(=2\).`,
          html`\(\cos\theta=\dfrac{2}{5}\Rightarrow \theta=\cos^{-1}(0.4)\).`,
        ],
        answer: html`\(\theta\approx 66.4^\circ\).`,
      },
      mistakes: [
        html`Using \(\sin\) when \(\cos\) is needed (wrong side labels).`,
        html`Using Pythagoras on a non-right triangle.`,
        html`Rounding too early before the final answer.`,
      ],
      practice: [
        html`Right triangle: legs 7 cm and 24 cm. Hypotenuse?`,
        html`\(\theta=38^\circ\), hypotenuse 12 cm. Find opposite.`,
        html`From a point 40 m from the base of a tower, angle of elevation is \(55^\circ\). Height?`,
      ],
    },
    {
      slug: "transformations",
      code: "C7",
      title: "Transformations and vectors",
      summary: html`At Core this strand is transformations only: accurate reflection, rotation, translation, and enlargement on a grid, with matrix notation not required.`,
      points: [
        "Reflect in horizontal, vertical, or diagonal mirror lines",
        "Rotate about a centre through a given angle and direction",
        "Translate by a column vector \((a,b)^T\)",
        "Enlarge from a centre with positive scale factor",
      ],
      blocks: [
        {
          heading: "Reflection and rotation",
          body: html`<p>Reflection: perpendicular distance to mirror line is preserved. Common lines \(x=0\), \(y=0\), \(y=x\), \(y=-x\).</p>
          <p>Rotation: measure angle from centre through object to image; state centre, angle, and clockwise/anticlockwise clearly.</p>`,
        },
        {
          heading: "Translation and enlargement",
          body: html`<p>Translation: every point moves by the same vector \(\binom{a}{b}\): \((x,y)\mapsto(x+a,y+b)\).</p>
          <p>Enlargement scale factor \(k\): distances from centre multiply by \(|k|\); area multiplies by \(k^2\). Negative \(k\) (if seen) includes flip through centre.</p>`,
        },
        {
          heading: "Describing fully",
          body: html`<p>Cambridge expects full description: type + detail (mirror line / centre and angle / vector / centre and scale factor). Partial descriptions lose marks.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Draw image of a shape under a stated transformation.</li>
            <li>Describe the single transformation mapping \(A\) to \(A'\).</li>
            <li>Combined problems still ask for one transformation at a time.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Point \(P(2,1)\) is translated by \(\binom{-3}{4}\), then reflected in the line \(x=0\). Find final coordinates.`,
        steps: [
          html`After translation: \((2-3,1+4)=(-1,5)\).`,
          html`Reflect in \(x=0\) (\(y\)-axis): \(x\mapsto -x\), so \((1,5)\).`,
        ],
        answer: html`\((1,5)\).`,
      },
      mistakes: [
        html`Describing rotation without stating the centre.`,
        html`Confusing translation vector with coordinate of image.`,
        html`Using \(k\) instead of \(k^2\) for area under enlargement.`,
      ],
      practice: [
        html`Reflect \((3,-2)\) in \(y=x\).`,
        html`Rotate \((4,1)\) \(90^\circ\) anticlockwise about origin.`,
        html`Enlarge \((2,4)\) from \((0,0)\) scale factor \(\dfrac12\).`,
      ],
    },
    {
      slug: "probability",
      code: "C8",
      title: "Probability",
      summary: html`Core probability uses the scale 0–1, relative frequency as experimental estimate, and tree diagrams for two-stage experiments with independent or simple combined events.`,
      points: [
        "Write probability as fraction, decimal, or percent consistently",
        "Use relative frequency and expected number \(np\)",
        "List sample spaces or use tree diagrams",
        "Multiply along branches; add mutually exclusive outcomes",
      ],
      blocks: [
        {
          heading: "Basic rules",
          body: html`<p>\(P(\text{not }A)=1-P(A)\). For mutually exclusive events: \(P(A\text{ or }B)=P(A)+P(B)\). Probabilities sum to 1 over a complete sample space.</p>`,
        },
        {
          heading: "Relative and expected frequency",
          body: html`<p>Relative frequency \(\dfrac{\text{successes}}{\text{trials}}\) estimates probability. Expected count in \(n\) trials: \(E=n\times P\).</p>`,
        },
        {
          heading: "Tree diagrams",
          body: html`<p>Draw branches with probabilities; second stage branches from each first outcome. Combined event = multiply along path; “either/or” disjoint paths = add.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Expected number from a given probability.</li>
            <li>Two picks with/without replacement (fractions update on second branch if without replacement).</li>
            <li>Interpret relative frequency table.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Bag: 3 red, 2 blue. Two balls drawn without replacement. Find P(one red, one blue) in any order.`,
        steps: [
          html`Path RB: \(\dfrac35\times\dfrac24=\dfrac{6}{20}\).`,
          html`Path BR: \(\dfrac25\times\dfrac34=\dfrac{6}{20}\).`,
          html`Add: \(\dfrac{6}{20}+\dfrac{6}{20}=\dfrac{12}{20}=\dfrac35\).`,
        ],
        answer: html`\(\dfrac35\).`,
      },
      mistakes: [
        html`Probabilities on second branches not conditional when drawing without replacement.`,
        html`Adding probabilities on a tree when events are combined with AND (should multiply).`,
        html`Expected value as a probability instead of a count.`,
      ],
      practice: [
        html`Fair die rolled 120 times. Expected sixes?`,
        html`Two coins: P(at least one head).`,
        html`Card from 52: P(king or heart) — are events exclusive?`,
      ],
    },
    {
      slug: "statistics",
      code: "C9",
      title: "Statistics",
      summary: html`Core statistics covers organising data, mean/median/mode and range, standard charts, and scatter diagrams with correlation language—not cumulative frequency or histograms (Extended).`,
      points: [
        "Classify and interpret discrete and continuous data",
        "Calculate mean, median, mode, and range",
        "Draw and read bar charts, pie charts, and line graphs",
        "Plot scatter diagrams and describe correlation",
      ],
      blocks: [
        {
          heading: "Averages and range",
          body: html`<p>Mean \(\bar x=\dfrac{\sum x}{n}\). Median: middle value (average of two middles if even \(n\)). Mode: most frequent. Range = max \(-\) min.</p>
          <p>Grouped data (Core): use midpoints for estimated mean \(\dfrac{\sum fx}{\sum f}\).</p>`,
        },
        {
          heading: "Charts",
          body: html`<p>Pie chart: sector angle \(=\dfrac{f}{\sum f}\times 360^\circ\). Bar chart for discrete categories; line graph for time series. Choose axis scales to show variation clearly.</p>`,
        },
        {
          heading: "Scatter diagrams",
          body: html`<p>Plot pairs \((x,y)\); draw line of best fit by eye. Positive/negative/zero correlation; use line for interpolation, cautious extrapolation.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Mean/median/mode from a small list or frequency table.</li>
            <li>Construct or read pie chart angles/frequencies.</li>
            <li>Describe correlation and predict \(y\) for given \(x\).</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Test scores: 4, 7, 7, 9, 11. Find mean, median, mode, range.`,
        steps: [
          html`Mean: \(\dfrac{4+7+7+9+11}{5}=\dfrac{38}{5}=7.6\).`,
          html`Ordered list median (3rd value) \(=7\).`,
          html`Mode \(=7\) (twice). Range \(=11-4=7\).`,
        ],
        answer: html`Mean \(7.6\), median \(7\), mode \(7\), range \(7\).`,
      },
      mistakes: [
        html`Mean from grouped data using class widths instead of midpoints.`,
        html`Pie chart angles summing to more than \(360^\circ\) through rounding.`,
        html`Calling correlation “causation” in interpretation.`,
      ],
      practice: [
        html`Frequency 3,5,2 for values 2,3,4. Estimate mean.`,
        html`Pie chart: sport 120°, music 90°. Remaining is art. Find art angle.`,
        html`Scatter: as \(x\) rises, \(y\) falls. Name correlation type.`,
      ],
    },
  ],
};