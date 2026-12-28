import type { Chapter } from '../../types/curriculum';

export const ch02: Chapter = {
  id: 2,
  title: 'Folgen und Reihen I',
  subtitle: 'Reelle Folgen, Konvergenz, Beschränktheit, Rechenregeln und wichtige Grenzwerte',
  pageRange: '15–27',
  guidingIdeas: [
    'Folgen als schrittweise Näherung: Viele Rechenverfahren erzeugen nacheinander Näherungswerte, zum Beispiel für $\\sqrt{2}$ (Heron-Verfahren). Diese Werte bilden eine Folge.',
    'Konvergenz als beliebige Genauigkeit: Eine Folge nähert sich einem Grenzwert so an, dass für jede gewünschte Genauigkeit $\\varepsilon > 0$ ab einem geeigneten Index $n_0$ alle weiteren Werte diese Genauigkeit einhalten.',
  ],
  sections: [
    {
      id: '2.1',
      chapterId: 2,
      title: 'Reelle Folgen',
      pageRange: '15–16',
      estimatedMinutes: 25,
      summary:
        'Motivation über das Heron-Verfahren zur Approximation von $\\sqrt{a}$, formale Definition einer reellen Folge als Funktion $f: \\mathbb{N} \\to \\mathbb{R}$ und verschiedene Bildungsgesetze.',
      learningGoals: [
        'Die ersten Glieder einer rekursiv oder explizit definierten Folge berechnen.',
        'Das Heron-Verfahren geometrisch als Rechteck-Annäherung an ein Quadrat deuten.',
        'Die drei Definitionsarten von Folgen (Formel, Fallunterscheidung, Rekursion) erkennen.',
      ],
      keyConcepts: [
        { id: 'c2-1-heron', label: 'Heron-Verfahren (Definition 2.1.1)' },
        { id: 'c2-1-folge', label: 'Reelle Folge als Abbildung $\\mathbb{N} \\to \\mathbb{R}$' },
        { id: 'c2-1-bildung', label: 'Bildungsgesetze: explizit, Fallunterscheidung, rekursiv' },
      ],
      blocks: [
        {
          id: 'b-2-1-1-def',
          type: 'definition',
          number: '2.1.1',
          title: 'Heron-Verfahren',
          scriptPage: '15–16',
          labId: 'sequence-epsilon',
          tags: ['Rekursion', 'Approximation'],
          content: String.raw`Sei $a \in \mathbb{R}$ mit $a > 0$. Das **Heron-Verfahren** zur Approximation von $\sqrt{a}$ ist rekursiv definiert durch:
$$x_1 = a, \qquad x_{n+1} = \frac{1}{2}\left(x_n + \frac{a}{x_n}\right).$$

*Geometrische Idee für $a = 2$:* Starte mit einem Rechteck der Fläche $2$ mit Seitenlängen $x_1 = 2$ und $y_1 = \frac{2}{x_1} = 1$. Die nächste lange Seite ist der Mittelwert $x_2 = \frac{1}{2}(x_1 + y_1) = \frac{3}{2} = 1{,}5$, dann $x_3 = \frac{17}{12} \approx 1{,}4167$, $x_4 = \frac{577}{408} \approx 1{,}414215$.`,
        },
        {
          id: 'b-2-1-2-def',
          type: 'definition',
          number: '2.1.2',
          title: 'Reelle Folge',
          scriptPage: '16',
          content: String.raw`- Eine **reelle Folge** ist eine Funktion $f : \mathbb{N} \to \mathbb{R}$.
- Man schreibt sie als $(a_1, a_2, a_3, \dots)$, $(a_n)_{n \in \mathbb{N}}$ oder kurz $(a_n)$ mit $a_n := f(n)$.
- $a_n$ heißt **$n$-tes Folgenglied**, $n$ heißt **Index** von $a_n$.`,
        },
        {
          id: 'b-2-1-3-rem',
          type: 'remark',
          number: '2.1.3',
          title: 'Startindex einer Folge',
          scriptPage: '16',
          content: String.raw`Die Indizes können auch bei $0$ oder einem $m \in \mathbb{Z}$ beginnen: $f : \mathbb{N}_0 \to \mathbb{R}$ bzw. $f : \{m, m+1, m+2, \dots\} \to \mathbb{R}$.`,
        },
        {
          id: 'b-2-1-4-ex',
          type: 'example',
          number: '2.1.4',
          title: 'Beispiele für Bildungsgesetze',
          scriptPage: '16',
          content: String.raw`- **Explizite Formel:** $(a_n) = (1, 4, 9, 16, 25, \dots)$ mit $a_n = n^2$; $(a_n) = \left(1, \frac{1}{2}, \frac{1}{3}, \dots\right)$ mit $a_n = \frac{1}{n}$.
- **Fallunterscheidung:** $a_n = \begin{cases} 1/n, & n \text{ gerade}, \\ 1, & n \text{ ungerade} \end{cases}$ liefert $\left(1, \frac{1}{2}, 1, \frac{1}{4}, 1, \frac{1}{6}, \dots\right)$.
- **Rekursion:** $(a_n)_{n \in \mathbb{N}_0}$ mit $a_0 = 0, a_1 = 1$ und $a_{n+2} = \frac{1}{2}(a_n + a_{n+1})$ liefert $\left(0, 1, \frac{1}{2}, \frac{3}{4}, \frac{5}{8}, \frac{11}{16}, \dots\right)$.`,
        },
      ],
    },
    {
      id: '2.2',
      chapterId: 2,
      title: 'Konvergenz von Folgen',
      pageRange: '17–20',
      estimatedMinutes: 45,
      labId: 'sequence-epsilon',
      summary:
        'Präzise $\\varepsilon$-$n_0$-Definition des Grenzwerts, Eindeutigkeit, Nullfolgen, alternierende Folgen sowie Teilfolgen als mächtiges Divergenzkriterium.',
      learningGoals: [
        'Die $\\varepsilon$-$n_0$-Definition der Konvergenz mit Quantoren aufschreiben und grafisch in der $\\varepsilon$-Umgebung deuten.',
        'Die Eindeutigkeit des Grenzwerts (Satz 2.2.6) beweisen.',
        'Divergenz über zwei Teilfolgen mit verschiedenen Grenzwerten nachweisen (Folgerung 2.2.13).',
      ],
      keyConcepts: [
        { id: 'c2-2-eps-n0', label: '$\\varepsilon$-$n_0$-Definition des Grenzwerts (2.2.1)' },
        { id: 'c2-2-eindeutig', label: 'Eindeutigkeit des Grenzwerts (Satz 2.2.6)' },
        { id: 'c2-2-nullfolge', label: 'Nullfolge & alternierende Folge (2.2.7)' },
        { id: 'c2-2-teilfolge', label: 'Teilfolgen & Divergenzkriterium (2.2.11–2.2.13)' },
      ],
      blocks: [
        {
          id: 'b-2-2-1-def',
          type: 'definition',
          number: '2.2.1–2.2.2',
          title: 'Grenzwert, Konvergenz und Divergenz einer Folge',
          scriptPage: '17–18',
          labId: 'sequence-epsilon',
          tags: ['Kernbegriff', 'Quantoren'],
          content: String.raw`Sei $(a_n)_{n \in \mathbb{N}}$ eine Folge und $a \in \mathbb{R}$. Die Folge **konvergiert gegen $a$** (hat den **Grenzwert** $a$), geschrieben
$$\lim_{n \to \infty} a_n = a \quad \text{oder} \quad a_n \to a,$$
falls gilt: *Zu jedem $\varepsilon > 0$ gibt es ein $n_0 \in \mathbb{N}$, so dass für alle $n \geq n_0$ gilt: $|a_n - a| < \varepsilon$.*

In Quantorenschreibweise:
$$\forall \varepsilon > 0 \ \exists n_0 \in \mathbb{N} \ \forall n \geq n_0 : |a_n - a| < \varepsilon.$$

Eine Folge heißt **konvergent**, wenn sie einen Grenzwert in $\mathbb{R}$ besitzt, sonst **divergent**.`,
        },
        {
          id: 'b-2-2-4-prop',
          type: 'proposition',
          number: '2.2.4–2.2.5',
          title: '„Fast alle“ und Charakterisierung über $\\varepsilon$-Umgebungen',
          scriptPage: '18',
          content: String.raw`Man sagt, **fast alle** Glieder einer Folge haben eine Eigenschaft, wenn alle bis auf *(höchstens)* endlich viele diese Eigenschaft haben.

Eine Folge $(a_n)$ konvergiert genau dann gegen $a$, wenn für jedes $\varepsilon > 0$ fast alle Folgenglieder $a_n$ in $U_\varepsilon(a)$ liegen.`,
        },
        {
          id: 'b-2-2-6-thm',
          type: 'theorem',
          number: '2.2.6',
          title: 'Eindeutigkeit des Grenzwerts',
          scriptPage: '18',
          tags: ['Beweis', 'Klausurrelevant'],
          content: String.raw`Der Grenzwert einer konvergenten Folge ist eindeutig bestimmt.`,
          proof: String.raw`Seien $a_n \to a$ und $a_n \to b$. *Annahme:* $a \neq b$. Setze $\varepsilon := \frac{|a - b|}{2} > 0$.
- Wegen $a_n \to a$ liegen fast alle $a_n$ in $U_\varepsilon(a)$.
- Wegen $a_n \to b$ liegen fast alle $a_n$ in $U_\varepsilon(b)$.

Die beiden offenen Intervalle $U_\varepsilon(a)$ und $U_\varepsilon(b)$ sind jedoch **disjunkt** — Widerspruch! Also gilt $a = b$.`,
        },
        {
          id: 'b-2-2-7-def',
          type: 'definition',
          number: '2.2.7',
          title: 'Alternierende Folge und Nullfolge',
          scriptPage: '19',
          content: String.raw`- Eine Folge $(a_n)$ heißt **alternierend**, falls $a_n a_{n+1} < 0$ für alle $n \in \mathbb{N}$ gilt (aufeinander folgende Glieder haben verschiedene Vorzeichen).
- Eine Folge heißt **Nullfolge**, wenn sie gegen $0$ konvergiert ($\lim_{n \to \infty} a_n = 0$).`,
        },
        {
          id: 'b-2-2-8-ex',
          type: 'example',
          number: '2.2.8–2.2.10',
          title: 'Nullfolgen und eine divergente Folge',
          scriptPage: '19',
          labId: 'sequence-epsilon',
          content: String.raw`- $\left(\frac{1}{n}\right)$ ist eine Nullfolge: Zu $\varepsilon > 0$ wähle $n_0 \in \mathbb{N}$ mit $\frac{1}{n_0} < \varepsilon$ (Archimedisches Prinzip). Für alle $n \geq n_0$ gilt $\left|\frac{1}{n} - 0\right| = \frac{1}{n} \leq \frac{1}{n_0} < \varepsilon$.
- $\left(\frac{(-1)^n}{n}\right) = \left(-1, \frac{1}{2}, -\frac{1}{3}, \frac{1}{4}, \dots\right)$ ist **alternierend und eine Nullfolge**, da $|a_n - 0| = \frac{1}{n}$.
- $((-1)^n) = (-1, 1, -1, 1, \dots)$ ist **divergent**: Für $a \geq 0$ ist $|{-1} - a| = 1 + a \geq 1$ (ungerade $n$); für $a < 0$ ist $|1 - a| > 1$ (gerade $n$). Für $\varepsilon = \frac{1}{2}$ liegen also stets unendlich viele Glieder außerhalb von $U_\varepsilon(a)$.`,
        },
        {
          id: 'b-2-2-11-def',
          type: 'definition',
          number: '2.2.11',
          title: 'Teilfolge',
          scriptPage: '20',
          content: String.raw`Sei $(a_n)$ eine Folge. Für jede streng wachsende Folge $(n_k)_{k \in \mathbb{N}}$ natürlicher Zahlen $n_1 < n_2 < n_3 < \dots$ heißt $(a_{n_k})_{k \in \mathbb{N}} = (a_{n_1}, a_{n_2}, a_{n_3}, \dots)$ eine **Teilfolge** von $(a_n)$.`,
        },
        {
          id: 'b-2-2-12-thm',
          type: 'theorem',
          number: '2.2.12',
          title: 'Konvergenz von Teilfolgen',
          scriptPage: '20',
          content: String.raw`Ist $(a_n)$ eine konvergente Folge mit Grenzwert $a$, so konvergiert auch **jede** Teilfolge von $(a_n)$ gegen $a$.`,
        },
        {
          id: 'b-2-2-13-cor',
          type: 'corollary',
          number: '2.2.13',
          title: 'Divergenzkriterium über Teilfolgen',
          scriptPage: '20',
          tags: ['Klausurrelevant'],
          content: String.raw`Gibt es zu einer Folge $(a_n)$ eine divergente Teilfolge oder **zwei Teilfolgen, die gegen verschiedene Grenzwerte konvergieren**, so ist $(a_n)$ divergent.

*Beispiel 2.2.14:* Für $a_n = (-1)^n$ konvergiert $(a_{2k-1}) = (-1, -1, \dots)$ gegen $-1$ und $(a_{2k}) = (1, 1, \dots)$ gegen $1$. Da $-1 \neq 1$, ist $((-1)^n)$ divergent.`,
        },
      ],
    },
    {
      id: '2.3',
      chapterId: 2,
      title: 'Beschränkte Folgen',
      pageRange: '21–22',
      estimatedMinutes: 20,
      summary:
        'Beschränktheit von Folgen über ihre Bildmenge, der Satz „Konvergenz impliziert Beschränktheit“ und das Produkt aus Nullfolge und beschränkter Folge.',
      learningGoals: [
        'Prüfen, ob eine Folge nach oben, nach unten oder (beidseitig) beschränkt ist.',
        'Satz 2.3.4 inklusive Kontraposition anwenden und erklären, warum die Umkehrung falsch ist.',
        'Satz 2.3.6 auf Folgen wie $\\left(\\frac{\\sin n}{n}\\right)$ anwenden.',
      ],
      keyConcepts: [
        { id: 'c2-3-beschr', label: 'Beschränkte Folge: $|a_n| \\leq C$' },
        { id: 'c2-3-konv-beschr', label: 'Konvergenz $\\implies$ Beschränktheit (Satz 2.3.4)' },
        { id: 'c2-3-null-beschr', label: 'Nullfolge $\\cdot$ beschränkte Folge = Nullfolge (Satz 2.3.6)' },
      ],
      blocks: [
        {
          id: 'b-2-3-1-def',
          type: 'proposition',
          number: '2.3.1–2.3.2',
          title: 'Beschränkte Folgen',
          scriptPage: '21',
          content: String.raw`Eine Folge $(a_n)$ heißt **(nach oben / nach unten) beschränkt**, wenn die Menge ihrer Folgenglieder $\{a_n \mid n \in \mathbb{N}\}$ entsprechend beschränkt ist. Äquivalent gilt:
- *nach oben beschränkt:* $\exists S \in \mathbb{R} \ \forall n \in \mathbb{N}: a_n \leq S$.
- *nach unten beschränkt:* $\exists s \in \mathbb{R} \ \forall n \in \mathbb{N}: s \leq a_n$.
- *beschränkt:* $\exists C \in \mathbb{R} \ \forall n \in \mathbb{N}: |a_n| \leq C$.

*Beispiel 2.3.3:* $a_n = \frac{1-3n}{n} = \frac{1}{n} - 3$ ist beschränkt, denn $|a_n| = 3 - \frac{1}{n} \leq 3$.`,
        },
        {
          id: 'b-2-3-4-thm',
          type: 'theorem',
          number: '2.3.4',
          title: 'Konvergenz impliziert Beschränktheit',
          scriptPage: '21',
          tags: ['Beweis'],
          content: String.raw`Jede konvergente Folge ist beschränkt.

*Kontraposition:* Jede **unbeschränkte** Folge ist divergent (z. B. $(2n - 1)$, nach oben unbeschränkt).`,
          proof: String.raw`Sei $a_n \to a$. Für $\varepsilon = 1$ existiert ein $n_0 \in \mathbb{N}$ mit $a - 1 < a_n < a + 1$ für alle $n \geq n_0$. Nur die endlich vielen Glieder $a_1, \dots, a_{n_0 - 1}$ können außerhalb von $U_1(a)$ liegen. Daher ist
$$C := \max\{|a_1|, |a_2|, \dots, |a_{n_0 - 1}|, |a - 1|, |a + 1|\}$$
eine Schranke: $|a_n| \leq C$ für alle $n \in \mathbb{N}$.`,
        },
        {
          id: 'b-2-3-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Umkehrung von Satz 2.3.4 gilt nicht!',
          scriptPage: '22',
          tags: ['Klausurfalle'],
          content: String.raw`Aus „beschränkt“ folgt **nicht** „konvergent“! Standard-Gegenbeispiel: $((-1)^n)$ ist beschränkt ($|a_n| \leq 1$), aber divergent.`,
        },
        {
          id: 'b-2-3-6-thm',
          type: 'theorem',
          number: '2.3.6',
          title: 'Produkt von Nullfolge und beschränkter Folge',
          scriptPage: '22',
          tags: ['Beweis', 'Klausurrelevant'],
          content: String.raw`Sei $(a_n)$ eine Nullfolge und $(b_n)$ eine beschränkte Folge. Dann ist das Produkt $(a_n b_n)$ eine **Nullfolge**.

*Beispiel 2.3.7:* $\left(\frac{\sin n}{n}\right)$ ist eine Nullfolge, da $\frac{1}{n} \to 0$ und $|\sin n| \leq 1$.`,
          proof: String.raw`Es existiert $C > 0$ mit $|b_n| \leq C$ für alle $n \in \mathbb{N}$. Sei $\varepsilon > 0$. Da $a_n \to 0$, existiert zu $\tilde{\varepsilon} := \varepsilon / C > 0$ ein $n_0 \in \mathbb{N}$ mit $|a_n| < \tilde{\varepsilon}$ für alle $n \geq n_0$. Dann gilt
$$|a_n b_n| = |a_n||b_n| \leq |a_n| \cdot C < \tilde{\varepsilon} \cdot C = \varepsilon$$
für alle $n \geq n_0$.`,
        },
      ],
    },
    {
      id: '2.4',
      chapterId: 2,
      title: 'Rechenregeln für Folgengrenzwerte',
      pageRange: '22–24',
      estimatedMinutes: 30,
      summary:
        'Verträglichkeit des Limes mit Anordnung und Grundrechenarten, der Einschnürungssatz („Quetschlemma“) und Ausklammern der höchsten Potenz.',
      learningGoals: [
        'Den Einschnürungssatz gezielt zum Nachweis von Grenzwerten einsetzen.',
        'Rechenregeln für Summen, Differenzen, Produkte und Quotienten von Grenzwerten korrekt anwenden.',
        'Erklären, warum aus $a_n < b_n$ nur $\\lim a_n \\leq \\lim b_n$ folgt und warum aus der Konvergenz von $(a_n + b_n)$ nicht die von $(a_n), (b_n)$ folgt.',
      ],
      keyConcepts: [
        { id: 'c2-4-anordnung', label: 'Limes erhält Anordnung (2.4.1)' },
        { id: 'c2-4-squeeze', label: 'Einschnürungssatz / Quetschlemma (2.4.3)' },
        { id: 'c2-4-rechenregeln', label: 'Rechenregeln für Summen, Produkte, Quotienten (2.4.5)' },
        { id: 'c2-4-potenz', label: 'Höchste Potenz ausklammern bei Brüchen (2.4.10)' },
      ],
      blocks: [
        {
          id: 'b-2-4-1-thm',
          type: 'theorem',
          number: '2.4.1–2.4.2',
          title: 'Limes erhält Anordnung',
          scriptPage: '22',
          content: String.raw`Seien $(a_n), (b_n)$ konvergente Folgen. Dann gilt:
$$a_n \leq b_n \text{ für alle } n \in \mathbb{N} \implies \lim_{n \to \infty} a_n \leq \lim_{n \to \infty} b_n.$$
*Bemerkung 2.4.2 (Klausurfalle!):* Aus strenger Ungleichung $a_n < b_n$ für alle $n$ folgt **nicht** $\lim a_n < \lim b_n$, sondern bloß $\lim a_n \leq \lim b_n$ (z. B. $0 < \frac{1}{n}$, aber beide Grenzwerte sind $0$).`,
        },
        {
          id: 'b-2-4-3-thm',
          type: 'theorem',
          number: '2.4.3',
          title: 'Einschnürungssatz („Quetschlemma“)',
          scriptPage: '22',
          tags: ['Klausurrelevant', 'Beweis'],
          content: String.raw`Seien $(a_n), (b_n), (c_n)$ reelle Folgen. Gilt $a_n \to a$, $b_n \to a$ und ist $a_n \leq c_n \leq b_n$ für alle $n \in \mathbb{N}$ *(auch mit endlich vielen Ausnahmen)*, so gilt auch $c_n \to a$.

*Beispiel 2.4.4:* Für $c_n = \frac{1}{n + \log n^2 + 3}$ gilt wegen $\log x \geq 0$ ($x \geq 1$) die Abschätzung $0 \leq c_n \leq \frac{1}{n}$. Da $0 \to 0$ und $\frac{1}{n} \to 0$, folgt $c_n \to 0$.`,
          proof: String.raw`Sei $\varepsilon > 0$. Wegen $\lim a_n = \lim b_n = a$ liegen fast alle $a_n$ und fast alle $b_n$ in $U_\varepsilon(a)$. Wegen $a_n \leq c_n \leq b_n$ liegen dann auch fast alle $c_n$ in $U_\varepsilon(a)$.`,
        },
        {
          id: 'b-2-4-5-thm',
          type: 'theorem',
          number: '2.4.5',
          title: 'Limes erhält Rechenoperationen',
          scriptPage: '23',
          tags: ['Beweis'],
          content: String.raw`Seien $(a_n), (b_n)$ konvergente Folgen mit $a_n \to a$ und $b_n \to b$. Dann gilt:
1. $a_n + b_n \to a + b$,
2. $a_n - b_n \to a - b$,
3. $a_n \cdot b_n \to a \cdot b$,
4. $\frac{a_n}{b_n} \to \frac{a}{b}$, falls $b_n \neq 0$ für alle $n \in \mathbb{N}$ und $b \neq 0$.`,
          proof: String.raw`Exemplarisch für (1): Sei $\varepsilon > 0$. Es existieren $n_1, n_2 \in \mathbb{N}$ mit $|a_n - a| < \frac{\varepsilon}{2}$ für $n \geq n_1$ und $|b_n - b| < \frac{\varepsilon}{2}$ für $n \geq n_2$. Wähle $n_0 := \max\{n_1, n_2\}$. Für alle $n \geq n_0$ gilt mit der Dreiecksungleichung:
$$|(a_n + b_n) - (a + b)| = |(a_n - a) + (b_n - b)| \leq |a_n - a| + |b_n - b| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$`,
        },
        {
          id: 'b-2-4-7-pitfall',
          type: 'pitfall',
          number: '2.4.7–2.4.8',
          title: 'Klausurfalle: Grenzwertregeln gelten nur bei Existenz rechts!',
          scriptPage: '23–24',
          tags: ['Klausurfalle'],
          content: String.raw`Gleichungen wie $\lim(a_n + b_n) = \lim a_n + \lim b_n$ gelten **nur**, wenn $\lim a_n$ und $\lim b_n$ existieren!

Aus der Konvergenz von $(a_n + b_n)$ darf **nicht** auf die Konvergenz von $(a_n)$ und $(b_n)$ geschlossen werden. *Beispiel 2.4.8:* $a_n = (-1)^{n+1}$ und $b_n = (-1)^n$ sind beide divergent, aber $a_n + b_n = 0 \to 0$.`,
        },
        {
          id: 'b-2-4-10-ex',
          type: 'example',
          number: '2.4.10',
          title: 'Rationaler Grenzwert durch Ausklammern der höchsten Potenz',
          scriptPage: '24',
          content: String.raw`Zähler und Nenner von $b_n = \frac{2n^2 - 3}{n^2 + n + 1}$ divergieren beide, dennoch gilt:
$$b_n = \frac{n^2\left(2 - \frac{3}{n^2}\right)}{n^2\left(1 + \frac{1}{n} + \frac{1}{n^2}\right)} = \frac{2 - 3 \cdot \frac{1}{n^2}}{1 + \frac{1}{n} + \frac{1}{n^2}} \longrightarrow \frac{2 - 3 \cdot 0}{1 + 0 + 0} = 2.$$`,
        },
      ],
    },
    {
      id: '2.5',
      chapterId: 2,
      title: 'Uneigentliche Konvergenz von Folgen',
      pageRange: '24–26',
      estimatedMinutes: 25,
      summary:
        'Bestimmte Divergenz gegen $\\pm \\infty$, erweiterte reelle Zahlen $\\overline{\\mathbb{R}}$ sowie erlaubte und unbestimmte Ausdrücke.',
      learningGoals: [
        'Zwischen gewöhnlicher Konvergenz, bestimmter Divergenz ($\\pm\\infty$) und unbestimmter Divergenz unterscheiden.',
        'Die unbestimmten Ausdrücke $\\infty - \\infty$, $\\frac{\\infty}{\\infty}$, $\\infty \\cdot 0$, $\\frac{x}{0}$ sicher erkennen und durch Umformung auflösen.',
      ],
      keyConcepts: [
        { id: 'c2-5-uneig', label: 'Uneigentliche Konvergenz / bestimmte Divergenz' },
        { id: 'c2-5-rbar', label: 'Erweiterte reelle Zahlen $\\overline{\\mathbb{R}}$' },
        { id: 'c2-5-unbest', label: 'Nicht definierte Ausdrücke $\\infty - \\infty, \\frac{\\infty}{\\infty}, \\infty \\cdot 0, \\frac{x}{0}$' },
      ],
      blocks: [
        {
          id: 'b-2-5-1-def',
          type: 'definition',
          number: '2.5.1',
          title: 'Uneigentliche Konvergenz (bestimmte Divergenz)',
          scriptPage: '24–25',
          content: String.raw`Eine reelle Folge $(a_n)$ heißt **uneigentlich konvergent** (oder **bestimmt divergent**):
- gegen $+\infty$ ($\lim a_n = \infty$), wenn $\forall C > 0 \ \exists n_0 \in \mathbb{N} \ \forall n \geq n_0 : a_n > C$ (fast alle Glieder in $U_C(+\infty) := (C, \infty)$).
- gegen $-\infty$ ($\lim a_n = -\infty$), wenn $\forall C > 0 \ \exists n_0 \in \mathbb{N} \ \forall n \geq n_0 : a_n < -C$ (fast alle Glieder in $U_C(-\infty) := (-\infty, -C)$).

*Achtung:* Bestimmt divergente Folgen sind **nicht konvergent**! Beispiel: $n^2 \to \infty$, aber $((-1)^n n)$ ist unbeschränkt und *nicht* bestimmt divergent.`,
        },
        {
          id: 'b-2-5-5-def',
          type: 'definition',
          number: '2.5.5',
          title: 'Erweiterte reelle Zahlen $\\overline{\\mathbb{R}}$',
          scriptPage: '25',
          content: String.raw`Wir setzen $\overline{\mathbb{R}} := \mathbb{R} \cup \{-\infty, \infty\}$ mit $-\infty < x < \infty$ für alle $x \in \mathbb{R}$. Definiert sind u. a.:
- $\infty + \infty := \infty$, $(-\infty) + (-\infty) := -\infty$, $\pm\infty + x := \pm\infty$ ($x \in \mathbb{R}$).
- $\infty \cdot \infty := (-\infty)\cdot(-\infty) := \infty$, $\infty \cdot (-\infty) := -\infty$.
- $x \cdot \infty := \infty$ für $x > 0$ und $x \cdot \infty := -\infty$ für $x < 0$ (entsprechend für $-\infty$).
- $\frac{x}{\infty} := \frac{x}{-\infty} := 0$ für alle $x \in \mathbb{R}$.`,
        },
        {
          id: 'b-2-5-6-pitfall',
          type: 'pitfall',
          number: '2.5.6 & 2.5.9',
          title: 'Klausurfalle: Nicht definierte Ausdrücke in $\\overline{\\mathbb{R}}$',
          scriptPage: '26',
          tags: ['Klausurfalle'],
          content: String.raw`$\overline{\mathbb{R}}$ ist **kein Körper** mehr! Insbesondere sind folgende Ausdrücke **nicht definiert**:
$$\infty - \infty, \qquad \frac{\infty}{\infty}, \qquad \infty \cdot 0, \qquad \frac{x}{0}.$$
*Beispiel 2.5.10:* Für $a_n = n \to \infty, b_n = \frac{1}{n} \to 0$ ist $a_n b_n = 1 \to 1$; für $a_n = n^2, b_n = \frac{1}{n}$ ist $a_n b_n = n \to \infty$.

*Beispiel 2.5.11:* $n^3 - n^2$ führt auf $\infty - \infty$, aber $n^3\left(1 - \frac{1}{n}\right) \to \infty \cdot (1 - 0) = \infty$.`,
        },
        {
          id: 'b-2-5-7-thm',
          type: 'theorem',
          number: '2.5.7',
          title: 'Rechenregeln für uneigentliche Konvergenz',
          scriptPage: '26',
          content: String.raw`Die Sätze **Limes erhält Rechenoperationen** (2.4.5), **Limes erhält Anordnung** (2.4.1) und **Einschnürungssatz** (2.4.3) gelten auch für bestimmt divergente Folgen in $\overline{\mathbb{R}}$, sofern die auftretenden Operationen definiert sind.`,
        },
      ],
    },
    {
      id: '2.6',
      chapterId: 2,
      title: 'Wichtige Folgengrenzwerte',
      pageRange: '26–27',
      estimatedMinutes: 20,
      summary:
        'Übersicht der Standard-Grenzwerte für geometrische Folgen, Wachstumshierarchie, Fakultät, Wurzeln und die Exponentialfolge.',
      learningGoals: [
        'Das Konvergenzverhalten von $(q^n)$ für alle $q \\in \\mathbb{R}$ angeben.',
        'Die Wachstumshierarchie $n^a \\ll q^n \\ll n!$ ($a > 0, q > 1$) bei Grenzwertberechnungen nutzen.',
        'Die Exponentialfolge $\\left(1 + \\frac{x}{n}\\right)^n \\to e^x$ sicher anwenden.',
      ],
      keyConcepts: [
        { id: 'c2-6-geom', label: 'Geometrische Folge $(q^n)$ (Satz 2.6.1)' },
        { id: 'c2-6-hier', label: 'Wachstumsregeln & Wurzeln (Satz 2.6.2)' },
        { id: 'c2-6-exp', label: 'Exponentialfolge $(1 + x/n)^n \\to e^x$ (Satz 2.6.3)' },
      ],
      blocks: [
        {
          id: 'b-2-6-1-thm',
          type: 'theorem',
          number: '2.6.1',
          title: 'Geometrische Folgen',
          scriptPage: '27',
          tags: ['Standardgrenzwert'],
          content: String.raw`Sei $q \in \mathbb{R}$. Für die geometrische Folge $(q^n)$ gilt:
$$q^n \to \begin{cases} 0, & \text{falls } |q| < 1, \\ 1, & \text{falls } q = 1, \\ \infty, & \text{falls } q > 1. \end{cases}$$
Für $q \leq -1$ ist $(q^n)$ **divergent** (alternierend, nicht bestimmt divergent).`,
        },
        {
          id: 'b-2-6-2-thm',
          type: 'theorem',
          number: '2.6.2',
          title: 'Nützliche Grenzwerte (Wachstumshierarchie)',
          scriptPage: '27',
          tags: ['Klausurrelevant', 'Standardgrenzwert'],
          content: String.raw`- $n^a \to \infty$ und $n^{-a} = \frac{1}{n^a} \to 0$ für $a > 0$.
- $\frac{q^n}{n^a} \to \infty$ für $q > 1$ und $a > 0$ *(exponentielles Wachstum schlägt polynomielles)*.
- $\frac{q^n}{n!} \to 0$ für alle $q \in \mathbb{R}$ *(Fakultät schlägt exponentielles Wachstum)*.
- $\sqrt[n]{a} \to 1$ für $a > 0$, und $\sqrt[n]{n} \to 1$.`,
        },
        {
          id: 'b-2-6-3-thm',
          type: 'theorem',
          number: '2.6.3',
          title: 'Exponentialfolge',
          scriptPage: '27',
          tags: ['Standardgrenzwert'],
          content: String.raw`Für die Eulersche Zahl $e$ und jedes $x \in \mathbb{R}$ gilt:
$$\left(1 + \frac{1}{n}\right)^n \to e \qquad \text{und allgemeiner} \qquad \left(1 + \frac{x}{n}\right)^n \to e^x.$$`,
        },
      ],
    },
  ],
};
