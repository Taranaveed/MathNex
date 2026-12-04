const html = String.raw;

module.exports = {
  slug: "further-pure-2",
  number: "06",
  code: "FP2",
  title: "Further Pure 2",
  tone: "ember",
  status: "ready",
  summary:
    "Edexcel IAL WFM02: modulus-argument form and de Moivre's theorem, roots of unity and loci, polar coordinates, and hyperbolic functions.",
  topics: [
    {
      slug: "de-moivres-theorem",
      code: "6.1",
      title: "Modulus–argument form and de Moivre's theorem",
      summary: html`Writing \(z=r(\cos\theta+i\sin\theta)\), multiplying and dividing in polar form, powers by de Moivre, and multiple-angle identities.`,
      points: [
        html`\(z=r(\cos\theta+i\sin\theta)=re^{i\theta}\) with \(r=|z|\), \(\theta=\arg z\)`,
        html`\(|z_1z_2|=|z_1||z_2|\), \(\arg(z_1z_2)=\arg z_1+\arg z_2\)`,
        html`\(\left|\dfrac{z_1}{z_2}\right|=\dfrac{|z_1|}{|z_2|}\), \(\arg\dfrac{z_1}{z_2}=\arg z_1-\arg z_2\)`,
        html`de Moivre: \((\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta\)`,
      ],
      blocks: [
        {
          heading: "Polar form",
          body: html`<p>Find \(r=\sqrt{x^2+y^2}\) and \(\theta\) from a sketch. Give the argument in the principal range \(-\pi&lt;\theta\le\pi\) unless told otherwise. Multiplication multiplies moduli and adds arguments, a spiral-and-rotation in the Argand diagram.</p>`,
        },
        {
          heading: "Powers",
          body: html`<p>\(z^n=r^n(\cos n\theta+i\sin n\theta)\). Convert to polar form first, apply the theorem, then (if asked) return to Cartesian form. Works for any integer \(n\), including negative.</p>`,
        },
        {
          heading: "Multiple-angle identities",
          body: html`<p>Expand \((\cos\theta+i\sin\theta)^n\) with the binomial theorem and equate real and imaginary parts to get \(\cos n\theta\) and \(\sin n\theta\) in terms of powers of \(\cos\theta,\sin\theta\). With \(z=\cos\theta+i\sin\theta\): \(z^n+z^{-n}=2\cos n\theta\) and \(z^n-z^{-n}=2i\sin n\theta\), used for expressing \(\cos^n\theta\) as sums of multiple angles.</p>`,
        },
      ],
      example: {
        prompt: html`Use de Moivre's theorem to evaluate \((1+i)^8\).`,
        steps: [
          html`\(|1+i|=\sqrt2\), \(\arg(1+i)=\dfrac\pi4\), so \(1+i=\sqrt2\left(\cos\dfrac\pi4+i\sin\dfrac\pi4\right)\).`,
          html`\((1+i)^8=(\sqrt2)^8\left(\cos2\pi+i\sin2\pi\right)\).`,
          html`\((\sqrt2)^8=16\); \(\cos2\pi=1\), \(\sin2\pi=0\).`,
        ],
        answer: html`\((1+i)^8=16\).`,
      },
      mistakes: [
        "Raising only the modulus to the power and forgetting to multiply the argument",
        "Giving the argument outside the stated range or in the wrong quadrant",
        "Applying de Moivre's theorem when the modulus is not 1 without raising r to the power n",
      ],
      practice: [
        html`Write \(-1+\sqrt3i\) in modulus-argument form and find its cube.`,
        html`Express \(\cos3\theta\) in terms of \(\cos\theta\) using de Moivre.`,
        html`Express \(\sin^4\theta\) in terms of \(\cos2\theta\) and \(\cos4\theta\).`,
      ],
    },
    {
      slug: "roots-of-unity-and-loci",
      code: "6.2",
      title: "Roots of complex numbers and loci",
      summary: html`The \(n\)th roots of complex numbers (including unity), their geometry, and loci such as circles, perpendicular bisectors and half-lines in the Argand diagram.`,
      points: [
        html`\(z^n=r(\cos\theta+i\sin\theta)\Rightarrow z=r^{1/n}\left(\cos\dfrac{\theta+2k\pi}n+i\sin\dfrac{\theta+2k\pi}n\right)\)`,
        html`The \(n\) roots lie on a circle and are equally spaced by \(\dfrac{2\pi}n\)`,
        html`\(|z-a|=r\): circle with centre \(a\), radius \(r\)`,
        html`\(|z-a|=|z-b|\): perpendicular bisector; \(\arg(z-a)=\theta\): half-line from \(a\)`,
      ],
      blocks: [
        {
          heading: "Finding roots",
          body: html`<p>Write the number in polar form with general argument \(\theta+2k\pi\). Take the \(n\)th root of the modulus and divide the argument by \(n\). Use \(k=0,1,\dots,n-1\) (distinct values). Roots of unity: \(e^{2k\pi i/n}\) with sum zero.</p>`,
        },
        {
          heading: "Geometry of roots",
          body: html`<p>The roots form a regular \(n\)-gon centred on the origin. Their sum is \(0\) (the coefficient of \(z^{n-1}\) in \(z^n=c\) is zero). Complex conjugate pairs are mirror images in the real axis when the number is real.</p>`,
        },
        {
          heading: "Loci",
          body: html`<p>\(|z-(a+bi)|=r\): circle centre \((a,b)\), radius \(r\). \(|z-a|=|z-b|\): perpendicular bisector of the line joining \(a\) and \(b\). \(\arg(z-a)=\alpha\): half-line from \(a\) at angle \(\alpha\) (not including \(a\)). Use inequalities for shaded regions.</p>`,
        },
      ],
      example: {
        prompt: html`Solve \(z^3=8\) and plot the roots.`,
        steps: [
          html`\(8=8(\cos0+i\sin0)\), so \(z=2\left(\cos\dfrac{2k\pi}3+i\sin\dfrac{2k\pi}3\right)\), \(k=0,1,2\).`,
          html`\(k=0\): \(z=2\). \(k=1\): \(z=2\left(-\tfrac12+\tfrac{\sqrt3}2i\right)=-1+\sqrt3i\).`,
          html`\(k=2\): \(z=-1-\sqrt3i\).`,
          html`The roots form an equilateral triangle on the circle \(|z|=2\).`,
        ],
        answer: html`\(z=2,\;-1+\sqrt3i,\;-1-\sqrt3i\).`,
      },
      mistakes: [
        "Using only one root when the question asks for all n roots",
        "Mislabeling a circle locus because of sign error in the centre",
        "Drawing a full line instead of a half-line for an argument locus",
      ],
      practice: [
        html`Solve \(z^4=-16\).`,
        html`Sketch \(|z-2-i|=2\) and shade \(|z-2-i|\le2\).`,
        html`Describe the locus \(|z-1|=|z+3i|\).`,
      ],
    },
    {
      slug: "polar-coordinates",
      code: "6.3",
      title: "Polar coordinates",
      summary: html`Polar curves \(r=f(\theta)\), conversion to Cartesian form, sketching standard curves, and area enclosed by a polar curve.`,
      points: [
        html`\(x=r\cos\theta\), \(y=r\sin\theta\); \(r^2=x^2+y^2\), \(\tan\theta=\dfrac yx\)`,
        html`Area \(=\dfrac12\int_\alpha^\beta r^2\,d\theta\)`,
        html`Standard curves: cardioid, rose \(r=a\cos n\theta\), spiral, circle \(r=a\)`,
        html`Tangent parallel to the initial line when \(\dfrac{d}{d\theta}(r\sin\theta)=0\)`,
      ],
      blocks: [
        {
          heading: "Converting",
          body: html`<p>Substitute \(x=r\cos\theta\), \(y=r\sin\theta\) and simplify using \(\cos^2\theta+\sin^2\theta=1\). Multiplying the polar equation by \(r\) often helps: \(r=2\cos\theta\Rightarrow r^2=2r\cos\theta\Rightarrow x^2+y^2=2x\).</p>`,
        },
        {
          heading: "Sketching",
          body: html`<p>Make a table of \((\theta,r)\), note where \(r=0\) (curve passes through the pole), symmetry (\(r(-\theta)=r(\theta)\) gives symmetry in the initial line) and the maximum \(r\). Negative \(r\) means the point is plotted in the opposite direction.</p>`,
        },
        {
          heading: "Area",
          body: html`<p>The sector formula \(\tfrac12r^2d\theta\) sums the thin sectors. Choose limits for one loop (where \(r\ge0\)) and use symmetry to halve the integral. Use \(\cos^2\theta=\tfrac12(1+\cos2\theta)\) to integrate.</p>`,
        },
      ],
      example: {
        prompt: html`Find the area enclosed by the cardioid \(r=1+\cos\theta\), \(0\le\theta\le2\pi\).`,
        steps: [
          html`Area \(=\dfrac12\int_0^{2\pi}(1+\cos\theta)^2\,d\theta\).`,
          html`\((1+\cos\theta)^2=1+2\cos\theta+\cos^2\theta=\tfrac32+2\cos\theta+\tfrac12\cos2\theta\).`,
          html`\(\dfrac12\left[\tfrac32\theta+2\sin\theta+\tfrac14\sin2\theta\right]_0^{2\pi}=\dfrac12\times3\pi\).`,
        ],
        answer: html`Area \(=\dfrac{3\pi}2\).`,
      },
      mistakes: [
        "Forgetting the one half in the area formula",
        "Integrating r instead of r squared",
        "Using limits that trace part of the curve twice or miss a loop",
      ],
      practice: [
        html`Convert \(r=4\sin\theta\) into Cartesian form.`,
        html`Sketch \(r=2\cos2\theta\) and find the area of one petal.`,
        html`Find the area of the region bounded by \(r=a\theta\), \(0\le\theta\le\pi\).`,
      ],
    },
    {
      slug: "hyperbolic-functions",
      code: "6.4",
      title: "Hyperbolic functions",
      summary: html`Definitions of \(\sinh\), \(\cosh\), \(\tanh\), identities, inverse functions as logarithms, calculus and equations.`,
      points: [
        html`\(\sinh x=\dfrac{e^x-e^{-x}}2\), \(\cosh x=\dfrac{e^x+e^{-x}}2\), \(\tanh x=\dfrac{\sinh x}{\cosh x}\)`,
        html`\(\cosh^2x-\sinh^2x=1\); \(\sinh2x=2\sinh x\cosh x\)`,
        html`\(\mathrm{arsinh}\,x=\ln\left(x+\sqrt{x^2+1}\right)\), \(\mathrm{arcosh}\,x=\ln\left(x+\sqrt{x^2-1}\right)\)`,
        html`\(\dfrac{d}{dx}\sinh x=\cosh x\), \(\dfrac{d}{dx}\cosh x=\sinh x\), \(\dfrac d{dx}\tanh x=\mathrm{sech}^2x\)`,
      ],
      blocks: [
        {
          heading: "Definitions and identities",
          body: html`<p>Identities mirror trigonometric ones with sign changes (Osborn's rule): replace \(\sin^2\) terms (products of two sines) by \(\sinh^2\) and change their sign. Prove identities from the exponential definitions when asked.</p>`,
        },
        {
          heading: "Inverse functions",
          body: html`<p>Derive inverses by solving \(y=\sinh x\) as a quadratic in \(e^x\). Results involve natural logs, so equations can be solved exactly: \(\cosh x=k\Rightarrow x=\pm\ln\left(k+\sqrt{k^2-1}\right)\) for \(k\ge1\).</p>`,
        },
        {
          heading: "Calculus",
          body: html`<p>Derivatives as above; integrals \(\int\sinh x\,dx=\cosh x\), \(\int\cosh x\,dx=\sinh x\), \(\int\dfrac{dx}{\sqrt{x^2+a^2}}=\mathrm{arsinh}\dfrac xa\), \(\int\dfrac{dx}{\sqrt{x^2-a^2}}=\mathrm{arcosh}\dfrac xa\). Use hyperbolic substitutions for these standard forms.</p>`,
        },
      ],
      example: {
        prompt: html`Solve \(\cosh x=\dfrac53\).`,
        steps: [
          html`\(x=\pm\ln\left(\dfrac53+\sqrt{\dfrac{25}9-1}\right)\).`,
          html`\(\sqrt{\dfrac{16}9}=\dfrac43\), so \(x=\pm\ln\left(\dfrac53+\dfrac43\right)=\pm\ln3\).`,
          html`Check: \(\cosh(\ln3)=\dfrac{3+\tfrac13}2=\dfrac53\). ✓`,
        ],
        answer: html`\(x=\pm\ln3\).`,
      },
      mistakes: [
        "Using cosh squared plus sinh squared equals 1 (the sign is a minus)",
        "Giving only the positive solution of a cosh equation",
        "Forgetting that the derivative of cosh x is +sinh x (no minus sign)",
      ],
      practice: [
        html`Prove \(\cosh2x=1+2\sinh^2x\).`,
        html`Solve \(2\sinh x=3\) in logarithmic form.`,
        html`Differentiate \(y=x\sinh2x\) and integrate \(\int_0^1\cosh^2x\,dx\).`,
      ],
    },
  ],
};
