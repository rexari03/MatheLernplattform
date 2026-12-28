import type { Chapter } from '../../types/curriculum';

export const ch01: Chapter = {
  id: 1,
  title: 'Reelle Zahlen',
  subtitle: 'Axiome, Ordnung, Schranken, Vollständigkeit und Abzählbarkeit',
  pageRange: '1–14',
  guidingIdeas: [
    'Axiome als Fundament der Analysis: Aus den Axiomen der reellen Zahlen entwickeln wir durch Definitionen, Sätze und Beweise die gesamte Analysis dieses Semesters.',
    'Supremum und Infimum als Ersatz für Maximum und Minimum: Auch ohne größtes oder kleinstes Element kann eine Menge nach oben oder unten begrenzt sein. Wir suchen dann ihre bestmögliche obere bzw. untere Schranke.',
    'Vollständigkeit als Lückenlosigkeit: Im Bereich der rationalen Zahlen kann genau die Zahl fehlen, die eine bestmögliche Schranke bilden würde. Das Vollständigkeitsaxiom der reellen Zahlen schließt solche Lücken aus.',
  ],
  sections: [
    {
      id: '1.1',
      chapterId: 1,
      title: 'Körper',
      pageRange: '1–3',
      estimatedMinutes: 30,
      summary:
        'Axiomatische Einführung der Körperstruktur mit den neun Körperaxiomen (K1)–(K9), Eindeutigkeit der neutralen und inversen Elemente sowie Definition von Differenz und Quotient.',
      learningGoals: [
        'Die neun Körperaxiome (K1)–(K9) präzise benennen und an Beispielen überprüfen können.',
        'Erklären, warum $(\\mathbb{R}, +, \\cdot)$ und $(\\mathbb{Q}, +, \\cdot)$ Körper sind, $(\\mathbb{Z}, +, \\cdot)$ aber nicht.',
        'Differenz und Quotient formal über das additive bzw. multiplikative Inverse definieren.',
      ],
      keyConcepts: [
        { id: 'c1-1-axiome', label: 'Axiomatischer Aufbau & Körperaxiome (K1)–(K9)' },
        { id: 'c1-1-invers', label: 'Eindeutigkeit von $0$, $1$, $-x$ und $x^{-1}$' },
        { id: 'c1-1-beispiele', label: 'Gegenbeispiel $(\\mathbb{Z}, +, \\cdot)$ vs. $\\mathbb{Q}, \\mathbb{R}$' },
        { id: 'c1-1-diff-quot', label: 'Definition von Differenz $x - y$ und Quotient $x/y$' },
      ],
      blocks: [
        {
          id: 'b-1-1-1-intro',
          type: 'remark',
          title: 'Grundidee: Axiomatische Methode',
          scriptPage: '1',
          tags: ['Axiome'],
          content: String.raw`Die Axiome für die reellen Zahlen werden unbewiesen an den Anfang gestellt und lassen sich in drei Gruppen einteilen:
- **Körperaxiome** (Addition und Multiplikation)
- **Anordnungsaxiome** (Ordnungsrelation $\leq$ und Verträglichkeit)
- **Vollständigkeitsaxiom** (Lückenlosigkeit)

Um neue Aussagen zu beweisen, dürfen nur Logik, Mengenlehre und bereits abgeleitete Rechenregeln verwendet werden. Präzise wird $\mathbb{R}$ als *vollständiger angeordneter Körper* eingeführt.`,
        },
        {
          id: 'b-1-1-1-def',
          type: 'definition',
          number: '1.1.1',
          title: 'Körper',
          scriptPage: '2',
          tags: ['Körperaxiome', 'K1–K9'],
          content: String.raw`Ein **Körper** $(K, +, \cdot)$ besteht aus einer Menge $K$ und zwei zweistelligen Verknüpfungen $+$ und $\cdot$ auf $K$ („Addition“ bzw. „Multiplikation“), so dass folgende Axiome erfüllt sind:

- **(K1)** *Assoziativgesetz der Addition:* $\forall x, y, z \in K: x + (y + z) = (x + y) + z$.
- **(K2)** *Existenz der Null:* $\exists 0 \in K \ \forall x \in K: x + 0 = x$.
- **(K3)** *Existenz additiv Inverser:* $\forall x \in K \ \exists (-x) \in K: x + (-x) = 0$.
- **(K4)** *Kommutativgesetz der Addition:* $\forall x, y \in K: x + y = y + x$.
- **(K5)** *Assoziativgesetz der Multiplikation:* $\forall x, y, z \in K: x \cdot (y \cdot z) = (x \cdot y) \cdot z$.
- **(K6)** *Existenz der Eins:* $\exists 1 \in K$ mit $1 \neq 0$, so dass $\forall x \in K: x \cdot 1 = x$.
- **(K7)** *Existenz multiplikativ Inverser:* $\forall x \in K$ mit $x \neq 0 \ \exists x^{-1} \in K: x \cdot x^{-1} = 1$.
- **(K8)** *Kommutativgesetz der Multiplikation:* $\forall x, y \in K: x \cdot y = y \cdot x$.
- **(K9)** *Distributivgesetz:* $\forall x, y, z \in K: x \cdot (y + z) = x \cdot y + x \cdot z$.

Das Distributivgesetz legt das Zusammenspiel der Addition und der Multiplikation fest.`,
        },
        {
          id: 'b-1-1-2-rem',
          type: 'remark',
          number: '1.1.2',
          title: 'Eindeutigkeit neutraler und inverser Elemente',
          scriptPage: '2',
          content: String.raw`- In jedem Körper $K$ sind die neutralen Elemente $0$ und $1$ eindeutig bestimmt.
- Für jedes $x \in K$ ist das additive Inverse $-x$ eindeutig bestimmt (das **Negative** von $x$).
- Für $x \neq 0$ ist auch das multiplikative Inverse $x^{-1}$ eindeutig bestimmt (der **Kehrwert** von $x$).`,
        },
        {
          id: 'b-1-1-3-ex',
          type: 'example',
          number: '1.1.3',
          title: 'Die Körper $\\mathbb{R}$ und $\\mathbb{Q}$',
          scriptPage: '2',
          content: String.raw`- Die reellen Zahlen $\mathbb{R}$ mit der üblichen Addition und Multiplikation bilden einen Körper $(\mathbb{R}, +, \cdot)$.
- Auch die rationalen Zahlen $\mathbb{Q}$ mit der üblichen Addition und Multiplikation bilden einen Körper $(\mathbb{Q}, +, \cdot)$.`,
        },
        {
          id: 'b-1-1-4-ex',
          type: 'example',
          number: '1.1.4',
          title: '$(\\mathbb{Z}, +, \\cdot)$ ist kein Körper',
          scriptPage: '3',
          tags: ['Gegenbeispiel'],
          content: String.raw`$(\mathbb{Z}, +, \cdot)$ ist **kein** Körper, weil nicht alle ganzen Zahlen $x \neq 0$ ein multiplikatives Inverses $x^{-1}$ in $\mathbb{Z}$ besitzen.

Beispielsweise ist $2 \in \mathbb{Z}$, aber $2^{-1} = \frac{1}{2} \notin \mathbb{Z}$ (Axiom (K7) ist verletzt).`,
        },
        {
          id: 'b-1-1-5-rem',
          type: 'remark',
          number: '1.1.5',
          title: 'Nullproduktregel in Körpern',
          scriptPage: '3',
          content: String.raw`Aus den Körperaxiomen lassen sich viele bekannte Rechenregeln ableiten, die dann in allen Körpern $(K, +, \cdot)$ gelten, zum Beispiel:
$$x \cdot y = 0 \iff x = 0 \text{ oder } y = 0.$$
Diese Rechenregeln für $+$ und $\cdot$ werden im weiteren Verlauf vorausgesetzt.`,
        },
        {
          id: 'b-1-1-6-def',
          type: 'definition',
          number: '1.1.6',
          title: 'Differenz und Quotient',
          scriptPage: '3',
          content: String.raw`Sei $K$ ein Körper. Für alle $x, y \in K$ definiert man:
- die **Differenz** $x - y := x + (-y)$,
- den **Quotienten** $\frac{x}{y} := x / y := x \cdot y^{-1}$ für $y \neq 0$.

Insbesondere gilt damit $x^{-1} = 1/x$ für $x \neq 0$.`,
        },
        {
          id: 'b-1-1-7-rem',
          type: 'remark',
          number: '1.1.7',
          title: 'Rechengesetze für Differenzen und Quotienten',
          scriptPage: '3',
          content: String.raw`Aus den Körperaxiomen folgen unter anderem:
$$-(x + y) = -x - y \quad \text{und} \quad -(x \cdot y) = (-x) \cdot y = x \cdot (-y)$$
sowie die bekannten Gesetze zum Bruchrechnen, etwa für $u, v, x, y \in K \setminus \{0\}$:
$$\frac{\frac{u}{v}}{\frac{x}{y}} = \frac{u}{v} \cdot \frac{y}{x} = \frac{uy}{vx}.$$`,
        },
      ],
    },
    {
      id: '1.2',
      chapterId: 1,
      title: 'Angeordnete Körper',
      pageRange: '3–6',
      estimatedMinutes: 35,
      summary:
        'Lineare Ordnungen (O1)–(O4), angeordnete Körper mit (A1)–(A2), Intervalle und Halbstrahlen, Betrag, Dreiecksungleichung und $\\varepsilon$-Umgebungen.',
      learningGoals: [
        'Zwischen partieller und linearer (totaler) Ordnung unterscheiden können.',
        'Die Anordnungsaxiome (O1)–(O4) und Monotonieaxiome (A1)–(A2) anwenden und erklären, warum $\\mathbb{C}$ nicht anordenbar ist.',
        'Betragsungleichungen sicher in Intervallschreibweise und $\\varepsilon$-Umgebungen umformen.',
      ],
      keyConcepts: [
        { id: 'c1-2-ordnung', label: 'Lineare Ordnung (O1)–(O4) & Monotonie (A1)–(A2)' },
        { id: 'c1-2-complex', label: 'Warum $\\mathbb{C}$ nicht angeordnet werden kann' },
        { id: 'c1-2-intervalle', label: 'Intervalle, Halbstrahlen & Intervalllänge' },
        { id: 'c1-2-betrag', label: 'Betrag, Abstand & Dreiecksungleichung' },
        { id: 'c1-2-eps', label: '$\\varepsilon$-Umgebung $U_\\varepsilon(x_0)$' },
      ],
      blocks: [
        {
          id: 'b-1-2-1-def',
          type: 'definition',
          number: '1.2.1',
          title: 'Lineare (totale) Ordnung',
          scriptPage: '3',
          tags: ['O1–O4'],
          content: String.raw`Eine Relation $\leq$ auf einer Menge $K$ heißt **lineare** (oder **totale**) **Ordnung** auf $K$, wenn gilt:
- **(O1)** *Reflexivität:* $x \leq x$ für alle $x \in K$.
- **(O2)** *Transitivität:* Aus $x \leq y$ und $y \leq z$ folgt $x \leq z$ für alle $x, y, z \in K$.
- **(O3)** *Antisymmetrie:* Aus $x \leq y$ und $y \leq x$ folgt $x = y$ für alle $x, y \in K$.
- **(O4)** *Totalität:* Für alle $x, y \in K$ gilt $x \leq y$ oder $y \leq x$.`,
        },
        {
          id: 'b-1-2-2-ex',
          type: 'example',
          number: '1.2.2',
          title: 'Übliche Ordnung auf Zahlbereichen',
          scriptPage: '4',
          content: String.raw`Die übliche Ordnungsrelation $\leq$ („kleiner oder gleich“) auf $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$ bzw. $\mathbb{R}$ ist jeweils eine lineare Ordnung.`,
        },
        {
          id: 'b-1-2-3-ex',
          type: 'example',
          number: '1.2.3',
          title: 'Partielle, aber keine lineare Ordnung',
          scriptPage: '4',
          tags: ['Gegenbeispiel'],
          content: String.raw`Die Teilmengenbeziehung $\subseteq$ auf der Potenzmenge $\mathcal{P}X$ einer Menge $X$ mit mindestens zwei Elementen ist eine *(partielle)* Ordnung (Reflexivität, Transitivität, Antisymmetrie gelten), aber **keine** lineare Ordnung, da z. B. für zwei verschiedene Elemente $a \neq b$ weder $\{a\} \subseteq \{b\}$ noch $\{b\} \subseteq \{a\}$ gilt.`,
        },
        {
          id: 'b-1-2-4-def',
          type: 'definition',
          number: '1.2.4',
          title: 'Angeordneter Körper',
          scriptPage: '4',
          tags: ['A1–A2'],
          content: String.raw`Ein **angeordneter Körper** $(K, +, \cdot, \leq)$ ist ein Körper $(K, +, \cdot)$ zusammen mit einer linearen Ordnung $\leq$ auf $K$, so dass zusätzlich gilt:
- **(A1)** *Monotonie der Addition:* Für alle $x, y, z \in K$: Aus $x \leq y$ folgt $x + z \leq y + z$.
- **(A2)** *Monotonie der Multiplikation:* Für alle $x, y, z \in K$: Aus $x \leq y$ und $0 \leq z$ folgt $x \cdot z \leq y \cdot z$.`,
        },
        {
          id: 'b-1-2-5-rem',
          type: 'remark',
          number: '1.2.5',
          title: 'Nichtnegativität von Quadraten',
          scriptPage: '4',
          content: String.raw`Aus den Axiomen für angeordnete Körper $K$ folgen die bekannten Ungleichungsregeln, insbesondere:
$$0 \leq x \cdot x = x^2 \quad \text{für alle } x \in K.$$`,
        },
        {
          id: 'b-1-2-6-def',
          type: 'definition',
          number: '1.2.6',
          title: 'Strikte Ordnung und Vorzeichenbegriffe',
          scriptPage: '4',
          content: String.raw`Sei $\leq$ eine Ordnungsrelation. Die zugehörige **strikte Ordnung** $<$ („echt kleiner“) ist definiert durch:
$$x < y \iff x \leq y \text{ und } x \neq y.$$
Außerdem steht $x \geq y$ für $y \leq x$ und $x > y$ für $y < x$. In einem angeordneten Körper $K$ heißt $x \in K$:
- **positiv**, falls $x > 0$; **negativ**, falls $x < 0$;
- **nicht-negativ**, falls $x \geq 0$; **nicht-positiv**, falls $x \leq 0$.`,
        },
        {
          id: 'b-1-2-7-ex',
          type: 'example',
          number: '1.2.7',
          title: 'Angeordnete Körper $\\mathbb{R}$ und $\\mathbb{Q}$',
          scriptPage: '4',
          content: String.raw`$\mathbb{R}$ und $\mathbb{Q}$ sind mit den üblichen Verknüpfungen und der üblichen Ordnung angeordnete Körper.`,
        },
        {
          id: 'b-1-2-8-pitfall',
          type: 'pitfall',
          number: '1.2.8',
          title: '$\\mathbb{C}$ lässt sich nicht anordnen',
          scriptPage: '5',
          tags: ['Klausurfalle'],
          content: String.raw`Der Körper $\mathbb{C}$ der komplexen Zahlen lässt sich **nicht** zu einem angeordneten Körper machen. Denn in jedem angeordneten Körper $K$ gelten $-1 < 0$ (da $1 = 1^2 > 0$) und $x^2 \geq 0$ für alle $x \in K$. In $\mathbb{C}$ ist aber $i^2 = -1 < 0$ — Widerspruch.`,
        },
        {
          id: 'b-1-2-9-def',
          type: 'definition',
          number: '1.2.9',
          title: 'Intervalle und Halbstrahlen in $\\mathbb{R}$',
          scriptPage: '5',
          content: String.raw`Für $a, b \in \mathbb{R}$ definieren wir:
$$\begin{aligned}
[a, b] &:= \{x \in \mathbb{R} \mid a \leq x \leq b\} && \text{(abgeschlossenes Intervall)}, \\
(a, b) &:= \{x \in \mathbb{R} \mid a < x < b\} && \text{(offenes Intervall)}, \\
[a, b) &:= \{x \in \mathbb{R} \mid a \leq x < b\} && \text{(rechts offenes Intervall)}, \\
(a, b] &:= \{x \in \mathbb{R} \mid a < x \leq b\} && \text{(links offenes Intervall)}.
\end{aligned}$$
Unbeschränkte Intervalle sind $(-\infty, \infty) := \mathbb{R}$ und die **Halbstrahlen**:
$$(-\infty, b] := \{x \in \mathbb{R} \mid x \leq b\}, \quad [a, \infty) := \{x \in \mathbb{R} \mid a \leq x\},$$
$$(-\infty, b) := \{x \in \mathbb{R} \mid x < b\}, \quad (a, \infty) := \{x \in \mathbb{R} \mid a < x\}.$$
Die **Länge** eines endlichen offenen, halboffenen oder abgeschlossenen Intervalls von $a$ bis $b$ (mit $a \leq b$) ist $b - a$.`,
        },
        {
          id: 'b-1-2-10-def',
          type: 'definition',
          number: '1.2.10',
          title: 'Betrag und Abstand',
          scriptPage: '5',
          content: String.raw`Sei $K$ ein angeordneter Körper.
- Der **Betrag** einer Zahl $x \in K$ ist definiert als
$$|x| := \begin{cases} x & \text{für } x \geq 0, \\ -x & \text{für } x < 0. \end{cases}$$
- Der **Abstand** zweier Zahlen $x, y \in K$ ist definiert als $|x - y|$.

Es folgt $|-x| = |x|$ sowie $-|x| \leq x \leq |x|$.`,
        },
        {
          id: 'b-1-2-11-rem',
          type: 'remark',
          number: '1.2.11',
          title: 'Rechenregeln für den Betrag & Dreiecksungleichung',
          scriptPage: '5–6',
          tags: ['Dreiecksungleichung'],
          content: String.raw`In jedem angeordneten Körper gelten:
- $|x| \geq 0$, und $|x| = 0 \iff x = 0$.
- $|x \cdot y| = |x| \cdot |y|$.
- $|x + y| \leq |x| + |y|$ (**Dreiecksungleichung**).`,
        },
        {
          id: 'b-1-2-12-lem',
          type: 'lemma',
          number: '1.2.12',
          title: 'Betragsungleichungen und Intervalle',
          scriptPage: '6',
          content: String.raw`Seien $x, x_0 \in \mathbb{R}$ und $\varepsilon \in \mathbb{R}$ mit $\varepsilon > 0$. Dann gilt:
$$\begin{aligned}
|x| < \varepsilon &\iff -\varepsilon < x < \varepsilon \iff x \in (-\varepsilon, \varepsilon), \\
|x - x_0| < \varepsilon &\iff x_0 - \varepsilon < x < x_0 + \varepsilon \iff x \in (x_0 - \varepsilon, x_0 + \varepsilon).
\end{aligned}$$
Ebenso gelten die Aussagen, wenn überall $<$ durch $\leq$ und offene durch abgeschlossene Intervalle ersetzt werden.`,
        },
        {
          id: 'b-1-2-13-def',
          type: 'definition',
          number: '1.2.13',
          title: '$\\varepsilon$-Umgebung',
          scriptPage: '6',
          tags: ['Umgebung'],
          content: String.raw`Seien $x_0 \in \mathbb{R}$ und $\varepsilon > 0$. Die Menge
$$U_\varepsilon(x_0) := \{x \in \mathbb{R} \mid |x - x_0| < \varepsilon\} = (x_0 - \varepsilon, x_0 + \varepsilon)$$
heißt **$\varepsilon$-Umgebung** von $x_0$. Sie hat den *Mittelpunkt* $x_0$, den *Radius* $\varepsilon$ und die *Länge* $2\varepsilon$. Die Randpunkte $x_0 - \varepsilon$ und $x_0 + \varepsilon$ gehören **nicht** dazu.`,
        },
      ],
    },
    {
      id: '1.3',
      chapterId: 1,
      title: 'Schranken',
      pageRange: '6–9',
      estimatedMinutes: 35,
      summary:
        'Obere/untere Schranken, Beschränktheit, Maximum/Minimum sowie Supremum/Infimum und deren alternative $\\varepsilon$-Charakterisierung.',
      learningGoals: [
        'Obere/untere Schranken, Maximum/Minimum und Supremum/Infimum einer Menge sicher bestimmen.',
        'Erklären, warum eine Menge wie $(0, 1)$ kein Maximum/Minimum, aber sehr wohl Supremum und Infimum besitzt.',
        'Den praktischen Nachweis von $a = \\sup M$ bzw. $b = \\inf M$ über Satz 1.3.11 führen.',
      ],
      keyConcepts: [
        { id: 'c1-3-schranken', label: 'Obere/untere Schranke & Beschränktheit' },
        { id: 'c1-3-maxmin', label: 'Maximum $\\max M$ und Minimum $\\min M$' },
        { id: 'c1-3-supinf', label: 'Supremum $\\sup M$ und Infimum $\\inf M$' },
        { id: 'c1-3-alt-char', label: 'Alternative $\\varepsilon$-Charakterisierung (Satz 1.3.11)' },
      ],
      blocks: [
        {
          id: 'b-1-3-1-def',
          type: 'definition',
          number: '1.3.1',
          title: 'Obere/untere Schranke und Beschränktheit',
          scriptPage: '6',
          content: String.raw`Sei $M$ eine Teilmenge eines angeordneten Körpers $K$.
- $a \in K$ heißt **obere Schranke** von $M$, wenn $x \leq a$ für alle $x \in M$ gilt.
- $b \in K$ heißt **untere Schranke** von $M$, wenn $b \leq x$ für alle $x \in M$ gilt.
- $M$ heißt **nach oben beschränkt**, wenn $M$ eine obere Schranke besitzt.
- $M$ heißt **nach unten beschränkt**, wenn $M$ eine untere Schranke besitzt.
- $M$ heißt **beschränkt**, wenn $M$ sowohl nach oben als auch nach unten beschränkt ist.`,
        },
        {
          id: 'b-1-3-2-def',
          type: 'definition',
          number: '1.3.2',
          title: 'Maximum und Minimum',
          scriptPage: '7',
          content: String.raw`Sei $M$ eine Teilmenge eines angeordneten Körpers $K$.
- Eine obere Schranke $a$ von $M$ mit $a \in M$ heißt **größtes Element** oder **Maximum** von $M$, geschrieben $a = \max M$.
- Eine untere Schranke $b$ von $M$ mit $b \in M$ heißt **kleinstes Element** oder **Minimum** von $M$, geschrieben $b = \min M$.`,
        },
        {
          id: 'b-1-3-3-rem',
          type: 'remark',
          number: '1.3.3',
          title: 'Eindeutigkeit von Maximum und Minimum',
          scriptPage: '7',
          content: String.raw`Eine Menge kann im Allgemeinen mehrere obere bzw. untere Schranken besitzen. Dagegen sind Maximum und Minimum — sofern sie existieren — eindeutig bestimmt.`,
        },
        {
          id: 'b-1-3-4-ex',
          type: 'example',
          number: '1.3.4–1.3.6',
          title: 'Schranken, Maximum und Minimum konkreter Mengen',
          scriptPage: '7',
          content: String.raw`- **$M = [0, 1] \subseteq \mathbb{R}$:** beschränkt; jedes $a \geq 1$ ist obere, jedes $b \leq 0$ untere Schranke; $\max M = 1$, $\min M = 0$.
- **$M = \{x^2 \mid x \in \mathbb{R}\}$:** nach unten beschränkt mit $\min M = 0$, aber nicht nach oben beschränkt (kein Maximum).
- **$M = (0, 1) \subseteq \mathbb{R}$:** hat dieselben oberen und unteren Schranken wie $[0, 1]$, aber **weder Maximum noch Minimum**: Zu jedem $a \in (0, 1)$ liegt z. B. $x = \frac{a+1}{2}$ in $(0, 1)$ mit $a < x$ (dual für das Minimum).`,
        },
        {
          id: 'b-1-3-7-def',
          type: 'definition',
          number: '1.3.7',
          title: 'Supremum und Infimum',
          scriptPage: '8',
          content: String.raw`Sei $M$ eine Teilmenge eines angeordneten Körpers $K$.
- $a \in K$ heißt **Supremum** von $M$, geschrieben $a = \sup M$, wenn $a$ die *kleinste obere Schranke* von $M$ ist:
  1. *(Schranke)* $x \leq a$ für alle $x \in M$.
  2. *(Bestmöglichkeit)* Ist auch $a'$ obere Schranke von $M$, so gilt $a \leq a'$.
- $b \in K$ heißt **Infimum** von $M$, geschrieben $b = \inf M$, wenn $b$ die *größte untere Schranke* von $M$ ist:
  1. *(Schranke)* $b \leq x$ für alle $x \in M$.
  2. *(Bestmöglichkeit)* Ist auch $b'$ untere Schranke von $M$, so gilt $b' \leq b$.`,
        },
        {
          id: 'b-1-3-8-rem',
          type: 'remark',
          number: '1.3.8',
          title: 'Eindeutigkeit von Supremum und Infimum',
          scriptPage: '8',
          content: String.raw`Ein Supremum bzw. Infimum einer Menge ist — falls es existiert — eindeutig bestimmt. Jede Menge hat also höchstens ein Supremum bzw. Infimum.`,
        },
        {
          id: 'b-1-3-9-ex',
          type: 'example',
          number: '1.3.9',
          title: 'Supremum und Infimum von $(0, 1)$ und $(0, 1]$',
          scriptPage: '8',
          content: String.raw`- Für $M = (0, 1)$ ist $\sup M = 1 \notin M$ und $\inf M = 0 \notin M$.
- Für $M = (0, 1]$ ist $\sup M = 1 \in M$ (also auch $\max M = 1$) und $\inf M = 0 \notin M$ (kein Minimum).`,
        },
        {
          id: 'b-1-3-10-thm',
          type: 'theorem',
          number: '1.3.10',
          title: 'Zusammenhang zwischen Maximum/Minimum und Supremum/Infimum',
          scriptPage: '8',
          content: String.raw`- Hat eine Menge $M$ ein Maximum, so ist dieses auch das Supremum von $M$.
- Hat $M$ ein Supremum $a$ und ist $a \in M$, so ist $a$ auch das Maximum von $M$.
- Analoge Aussagen gelten für Minimum und Infimum einer Menge.`,
        },
        {
          id: 'b-1-3-11-thm',
          type: 'theorem',
          number: '1.3.11',
          title: 'Alternative Charakterisierung von Supremum und Infimum',
          scriptPage: '9',
          tags: ['Klausurrelevant', 'Beweis'],
          content: String.raw`Seien $K$ ein angeordneter Körper, $M \subseteq K$ und $a, b \in K$.
- Es gilt genau dann $a = \sup M$, wenn:
  1. *(Schranke)* $a$ ist eine obere Schranke von $M$.
  2. *(Bestmöglichkeit)* Zu jedem $\varepsilon > 0$ gibt es ein $x \in M$ mit $a - \varepsilon < x$.
- Es gilt genau dann $b = \inf M$, wenn:
  1. *(Schranke)* $b$ ist eine untere Schranke von $M$.
  2. *(Bestmöglichkeit)* Zu jedem $\varepsilon > 0$ gibt es ein $x \in M$ mit $x < b + \varepsilon$.

*Merke:* Verkleinert man $a$ zu $a - \varepsilon$, ist es keine obere Schranke mehr; vergrößert man $b$ zu $b + \varepsilon$, ist es keine untere Schranke mehr.`,
          proof: String.raw`Wir zeigen die Behauptung für das Supremum; die für das Infimum ergibt sich dual.

**„$\implies$“:** Sei $a = \sup M$. Bedingung (1) gilt nach Definition. Zu (2): Sei $\varepsilon > 0$. *Annahme:* Es gibt kein $x \in M$ mit $a - \varepsilon < x$. Dann gilt $x \leq a - \varepsilon$ für alle $x \in M$, also ist $a - \varepsilon$ eine obere Schranke von $M$, die echt kleiner als $a$ ist — Widerspruch zur Minimalität von $a$. Somit existiert ein $x \in M$ mit $a - \varepsilon < x$.

**„$\Longleftarrow$“:** Es gelten (1) und (2). Sei $a'$ eine weitere obere Schranke von $M$. Zu zeigen: $a \leq a'$. *Annahme:* $a' < a$. Dann ist $\varepsilon := a - a' > 0$. Nach (2) existiert ein $x \in M$ mit $a' = a - \varepsilon < x$. Also ist $a'$ keine obere Schranke von $M$ — Widerspruch. Daher gilt $a \leq a'$.`,
        },
        {
          id: 'b-1-3-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Supremum vs. Maximum & leere Menge',
          scriptPage: '8–9',
          tags: ['Klausurfalle'],
          content: String.raw`- Das Supremum einer Menge muss **nicht** in der Menge liegen! Verwechsle $\sup M$ niemals mit $\max M$ (z. B. $\sup(0, 1) = 1$, aber $\max(0, 1)$ existiert nicht).
- Eine Schranke muss nicht eindeutig sein, wohl aber $\sup M$ und $\inf M$ (falls sie existieren).
- Im Nachweis nach Satz 1.3.11 genügt es **nicht**, nur (2) zu prüfen — Bedingung (1) (dass $a$ wirklich eine obere Schranke ist!) muss immer mit gezeigt werden.`,
        },
      ],
    },
    {
      id: '1.4',
      chapterId: 1,
      title: 'Vollständigkeit',
      pageRange: '9–13',
      estimatedMinutes: 40,
      summary:
        'Das Vollständigkeitsaxiom (V), Irrationalität von $\\sqrt{2}$ und Unvollständigkeit von $\\mathbb{Q}$, axiomatische Definition von $\\mathbb{R}$, Archimedisches Prinzip und Dichtheit von $\\mathbb{Q}$ in $\\mathbb{R}$.',
      learningGoals: [
        'Das Vollständigkeitsaxiom (V) und die äquivalente Infimums-Charakterisierung formulieren.',
        'Den Widerspruchsbeweis für die Irrationalität von $\\sqrt{2}$ selbstständig durchführen.',
        'Das Archimedische Prinzip anwenden, z. B. zum Beweis von $\\inf\\{1/n \\mid n \\in \\mathbb{N}\\} = 0$.',
      ],
      keyConcepts: [
        { id: 'c1-4-vollst', label: 'Vollständigkeitsaxiom (V) & Infimums-Äquivalenz' },
        { id: 'c1-4-sqrt2', label: 'Irrationalität von $\\sqrt{2}$ & Unvollständigkeit von $\\mathbb{Q}$' },
        { id: 'c1-4-reell', label: '$\\mathbb{R}$ als eindeutiger vollständiger angeordneter Körper' },
        { id: 'c1-4-arch', label: 'Archimedisches Prinzip & Dichtheit von $\\mathbb{Q}$ in $\\mathbb{R}$' },
      ],
      blocks: [
        {
          id: 'b-1-4-1-def',
          type: 'definition',
          number: '1.4.1',
          title: 'Vollständigkeit',
          scriptPage: '10',
          tags: ['Vollständigkeitsaxiom', 'V'],
          content: String.raw`Ein angeordneter Körper $K$ heißt **vollständig**, wenn gilt:

**(V)** *Jede nichtleere, nach oben beschränkte Teilmenge von $K$ besitzt ein Supremum (in $K$).*`,
        },
        {
          id: 'b-1-4-2-thm',
          type: 'theorem',
          number: '1.4.2',
          title: 'Alternative Charakterisierung der Vollständigkeit',
          scriptPage: '10',
          content: String.raw`Ein angeordneter Körper $K$ ist genau dann vollständig, wenn jede nichtleere, nach unten beschränkte Teilmenge von $K$ ein Infimum besitzt.`,
          proof: String.raw`Sei $M \subseteq K$ und $-M := \{-x \mid x \in M\}$. Dann gilt:
- $M$ ist genau dann nach oben beschränkt, wenn $-M$ nach unten beschränkt ist.
- $M$ hat genau dann ein Supremum $s$, wenn $-M$ ein Infimum $-s$ hat.

Daraus folgt die Äquivalenz unmittelbar.`,
        },
        {
          id: 'b-1-4-3-thm',
          type: 'theorem',
          number: '1.4.3',
          title: 'Irrationalität von $\\sqrt{2}$',
          scriptPage: '10–11',
          tags: ['Klassischer Beweis'],
          content: String.raw`Es gibt keine rationale Zahl $x \in \mathbb{Q}$, die die Gleichung $x^2 = 2$ erfüllt.`,
          proof: String.raw`*Annahme:* Es existiert ein $x \in \mathbb{Q}$ mit $x^2 = 2$. Wir schreiben $x = \frac{m}{n}$ vollständig gekürzt, wobei $m, n \in \mathbb{Z}$ **teilerfremd** sind ($n \neq 0$).

Aus $\frac{m^2}{n^2} = 2$ folgt $m^2 = 2n^2$. Also ist $m^2$ gerade. Da das Quadrat einer ungeraden Zahl stets ungerade ist, muss auch $m$ gerade sein: $m = 2k$ für ein $k \in \mathbb{Z}$.

Einsetzen liefert $4k^2 = 2n^2$, also $n^2 = 2k^2$. Damit ist auch $n^2$ und folglich $n$ gerade.

Beide Zahlen $m$ und $n$ sind also durch $2$ teilbar — **Widerspruch** zur Teilerfremdheit!`,
        },
        {
          id: 'b-1-4-4-rem',
          type: 'remark',
          number: '1.4.4',
          title: 'Irrationalität von Primzahlwurzeln',
          scriptPage: '11',
          content: String.raw`Allgemeiner gilt für jede Primzahl $p$, dass $\sqrt{p} \notin \mathbb{Q}$.`,
        },
        {
          id: 'b-1-4-5-thm',
          type: 'theorem',
          number: '1.4.5',
          title: 'Unvollständigkeit von $\\mathbb{Q}$',
          scriptPage: '11',
          content: String.raw`Die nichtleere und beschränkte Teilmenge
$$M := \{x \in \mathbb{Q} \mid x \geq 0 \text{ und } x^2 < 2\}$$
hat im angeordneten Körper $\mathbb{Q}$ der rationalen Zahlen **kein** Supremum.`,
          proof: String.raw`*Beweisskizze:* Es ist $M = \{x \in \mathbb{Q} \mid 0 \leq x < \sqrt{2}\}$. Die Menge der oberen Schranken in $\mathbb{Q}$ ist $S := \{y \in \mathbb{Q} \mid \sqrt{2} \leq y\}$. Man kann zeigen (z. B. durch rationale Approximation mit dem Heron-Verfahren), dass es zu jedem $y \in S$ ein $y' \in S$ mit $y' < y$ gibt. Da $\sqrt{2} \notin \mathbb{Q}$, hat $S$ kein kleinstes Element; $M$ besitzt in $\mathbb{Q}$ also kein Supremum.`,
        },
        {
          id: 'b-1-4-6-def',
          type: 'definition',
          number: '1.4.6',
          title: 'Die reellen Zahlen $\\mathbb{R}$',
          scriptPage: '11',
          content: String.raw`Die Struktur $(\mathbb{R}, +, \cdot, \leq)$ der **reellen Zahlen** ist ein vollständiger angeordneter Körper, erfüllt also:
- die **Körperaxiome** (K1)–(K9),
- die **Anordnungsaxiome** (O1)–(O4) und (A1), (A2),
- das **Vollständigkeitsaxiom** (V).`,
        },
        {
          id: 'b-1-4-7-rem',
          type: 'remark',
          number: '1.4.7–1.4.8',
          title: 'Eindeutigkeit bis auf Isomorphie & Zahlbereichsinklusionen',
          scriptPage: '11–12',
          content: String.raw`- Die Axiome eines vollständigen angeordneten Körpers legen $\mathbb{R}$ bis auf Isomorphie (Strukturgleichheit) eindeutig fest.
- Wir schreiben $\mathbb{N} = \{1, 2, 3, \dots\}$ und $\mathbb{N}_0 = \{0, 1, 2, 3, \dots\}$. Es gilt die echte Inklusionskette:
$$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}.$$`,
        },
        {
          id: 'b-1-4-9-thm',
          type: 'theorem',
          number: '1.4.9',
          title: 'Archimedisches Prinzip',
          scriptPage: '12',
          tags: ['Klausurrelevant', 'Beweis'],
          content: String.raw`1. Für jedes $x \in \mathbb{R}$ existiert ein $n \in \mathbb{N}$ mit $n > x$. *(Jede reelle Zahl wird von einer natürlichen übertroffen.)*
2. Für jedes $\varepsilon \in \mathbb{R}$ mit $\varepsilon > 0$ existiert ein $n \in \mathbb{N}$ mit $\frac{1}{n} < \varepsilon$.`,
          proof: String.raw`**Zu (1):** *Annahme:* Es gibt ein $x \in \mathbb{R}$ mit $n \leq x$ für alle $n \in \mathbb{N}$. Dann ist $\mathbb{N}$ nichtleer und nach oben beschränkt. Nach dem Vollständigkeitsaxiom (V) existiert $a := \sup \mathbb{N}$. Dann ist $a - 1$ keine obere Schranke von $\mathbb{N}$, also gibt es ein $n \in \mathbb{N}$ mit $a - 1 < n$, d. h. $a < n + 1$. Da mit $n \in \mathbb{N}$ auch $n + 1 \in \mathbb{N}$ liegt, ist $a$ keine obere Schranke von $\mathbb{N}$ — **Widerspruch**.

**Zu (2):** Wende (1) auf $x := \frac{1}{\varepsilon} > 0$ an: Es existiert $n \in \mathbb{N}$ mit $n > \frac{1}{\varepsilon}$, äquivalent zu $\frac{1}{n} < \varepsilon$.`,
        },
        {
          id: 'b-1-4-10-ex',
          type: 'example',
          number: '1.4.10',
          title: 'Bestimmung von $\\inf\\{\\frac{1}{n} \\mid n \\in \\mathbb{N}\\} = 0$',
          scriptPage: '12',
          content: String.raw`Für $M = \left\{\frac{1}{n} \mid n \in \mathbb{N}\right\} = \left\{1, \frac{1}{2}, \frac{1}{3}, \dots\right\}$ gilt $\inf M = 0$.

1. *(Schranke)* $0 \leq \frac{1}{n}$ für alle $n \in \mathbb{N}$, also ist $0$ untere Schranke von $M$.
2. *(Bestmöglichkeit)* Sei $\varepsilon > 0$. Gesucht ist ein $n \in \mathbb{N}$ mit $\frac{1}{n} < 0 + \varepsilon \iff n > \frac{1}{\varepsilon}$. Nach dem Archimedischen Prinzip existiert ein solches $n$. Für $x := \frac{1}{n} \in M$ gilt $x < 0 + \varepsilon$, also ist $0 + \varepsilon$ keine untere Schranke mehr.`,
        },
        {
          id: 'b-1-4-11-thm',
          type: 'theorem',
          number: '1.4.11',
          title: '$\\mathbb{Q}$ liegt dicht in $\\mathbb{R}$',
          scriptPage: '13',
          content: String.raw`Für alle $a, b \in \mathbb{R}$ mit $a < b$ existiert ein $q \in \mathbb{Q}$ mit
$$a < q < b.$$
Daraus folgt, dass zwischen je zwei verschiedenen reellen Zahlen sogar unendlich viele rationale Zahlen liegen.`,
        },
      ],
    },
    {
      id: '1.5',
      chapterId: 1,
      title: 'Exkurs: Abzählbare Mengen',
      pageRange: '13–14',
      estimatedMinutes: 20,
      summary:
        'Vergleich der Mächtigkeit unendlicher Mengen über Bijektionen: Abzählbarkeit von $\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}$ und Überabzählbarkeit von $\\mathbb{R}$ und $\\mathbb{R} \\setminus \\mathbb{Q}$.',
      learningGoals: [
        'Gleichmächtigkeit, abzählbar unendlich, abzählbar und überabzählbar definieren.',
        'Eine explizite Bijektion zwischen $\\mathbb{N}$ und $\\mathbb{Z}$ angeben.',
        'Die Mächtigkeiten von $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$, $\\mathbb{R}$ und $\\mathbb{R} \\setminus \\mathbb{Q}$ richtig einordnen.',
      ],
      keyConcepts: [
        { id: 'c1-5-gleichmaechtig', label: 'Gleichmächtigkeit über Bijektionen $|A| = |B|$' },
        { id: 'c1-5-abzaehlbar', label: 'Abzählbar vs. überabzählbar' },
        { id: 'c1-5-cantor', label: 'Cantorsche Diagonalargumente ($\\mathbb{Q}$ vs. $\\mathbb{R}$)' },
      ],
      blocks: [
        {
          id: 'b-1-5-1-def',
          type: 'definition',
          number: '1.5.1',
          title: 'Gleichmächtigkeit',
          scriptPage: '13',
          content: String.raw`Zwei Mengen $A$ und $B$ sind **gleichmächtig**, geschrieben $|A| = |B|$, wenn es eine bijektive Abbildung $f : A \to B$ gibt.

*Beispiel 1.5.2:* Die Mengen $\{0, 1, 2\}$ und $\{a, b, c\}$ sind gleichmächtig.`,
        },
        {
          id: 'b-1-5-3-def',
          type: 'definition',
          number: '1.5.3',
          title: 'Abzählbarkeit und Überabzählbarkeit',
          scriptPage: '13',
          content: String.raw`Eine Menge heißt:
- **abzählbar unendlich**, wenn sie zu $\mathbb{N}$ gleichmächtig ist;
- **abzählbar**, wenn sie endlich oder abzählbar unendlich ist;
- **überabzählbar**, wenn sie nicht abzählbar ist.

Die Elemente einer abzählbaren Menge können also „durchnummeriert“ werden.`,
        },
        {
          id: 'b-1-5-4-ex',
          type: 'example',
          number: '1.5.4',
          title: '$\\mathbb{N}$ und $\\mathbb{Z}$ sind abzählbar unendlich',
          scriptPage: '13–14',
          content: String.raw`- $\mathbb{N}$ ist abzählbar unendlich (Identität $\mathrm{id}_\mathbb{N}$ ist bijektiv).
- $\mathbb{Z}$ ist abzählbar unendlich über die Bijektion $f : \mathbb{N} \to \mathbb{Z}$:
$$1 \mapsto 0, \quad 2 \mapsto 1, \quad 3 \mapsto -1, \quad 4 \mapsto 2, \quad 5 \mapsto -2, \quad 6 \mapsto 3, \quad 7 \mapsto -3, \ \dots$$`,
        },
        {
          id: 'b-1-5-5-thm',
          type: 'theorem',
          number: '1.5.5',
          title: 'Mächtigkeit von $\\mathbb{Q}$ und $\\mathbb{R}$',
          scriptPage: '14',
          content: String.raw`- Die Menge $\mathbb{Q}$ der rationalen Zahlen ist **abzählbar**. *(Erstes Cantorsches Diagonalargument)*
- Die Menge $\mathbb{R}$ der reellen Zahlen ist dagegen **überabzählbar**. *(Zweites Cantorsches Diagonalargument)*
- Damit ist auch die Menge $\mathbb{R} \setminus \mathbb{Q}$ der irrationalen Zahlen **überabzählbar**.`,
        },
        {
          id: 'b-1-5-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: „Dicht“ bedeutet nicht „überabzählbar“!',
          scriptPage: '14',
          tags: ['Klausurfalle'],
          content: String.raw`$\mathbb{Q}$ liegt dicht in $\mathbb{R}$ (zwischen je zwei reellen Zahlen liegen unendlich viele rationale Zahlen), dennoch ist $\mathbb{Q}$ nur **abzählbar**. Die „meisten“ reellen Zahlen sind irrational ($\mathbb{R} \setminus \mathbb{Q}$ ist überabzählbar).`,
        },
      ],
    },
  ],
};
