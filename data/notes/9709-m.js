const html = String.raw;

module.exports = {
  slug: "mechanics",
  number: "04",
  code: "M",
  title: "Mechanics",
  tone: "ink",
  status: "ready",
  summary:
    "Forces and equilibrium, straight-line kinematics, momentum, Newton’s laws with connected systems, and work-energy-power.",
  topics: [
    {
      slug: "forces-and-equilibrium",
      code: "4.1",
      title: "Forces and equilibrium",
      summary: html`Resolve forces, find resultants, moments about a point, and limiting friction \(F\le\mu R\) for equilibrium or impending motion.`,
      points: [
        "Vector addition of forces; components parallel and perpendicular to a chosen axis",
        "Moments: \(\tau=F\times\) perpendicular distance",
        "Equilibrium: \(\sum F=0\) and \(\sum\tau=0\) (coplanar bodies)",
        "Limiting friction \(F=\mu R\) at slip threshold",
      ],
      blocks: [
        {
          heading: "Resolving",
          body: html`<p>Split each force into \(x\) and \(y\) (or parallel/perpendicular to slope). Use \(\sin\) and \(\cos\) consistently with the angle given in the diagram.</p>`,
        },
        {
          heading: "Resultant and equilibrium",
          body: html`<p>Resultant \(R=\sqrt{F_x^2+F_y^2}\), direction \(\tan^{-1}(F_y/F_x)\). For equilibrium on a particle or rigid body in a plane, net force and net moment are zero.</p>`,
        },
        {
          heading: "Moments",
          body: html`<p>Take moments about a convenient point (often a support). Sign convention: anticlockwise positive is common. Unknown reactions found from moment equations.</p>`,
        },
        {
          heading: "Friction",
          body: html`<p>Reaction \(R\) perpendicular to surface; friction \(F\le\mu R\) opposing motion or tendency to move. At limiting equilibrium, \(F=\mu R\) in direction opposing impending slip.</p>`,
        },
      ],
      example: {
        prompt: html`A particle rests on a rough plane inclined at \(30^\circ\) to the horizontal. Mass \(4\) kg, \(\mu=0.25\). Will it slide?`,
        steps: [
          html`Weight component down plane: \(mg\sin30^\circ=4g(0.5)=2g\).`,
          html`Normal reaction: \(R=4g\cos30^\circ=2\sqrt3\,g\).`,
          html`Max friction up plane: \(F_{\max}=\mu R=0.5\sqrt3\,g\approx0.866g\).`,
          html`\(2g&gt;0.866g\) — friction insufficient; particle slides.`,
        ],
        answer: html`Slides (driving component exceeds limiting friction).`,
      },
      mistakes: [
        html`Using \(\sin\) where \(\cos\) is needed for normal reaction on a slope.`,
        html`Assuming friction always equals \(\mu R\) before checking equilibrium.`,
        html`Mixing degrees and radians in trig components.`,
      ],
      practice: [
        html`Find resultant of forces 10 N east and 6 N north.`,
        html`Uniform rod AB, weight W, supported at A and B — find reactions.`,
        html`Particle on \(\theta=20^\circ\) plane, \(\mu=0.4\): minimum horizontal push to verge on slipping up.`,
      ],
    },
    {
      slug: "kinematics-straight-line",
      code: "4.2",
      title: "Kinematics of motion in a straight line",
      summary: html`SUVAT for constant acceleration, \(v\)–\(t\) graphs, and calculus links \(v=dx/dt\), \(a=dv/dt\).`,
      points: [
        "SUVAT: \(v=u+at\), \(s=ut+\dfrac12 at^2\), \(v^2=u^2+2as\), \(s=\dfrac{u+v}2 t\)",
        "Area under \(v\)–\(t\) gives displacement",
        "Variable acceleration: integrate \(a\) to get \(v\), integrate \(v\) for \(s\)",
        "Sign convention for direction along the line",
      ],
      blocks: [
        {
          heading: "Constant acceleration",
          body: html`<p>List \(u,v,a,s,t\) — identify knowns and pick SUVAT equation without redundancy. Keep directions consistent (+ chosen direction along line).</p>`,
        },
        {
          heading: "Graphs",
          body: html`<p>\(v\)–\(t\) slope = acceleration; area = displacement. \(a\)–\(t\) area = change in \(v\).</p>`,
        },
        {
          heading: "Calculus",
          body: html`<p>Given \(a(t)\) or \(a(x)\), integrate with correct limits. Initial conditions fix constants.</p>`,
        },
        {
          heading: "Exam pattern",
          body: html`<p>Multi-stage motion: different \(a\) in intervals — restart SUVAT with \(u\) = end \(v\) of previous stage.</p>`,
        },
      ],
      example: {
        prompt: html`Car from rest accelerates at \(3\) m/s\(^2\) for \(8\) s, then constant speed \(20\) s. Find total distance.`,
        steps: [
          html`Stage 1: \(s_1=\dfrac12(3)(8^2)=96\) m; \(v=24\) m/s.`,
          html`Stage 2: \(s_2=24\times20=480\) m.`,
          html`Total \(s=576\) m.`,
        ],
        answer: html`\(576\) m.`,
      },
      mistakes: [
        html`Using \(s=vt\) when \(v\) is not constant.`,
        html`Negative displacement without interpreting direction.`,
        html`Forgetting to chain \(u\) between stages.`,
      ],
      practice: [
        html`Ball thrown up at 15 m/s: time to top, max height.`,
        html`Given \(v=4t^2\), find \(a\) at \(t=2\).`,
        html`Sketch \(v\)–\(t\) for accelerate then brake at constant \(a\).`,
      ],
    },
    {
      slug: "momentum",
      code: "4.3",
      title: "Momentum",
      summary: html`Conservation of linear momentum in one dimension; impulse \(I=F\Delta t=\Delta(mv)\).`,
      points: [
        "Momentum \(p=mv\) (vector in 1D use sign)",
        "Closed system: total momentum before = after (if no external impulse)",
        "Impulse and its link to momentum change",
        "Collisions: sudden forces, short contact time",
      ],
      blocks: [
        {
          heading: "Conservation",
          body: html`<p>\(\sum m_i u_i=\sum m_i v_i\) along the line when no external horizontal impulse (smooth horizontal surface, etc.).</p>`,
        },
        {
          heading: "Impulse",
          body: html`<p>\(I=\Delta p=mv-mu\). For constant force, \(I=F\Delta t\). Area under \(F\)–\(t\) graph equals impulse.</p>`,
        },
        {
          heading: "Direction",
          body: html`<p>Choose positive direction; opposite motion gives negative velocity. Speed is not signed — velocity is.</p>`,
        },
        {
          heading: "Exam setup",
          body: html`<p>Two particles collide or one picks up embedded mass — write one momentum equation unless impulse from external force is given.</p>`,
        },
      ],
      example: {
        prompt: html`Particle A (2 kg) moves at 5 m/s; B (3 kg) at rest. After direct collision, A moves at 1 m/s in same direction. Find \(v_B\).`,
        steps: [
          html`Conservation: \(2(5)+3(0)=2(1)+3v_B\Rightarrow 10=2+3v_B\).`,
          html`\(v_B=\dfrac83\) m/s.`,
        ],
        answer: html`\(v_B=\dfrac83\) m/s (same direction as initial A).`,
      },
      mistakes: [
        html`Using speeds only and losing direction signs.`,
        html`Applying conservation when friction gives external impulse over time (read question).`,
        html`Confusing kinetic energy conservation with momentum (not always equal).`,
      ],
      practice: [
        html`2 kg ball at 8 m/s hits 4 kg at rest; they move together. Find common speed.`,
        html`Impulse when force 12 N acts for 0.25 s on 5 kg particle from rest.`,
        html`Ball rebounds with speed half incoming; momentum change given mass and \(u\).`,
      ],
    },
    {
      slug: "newtons-laws",
      code: "4.4",
      title: "Newton’s laws of motion",
      summary: html`\(F=ma\) for particles; tension in strings; connected particles and light inextensible strings over smooth pulleys.`,
      points: [
        "Resultant force equals mass \(\times\) acceleration in direction of resultant",
        "Treat each body separately with a force diagram",
        "Connected systems: same acceleration for string-constrained motion (inextensible string)",
        "Smooth pulley: same string tension each side (ideal string)",
      ],
      blocks: [
        {
          heading: "F=ma discipline",
          body: html`<p>Draw diagram, resolve along motion direction, \(\sum F=ma\). Include tension, weight, normal, friction as relevant.</p>`,
        },
        {
          heading: "Pulleys",
          body: html`<p>For particle on table attached to hanging mass over pulley: acceleration magnitude same; directions differ — write \(T\) and \(a\) consistently.</p>`,
        },
        {
          heading: "Simultaneous equations",
          body: html`<p>Two equations from two particles — eliminate \(T\) or solve system. Check masses and \(g\) value stated in paper.</p>`,
        },
        {
          heading: "Rough surfaces",
          body: html`<p>Combine with \(F\le\mu R\) or \(F=\mu R\) if sliding, in equation along plane.</p>`,
        },
      ],
      example: {
        prompt: html`Masses \(2\) kg and \(3\) kg connected by light string over smooth pulley (hanging parts). Find acceleration and tension.`,
        steps: [
          html`For 3 kg (down positive): \(3g-T=3a\). For 2 kg (up positive): \(T-2g=2a\).`,
          html`Add: \(g=5a\Rightarrow a=g/5\).`,
          html`\(T=2g+2a=2g+\dfrac{2g}5=\dfrac{12g}5\).`,
        ],
        answer: html`\(a=\dfrac g5\), \(T=\dfrac{12g}5\) (use \(g=9.8\) or 10 as specified).`,
      },
      mistakes: [
        html`Different accelerations assigned to two bodies on one inextensible string.`,
        html`Omitting weight component on inclined plane in \(F=ma\).`,
        html`Sign errors in tension directions.`,
      ],
      practice: [
        html`Plane at \(25^\circ\), mass 5 kg, string to vertical 2 kg — find \(a\) and \(T\).`,
        html`Lift accelerating upward: apparent weight on passenger.`,
        html`Two masses on table with friction \(\mu\); one hangs over pulley — find \(a\).`,
      ],
    },
    {
      slug: "energy-work-power",
      code: "4.5",
      title: "Energy, work and power",
      summary: html`Work \(W=Fs\cos\theta\), KE \(\dfrac12 mv^2\), GPE \(mgh\), conservation and work-energy theorem, power \(P=Fv\).`,
      points: [
        "Work done by constant force along displacement component",
        "KE and gravitational PE changes",
        "Work-energy: net work = change in KE",
        "Power = rate of doing work; \(P=Fv\) when \(F\) along velocity",
      ],
      blocks: [
        {
          heading: "Work",
          body: html`<p>Only component of force along displacement counts: \(W=Fd\cos\theta\) or \(\int F\,ds\) for variable force along line.</p>`,
        },
        {
          heading: "Energy balances",
          body: html`<p>Friction dissipates mechanical energy. \(\Delta KE+\Delta PE=W_{\text{ext}}-W_{\text{friction}}\) in scalar work form for particle problems.</p>`,
        },
        {
          heading: "Conservation",
          body: html`<p>No non-conservative work: \(KE+PE\) constant. Use when acceleration is not required directly.</p>`,
        },
        {
          heading: "Power",
          body: html`<p>\(P=\dfrac{dW}{dt}=Fv\) for \(F\) parallel to velocity. Useful for vehicles and engines at steady speed.</p>`,
        },
      ],
      example: {
        prompt: html`2 kg block slides from rest down rough slope 5 m high, \(\mu=0.2\), length 13 m. Find speed at bottom.`,
        steps: [
          html`Loss PE \(=2g(5)=10g\). Work against friction \(=\mu R\times 13\); \(R\approx2g\cos\theta\), \(\sin\theta=5/13\Rightarrow\cos\theta=12/13\).`,
          html`\(W_f=0.2\cdot2g\cdot\frac{12}{13}\cdot13=4.8g\).`,
          html`\(\dfrac12 mv^2=10g-4.8g=5.2g\Rightarrow v=\sqrt{5.2g}\).`,
        ],
        answer: html`\(v=\sqrt{5.2g}\approx7.1\) m/s if \(g=9.8\).`,
      },
      mistakes: [
        html`Using horizontal distance instead of along-slope for friction work.`,
        html`Double-counting gravity in both work and PE change.`,
        html`Power with force perpendicular to motion (\(P=0\)).`,
      ],
      practice: [
        html`Projectile from ground: max height via energy (no air resistance).`,
        html`Car engine 40 kW at constant 25 m/s — resistive force.`,
        html`Spring not in M standard — use given energy if provided in problem.`,
      ],
    },
  ],
};