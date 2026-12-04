const html = String.raw;

module.exports = {
  slug: "mechanics-2",
  number: "12",
  code: "M2",
  title: "Mechanics 2",
  tone: "moss",
  status: "ready",
  summary:
    "Edexcel IAL WME02: motion in a plane and projectiles, centres of mass, work, energy and power, direct collisions with restitution, and statics of rigid bodies.",
  topics: [
    {
      slug: "kinematics-in-a-plane-and-projectiles",
      code: "12.1",
      title: "Kinematics in a plane and projectiles",
      summary: html`Vector calculus for variable acceleration (\(\mathbf v=\dot{\mathbf r}\), \(\mathbf a=\dot{\mathbf v}\)) and projectile motion with horizontal constant velocity and vertical constant acceleration.`,
      points: [
        html`\(\mathbf v=\dfrac{d\mathbf r}{dt}\), \(\mathbf a=\dfrac{d\mathbf v}{dt}\); integrate with initial conditions`,
        html`Projectile: horizontal \(x=u\cos\alpha\,t\), vertical \(y=u\sin\alpha\,t-\tfrac12gt^2\)`,
        html`Range \(R=\dfrac{u^2\sin2\alpha}{g}\), max height \(H=\dfrac{u^2\sin^2\alpha}{2g}\) (level ground)`,
        html`Trajectory: \(y=x\tan\alpha-\dfrac{gx^2}{2u^2\cos^2\alpha}\)`,
      ],
      blocks: [
        {
          heading: "Variable acceleration in vectors",
          body: html`<p>Differentiate each component to go from position to velocity to acceleration; integrate each component and use the initial conditions to find the constant <em>vector</em>. Speed is \(|\mathbf v|=\sqrt{v_x^2+v_y^2}\); a particle is at rest only if <strong>both</strong> components vanish.</p>`,
        },
        {
          heading: "Projectile model",
          body: html`<p>Assumptions: particle, no air resistance, constant \(g\). Horizontal: \(a_x=0\), so \(v_x=u\cos\alpha\) is constant. Vertical: \(a_y=-g\). Treat the two directions separately, linked only by <strong>time</strong>.</p>`,
        },
        {
          heading: "Standard results",
          body: html`<p>Time of flight (ground to ground) \(T=\dfrac{2u\sin\alpha}{g}\); highest point when \(v_y=0\); maximum range at \(\alpha=45^\circ\). Speed at any height from energy: \(v^2=u^2-2gy\). Direction of motion: \(\tan\theta=v_y/v_x\).</p>`,
        },
        {
          heading: "Trajectory problems",
          body: html`<p>To hit a target at \((x,y)\), substitute into the trajectory equation (using \(\sec^2\alpha=1+\tan^2\alpha\) gives a quadratic in \(\tan\alpha\)). Two solutions mean two launch angles. State the modelling assumptions again when asked to comment.</p>`,
        },
      ],
      example: {
        prompt: html`A ball is projected at \(20\ \mathrm{m\,s^{-1}}\) at \(30^\circ\) above horizontal from level ground. Find the time of flight, range and maximum height (\(g=9.8\)).`,
        steps: [
          html`\(u_x=20\cos30^\circ\approx17.32\), \(u_y=20\sin30^\circ=10\).`,
          html`\(T=\dfrac{2\times10}{9.8}\approx2.04\) s.`,
          html`\(R=u_xT\approx17.32\times2.041\approx35.4\) m.`,
          html`\(H=\dfrac{u_y^2}{2g}=\dfrac{100}{19.6}\approx5.10\) m.`,
        ],
        answer: html`\(T\approx2.04\) s, \(R\approx35.4\) m, \(H\approx5.10\) m.`,
      },
      mistakes: [
        "Using the launch speed rather than its vertical component for time of flight",
        "Forgetting a constant of integration vector when integrating velocity or position",
        "Using the range formula when the landing height differs from the launch height",
      ],
      practice: [
        html`\(\mathbf r=(t^3-3t)\mathbf i+2t^2\mathbf j\). Find \(\mathbf v\), \(\mathbf a\) and the speed at \(t=2\).`,
        html`A stone is thrown horizontally at \(12\ \mathrm{m\,s^{-1}}\) from a cliff of height \(45\) m. Find the time and horizontal distance to the sea.`,
        html`Show that for a projectile at \(45^\circ\) the maximum height is a quarter of the range.`,
      ],
    },
    {
      slug: "centres-of-mass",
      code: "12.2",
      title: "Centres of mass",
      summary: html`Centre of mass of particle systems, uniform laminas and composite bodies (including removed parts), and equilibrium when suspended or on a slope.`,
      points: [
        html`System of particles: \(\bar x=\dfrac{\sum m_ix_i}{\sum m_i}\), \(\bar y=\dfrac{\sum m_iy_i}{\sum m_i}\)`,
        html`Standard laminas: rectangle (centre), triangle (\(\tfrac13\) height from base), semicircle (\(\tfrac{4r}{3\pi}\) from diameter)`,
        html`Composite: add masses; removed part has negative mass`,
        html`Suspended body: centre of mass directly below the point of suspension`,
      ],
      blocks: [
        {
          heading: "Particles",
          body: html`<p>Choose an origin and axes. The centre of mass is the mass-weighted average position, computed separately for \(x\) and \(y\). Masses can be replaced by weights (proportional) if gravity is uniform.</p>`,
        },
        {
          heading: "Uniform laminas",
          body: html`<p>For uniform laminas mass is proportional to area. Use the symmetry and standard results: triangle centroid at \(\tfrac13\) of the height from the base, semicircular lamina at \(\dfrac{4r}{3\pi}\) from the diameter, a sector at \(\dfrac{2r\sin\alpha}{3\alpha}\) from centre (half-angle \(\alpha\)).</p>`,
        },
        {
          heading: "Composite and removed shapes",
          body: html`<p>Split into simple shapes, table area (as mass), centre and moment. For a hole use negative mass: \(\bar x=\dfrac{M\bar x_{\text{whole}}-m\bar x_{\text{hole}}}{M-m}\). Use symmetry to skip a coordinate.</p>`,
        },
        {
          heading: "Suspended and toppling bodies",
          body: html`<p>When freely suspended, the centre of mass is vertically below the suspension point, giving an angle by trigonometry. A body on a rough slope topples when the vertical through the centre of mass passes beyond the lower edge of the base.</p>`,
        },
      ],
      example: {
        prompt: html`Particles of mass \(2\) kg, \(3\) kg and \(5\) kg are at \(x=1\), \(4\), \(6\) m on a line. Find the centre of mass.`,
        steps: [
          html`\(\sum m=10\).`,
          html`\(\sum mx=2(1)+3(4)+5(6)=2+12+30=44\).`,
          html`\(\bar x=\dfrac{44}{10}=4.4\) m.`,
        ],
        answer: html`\(\bar x=4.4\) m.`,
      },
      mistakes: [
        "Using areas incorrectly for a lamina with a removed piece (not subtracting)",
        "Measuring the centre of one shape from a different origin than the others",
        "Mixing mass and distance units in the moment table",
      ],
      practice: [
        html`A uniform rectangle \(6\times4\) has a \(2\times2\) square removed from one corner. Find the centre of mass.`,
        html`Masses \(1,2,3\) kg at \((0,0)\), \((4,0)\), \((0,6)\). Find the centre of mass.`,
        html`A uniform triangular lamina hangs from a vertex. Find the angle the base makes with the horizontal (give a method).`,
      ],
    },
    {
      slug: "work-energy-and-power",
      code: "12.3",
      title: "Work, energy and power",
      summary: html`Work done by constant forces, kinetic and gravitational potential energy, the work–energy principle, conservation of mechanical energy, and power \(P=Fv\).`,
      points: [
        html`Work \(W=Fs\cos\theta\) along the displacement`,
        html`\(\mathrm{KE}=\tfrac12mv^2\), \(\mathrm{GPE}=mgh\)`,
        html`Work–energy: work done by all non-conservative forces = change in (KE + GPE)`,
        html`Power \(P=Fv\) (constant speed or instantaneous); \(P=\dfrac{W}{t}\)`,
      ],
      blocks: [
        {
          heading: "Work and the energy equation",
          body: html`<p>Work done by a force is \(\text{force}\times\text{distance moved in the direction of the force}\). Gravity and reaction on a smooth surface: use GPE, or work as the vertical component. Friction always does negative work: \(-\mu R\,s\).</p>`,
        },
        {
          heading: "Conservation of mechanical energy",
          body: html`<p>If only gravity (and smooth surfaces) do work, \(\mathrm{KE}+\mathrm{GPE}\) is constant. If friction or resistances act, use \(\text{(KE+GPE) at end} = \text{(KE+GPE) at start} + \text{work done by driving forces} - \text{work against resistance}\).</p>`,
        },
        {
          heading: "Power and vehicles",
          body: html`<p>Driving force \(F=\dfrac Pv\). Newton's law: \(F-R=ma\) where \(R\) is the resistance. At maximum speed \(a=0\), so \(F=R\) and \(P=Rv_{\max}\). Uphill: add \(mg\sin\theta\) to the forces opposing motion. Units: watts, \(1\ \mathrm{kW}=1000\) W.</p>`,
        },
        {
          heading: "Choosing method",
          body: html`<p>Energy is best when speeds are asked at two positions and the path is complicated (no need for time). Use \(F=ma\) when acceleration or time is needed. Combine both for hybrid questions.</p>`,
        },
      ],
      example: {
        prompt: html`A car of mass \(1000\) kg works at \(40\) kW travelling at \(20\ \mathrm{m\,s^{-1}}\) on a horizontal road against a resistance of \(800\) N. Find its acceleration, and its maximum speed.`,
        steps: [
          html`\(F=\dfrac Pv=\dfrac{40\,000}{20}=2000\) N.`,
          html`\(F-R=ma\Rightarrow2000-800=1000a\Rightarrow a=1.2\ \mathrm{m\,s^{-2}}\).`,
          html`At maximum speed \(F=R=800\) N, so \(v_{\max}=\dfrac{40\,000}{800}=50\ \mathrm{m\,s^{-1}}\) (assuming the resistance stays \(800\) N).`,
        ],
        answer: html`\(a=1.2\ \mathrm{m\,s^{-2}}\); \(v_{\max}=50\ \mathrm{m\,s^{-1}}\).`,
      },
      mistakes: [
        "Using P = Fv in the wrong units (kW not converted to W)",
        "Omitting the weight component along a slope in the driving-force equation",
        "Counting friction's work as positive or forgetting it entirely",
      ],
      practice: [
        html`A \(2\) kg block slides \(5\) m down a rough \(30^\circ\) slope from rest with friction \(4\) N. Find its final speed.`,
        html`A lift of mass \(800\) kg rises at constant \(2\ \mathrm{m\,s^{-1}}\). Find the power needed (\(g=9.8\)).`,
        html`A ball is dropped from \(10\) m and rebounds to \(6\) m. Find the energy lost per kg.`,
      ],
    },
    {
      slug: "collisions",
      code: "12.4",
      title: "Collisions",
      summary: html`Direct impact of smooth spheres with Newton's experimental law, conservation of momentum, impulses, energy loss, and collisions with a fixed wall.`,
      points: [
        html`Momentum: \(m_1u_1+m_2u_2=m_1v_1+m_2v_2\)`,
        html`Restitution: \(v_2-v_1=e(u_1-u_2)\), \(0\le e\le1\)`,
        html`Wall: speed after \(=e\times\) speed before`,
        html`Energy loss \(=\) KE before \(-\) KE after (zero only if \(e=1\))`,
      ],
      blocks: [
        {
          heading: "Two equations, two unknowns",
          body: html`<p>For a direct collision you always get two equations: conservation of momentum and Newton's experimental law. Draw a before/after diagram with a positive direction and solve for \(v_1\) and \(v_2\) simultaneously.</p>`,
        },
        {
          heading: "Interpreting e",
          body: html`<p>\(e=1\): perfectly elastic (kinetic energy conserved). \(e=0\): particles coalesce (move together). \(0&lt;e&lt;1\): partially elastic and energy lost. If a speed comes out with unexpected sign, it just means that particle changes direction.</p>`,
        },
        {
          heading: "Repeated collisions",
          body: html`<p>For multiple collisions with walls or other spheres, find conditions for the next collision by comparing velocities (a collision occurs if the one behind is faster than the one in front). Geometric progressions appear when a ball bounces off a wall repeatedly.</p>`,
        },
        {
          heading: "Impulse and energy loss",
          body: html`<p>The impulse on a particle \(=m(v-u)\). Energy loss \(=\tfrac12m_1u_1^2+\tfrac12m_2u_2^2-\tfrac12m_1v_1^2-\tfrac12m_2v_2^2\). Show the subtraction clearly and give it as a positive loss.</p>`,
        },
      ],
      example: {
        prompt: html`Particle \(A\) (\(2\) kg, \(5\ \mathrm{m\,s^{-1}}\)) catches up with \(B\) (\(3\) kg, \(1\ \mathrm{m\,s^{-1}}\)), same direction, \(e=0.5\). Find the speeds after impact and the energy lost.`,
        steps: [
          html`Momentum: \(10+3=2v_A+3v_B\Rightarrow2v_A+3v_B=13\).`,
          html`Restitution: \(v_B-v_A=0.5(5-1)=2\Rightarrow v_B=v_A+2\).`,
          html`\(5v_A+6=13\Rightarrow v_A=1.4\), \(v_B=3.4\ \mathrm{m\,s^{-1}}\).`,
          html`KE before \(=25+1.5=26.5\) J; after \(=1.96+17.34=19.3\) J; loss \(=7.2\) J.`,
        ],
        answer: html`\(v_A=1.4\), \(v_B=3.4\ \mathrm{m\,s^{-1}}\); energy loss \(7.2\) J.`,
      },
      mistakes: [
        "Using restitution with the wrong order (speed of separation over speed of approach)",
        "Forgetting that the velocities after impact are signed",
        "Using conservation of kinetic energy when e is less than 1",
      ],
      practice: [
        html`A \(1\) kg sphere at \(6\ \mathrm{m\,s^{-1}}\) hits an identical stationary sphere with \(e=\tfrac12\). Find both speeds.`,
        html`A ball hits a wall at \(10\ \mathrm{m\,s^{-1}}\) with \(e=0.6\). Find the rebound speed and impulse for mass \(0.2\) kg.`,
        html`Show that if \(e=1\) and the masses are equal the particles exchange velocities.`,
      ],
    },
    {
      slug: "statics-of-rigid-bodies",
      code: "12.5",
      title: "Statics of rigid bodies",
      summary: html`Moments, equilibrium of rods and ladders, limiting friction, and bodies about to slide or topple.`,
      points: [
        html`Equilibrium: \(\sum F_x=0\), \(\sum F_y=0\), \(\sum M=0\)`,
        html`Moment \(=Fd\) with \(d\) the perpendicular distance from the line of action`,
        html`Limiting friction \(F=\mu R\) at the point of slipping`,
        html`Weight of a uniform body acts at its centre of mass`,
      ],
      blocks: [
        {
          heading: "Taking moments",
          body: html`<p>Choose the point to eliminate unknown forces (e.g. where friction and reaction act). Use a consistent sign convention (anticlockwise positive). Break forces into components perpendicular to the rod, or use \(Fd\sin\theta\) form.</p>`,
        },
        {
          heading: "Ladder problems",
          body: html`<p>Typical: ladder against a smooth wall on rough ground. Horizontal: friction at ground = wall reaction. Vertical: ground reaction = weight (plus loads). Moments about the base of the ladder find the wall reaction. Limiting friction gives the critical angle or position.</p>`,
        },
        {
          heading: "Toppling versus sliding",
          body: html`<p>Sliding: friction required exceeds \(\mu R\). Toppling: the line of action of the weight passes outside the base, equivalently the normal reaction acts at the edge. Compare which happens first by finding the condition for each.</p>`,
        },
        {
          heading: "Non-uniform bodies",
          body: html`<p>Use the given position of the centre of mass for weight, or find it from masses. With a particle attached, add its weight at the position given. Reactions at supports must be positive for the body to stay in contact.</p>`,
        },
      ],
      example: {
        prompt: html`A uniform beam \(AB\) of length \(6\) m and weight \(120\) N rests horizontally on supports \(C\) and \(D\), \(1\) m and \(5\) m from \(A\). A \(60\) N load hangs at \(A\). Find the reactions.`,
        steps: [
          html`Moments about \(D\): \(R_C\times4=60\times5+120\times2=540\Rightarrow R_C=135\) N.`,
          html`Resolve vertically: \(R_C+R_D=60+120=180\Rightarrow R_D=45\) N.`,
          html`Check moments about \(C\): \(45\times4+60\times1=240=120\times2\). ✓`,
        ],
        answer: html`\(R_C=135\) N, \(R_D=45\) N.`,
      },
      mistakes: [
        "Measuring the distance along the rod rather than perpendicular to the force",
        "Taking moments about a point that keeps all unknowns instead of eliminating them",
        "Forgetting the weight of the rod when a load is also present",
      ],
      practice: [
        html`A uniform \(4\) m ladder of weight \(200\) N rests at \(60^\circ\) to a smooth wall. Find the wall reaction (ground rough).`,
        html`A \(2\) m uniform rod is hinged at one end and held horizontal by a string at \(30^\circ\) at the other end. Find the tension for weight \(40\) N.`,
        html`Find the minimum \(\mu\) for a ladder inclined at \(\theta\) to a smooth wall to stand in equilibrium (state the answer in terms of \(\theta\)).`,
      ],
    },
  ],
};
