import type { Chapter } from '../../types/curriculum';

export const ch11: Chapter = {
  id: 11,
  title: 'Integralrechnung II',
  subtitle: 'Unbestimmtes Integral, Arkusfunktionen, partielle Integration und Substitutionsregel',
  pageRange: '138–147',
  guidingIdeas: [
    'Das unbestimmte Integral kehrt das Ableiten um und fasst alle Stammfunktionen einer Funktion auf einem Intervall in der Form $F + C$ zusammen.',
    'Die Umkehrung von Ableitungsregeln liefert Integrationsregeln: Produktregel $\\to$ partielle Integration, Kettenregel $\\to$ Substitutionsregel.',
  ],
  sections: [
    {
      id: '11.1',
      chapterId: 11,
      title: 'Das unbestimmte Integral',
      pageRange: '138–142',
      summary: String.raw`Menge aller Stammfunktionen, Arkusfunktionen ($\arcsin$, $\arccos$, $\arctan$) und deren Integrale, Linearität, nicht-elementare Stammfunktionen sowie gliedweise Integration von Potenzreihen.`,
      learningGoals: [
        'Die Bedeutung des unbestimmten Integrals und der Integrationskonstante $C$ sicher verwenden.',
        String.raw`Die Arkusfunktionen samt Definitions-/Wertebereichen und den Integralen von $\frac{1}{1+x^2}$ und $\frac{1}{\sqrt{1-x^2}}$ kennen.`,
        'Potenzreihen gliedweise integrieren, um nicht-elementare Stammfunktionen anzugeben.',
      ],
      keyConcepts: [
        { id: 'c11-1-unbestimmt', label: String.raw`Unbestimmtes Integral $\int f(x)\,\mathrm{d}x = F + C$` },
        { id: 'c11-1-arkus', label: String.raw`Arkusfunktionen $\arcsin, \arccos, \arctan$` },
        { id: 'c11-1-linear', label: 'Linearität des unbestimmten Integrals' },
        { id: 'c11-1-potenzreihe', label: 'Gliedweise Integration von Potenzreihen' },
      ],
      estimatedMinutes: 30,
      blocks: [
        {
          id: 'b11-1-1',
          type: 'definition',
          number: '11.1.1',
          title: 'Unbestimmtes Integral',
          scriptPage: '138',
          content: String.raw`Sei $f : I \to \mathbb{R}$ eine Funktion auf einem Intervall $I \subset \mathbb{R}$, die eine Stammfunktion besitzt. Das **unbestimmte Integral** von $f$ ist die Menge aller Stammfunktionen von $f$:
$$\int f := \int f(x)\,\mathrm{d}x := \{F \mid F \text{ ist Stammfunktion von } f\}.$$
Ist $F$ eine Stammfunktion von $f$, schreiben wir kurz $\int f = F + C$ (für $C \in \mathbb{R}$).`,
        },
        {
          id: 'b11-1-2',
          type: 'example',
          number: '11.1.2',
          title: 'Beispiele zum unbestimmten Integral',
          scriptPage: '139',
          content: String.raw`Durch Ableiten der rechten Seite prüft man leicht nach:
- $\int 2x\,\mathrm{d}x = x^2 + C$,
- $\int \sin x \cos x\,\mathrm{d}x = \frac{1}{2} \sin^2 x + C$,
- $\int \left(\frac{1}{x} + 2e^{2x}\right)\mathrm{d}x = \log|x| + e^{2x} + C$ auf $(-\infty, 0)$ bzw. $(0, \infty)$.`,
        },
        {
          id: 'b11-1-3',
          type: 'definition',
          number: '11.1.3',
          title: 'Arkusfunktionen',
          scriptPage: '139',
          content: String.raw`Um die periodischen Winkelfunktionen umzukehren, schränkt man ihre Definitionsbereiche geeignet ein:
- **Arkussinus** $\arcsin : [-1, 1] \to \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ ist die Umkehrfunktion von $\sin : \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \to [-1, 1]$.
- **Arkuskosinus** $\arccos : [-1, 1] \to [0, \pi]$ ist die Umkehrfunktion von $\cos : [0, \pi] \to [-1, 1]$.
- **Arkustangens** $\arctan : \mathbb{R} \to \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ ist die Umkehrfunktion von $\tan : \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \to \mathbb{R}$.`,
          tags: ['arkusfunktionen', 'umkehrfunktion'],
        },
        {
          id: 'b11-1-4',
          type: 'proposition',
          number: '11.1.4',
          title: String.raw`Integrale auf $\arctan$ und $\arcsin$`,
          scriptPage: '139–140',
          content: String.raw`- $\displaystyle\int \frac{1}{1 + x^2}\,\mathrm{d}x = \arctan x + C$ auf $\mathbb{R}$,
- $\displaystyle\int \frac{1}{\sqrt{1 - x^2}}\,\mathrm{d}x = \arcsin x + C$ auf $(-1, 1)$.`,
          proof: String.raw`Beides folgt aus dem Satz zur Ableitung der Umkehrfunktion (Satz 7.2.8):
- Mit $\tan' x = 1 + \tan^2 x$ gilt:
$$\arctan' x = \frac{1}{\tan'(\arctan x)} = \frac{1}{1 + (\tan(\arctan x))^2} = \frac{1}{1 + x^2}.$$
- Für $y = \arcsin x$ mit $-1 < x < 1$ ist $\cos y > 0$, also $\cos y = \sqrt{1 - \sin^2 y}$. Damit:
$$\arcsin' x = \frac{1}{\cos(\arcsin x)} = \frac{1}{\sqrt{1 - (\sin(\arcsin x))^2}} = \frac{1}{\sqrt{1 - x^2}}.$$`,
        },
        {
          id: 'b11-1-5',
          type: 'proposition',
          number: '11.1.5',
          title: 'Linearität des unbestimmten Integrals',
          scriptPage: '140',
          content: String.raw`Besitzen $f, g : I \to \mathbb{R}$ Stammfunktionen und sind $c, d \in \mathbb{R}$, so gilt:
$$\int (c f(x) + d g(x))\,\mathrm{d}x = c \int f(x)\,\mathrm{d}x + d \int g(x)\,\mathrm{d}x + C.$$`,
          proof: String.raw`Sind $F$ und $G$ Stammfunktionen von $f$ bzw. $g$, gilt $(cF + dG)' = cF' + dG' = cf + dg$.`,
        },
        {
          id: 'b11-1-remark',
          type: 'remark',
          title: 'Grenzen des elementaren Integrierens',
          scriptPage: '141',
          content: String.raw`„Ableiten ist ein Handwerk, Integrieren eine Kunst.“ Es gibt elementare Funktionen (z. B. $e^{-x^2}$, $\frac{1}{\log x}$, $\sin(x^2)$), die **keine elementare Stammfunktion** besitzen. Für solche Fälle helfen Potenzreihen oder numerische Integration.`,
        },
        {
          id: 'b11-1-6',
          type: 'theorem',
          number: '11.1.6',
          title: 'Integration von Potenzreihen',
          scriptPage: '141',
          content: String.raw`Sei $f(x) = \sum_{n=0}^{\infty} a_n (x - x_0)^n$ eine Potenzreihe mit Konvergenzradius $R > 0$. Dann hat auch
$$\sum_{n=0}^{\infty} \frac{a_n}{n + 1} (x - x_0)^{n+1} = \sum_{n=1}^{\infty} \frac{a_{n-1}}{n} (x - x_0)^n$$
den Konvergenzradius $R$ und ist für $|x - x_0| < R$ eine Stammfunktion von $f$. Potenzreihen dürfen also **gliedweise integriert** werden.`,
        },
        {
          id: 'b11-1-7',
          type: 'example',
          number: '11.1.7',
          title: String.raw`Stammfunktion von $\sin(x^2)$ als Potenzreihe`,
          scriptPage: '141–142',
          content: String.raw`Aus $\sin y = y - \frac{y^3}{3!} + \frac{y^5}{5!} - \dots$ folgt $\sin(x^2) = x^2 - \frac{x^6}{3!} + \frac{x^{10}}{5!} - \dots$ und durch gliedweises Integrieren:
$$\int \sin(x^2)\,\mathrm{d}x = \frac{x^3}{3} - \frac{x^7}{7 \cdot 3!} + \frac{x^{11}}{11 \cdot 5!} - \dots + C \quad (x \in \mathbb{R}).$$`,
        },
      ],
    },
    {
      id: '11.2',
      chapterId: 11,
      title: 'Partielle Integration',
      pageRange: '142–143',
      summary: 'Umkehrung der Produktregel für unbestimmte und bestimmte Integrale samt Standardbeispielen ($x e^x$, $x \\sin x$, $\\log x$, $\\sin^2 \\alpha$).',
      learningGoals: [
        'Die Formel für partielle Integration aus der Produktregel herleiten.',
        'Faktoren $u\'$ und $v$ geschickt wählen (z. B. $1 \\cdot \\log x$ oder Ableiten des Polynomfaktors).',
        'Den Trick des Zurückführens auf dasselbe Integral (wie bei $\\int \\sin^2\\alpha\\,\\mathrm{d}\\alpha$) anwenden.',
      ],
      keyConcepts: [
        { id: 'c11-2-formel', label: String.raw`$\int u'v = uv - \int uv'$` },
        { id: 'c11-2-wahl', label: String.raw`Strategie zur Wahl von $u'$ und $v$` },
        { id: 'c11-2-log', label: String.raw`Trick $1 \cdot \log x$` },
      ],
      estimatedMinutes: 25,
      blocks: [
        {
          id: 'b11-2-1',
          type: 'theorem',
          number: '11.2.1',
          title: 'Partielle Integration',
          scriptPage: '142',
          content: String.raw`Sind $u, v : I \to \mathbb{R}$ differenzierbare Funktionen mit stetiger Ableitung und $a, b \in I$, so gilt:
$$\int u'v = uv - \int uv' + C \quad \text{und} \quad \int_a^b u'v = [uv]_a^b - \int_a^b uv'.$$`,
          proof: String.raw`Da $uv'$ stetig ist, besitzt $uv'$ eine Stammfunktion $F$. Mit der Produktregel folgt:
$$(uv - F)' = u'v + uv' - uv' = u'v.$$
Für das bestimmte Integral ergibt der Hauptsatz auf $(uv)' = u'v + uv'$:
$$\int_a^b u'v + \int_a^b uv' = \int_a^b (u'v + uv') = [uv]_a^b.$$`,
          tags: ['partielle integration', 'produktregel'],
        },
        {
          id: 'b11-2-2',
          type: 'example',
          number: '11.2.2 & 11.2.3',
          title: String.raw`Standardfälle $\int_0^1 e^x x\,\mathrm{d}x$ und $\int_0^\pi x\sin x\,\mathrm{d}x$`,
          scriptPage: '142–143',
          content: String.raw`- **Bsp. 11.2.2:** Mit $u'(x) = e^x$, $v(x) = x$ (also $u(x) = e^x$, $v'(x) = 1$):
$$\int_0^1 e^x x\,\mathrm{d}x = [e^x x]_0^1 - \int_0^1 e^x \cdot 1\,\mathrm{d}x = [e^x x]_0^1 - [e^x]_0^1 = e - (e - 1) = 1.$$
- **Bsp. 11.2.3:** Mit $u'(x) = \sin x$, $v(x) = x$ (also $u(x) = -\cos x$, $v'(x) = 1$):
$$\int_0^\pi x \sin x\,\mathrm{d}x = [-x \cos x]_0^\pi + \int_0^\pi \cos x\,\mathrm{d}x = [-x\cos x]_0^\pi + [\sin x]_0^\pi = \pi.$$`,
        },
        {
          id: 'b11-2-4',
          type: 'example',
          number: '11.2.4',
          title: String.raw`Stammfunktion von $\log x$ mit Faktor $1$`,
          scriptPage: '143',
          content: String.raw`Mit $u'(x) = 1$, $v(x) = \log x$ (also $u(x) = x$, $v'(x) = \frac{1}{x}$) folgt:
$$\int \log x\,\mathrm{d}x = \int 1 \cdot \log x\,\mathrm{d}x = x \log x - \int x \cdot \frac{1}{x}\,\mathrm{d}x + C = x \log x - x + C.$$`,
        },
        {
          id: 'b11-2-5',
          type: 'example',
          number: '11.2.5',
          title: String.raw`Integral von $\sin^2 \alpha$ auf $[0, \pi]$`,
          scriptPage: '143',
          content: String.raw`Mit $u' = \sin$, $v = \sin$ ($u = -\cos$, $v' = \cos$) und $\cos^2\alpha = 1 - \sin^2\alpha$:
$$\int_0^\pi \sin^2\alpha\,\mathrm{d}\alpha = [-\cos\alpha\sin\alpha]_0^\pi + \int_0^\pi \cos^2\alpha\,\mathrm{d}\alpha = \int_0^\pi (1 - \sin^2\alpha)\,\mathrm{d}\alpha = \pi - \int_0^\pi \sin^2\alpha\,\mathrm{d}\alpha.$$
Addiert man $\int_0^\pi \sin^2\alpha\,\mathrm{d}\alpha$ auf beiden Seiten und teilt durch $2$, erhält man:
$$\int_0^\pi \sin^2\alpha\,\mathrm{d}\alpha = \frac{\pi}{2}.$$`,
        },
        {
          id: 'b11-2-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Falsche Rollenverteilung & Vorzeichen',
          scriptPage: '142–143',
          content: String.raw`- Wählt man bei $\int x e^x\,\mathrm{d}x$ umgekehrt $u' = x$ und $v = e^x$, erhält man $\frac{1}{2}x^2 e^x$ im neuen Integral — es wird komplizierter statt einfacher!
- Bei bestimmten Integralen die Grenzen auch an den Randterm $[uv]_a^b$ setzen und das Minuszeichen vor $\int uv'$ beachten.`,
        },
      ],
    },
    {
      id: '11.3',
      chapterId: 11,
      title: 'Substitutionsregel',
      pageRange: '143–146',
      summary: 'Umkehrung der Kettenregel in zwei praktischen Verfahren ($y = s(x)$ und $x = s(y)$) inkl. Mitsubstitution der Integrationsgrenzen.',
      learningGoals: [
        'Die Substitutionsregel aus der Kettenregel herleiten und beweisen.',
        'Das erste Verfahren ($y = s(x)$) auf Integrale vom Typ $f(s(x))s\'(x)$ anwenden.',
        'Das zweite Verfahren ($x = s(y)$) mit Umkehrfunktion anwenden und Integrationsgrenzen korrekt mitsubstituieren.',
      ],
      keyConcepts: [
        { id: 'c11-3-satz', label: String.raw`Substitutionsregel (Satz 11.3.1)` },
        { id: 'c11-3-verfahren1', label: String.raw`1. Verfahren: $y = s(x)$, $\mathrm{d}y = s'(x)\,\mathrm{d}x$` },
        { id: 'c11-3-verfahren2', label: String.raw`2. Verfahren: $x = s(y)$, $\mathrm{d}x = s'(y)\,\mathrm{d}y$` },
        { id: 'c11-3-grenzen', label: 'Mitsubstitution der Integrationsgrenzen' },
      ],
      estimatedMinutes: 35,
      blocks: [
        {
          id: 'b11-3-1',
          type: 'theorem',
          number: '11.3.1',
          title: 'Substitutionsregel',
          scriptPage: '143–144',
          content: String.raw`Seien $I, I'$ Intervalle, $s : I \to I'$ differenzierbar mit stetiger Ableitung $s' : I \to \mathbb{R}$, $f : I' \to \mathbb{R}$ stetig und $F$ eine Stammfunktion von $f$. Dann gilt:
$$\int f(s(x))\, s'(x)\,\mathrm{d}x = F(s(x)) + C.$$
Für $a, b \in I$ gilt außerdem:
$$\int_a^b f(s(x))\, s'(x)\,\mathrm{d}x = \int_{s(a)}^{s(b)} f(y)\,\mathrm{d}y.$$`,
          proof: String.raw`Nach Kettenregel und $F' = f$ gilt $(F(s(x)))' = F'(s(x))\,s'(x) = f(s(x))\,s'(x)$, also ist $F(s(x))$ eine Stammfunktion. Mit dem Hauptsatz folgt:
$$\int_a^b f(s(x))\,s'(x)\,\mathrm{d}x = [F(s(x))]_a^b = [F(y)]_{s(a)}^{s(b)} = \int_{s(a)}^{s(b)} f(y)\,\mathrm{d}y.$$`,
          tags: ['substitution', 'kettenregel'],
        },
        {
          id: 'b11-3-2',
          type: 'corollary',
          number: '11.3.3',
          title: 'Erstes Verfahren zur Substitutionsregel ($y = s(x)$)',
          scriptPage: '144',
          content: String.raw`Ziel: Bestimme $\int f(s(x))\,s'(x)\,\mathrm{d}x$ durch Ersetzen eines „störenden“ Terms $s(x)$:
1. Substituiere formal $y = s(x)$ und $\mathrm{d}y = s'(x)\,\mathrm{d}x$.
2. Eliminiere $x$ vollständig (kommt $x$ noch vor, funktioniert die Substitution nicht!).
3. Berechne $\int f(y)\,\mathrm{d}y$.
4. **Unbestimmtes Integral:** Rücksubstitution $y = s(x)$. **Bestimmtes Integral:** Stattdessen Grenzen $a, b$ durch $s(a), s(b)$ ersetzen!`,
        },
        {
          id: 'b11-3-3',
          type: 'example',
          number: '11.3.4–11.3.7',
          title: 'Beispiele zum ersten Verfahren',
          scriptPage: '144–145',
          content: String.raw`- **Bsp. 11.3.4:** $\int (2 - 3x)^4\,\mathrm{d}x$ mit $y = 2 - 3x$, $\mathrm{d}x = -\frac{1}{3}\mathrm{d}y$:
$$\int y^4\!\left(-\frac{1}{3}\right)\mathrm{d}y = -\frac{1}{15} y^5 + C = -\frac{1}{15}(2 - 3x)^5 + C.$$
- **Bsp. 11.3.5:** $\int x e^{-\frac{1}{2}x^2}\,\mathrm{d}x$ mit $y = -\frac{1}{2}x^2$, $x\,\mathrm{d}x = -\mathrm{d}y$:
$$\int -e^y\,\mathrm{d}y = -e^y + C = -e^{-\frac{1}{2}x^2} + C.$$
- **Bsp. 11.3.6:** $\int \sin x \cos x\,\mathrm{d}x$ mit $y = \sin x$, $\mathrm{d}y = \cos x\,\mathrm{d}x$:
$$\int y\,\mathrm{d}y = \frac{1}{2}y^2 + C = \frac{1}{2}\sin^2 x + C.$$
- **Bsp. 11.3.7 (bestimmt):** $\int_0^{\pi/2} (1 + \sin x)\cos x\,\mathrm{d}x$ mit $y = \sin x$, $s(0)=0$, $s(\pi/2)=1$:
$$\int_0^1 (1 + y)\,\mathrm{d}y = \left[y + \frac{y^2}{2}\right]_0^1 = \frac{3}{2}.$$`,
        },
        {
          id: 'b11-3-4',
          type: 'corollary',
          number: '11.3.8',
          title: 'Zweites Verfahren zur Substitutionsregel ($x = s(y)$)',
          scriptPage: '145–146',
          content: String.raw`Ziel: Bestimme $\int f(x)\,\mathrm{d}x$ durch Ersetzen von $x = s(y)$, falls $s$ umkehrbar ist:
1. Substituiere $x = s(y)$ und $\mathrm{d}x = s'(y)\,\mathrm{d}y$.
2. Berechne $\int f(s(y))\,s'(y)\,\mathrm{d}y$.
3. Rücksubstitution $y = s^{-1}(x)$ (oder beim bestimmten Integral Grenzen durch $s^{-1}(a), s^{-1}(b)$ ersetzen).`,
        },
        {
          id: 'b11-3-5',
          type: 'example',
          number: '11.3.9',
          title: String.raw`Trigonometrische Substitution für $\int \frac{1}{\sqrt{1 - x^2}}\,\mathrm{d}x$`,
          scriptPage: '146',
          content: String.raw`Für $|x| < 1$ substituiere $x = s(y) := \sin y$ ($y = \arcsin x \in (-\frac{\pi}{2}, \frac{\pi}{2})$) mit $\mathrm{d}x = \cos y\,\mathrm{d}y$. Da dort $\cos y > 0$, gilt $\sqrt{1 - \sin^2 y} = \sqrt{\cos^2 y} = \cos y$, also:
$$\int \frac{1}{\sqrt{1 - x^2}}\,\mathrm{d}x = \int \frac{\cos y}{\sqrt{\cos^2 y}}\,\mathrm{d}y = \int 1\,\mathrm{d}y = y + C = \arcsin x + C.$$`,
        },
        {
          id: 'b11-3-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Alte Grenzen stehen lassen',
          scriptPage: '144–145',
          content: String.raw`Der häufigste Fehler beim bestimmten Integral (Bem. 11.3.2): Entweder **Grenzen mitsubstituieren** ($s(a), s(b)$ bzw. $s^{-1}(a), s^{-1}(b)$) und **nicht** rücksubstituieren — **oder** nach dem Bilden der Stammfunktion erst rücksubstituieren und dann die **alten** Grenzen $a, b$ einsetzen. Beides mischen führt zu falschen Zahlen!`,
          tags: ['klausurfalle', 'grenzen'],
        },
      ],
    },
    {
      id: '11.4',
      chapterId: 11,
      title: 'Anwendung des Integrals',
      pageRange: '146–147',
      labId: 'integral-step',
      summary: String.raw`Exakte Berechnung des Flächeninhalts einer Kreisscheibe $A_r = \pi r^2$ über die obere Halbkreisscheibe und Polarkoordinaten-Substitution.`,
      learningGoals: [
        'Den Flächeninhalt des Kreises als bestimmtes Integral formulieren.',
        'Die Substitution $x = r\cos\alpha$ inkl. Grenzen und Vorzeichen korrekt durchführen.',
      ],
      keyConcepts: [
        { id: 'c11-4-kreis', label: String.raw`Kreisfläche $A_r = 2\int_{-r}^r \sqrt{r^2 - x^2}\,\mathrm{d}x = \pi r^2$` },
        { id: 'c11-4-polarsub', label: String.raw`Substitution $x = r\cos\alpha$ mit $\alpha \in [0,\pi]$` },
      ],
      estimatedMinutes: 20,
      blocks: [
        {
          id: 'b11-4-1',
          type: 'theorem',
          number: '11.4.1',
          title: 'Flächeninhalt einer Kreisscheibe',
          scriptPage: '146–147',
          labId: 'integral-step',
          content: String.raw`Eine Kreisscheibe mit Radius $r > 0$ besitzt den Flächeninhalt
$$A_r = \pi r^2.$$`,
          proof: String.raw`Aus Symmetriegründen betrachtet man die obere Halbkreisscheibe $H_r = \{(x, y) \in \mathbb{R}^2 \mid x^2 + y^2 \le r^2,\; y \ge 0\}$, deren oberer Rand der Graph von $x \mapsto \sqrt{r^2 - x^2}$ auf $[-r, r]$ ist. Daher:
$$A_r = 2 \int_{-r}^{r} \sqrt{r^2 - x^2}\,\mathrm{d}x.$$
Mit der Substitution $x = s(\alpha) := r \cos \alpha$ für $\alpha \in [0, \pi]$ gilt $\mathrm{d}x = -r \sin\alpha\,\mathrm{d}\alpha$, $s^{-1}(-r) = \pi$ und $s^{-1}(r) = 0$. Da auf $[0, \pi]$ stets $\sin\alpha \ge 0$ ist, folgt $\sqrt{1 - \cos^2\alpha} = \sin\alpha$:
$$\begin{aligned}
A_r &= -2r \int_{\pi}^{0} \sqrt{r^2 - r^2 \cos^2\alpha}\,\sin\alpha\,\mathrm{d}\alpha \\
&= 2r^2 \int_{0}^{\pi} \sin^2\alpha\,\mathrm{d}\alpha = 2r^2 \cdot \frac{\pi}{2} = \pi r^2,
\end{aligned}$$
wobei im letzten Schritt Beispiel 11.2.5 verwendet wurde.`,
          tags: ['kreisfläche', 'substitution', 'beweis'],
        },
      ],
    },
  ],
};
