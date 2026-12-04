const html = String.raw;

module.exports = {
  slug: "mechanics-3",
  number: "13",
  code: "M3",
  title: "Mechanics 3",
  tone: "ember",
  status: "ready",
  summary:
    "Edexcel IAL WME03: further kinematics with variable acceleration, elastic strings and springs, circular motion, and simple harmonic motion.",
  topics: [
    {
      slug: "further-kinematics",
      code: "13.1",
      title: "Further kinematics and variable forces",
      summary: html`Motion in a straight line when acceleration depends on time, displacement or velocity, using \(a=\dfrac{dv}{dt}=v\dfrac{dv}{dx}\) and separable differential equations.`,
      points: [
        html`\(a=\dfrac{dv}{dt}=v\dfrac{dv}{dx}=\dfrac{d^2x}{dt^2}\)`,
        html`Force depends on \(t\), \(x\) or \(v\): write \(F=ma\) then integrate`,
        html`Separate variables and apply initial conditions`,
        html`Terminal speed: set \(a=0\) in the equation of motion`,
      ],
      blocks: [
        {
          heading: "Choosing the form of acceleration",
          body: html`<p>If \(a\) is given as a function of \(t\), use \(a=\dfrac{dv}{dt}\). If a function of \(x\), use \(a=v\dfrac{dv}{dx}\). If a function of \(v\) and you need \(v\) against \(t\), use \(\dfrac{dv}{dt}\); against \(x\), use \(v\dfrac{dv}{dx}\).</p>`,
        },
        {
          heading: "Resistive forces",
          body: html`<p>Model resistance as \(kv\) or \(kv^2\). Equation: \(m\dfrac{dv}{dt}=\text{driving force}-\text{resistance}\). Separate variables, integrate, and use the initial speed to find the constant. Logarithms and exponentials appear regularly.</p>`,
        },
        {
          heading: "Common pitfalls",
          body: html`<p>Define the positive direction so resistances have the right sign. Remember to apply limits (or a constant) after integrating. Check dimensions and sensible limits as \(t\to\infty\).</p>`,
        },
      ],
      example: {
        prompt: html`A particle has \(v=20\ \mathrm{m\,s^{-1}}\) at \(t=0\) and acceleration \(a=-0.5v\). Find \(v(t)\) and the total distance travelled.`,
        steps: [
          html`\(\dfrac{dv}{dt}=-0.5v\Rightarrow\int\dfrac{dv}{v}=-0.5\int dt\Rightarrow v=Ae^{-0.5t}\), with \(A=20\).`,
          html`\(v=20e^{-0.5t}\).`,
          html`\(x=\int_0^\infty20e^{-0.5t}\,dt=\left[-40e^{-0.5t}\right]_0^\infty=40\) m.`,
          html`(Alternatively \(v\dfrac{dv}{dx}=-0.5v\Rightarrow v=20-0.5x\), stopping at \(x=40\).)`,
        ],
        answer: html`\(v=20e^{-0.5t}\); total distance \(40\) m.`,
      },
      mistakes: [
        "Using SUVAT when acceleration is not constant",
        "Forgetting the constant of integration or substituting initial conditions incorrectly",
        "Using dv/dt when the question asks for velocity as a function of position",
      ],
      practice: [
        html`\(a=6t-4\), \(v=2\) at \(t=0\), \(x=0\) at \(t=0\). Find \(v\) and \(x\) at \(t=3\).`,
        html`\(m\,\dfrac{dv}{dt}=-kv^2\) with \(v=U\) at \(t=0\). Find \(v(t)\).`,
        html`A particle has \(a=-\dfrac{k}{x^2}\). Express \(v^2\) as a function of \(x\) if \(v=0\) at \(x=a\).`,
      ],
    },
    {
      slug: "elastic-strings-and-springs",
      code: "13.2",
      title: "Elastic strings and springs",
      summary: html`Hooke's law, elastic potential energy, and energy methods for particles attached to elastic strings and springs (horizontal and vertical).`,
      points: [
        html`Hooke's law: \(T=\dfrac{\lambda x}{l}\) (\(\lambda\) = modulus, \(l\) = natural length, \(x\) = extension)`,
        html`Elastic potential energy: \(\mathrm{EPE}=\dfrac{\lambda x^2}{2l}\)`,
        html`Equilibrium: tension (or thrust) balances other forces`,
        html`Energy: KE + GPE + EPE conserved if no friction`,
      ],
      blocks: [
        {
          heading: "Hooke's law",
          body: html`<p>The string exerts a tension only when taut (\(x&gt;0\)). A spring can also push (thrust when compressed). Identify natural length first, then the extension from the position. Equilibrium position: set \(T=mg\) (vertical) and solve for \(x\).</p>`,
        },
        {
          heading: "Energy methods",
          body: html`<p>Write total energy at two positions: \(\tfrac12mv^2+mgh+\dfrac{\lambda x^2}{2l}\). EPE is zero when the string is slack or at natural length. If friction acts, subtract the work done against friction.</p>`,
        },
        {
          heading: "Modelling checks",
          body: html`<p>Ask whether the string is still taut at the position considered; if \(x\le0\), the string is slack and EPE \(=0\). Lowest point of motion: speed \(0\). Maximum speed: acceleration \(0\) (equilibrium position).</p>`,
        },
      ],
      example: {
        prompt: html`A string of natural length \(0.8\) m and modulus \(24\) N is stretched to \(1.0\) m. Find the tension and EPE. A \(0.5\) kg particle on a smooth horizontal table is released from rest at this length; find its speed when the string reaches natural length.`,
        steps: [
          html`Extension \(x=0.2\). \(T=\dfrac{24\times0.2}{0.8}=6\) N.`,
          html`\(\mathrm{EPE}=\dfrac{24\times0.2^2}{2\times0.8}=0.6\) J.`,
          html`Energy: \(\tfrac12(0.5)v^2=0.6\Rightarrow v^2=2.4\Rightarrow v\approx1.55\ \mathrm{m\,s^{-1}}\).`,
        ],
        answer: html`\(T=6\) N, EPE \(=0.6\) J, \(v\approx1.55\ \mathrm{m\,s^{-1}}\).`,
      },
      mistakes: [
        "Using the total length instead of the extension in Hooke's law",
        "Using EPE = lambda x^2 / l instead of with factor 2 in denominator",
        "Counting EPE when the string is slack",
      ],
      practice: [
        html`A spring of natural length \(0.5\) m and \(\lambda=20\) N hangs with a \(1\) kg mass in equilibrium. Find the extension.`,
        html`A \(2\) kg mass on a string (\(l=1\), \(\lambda=40\)) is dropped from the fixed end. Find the maximum extension.`,
        html`Find the work done stretching a string (\(l=0.6\), \(\lambda=18\)) from \(0.7\) to \(0.9\) m.`,
      ],
    },
    {
      slug: "circular-motion",
      code: "13.3",
      title: "Circular motion",
      summary: html`Uniform and non-uniform circular motion, angular speed, centripetal acceleration, conical pendulums, banked tracks and motion in a vertical circle.`,
      points: [
        html`\(v=r\omega\), centripetal acceleration \(a=\dfrac{v^2}{r}=r\omega^2\) toward the centre`,
        html`Resultant inward force \(=\dfrac{mv^2}{r}=mr\omega^2\)`,
        html`Vertical circle: use energy to link speeds at different heights`,
        html`Loses contact when tension or normal reaction \(=0\)`,
      ],
      blocks: [
        {
          heading: "Horizontal circles",
          body: html`<p>Resolve vertically (no vertical acceleration) and horizontally (\(F=m\dfrac{v^2}{r}\) towards the centre). Conical pendulum: \(T\cos\theta=mg\), \(T\sin\theta=mr\omega^2\), \(r=l\sin\theta\), giving \(\omega^2=\dfrac{g}{l\cos\theta}\).</p>`,
        },
        {
          heading: "Friction and banking",
          body: html`<p>On a rough turntable or flat bend, friction provides the centripetal force: \(F\le\mu mg\), so maximum speed satisfies \(\dfrac{v^2}{r}=\mu g\). On a banked track at angle \(\theta\), with no friction \(\tan\theta=\dfrac{v^2}{rg}\).</p>`,
        },
        {
          heading: "Vertical circles",
          body: html`<p>Speed changes, so use energy for \(v\) and \(F=m\dfrac{v^2}{r}\) for the radial equation. At the top of a circle on a string: \(T+mg=\dfrac{mv^2}{r}\), so the string is taut if \(v^2\ge gr\). Complete the circle if speed at the bottom satisfies \(v^2\ge5gr\).</p>`,
        },
      ],
      example: {
        prompt: html`A conical pendulum has string length \(1\) m at \(30^\circ\) to the vertical. Find the angular speed (\(g=9.8\)).`,
        steps: [
          html`\(T\cos30^\circ=mg\) and \(T\sin30^\circ=mr\omega^2\) with \(r=\sin30^\circ=0.5\).`,
          html`Divide: \(\tan30^\circ=\dfrac{r\omega^2}{g}\Rightarrow\omega^2=\dfrac{g\tan30^\circ}{0.5}\).`,
          html`\(\omega^2=\dfrac{9.8\times0.5774}{0.5}=11.32\Rightarrow\omega\approx3.36\ \mathrm{rad\,s^{-1}}\).`,
        ],
        answer: html`\(\omega\approx3.36\ \mathrm{rad\,s^{-1}}\).`,
      },
      mistakes: [
        "Including a 'centrifugal force' in the equation of motion",
        "Using the wrong radius (string length instead of horizontal radius)",
        "Using constant speed in a vertical circle",
      ],
      practice: [
        html`A \(0.2\) kg mass moves on a smooth table in a circle of radius \(0.5\) m with a string at \(4\ \mathrm{m\,s^{-1}}\). Find the tension.`,
        html`A car takes a flat bend of radius \(50\) m with \(\mu=0.5\). Find the maximum speed.`,
        html`A particle on a string of length \(l\) is given speed \(u\) at the bottom. Find the minimum \(u\) to complete the circle.`,
      ],
    },
    {
      slug: "simple-harmonic-motion",
      code: "13.4",
      title: "Simple harmonic motion",
      summary: html`The equation \(\ddot x=-\omega^2x\), solutions \(x=A\cos\omega t\) or \(A\sin\omega t\), period, speed formula, and SHM of springs and pendulums.`,
      points: [
        html`SHM: \(\ddot x=-\omega^2x\); period \(T=\dfrac{2\pi}{\omega}\)`,
        html`\(x=A\cos\omega t\) or \(x=A\sin\omega t\)`,
        html`\(v^2=\omega^2(A^2-x^2)\); max speed \(A\omega\); max acceleration \(A\omega^2\)`,
        html`Mass on a spring: \(\omega^2=\dfrac{\lambda}{ml}\)`,
      ],
      blocks: [
        {
          heading: "Showing a motion is SHM",
          body: html`<p>Take a displacement \(x\) from equilibrium, apply \(F=ma\) and show the acceleration has the form \(\ddot x=-\omega^2x\). For elastic strings, check that the string stays taut throughout the motion.</p>`,
        },
        {
          heading: "Key formulae",
          body: html`<p>Amplitude \(A\); speed zero at \(x=\pm A\); maximum speed at the centre. Time from centre to a point is found by solving the cosine or sine form. Period is independent of amplitude.</p>`,
        },
        {
          heading: "Vertical springs and strings",
          body: html`<p>Equilibrium extension \(e=\dfrac{mgl}{\lambda}\). Measure displacement from the equilibrium position; then \(m\ddot x=-\dfrac{\lambda}{l}x\), so \(\omega^2=\dfrac{\lambda}{ml}\). The string stays taut if \(A\le e\).</p>`,
        },
      ],
      example: {
        prompt: html`A particle performs SHM with period \(2\) s and amplitude \(0.4\) m. Find \(\omega\), the maximum speed, maximum acceleration, and speed when \(x=0.2\) m.`,
        steps: [
          html`\(\omega=\dfrac{2\pi}{2}=\pi\ \mathrm{rad\,s^{-1}}\).`,
          html`\(v_{\max}=A\omega=0.4\pi\approx1.26\ \mathrm{m\,s^{-1}}\); \(a_{\max}=A\omega^2=0.4\pi^2\approx3.95\ \mathrm{m\,s^{-2}}\).`,
          html`\(v^2=\pi^2(0.16-0.04)=0.12\pi^2\Rightarrow v\approx1.09\ \mathrm{m\,s^{-1}}\).`,
        ],
        answer: html`\(\omega=\pi\), \(v_{\max}\approx1.26\), \(a_{\max}\approx3.95\), \(v\approx1.09\ \mathrm{m\,s^{-1}}\).`,
      },
      mistakes: [
        "Measuring x from the natural-length position rather than equilibrium",
        "Using T = 2 pi omega instead of 2 pi over omega",
        "Applying SHM when the string goes slack",
      ],
      practice: [
        html`SHM with \(\omega=3\) and \(A=0.5\). Find speed at \(x=0.3\) and the time from centre to \(x=0.25\).`,
        html`A \(0.4\) kg mass hangs on a spring (\(l=0.5\), \(\lambda=20\)). Find the period.`,
        html`Show that a particle with \(\ddot x=-16x\) has period \(\tfrac\pi2\).`,
      ],
    },
  ],
};
