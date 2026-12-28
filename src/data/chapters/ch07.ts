import type { Chapter } from '../../types/curriculum';

export const ch07: Chapter = {
  id: 7,
  title: 'Differentialrechnung I',
  subtitle: 'Definition der Differenzierbarkeit, Tangenten und Ableitungsregeln',
  pageRange: '82–95',
  guidingIdeas: [
    String.raw`Die Ableitung beschreibt lokale Änderung: Ist eine Funktion an einer Stelle differenzierbar, lässt sie sich in deren Nähe gut durch eine Gerade annähern — die Tangente an ihren Graphen. Die Ableitung gibt deren Steigung an.`,
    String.raw`Aus bekannten Ableitungen lassen sich neue berechnen: Ableitungsregeln zeigen, wie sich die Ableitung einer zusammengesetzten Funktion aus den Ableitungen ihrer Bestandteile ergibt (Summen, Differenzen, Produkte, Quotienten, Verkettungen, Umkehrfunktionen).`,
  ],
  sections: [
    {
      id: '7.1',
      chapterId: 7,
      title: 'Definition der Differenzierbarkeit',
      pageRange: '82–87',
      summary: String.raw`Übergang von Sekante zu Tangente über den Grenzwert des Differenzenquotienten, einseitige Ableitungen, Tangentengleichung, Momentangeschwindigkeit sowie der Zusammenhang zwischen Differenzierbarkeit und Stetigkeit.`,
      learningGoals: [
        String.raw`Differenzierbarkeit und Ableitung über beide Darstellungen ($x \to x_0$ und $h \to 0$) definieren und anwenden.`,
        String.raw`Die Tangentengleichung $T(x) = f(x_0) + f'(x_0)(x - x_0)$ aufstellen und als lokale Linearisierung deuten.`,
        String.raw`Satz 7.1.11 (Differenzierbarkeit $\implies$ Stetigkeit) beweisen und an $|x|$ zeigen, dass die Umkehrung falsch ist.`,
      ],
      keyConcepts: [
        { id: 'c7-1-diffquot', label: 'Differenzen- & Differentialquotient' },
        { id: 'c7-1-einseitig', label: 'Links- und rechtsseitige Ableitung' },
        { id: 'c7-1-tangente', label: 'Tangentengleichung & lokale Linearisierung' },
        { id: 'c7-1-diff-stet', label: 'Differenzierbar ⇒ stetig (Umkehrung falsch!)' },
      ],
      labId: 'derivative-curve',
      estimatedMinutes: 35,
      blocks: [
        {
          id: 'b7-1-1',
          type: 'definition',
          number: '7.1.1',
          title: 'Differenzierbarkeit und Ableitung',
          content: String.raw`Im Folgenden stehe $I \subseteq \mathbb{R}$ stets für ein Intervall positiver Länge.

- Eine Funktion $f : I \to \mathbb{R}$ heißt **differenzierbar im Punkt $x_0 \in I$**, wenn der folgende Grenzwert in $\mathbb{R}$ existiert:
$$f'(x_0) := \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0} = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h}.$$
- $f'(x_0)$ heißt die **Ableitung** (oder *Differentialquotient*) von $f$ an der Stelle $x_0$. Weitere Schreibweisen:
$$f'(x_0) = \dot{f}(x_0) = \frac{df}{dx}(x_0) = \left.\frac{d}{dx} f(x)\right|_{x = x_0}.$$
Geometrisch ist $f'(x_0)$ der Grenzwert der Sekantensteigung, also die Steigung der Tangente im Punkt $P_0 = (x_0, f(x_0))$. Die Gleichheit beider Formen sieht man mit $h = x - x_0$.`,
          scriptPage: '83–84',
          labId: 'derivative-curve',
          tags: ['Definition', 'Klausurrelevant'],
        },
        {
          id: 'b7-1-2',
          type: 'definition',
          number: '7.1.2',
          title: 'Einseitige Ableitungen',
          content: String.raw`Sei $f : I \to \mathbb{R}$ und $x_0 \in I$. Falls die jeweiligen einseitigen Grenzwerte in $\mathbb{R}$ existieren, heißt:
- $f'(x_0^+) := \lim_{x \to x_0^+} \frac{f(x) - f(x_0)}{x - x_0}$ die **rechtsseitige Ableitung** von $f$ in $x_0$,
- $f'(x_0^-) := \lim_{x \to x_0^-} \frac{f(x) - f(x_0)}{x - x_0}$ die **linksseitige Ableitung** von $f$ in $x_0$.

*(Proposition 7.1.3:)* Ist $x_0 \in I$ kein Randpunkt von $I$, so ist $f$ in $x_0$ genau dann differenzierbar, wenn $f'(x_0^+)$ und $f'(x_0^-)$ existieren und **gleich** sind.`,
          scriptPage: '84',
          tags: ['Definition', 'Proposition'],
        },
        {
          id: 'b7-1-4',
          type: 'proposition',
          number: '7.1.4–7.1.5',
          title: 'Tangente und Tangentengleichung',
          content: String.raw`Sei $f : I \to \mathbb{R}$ differenzierbar in $x_0 \in I$. Die Gerade durch $P = (x_0, f(x_0))$ mit Steigung $f'(x_0)$ heißt **Tangente** an den Graphen von $f$ in $P$ *(Def. 7.1.4)*. Ihre Funktionsgleichung lautet *(Prop. 7.1.5)*:
$$T(x) = f(x_0) + f'(x_0)(x - x_0).$$
Es gilt $T(x_0) = f(x_0)$ und $T'(x_0) = f'(x_0)$ — $T$ ist die *lokale Linearisierung* von $f$ bei $x_0$.`,
          scriptPage: '84',
          labId: 'derivative-curve',
          tags: ['Definition', 'Proposition', 'Tangente', 'Klausurrelevant'],
        },
        {
          id: 'b7-1-6',
          type: 'example',
          number: '7.1.6',
          title: 'Physikalische Deutung: Momentangeschwindigkeit',
          content: String.raw`Ist $x$ die Zeit und $f(x)$ die zurückgelegte Strecke, so ist $f(x) - f(x_0)$ die Strecke im Zeitraum $x - x_0$, der Differenzenquotient $\frac{f(x) - f(x_0)}{x - x_0}$ die *Durchschnittsgeschwindigkeit* und $f'(x_0)$ die *Momentangeschwindigkeit* zum Zeitpunkt $x_0$.`,
          scriptPage: '85',
          tags: ['Beispiel', 'Anwendung'],
        },
        {
          id: 'b7-1-7',
          type: 'definition',
          number: '7.1.7',
          title: 'Ableitungsfunktion',
          content: String.raw`- $f : I \to \mathbb{R}$ heißt **differenzierbar auf $I$**, wenn $f$ in jedem $x \in I$ differenzierbar ist.
- Die Funktion $f' : I \to \mathbb{R}$, $x \mapsto f'(x)$, heißt die **Ableitungsfunktion** (kurz *Ableitung*) von $f$.

*Beachte:* Wenn wir $f'(x)$ schreiben, behaupten wir damit stets die Differenzierbarkeit von $f$ an der Stelle $x$.`,
          scriptPage: '85',
          tags: ['Definition'],
        },
        {
          id: 'b7-1-8',
          type: 'example',
          number: '7.1.8–7.1.10',
          title: 'Grundableitungen direkt aus der Definition',
          content: String.raw`- **Konstante Funktion (7.1.8):** $f(x) = c \implies f'(x_0) = \lim_{x \to x_0} \frac{c - c}{x - x_0} = 0$.
- **Lineare Funktion (7.1.9):** $f(x) = c \cdot x \implies f'(x_0) = \lim_{x \to x_0} \frac{c(x - x_0)}{x - x_0} = c$.
- **Quadratfunktion (7.1.10):** $f(x) = x^2$:
$$\frac{f(x_0 + h) - f(x_0)}{h} = \frac{x_0^2 + 2x_0 h + h^2 - x_0^2}{h} = 2x_0 + h \xrightarrow[h \to 0]{} 2x_0.$$
Also gilt $(x^2)' = 2x$.`,
          scriptPage: '86',
          tags: ['Beispiel', 'Grundableitungen'],
        },
        {
          id: 'b7-1-11',
          type: 'theorem',
          number: '7.1.11',
          title: 'Differenzierbarkeit impliziert Stetigkeit',
          content: String.raw`Ist $f : I \to \mathbb{R}$ differenzierbar in $x_0 \in I$, so ist $f$ auch **stetig in $x_0$**.

*Kurz:* Differenzierbarkeit ist eine stärkere Eigenschaft als Stetigkeit.`,
          proof: String.raw`Sei $f$ differenzierbar in $x_0$. Mit den Rechenregeln für Funktionsgrenzwerte gilt:
$$\begin{aligned}
\lim_{x \to x_0} (f(x) - f(x_0)) &= \lim_{x \to x_0} \left(\frac{f(x) - f(x_0)}{x - x_0} \cdot (x - x_0)\right) \\
&= \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0} \cdot \lim_{x \to x_0}(x - x_0) = f'(x_0) \cdot 0 = 0.
\end{aligned}$$
Also $\lim_{x \to x_0} f(x) = f(x_0)$, d. h. $f$ ist stetig in $x_0$.`,
          scriptPage: '86',
          tags: ['Satz', 'Beweis', 'Klausurrelevant'],
        },
        {
          id: 'b7-1-12',
          type: 'example',
          number: '7.1.12',
          title: 'Betragsfunktion: stetig, aber in 0 nicht differenzierbar',
          content: String.raw`Die Betragsfunktion $f(x) := |x|$ ist auf ganz $\mathbb{R}$ stetig, aber im Punkt $x_0 = 0$ **nicht differenzierbar**:
$$\frac{f(x) - f(0)}{x - 0} = \frac{|x|}{x} = \begin{cases} 1 & \text{für } x > 0, \\ -1 & \text{für } x < 0. \end{cases}$$
Also sind $f'(0^+) = 1$ und $f'(0^-) = -1$ verschieden. Geometrisch hat $|x|$ bei $(0, 0)$ eine „Ecke“ ohne eindeutige Tangente.`,
          scriptPage: '87',
          labId: 'derivative-curve',
          tags: ['Beispiel', 'Gegenbeispiel', 'Klausurfalle'],
        },
        {
          id: 'b7-1-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Stetig ≠ differenzierbar!',
          content: String.raw`Aus Stetigkeit folgt **nicht** Differenzierbarkeit (Gegenbeispiel: $f(x) = |x|$ bei $x_0 = 0$). Die Kontraposition von Satz 7.1.11 ist dagegen sehr nützlich: **Unstetig $\implies$ nicht differenzierbar!**`,
          scriptPage: '86–87',
          tags: ['Klausurfalle'],
        },
      ],
    },
    {
      id: '7.2',
      chapterId: 7,
      title: 'Ableitungsregeln',
      pageRange: '87–95',
      summary: String.raw`Linearität, Produkt-, Quotienten-, Kehrwert- und Kettenregel, Ableitung der Umkehrfunktion sowie gliedweises Differenzieren von Potenzreihen zur Herleitung der Ableitungen von exp, log, aˣ, xᵃ, sin und cos.`,
      learningGoals: [
        String.raw`Alle Ableitungsregeln (Linearität, Produkt, Quotient, Kehrwert, Kette, Umkehrfunktion) sicher anwenden.`,
        String.raw`Die Produktregel und die Summenregel aus der Definition der Ableitung herleiten.`,
        String.raw`Potenzreihen gliedweise differenzieren und damit $\exp' = \exp$, $\sin' = \cos$ und $\cos' = -\sin$ begründen.`,
        String.raw`Die Ableitungen von $\log(x)$, $a^x$ und $x^a$ über Umkehrfunktion bzw. Kettenregel ableiten.`,
      ],
      keyConcepts: [
        { id: 'c7-2-linearitaet', label: 'Summen- und Faktorregel (Linearität)' },
        { id: 'c7-2-produkt-quot', label: 'Produkt-, Quotienten- und Kehrwertregel' },
        { id: 'c7-2-kette', label: 'Kettenregel (äußere × innere)' },
        { id: 'c7-2-umkehr', label: 'Ableitung der Umkehrfunktion' },
        { id: 'c7-2-potenzreihe', label: 'Gliedweises Differenzieren & Grundableitungen' },
      ],
      estimatedMinutes: 50,
      blocks: [
        {
          id: 'b7-2-1',
          type: 'theorem',
          number: '7.2.1',
          title: 'Linearität der Ableitung',
          content: String.raw`Seien $f, g : I \to \mathbb{R}$ differenzierbar in $x \in I$ und $c \in \mathbb{R}$.
- **Summenregel:** $f + g$ ist in $x$ differenzierbar und $(f + g)'(x) = f'(x) + g'(x)$.
- **Faktorregel:** $c \cdot f$ ist in $x$ differenzierbar und $(c \cdot f)'(x) = c \cdot f'(x)$.

*(Beispiel 7.2.2:)* Für $f(x) = 4x^2 - 7x + 5$ folgt $f'(x) = 4 \cdot 2x - 7 + 0 = 8x - 7$.`,
          proof: String.raw`Zur Summenregel in $x_0 \in I$:
$$\begin{aligned}
(f + g)'(x_0) &= \lim_{x \to x_0} \frac{f(x) + g(x) - (f(x_0) + g(x_0))}{x - x_0} \\
&= \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0} + \lim_{x \to x_0} \frac{g(x) - g(x_0)}{x - x_0} = f'(x_0) + g'(x_0).
\end{aligned}$$
Die Faktorregel folgt analog durch Herausziehen von $c$.`,
          scriptPage: '87–88',
          tags: ['Satz', 'Beweis', 'Ableitungsregeln'],
        },
        {
          id: 'b7-2-3',
          type: 'theorem',
          number: '7.2.3',
          title: 'Produktregel und Quotientenregel',
          content: String.raw`Die Funktionen $f, g : I \to \mathbb{R}$ seien in $x \in I$ differenzierbar.
- **Produktregel:** $f \cdot g$ ist in $x$ differenzierbar und
$$(f \cdot g)'(x) = f'(x) \cdot g(x) + f(x) \cdot g'(x).$$
- **Quotientenregel:** Ist $g(x) \neq 0$, so ist $\frac{f}{g}$ in $x$ differenzierbar und
$$\left(\frac{f}{g}\right)'(x) = \frac{f'(x) \cdot g(x) - f(x) \cdot g'(x)}{(g(x))^2}.$$`,
          proof: String.raw`Zur Produktregel in $x_0$ addieren wir die „nahrhafte Null“ $-f(x_0)g(x) + f(x_0)g(x)$ im Zähler:
$$\frac{f(x)g(x) - f(x_0)g(x_0)}{x - x_0} = g(x)\frac{f(x) - f(x_0)}{x - x_0} + f(x_0)\frac{g(x) - g(x_0)}{x - x_0}.$$
Da $g$ in $x_0$ differenzierbar ist, ist $g$ dort stetig, also $\lim_{x \to x_0} g(x) = g(x_0)$. Mit den Grenzwertregeln folgt:
$$(f \cdot g)'(x_0) = g(x_0) f'(x_0) + f(x_0) g'(x_0).$$
Die Quotientenregel beweist man ähnlich.`,
          scriptPage: '88–89',
          tags: ['Satz', 'Beweis', 'Ableitungsregeln', 'Klausurrelevant'],
        },
        {
          id: 'b7-2-4',
          type: 'corollary',
          number: '7.2.4',
          title: 'Kehrwertregel (Reziprokenregel)',
          content: String.raw`Sei $f : I \to \mathbb{R}$ in $x \in I$ differenzierbar mit $f(x) \neq 0$. Dann gilt:
$$\left(\frac{1}{f(x)}\right)' = -\frac{f'(x)}{f^2(x)}.$$`,
          scriptPage: '89',
          tags: ['Folgerung', 'Ableitungsregeln'],
        },
        {
          id: 'b7-2-5',
          type: 'example',
          number: '7.2.5',
          title: 'Potenzfunktionen mit ganzzahligen Exponenten',
          content: String.raw`Für alle $n \in \mathbb{Z}$ gilt $(x^n)' = n x^{n-1}$ (für $n \leq 0$ mit $x \neq 0$).
- $n = 0$: $(1)' = 0$.
- $n > 0$: Induktion mit Produktregel — $(x^{n+1})' = (x \cdot x^n)' = 1 \cdot x^n + x \cdot n x^{n-1} = (n+1)x^n$.
- $n < 0$: Kehrwertregel auf $x^n = \frac{1}{x^{-n}}$ liefert $-\frac{-n x^{-n-1}}{x^{-2n}} = n x^{n-1}$.`,
          scriptPage: '89–90',
          tags: ['Beispiel', 'Induktion'],
        },
        {
          id: 'b7-2-6',
          type: 'theorem',
          number: '7.2.6',
          title: 'Kettenregel',
          content: String.raw`Seien $I, J \subseteq \mathbb{R}$ Intervalle, $g : I \to J$, $f : J \to \mathbb{R}$ und $x \in I$. Ist $g$ in $x$ und $f$ in $g(x)$ differenzierbar, dann ist auch $f \circ g$ in $x$ differenzierbar und
$$(f \circ g)'(x) = f'(g(x)) \cdot g'(x).$$
*Merkregel:* „Äußere Ableitung (ausgewertet bei $g(x)$!) mal innere Ableitung.“`,
          proof: String.raw`Beweisskizze: Erweitert man den Differenzenquotienten mit $g(x) - g(x_0)$, erhält man
$$\frac{f(g(x)) - f(g(x_0))}{g(x) - g(x_0)} \cdot \frac{g(x) - g(x_0)}{x - x_0} \xrightarrow[x \to x_0]{} f'(g(x_0)) \cdot g'(x_0),$$
wobei wegen Stetigkeit von $g$ gilt $g(x) \to g(x_0)$. *Hinweis:* Da $g(x) - g(x_0)$ Null werden kann, ist dies nur eine Skizze und wird für einen strengen Beweis über eine Hilfsfunktion repariert.`,
          scriptPage: '90',
          tags: ['Satz', 'Beweisskizze', 'Klausurrelevant'],
        },
        {
          id: 'b7-2-7',
          type: 'example',
          number: '7.2.7',
          title: 'Kettenregel an h(x) = 1 / (1 + x²)',
          content: String.raw`Mit $f(y) = \frac{1}{y}$ und $g(x) = 1 + x^2$ gilt $h = f \circ g$, $f'(y) = -\frac{1}{y^2}$ und $g'(x) = 2x$. Also:
$$h'(x) = f'(g(x)) \cdot g'(x) = -\frac{2x}{(1 + x^2)^2}.$$`,
          scriptPage: '90–91',
          tags: ['Beispiel', 'Kettenregel'],
        },
        {
          id: 'b7-2-8',
          type: 'theorem',
          number: '7.2.8',
          title: 'Ableitung der Umkehrfunktion',
          content: String.raw`Sei $f : I \to f(I)$ eine streng monotone, stetige reelle Funktion, die in $x \in I$ differenzierbar ist. Dann existiert $f^{-1} : f(I) \to I$ und:
- $f^{-1}$ ist genau dann differenzierbar in $y := f(x)$, wenn **$f'(x) \neq 0$** ist.
- In diesem Fall gilt:
$$(f^{-1})'(y) = \frac{1}{f'(x)} = \frac{1}{f'(f^{-1}(y))}.$$
Geometrisch ist die Tangentensteigung von $f^{-1}$ in $(y, f^{-1}(y))$ der Kehrwert der Steigung von $f$ in $(x, f(x))$.`,
          proof: String.raw`Beweisskizze (unter Annahme der Differenzierbarkeit von $f^{-1}$): Aus $f(f^{-1}(y)) = y$ folgt durch Ableiten beider Seiten mit der Kettenregel $f'(f^{-1}(y)) \cdot (f^{-1})'(y) = 1$, also $(f^{-1})'(y) = \frac{1}{f'(f^{-1}(y))}$.`,
          scriptPage: '91–92',
          tags: ['Satz', 'Umkehrfunktion', 'Klausurrelevant'],
        },
        {
          id: 'b7-2-9',
          type: 'example',
          number: '7.2.9',
          title: 'Ableitung der Wurzelfunktion',
          content: String.raw`Die Wurzelfunktion $f^{-1}(y) = \sqrt{y}$ ist die Umkehrfunktion von $f : [0, \infty) \to [0, \infty)$, $f(x) = x^2$ mit $f'(x) = 2x$.
- Für $x = 0$ ist $f'(0) = 0 \implies \sqrt{y}$ ist in $y = 0$ **nicht** differenzierbar!
- Für $x > 0$ ist $f'(x) \neq 0$, also gilt für alle $y > 0$ (bzw. $x > 0$):
$$(\sqrt{y})' = \frac{1}{f'(f^{-1}(y))} = \frac{1}{2\sqrt{y}}.$$`,
          scriptPage: '92',
          tags: ['Beispiel', 'Umkehrfunktion', 'Klausurfalle'],
        },
        {
          id: 'b7-2-10',
          type: 'notation',
          number: '7.2.10',
          title: 'Kompaktübersicht der Ableitungsregeln',
          content: String.raw`Kurznotation ohne Argument $x$ (mit $c \in \mathbb{R}$):
$$(f + g)' = f' + g', \qquad (c \cdot f)' = c \cdot f', \qquad (f \cdot g)' = f' \cdot g + f \cdot g',$$
$$\left(\frac{f}{g}\right)' = \frac{f' \cdot g - f \cdot g'}{g^2}, \qquad \left(\frac{1}{f}\right)' = -\frac{f'}{f^2}, \qquad (f \circ g)' = (f' \circ g) \cdot g', \qquad (f^{-1})' = \frac{1}{f' \circ f^{-1}}.$$`,
          scriptPage: '92',
          tags: ['Übersicht', 'Formel'],
        },
        {
          id: 'b7-2-11',
          type: 'theorem',
          number: '7.2.11–7.2.12',
          title: 'Differenzierbarkeit der Grenzfunktion und Ableitung von Potenzreihen',
          content: String.raw`- **Satz 7.2.11:** Sei $I \subseteq \mathbb{R}$ ein beschränktes Intervall und $(f_n)$ eine Folge differenzierbarer Funktionen, die in mindestens einem $x_0 \in I$ konvergiert. Konvergiert $(f_n')$ auf $I$ **gleichmäßig**, so konvergiert $(f_n)$ gleichmäßig gegen eine differenzierbare Funktion $f$ mit
$$f'(x) = \left(\lim_{n \to \infty} f_n(x)\right)' = \lim_{n \to \infty} f_n'(x).$$
- **Satz 7.2.12 (Potenzreihen gliedweise ableiten):** Hat $f(x) = \sum_{n=0}^{\infty} a_n(x - x_0)^n$ den Konvergenzradius $R > 0$, so hat auch die gliedweise abgeleitete Reihe denselben Konvergenzradius $R$, und für alle $x \in (x_0 - R, x_0 + R)$ gilt:
$$f'(x) = \sum_{n=1}^{\infty} n a_n (x - x_0)^{n-1} = \sum_{n=0}^{\infty} (n + 1) a_{n+1} (x - x_0)^n.$$`,
          scriptPage: '93',
          tags: ['Satz', 'Potenzreihen'],
        },
        {
          id: 'b7-2-14',
          type: 'example',
          number: '7.2.14–7.2.18',
          title: 'Herleitung der Ableitungen von exp, log, aˣ, xᵃ, sin und cos',
          content: String.raw`- **7.2.14 ($\exp$):** Gliedweises Ableiten von $\sum_{n=0}^\infty \frac{x^n}{n!}$ ($R = \infty$) liefert $\sum_{n=1}^\infty \frac{n x^{n-1}}{n!} = \sum_{n=1}^\infty \frac{x^{n-1}}{(n-1)!} = \exp(x)$.
- **7.2.15 ($\log$):** Umkehrfunktion von $\exp$: $\log'(y) = \frac{1}{\exp'(\exp^{-1}(y))} = \frac{1}{\exp(\log y)} = \frac{1}{y}$ für $y > 0$.
- **7.2.16 ($a^x$):** Mit $a^x = \exp(x \log a)$ und Kettenregel: $(a^x)' = \exp(x \log a) \cdot \log a = a^x \log(a)$ ($a > 0$).
- **7.2.17 ($x^a$):** Mit $x^a = \exp(a \log x)$ und Kettenregel: $(x^a)' = \exp(a \log x) \cdot \frac{a}{x} = a x^{a-1}$ ($x > 0, a \in \mathbb{R}$).
- **7.2.18 ($\sin, \cos$):** Gliedweises Ableiten der Potenzreihen ergibt $\sin'(x) = \cos(x)$ und:
$$\cos'(x) = \sum_{n=1}^\infty (-1)^n \frac{2n x^{2n-1}}{(2n)!} = \sum_{n=1}^\infty (-1)^n \frac{x^{2n-1}}{(2n-1)!} = -\sum_{n=0}^\infty (-1)^n \frac{x^{2n+1}}{(2n+1)!} = -\sin(x).$$`,
          scriptPage: '94–95',
          tags: ['Beispiel', 'Herleitung', 'Elementarfunktionen'],
        },
        {
          id: 'b7-2-19',
          type: 'remark',
          number: '7.2.19',
          title: 'Übersicht zu wichtigen Ableitungen',
          content: String.raw`Für $a, c \in \mathbb{R}$ gelten:
- $(c)' = 0$
- $(x^a)' = a x^{a-1}$ für $x > 0$ (für $a \in \mathbb{Z}$ auch auf $\mathbb{R}$ bzw. $\mathbb{R} \setminus \{0\}$)
- $(a^x)' = a^x \log(a)$ für $a > 0$
- $\exp'(x) = \exp(x)$
- $\log'(x) = \frac{1}{x}$ für $x > 0$
- $\sin'(x) = \cos(x)$, $\quad \cos'(x) = -\sin(x)$`,
          scriptPage: '95',
          tags: ['Übersicht', 'Klausurrelevant'],
        },
      ],
    },
  ],
};
