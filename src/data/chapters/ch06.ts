import type { Chapter } from '../../types/curriculum';

export const ch06: Chapter = {
  id: 6,
  title: 'Stetigkeit und Grenzwerte II',
  subtitle: 'Hauptsätze über stetige Funktionen, gleichmäßige Konvergenz und Umkehrfunktionen',
  pageRange: '66–81',
  guidingIdeas: [
    String.raw`Stetigkeit garantiert Zwischenwerte und Extremwerte: Eine stetige Funktion auf einem abgeschlossenen Intervall $[a, b]$ nimmt jeden Wert zwischen $f(a)$ und $f(b)$ an und besitzt dort ein globales Maximum und Minimum.`,
    String.raw`Gleichmäßige Konvergenz erfasst alle Stellen zugleich: Während punktweise Konvergenz „Ausreißer“ an wechselnden Stellen zulässt, müssen bei gleichmäßiger Konvergenz ab einem gemeinsamen Index $n_0$ alle Graphen in einem beliebig schmalen „Schlauch“ um die Grenzfunktion liegen.`,
  ],
  sections: [
    {
      id: '6.1',
      chapterId: 6,
      title: 'Hauptsätze über stetige Funktionen',
      pageRange: '66–71',
      summary: String.raw`Die drei zentralen Sätze über stetige Funktionen auf abgeschlossenen Intervallen: Nullstellensatz (mit Bisektionsbeweis), Zwischenwertsatz sowie Satz vom Maximum und Minimum (mit Bolzano-Weierstraß).`,
      learningGoals: [
        String.raw`Den Nullstellensatz (6.1.1) inklusive aller Voraussetzungen und der Beweisidee per Intervallschachtelung beherrschen.`,
        String.raw`Die Äquivalenz von Nullstellen- und Zwischenwertsatz erklären und auf Gleichungen bzw. Bildmengen anwenden.`,
        String.raw`Beschränktheit, Supremum/Infimum und globale Extrema von Funktionen präzise unterscheiden.`,
        String.raw`Begründen, warum im Satz vom Maximum und Minimum (6.1.12) nicht auf die Abgeschlossenheit von $[a, b]$ verzichtet werden kann.`,
      ],
      keyConcepts: [
        { id: 'c6-1-nullstelle', label: 'Nullstellensatz & Bisektion' },
        { id: 'c6-1-zwischenwert', label: 'Zwischenwertsatz' },
        { id: 'c6-1-beschraenkt', label: 'Beschränkte Funktion, sup & inf' },
        { id: 'c6-1-weierstrass', label: 'Satz vom Maximum und Minimum' },
        { id: 'c6-1-bild-intervall', label: 'Bild kompakter Intervalle' },
      ],
      estimatedMinutes: 45,
      blocks: [
        {
          id: 'b6-1-1',
          type: 'theorem',
          number: '6.1.1',
          title: 'Nullstellensatz',
          content: String.raw`Es seien $a, b \in \mathbb{R}$, $a < b$ und $f : [a, b] \to \mathbb{R}$ eine **stetige** Funktion mit $f(a) \cdot f(b) < 0$.

Dann existiert ein $x \in (a, b)$ mit $f(x) = 0$.

*In Worten:* Eine stetige Funktion auf einem abgeschlossenen Intervall mit verschiedenen Vorzeichen an den Randpunkten besitzt mindestens eine Nullstelle im Inneren.`,
          proof: String.raw`O. B. d. A. sei $f(a) < 0 < f(b)$. Wir konstruieren eine Intervallschachtelung $(I_n)$ durch *Bisektion (Halbierungsmethode)*:
- Setze $I_1 := [a_1, b_1] := [a, b]$.
- Ist $I_n = [a_n, b_n]$ gegeben und $m_n := \frac{a_n + b_n}{2}$ der Mittelpunkt, definiere rekursiv:
$$I_{n+1} := \begin{cases} [a_n, m_n], & \text{falls } f(m_n) \geq 0, \\ [m_n, b_n], & \text{falls } f(m_n) < 0. \end{cases}$$

Per Induktion gelten für alle $n \in \mathbb{N}$: $a_n < b_n$, $I_{n+1} \subseteq I_n$, $b_n - a_n = \frac{1}{2^{n-1}}(b_1 - a_1) \to 0$ und $f(a_n) < 0 \leq f(b_n)$.

Nach dem Satz zu Intervallschachtelungen (3.1.8) existiert genau ein $x \in \mathbb{R}$ mit $x \in I_n$ für alle $n$ und $\lim_{n \to \infty} a_n = x = \lim_{n \to \infty} b_n$. Da $f$ stetig ist, folgt
$$\lim_{n \to \infty} f(a_n) = f(x) = \lim_{n \to \infty} f(b_n).$$
Aus $f(a_n) < 0 \leq f(b_n)$ ergibt sich (Limes erhält Anordnung) $\lim_{n \to \infty} f(a_n) \leq 0 \leq \lim_{n \to \infty} f(b_n)$, also $0 \geq f(x) \geq 0$ und somit $f(x) = 0$. Wegen $f(a) \cdot f(b) < 0$ ist $x \neq a, b$, also $x \in (a, b)$.`,
          scriptPage: '66–67',
          tags: ['Satz', 'Beweis', 'Bisektion', 'Klausurrelevant'],
        },
        {
          id: 'b6-1-2',
          type: 'example',
          number: '6.1.2',
          title: 'Nullstelle eines Polynoms 5. Grades',
          content: String.raw`Das Polynom $f(x) = x^5 + x + 1$ hat eine Nullstelle $x \in (-1, 0)$.

**Begründung:** Als Polynom ist $f$ stetig, und es gilt $f(-1) = -1 < 0$ sowie $f(0) = 1 > 0$. Nach dem Nullstellensatz existiert also ein $x \in (-1, 0)$ mit $f(x) = 0$.`,
          scriptPage: '67',
          tags: ['Beispiel', 'Nullstellensatz'],
        },
        {
          id: 'b6-1-3',
          type: 'theorem',
          number: '6.1.3',
          title: 'Zwischenwertsatz',
          content: String.raw`Es seien $a, b \in \mathbb{R}$, $a \leq b$ und $f : [a, b] \to \mathbb{R}$ eine stetige Funktion. Weiter sei $s$ ein Wert zwischen $f(a)$ und $f(b)$ (inklusive), d. h. im Fall $f(a) \leq f(b)$ sei $s \in [f(a), f(b)]$ und im Fall $f(a) > f(b)$ sei $s \in [f(b), f(a)]$.

Dann gibt es mindestens ein $x \in [a, b]$ mit $f(x) = s$.`,
          proof: String.raw`O. B. d. A. sei $f(a) \leq f(b)$ und $s \in [f(a), f(b)]$. Ist $s = f(a)$ oder $s = f(b)$, ist die Behauptung trivial. Sei also $f(a) < s < f(b)$. Für die stetige Hilfsfunktion $g : [a, b] \to \mathbb{R}$, $g(x) := f(x) - s$, gilt $g(a) < 0$ und $g(b) > 0$. Nach dem Nullstellensatz existiert ein $x \in (a, b)$ mit $g(x) = 0$, also $f(x) = s$.`,
          scriptPage: '67–68',
          tags: ['Satz', 'Beweis', 'Klausurrelevant'],
        },
        {
          id: 'b6-1-4',
          type: 'remark',
          number: '6.1.4',
          title: 'Äquivalenz von Nullstellen- und Zwischenwertsatz',
          content: String.raw`- Der Zwischenwertsatz folgt durch Anwendung des Nullstellensatzes auf $g(x) = f(x) - s$.
- Umgekehrt folgt der Nullstellensatz aus dem Zwischenwertsatz für $s = 0$.`,
          scriptPage: '68–69',
          tags: ['Bemerkung', 'Äquivalenz'],
        },
        {
          id: 'b6-1-5',
          type: 'example',
          number: '6.1.5',
          title: 'Bildmenge der Exponentialfunktion',
          content: String.raw`Die Exponentialfunktion $\exp : \mathbb{R} \to \mathbb{R}$ ist stetig (vgl. 6.2.13), und es gilt $\exp(x) > 0$ für alle $x \in \mathbb{R}$ sowie $\lim_{x \to -\infty} \exp(x) = 0$ und $\lim_{x \to \infty} \exp(x) = \infty$. Nach dem Zwischenwertsatz wird jeder positive Wert angenommen, also ist die Bildmenge:
$$\exp(\mathbb{R}) = (0, \infty).$$`,
          scriptPage: '69',
          tags: ['Beispiel', 'Exponentialfunktion'],
        },
        {
          id: 'b6-1-6',
          type: 'definition',
          number: '6.1.6',
          title: 'Beschränkte Funktion',
          content: String.raw`Eine Funktion $f : D \to \mathbb{R}$ heißt **beschränkt**, wenn ihre Bildmenge $f(D) = \{f(x) \mid x \in D\}$ beschränkt ist. Analog definiert man *nach oben beschränkt* und *nach unten beschränkt*.

*(Proposition 6.1.7:)* $f$ ist nach oben beschränkt $\iff \exists S \in \mathbb{R} \; \forall x \in D : f(x) \leq S$; nach unten beschränkt $\iff \exists s \in \mathbb{R} \; \forall x \in D : s \leq f(x)$; beschränkt $\iff \exists C \in \mathbb{R} \; \forall x \in D : |f(x)| \leq C$.`,
          scriptPage: '69',
          tags: ['Definition', 'Proposition'],
        },
        {
          id: 'b6-1-8',
          type: 'definition',
          number: '6.1.8–6.1.9',
          title: 'Supremum, Infimum, globales Maximum und Minimum',
          content: String.raw`Sei $f : D \to \mathbb{R}$.
- Ist $f$ nach oben (unten) beschränkt, heißt $\sup f := \sup_{x \in D} f(x) := \sup f(D)$ das **Supremum** (bzw. $\inf f := \inf f(D)$ das **Infimum**) von $f$.
- Gibt es ein $x_0 \in D$ mit $f(x_0) = \sup f$ (also $f(x) \leq f(x_0)$ für alle $x \in D$), heißt $\sup f$ das **(globale) Maximum** $\max f$ und $x_0$ eine **Maximalstelle**. Analog **Minimum** $\min f$ und **Minimalstelle**.
- $x_0 \in D$ heißt **Extremstelle**, wenn es Maximal- oder Minimalstelle ist.`,
          scriptPage: '69–70',
          tags: ['Definition', 'Notation'],
        },
        {
          id: 'b6-1-12',
          type: 'theorem',
          number: '6.1.12',
          title: 'Satz vom Maximum und Minimum (Weierstraß)',
          content: String.raw`Seien $a, b \in \mathbb{R}$ mit $a \leq b$, und sei $f : [a, b] \to \mathbb{R}$ eine stetige Funktion.

Dann ist $f$ **beschränkt** und hat in $[a, b]$ eine **Maximal- und eine Minimalstelle**, d. h. es gibt $x_{\max}, x_{\min} \in [a, b]$, so dass für alle $x \in [a, b]$ gilt:
$$f(x_{\min}) \leq f(x) \leq f(x_{\max}).$$`,
          proof: String.raw`Wir zeigen Beschränktheit nach oben und Existenz einer Maximalstelle (Minimum analog).

**1. Beschränktheit nach oben:** *Annahme:* $f$ ist nicht nach oben beschränkt. Dann gibt es zu jedem $n \in \mathbb{N}$ ein $x_n \in [a, b]$ mit $f(x_n) > n$. Da $(x_n)$ in $[a, b]$ beschränkt ist, enthält sie nach **Bolzano-Weierstraß** (3.1.11) eine konvergente Teilfolge $(x_{n_k})$ mit Grenzwert $x_0 \in [a, b]$ (Limes erhält Anordnung). Wegen der Stetigkeit gilt $\lim_{k \to \infty} f(x_{n_k}) = f(x_0) \in \mathbb{R}$. Andererseits ist $f(x_{n_k}) > n_k \geq k$, also ist $(f(x_{n_k}))$ unbeschränkt — *Widerspruch*!

**2. Maximalstelle:** Setze $s := \sup f \in \mathbb{R}$. Nach der alternativen Charakterisierung des Supremums gibt es zu jedem $n \in \mathbb{N}$ ein $x_n \in [a, b]$ mit $s - \frac{1}{n} < f(x_n) \leq s$, also $f(x_n) \to s$. Nach Bolzano-Weierstraß besitzt $(x_n)$ eine konvergente Teilfolge $(x_{n_k}) \to x_0 \in [a, b]$. Wegen Stetigkeit folgt $f(x_0) = \lim_{k \to \infty} f(x_{n_k}) = s = \max f$.`,
          scriptPage: '70–71',
          tags: ['Satz', 'Beweis', 'Bolzano-Weierstraß', 'Klausurrelevant'],
        },
        {
          id: 'b6-1-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Offenes Intervall reicht beim Satz vom Max/Min nicht!',
          content: String.raw`Auf die **Abgeschlossenheit und Beschränktheit** von $[a, b]$ kann nicht verzichtet werden *(Bemerkung 6.1.13 / Beispiel 6.1.14)*: Die Funktion $f : (0, \infty) \to \mathbb{R}$, $f(x) = \frac{1}{x}$, ist stetig, hat aber weder Maximum noch Minimum. Auch $f : (0, 1) \to \mathbb{R}$, $f(x) = x$, nimmt weder $\inf f = 0$ noch $\sup f = 1$ an. Beachte außerdem: Die Extrema können an den **Randpunkten** $a, b$ liegen!`,
          scriptPage: '71',
          tags: ['Klausurfalle', 'Gegenbeispiel'],
        },
        {
          id: 'b6-1-15',
          type: 'corollary',
          number: '6.1.15',
          title: 'Bild eines abgeschlossenen Intervalls',
          content: String.raw`Das Bild eines abgeschlossenen (beschränkten) Intervalls unter einer stetigen Funktion ist wieder ein abgeschlossenes (beschränktes) Intervall: Ist $f : [a, b] \to \mathbb{R}$ stetig, so existieren $x_0, x_1 \in [a, b]$ mit
$$f([a, b]) = [f(x_0), f(x_1)].$$`,
          scriptPage: '71',
          tags: ['Folgerung'],
        },
      ],
    },
    {
      id: '6.2',
      chapterId: 6,
      title: 'Gleichmäßige Konvergenz von Funktionenfolgen',
      pageRange: '72–78',
      summary: String.raw`Unterscheidung zwischen punktweiser und gleichmäßiger Konvergenz (Supremumsabstand / Quantorenvertauschung), Stetigkeit der Grenzfunktion und gleichmäßige Konvergenz von Potenzreihen (damit Stetigkeit von exp, sin und cos).`,
      learningGoals: [
        String.raw`Punktweise und gleichmäßige Konvergenz sowohl über das Supremum als auch über Quantoren sauber unterscheiden.`,
        String.raw`An Beispielen ($x^n$ auf $[0, 1]$ vs. $x + \frac{1}{n}$ auf $\mathbb{R}$) zeigen, ob gleichmäßige Konvergenz vorliegt.`,
        String.raw`Den Satz von der Stetigkeit der Grenzfunktion (6.2.9) inkl. $\frac{\varepsilon}{3}$-Beweisidee erklären.`,
        String.raw`Begründen, warum $\exp$, $\sin$ und $\cos$ als Grenzfunktionen von Potenzreihen stetig sind.`,
      ],
      keyConcepts: [
        { id: 'c6-2-sup-norm', label: 'Gleichmäßige Konvergenz (sup|fₙ - f| → 0)' },
        { id: 'c6-2-quantoren', label: 'Quantorenvertauschung (Topfdeckel-Analogie)' },
        { id: 'c6-2-stet-grenzfkt', label: 'Stetigkeit der Grenzfunktion (ε/3-Beweis)' },
        { id: 'c6-2-potenzreihen', label: 'Gleichmäßige Konvergenz von Potenzreihen' },
      ],
      labId: 'continuity-epsilon-delta',
      estimatedMinutes: 45,
      blocks: [
        {
          id: 'b6-2-1',
          type: 'example',
          number: '6.2.1',
          title: 'Gegenbeispiel: Punktweiser Grenzwert stetiger Funktionen kann unstetig sein',
          content: String.raw`Auf $D = [0, 1]$ betrachten wir $f_n(x) = x^n$. Alle $f_n$ sind stetig, und $(f_n)$ konvergiert punktweise gegen
$$f(x) = \begin{cases} 0 & \text{für } 0 \leq x < 1, \\ 1 & \text{für } x = 1. \end{cases}$$
Die Grenzfunktion $f$ ist bei $x = 1$ **unstetig**! Punktweise Konvergenz reicht also nicht aus, um Stetigkeit zu vererben.`,
          scriptPage: '72',
          labId: 'continuity-epsilon-delta',
          tags: ['Beispiel', 'Gegenbeispiel', 'Klausurrelevant'],
        },
        {
          id: 'b6-2-2',
          type: 'proposition',
          number: '6.2.2',
          title: 'Abstandsdarstellung der punktweisen Konvergenz',
          content: String.raw`Sei $\emptyset \neq D \subseteq \mathbb{R}$, $(f_n)$ eine Folge von Funktionen $f_n : D \to \mathbb{R}$ und $f : D \to \mathbb{R}$. Dann gilt:
$$f_n \xrightarrow[\text{pktw.}]{} f \iff \forall x \in D : \lim_{n \to \infty} |f_n(x) - f(x)| = 0.$$`,
          scriptPage: '72',
          tags: ['Proposition'],
        },
        {
          id: 'b6-2-3',
          type: 'definition',
          number: '6.2.3',
          title: 'Gleichmäßige Konvergenz',
          content: String.raw`Sei $\emptyset \neq D \subseteq \mathbb{R}$, $(f_n)$ eine Folge von Funktionen $f_n : D \to \mathbb{R}$ und $f : D \to \mathbb{R}$.

Die Funktionenfolge $(f_n)$ konvergiert **gleichmäßig** gegen $f$, geschrieben $f_n \to f$ (glm.) oder $f_n \xrightarrow[\text{glm.}]{} f$, falls gilt:
$$\lim_{n \to \infty} \sup_{x \in D} |f_n(x) - f(x)| = 0.$$
Anschaulich strebt der „größtmögliche“ Abstand auf ganz $D$ gegen $0$, sodass der Graph von $f_n$ ab einem gewissen $n_0$ ganz in einem $\varepsilon$-„Schlauch“ um $f$ verläuft.`,
          scriptPage: '72–73',
          labId: 'continuity-epsilon-delta',
          tags: ['Definition', 'Klausurrelevant'],
        },
        {
          id: 'b6-2-4',
          type: 'example',
          number: '6.2.4',
          title: 'Gleichmäßige Konvergenz von fₙ(x) = x + 1/n',
          content: String.raw`Für $f_n : \mathbb{R} \to \mathbb{R}$, $f_n(x) := x + \frac{1}{n}$, und $f(x) := x$ gilt:
$$\lim_{n \to \infty} \sup_{x \in \mathbb{R}} |f_n(x) - f(x)| = \lim_{n \to \infty} \frac{1}{n} = 0.$$
Also konvergiert $(f_n)$ **gleichmäßig** gegen $f$ (und $f$ ist wieder stetig).`,
          scriptPage: '73',
          labId: 'continuity-epsilon-delta',
          tags: ['Beispiel'],
        },
        {
          id: 'b6-2-5',
          type: 'proposition',
          number: '6.2.5',
          title: 'Quantorendarstellung: punktweise vs. gleichmäßig',
          content: String.raw`- **Punktweise:** $\forall x \in D \; \forall \varepsilon > 0 \; \exists n_0 \in \mathbb{N} \; \forall n \geq n_0 : |f_n(x) - f(x)| < \varepsilon$. (Hier darf $n_0$ von $x$ abhängen!)
- **Gleichmäßig:** $\forall \varepsilon > 0 \; \exists n_0 \in \mathbb{N} \; \forall n \geq n_0 \; \forall x \in D : |f_n(x) - f(x)| < \varepsilon$. (Hier ist $n_0$ **unabhängig von $x$**!)

*(Bemerkung 6.2.6 — Topfdeckeleigenschaft:)* Logisch entspricht dies dem Vertauschen von $\forall$ und $\exists$: „Ein Deckel passt auf alle Töpfe“ ($\exists D\,\forall T$) ist stärker als „Auf jeden Topf passt ein Deckel“ ($\forall T\,\exists D$).`,
          scriptPage: '75',
          tags: ['Proposition', 'Quantoren'],
        },
        {
          id: 'b6-2-7',
          type: 'proposition',
          number: '6.2.7',
          title: 'Gleichmäßige Konvergenz impliziert punktweise Konvergenz',
          content: String.raw`Konvergiert $(f_n)$ gleichmäßig gegen $f$, so konvergiert $(f_n)$ auch punktweise gegen $f$. Die Umkehrung gilt im Allgemeinen nicht!

*(Beispiel 6.2.8:)* Für $f_n(x) = x^n$ auf $[0, 1]$ gilt $\sup_{x \in [0, 1]} |f_n(x) - f(x)| = 1 \to 1 \neq 0$ — also punktweise, aber **nicht** gleichmäßig konvergent.`,
          scriptPage: '76',
          tags: ['Proposition', 'Beispiel'],
        },
        {
          id: 'b6-2-9',
          type: 'theorem',
          number: '6.2.9',
          title: 'Stetigkeit der Grenzfunktion',
          content: String.raw`Sei $\emptyset \neq D \subseteq \mathbb{R}$, $(f_n)$ eine Folge von Funktionen $f_n : D \to \mathbb{R}$ und $f : D \to \mathbb{R}$.

Sind alle $f_n$ stetig und konvergiert $(f_n)$ **gleichmäßig** gegen $f$, so ist auch $f$ **stetig**.`,
          proof: String.raw`Sei $x_0 \in D$ und $\varepsilon > 0$ vorgegeben.
- Wegen der gleichmäßigen Konvergenz gibt es ein $n_0 \in \mathbb{N}$, so dass für alle $n \geq n_0$ und alle $x \in D$ gilt: $|f_n(x) - f(x)| < \frac{\varepsilon}{3}$ (insbesondere auch für $x = x_0$).
- Wegen der Stetigkeit von $f_{n_0}$ in $x_0$ existiert ein $\delta > 0$, so dass für alle $x \in D$ mit $|x - x_0| < \delta$ gilt: $|f_{n_0}(x) - f_{n_0}(x_0)| < \frac{\varepsilon}{3}$.
- Mit der Dreiecksungleichung folgt für alle $x \in D$ mit $|x - x_0| < \delta$:
$$\begin{aligned}
|f(x) - f(x_0)| &= |f(x) - f_{n_0}(x) + f_{n_0}(x) - f_{n_0}(x_0) + f_{n_0}(x_0) - f(x_0)| \\
&\leq |f(x) - f_{n_0}(x)| + |f_{n_0}(x) - f_{n_0}(x_0)| + |f_{n_0}(x_0) - f(x_0)| \\
&< \frac{\varepsilon}{3} + \frac{\varepsilon}{3} + \frac{\varepsilon}{3} = \varepsilon.
\end{aligned}$$`,
          scriptPage: '76–77',
          tags: ['Satz', 'Beweis', 'ε/3-Trick', 'Klausurrelevant'],
        },
        {
          id: 'b6-2-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Kontraposition zum Ausschluss gleichmäßiger Konvergenz',
          content: String.raw`Sind alle $f_n$ stetig und konvergieren punktweise gegen eine *unstetige* Grenzfunktion $f$, so kann die Konvergenz **niemals gleichmäßig** sein! Umgekehrt beweist eine *stetige* Grenzfunktion aber noch *nicht* automatisch die gleichmäßige Konvergenz (z. B. $f_n(x) = n x e^{-n x^2}$ oder $x^n$ auf $(0,1)$).`,
          scriptPage: '77',
          tags: ['Klausurfalle', 'Kontraposition'],
        },
        {
          id: 'b6-2-10',
          type: 'theorem',
          number: '6.2.10',
          title: 'Gleichmäßige Konvergenz von Potenzreihen',
          content: String.raw`Sei $\sum_{n=0}^{\infty} a_n (x - x_0)^n$ eine Potenzreihe mit Konvergenzradius $R > 0$ und $r \in (0, R)$. Dann konvergiert die Funktionenfolge der Partialsummen $f_n(x) := \sum_{k=0}^{n} a_k (x - x_0)^k$ auf dem abgeschlossenen Intervall $[x_0 - r, x_0 + r]$ **gleichmäßig** gegen $f(x) := \sum_{k=0}^{\infty} a_k (x - x_0)^k$.

*(Beispiel 6.2.11:)* Auf jedem abgeschlossenen Intervall $[a, b]$ konvergieren die Partialsummen $\sum_{k=0}^n \frac{x^k}{k!}$ gleichmäßig gegen $\exp(x)$.`,
          scriptPage: '77',
          tags: ['Satz', 'Potenzreihen'],
        },
        {
          id: 'b6-2-12',
          type: 'corollary',
          number: '6.2.12',
          title: 'Stetigkeit von Potenzreihen (und exp, sin, cos)',
          content: String.raw`Hat $P(x) = \sum_{n=0}^{\infty} a_n (x - x_0)^n$ den Konvergenzradius $R > 0$, so ist die Funktion $P : (x_0 - R, x_0 + R) \to \mathbb{R}$, $x \mapsto P(x)$, **stetig**.

*(Bemerkung 6.2.13:)* Damit ist insbesondere die Stetigkeit von $\exp : \mathbb{R} \to \mathbb{R}$, $\sin : \mathbb{R} \to \mathbb{R}$ und $\cos : \mathbb{R} \to \mathbb{R}$ begründet.`,
          scriptPage: '77–78',
          tags: ['Folgerung', 'Elementarfunktionen'],
        },
      ],
    },
    {
      id: '6.3',
      chapterId: 6,
      title: 'Umkehrfunktionen streng monotoner Funktionen',
      pageRange: '78–81',
      summary: String.raw`Monotoniebegriffe für reelle Funktionen, der Umkehrsatz für streng monotone Funktionen, die Einführung des natürlichen Logarithmus (im Skript mit log bezeichnet) und die Definition der allgemeinen Potenz aˣ.`,
      learningGoals: [
        String.raw`Monotonie und strenge Monotonie für reelle Funktionen definieren.`,
        String.raw`Den Umkehrsatz für streng monotone Funktionen (6.3.4) anwenden und beachten, dass Stetigkeit von $f$ für die Stetigkeit von $f^{-1}$ nicht nötig ist.`,
        String.raw`Die Konvention $\log(x) := \ln(x) = \exp^{-1}(x)$ des Skripts verinnerlichen.`,
        String.raw`Die allgemeine Potenz $a^x := \exp(x \log a)$ für $a > 0$ und $x \in \mathbb{R}$ definieren.`,
      ],
      keyConcepts: [
        { id: 'c6-3-monotonie', label: '(Streng) monotone Funktionen' },
        { id: 'c6-3-umkehrsatz', label: 'Umkehrsatz (6.3.4)' },
        { id: 'c6-3-log', label: 'Natürlicher Logarithmus log = ln' },
        { id: 'c6-3-potenz', label: 'Allgemeine Potenz aˣ = exp(x log a)' },
      ],
      estimatedMinutes: 30,
      blocks: [
        {
          id: 'b6-3-1',
          type: 'definition',
          number: '6.3.1',
          title: 'Monotone und streng monotone Funktionen',
          content: String.raw`Sei $D \subseteq \mathbb{R}$. Eine Funktion $f : D \to \mathbb{R}$ heißt:
- **wachsend** (bzw. **streng wachsend**), wenn für alle $x, x' \in D$ gilt:
$$x \leq x' \implies f(x) \leq f(x') \quad (\text{bzw. } x < x' \implies f(x) < f(x')).$$
- **fallend** (bzw. **streng fallend**), wenn für alle $x, x' \in D$ gilt:
$$x \leq x' \implies f(x) \geq f(x') \quad (\text{bzw. } x < x' \implies f(x) > f(x')).$$
- **monoton** (bzw. **streng monoton**), wenn sie durchweg wächst bzw. fällt (bzw. streng wächst/fällt).`,
          scriptPage: '78',
          tags: ['Definition', 'Monotonie'],
        },
        {
          id: 'b6-3-3',
          type: 'definition',
          number: '6.3.3',
          title: 'Natürlicher Logarithmus (Skript-Konvention log = ln)',
          content: String.raw`Da $\exp : \mathbb{R} \to (0, \infty)$ streng monoton wachsend ist mit Bildmenge $(0, \infty)$ *(Beispiel 6.3.2)*, besitzt $\exp$ eine Umkehrfunktion.

Der **natürliche Logarithmus** $\log : (0, \infty) \to \mathbb{R}$ ist die Umkehrfunktion der Exponentialfunktion:
$$\ln(x) := \log(x) = \exp^{-1}(x).$$
**Wichtige Skript-Konvention:** In dieser Vorlesung steht $\log x$ stets für den Logarithmus zur Basis $e$ (also $\ln x$), *nicht* für den dekadischen Logarithmus zur Basis $10$!`,
          scriptPage: '79',
          tags: ['Definition', 'Notation', 'Klausurrelevant'],
        },
        {
          id: 'b6-3-4',
          type: 'theorem',
          number: '6.3.4',
          title: 'Umkehrsatz für streng monotone Funktionen',
          content: String.raw`Es sei $I$ ein (endliches oder unendliches) Intervall und $f : I \to f(I)$ eine streng monoton wachsende, also injektive (umkehrbare) reelle Funktion.

Dann ist die Umkehrfunktion $f^{-1} : f(I) \to I$ **stetig und streng monoton wachsend**. Ist $f$ selbst stetig, so ist auch $f(I)$ ein (endliches oder unendliches) Intervall.

*(Bemerkung 6.3.5:)* Analog für streng monoton fallende Funktionen. Beachte: Für die Stetigkeit von $f^{-1}$ muss die Stetigkeit von $f$ *nicht* gefordert werden!`,
          scriptPage: '79–80',
          tags: ['Satz', 'Umkehrfunktion'],
        },
        {
          id: 'b6-3-6',
          type: 'example',
          number: '6.3.6',
          title: 'Stetigkeit und Randgrenzwerte des Logarithmus',
          content: String.raw`Laut Umkehrsatz ist $\log = \exp^{-1} : (0, \infty) \to \mathbb{R}$ **stetig** und **streng monoton wachsend**. Es gilt:
$$\lim_{x \to 0^+} \log(x) = -\infty \quad \text{und} \quad \lim_{x \to \infty} \log(x) = \infty.$$`,
          scriptPage: '80',
          tags: ['Beispiel', 'Logarithmus'],
        },
        {
          id: 'b6-3-7',
          type: 'definition',
          number: '6.3.7',
          title: 'Allgemeine Potenz',
          content: String.raw`Nach schrittweiser Erweiterung von $a^n$ ($n \in \mathbb{N}_0$) über $a^{-n} := \frac{1}{a^n}$ und $a^{m/n} := \sqrt[n]{a^m}$ auf $\mathbb{Q}$ definiert man für beliebige Exponenten $x \in \mathbb{R}$ und jede Basis $a > 0$ die **allgemeine Potenz** als:
$$a^x := \exp(x \log a) = e^{x \log a}.$$
Äquivalent ließe sich $a^x := \lim_{n \to \infty} a^{r_n}$ für eine rationale Folge $r_n \to x$ definieren.

Da das Potenzieren nicht kommutativ ist, gibt es **zwei** Umkehrfunktionen:
- **Wurzelziehen:** $x^a = y \iff x = y^{1/a}$ (für $x > 0$, $a \neq 0$),
- **Logarithmieren:** $a^x = y \iff x = \log_a(y)$ (für $a > 0$, $a \neq 1$).`,
          scriptPage: '80–81',
          tags: ['Definition', 'Potenzgesetze', 'Klausurrelevant'],
        },
      ],
    },
  ],
};
