import type { Chapter } from '../../types/curriculum';

export const ch03: Chapter = {
  id: 3,
  title: 'Folgen und Reihen II',
  subtitle: 'Monotoniekriterium, Intervallschachtelung, Bolzano-Weierstraß und unendliche Reihen',
  pageRange: '28–38',
  guidingIdeas: [
    'Konvergenz ohne bekannten Grenzwert: Monotonie und passende Schranken ermöglichen es, die Konvergenz einer Folge nachzuweisen, auch wenn ihr Grenzwert noch nicht bekannt ist.',
    'Unendliche Summen als Grenzwert: Beim schrittweisen Addieren immer weiterer Summanden entsteht eine Folge endlicher Partialsummen. Konvergiert diese Folge, so ist ihr Grenzwert der Wert der unendlichen Reihe.',
  ],
  sections: [
    {
      id: '3.1',
      chapterId: 3,
      title: 'Monotone Folgen',
      pageRange: '28–33',
      estimatedMinutes: 45,
      summary:
        'Monotoniebegriff, Supremum/Infimum von Folgen, das Monotoniekriterium (inkl. Konvergenzbeweis des Heron-Verfahrens), Intervallschachtelung/Bisektion sowie der Satz von Bolzano-Weierstraß.',
      learningGoals: [
        'Monotonie und Beschränktheit einer Folge nachweisen und damit Konvergenz per Monotoniekriterium schließen.',
        'Den Konvergenzbeweis des Heron-Verfahrens in seinen Schritten (Beschränktheit, Monotonie, Grenzwertgleichung) nachvollziehen.',
        'Intervallschachtelungen und den Satz von Bolzano-Weierstraß formulieren und begründen.',
      ],
      keyConcepts: [
        { id: 'c3-1-monotonie', label: 'Monotonie & Supremum/Infimum von Folgen (3.1.1, 3.1.4)' },
        { id: 'c3-1-kriterium', label: 'Monotoniekriterium (Satz 3.1.6)' },
        { id: 'c3-1-heron-beweis', label: 'Konvergenz des Heron-Verfahrens (Beispiel 3.1.7)' },
        { id: 'c3-1-schachtelung', label: 'Intervallschachtelung & Bisektion (Satz 3.1.8)' },
        { id: 'c3-1-bw', label: 'Bolzano-Weierstraß & Gipfelstellen-Lemma (3.1.10–3.1.11)' },
      ],
      blocks: [
        {
          id: 'b-3-1-1-def',
          type: 'definition',
          number: '3.1.1–3.1.2',
          title: 'Monotonie von Folgen',
          scriptPage: '28–29',
          content: String.raw`Eine reelle Folge $(a_n)$ heißt:
- **(monoton) wachsend**, falls $a_n \leq a_{n+1}$ für alle $n \in \mathbb{N}$ *(streng: $a_n < a_{n+1}$)*;
- **(monoton) fallend**, falls $a_n \geq a_{n+1}$ für alle $n \in \mathbb{N}$ *(streng: $a_n > a_{n+1}$)*;
- **(streng) monoton**, wenn sie (streng) wachsend oder (streng) fallend ist.

*Beispiel 3.1.3:* $a_n = \frac{n-1}{n} = 1 - \frac{1}{n}$ ist streng monoton wachsend, da $1 - \frac{1}{n} < 1 - \frac{1}{n+1} \iff n < n+1$.`,
        },
        {
          id: 'b-3-1-4-def',
          type: 'definition',
          number: '3.1.4',
          title: 'Supremum und Infimum einer Folge',
          scriptPage: '29',
          content: String.raw`Ist $(a_n)$ nach oben bzw. nach unten beschränkt, so definiert man:
$$\sup a_n := \sup\{a_n \mid n \in \mathbb{N}\}, \qquad \inf a_n := \inf\{a_n \mid n \in \mathbb{N}\}.$$
*Beispiel 3.1.5:* Für $a_n = 1 - \frac{1}{n}$ ist $\sup a_n = 1$ (kein Maximum!) und $\inf a_n = \min a_n = a_1 = 0$.`,
        },
        {
          id: 'b-3-1-6-thm',
          type: 'theorem',
          number: '3.1.6',
          title: 'Monotoniekriterium',
          scriptPage: '30',
          tags: ['Kernkriterium', 'Beweis'],
          content: String.raw`- Jede **nach oben beschränkte** und **monoton wachsende** Folge ist konvergent. Ihr Grenzwert ist $\sup a_n$.
- Jede **nach unten beschränkte** und **monoton fallende** Folge ist konvergent. Ihr Grenzwert ist $\inf a_n$.`,
          proof: String.raw`Sei $(a_n)$ wachsend und nach oben beschränkt. Nach (V) existiert $a := \sup a_n$. Sei $\varepsilon > 0$. Nach der alternativen Charakterisierung des Supremums (Satz 1.3.11) gibt es ein $n_0 \in \mathbb{N}$ mit $a - \varepsilon < a_{n_0}$. Da $(a_n)$ wachsend ist, gilt für alle $n \geq n_0$:
$$a - \varepsilon < a_{n_0} \leq a_n \leq a,$$
also $|a_n - a| < \varepsilon$.`,
        },
        {
          id: 'b-3-1-7-ex',
          type: 'example',
          number: '3.1.7',
          title: 'Konvergenzbeweis des Heron-Verfahrens',
          scriptPage: '30–31',
          labId: 'sequence-epsilon',
          tags: ['Rekursion', 'Klausurklassiker'],
          content: String.raw`Für $a > 0$, $x_1 = a$ und $x_{n+1} = \frac{1}{2}\left(x_n + \frac{a}{x_n}\right)$ gilt $\lim_{n \to \infty} x_n = \sqrt{a}$:

1. **Positivität:** $x_n > 0$ für alle $n \in \mathbb{N}$ (Induktion).
2. **Untere Schranke ab $n=2$:** $x_{n+1}^2 - a = \frac{1}{4}\left(x_n + \frac{a}{x_n}\right)^2 - a = \frac{1}{4}\left(x_n - \frac{a}{x_n}\right)^2 \geq 0$, also $x_{n+1} \geq \sqrt{a}$.
3. **Monoton fallend ab $n=2$:** $x_{n+1} - x_{n+2} = \frac{1}{2}x_{n+1} - \frac{a}{2x_{n+1}} = \frac{x_{n+1}^2 - a}{2x_{n+1}} \geq 0$.
4. **Grenzwert bestimmen:** Nach dem Monotoniekriterium konvergiert $(x_n)$ gegen ein $g \geq \sqrt{a} > 0$. Grenzwertbildung in $x_n x_{n+1} = \frac{1}{2}(x_n^2 + a)$ liefert $g^2 = \frac{1}{2}(g^2 + a) \implies g^2 = a \implies g = \sqrt{a}$.`,
        },
        {
          id: 'b-3-1-8-thm',
          type: 'theorem',
          number: '3.1.8',
          title: 'Intervallschachtelung',
          scriptPage: '31–32',
          tags: ['Beweis'],
          content: String.raw`Erfüllen die Folgen $(a_n)$ und $(b_n)$ die Bedingungen:
1. $I_n := [a_n, b_n] \neq \emptyset$ für alle $n \in \mathbb{N}$ (d. h. $a_n \leq b_n$),
2. $I_{n+1} \subseteq I_n$ für alle $n \in \mathbb{N}$ (d. h. $(a_n)$ wächst und $(b_n)$ fällt),
3. $\lim_{n \to \infty}(b_n - a_n) = 0$,

so heißt $(I_n)$ eine **Intervallschachtelung**. Dann existiert **genau eine** Zahl $a \in \mathbb{R}$, die in allen $I_n$ liegt, und es gilt $\lim_{n \to \infty} a_n = \lim_{n \to \infty} b_n = a$.`,
          proof: String.raw`Wegen $a_1 \leq a_n \leq b_n \leq b_1$ sind beide monotonen Folgen beschränkt, konvergieren also nach dem Monotoniekriterium gegen $a := \lim a_n$ und $b := \lim b_n$. Aus (3) folgt $b - a = 0$, also $a = b$. Für alle $n$ gilt $a_n \leq \sup a_k = a = \inf b_k \leq b_n$, also $a \in I_n$. Die Eindeutigkeit folgt aus dem Einschnürungssatz.`,
        },
        {
          id: 'b-3-1-9-ex',
          type: 'example',
          number: '3.1.9',
          title: 'Wurzelapproximation durch Bisektion (Halbierungsmethode)',
          scriptPage: '32',
          content: String.raw`Für $a > 0$ wähle $I_1 = [0, k]$ mit kleinstem $k \in \mathbb{N}$, so dass $a < k^2$. Mit $m_n := \frac{a_n + b_n}{2}$ setze:
$$I_{n+1} := \begin{cases} [a_n, m_n], & \text{falls } m_n^2 > a, \\ [m_n, b_n], & \text{falls } m_n^2 \leq a. \end{cases}$$
Die Bisektion liefert $\lim a_n = \lim b_n = \sqrt{a}$, konvergiert aber deutlich langsamer als das Heron-Verfahren.`,
        },
        {
          id: 'b-3-1-10-lem',
          type: 'lemma',
          number: '3.1.10',
          title: 'Existenz einer monotonen Teilfolge',
          scriptPage: '33',
          proof: String.raw`Nenne $m$ eine *Gipfelstelle*, falls $a_m > a_n$ für alle $n > m$.
- **Fall 1:** Unendlich viele Gipfelstellen $m_1 < m_2 < \dots \implies (a_{m_k})$ ist streng fallend.
- **Fall 2:** Nur endlich viele Gipfelstellen. Wähle $n_1$ größer als alle Gipfelstellen. Da $n_1$ keine Gipfelstelle ist, existiert $n_2 > n_1$ mit $a_{n_1} \leq a_{n_2}$; induktiv erhält man eine monoton wachsende Teilfolge $(a_{n_k})$.

*Hinweis:* Dieser Beweis ist nicht konstruktiv.`,
          content: String.raw`Jede reelle Folge enthält eine monotone Teilfolge.`,
        },
        {
          id: 'b-3-1-11-thm',
          type: 'theorem',
          number: '3.1.11',
          title: 'Satz von Bolzano-Weierstraß',
          scriptPage: '33',
          tags: ['Hauptsatz', 'Beweis'],
          content: String.raw`Jede **beschränkte** Folge enthält eine **konvergente Teilfolge**.`,
          proof: String.raw`Nach Lemma 3.1.10 besitzt die beschränkte Folge $(a_n)$ eine monotone Teilfolge. Diese ist ebenso beschränkt und daher nach dem Monotoniekriterium (Satz 3.1.6) konvergent.`,
        },
      ],
    },
    {
      id: '3.2',
      chapterId: 3,
      title: 'Unendliche Reihen',
      pageRange: '33–36',
      estimatedMinutes: 35,
      labId: 'series-partial-sums',
      summary:
        'Geometrische Summenformel, Definition unendlicher Reihen über die Folge ihrer Partialsummen, Wert vs. Identität sowie das Nullfolgenkriterium.',
      learningGoals: [
        'Die geometrische Summenformel sicher anwenden und beweisen.',
        'Eine Reihe sauber von der Folge ihrer Glieder und der Folge ihrer Partialsummen unterscheiden.',
        'Das Nullfolgenkriterium als *notwendige*, aber *nicht hinreichende* Bedingung erklären.',
      ],
      keyConcepts: [
        { id: 'c3-2-geomsumm', label: 'Geometrische Summenformel (Prop. 3.2.1)' },
        { id: 'c3-2-partial', label: 'Unendliche Reihe & Partialsummen $s_n$ (3.2.2–3.2.4)' },
        { id: 'c3-2-nullfolgekrit', label: 'Nullfolgenkriterium (Satz 3.2.6)' },
      ],
      blocks: [
        {
          id: 'b-3-2-1-prop',
          type: 'proposition',
          number: '3.2.1',
          title: 'Geometrische Summenformel',
          scriptPage: '34',
          labId: 'series-partial-sums',
          tags: ['Formel', 'Beweis'],
          content: String.raw`Seien $q \in \mathbb{R}$ mit $q \neq 1$ und $n \in \mathbb{N}_0$. Dann gilt (mit $0^0 := 1$):
$$\sum_{k=0}^{n} q^k = 1 + q + q^2 + \dots + q^n = \frac{1 - q^{n+1}}{1 - q}.$$`,
          proof: String.raw`Ausmultiplizieren und Umklammern ergibt eine Teleskopsumme:
$$(1 - q)(1 + q + q^2 + \dots + q^n) = (1 - q) + (q - q^2) + \dots + (q^n - q^{n+1}) = 1 - q^{n+1}.$$
Da $q \neq 1$, darf durch $1 - q$ geteilt werden.`,
        },
        {
          id: 'b-3-2-2-def',
          type: 'definition',
          number: '3.2.2–3.2.5',
          title: 'Unendliche Reihe, Partialsummen und Konvergenz',
          scriptPage: '35–36',
          labId: 'series-partial-sums',
          content: String.raw`Sei $(a_n)$ eine reelle Folge. Die **(unendliche) Reihe** $\sum_{k=1}^{\infty} a_k$ ist die Folge $(s_n)$ ihrer **Teilsummen (Partialsummen)**
$$s_n := \sum_{k=1}^{n} a_k = a_1 + \dots + a_n.$$
Sie heißt **konvergent**, wenn $(s_n)$ konvergiert; ihr Grenzwert heißt **Summe** oder **Wert** der Reihe: $\sum_{k=1}^{\infty} a_k := \lim_{n \to \infty} s_n$. Andernfalls heißt sie **divergent**.

*Notation:* Gleichheit der Werte schreibt man mit $=$, gliedweise Identität zweier Reihen mit $\equiv$. Der Startindex kann beliebig sein (häufig $k=0$).`,
        },
        {
          id: 'b-3-2-6-thm',
          type: 'theorem',
          number: '3.2.6',
          title: 'Nullfolgenkriterium',
          scriptPage: '36',
          tags: ['Beweis', 'Klausurrelevant'],
          content: String.raw`Wenn die Reihe $\sum_{k=1}^{\infty} a_k$ konvergiert, so ist die Folge $(a_n)$ der Reihenglieder eine **Nullfolge**.

*Kontraposition:* Ist $(a_n)$ **keine** Nullfolge, dann ist $\sum_{k=1}^{\infty} a_k$ **divergent**.`,
          proof: String.raw`Die Partialsummen $s_n$ konvergieren gegen einen Grenzwert $s \in \mathbb{R}$. Für $n \geq 2$ gilt dann
$$a_n = s_n - s_{n-1} \xrightarrow{n \to \infty} s - s = 0.$$`,
        },
        {
          id: 'b-3-2-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Nullfolgenkriterium ist NICHT hinreichend!',
          scriptPage: '36',
          tags: ['Klausurfalle'],
          content: String.raw`Aus $a_n \to 0$ folgt **keinesfalls**, dass $\sum a_n$ konvergiert! Das berühmteste Gegenbeispiel ist die **harmonische Reihe** $\sum_{n=1}^{\infty} \frac{1}{n}$ (Beispiel 3.3.2): $\frac{1}{n} \to 0$, aber die Reihe divergiert!`,
        },
      ],
    },
    {
      id: '3.3',
      chapterId: 3,
      title: 'Wichtige Reihen',
      pageRange: '36–38',
      estimatedMinutes: 35,
      labId: 'series-partial-sums',
      summary:
        'Geometrische Reihe, Divergenz der harmonischen Reihe, Teleskopreihen (inkl. $\\sum 1/(k(k+1)) = 1$) und allgemeine harmonische (hyperharmonische) Reihen.',
      learningGoals: [
        'Den Wert einer konvergenten geometrischen Reihe für $|q| < 1$ exakt berechnen.',
        'Die Divergenz der harmonischen Reihe durch Zweierblock-Abschätzung beweisen.',
        'Teleskopreihen erkennen und ihren Wert über den Grenzwert der Partialsumme bestimmen.',
        'Allgemeine harmonische Reihen $\\sum 1/n^\\alpha$ nach $\\alpha > 1$ vs. $0 < \\alpha \\leq 1$ klassifizieren.',
      ],
      keyConcepts: [
        { id: 'c3-3-geom', label: 'Geometrische Reihe $\\sum_{k=0}^\\infty q^k = \\frac{1}{1-q}$ (3.3.1)' },
        { id: 'c3-3-harm', label: 'Divergenz der harmonischen Reihe (3.3.2)' },
        { id: 'c3-3-tele', label: 'Teleskopreihen (3.3.3–3.3.5)' },
        { id: 'c3-3-hyper', label: 'Allgemeine harmonische Reihen $\\sum 1/n^\\alpha$ (3.3.7)' },
      ],
      blocks: [
        {
          id: 'b-3-3-1-prop',
          type: 'proposition',
          number: '3.3.1',
          title: 'Geometrische Reihe',
          scriptPage: '36–37',
          labId: 'series-partial-sums',
          tags: ['Formel', 'Beweis'],
          content: String.raw`Sei $q \in \mathbb{R}$. Die **geometrische Reihe** $\sum_{k=0}^{\infty} q^k \equiv 1 + q + q^2 + q^3 + \dots$ konvergiert **genau für $|q| < 1$** und hat dann den Wert:
$$\sum_{k=0}^{\infty} q^k = \frac{1}{1 - q}.$$`,
          proof: String.raw`- Für $|q| < 1$ gilt $q^{n+1} \to 0$, also $s_n = \frac{1 - q^{n+1}}{1 - q} \to \frac{1}{1 - q}$.
- Für $|q| \geq 1$ ist $(q^n)$ keine Nullfolge; nach dem Nullfolgenkriterium divergiert die Reihe.`,
        },
        {
          id: 'b-3-3-2-ex',
          type: 'example',
          number: '3.3.2',
          title: 'Divergenz der harmonischen Reihe',
          scriptPage: '37',
          labId: 'series-partial-sums',
          tags: ['Klassischer Beweis'],
          content: String.raw`Die **harmonische Reihe** $\sum_{n=1}^{\infty} \frac{1}{n} \equiv 1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \dots$ ist **divergent**, obwohl $\left(\frac{1}{n}\right)$ eine Nullfolge ist.

*Beweis durch Zusammenfassen in Zweierpotenz-Blöcke ($n = 2^m$):*
$$\begin{aligned}
s_{2^m} &= 1 + \frac{1}{2} + \underbrace{\left(\frac{1}{3} + \frac{1}{4}\right)}_{\geq 2 \cdot \frac{1}{4} = \frac{1}{2}} + \underbrace{\left(\frac{1}{5} + \dots + \frac{1}{8}\right)}_{\geq 4 \cdot \frac{1}{8} = \frac{1}{2}} + \dots + \underbrace{\left(\frac{1}{2^{m-1}+1} + \dots + \frac{1}{2^m}\right)}_{\geq 2^{m-1} \cdot \frac{1}{2^m} = \frac{1}{2}} \\
&\geq 1 + \frac{1}{2} \cdot m \xrightarrow{m \to \infty} \infty.
\end{aligned}$$
Die Folge $(s_n)$ ist unbeschränkt, die Reihe also divergent.`,
        },
        {
          id: 'b-3-3-3-def',
          type: 'definition',
          number: '3.3.3 & 3.3.5',
          title: 'Teleskopsumme und Teleskopreihe',
          scriptPage: '37–38',
          content: String.raw`Partialsummen der Form $\sum_{k=1}^{n}(a_k - a_{k-1})$ oder $\sum_{k=1}^{n}(a_k - a_{k+1})$ heißen **Teleskopsummen**; sie kürzen sich zusammen zu:
$$\sum_{k=1}^{n}(a_k - a_{k-1}) = a_n - a_0, \qquad \sum_{k=1}^{n}(a_k - a_{k+1}) = a_1 - a_{n+1}.$$
*Proposition 3.3.5:* Die zugehörigen **Teleskopreihen** konvergieren genau dann, wenn $(a_n)$ konvergiert; ihr Wert ist dann $\lim a_n - a_0$ bzw. $a_1 - \lim a_n$.`,
        },
        {
          id: 'b-3-3-4-ex',
          type: 'example',
          number: '3.3.4 & 3.3.6',
          title: 'Teleskoptrick bei $\\sum \\frac{1}{k(k+1)}$ und $\\sum \\frac{1}{n^2}$',
          scriptPage: '37–38',
          content: String.raw`- **Beispiel 3.3.4:** $\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$, also
$$s_n = \sum_{k=1}^{n}\left(\frac{1}{k} - \frac{1}{k+1}\right) = 1 - \frac{1}{n+1} \to 1 \implies \sum_{k=1}^{\infty} \frac{1}{k(k+1)} = 1.$$
- **Beispiel 3.3.6:** Die Reihe $\sum_{n=1}^{\infty} \frac{1}{n^2}$ konvergiert: $(s_n)$ ist monoton wachsend und nach oben beschränkt durch $2$:
$$s_n = 1 + \sum_{k=2}^{n} \frac{1}{k^2} \leq 1 + \sum_{k=2}^{n} \frac{1}{k(k-1)} = 1 + \sum_{k=2}^{n}\left(\frac{1}{k-1} - \frac{1}{k}\right) = 1 + 1 - \frac{1}{n} < 2.$$`,
        },
        {
          id: 'b-3-3-7-thm',
          type: 'theorem',
          number: '3.3.7',
          title: 'Allgemeine harmonische (hyperharmonische) Reihen',
          scriptPage: '38',
          labId: 'series-partial-sums',
          tags: ['Standardreihe', 'Klausurrelevant'],
          content: String.raw`Sei $\alpha > 0$. Die Reihe
$$\sum_{n=1}^{\infty} \frac{1}{n^\alpha}$$
ist **konvergent für $\alpha > 1$** *(hyperharmonische Reihe)* und **divergent für $0 < \alpha \leq 1$**.

*Beispiel 3.3.8:* $\sum_{n=1}^{\infty} \frac{1}{\sqrt{n}}$ ist divergent ($\alpha = \frac{1}{2} \leq 1$).`,
        },
      ],
    },
  ],
};
