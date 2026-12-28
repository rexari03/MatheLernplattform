import type { Chapter } from '../../types/curriculum';

export const ch04: Chapter = {
  id: 4,
  title: 'Folgen und Reihen III',
  subtitle: 'Rechenregeln, Konvergenzkriterien, Funktionenfolgen, Potenzreihen und Grenzfunktionen',
  pageRange: '39–49',
  guidingIdeas: [
    'Konvergenz ohne bekannten Reihenwert: Konvergenzkriterien ermöglichen es, die Konvergenz einer unendlichen Reihe zu untersuchen, ohne ihre Summe berechnen zu müssen.',
    'Funktionen als Grenzwerte von Polynomen: Die Partialsummen einer Potenzreihe sind Polynome. Wo die Reihe konvergiert, nähern ihre Werte eine Grenzfunktion an (z. B. $\\exp, \\sin, \\cos$).',
  ],
  sections: [
    {
      id: '4.1',
      chapterId: 4,
      title: 'Rechenregeln für konvergente Reihen',
      pageRange: '39–41',
      estimatedMinutes: 25,
      summary:
        'Linearität konvergenter Reihen, Indexverschiebung sowie der überraschende Nachweis, dass $\\mathbb{Q}$ eine Nullmenge ist.',
      learningGoals: [
        'Summen und skalare Vielfache konvergenter Reihen korrekt berechnen.',
        'Durch Indexverschiebung den Startindex einer Reihe auf $k = 0$ bringen, um die geometrische Reihe anzuwenden.',
        'Die Konstruktion der Intervallüberdeckung von $\\mathbb{Q}$ mit Gesamtlänge $\\varepsilon$ verstehen.',
      ],
      keyConcepts: [
        { id: 'c4-1-lin', label: 'Linearität konvergenter Reihen (Satz 4.1.1)' },
        { id: 'c4-1-index', label: 'Indexverschiebung (Prop. 4.1.3)' },
        { id: 'c4-1-nullmenge', label: '$\\mathbb{Q}$ ist eine Nullmenge (Beispiel 4.1.5)' },
      ],
      blocks: [
        {
          id: 'b-4-1-1-thm',
          type: 'theorem',
          number: '4.1.1',
          title: 'Linearität konvergenter Reihen',
          scriptPage: '39',
          content: String.raw`Sind $\sum_{k=1}^{\infty} a_k$ und $\sum_{k=1}^{\infty} b_k$ konvergent und ist $c \in \mathbb{R}$, so gilt:
$$\sum_{k=1}^{\infty}(a_k + b_k) = \sum_{k=1}^{\infty} a_k + \sum_{k=1}^{\infty} b_k, \qquad \sum_{k=1}^{\infty}(c \cdot a_k) = c \cdot \sum_{k=1}^{\infty} a_k.$$

*Beispiel 4.1.2:* $\sum_{k=0}^{\infty}\left(3\left(\frac{1}{4}\right)^k + 2\left(\frac{1}{3}\right)^k\right) = 3 \cdot \frac{1}{1 - 1/4} + 2 \cdot \frac{1}{1 - 1/3} = 3 \cdot \frac{4}{3} + 2 \cdot \frac{3}{2} = 7$.`,
        },
        {
          id: 'b-4-1-3-prop',
          type: 'proposition',
          number: '4.1.3',
          title: 'Indexverschiebung',
          scriptPage: '40',
          content: String.raw`Für $p \in \mathbb{N}$ gilt:
$$\sum_{k=1}^{n} a_k = \sum_{k=1+p}^{n+p} a_{k-p} \qquad \text{und} \qquad \sum_{k=1}^{\infty} a_k \equiv \sum_{k=1+p}^{\infty} a_{k-p}.$$

*Beispiel 4.1.4:*
$$\sum_{k=4}^{\infty} \frac{1}{3^{k-2}} = \sum_{k=0}^{\infty} \frac{1}{3^{k+2}} = \frac{1}{9}\sum_{k=0}^{\infty}\frac{1}{3^k} = \frac{1}{9} \cdot \frac{1}{1 - \frac{1}{3}} = \frac{1}{9} \cdot \frac{3}{2} = \frac{1}{6}.$$`,
        },
        {
          id: 'b-4-1-5-ex',
          type: 'example',
          number: '4.1.5',
          title: 'Anwendung: $\\mathbb{Q}$ ist eine Nullmenge',
          scriptPage: '40–41',
          content: String.raw`Obwohl $\mathbb{Q}$ dicht in $\mathbb{R}$ liegt, kann $\mathbb{Q}$ für jedes beliebig kleine $\varepsilon > 0$ durch abzählbar viele Intervalle mit Gesamtlänge $\varepsilon$ überdeckt werden:

Nummeriere $\mathbb{Q} = \{r_1, r_2, r_3, \dots\}$ und wähle $I_k := \left(r_k - \frac{\varepsilon}{2^{k+1}}, r_k + \frac{\varepsilon}{2^{k+1}}\right)$ der Länge $\ell_k = \frac{\varepsilon}{2^k}$. Dann gilt $\mathbb{Q} \subseteq \bigcup_{k \in \mathbb{N}} I_k$ und:
$$\sum_{k=1}^{\infty} \ell_k = \varepsilon \sum_{k=1}^{\infty} \frac{1}{2^k} = \varepsilon\left(\frac{1}{1 - \frac{1}{2}} - 1\right) = \varepsilon.$$`,
        },
      ],
    },
    {
      id: '4.2',
      chapterId: 4,
      title: 'Konvergenzkriterien für Reihen',
      pageRange: '41–43',
      estimatedMinutes: 40,
      labId: 'series-partial-sums',
      summary:
        'Majorantenkriterium, Quotientenkriterium, Wurzelkriterium und Leibniz-Kriterium für alternierende Reihen.',
      learningGoals: [
        'Zu einer gegebenen Reihe das passende Konvergenzkriterium auswählen und sauber anwenden.',
        'Den Fall $q = 1$ bei Quotienten- und Wurzelkriterium korrekt interpretieren (keine Aussage!).',
        'Alle Voraussetzungen des Leibniz-Kriteriums (monoton fallend UND Nullfolge) vollständig prüfen.',
      ],
      keyConcepts: [
        { id: 'c4-2-maj', label: 'Majorantenkriterium (Satz 4.2.1)' },
        { id: 'c4-2-quot', label: 'Quotientenkriterium (Satz 4.2.3)' },
        { id: 'c4-2-wurz', label: 'Wurzelkriterium (Satz 4.2.4)' },
        { id: 'c4-2-leibniz', label: 'Leibniz-Kriterium (Satz 4.2.7)' },
      ],
      blocks: [
        {
          id: 'b-4-2-1-thm',
          type: 'theorem',
          number: '4.2.1',
          title: 'Majorantenkriterium',
          scriptPage: '41',
          tags: ['Klausurrelevant'],
          content: String.raw`Gibt es zu $\sum_{k=1}^{\infty} a_k$ und $\sum_{k=1}^{\infty} b_k$ ein $k_0 \in \mathbb{N}$ mit $|a_k| \leq b_k$ für alle $k \geq k_0$ und konvergiert die **Majorante** $\sum_{k=1}^{\infty} b_k$, so konvergiert auch $\sum_{k=1}^{\infty} a_k$ *(sogar absolut: $\sum |a_k|$ konvergiert)*.

*Beispiel 4.2.2:* $0 \leq \frac{1}{2^n + 1} \leq \frac{1}{2^n}$. Da $\sum_{n=0}^{\infty} \frac{1}{2^n}$ konvergiert, konvergiert auch $\sum_{n=0}^{\infty} \frac{1}{2^n + 1}$.`,
        },
        {
          id: 'b-4-2-3-thm',
          type: 'theorem',
          number: '4.2.3',
          title: 'Quotientenkriterium',
          scriptPage: '41–42',
          tags: ['Klausurrelevant'],
          content: String.raw`Sei $\sum_{n=1}^{\infty} a_n$ eine Reihe mit $a_n \neq 0$ für alle $n \in \mathbb{N}$. Existiert der Grenzwert
$$q := \lim_{n \to \infty} \frac{|a_{n+1}|}{|a_n|},$$
so gilt:
- $q < 1 \implies \sum a_n$ **konvergent**,
- $q > 1 \implies \sum a_n$ **divergent**,
- $q = 1 \implies$ **keine allgemeine Aussage möglich**.`,
        },
        {
          id: 'b-4-2-4-thm',
          type: 'theorem',
          number: '4.2.4',
          title: 'Wurzelkriterium',
          scriptPage: '42',
          tags: ['Klausurrelevant'],
          content: String.raw`Gegeben sei $\sum_{n=1}^{\infty} a_n$. Existiert der Grenzwert
$$q := \lim_{n \to \infty} \sqrt[n]{|a_n|},$$
so gilt:
- $q < 1 \implies \sum a_n$ **konvergent**,
- $q > 1 \implies \sum a_n$ **divergent**,
- $q = 1 \implies$ **keine allgemeine Aussage möglich**.

*Bemerkung 4.2.6:* Das Wurzelkriterium ist **schärfer** als das Quotientenkriterium: Entscheidet das Quotientenkriterium, so entscheidet auch das Wurzelkriterium.`,
        },
        {
          id: 'b-4-2-5-ex',
          type: 'example',
          number: '4.2.5',
          title: 'Vergleich Wurzel- vs. Quotientenkriterium an $\\sum \\frac{n}{2^n}$',
          scriptPage: '42',
          content: String.raw`- **Wurzelkriterium:** $\sqrt[n]{\frac{n}{2^n}} = \frac{\sqrt[n]{n}}{2} \to \frac{1}{2} < 1 \implies$ konvergent.
- **Quotientenkriterium:** $\left|\frac{a_{n+1}}{a_n}\right| = \frac{n+1}{2^{n+1}} \cdot \frac{2^n}{n} = \frac{1 + 1/n}{2} \to \frac{1}{2} < 1 \implies$ konvergent.`,
        },
        {
          id: 'b-4-2-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: $q = 1$ bei Quotienten- & Wurzelkriterium',
          scriptPage: '42',
          tags: ['Klausurfalle'],
          content: String.raw`Sowohl für $\sum \frac{1}{n}$ (divergent!) als auch für $\sum \frac{1}{n^2}$ (konvergent!) liefern Quotienten- und Wurzelkriterium $q = 1$. Aus $q = 1$ darf **weder** Konvergenz **noch** Divergenz gefolgert werden — dann muss ein anderes Kriterium her!`,
        },
        {
          id: 'b-4-2-7-thm',
          type: 'theorem',
          number: '4.2.7',
          title: 'Leibniz-Kriterium',
          scriptPage: '42–43',
          labId: 'series-partial-sums',
          tags: ['Alternierend', 'Klausurrelevant'],
          content: String.raw`Ist $(a_n)$ eine **monoton fallende Nullfolge**, dann konvergiert die alternierende Reihe
$$\sum_{n=1}^{\infty} (-1)^{n-1} a_n \equiv a_1 - a_2 + a_3 - a_4 + \dots$$

*Beispiel 4.2.8:* Die **alternierende harmonische Reihe** $\sum_{n=1}^{\infty} (-1)^{n-1} \frac{1}{n} \equiv 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \dots$ ist konvergent (im Gegensatz zur gewöhnlichen harmonischen Reihe!).`,
        },
      ],
    },
    {
      id: '4.3',
      chapterId: 4,
      title: 'Funktionenfolgen',
      pageRange: '43–45',
      estimatedMinutes: 20,
      summary:
        'Begriff der Funktionenfolge $(f_n)$ auf $D \\subseteq \\mathbb{R}$, punktweise Konvergenz gegen eine Grenzfunktion $f$ sowie Funktionenreihen.',
      learningGoals: [
        'Die lokale und globale Sichtweise auf eine Funktionenfolge $f_n(x)$ erläutern.',
        'Die punktweise Grenzfunktion einfacher Funktionenfolgen berechnen.',
      ],
      keyConcepts: [
        { id: 'c4-3-ffolge', label: 'Funktionenfolge $(f_n)$ auf $D$' },
        { id: 'c4-3-pktw', label: 'Punktweise Konvergenz & Grenzfunktion (4.3.2)' },
        { id: 'c4-3-freihe', label: 'Funktionenreihe als Partialsummenfolge' },
      ],
      blocks: [
        {
          id: 'b-4-3-1-def',
          type: 'definition',
          number: '4.3.1–4.3.2',
          title: 'Funktionenfolge und punktweise Konvergenz',
          scriptPage: '43',
          content: String.raw`Sei $D \subseteq \mathbb{R}$. Eine (reellwertige) **Funktionenfolge** auf $D$ ist eine Folge $(f_n)$ von Funktionen $f_n : D \to \mathbb{R}$.

Sie konvergiert **punktweise** gegen $f : D \to \mathbb{R}$ ($f_n \xrightarrow{\text{pktw.}} f$), falls für **jedes** $x \in D$ gilt:
$$\lim_{n \to \infty} f_n(x) = f(x).$$
Dann ist $f$ eindeutig bestimmt und heißt **Grenzfunktion** von $(f_n)$.`,
        },
        {
          id: 'b-4-3-3-ex',
          type: 'example',
          number: '4.3.3',
          title: 'Beispiele für punktweise Konvergenz & Funktionenreihen',
          scriptPage: '43–44',
          content: String.raw`- $f_n(x) = x^n$ auf $D = (-1, 1)$ konvergiert punktweise gegen $f(x) = 0$.
- $f_n(x) = x + \frac{1}{n}$ auf $\mathbb{R}$ konvergiert punktweise gegen $f(x) = x$.
- **Funktionenreihe:** Auf $D = (-1, 1)$ konvergieren die Partialsummen $f_n(x) = \sum_{k=0}^{n} x^k$ punktweise gegen $f(x) = \sum_{k=0}^{\infty} x^k = \frac{1}{1 - x}$.`,
        },
      ],
    },
    {
      id: '4.4',
      chapterId: 4,
      title: 'Potenzreihen',
      pageRange: '45–48',
      estimatedMinutes: 30,
      summary:
        'Definition von Potenzreihen mit Entwicklungspunkt $x_0$, der Konvergenzsatz (Fälle $R = \\infty$, $R = 0$, $0 < R < \\infty$), Konvergenzintervall und gesonderte Randpunktuntersuchung.',
      learningGoals: [
        'Entwicklungspunkt $x_0$ und Koeffizienten $a_n$ einer Potenzreihe ablesen.',
        'Den Konvergenzradius $R$ mithilfe von Quotienten- oder Wurzelkriterium berechnen.',
        'Daran denken, die Randpunkte $x_0 - R$ und $x_0 + R$ gesondert zu untersuchen.',
      ],
      keyConcepts: [
        { id: 'c4-4-def', label: 'Potenzreihe & Entwicklungspunkt $x_0$ (4.4.1)' },
        { id: 'c4-4-satz', label: 'Konvergenzsatz & Konvergenzradius $R$ (4.4.5–4.4.6)' },
        { id: 'c4-4-rand', label: 'Randpunkte $x_0 \\pm R$ gesondert prüfen!' },
      ],
      blocks: [
        {
          id: 'b-4-4-1-def',
          type: 'definition',
          number: '4.4.1–4.4.2',
          title: 'Potenzreihe',
          scriptPage: '45–46',
          content: String.raw`Für eine reelle Folge $(a_n)_{n \in \mathbb{N}_0}$ und $x_0 \in \mathbb{R}$ heißt
$$\sum_{n=0}^{\infty} a_n (x - x_0)^n \equiv a_0 + a_1(x - x_0) + a_2(x - x_0)^2 + \dots$$
**Potenzreihe** mit **Entwicklungspunkt** $x_0$ und **Koeffizienten** $a_n$. Dabei gilt die Konvention $0^0 := 1$, sodass der $n=0$-Term immer $a_0$ ist.`,
        },
        {
          id: 'b-4-4-5-thm',
          type: 'theorem',
          number: '4.4.5–4.4.7',
          title: 'Konvergenzsatz für Potenzreihen und Konvergenzradius',
          scriptPage: '47',
          tags: ['Klausurrelevant'],
          content: String.raw`Für jede Potenzreihe $\sum_{n=0}^{\infty} a_n (x - x_0)^n$ tritt genau einer der drei Fälle ein:
1. Konvergenz für **alle** $x \in \mathbb{R}$ *(Konvergenzradius $R = +\infty$)*.
2. Divergenz für alle $x \in \mathbb{R} \setminus \{x_0\}$ *(Konvergenzradius $R = 0$)*.
3. Es gibt genau ein $R > 0$, so dass die Reihe für alle $|x - x_0| < R$ konvergiert und für alle $|x - x_0| > R$ divergiert.

Für $R > 0$ heißt das offene Intervall $(x_0 - R, x_0 + R)$ das **Konvergenzintervall**.`,
        },
        {
          id: 'b-4-4-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Randpunkte $x_0 - R$ und $x_0 + R$!',
          scriptPage: '47',
          tags: ['Klausurfalle'],
          content: String.raw`Für $0 < R < \infty$ macht der Konvergenzsatz **keine Aussage über die Randpunkte** $x_0 - R$ und $x_0 + R$! Die Konvergenzmenge $D$ kann keinen, einen oder beide Randpunkte enthalten — sie müssen stets einzeln eingesetzt und untersucht werden (z. B. per Nullfolgen- oder Leibniz-Kriterium).`,
        },
        {
          id: 'b-4-4-8-ex',
          type: 'example',
          number: '4.4.4 & 4.4.8',
          title: 'Konvergenzradius mit Quotienten- und Wurzelkriterium bestimmen',
          scriptPage: '46–48',
          content: String.raw`- **$\sum_{n=0}^{\infty} (n+1)x^n$:** Quotientenkriterium liefert $\left|\frac{(n+2)x^{n+1}}{(n+1)x^n}\right| = \left(1 + \frac{1}{n+1}\right)|x| \to |x|$. Konvergenz für $|x| < 1$, also $R = 1$. Für $x = \pm 1$ keine Nullfolge $\implies D = (-1, 1)$.
- **$\sum_{n=0}^{\infty} \frac{n+2}{2^n} x^n$:** Wurzelkriterium liefert $\sqrt[n]{\left|\frac{n+2}{2^n} x^n\right|} = \frac{|x|}{2}\sqrt[n]{n+2} \to \frac{|x|}{2}$. Aus $\frac{|x|}{2} < 1 \iff |x| < 2$ folgt $R = 2$.`,
        },
      ],
    },
    {
      id: '4.5',
      chapterId: 4,
      title: 'Wichtige Grenzfunktionen',
      pageRange: '48–49',
      estimatedMinutes: 20,
      summary:
        'Definition von $\\exp(x)$, der Eulerschen Zahl $e$, sowie von $\\sin(x)$ und $\\cos(x)$ als überall konvergente Potenzreihen.',
      learningGoals: [
        'Die Potenzreihendefinitionen von $\\exp(x)$, $\\sin(x)$ und $\\cos(x)$ auswendig aufschreiben.',
        'Die Eulersche Zahl $e = \\exp(1)$ und die Funktionalgleichung $\\exp(x+y) = \\exp(x)\\exp(y)$ nennen.',
      ],
      keyConcepts: [
        { id: 'c4-5-exp', label: 'Exponentialreihe & $\\exp(x)$ (4.5.1–4.5.4)' },
        { id: 'c4-5-trig', label: 'Potenzreihen für $\\sin(x)$ und $\\cos(x)$ (4.5.5)' },
      ],
      blocks: [
        {
          id: 'b-4-5-1-thm',
          type: 'theorem',
          number: '4.5.1–4.5.4',
          title: 'Exponentialreihe, Exponentialfunktion und Eulersche Zahl $e$',
          scriptPage: '48',
          tags: ['Potenzreihe', 'Standardfunktion'],
          content: String.raw`Die **Exponentialreihe** hat den Konvergenzradius $R = \infty$ und definiert die **Exponentialfunktion** $\exp : \mathbb{R} \to \mathbb{R}$:
$$\exp(x) := \sum_{n=0}^{\infty} \frac{x^n}{n!} \equiv \frac{x^0}{0!} + \frac{x^1}{1!} + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$$
Sie erfüllt u. a. die Funktionalgleichung $\exp(x + y) = \exp(x) \cdot \exp(y)$.

Die **Eulersche Zahl** ist definiert als $e := \exp(1) = 1 + \frac{1}{1!} + \frac{1}{2!} + \frac{1}{3!} + \dots \approx 2{,}71828$, und $e^x := \exp(x)$.`,
        },
        {
          id: 'b-4-5-5-rem',
          type: 'remark',
          number: '4.5.5',
          title: 'Potenzreihen für Sinus und Kosinus',
          scriptPage: '49',
          tags: ['Potenzreihe', 'Standardfunktion'],
          content: String.raw`Für alle $x \in \mathbb{R}$ (Konvergenzradius $R = \infty$) definiert man:
$$\sin(x) := \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{(2n+1)!} \equiv x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \dots,$$
$$\cos(x) := \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n}}{(2n)!} \equiv 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \dots$$
Daraus folgen auch die Additionstheoreme $\sin(x+y) = \sin x \cos y + \cos x \sin y$ und $\cos(x+y) = \cos x \cos y - \sin x \sin y$.`,
        },
      ],
    },
  ],
};
