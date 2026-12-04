const html = String.raw;

module.exports = {
  slug: "mechanics-1",
  number: "11",
  code: "M1",
  title: "Mechanics 1",
  tone: "ink",
  status: "ready",
  summary:
    "Edexcel IAL WME01: mathematical models in mechanics, kinematics with constant acceleration, forces and Newton's laws, and momentum and impulse.",
  topics: [
    {
      slug: "mathematical-models-in-mechanics",
      code: "11.1",
      title: "Mathematical models in mechanics",
      summary: html`The standard modelling terms (particle, light, smooth, uniform, rod, lamina, inextensible string), SI units, and vectors in mechanics.`,
      points: [
        html`Particle: mass concentrated at a point, no size or rotation`,
        html`Light: negligible mass; smooth: no friction; inextensible: constant length`,
        html`Uniform: constant density, so centre of mass at geometric centre`,
        html`SI units: m, kg, s, N; \(g=9.8\ \mathrm{m\,s^{-2}}\) unless told otherwise`,
      ],
      blocks: [
        {
          heading: "Modelling vocabulary",
          body: html`<p>Learn these precisely. <strong>Particle</strong>: ignore size and rotation. <strong>Rod</strong>: one-dimensional, rigid, no thickness. <strong>Lamina</strong>: flat, negligible thickness. <strong>Light string</strong>: no mass, so tension is the same throughout when passing over a smooth pulley. <strong>Smooth</strong>: no friction. <strong>Peg or pulley smooth</strong>: tension unchanged around it.</p>`,
        },
        {
          heading: "What each assumption allows",
          body: html`<p>Particle: use \(F=ma\) at a point. Light string: tension equal at both ends. Inextensible: connected objects have the same speed and acceleration magnitude. No air resistance: constant gravitational acceleration. Say which assumption justifies each step.</p>`,
        },
        {
          heading: "Units and vectors",
          body: html`<p>Mass in kg, length in m, time in s, force in newtons (\(1\ \mathrm{N}=1\ \mathrm{kg\,m\,s^{-2}}\)). Vectors can be written as \(\mathbf{F}=a\mathbf{i}+b\mathbf{j}\); magnitude \(\sqrt{a^2+b^2}\), direction \(\tan^{-1}(b/a)\). Weight is \(mg\), a force; mass is a scalar in kg.</p>`,
        },
        {
          heading: "Commenting on a model",
          body: html`<p>"Model the ball as a particle" means ignoring spin and size; "ignore air resistance" means the real speed would be lower than predicted. A good answer says which direction the real result differs.</p>`,
        },
      ],
      example: {
        prompt: html`A box slides down a ramp. State two modelling assumptions and the effect of removing the "smooth" assumption.`,
        steps: [
          html`Model the box as a particle: its size and rotation are ignored, so forces act at one point.`,
          html`Model the ramp as smooth: there is no friction acting up the slope.`,
          html`If the ramp is rough, a friction force acts up the slope, reducing the acceleration, so the real acceleration is smaller than predicted.`,
        ],
        answer: html`Particle and smooth surface; friction would reduce the acceleration.`,
      },
      mistakes: [
        "Confusing mass (kg) and weight (N)",
        "Saying a light string has no tension",
        "Giving assumptions without saying what they allow in the calculation",
      ],
      practice: [
        html`State what "light inextensible string" means for a connected-particles problem.`,
        html`Convert a mass of \(250\) g and a speed of \(72\) km/h into SI units.`,
        html`Explain the effect on a projectile's time of flight if air resistance is included.`,
      ],
    },
    {
      slug: "kinematics-of-a-particle",
      code: "11.2",
      title: "Kinematics of a particle",
      summary: html`Constant acceleration (SUVAT), vertical motion under gravity, displacement–time, velocity–time and acceleration graphs, and vectors in kinematics.`,
      points: [
        html`\(v=u+at\), \(s=ut+\tfrac12at^2\), \(v^2=u^2+2as\), \(s=\tfrac12(u+v)t\), \(s=vt-\tfrac12at^2\)`,
        html`Gradient of \(s\)–\(t\) = velocity; gradient of \(v\)–\(t\) = acceleration`,
        html`Area under \(v\)–\(t\) graph = displacement (signed)`,
        html`Vertical motion under gravity: \(a=\pm g\) with a clear sign convention`,
      ],
      blocks: [
        {
          heading: "Choosing the SUVAT equation",
          body: html`<p>List \(s,u,v,a,t\) with known values and the unknown. Pick the equation lacking the variable you neither know nor want. Define a positive direction first (e.g. up positive, so \(a=-9.8\)). Constant acceleration is required.</p>`,
        },
        {
          heading: "Graphs",
          body: html`<p>On a \(v\)–\(t\) graph split areas into triangles, rectangles and trapezia. Area below the axis is negative displacement. Distance travelled sums absolute areas; displacement uses signs. Gradient sign gives acceleration versus deceleration.</p>`,
        },
        {
          heading: "Vertical motion",
          body: html`<p>Up positive: \(a=-g\). At the highest point \(v=0\). Time up equals time down for the same level. Speed on return to the starting level equals launch speed. For a drop from rest \(u=0\), \(a=g\) (down positive).</p>`,
        },
        {
          heading: "Two-stage and two-particle problems",
          body: html`<p>Break motion into stages and treat the final velocity of one stage as the initial velocity of the next. For two particles, write each position or time relationship and solve simultaneously, noting if one starts later. Vectors: \(\mathbf v=\mathbf u+\mathbf at\) and \(\mathbf r=\mathbf r_0+\mathbf ut+\tfrac12\mathbf at^2\) component by component.</p>`,
        },
      ],
      example: {
        prompt: html`A car travels at \(8\ \mathrm{m\,s^{-1}}\) and accelerates uniformly at \(2\ \mathrm{m\,s^{-2}}\) for \(5\) s. Find its final speed and the distance covered.`,
        steps: [
          html`\(u=8\), \(a=2\), \(t=5\).`,
          html`\(v=u+at=8+10=18\ \mathrm{m\,s^{-1}}\).`,
          html`\(s=ut+\tfrac12at^2=40+25=65\) m (check: \(\tfrac12(8+18)\times5=65\)).`,
        ],
        answer: html`\(18\ \mathrm{m\,s^{-1}}\) and \(65\) m.`,
      },
      mistakes: [
        "Mixing the sign of g with the chosen positive direction",
        "Using SUVAT when acceleration is not constant",
        "Finding total distance from a v-t graph by adding signed areas",
      ],
      practice: [
        html`A ball is thrown up at \(14\ \mathrm{m\,s^{-1}}\). Find the maximum height and the time to return (\(g=9.8\)).`,
        html`A train decelerates uniformly from \(30\) to \(12\ \mathrm{m\,s^{-1}}\) in \(9\) s. Find the deceleration and distance.`,
        html`Sketch a \(v\)–\(t\) graph for a particle accelerating, moving at constant speed, then stopping; label areas.`,
      ],
    },
    {
      slug: "forces-and-newtons-laws",
      code: "11.3",
      title: "Forces and Newton's laws",
      summary: html`Resolving forces, equilibrium, \(F=ma\), friction \(F\le\mu R\), inclined planes, connected particles over pulleys, and moments (as in IAL M1).`,
      points: [
        html`Newton's second law: \(\mathbf F_{\text{net}}=m\mathbf a\)`,
        html`Weight \(W=mg\); normal reaction \(R\) perpendicular to the surface`,
        html`Friction: \(F\le\mu R\), \(F=\mu R\) in limiting equilibrium or when sliding`,
        html`Connected particles: same acceleration magnitude; light smooth pulley gives equal tension`,
      ],
      blocks: [
        {
          heading: "Force diagrams and resolving",
          body: html`<p>Draw all forces: weight, reaction, friction, tension, applied force. Resolve in two perpendicular directions (parallel and perpendicular to a slope if needed). On a slope of angle \(\theta\): weight components \(mg\sin\theta\) down the slope and \(mg\cos\theta\) into the slope.</p>`,
        },
        {
          heading: "Friction",
          body: html`<p>Friction opposes motion or tendency to move. First find \(R\) from perpendicular equilibrium. If the object is sliding, \(F=\mu R\). If in equilibrium and not limiting, \(F\) is found from equilibrium and is \(\le\mu R\). To check "will it move?", compare the required friction with \(\mu R\).</p>`,
        },
        {
          heading: "Connected particles",
          body: html`<p>Write \(F=ma\) for <strong>each</strong> particle in its direction of motion, with the same tension \(T\) and acceleration \(a\), then solve. Pulley over a smooth edge: tension same on both sides. If a string goes slack, treat the particles separately afterwards. Pegs and rough pulleys change the tension, so read the model.</p>`,
        },
        {
          heading: "Moments (equilibrium of rods)",
          body: html`<p>Moment \(=\text{force}\times\text{perpendicular distance}\). Equilibrium: forces balance and total moment about any point is zero. Uniform rod: weight acts at the centre. About to tilt about a support means the reaction at the other support is \(0\).</p>`,
        },
      ],
      example: {
        prompt: html`Particles of mass \(5\) kg and \(3\) kg hang on either side of a smooth light pulley. Released from rest, find the acceleration and the tension (\(g=9.8\)).`,
        steps: [
          html`For the \(5\) kg particle (down): \(5g-T=5a\). For the \(3\) kg particle (up): \(T-3g=3a\).`,
          html`Add: \(2g=8a\Rightarrow a=\dfrac g4=2.45\ \mathrm{m\,s^{-2}}\).`,
          html`\(T=3(g+a)=3(9.8+2.45)=36.75\) N.`,
          html`Check: \(5g-T=49-36.75=12.25=5\times2.45\). ✓`,
        ],
        answer: html`\(a=2.45\ \mathrm{m\,s^{-2}}\), \(T=36.75\) N.`,
      },
      mistakes: [
        "Using the same equation for both particles instead of one equation each",
        "Taking R = mg on a slope instead of mg cos(theta)",
        "Applying F = mu R when the body is in equilibrium below the limit",
      ],
      practice: [
        html`A \(10\) kg block is pulled by a horizontal \(40\) N force on rough ground, \(\mu=0.3\). Find its acceleration.`,
        html`A \(2\) kg particle on a smooth \(30^\circ\) slope is connected over a pulley to a hanging \(1\) kg mass. Find \(a\).`,
        html`A uniform \(6\) m beam of weight \(120\) N rests on supports \(1\) m from each end. Find the reactions.`,
      ],
    },
    {
      slug: "momentum-and-impulse",
      code: "11.4",
      title: "Momentum and impulse",
      summary: html`Momentum \(mv\), impulse \(I=Ft\) as change of momentum, conservation of momentum in direct collisions along a line, and coalescing particles.`,
      points: [
        html`Momentum \(=mv\) (vector); unit N s`,
        html`Impulse \(I=Ft=mv-mu\)`,
        html`Conservation: \(m_1u_1+m_2u_2=m_1v_1+m_2v_2\) (no external impulse)`,
        html`Coalescence: \(m_1u_1+m_2u_2=(m_1+m_2)v\)`,
      ],
      blocks: [
        {
          heading: "Impulse–momentum principle",
          body: html`<p>The impulse of a force equals the change in momentum, \(I=m(v-u)\), taking direction into account. A ball bouncing back from a wall has \(v\) with opposite sign to \(u\). Impulse of a variable force is the area under the force–time graph.</p>`,
        },
        {
          heading: "Conservation of momentum",
          body: html`<p>For a system with no external horizontal forces, total momentum before equals total momentum after. Fix a positive direction and use signed velocities. For each particle the impulse on A is equal and opposite to the impulse on B (Newton's third law).</p>`,
        },
        {
          heading: "Types of collision",
          body: html`<p>If particles join, they move with a common velocity \(v\). If they separate, you need one more equation (given in the question, or later by the restitution law in M2). Draw a before-and-after diagram and write the equation directly from it.</p>`,
        },
        {
          heading: "Impulses in strings and jerks",
          body: html`<p>When a string suddenly becomes taut it applies equal impulses to both particles along the string. Apply \(I=\Delta(mv)\) to each particle with the same impulse magnitude \(J\), then solve.</p>`,
        },
      ],
      example: {
        prompt: html`A \(3\) kg particle moving at \(4\ \mathrm{m\,s^{-1}}\) collides with and sticks to a \(2\) kg particle at rest. Find the common speed and the impulse on the \(2\) kg particle.`,
        steps: [
          html`\(3(4)+2(0)=5v\Rightarrow v=\dfrac{12}5=2.4\ \mathrm{m\,s^{-1}}\).`,
          html`Impulse on the \(2\) kg particle \(=2(2.4)-2(0)=4.8\) N s.`,
          html`Check on the \(3\) kg particle: \(3(2.4)-3(4)=-4.8\), equal and opposite. ✓`,
        ],
        answer: html`\(v=2.4\ \mathrm{m\,s^{-1}}\); impulse \(4.8\) N s.`,
      },
      mistakes: [
        "Ignoring direction signs when particles move in opposite directions",
        "Using impulse = m v instead of m(v - u)",
        "Applying conservation of momentum when an external impulse (e.g. a wall) acts",
      ],
      practice: [
        html`A \(0.5\) kg ball hits a wall at \(6\ \mathrm{m\,s^{-1}}\) and rebounds at \(4\ \mathrm{m\,s^{-1}}\). Find the impulse.`,
        html`A \(4\) kg particle at \(5\ \mathrm{m\,s^{-1}}\) hits a \(1\) kg particle moving opposite at \(3\ \mathrm{m\,s^{-1}}\); they coalesce. Find the speed.`,
        html`A \(1200\) kg car stops in \(4\) s from \(20\ \mathrm{m\,s^{-1}}\). Find the average braking force.`,
      ],
    },
  ],
};
