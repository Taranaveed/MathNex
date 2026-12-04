const html = String.raw;

module.exports = {
  slug: "extended",
  number: "02",
  code: "Extended",
  title: "Extended Mathematics",
  tone: "ember",
  status: "ready",
  summary:
    "Topic notes for Extended (Papers 2 and 4): Core content plus Extended topics for grades A*–E.",
  topics: [
    {
      slug: "number",
      code: "E1",
      title: "Number",
      summary: html`Extended number builds on Core with tighter set language, Venn diagrams for \(\cup,\cap,\)\('\), and fluent manipulation of surds alongside indices and standard form.`,
      points: [
        "Use set notation, Venn diagrams, and complement where needed",
        "Simplify surds and rationalise denominators",
        "Apply index laws including fractional indices on numeric bases",
        "Solve problems in standard form and bounds from rounding (where examined)",
      ],
      blocks: [
        {
          heading: "Sets and Venn diagrams",
          body: html`<p>\(\cup\) = or, \(\cap\) = and, \(A'\) = not in \(A\). Fill regions from inner overlaps outward; total in universal set \(n(\mathcal{E})\) equals sum of disjoint regions.</p>
          <p>Two-set: \(n(A\cup B)=n(A)+n(B)-n(A\cap B)\).</p>`,
        },
        {
          heading: "Surds and indices",
          body: html`<p>\(\sqrt{ab}=\sqrt a\sqrt b\); \(\sqrt{\dfrac{a}{b}}=\dfrac{\sqrt a}{\sqrt b}\). Rationalise: \(\dfrac{1}{\sqrt5}=\dfrac{\sqrt5}{5}\).</p>
          <p>\(a^{m/n}=\sqrt[n]{a^m}=(\sqrt[n]{a})^m\).</p>`,
        },
        {
          heading: "Standard form and bounds",
          body: html`<p>Extended items may link significant figures to bounds: e.g. \(3.4\) cm (2 s.f.) gives \(3.35\le L&lt;3.45\). Use bounds in max/min of derived quantities when asked.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Venn diagram: find missing frequencies or probability from a region.</li>
            <li>Simplify \(\sqrt{50}+\sqrt{18}\) or rationalise a surd denominator.</li>
            <li>Calculate with fractional indices or bounds on a product.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`In a class, 18 study French, 14 study Spanish, 6 study both. 3 study neither. Find total class size.`,
        steps: [
          html`Only French: \(18-6=12\). Only Spanish: \(14-6=8\).`,
          html`Total in languages: \(12+6+8=26\).`,
          html`Class size \(=26+3=29\).`,
        ],
        answer: html`\(29\) students.`,
      },
      mistakes: [
        html`Double-counting \(A\cap B\) when adding \(n(A)+n(B)\).`,
        html`Leaving a surd in the denominator without rationalising when required.`,
        html`Using \(a^{1/2}\) as \(a/2\) instead of \(\sqrt a\).`,
      ],
      practice: [
        html`Simplify \(\sqrt{75}-\sqrt{27}+\sqrt{48}\).`,
        html`Rationalise \(\dfrac{3}{\sqrt7-2}\) (hint: conjugate).`,
        html`Evaluate \(16^{-3/4}\).`,
      ],
    },
    {
      slug: "algebra-and-graphs",
      code: "E2",
      title: "Algebra and graphs",
      summary: html`Extended algebra adds factorisation, quadratics (completing square, formula), algebraic fractions, direct/inverse proportion, and fuller quadratic/graph work beyond the Core linear ceiling.`,
      points: [
        "Factorise including quadratics and common factors",
        "Solve quadratics by factorising, completing square, or formula",
        "Simplify and solve with algebraic fractions",
        "Model direct and inverse proportion; sketch quadratic graphs",
      ],
      blocks: [
        {
          heading: "Quadratic toolkit",
          body: html`<p>\(ax^2+bx+c=0\): factorise if easy; else quadratic formula \(x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}\).</p>
          <p>Completing square on \(x^2+px\): \(\left(x+\dfrac p2\right)^2-\left(\dfrac p2\right)^2\). Vertex form reveals minimum/maximum.</p>`,
        },
        {
          heading: "Algebraic fractions",
          body: html`<p>Factorise numerators/denominators, cancel common factors only when factorised, find LCD for addition. Equations: multiply through by denominator; reject false roots that make denominator zero.</p>`,
        },
        {
          heading: "Proportion and graphs",
          body: html`<p>Direct: \(y=kx\). Inverse: \(y=\dfrac{k}{x}\) or \(xy=k\). Linearise graphs: plot \(y\) against \(x^2\) for \(y=kx^2\), etc.</p>
          <p>Parabola \(y=ax^2+bx+c\): shape from \(a\); \(y\)-intercept \(c\); roots from solving \(=0\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Solve quadratic or form equation from given roots.</li>
            <li>Simplify \(\dfrac{x^2-9}{x^2+x-6}\) and state restrictions.</li>
            <li>Proportion: find \(k\) then unknown.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Solve \(2x^2-5x-3=0\).`,
        steps: [
          html`Factorise: \((2x+1)(x-3)=0\).`,
          html`So \(2x+1=0\Rightarrow x=-\dfrac12\) or \(x-3=0\Rightarrow x=3\).`,
        ],
        answer: html`\(x=-\dfrac12\) or \(x=3\).`,
      },
      mistakes: [
        html`Canceling terms across \(+\) in a fraction (only factors cancel).`,
        html`Sign error in quadratic formula when \(b\) is negative.`,
        html`Inverse proportion as \(y=kx\) instead of \(y=\dfrac{k}{x}\).`,
      ],
      practice: [
        html`Complete square on \(x^2-6x+1\).`,
        html`Solve \(\dfrac{3}{x}+\dfrac{2}{x+1}=1\).`,
        html`\(y\) varies directly as \(x^2\); \(y=12\) when \(x=2\). Find \(y\) when \(x=5\).`,
      ],
    },
    {
      slug: "coordinate-geometry",
      code: "E3",
      title: "Coordinate geometry",
      summary: html`Extended coordinate geometry adds distance, midpoint, and perpendicular gradients to Core line work—often in one multi-part exam question.`,
      points: [
        "Distance \(\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\) and midpoint \(\left(\dfrac{x_1+x_2}{2},\dfrac{y_1+y_2}{2}\right)\)",
        "Perpendicular lines: \(m_1m_2=-1\) for non-horizontal/vertical pairs",
        "Find equations of perpendicular bisectors and shortest paths on grids",
        "Link algebra to geometric constraints on lines",
      ],
      blocks: [
        {
          heading: "Distance and midpoint",
          body: html`<p>Always sketch two points first. Distance is Pythagoras on \(\Delta x,\Delta y\). Midpoint averages coordinates.</p>`,
        },
        {
          heading: "Perpendicular lines",
          body: html`<p>If \(m_1m_2=-1\), lines are perpendicular (when neither is vertical). Perpendicular to \(m\) has gradient \(-\dfrac1m\).</p>
          <p>Horizontal \(\perp\) vertical; handle these separately.</p>`,
        },
        {
          heading: "Extended constructions",
          body: html`<p>Perpendicular bisector of \(AB\): midpoint of \(AB\) plus gradient \(-\dfrac1{m_{AB}}\). Intersection of lines solves simultaneous equations.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Show triangle is right-angled using gradients or distance (Pythagoras).</li>
            <li>Equation of line perpendicular to given line through a point.</li>
            <li>Find length of segment and midpoint in context.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Find equation of line through \((1,4)\) perpendicular to \(2x+3y=6\).`,
        steps: [
          html`Line gradient: \(3y=-2x+6\Rightarrow m=-\dfrac23\).`,
          html`Perpendicular gradient \(m'=\dfrac32\).`,
          html`Through \((1,4)\): \(y-4=\dfrac32(x-1)\Rightarrow 2y-8=3x-3\Rightarrow 3x-2y+5=0\).`,
        ],
        answer: html`\(3x-2y+5=0\) or \(y=\dfrac32 x+\dfrac52\).`,
      },
      mistakes: [
        html`Using \(m_2=m_1\) for perpendicular.`,
        html`Reciprocal without changing sign (\(m\to+1/m\) instead of \(-1/m\)).`,
        html`Distance formula without squaring differences.`,
      ],
      practice: [
        html`Distance between \((-2,3)\) and \((5,-1)\).`,
        html`Midpoint of segment joining \((4,7)\) and \((-2,1)\).`,
        html`Perpendicular bisector of \((0,0)\) and \((4,2)\).`,
      ],
    },
    {
      slug: "geometry",
      code: "E4",
      title: "Geometry",
      summary: html`Extended geometry extends Core with the full circle theorem set: cyclic quadrilaterals, alternate segment, and structured angle chasing with reasons.`,
      points: [
        "Apply circle theorems II in chains of reasoning",
        "Use cyclic quadrilateral opposite angles supplementary",
        "Tangent-chord (alternate segment) theorem",
        "Combine similarity with circle geometry",
      ],
      blocks: [
        {
          heading: "Circle theorems II summary",
          body: html`<ul>
            <li>Angles in same segment are equal.</li>
            <li>Angle at centre = \(2\times\) angle at circumference (same arc).</li>
            <li>Cyclic quadrilateral: opposite angles sum to \(180^\circ\).</li>
            <li>Tangent perpendicular to radius; tangent-chord angle equals angle in alternate segment.</li>
          </ul>`,
        },
        {
          heading: "Angle chase method",
          body: html`<p>Mark equal angles from same arc or isosceles triangle (\(OA=OB\Rightarrow\) base angles equal). State theorem name on Paper 4 when required.</p>`,
        },
        {
          heading: "Similarity link",
          body: html`<p>Overlapping triangles from chords/tangents may be similar (equal angles in same segment). Set up side ratios to find lengths.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Find several angles in a circle diagram giving reasons.</li>
            <li>Prove a quadrilateral is cyclic.</li>
            <li>Tangent + chord configuration for an unknown angle.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`\(AB\) is diameter, \(C\) on circle, \(\angle CAB=35^\circ\). Find \(\angle ACB\) and \(\angle ABC\).`,
        steps: [
          html`Angle in semicircle: \(\angle ACB=90^\circ\).`,
          html`Triangle angles: \(\angle ABC=180^\circ-90^\circ-35^\circ=55^\circ\).`,
        ],
        answer: html`\(\angle ACB=90^\circ\), \(\angle ABC=55^\circ\).`,
      },
      mistakes: [
        html`Using angle at centre theorem with angles at different arcs.`,
        html`Assuming a quadrilateral is cyclic without opposite angles summing to \(180^\circ\).`,
        html`Mixing up alternate segment equal angles with wrong arc.`,
      ],
      practice: [
        html`Tangent at \(T\), chord \(TA\), \(\angle ATP=40^\circ\). Angle in alternate segment?`,
        html`Cyclic quad \(ABCD\), \(\angle A=72^\circ\). Find \(\angle C\).`,
        html`\(\angle AOB=110^\circ\) for centre \(O\). Angle at circumference on major arc?`,
      ],
    },
    {
      slug: "mensuration",
      code: "E5",
      title: "Mensuration",
      summary: html`Extended mensuration stresses compound 3D problems: extract radii and heights from diagrams, add/subtract volumes, and convert units accurately under time pressure on Paper 4.`,
      points: [
        "Compound solids (cylinder + cone, hemisphere cavity, frustum-style splits)",
        "Surface area with missing faces on joined solids",
        "Work in terms of \(\pi\) until final step if instructed",
        "Density and mass = volume \(\times\) density links",
      ],
      blocks: [
        {
          heading: "3D compound strategy",
          body: html`<p>Decompose into standard solids. Label each radius/height on the diagram. Volume add unless one piece is hollow (subtract).</p>`,
        },
        {
          heading: "Surface area care",
          body: html`<p>Joined faces are hidden—do not include them in external surface area. Hemisphere on cylinder: add curved areas plus base if no top.</p>`,
        },
        {
          heading: "Frustum and similar solids",
          body: html`<p>Truncated cone can be \(\dfrac13\pi h(R^2+Rr+r^2)\) when given, or volume difference of two similar cones using scale factor \(k\) and volume \(k^3\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Water level rise when object submerged (displacement volume).</li>
            <li>Mass from volume and density with unit conversion.</li>
            <li>Cost from surface area (paint/tin) with compound shape.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Solid: cylinder \(r=3\) cm, \(h=10\) cm topped by hemisphere same radius. Find volume in terms of \(\pi\).`,
        steps: [
          html`Cylinder: \(\pi r^2 h=9\pi\times 10=90\pi\).`,
          html`Hemisphere: \(\dfrac12\cdot\dfrac43\pi r^3=\dfrac12\cdot\dfrac43\pi\cdot 27=18\pi\).`,
          html`Total \(=90\pi+18\pi=108\pi\) cm\(^3\).`,
        ],
        answer: html`\(108\pi\) cm\(^3\).`,
      },
      mistakes: [
        html`Full sphere volume for a hemisphere top.`,
        html`Including internal hidden face in external surface area.`,
        html`Wrong power on scale factor when reducing similar cone volumes.`,
      ],
      practice: [
        html`Cone hollowed from cylinder: both \(r=2\), cylinder \(h=8\), cone \(h=6\). Remaining volume.`,
        html`Metallic sphere \(r=6\) cm, density 8 g/cm\(^3\). Mass in kg.`,
        html`Open box: outer cuboid minus inner cavity dimensions given.`,
      ],
    },
    {
      slug: "trigonometry",
      code: "E6",
      title: "Trigonometry",
      summary: html`Extended trigonometry covers exact values, trig graphs, sine and cosine rules for any triangle, and 3D problems split into right triangles.`,
      points: [
        "Know exact sines/cosines/tangents for 30°, 45°, 60°",
        "Sketch and use \(y=\sin x\), \(y=\cos x\), \(y=\tan x\)",
        "Sine rule \(\dfrac{a}{\sin A}=\dfrac{b}{\sin B}\); cosine rule \(a^2=b^2+c^2-2bc\cos A\)",
        "3D: combine Pythagoras and SOHCAHTOA in steps",
      ],
      blocks: [
        {
          heading: "Exact values",
          body: html`<p>\(\sin 30^\circ=\dfrac12\), \(\cos 30^\circ=\dfrac{\sqrt3}{2}\), \(\tan 45^\circ=1\), \(\sin 60^\circ=\dfrac{\sqrt3}{2}\), etc. Use isosceles right and equilateral triangles to recall.</p>`,
        },
        {
          heading: "Sine and cosine rules",
          body: html`<p>Sine rule: use when matching angle and opposite side known; ambiguous case when finding angle with SSA. Cosine rule for SAS or SSS.</p>
          <p>Area \(=\dfrac12 ab\sin C\).</p>`,
        },
        {
          heading: "3D method",
          body: html`<p>Find a right triangle in the solid (often height perpendicular to base). Extract side needed for second triangle. Diagram in 3D + one 2D slice is essential.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Non-right triangle: find side or angle.</li>
            <li>Bearings problem with sine rule.</li>
            <li>Angle of elevation in 3D (e.g. cuboid diagonal or apex of pyramid).</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Triangle \(PQR\): \(PQ=8\) cm, \(PR=6\) cm, \(\angle QPR=40^\circ\). Find \(QR\).`,
        steps: [
          html`Cosine rule: \(QR^2=8^2+6^2-2\cdot 8\cdot 6\cdot\cos 40^\circ\).`,
          html`\(QR^2=64+36-96\cos 40^\circ=100-96\cos 40^\circ\).`,
          html`\(QR\approx\sqrt{100-73.5}\approx 5.15\) cm.`,
        ],
        answer: html`\(QR\approx 5.15\) cm (\(\sqrt{100-96\cos 40^\circ}\) exact form).`,
      },
      mistakes: [
        html`Using sine rule with SSA without checking for two possible angles.`,
        html`Using cosine rule with wrong included angle (must be angle between given sides).`,
        html`Calculator in radians when question expects degrees.`,
      ],
      practice: [
        html`Exact value of \(\sin 150^\circ\).`,
        html`Triangle: \(a=7\), \(b=9\), \(\angle C=120^\circ\). Find \(c\).`,
        html`Cuboid \(3\times 4\times 12\). Space diagonal length.`,
      ],
    },
    {
      slug: "transformations-and-vectors",
      code: "E7",
      title: "Transformations and vectors",
      summary: html`Extended adds column vectors, magnitude, scalar multiplication, and vector geometry for parallels and ratio divisions—not full 3D vector products beyond syllabus scope.`,
      points: [
        "Add vectors and multiply by scalar; express as \(\binom{a}{b}\)",
        "Magnitude \(\|\mathbf{v}\|=\sqrt{x^2+y^2}\)",
        "Vector proof of parallel lines: \(\mathbf{AB}=k\mathbf{CD}\)",
        "Position vectors: \(\vec{OR}=\vec{OA}+\vec{AR}\)",
      ],
      blocks: [
        {
          heading: "Vector algebra",
          body: html`<p>\(\mathbf{a}+\mathbf{b}=\binom{x_1+x_2}{y_1+y_2}\), \(k\mathbf{a}=\binom{kx_1}{ky_1}\). \(\vec{AB}=\vec{OB}-\vec{OA}\).</p>`,
        },
        {
          heading: "Magnitude and direction",
          body: html`<p>\(|\mathbf{v}|=\sqrt{x^2+y^2}\). Unit direction parallel to \(\mathbf{v}\): \(\dfrac1{|\mathbf{v}|}\mathbf{v}\).</p>`,
        },
        {
          heading: "Collinearity and ratios",
          body: html`<p>Points collinear if \(\vec{AB}\) parallel to \(\vec{AC}\). \(M\) midpoint of \(AB\): \(\vec{OM}=\dfrac12(\vec{OA}+\vec{OB})\). Ratios on a line: \(\vec{OP}=\dfrac{m\vec{OA}+n\vec{OB}}{m+n}\) when \(P\) divides \(AB\) in ratio \(n:m\).</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Find vector from coordinates; show parallel or collinear.</li>
            <li>Translation/enlargement expressed with vectors.</li>
            <li>Geometric proof using vector routes around a quadrilateral.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`\(A(1,2)\), \(B(5,6)\). Find \(\vec{AB}\) and its magnitude.`,
        steps: [
          html`\(\vec{AB}=\binom{5-1}{6-2}=\binom{4}{4}\).`,
          html`Magnitude \(=\sqrt{4^2+4^2}=\sqrt{32}=4\sqrt2\).`,
        ],
        answer: html`\(\vec{AB}=\binom{4}{4}\), \(|\vec{AB}|=4\sqrt2\).`,
      },
      mistakes: [
        html`Computing \(\vec{AB}\) as \(A-B\) instead of \(B-A\).`,
        html`Parallel vectors with different magnitudes treated as unequal direction wrongly in ratio proofs.`,
        html`Adding magnitudes \(|\mathbf{a}+\mathbf{b}|=|\mathbf{a}|+|\mathbf{b}|\) (false in general).`,
      ],
      practice: [
        html`\(\mathbf{a}=\binom{3}{-1}\), \(\mathbf{b}=\binom{-2}{4}\). Find \(2\mathbf{a}-\mathbf{b}\).`,
        html`Show \(P\), \(Q\), \(R\) collinear given position vectors.`,
        html`\(M\) midpoint of \((2,5)\) and \((8,-1)\). Position vector from origin.`,
      ],
    },
    {
      slug: "probability",
      code: "E8",
      title: "Probability",
      summary: html`Extended probability includes conditional probability \(P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}\) on tree diagrams and tables, plus structured multi-stage problems.`,
      points: [
        "Compute conditional probability from Venn, table, or tree",
        "Independent events: \(P(A\cap B)=P(A)P(B)\)",
        "Revise branches when sampling without replacement",
        "Interpret \(P(B\mid A)\) in context",
      ],
      blocks: [
        {
          heading: "Conditional formula",
          body: html`<p>\(P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}\) when \(P(B)\ne 0\). Restrict sample space to \(B\) on tree/table.</p>`,
        },
        {
          heading: "Independence test",
          body: html`<p>Events independent iff \(P(A\cap B)=P(A)P(B)\) or \(P(A\mid B)=P(A)\). Without replacement usually makes events dependent.</p>`,
        },
        {
          heading: "Tree and table layout",
          body: html`<p>Second branch labels must be \(P(\cdot\mid\text{first outcome})\). Two-way tables: joint frequencies divided by row/column totals for conditionals.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Given table, find \(P(A\mid B)\).</li>
            <li>Three-stage tree (with replacement or not).</li>
            <li>Show two events independent or not numerically.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`60 students: 36 like tea, 25 like coffee, 12 like both. Pick at random. Given student likes tea, find P(also likes coffee).`,
        steps: [
          html`Need \(P(\text{coffee}\mid\text{tea})=\dfrac{P(\text{both})}{P(\text{tea})}\).`,
          html`\(P(\text{tea})=\dfrac{36}{60}=\dfrac35\), \(P(\text{both})=\dfrac{12}{60}=\dfrac15\).`,
          html`Ratio \(\dfrac{12}{36}=\dfrac13\).`,
        ],
        answer: html`\(\dfrac13\).`,
      },
      mistakes: [
        html`Using \(P(A\mid B)=P(B\mid A)\) without justification.`,
        html`Ignoring dependence on second tree branch after without replacement.`,
        html`Joint probability from table as row total over grand total (wrong event).`,
      ],
      practice: [
        html`Die fair: \(A\)= even, \(B\)&gt;3. Find \(P(A\mid B)\).`,
        html`Cards: \(P(queen\mid face card)\).`,
        html`Two draws with replacement from 3 red, 1 blue. \(P(two reds)\).`,
      ],
    },
    {
      slug: "statistics",
      code: "E9",
      title: "Statistics",
      summary: html`Extended statistics adds quartiles and interquartile range, cumulative frequency curves (median/quartiles by \(n/2\), \(n/4\)), and histograms with frequency density.`,
      points: [
        "Interquartile range = Q3 \(-\) Q1 from cf or ordered data",
        "Draw and read cumulative frequency graphs",
        "Histograms: area \(\propto\) frequency, frequency density = freq/class width",
        "Compare distributions using median and spread",
      ],
      blocks: [
        {
          heading: "Spread measures",
          body: html`<p>Range is sensitive to outliers. IQR = Q3 \(-\) Q1 describes middle 50%. From cf: positions \(\dfrac{n}{2}\), \(\dfrac{n}{4}\), \(\dfrac{3n}{4}\) for median and quartiles.</p>`,
        },
        {
          heading: "Cumulative frequency",
          body: html`<p>S-shaped curve: read estimates at cf values. For grouped data, interpolate linearly on graph. Cf at upper class boundary.</p>`,
        },
        {
          heading: "Histograms",
          body: html`<p>Vertical axis is frequency density \(=\dfrac{\text{frequency}}{\text{class width}}\). Bar area = frequency. Unequal class widths require density, not height alone.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<ol>
            <li>Median/IQR from cf curve.</li>
            <li>Draw histogram from table; or read frequency from area.</li>
            <li>Compare two groups using median and IQR in context.</li>
          </ol>`,
        },
      ],
      example: {
        prompt: html`Class width 10–20 has frequency 30. Find frequency density.`,
        steps: [
          html`Width \(=20-10=10\).`,
          html`Density \(=\dfrac{30}{10}=3\).`,
        ],
        answer: html`Frequency density \(=3\) (people per unit width).`,
      },
      mistakes: [
        html`Using class width as 20 instead of 10 for interval 10–20.`,
        html`Histogram heights equal to frequency when widths differ.`,
        html`Median from histogram by highest bar instead of cf/ordering.`,
      ],
      practice: [
        html`Data: find Q1, Q2, Q3 for \(n=40\) from cf list.`,
        html`Histogram class 5–15, density 4. Find frequency.`,
        html`Two boxplots: which has greater IQR?`,
      ],
    },
  ],
};