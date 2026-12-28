import type { Chapter } from '../../types/curriculum';

export const ch12: Chapter = {
  id: 12,
  title: 'Mehrdimensionale Analysis',
  subtitle: 'Normierte Räume, Folgen, Stetigkeit, Jacobi-/Hesse-Matrix, Gradientenabstieg und Taylor',
  pageRange: '148–187',
  guidingIdeas: [
    'Wir übertragen Begriffe der reellen Analysis auf mehrere Dimensionen: Abbildungen $\\boldsymbol{f} : D \\subseteq \\mathbb{R}^n \\to \\mathbb{R}^m$ beschreiben z. B. Geländeoberflächen, Raumkurven oder neuronale Netze.',
    'Die Norm übernimmt die Rolle des Betrags: Durch Ersetzen von $|x - y|$ durch $\\|\\boldsymbol{x} - \\boldsymbol{y}\\|$ übertragen sich Konvergenz und Stetigkeit fast wörtlich.',
    'Die Ableitung liefert eine lokale lineare Näherung: An die Stelle der Tangente tritt die Tangentialebene, und der Gradient weist in Richtung des steilsten Anstiegs.',
  ],
  sections: [
    {
      id: '12.1',
      chapterId: 12,
      title: 'Normierte Vektorräume',
      pageRange: '148–154',
      summary: String.raw`Verallgemeinerung des Betrags zur Norm auf Vektorräumen ($\mathbb{R}^n$ und Funktionenraum $\mathrm{B}(D)$), wichtige $p$-Normen, offene/abgeschlossene Normkugeln sowie offene, abgeschlossene und beschränkte Mengen.`,
      learningGoals: [
        'Die vier Normaxiome prüfen und Euklidische Norm, Summennorm, Maximumsnorm und Supremumsnorm berechnen.',
        'Offene und abgeschlossene Normkugeln (inkl. Einheitskreise für $p=1,2,\\infty$) geometrisch deuten.',
        'Offene, abgeschlossene und beschränkte Teilmengen in normierten Räumen unterscheiden.',
      ],
      keyConcepts: [
        { id: 'c12-1-norm', label: String.raw`Normaxiome (Definition 12.1.5)` },
        { id: 'c12-1-pnorm', label: String.raw`$\|\cdot\|_1$, $\|\cdot\|_2$, $\|\cdot\|_\infty$ und $p$-Normen` },
        { id: 'c12-1-supnorm', label: String.raw`Supremumsnorm auf $\mathrm{B}(D)$` },
        { id: 'c12-1-kugeln', label: 'Offene/abgeschlossene Kugeln & Punktmengen' },
      ],
      estimatedMinutes: 35,
      blocks: [
        {
          id: 'b12-1-2',
          type: 'notation',
          number: '12.1.2',
          title: 'Vektoren, Skalare und vektorwertige Funktionen',
          scriptPage: '150',
          content: String.raw`- Vektoren $\boldsymbol{x} \in V$ werden **fett**, Skalare $a \in \mathbb{R}$ normal geschrieben.
- Vektorwertige Funktionen $\boldsymbol{f} : D \to V$ werden **fett**, reellwertige Funktionen $f : D \to \mathbb{R}$ normal geschrieben.
- Im Zusammenhang mit Matrix-Multiplikation (von links) werden Vektoren $\boldsymbol{x} \in \mathbb{R}^n$ stets als **Spaltenvektoren** aufgefasst.`,
        },
        {
          id: 'b12-1-1',
          type: 'example',
          number: '12.1.1 & 12.1.3 & 12.1.4',
          title: String.raw`Beispiele: Anwendungen, $\mathbb{R}^n$ und Funktionenraum $\mathrm{B}(D)$`,
          scriptPage: '149–151',
          content: String.raw`- **Anwendungen (Bsp. 12.1.1):** Geländeoberfläche $f : D \subseteq \mathbb{R}^2 \to \mathbb{R}$, Raumkurve $\boldsymbol{f} : D \subseteq \mathbb{R} \to \mathbb{R}^3$, Temperatur $f : D \subseteq \mathbb{R}^3 \to \mathbb{R}$, Gravitationsfeld $\boldsymbol{f} : D \subseteq \mathbb{R}^3 \to \mathbb{R}^3$, neuronales Netz $\boldsymbol{f} : D \subseteq \mathbb{R}^{300^2} \to \mathbb{R}^4$.
- **Standardraum $\mathbb{R}^n$ (Bsp. 12.1.3):** Alle $n$-Tupel mit komponentenweiser Addition und Skalarmultiplikation.
- **Raum $\mathrm{B}(D)$ (Bsp. 12.1.4):** Vektorraum aller beschränkten reellen Funktionen $f : D \to \mathbb{R}$ mit punktweiser Addition und Skalarmultiplikation.`,
        },
        {
          id: 'b12-1-5',
          type: 'definition',
          number: '12.1.5',
          title: 'Norm und normierter Raum',
          scriptPage: '151',
          content: String.raw`Sei $V$ ein Vektorraum über $\mathbb{R}$. Eine Funktion $\|\cdot\| : V \to \mathbb{R}$ heißt **Norm** auf $V$, wenn für alle $\boldsymbol{x}, \boldsymbol{y} \in V$ und alle $a \in \mathbb{R}$ gilt:
1. $\|\boldsymbol{x}\| \ge 0$ (Nichtnegativität),
2. $\|\boldsymbol{x}\| = 0 \iff \boldsymbol{x} = \boldsymbol{0}$ (Definitheit),
3. $\|a \cdot \boldsymbol{x}\| = |a| \cdot \|\boldsymbol{x}\|$ (absolute Homogenität),
4. $\|\boldsymbol{x} + \boldsymbol{y}\| \le \|\boldsymbol{x}\| + \|\boldsymbol{y}\|$ (Dreiecksungleichung).

Das Paar $(V, \|\cdot\|)$ heißt **normierter Raum**.`,
          tags: ['norm', 'normierter raum'],
        },
        {
          id: 'b12-1-7',
          type: 'example',
          number: '12.1.6 & 12.1.7 & 12.1.8',
          title: String.raw`Wichtige Normen auf $\mathbb{R}$, $\mathbb{R}^n$ und $\mathrm{B}(D)$`,
          scriptPage: '152',
          content: String.raw`- **Betragsnorm (Bsp. 12.1.6):** $(\mathbb{R}, |\cdot|)$.
- **Normen auf $\mathbb{R}^n$ (Bsp. 12.1.7)** für $\boldsymbol{x} = (x_1, \dots, x_n) \in \mathbb{R}^n$:
  - *Euklidische Norm:* $\|\boldsymbol{x}\|_2 = \sqrt{\sum_{i=1}^n x_i^2}$ (Einheitskreis = Kreis)
  - *Summennorm:* $\|\boldsymbol{x}\|_1 = \sum_{i=1}^n |x_i|$ (Einheitskreis = Raute)
  - *Maximumsnorm:* $\|\boldsymbol{x}\|_\infty = \max_{i \in \{1,\dots,n\}} |x_i|$ (Einheitskreis = Quadrat)
  - *$p$-Normen ($p \in [1, \infty)$):* $\|\boldsymbol{x}\|_p = \left(\sum_{i=1}^n |x_i|^p\right)^{1/p}$ (für $p \to \infty$ ergibt sich $\|\cdot\|_\infty$).
  - Beispiel für $\boldsymbol{e} = (1, -1)^\mathrm{T}$: $\|\boldsymbol{e}\|_1 = 2$, $\|\boldsymbol{e}\|_2 = \sqrt{2}$, $\|\boldsymbol{e}\|_\infty = 1$.
- **Supremumsnorm auf $\mathrm{B}(D)$ (Bsp. 12.1.8):** $\|f\|_\infty := \sup_{x \in D} |f(x)|$.`,
          tags: ['normen', 'supremumsnorm'],
        },
        {
          id: 'b12-1-9',
          type: 'definition',
          number: '12.1.9',
          title: 'Offene und abgeschlossene Normkugeln',
          scriptPage: '152',
          content: String.raw`Sei $(V, \|\cdot\|)$ ein normierter Raum, $\boldsymbol{x}_0 \in V$ und $\varepsilon > 0$. Dann heißen:
- $U_\varepsilon(\boldsymbol{x}_0) := \{\boldsymbol{x} \in V \mid \|\boldsymbol{x} - \boldsymbol{x}_0\| < \varepsilon\}$ **offene Kugel** (auch $\varepsilon$-Umgebung von $\boldsymbol{x}_0$),
- $\overline{U}_\varepsilon(\boldsymbol{x}_0) := \{\boldsymbol{x} \in V \mid \|\boldsymbol{x} - \boldsymbol{x}_0\| \le \varepsilon\}$ **abgeschlossene Kugel** um $\boldsymbol{x}_0$ mit Radius $\varepsilon$.`,
        },
        {
          id: 'b12-1-10',
          type: 'definition',
          number: '12.1.10',
          title: 'Offene, abgeschlossene und beschränkte Mengen',
          scriptPage: '153',
          content: String.raw`Sei $(V, \|\cdot\|)$ ein normierter Raum und $D \subseteq V$:
- $D$ heißt **offen**, wenn es zu jedem $\boldsymbol{x} \in D$ ein $\varepsilon > 0$ gibt mit $U_\varepsilon(\boldsymbol{x}) \subseteq D$.
- $D$ heißt **abgeschlossen**, wenn das Komplement $V \setminus D$ offen ist.
- $D$ heißt **beschränkt**, wenn es ein $C > 0$ und ein $\boldsymbol{x} \in V$ gibt mit $D \subseteq \overline{U}_C(\boldsymbol{x})$.`,
        },
      ],
    },
    {
      id: '12.2',
      chapterId: 12,
      title: 'Folgen in normierten Räumen',
      pageRange: '154–156',
      summary: String.raw`Konvergenz über $\|\boldsymbol{x}_k - \boldsymbol{x}\| \to 0$, Zusammenhang zur gleichmäßigen Konvergenz in $\mathrm{B}(D)$, Äquivalenz aller Normen auf $\mathbb{R}^n$ und komponentenweise Konvergenz.`,
      learningGoals: [
        'Folgenkonvergenz in normierten Räumen auf reelle Zahlenfolgen zurückführen.',
        'Erklären, warum Konvergenz in $(\\mathrm{B}(D), \\|\\cdot\\|_\\infty)$ gleichmäßiger Konvergenz entspricht.',
        'Konvergenz im $\\mathbb{R}^n$ komponentenweise untersuchen.',
      ],
      keyConcepts: [
        { id: 'c12-2-konv', label: String.raw`$\boldsymbol{x}_k \to \boldsymbol{x} \iff \|\boldsymbol{x}_k - \boldsymbol{x}\| \to 0$` },
        { id: 'c12-2-aequiv', label: String.raw`Äquivalenz aller Normen auf $\mathbb{R}^n$` },
        { id: 'c12-2-komp', label: String.raw`Komponentenweise Konvergenz im $\mathbb{R}^n$` },
      ],
      estimatedMinutes: 25,
      blocks: [
        {
          id: 'b12-2-1',
          type: 'definition',
          number: '12.2.1 & Bem. 12.2.2',
          title: 'Konvergenz und Grenzwert einer Folge in normierten Räumen',
          scriptPage: '154',
          content: String.raw`Eine Folge $(\boldsymbol{x}_k)_{k \in \mathbb{N}}$ in einem normierten Raum $(V, \|\cdot\|)$ **konvergiert** gegen $\boldsymbol{x} \in V$ ($\lim_{k \to \infty} \boldsymbol{x}_k = \boldsymbol{x}$), falls gilt:
$$\forall \varepsilon > 0\; \exists k_0 \in \mathbb{N}\; \forall k \ge k_0 : \|\boldsymbol{x}_k - \boldsymbol{x}\| < \varepsilon.$$
Gleichbedeutend gilt (Bem. 12.2.2):
$$\lim_{k \to \infty} \boldsymbol{x}_k = \boldsymbol{x} \iff \lim_{k \to \infty} \|\boldsymbol{x}_k - \boldsymbol{x}\| = 0.$$`,
        },
        {
          id: 'b12-2-4',
          type: 'example',
          number: '12.2.3 & 12.2.4',
          title: String.raw`Folgenkonvergenz in $\mathbb{R}$ und in $\mathrm{B}(D)$`,
          scriptPage: '154',
          content: String.raw`- In $(\mathbb{R}, |\cdot|)$ ist es die gewohnte Konvergenz reeller Folgen.
- In $(\mathrm{B}(D), \|\cdot\|_\infty)$ ist die Folgenkonvergenz **gleichbedeutend mit der gleichmäßigen Konvergenz** von Funktionenfolgen:
$$\lim_{k \to \infty} f_k = f \iff \lim_{k \to \infty} \|f_k - f\|_\infty = 0 \iff \lim_{k \to \infty} \sup_{x \in D} |f_k(x) - f(x)| = 0 \iff f_k \xrightarrow{\mathrm{glm.}} f.$$`,
        },
        {
          id: 'b12-2-5',
          type: 'theorem',
          number: '12.2.5–12.2.7',
          title: 'Eindeutigkeit, Beschränktheit und Rechenregeln',
          scriptPage: '155',
          content: String.raw`- **Satz 12.2.5:** Der Grenzwert einer konvergenten Folge in einem normierten Raum ist eindeutig.
- **Satz 12.2.6:** Jede konvergente Folge in einem normierten Raum ist beschränkt.
- **Satz 12.2.7 (Rechenregeln):** Aus $\boldsymbol{x}_k \to \boldsymbol{x}$, $\boldsymbol{y}_k \to \boldsymbol{y}$ in $V$ und $c_k \to c$ in $\mathbb{R}$ folgt:
  1. $\boldsymbol{x}_k + \boldsymbol{y}_k \to \boldsymbol{x} + \boldsymbol{y}$,
  2. $c \cdot \boldsymbol{x}_k \to c \cdot \boldsymbol{x}$, allgemeiner $c_k \cdot \boldsymbol{x}_k \to c \cdot \boldsymbol{x}$,
  3. $\|\boldsymbol{x}_k\| \to \|\boldsymbol{x}\|$.`,
        },
        {
          id: 'b12-2-8',
          type: 'theorem',
          number: '12.2.8',
          title: String.raw`Äquivalenz von Normen auf $\mathbb{R}^n$`,
          scriptPage: '155',
          content: String.raw`Alle Normen auf $\mathbb{R}^n$ sind äquivalent in dem Sinne, dass sie denselben Konvergenzbegriff erzeugen: Sind $\|\cdot\|$ und $\|\cdot\|_*$ zwei Normen auf $\mathbb{R}^n$, so gilt:
$$\boldsymbol{x}_k \to \boldsymbol{x} \text{ bzgl. } \|\cdot\| \iff \boldsymbol{x}_k \to \boldsymbol{x} \text{ bzgl. } \|\cdot\|_*.$$`,
          tags: ['normäquivalenz'],
        },
        {
          id: 'b12-2-10',
          type: 'theorem',
          number: '12.2.10',
          title: String.raw`Komponentenweise Konvergenz im $\mathbb{R}^n$`,
          scriptPage: '156',
          content: String.raw`Für eine Folge $\boldsymbol{x}_k = (x_1^{(k)}, \dots, x_n^{(k)})$ im $\mathbb{R}^n$ und $\boldsymbol{x} = (x_1, \dots, x_n) \in \mathbb{R}^n$ gilt:
$$\boldsymbol{x}_k \to \boldsymbol{x} \iff x_i^{(k)} \to x_i \quad \text{für alle } i \in \{1, \dots, n\}.$$`,
        },
        {
          id: 'b12-2-12',
          type: 'example',
          number: '12.2.12',
          title: String.raw`Folge im $\mathbb{R}^2$ auf einer Parabel`,
          scriptPage: '156',
          content: String.raw`Für $\boldsymbol{x}_k = \begin{pmatrix} 1/k \\ 1 - 1/k^2 \end{pmatrix}$ gilt wegen $\frac{1}{k} \to 0$ und $1 - \frac{1}{k^2} \to 1$:
$$\lim_{k \to \infty} \begin{pmatrix} \frac{1}{k} \\ 1 - \frac{1}{k^2} \end{pmatrix} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}.$$
Alternativ über die euklidische Norm: $\|\boldsymbol{x}_k - (0, 1)^\mathrm{T}\|_2 = \sqrt{\frac{1}{k^2} + \frac{1}{k^4}} \to 0$.`,
        },
      ],
    },
    {
      id: '12.3',
      chapterId: 12,
      title: 'Stetigkeit und Grenzwerte',
      pageRange: '156–164',
      summary: String.raw`Mehrdimensionale Funktionsgrenzwerte und Stetigkeit über Komponentenfunktionen, Multiindizes und multivariate Polynome, das Gegenbeispiel $2xy/(x^2+y^2)$ sowie der Satz vom Maximum und Minimum auf kompakten Mengen.`,
      learningGoals: [
        String.raw`Grenzwerte und Stetigkeit vektorwertiger Funktionen auf ihre Komponenten zurückführen.`,
        String.raw`Zeigen, warum getrennte Stetigkeit in jeder Variablen nicht für Stetigkeit im $\mathbb{R}^n$ reicht.`,
        String.raw`Multiindex-Notation ($|\boldsymbol{i}|$, $\boldsymbol{x}^{\boldsymbol{i}}$, $\boldsymbol{i}!$) sicher handhaben.`,
        String.raw`Kompakte Mengen im $\mathbb{R}^n$ erkennen und den Satz vom Maximum und Minimum anwenden.`,
      ],
      keyConcepts: [
        { id: 'c12-3-komp', label: 'Komponentenfunktionen & Projektionen' },
        { id: 'c12-3-stetig', label: String.raw`Äquivalente Charakterisierungen der Stetigkeit (Satz 12.3.12)` },
        { id: 'c12-3-gegenbsp', label: String.raw`Gegenbeispiel $f(x,y) = \frac{2xy}{x^2+y^2}$` },
        { id: 'c12-3-multiindex', label: String.raw`Multiindizes: $\boldsymbol{i}! \neq |\boldsymbol{i}|!$` },
        { id: 'c12-3-kompakt', label: 'Kompaktheit & Satz vom Maximum und Minimum' },
      ],
      estimatedMinutes: 40,
      blocks: [
        {
          id: 'b12-3-1',
          type: 'definition',
          number: '12.3.1 & 12.3.2',
          title: 'Projektion und Komponentenfunktionen',
          scriptPage: '157',
          content: String.raw`- Die kanonische **Projektion** $\pi_i : \mathbb{R}^n \to \mathbb{R}$ bildet $\boldsymbol{x} = (x_1, \dots, x_n)$ auf die $i$-te Koordinate $x_i$ ab.
- Für $\boldsymbol{f} : D \subseteq \mathbb{R}^n \to \mathbb{R}^m$ heißt $f_i := \pi_i \circ \boldsymbol{f} : D \to \mathbb{R}$ die **$i$-te Komponentenfunktion**, sodass $\boldsymbol{f} = (f_1, \dots, f_m)^\mathrm{T}$.`,
        },
        {
          id: 'b12-3-4',
          type: 'definition',
          number: '12.3.3 & 12.3.4 & Satz 12.3.5',
          title: String.raw`Häufungspunkt und Grenzwert im $\mathbb{R}^n$`,
          scriptPage: '158',
          content: String.raw`- $\boldsymbol{x}_0 \in \mathbb{R}^n$ heißt **Häufungspunkt** von $D \subseteq \mathbb{R}^n$, falls es eine Folge $(\boldsymbol{x}_k)$ in $D \setminus \{\boldsymbol{x}_0\}$ mit $\boldsymbol{x}_k \to \boldsymbol{x}_0$ gibt (Def. 12.3.3).
- $\boldsymbol{f} : D \subseteq \mathbb{R}^n \to \mathbb{R}^m$ hat bei $\boldsymbol{x}_0$ den Grenzwert $\boldsymbol{y} \in \mathbb{R}^m$ ($\lim_{\boldsymbol{x} \to \boldsymbol{x}_0} \boldsymbol{f}(\boldsymbol{x}) = \boldsymbol{y}$), falls für alle Folgen $(\boldsymbol{x}_k)$ in $D \setminus \{\boldsymbol{x}_0\}$ mit $\boldsymbol{x}_k \to \boldsymbol{x}_0$ gilt: $\boldsymbol{f}(\boldsymbol{x}_k) \to \boldsymbol{y}$ (Def. 12.3.4).
- **$\varepsilon$-$\delta$-Charakterisierung (Satz 12.3.5):** Äquivalent gilt:
$$\forall \varepsilon > 0\; \exists \delta > 0\; \forall \boldsymbol{x} \in D \setminus \{\boldsymbol{x}_0\} : \|\boldsymbol{x} - \boldsymbol{x}_0\| < \delta \implies \|\boldsymbol{f}(\boldsymbol{x}) - \boldsymbol{y}\| < \varepsilon.$$`,
        },
        {
          id: 'b12-3-6',
          type: 'theorem',
          number: '12.3.6 & Bsp. 12.3.7 & Satz 12.3.8',
          title: 'Komponentenweise Grenzwerte und Rechenregeln',
          scriptPage: '158–159',
          content: String.raw`- **Satz 12.3.6:** $\boldsymbol{f} = (f_1, \dots, f_m)$ hat bei $\boldsymbol{x}_0$ genau dann einen Grenzwert, wenn jede Komponente $f_i$ einen Grenzwert hat; dieser wird komponentenweise gebildet.
- **Bsp. 12.3.7 (Helix):** Für $\boldsymbol{f}(t) = (\cos t, \sin t, t)^\mathrm{T}$ gilt $\lim_{t \to 0} \boldsymbol{f}(t) = (1, 0, 0)^\mathrm{T}$.
- **Satz 12.3.8 (Rechenregeln):** Summen, Skalarmultiplikation und (im reellwertigen Fall) Produkte, Quotienten ($g(\boldsymbol{x}) \neq 0$, $z \neq 0$) und Anordnungen übertragen sich analog zum eindimensionalen Fall.`,
        },
        {
          id: 'b12-3-9',
          type: 'definition',
          number: '12.3.9',
          title: String.raw`Stetigkeit von $\boldsymbol{f} : D \subseteq \mathbb{R}^n \to \mathbb{R}^m$`,
          scriptPage: '159',
          content: String.raw`$\boldsymbol{f}$ heißt **stetig im Punkt $\boldsymbol{x}_0 \in D$**, wenn für alle Folgen $(\boldsymbol{x}_k)$ in $D$ gilt:
$$\lim_{k \to \infty} \boldsymbol{x}_k = \boldsymbol{x}_0 \implies \lim_{k \to \infty} \boldsymbol{f}(\boldsymbol{x}_k) = \boldsymbol{f}(\boldsymbol{x}_0).$$
$\boldsymbol{f}$ heißt **stetig auf $D$**, wenn sie in jedem Punkt $\boldsymbol{x}_0 \in D$ stetig ist. Konstante Funktionen und Projektionen $\pi_i$ sind stetig (Bsp. 12.3.10).`,
        },
        {
          id: 'b12-3-11',
          type: 'pitfall',
          number: '12.3.11',
          title: 'Klausurfalle: Einzeln stetig ≠ stetig! (Gegenbeispiel)',
          scriptPage: '160',
          content: String.raw`Aus der Stetigkeit in jeder Variablen *einzeln* folgt **nicht** die Stetigkeit von $f$!

**Gegenbeispiel:** $f : \mathbb{R}^2 \to \mathbb{R}$ mit $f(0, 0) := 0$ und
$$f(x, y) := \frac{2xy}{x^2 + y^2} \quad \text{für } (x, y) \neq (0, 0).$$
- Auf beiden Koordinatenachsen gilt $f(t, 0) = f(0, t) = 0$, also ist $f$ im Ursprung in $x$ und $y$ jeweils einzeln stetig.
- Auf der Diagonalen gilt jedoch $f(t, t) = \frac{2t^2}{2t^2} = 1$ für $t \neq 0$. Für $\boldsymbol{x}_k = (\frac{1}{k}, \frac{1}{k}) \to (0, 0)$ folgt $f(\boldsymbol{x}_k) = 1 \neq 0 = f(0, 0)$ — also **unstetig** in $(0, 0)$!`,
          tags: ['klausurfalle', 'gegenbeispiel', 'stetigkeit'],
        },
        {
          id: 'b12-3-12',
          type: 'theorem',
          number: '12.3.12–12.3.15',
          title: 'Charakterisierungen, Komponenten, Verkettung & Rechenregeln',
          scriptPage: '161–162',
          content: String.raw`- **Satz 12.3.12:** Äquivalent sind: (1) $\boldsymbol{f}$ stetig in $\boldsymbol{x}_0$; (2) $\varepsilon$-$\delta$-Bedingung mit Normen; (3) ist $\boldsymbol{x}_0$ Häufungspunkt von $D$, gilt $\lim_{\boldsymbol{x}\to\boldsymbol{x}_0} \boldsymbol{f}(\boldsymbol{x}) = \boldsymbol{f}(\boldsymbol{x}_0)$.
- **Satz 12.3.13:** $\boldsymbol{f}$ ist genau dann stetig in $\boldsymbol{x}_0$, wenn alle Komponentenfunktionen $f_i$ stetig in $\boldsymbol{x}_0$ sind.
- **Satz 12.3.14:** Die Verkettung $\boldsymbol{g} \circ \boldsymbol{f}$ stetiger Funktionen ist wieder stetig.
- **Satz 12.3.15:** Summe, skalare Vielfache sowie (für $m=1$) Produkt und Quotient ($g(\boldsymbol{x}_0) \neq 0$) stetiger Funktionen sind stetig.`,
        },
        {
          id: 'b12-3-16',
          type: 'definition',
          number: '12.3.16 & 12.3.17',
          title: 'Multiindizes, multivariate Polynome und rationale Funktionen',
          scriptPage: '162–163',
          content: String.raw`Ein $n$-Tupel $\boldsymbol{i} = (i_1, \dots, i_n) \in \mathbb{N}_0^n$ heißt **Multiindex**. Für $\boldsymbol{x} = (x_1, \dots, x_n) \in \mathbb{R}^n$ definiert man:
$$|\boldsymbol{i}| := i_1 + \dots + i_n, \qquad \boldsymbol{x}^{\boldsymbol{i}} := x_1^{i_1} \cdots x_n^{i_n}, \qquad \boldsymbol{i}! := i_1! \cdots i_n!.$$
**Wichtige Unterscheidung:** Für $\boldsymbol{j} = (1, 0, 1)$ ist $|\boldsymbol{j}| = 2$, aber $\boldsymbol{j}! = 1! \cdot 0! \cdot 1! = 1 \neq 2 = |\boldsymbol{j}|!$.

Ein **Polynom** vom Grad $\le k$ in $n$ Variablen ist $p(\boldsymbol{x}) = \sum_{|\boldsymbol{i}| \le k} c_{\boldsymbol{i}} \boldsymbol{x}^{\boldsymbol{i}}$ (stetig auf ganz $\mathbb{R}^n$). Eine **rationale Funktion** $p(\boldsymbol{x})/q(\boldsymbol{x})$ ist überall stetig, wo $q(\boldsymbol{x}) \neq 0$ (vgl. Bsp. 12.3.18).`,
          tags: ['multiindex', 'polynom'],
        },
        {
          id: 'b12-3-19',
          type: 'example',
          number: '12.3.19',
          title: String.raw`Grenzwert von $f(x, y) = \frac{y^2 \sin x}{x}$`,
          scriptPage: '163–164',
          content: String.raw`- Bei $(1, 2)$ ist $f$ stetig, also durch Einsetzen: $\lim_{(x,y)\to(1,2)} f(x, y) = 4 \sin(1)$.
- Bei $(0, 2)$ ist $f$ nicht definiert. Faktorisieren in $y^2 \cdot \frac{\sin x}{x}$ liefert mit L'Hospital für $\frac{\sin x}{x}$:
$$\lim_{(x,y)\to(0,2)} f(x, y) = \left(\lim_{y\to 2} y^2\right) \cdot \left(\lim_{x\to 0} \frac{\sin x}{x}\right) = 4 \cdot 1 = 4.$$`,
        },
        {
          id: 'b12-3-20',
          type: 'theorem',
          number: '12.3.20 & Def. 12.3.21 & Satz 12.3.22',
          title: 'Lineare Abbildungen, Kompaktheit und Maximum/Minimum',
          scriptPage: '164',
          content: String.raw`- **Satz 12.3.20:** Jede lineare Abbildung $\boldsymbol{f} : \mathbb{R}^n \to \mathbb{R}^m$ und jede Normfunktion $\|\cdot\| : \mathbb{R}^n \to \mathbb{R}$ ist stetig.
- **Definition 12.3.21:** Eine Menge $D \subseteq \mathbb{R}^n$ heißt **kompakt**, wenn sie **beschränkt und abgeschlossen** ist.
- **Satz 12.3.22 (Satz vom Maximum und Minimum):** Stetige Bilder kompakter Mengen sind kompakt. Insbesondere ist jede stetige Funktion $f : D \subseteq \mathbb{R}^n \to \mathbb{R}$ auf einer nichtleeren kompakten Menge $D$ beschränkt und nimmt dort eine Maximal- und eine Minimalstelle an.`,
          tags: ['kompakt', 'weierstraß'],
        },
      ],
    },
    {
      id: '12.4',
      chapterId: 12,
      title: 'Differentialrechnung in mehreren Variablen',
      pageRange: '164–187',
      labId: 'multivar-gradient',
      summary: String.raw`Totale Differenzierbarkeit als lineare Approximierbarkeit, Jacobi-Matrix, partielle Ableitungen (inkl. „Hausdach“-Gegenbeispiel), Gradient, Richtungsableitung, Gradientenabstieg, Backpropagation im neuronalen Netz, Satz von Schwarz, Hesse-Matrix, Definitheit, Extremwerte und mehrdimensionale Taylorpolynome.`,
      learningGoals: [
        'Totale und partielle Differenzierbarkeit sauber unterscheiden (mit Gegenbeispielen).',
        'Jacobi-Matrix, Gradient, Tangentialebene und Richtungsableitung berechnen und geometrisch deuten.',
        'Kettenregel in Matrixform auf Gradientenabstieg und neuronale Netze anwenden.',
        'Stationäre Punkte mithilfe der Hesse-Matrix und ihrer Definitheit klassifizieren.',
        'Das zweite und allgemeine $k$-te Taylorpolynom in mehreren Variablen aufstellen.',
      ],
      keyConcepts: [
        { id: 'c12-4-total', label: String.raw`Totale Differenzierbarkeit & Ableitungsmatrix $\boldsymbol{f}'$` },
        { id: 'c12-4-jacobi', label: 'Partielle Ableitungen, Jacobi-Matrix & Satz 12.4.20' },
        { id: 'c12-4-hausdach', label: String.raw`Gegenbeispiel „Hausdach“ $1 - \min(|x|,|y|)$` },
        { id: 'c12-4-gradient', label: 'Gradient, Richtungsableitung & Niveaulinien' },
        { id: 'c12-4-ml', label: 'Gradientenabstieg & Backpropagation (Kettenregel)' },
        { id: 'c12-4-hesse', label: 'Satz von Schwarz, Hesse-Matrix & Definitheit' },
      ],
      estimatedMinutes: 75,
      blocks: [
        {
          id: 'b12-4-2',
          type: 'definition',
          number: '12.4.2 & 12.4.4 & 12.4.7',
          title: 'Totale Differenzierbarkeit, Differential und Ableitungsmatrix',
          scriptPage: '166–169',
          content: String.raw`Sei $\boldsymbol{f} : D \subseteq \mathbb{R}^n \to \mathbb{R}^m$, $D$ offen und $\boldsymbol{x}_0 \in D$.

- $\boldsymbol{f}$ heißt **(total) differenzierbar in $\boldsymbol{x}_0$**, wenn es eine lineare Abbildung $\boldsymbol{L} : \mathbb{R}^n \to \mathbb{R}^m$ gibt, so dass für $\boldsymbol{T}(\boldsymbol{x}) := \boldsymbol{f}(\boldsymbol{x}_0) + \boldsymbol{L}(\boldsymbol{x} - \boldsymbol{x}_0)$ und den Fehler $\boldsymbol{R}(\boldsymbol{x}) := \boldsymbol{f}(\boldsymbol{x}) - \boldsymbol{T}(\boldsymbol{x})$ gilt:
$$\lim_{\boldsymbol{x} \to \boldsymbol{x}_0} \frac{\|\boldsymbol{R}(\boldsymbol{x})\|}{\|\boldsymbol{x} - \boldsymbol{x}_0\|} = 0.$$
  (Äquivalent mit Schritt $\boldsymbol{h} = \boldsymbol{x} - \boldsymbol{x}_0$: $\boldsymbol{f}(\boldsymbol{x}_0+\boldsymbol{h}) - \boldsymbol{f}(\boldsymbol{x}_0) = \boldsymbol{L}(\boldsymbol{h}) + \boldsymbol{r}(\boldsymbol{h})$ mit $\|\boldsymbol{r}(\boldsymbol{h})\|/\|\boldsymbol{h}\| \to 0$, Bem. 12.4.3.)
- Die eindeutig bestimmte lineare Abbildung $\boldsymbol{L}$ heißt **Ableitung (Differential)** $\mathrm{D}\boldsymbol{f}(\boldsymbol{x}_0)$.
- Ihre $(m \times n)$-Darstellungsmatrix $\boldsymbol{f}'(\boldsymbol{x}_0)$ mit $\mathrm{D}\boldsymbol{f}(\boldsymbol{x}_0)(\boldsymbol{h}) = \boldsymbol{f}'(\boldsymbol{x}_0) \cdot \boldsymbol{h}$ heißt **Ableitungsmatrix**.`,
          tags: ['totale differenzierbarkeit', 'differential'],
        },
        {
          id: 'b12-4-8',
          type: 'example',
          number: '12.4.8',
          title: 'Konstante, lineare und affine Abbildungen',
          scriptPage: '169',
          content: String.raw`- Konstante Funktion $\boldsymbol{f}(\boldsymbol{x}) = \boldsymbol{c}$: $\mathrm{D}\boldsymbol{f}(\boldsymbol{x}_0) = \boldsymbol{0}$.
- Lineare Funktion $\boldsymbol{f}(\boldsymbol{x}) = \boldsymbol{A}\boldsymbol{x}$ und affine Funktion $\boldsymbol{g}(\boldsymbol{x}) = \boldsymbol{A}\boldsymbol{x} + \boldsymbol{b}$: $\boldsymbol{f}'(\boldsymbol{x}_0) = \boldsymbol{g}'(\boldsymbol{x}_0) = \boldsymbol{A}$ für alle $\boldsymbol{x}_0 \in \mathbb{R}^n$ (Approximationsfehler ist identisch $\boldsymbol{0}$!).`,
        },
        {
          id: 'b12-4-9',
          type: 'theorem',
          number: '12.4.9–12.4.12',
          title: 'Stetigkeit, Komponenten, Rechenregeln & mehrdimensionale Kettenregel',
          scriptPage: '169–170',
          content: String.raw`- **Satz 12.4.9:** Differenzierbarkeit in $\boldsymbol{x}_0$ impliziert Stetigkeit in $\boldsymbol{x}_0$.
- **Satz 12.4.10:** $\boldsymbol{f} = (f_1, \dots, f_m)$ ist genau dann diff'bar in $\boldsymbol{x}_0$, wenn alle $f_i$ diff'bar sind; die Zeilen von $\boldsymbol{f}'(\boldsymbol{x}_0)$ sind $f_i'(\boldsymbol{x}_0)$.
- **Satz 12.4.11:** Linearität (und für $m=1$ Produkt- und Quotientenregel) gelten wie in 1D.
- **Satz 12.4.12 (Kettenregel):** Für $\boldsymbol{f} : D \subseteq \mathbb{R}^n \to \mathbb{R}^m$ und $\boldsymbol{g} : E \subseteq \mathbb{R}^m \to \mathbb{R}^l$ ($\boldsymbol{f}(D) \subseteq E$, $D, E$ offen), $\boldsymbol{f}$ diff'bar in $\boldsymbol{x}_0$ und $\boldsymbol{g}$ diff'bar in $\boldsymbol{f}(\boldsymbol{x}_0)$ gilt:
$$\mathrm{D}(\boldsymbol{g} \circ \boldsymbol{f})(\boldsymbol{x}_0) = \mathrm{D}\boldsymbol{g}(\boldsymbol{f}(\boldsymbol{x}_0)) \circ \mathrm{D}\boldsymbol{f}(\boldsymbol{x}_0) \quad \text{bzw.} \quad (\boldsymbol{g} \circ \boldsymbol{f})'(\boldsymbol{x}_0) = \boldsymbol{g}'(\boldsymbol{f}(\boldsymbol{x}_0)) \cdot \boldsymbol{f}'(\boldsymbol{x}_0).$$`,
          tags: ['kettenregel', 'matrixmultiplikation'],
        },
        {
          id: 'b12-4-13',
          type: 'definition',
          number: '12.4.13 & 12.4.17 & Satz 12.4.18',
          title: 'Partielle Ableitungen und Jacobi-Matrix',
          scriptPage: '171–173',
          content: String.raw`- **Partielle Ableitung (Def. 12.4.13):** Für $f : D \subseteq \mathbb{R}^n \to \mathbb{R}$ ($D$ offen) ist
$$\mathrm{D}_i f(\boldsymbol{x}_0) = \frac{\partial f}{\partial x_i}(\boldsymbol{x}_0) = f_{x_i}(\boldsymbol{x}_0) := \lim_{h \to 0} \frac{f(\boldsymbol{x}_0 + h\boldsymbol{e}_i) - f(\boldsymbol{x}_0)}{h}$$
  die gewöhnliche Ableitung nach $x_i$, wobei alle anderen Variablen als Konstanten behandelt werden.
- **Jacobi-Matrix (Def. 12.4.17):** Für $\boldsymbol{f} = (f_1, \dots, f_m) : D \subseteq \mathbb{R}^n \to \mathbb{R}^m$:
$$\boldsymbol{J}_{\boldsymbol{f}}(\boldsymbol{x}_0) := \frac{\partial \boldsymbol{f}}{\partial \boldsymbol{x}}(\boldsymbol{x}_0) := \begin{pmatrix} \frac{\partial f_1}{\partial x_1}(\boldsymbol{x}_0) & \dots & \frac{\partial f_1}{\partial x_n}(\boldsymbol{x}_0) \\ \vdots & \ddots & \vdots \\ \frac{\partial f_m}{\partial x_1}(\boldsymbol{x}_0) & \dots & \frac{\partial f_m}{\partial x_n}(\boldsymbol{x}_0) \end{pmatrix} \in \mathbb{R}^{m \times n}.$$
  (Zeile $i$ = Ausgabe $f_i$, Spalte $j$ = Eingabe $x_j$.)
- **Satz 12.4.18:** Ist $\boldsymbol{f}$ in $\boldsymbol{x}_0$ total diff'bar, existieren alle partiellen Ableitungen und es gilt $\boldsymbol{f}'(\boldsymbol{x}_0) = \boldsymbol{J}_{\boldsymbol{f}}(\boldsymbol{x}_0)$.`,
          tags: ['jacobi-matrix', 'partielle ableitung'],
        },
        {
          id: 'b12-4-16',
          type: 'example',
          number: '12.4.16',
          title: 'Partielle Ableitungen im $\\mathbb{R}^3$',
          scriptPage: '172',
          content: String.raw`Für $f(x, y, z) = e^{-x+z} + y^2 \sin(yz)$ gilt:
$$\begin{aligned}
f_x(x, y, z) &= -e^{-x+z}, \\
f_y(x, y, z) &= 2y \sin(yz) + y^2 z \cos(yz), \\
f_z(x, y, z) &= e^{-x+z} + y^3 \cos(yz).
\end{aligned}$$`,
        },
        {
          id: 'b12-4-19',
          type: 'pitfall',
          number: '12.4.19',
          title: 'Klausurfalle: Partiell diff\'bar ≠ total diff\'bar! („Hausdach“)',
          scriptPage: '173–174',
          content: String.raw`Aus der Existenz aller partiellen Ableitungen folgt **weder** totale Differenzierbarkeit **noch** Stetigkeit!

**Gegenbeispiel („Hausdach“, Bsp. 12.4.19):** $f(x, y) := 1 - \min(|x|, |y|)$ ist auf $\mathbb{R}^2$ stetig. Auf beiden Achsen ist $f(t, 0) = f(0, t) = 1$, also existieren beide partiellen Ableitungen in $(0, 0)$ und sind $0$. Wäre $f$ dort total diff'bar, müsste $T(x, y) = 1$ sein. Auf der Diagonalen $\boldsymbol{h} = (t, t)^\mathrm{T}$ ($t \neq 0$) gilt aber $f(t, t) = 1 - |t|$, also:
$$\frac{|f(\boldsymbol{h}) - T(\boldsymbol{h})|}{\|\boldsymbol{h}\|_2} = \frac{|t|}{\sqrt{t^2 + t^2}} = \frac{1}{\sqrt{2}} \not\to 0.$$
Damit ist $f$ im Ursprung **nicht** total differenzierbar! (Und $2xy/(x^2+y^2)$ aus Bsp. 12.3.11 besitzt im Ursprung beide partiellen Ableitungen $0$, ist dort aber nicht einmal stetig.)`,
          tags: ['klausurfalle', 'gegenbeispiel', 'totale differenzierbarkeit'],
        },
        {
          id: 'b12-4-20',
          type: 'theorem',
          number: '12.4.20',
          title: 'Hinreichendes Kriterium für totale Differenzierbarkeit',
          scriptPage: '174',
          content: String.raw`Sei $\boldsymbol{f} : D \subseteq \mathbb{R}^n \to \mathbb{R}^m$, $D$ offen und $\boldsymbol{x}_0 \in D$.
Existieren alle partiellen Ableitungen $\frac{\partial f_i}{\partial x_j}$ in einer offenen Umgebung von $\boldsymbol{x}_0$ und sind diese **stetig im Punkt $\boldsymbol{x}_0$**, dann ist $\boldsymbol{f}$ in $\boldsymbol{x}_0$ **total differenzierbar**.`,
        },
        {
          id: 'b12-4-22',
          type: 'definition',
          number: '12.4.22 & 12.4.25 & Satz 12.4.26',
          title: 'Gradient, Richtungsableitung und geometrische Bedeutung',
          scriptPage: '174–176',
          labId: 'multivar-gradient',
          content: String.raw`- **Gradient (Def. 12.4.22):** Für $f : D \subseteq \mathbb{R}^n \to \mathbb{R}$ ist der Spaltenvektor
$$\operatorname{grad} f(\boldsymbol{x}_0) := \nabla f(\boldsymbol{x}_0) := \begin{pmatrix} \frac{\partial f}{\partial x_1}(\boldsymbol{x}_0) \\ \vdots \\ \frac{\partial f}{\partial x_n}(\boldsymbol{x}_0) \end{pmatrix} = \boldsymbol{J}_f(\boldsymbol{x}_0)^\mathrm{T} \in \mathbb{R}^n.$$
  Es gilt $\mathrm{D}f(\boldsymbol{x}_0)(\boldsymbol{h}) = \nabla f(\boldsymbol{x}_0)^\mathrm{T} \boldsymbol{h}$. Die Tangentialebene lautet $T(\boldsymbol{x}) = f(\boldsymbol{x}_0) + \nabla f(\boldsymbol{x}_0)^\mathrm{T}(\boldsymbol{x} - \boldsymbol{x}_0)$.
- **Richtungsableitung (Def. 12.4.25):** Für $\boldsymbol{u} \in \mathbb{R}^n$ mit $\|\boldsymbol{u}\|_2 = 1$:
$$\mathrm{D}_{\boldsymbol{u}} f(\boldsymbol{x}_0) := \left.\frac{\mathrm{d}}{\mathrm{d}t} f(\boldsymbol{x}_0 + t\boldsymbol{u})\right|_{t=0} = \lim_{t \to 0} \frac{f(\boldsymbol{x}_0 + t\boldsymbol{u}) - f(\boldsymbol{x}_0)}{t}.$$
- **Geometrische Bedeutung (Satz 12.4.26):** Ist $f$ in $\boldsymbol{x}_0$ total diff'bar und $\boldsymbol{g} := \nabla f(\boldsymbol{x}_0)$:
  1. $\mathrm{D}_{\boldsymbol{u}} f(\boldsymbol{x}_0) = \boldsymbol{g}^\mathrm{T} \boldsymbol{u}$.
  2. Für $\boldsymbol{g} \neq \boldsymbol{0}$ ist die größte Steigung $\|\boldsymbol{g}\|_2$ und wird in Richtung $\boldsymbol{u} = \boldsymbol{g}/\|\boldsymbol{g}\|_2$ erreicht.
  3. $\nabla f(\boldsymbol{x}_0)$ steht **senkrecht** auf der Tangente an die Niveaumenge $\{f(\boldsymbol{x}) = f(\boldsymbol{x}_0)\}$ durch $\boldsymbol{x}_0$.`,
          tags: ['gradient', 'richtungsableitung', 'niveaulinie'],
        },
        {
          id: 'b12-4-23',
          type: 'example',
          number: '12.4.1, 12.4.23, 12.4.24 & 12.4.27',
          title: 'Paraboloid: Tangentialebene und Höhenlinien',
          scriptPage: '165, 175–177',
          labId: 'multivar-gradient',
          content: String.raw`Für $f(x, y) = 4 + x - x^2 - y^2$ gilt $\nabla f(x, y) = (1 - 2x, -2y)^\mathrm{T}$.
- Bei $(0, 0)$: $f(0, 0) = 4$, $\nabla f(0, 0) = (1, 0)^\mathrm{T}$, Tangentialebene $T(x, y) = 4 + x$. Größte Steigung in Richtung $\boldsymbol{e}_1$ (Wert $1$), in Richtung $\boldsymbol{e}_2$ gleich $0$, in Richtung $\frac{1}{\sqrt{2}}(1, 1)^\mathrm{T}$ gleich $\frac{1}{\sqrt{2}}$.
- Bei $(1, 1)$: $f(1, 1) = 3$, $\nabla f(1, 1) = (-1, -2)^\mathrm{T}$, $T(x, y) = 3 - (x - 1) - 2(y - 1)$. Näherung bei $(1{,}1; 0{,}9)$: $T = 3{,}1$ (exakt $f = 3{,}08$, Fehler $-0{,}02$).
- **Niveaumenge $f(x, y) = c$:** $(x - \frac{1}{2})^2 + y^2 = \frac{17}{4} - c$ (Kreise um $(\frac{1}{2}, 0)^\mathrm{T}$ für $c < \frac{17}{4}$).`,
        },
        {
          id: 'b12-4-28',
          type: 'example',
          number: '12.4.28',
          title: 'Gradientenabstieg (Gradient Descent)',
          scriptPage: '178',
          labId: 'multivar-gradient',
          content: String.raw`Zur Minimierung der Verlustfunktion $\mathcal{L}(u, v) = u^2 + 2v^2$ mit $\nabla\mathcal{L}(u, v) = (2u, 4v)^\mathrm{T}$ lautet ein Schritt mit Lernrate $\eta > 0$:
$$\boldsymbol{x}_{k+1} = \boldsymbol{x}_k - \eta \nabla\mathcal{L}(\boldsymbol{x}_k).$$
Start bei $\boldsymbol{x}_0 = (1, 1)^\mathrm{T}$ ($\mathcal{L}(1,1) = 3$, $\nabla\mathcal{L}(1,1) = (2, 4)^\mathrm{T}$):
- Mit $\eta = \frac{1}{4}$: $\boldsymbol{x}_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix} - \frac{1}{4}\begin{pmatrix} 2 \\ 4 \end{pmatrix} = \begin{pmatrix} 1/2 \\ 0 \end{pmatrix}$, Verlust sinkt auf $\mathcal{L}(\frac{1}{2}, 0) = \frac{1}{4}$!
- Mit zu großer Lernrate $\eta = 1$: $\boldsymbol{x}_1 = (-1, -3)^\mathrm{T}$, Verlust **steigt** auf $\mathcal{L}(-1, -3) = 19$!`,
          tags: ['gradientenabstieg', 'machine learning', 'optimierung'],
        },
        {
          id: 'b12-4-29',
          type: 'example',
          number: '12.4.29',
          title: 'Kettenregel an einem einfachen neuronalen Netz (Backpropagation)',
          scriptPage: '179–181',
          content: String.raw`Netz mit Eingabe $\boldsymbol{x} = (x_1, x_2)^\mathrm{T}$, Gewichten $\boldsymbol{w} = (w_1, w_2)^\mathrm{T}$, einem verdeckten Sigmoid-Neuron und zwei Ausgaben ($v_1, v_2$ fest):
$$z = w_1 x_1 + w_2 x_2, \qquad a = \sigma(z) = \frac{1}{1 + e^{-z}}, \qquad \widehat{y}_i = v_i a, \qquad \ell(\widehat{\boldsymbol{y}}) = (\widehat{y}_1 - y_1)^2 + (\widehat{y}_2 - y_2)^2.$$
Mit $\mathcal{L} = \ell \circ \boldsymbol{f}$ liefert die mehrdimensionale Kettenregel (Satz 12.4.12):
$$\mathcal{L}'(\boldsymbol{w}) = \ell'(\widehat{\boldsymbol{y}}) \cdot \boldsymbol{f}'(\boldsymbol{w}) = \begin{pmatrix} \frac{\partial\ell}{\partial\widehat{y}_1} & \frac{\partial\ell}{\partial\widehat{y}_2} \end{pmatrix} \begin{pmatrix} \frac{\partial\widehat{y}_1}{\partial w_1} & \frac{\partial\widehat{y}_1}{\partial w_2} \\ \frac{\partial\widehat{y}_2}{\partial w_1} & \frac{\partial\widehat{y}_2}{\partial w_2} \end{pmatrix}.$$
Mit $\sigma'(z) = a(1 - a)$, $\frac{\partial\ell}{\partial\widehat{y}_i} = 2(\widehat{y}_i - y_i)$ und $\frac{\partial\widehat{y}_i}{\partial w_j} = v_i a(1 - a) x_j$:
$$\text{Zahlenbeispiel } \boldsymbol{x}=(2,1)^\mathrm{T},\; \boldsymbol{y}=(0,3)^\mathrm{T},\; \boldsymbol{w}=(1,-2)^\mathrm{T},\; v_1=2,\; v_2=4:$$
$z = 0$, $a = \frac{1}{2}$, $a(1-a) = \frac{1}{4}$, $\widehat{\boldsymbol{y}} = (1, 2)^\mathrm{T}$, $\ell'(\widehat{\boldsymbol{y}}) = (2, -2)$, und
$$\mathcal{L}'(\boldsymbol{w}) = \begin{pmatrix} 2 & -2 \end{pmatrix} \begin{pmatrix} 1 & \frac{1}{2} \\ 2 & 1 \end{pmatrix} = \begin{pmatrix} -2 & -1 \end{pmatrix} \implies \nabla\mathcal{L}(\boldsymbol{w}) = \boldsymbol{f}'(\boldsymbol{w})^\mathrm{T}\nabla\ell(\widehat{\boldsymbol{y}}) = \begin{pmatrix} -2 \\ -1 \end{pmatrix}.$$`,
          tags: ['backpropagation', 'kettenregel', 'neuronales netz'],
        },
        {
          id: 'b12-4-31',
          type: 'theorem',
          number: 'Def. 12.4.30 & Satz 12.4.31',
          title: 'Höhere partielle Ableitungen & Satz von Schwarz',
          scriptPage: '181',
          content: String.raw`Die zweiten partiellen Ableitungen sind $\mathrm{D}_{ij} f = f_{x_i x_j} = \frac{\partial^2 f}{\partial x_j \partial x_i} = \frac{\partial}{\partial x_j}\!\left(\frac{\partial f}{\partial x_i}\right)$.

**Satz 12.4.31 (Satz von Schwarz):** Sei $f : D \subseteq \mathbb{R}^n \to \mathbb{R}$ stetig und $D$ offen. Existieren $\mathrm{D}_i f, \mathrm{D}_j f$ und $\mathrm{D}_{ij} f, \mathrm{D}_{ji} f$ auf $D$ und sind dort **stetig**, dann gilt:
$$\mathrm{D}_{ij} f = \mathrm{D}_{ji} f \quad \text{bzw.} \quad f_{x_i x_j} = f_{x_j x_i}.$$
Insbesondere ist die **Hesse-Matrix** dann symmetrisch.`,
          tags: ['schwarz', 'hesse-matrix'],
        },
        {
          id: 'b12-4-33',
          type: 'theorem',
          number: 'Def. 12.4.32 & Satz 12.4.33',
          title: 'Lokale Extrema und notwendige Bedingung',
          scriptPage: '182',
          content: String.raw`Sei $f : D \subseteq \mathbb{R}^n \to \mathbb{R}$ mit **offenem** $D$ in $\boldsymbol{x}_0 \in D$ differenzierbar. Hat $f$ bei $\boldsymbol{x}_0$ ein lokales Extremum, so gilt:
$$\nabla f(\boldsymbol{x}_0) = \boldsymbol{0}$$
($\boldsymbol{x}_0$ heißt **stationärer Punkt**; ohne Extremum: **Sattelpunkt**).

*Achtung:* Ist $D$ nicht offen (z. B. abgeschlossene Einheitskreisscheibe mit $f(x,y)=x$), können Extrema am **Rand** liegen, ohne dass $\nabla f = \boldsymbol{0}$ gilt!`,
        },
        {
          id: 'b12-4-34',
          type: 'definition',
          number: '12.4.34 & 12.4.35',
          title: 'Hesse-Matrix und Definitheit',
          scriptPage: '182–184',
          content: String.raw`Die **Hesse-Matrix** von $f$ in $\boldsymbol{x}_0$ ist die $(n \times n)$-Matrix der zweiten partiellen Ableitungen:
$$\boldsymbol{H}_f(\boldsymbol{x}_0) := \begin{pmatrix} \frac{\partial^2 f}{\partial x_1^2}(\boldsymbol{x}_0) & \dots & \frac{\partial^2 f}{\partial x_n \partial x_1}(\boldsymbol{x}_0) \\ \vdots & \ddots & \vdots \\ \frac{\partial^2 f}{\partial x_1 \partial x_n}(\boldsymbol{x}_0) & \dots & \frac{\partial^2 f}{\partial x_n^2}(\boldsymbol{x}_0) \end{pmatrix} = \boldsymbol{J}_{\nabla f}(\boldsymbol{x}_0).$$
Für eine symmetrische Matrix $\boldsymbol{A}$ und ihre quadratische Form $q(\boldsymbol{u}) = \boldsymbol{u}^\mathrm{T}\boldsymbol{A}\boldsymbol{u}$ heißt $\boldsymbol{A}$:
- **positiv definit**, wenn $q(\boldsymbol{u}) > 0$ für alle $\boldsymbol{u} \neq \boldsymbol{0}$,
- **negativ definit**, wenn $q(\boldsymbol{u}) < 0$ für alle $\boldsymbol{u} \neq \boldsymbol{0}$,
- **positiv (bzw. negativ) semidefinit**, wenn $q(\boldsymbol{u}) \ge 0$ (bzw. $\le 0$) für alle $\boldsymbol{u} \neq \boldsymbol{0}$,
- **indefinit**, wenn $q$ sowohl positive als auch negative Werte annimmt.`,
          tags: ['hesse-matrix', 'definitheit'],
        },
        {
          id: 'b12-4-36',
          type: 'theorem',
          number: '12.4.36 & Bsp. 12.4.37',
          title: 'Untersuchung stationärer Punkte mit der Hesse-Matrix',
          scriptPage: '185–186',
          content: String.raw`Sei $f$ in einer offenen Umgebung von $\boldsymbol{x}_0$ zweimal stetig partiell diff'bar und $\nabla f(\boldsymbol{x}_0) = \boldsymbol{0}$:
- $\boldsymbol{H}_f(\boldsymbol{x}_0)$ **positiv definit** $\implies$ lokales **Minimum**.
- $\boldsymbol{H}_f(\boldsymbol{x}_0)$ **negativ definit** $\implies$ lokales **Maximum**.
- $\boldsymbol{H}_f(\boldsymbol{x}_0)$ **indefinit** $\implies$ **Sattelpunkt**.

**Beispiele 12.4.37:**
- $f(x, y) = 4 + x - x^2 - y^2$: $\boldsymbol{x}_0 = (\frac{1}{2}, 0)^\mathrm{T}$, $\boldsymbol{H}_f = \begin{pmatrix}-2 & 0\\0 & -2\end{pmatrix}$, $q(\boldsymbol{u}) = -2u_1^2 - 2u_2^2 < 0$ (neg. definit $\implies$ Maximum).
- $g(x, y) = xy$: $\boldsymbol{x}_0 = (0, 0)^\mathrm{T}$, $\boldsymbol{H}_g = \begin{pmatrix}0 & 1\\1 & 0\end{pmatrix}$, $q(\boldsymbol{u}) = 2u_1 u_2$ (indefinit $\implies$ Sattelpunkt).
- $h_1(x, y) = x^2 + y^4$ und $h_2(x, y) = x^2 - y^4$: beide haben $\boldsymbol{H}(0,0) = \begin{pmatrix}2 & 0\\0 & 0\end{pmatrix}$ (positiv semidefinit — **keine Entscheidung** über die Hesse-Matrix! $h_1$ hat Minimum, $h_2$ hat Sattelpunkt).`,
          tags: ['extrema', 'hesse-matrix', 'sattelpunkt'],
        },
        {
          id: 'b12-4-38',
          type: 'theorem',
          number: '12.4.38',
          title: 'Taylorapproximation in mehreren Variablen',
          scriptPage: '186–187',
          content: String.raw`Das **zweite Taylorpolynom** von $f$ bei $\boldsymbol{x}_0$ lautet:
$$T_2(\boldsymbol{x}) = f(\boldsymbol{x}_0) + \nabla f(\boldsymbol{x}_0)^\mathrm{T}(\boldsymbol{x} - \boldsymbol{x}_0) + \frac{1}{2}(\boldsymbol{x} - \boldsymbol{x}_0)^\mathrm{T}\boldsymbol{H}_f(\boldsymbol{x}_0)(\boldsymbol{x} - \boldsymbol{x}_0).$$
Allgemein heißt für $k$-mal stetig partiell diff'bares $f$ in einer offenen Umgebung von $\boldsymbol{x}_0$ das **$k$-te Taylorpolynom**:
$$T_k(\boldsymbol{x}) := \sum_{|\boldsymbol{i}| \le k} \frac{\partial^{\boldsymbol{i}} f(\boldsymbol{x}_0)}{\boldsymbol{i}!} (\boldsymbol{x} - \boldsymbol{x}_0)^{\boldsymbol{i}},$$
mit der qualitativen Taylorformel für $R_k(\boldsymbol{x}) := f(\boldsymbol{x}) - T_k(\boldsymbol{x})$:
$$\lim_{\boldsymbol{x} \to \boldsymbol{x}_0} \frac{|R_k(\boldsymbol{x})|}{\|\boldsymbol{x} - \boldsymbol{x}_0\|_2^k} = 0.$$`,
          tags: ['taylor', 'multiindex'],
        },
      ],
    },
  ],
};
