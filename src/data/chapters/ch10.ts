import type { Chapter } from '../../types/curriculum';

export const ch10: Chapter = {
  id: 10,
  title: 'Integralrechnung I',
  subtitle: 'Treppenfunktionen, Regelfunktionen und Hauptsatz der Analysis',
  pageRange: '123–137',
  guidingIdeas: [
    'Das Integral entsteht aus Rechtecksummen: Wir approximieren die Fläche unter einem Graphen durch immer feinere Treppenfunktionen.',
    'Das Integral zählt Flächen mit Vorzeichen: Bereiche oberhalb der $x$-Achse zählen positiv, Bereiche unterhalb negativ.',
    'Integral und Ableitung hängen eng zusammen: Ist $f$ stetig, gibt ihr Wert am rechten Intervallende die Änderungsrate des orientierten Flächeninhalts an.',
  ],
  sections: [
    {
      id: '10.1',
      chapterId: 10,
      title: 'Integral für Treppenfunktionen',
      pageRange: '123–127',
      labId: 'integral-step',
      summary: String.raw`Einführung des bestimmten Integrals als endliche Summe vorzeichenbehafteter Rechteckflächen über Zerlegungen eines Intervalls $[a, b]$ sowie grundlegende Integraleigenschaften.`,
      learningGoals: [
        'Zerlegungen, Verfeinerungen und Treppenfunktionen präzise definieren.',
        'Das bestimmte Integral einer Treppenfunktion berechnen und die Unabhängigkeit von der Zerlegung begründen.',
        'Linearität, Beschränktheit und Monotonie des Integrals für Treppenfunktionen anwenden.',
      ],
      keyConcepts: [
        { id: 'c10-1-zerlegung', label: String.raw`Zerlegung und Verfeinerung eines Intervalls $[a,b]$` },
        { id: 'c10-1-treppe', label: 'Treppenfunktion und Werte an Teilpunkten' },
        { id: 'c10-1-integral', label: String.raw`Integral $\int_a^b T(x)\,\mathrm{d}x = \sum c_i (x_i - x_{i-1})$` },
        { id: 'c10-1-eigenschaften', label: 'Linearität, Beschränktheit, Monotonie' },
      ],
      estimatedMinutes: 30,
      blocks: [
        {
          id: 'b10-1-1',
          type: 'definition',
          number: '10.1.1',
          title: 'Zerlegung eines Intervalls',
          scriptPage: '125',
          content: String.raw`Unter einer **Zerlegung** eines Intervalls $[a, b]$ mit $a < b$ versteht man eine endliche Folge $(x_0, x_1, \dots, x_m)$ von Teilpunkten $x_0, \dots, x_m \in [a, b]$ mit $m \in \mathbb{N}$ und
$$a = x_0 < x_1 < \dots < x_m = b.$$`,
        },
        {
          id: 'b10-1-2',
          type: 'definition',
          number: '10.1.2',
          title: 'Treppenfunktion',
          scriptPage: '125',
          labId: 'integral-step',
          content: String.raw`Eine Funktion $T : [a, b] \to \mathbb{R}$ heißt **Treppenfunktion**, falls es eine Zerlegung $(x_0, \dots, x_m)$ von $[a, b]$ gibt, so dass $T$ auf jedem offenen Teilintervall $(x_{i-1}, x_i)$ konstant ist ($i = 1, \dots, m$).

Die Werte von $T$ an den einzelnen Teilpunkten $x_0, \dots, x_m$ können beliebig sein.`,
        },
        {
          id: 'b10-1-3',
          type: 'definition',
          number: '10.1.3',
          title: 'Integral für Treppenfunktionen',
          scriptPage: '125',
          labId: 'integral-step',
          content: String.raw`Sei $T : [a, b] \to \mathbb{R}$ eine Treppenfunktion mit einer Zerlegung $(x_0, \dots, x_m)$, und es sei $T(x) = c_i$ für alle $x \in (x_{i-1}, x_i)$ und $i = 1, \dots, m$. Das **(bestimmte) Integral** von $T$ über $[a, b]$ ist definiert als
$$\int_a^b T := \int_a^b T(x)\,\mathrm{d}x := \sum_{i=1}^{m} c_i \cdot (x_i - x_{i-1}).$$
Dabei erinnert $\int$ an ein langgezogenes S („Summe“) und $\mathrm{d}x$ an die Breite $\Delta x_i = x_i - x_{i-1}$.`,
          tags: ['integral', 'treppenfunktion'],
        },
        {
          id: 'b10-1-4',
          type: 'remark',
          number: '10.1.4',
          title: 'Wohldefiniertheit, Integrationsvariable und Vorzeichen',
          scriptPage: '126',
          content: String.raw`- **Unabhängigkeit von der Zerlegung:** Fügt man innerhalb einer Stufe einen Teilpunkt ein, entstehen zwei Rechtecke gleicher Höhe, deren Breiten sich zur ursprünglichen Breite addieren. Zwei beliebige Zerlegungen lassen sich zu einer gemeinsamen Verfeinerung vereinigen, sodass beide denselben Integralwert liefern.
- **Gebundene Variable:** Der Name der Integrationsvariable ist beliebig (ohne Variablenkollision): $\int_a^b T(x)\,\mathrm{d}x = \int_a^b T(t)\,\mathrm{d}t$.
- **Vorzeichen:** Flächen unterhalb der $x$-Achse zählen negativ; das Integral kann daher auch negativ sein.`,
        },
        {
          id: 'b10-1-5',
          type: 'example',
          number: '10.1.5',
          title: 'Integral derselben Treppenfunktion mit zwei Zerlegungen',
          scriptPage: '126',
          content: String.raw`Für $T : [0, 2] \to \mathbb{R}$ mit $T(x) = 5$ auf $[0, 1)$ und $T(x) = -3$ auf $[1, 2]$ liefert sowohl die grobe Zerlegung $(0, 1, 2)$ als auch die verfeinerte Zerlegung $(0, \frac{1}{2}, 1, 2)$:
$$\int_0^2 T(x)\,\mathrm{d}x = 5 \cdot (1 - 0) + (-3) \cdot (2 - 1) = 5 \cdot \tfrac{1}{2} + 5 \cdot \tfrac{1}{2} + (-3) \cdot 1 = 2.$$`,
        },
        {
          id: 'b10-1-6',
          type: 'definition',
          number: '10.1.6',
          title: 'Verfeinerung einer Zerlegung',
          scriptPage: '126',
          content: String.raw`Seien $Z = (x_0, \dots, x_m)$ und $Z' = (y_0, \dots, y_n)$ Zerlegungen von $[a, b]$. Die Zerlegung $Z'$ heißt **Verfeinerung** von $Z$, falls $\{x_0, \dots, x_m\} \subseteq \{y_0, \dots, y_n\}$ gilt.`,
        },
        {
          id: 'b10-1-7',
          type: 'theorem',
          number: '10.1.7',
          title: 'Eigenschaften des Integrals für Treppenfunktionen',
          scriptPage: '127',
          content: String.raw`Seien $T, S$ Treppenfunktionen auf $[a, b]$ und $c \in \mathbb{R}$. Dann sind auch $T + S$ und $cT$ Treppenfunktionen auf $[a, b]$, und es gelten:
- **Linearität:** $\int_a^b (T + S) = \int_a^b T + \int_a^b S$ und $\int_a^b (cT) = c \int_a^b T$.
- **Beschränktheit:** $\left|\int_a^b T\right| \le \left(\sup_{[a,b]} |T|\right) \cdot (b - a)$.
- **Monotonie:** Aus $T \le S$ folgt $\int_a^b T \le \int_a^b S$.`,
          proof: String.raw`Stelle $T$ und $S$ mit einer gemeinsamen Verfeinerung $(x_0, \dots, x_m)$ ihrer Zerlegungen dar, mit $T(x) = c_i$ und $S(x) = d_i$ auf $(x_{i-1}, x_i)$. Dann sind $(T+S)(x) = c_i + d_i$ und $(cT)(x) = c \cdot c_i$ dort ebenfalls konstant, also wieder Treppenfunktionen. Es folgt:
$$\int_a^b (T + S) = \sum_{i=1}^{m} (c_i + d_i)(x_i - x_{i-1}) = \sum_{i=1}^{m} c_i(x_i - x_{i-1}) + \sum_{i=1}^{m} d_i(x_i - x_{i-1}) = \int_a^b T + \int_a^b S,$$
und $\int_a^b (cT) = \sum_{i=1}^{m} c \cdot c_i (x_i - x_{i-1}) = c \int_a^b T$. Beschränktheit und Monotonie ergeben sich analog über die Dreiecksungleichung bzw. $c_i \le d_i$.`,
        },
      ],
    },
    {
      id: '10.2',
      chapterId: 10,
      title: 'Integral für Regelfunktionen',
      pageRange: '128–133',
      labId: 'integral-step',
      summary: String.raw`Erweiterung des Integrals durch gleichmäßige Approximation mit Treppenfunktionen, Abgrenzung zum Riemann-Integral, stückweise stetige Funktionen und Orientierung der Integrationsgrenzen.`,
      learningGoals: [
        'Regelfunktionen über gleichmäßige Konvergenz von Treppenfunktionen definieren.',
        'Zwischen orientiertem Flächeninhalt $\\int_a^b f$ und gewöhnlichem Flächeninhalt $\\int_a^b |f|$ unterscheiden.',
        'Die Regeln für vertauschte Grenzen und angrenzende Intervalle anwenden.',
      ],
      keyConcepts: [
        { id: 'c10-2-regelfkt', label: 'Regelfunktion (glm. Grenzwert von Treppenfunktionen)' },
        { id: 'c10-2-riemann', label: 'Zusammenhang zu Riemann-Summen' },
        { id: 'c10-2-orientiert', label: String.raw`Orientierter vs. gewöhnlicher Flächeninhalt $\int_a^b |f|$` },
        { id: 'c10-2-stueckweise', label: 'Stückweise stetige & elementare Funktionen' },
        { id: 'c10-2-grenzen', label: String.raw`Integrationsgrenzen ($a=b$, $a>b$, Intervalladditivität)` },
      ],
      estimatedMinutes: 40,
      blocks: [
        {
          id: 'b10-2-1',
          type: 'definition',
          number: '10.2.1',
          title: 'Regelfunktion',
          scriptPage: '128',
          content: String.raw`Eine Funktion $f : [a, b] \to \mathbb{R}$ heißt **Regelfunktion**, wenn es eine Folge $(T_n)$ von Treppenfunktionen gibt, so dass $(T_n)$ für $n \to \infty$ **gleichmäßig** gegen $f$ konvergiert.

Eine Funktion auf einem beliebigen Intervall $I$ heißt Regelfunktion auf $I$, wenn ihre Einschränkung auf jedes abgeschlossene Teilintervall $[a, b] \subseteq I$ mit $a < b$ eine Regelfunktion ist.`,
          tags: ['regelfunktion', 'gleichmäßige konvergenz'],
        },
        {
          id: 'b10-2-2',
          type: 'example',
          number: '10.2.2',
          title: String.raw`$f(x) = x$ auf $[0, 1]$ ist eine Regelfunktion`,
          scriptPage: '128',
          labId: 'integral-step',
          content: String.raw`Mit der Zerlegung $x_i = \frac{i}{n}$ ($i = 0, \dots, n$) definiere die Treppenfunktion $T_n(x) := \frac{i}{n}$ für $x \in [x_{i-1}, x_i)$ und $T_n(1) := 1$. Dann gilt $0 < T_n(x) - f(x) \le \frac{1}{n}$ auf jedem Teilintervall, also:
$$\sup_{x \in [0, 1]} |f(x) - T_n(x)| = \frac{1}{n} \xrightarrow{n \to \infty} 0.$$`,
        },
        {
          id: 'b10-2-3',
          type: 'theorem',
          number: '10.2.3',
          title: 'Wohldefiniertheit des Integrals für Regelfunktionen',
          scriptPage: '129',
          content: String.raw`Sei $f : [a, b] \to \mathbb{R}$ eine Regelfunktion und $(T_n)_{n \in \mathbb{N}}$ eine Folge von Treppenfunktionen, die gleichmäßig gegen $f$ konvergiert. Dann konvergiert auch die Zahlenfolge der Integrale
$$\left(\int_a^b T_n(x)\,\mathrm{d}x\right)_{n \in \mathbb{N}},$$
und ihr Grenzwert ist unabhängig von der Wahl der Folge $(T_n)$.`,
        },
        {
          id: 'b10-2-4',
          type: 'definition',
          number: '10.2.4',
          title: 'Integral für Regelfunktionen',
          scriptPage: '129',
          labId: 'integral-step',
          content: String.raw`Für eine Regelfunktion $f : [a, b] \to \mathbb{R}$ und eine beliebige Folge $(T_n)$ von Treppenfunktionen mit $T_n \xrightarrow{\mathrm{glm.}} f$ definieren wir das **Integral** als den Grenzwert:
$$\int_a^b f := \int_a^b f(x)\,\mathrm{d}x := \lim_{n \to \infty} \int_a^b T_n(x)\,\mathrm{d}x.$$`,
        },
        {
          id: 'b10-2-5',
          type: 'example',
          number: '10.2.5',
          title: String.raw`Berechnung von $\int_0^1 x\,\mathrm{d}x$ über Treppenfunktionen`,
          scriptPage: '129–130',
          content: String.raw`Mit den Treppenfunktionen $T_n$ aus Beispiel 10.2.2 und der Gaußschen Summenformel $\sum_{i=1}^n i = \frac{n(n+1)}{2}$ folgt:
$$\int_0^1 T_n(x)\,\mathrm{d}x = \sum_{i=1}^{n} \frac{i}{n} \cdot \frac{1}{n} = \frac{1}{n^2} \cdot \frac{n(n+1)}{2} = \frac{1}{2}\!\left(1 + \frac{1}{n}\right).$$
Im Grenzwert ergibt sich:
$$\int_0^1 x\,\mathrm{d}x = \lim_{n \to \infty} \int_0^1 T_n(x)\,\mathrm{d}x = \frac{1}{2}.$$`,
        },
        {
          id: 'b10-2-6',
          type: 'remark',
          number: '10.2.6',
          title: 'Riemann-Integral (Einordnung)',
          scriptPage: '130',
          content: String.raw`Zu einer Zerlegung $(x_0, \dots, x_m)$ von $[a, b]$ und Stützstellen $\xi_i \in [x_{i-1}, x_i]$ heißt $\sum_{i=1}^m f(\xi_i)\,\Delta x_i$ eine **Riemann-Summe**. Strebt die größte Teilintervallbreite gegen $0$ und liefern alle Zerlegungen und Stützstellen denselben Grenzwert, heißt dieser das **Riemann-Integral**.

Jede Regelfunktion ist Riemann-integrierbar (mit demselben Integralwert). Die Klasse der Riemann-integrierbaren Funktionen ist echt größer als die der Regelfunktionen; das Lebesgue-Integral verallgemeinert dies noch weiter.`,
        },
        {
          id: 'b10-2-7',
          type: 'remark',
          number: '10.2.7',
          title: 'Orientierter vs. gewöhnlicher Flächeninhalt',
          scriptPage: '130–131',
          content: String.raw`- $\int_a^b f(x)\,\mathrm{d}x$ ist der **orientierte Flächeninhalt** (Flächen unterhalb der $x$-Achse zählen negativ).
- Den **(gewöhnlichen) Flächeninhalt** zwischen Graph und $x$-Achse erhält man durch $\int_a^b |f(x)|\,\mathrm{d}x$.
- Mit $f$ ist auch $|f|$ eine Regelfunktion, da $||T_n(x)| - |f(x)|| \le |T_n(x) - f(x)|$ die gleichmäßige Konvergenz $|T_n| \to |f|$ liefert.`,
        },
        {
          id: 'b10-2-8',
          type: 'theorem',
          number: '10.2.8',
          title: 'Eigenschaften des Integrals für Regelfunktionen',
          scriptPage: '131',
          content: String.raw`Seien $f, g$ Regelfunktionen auf $[a, b]$ und $c \in \mathbb{R}$. Dann sind auch $f + g$ und $cf$ Regelfunktionen, und es gelten:
- **Linearität:** $\int_a^b (f + g) = \int_a^b f + \int_a^b g$ und $\int_a^b (cf) = c \int_a^b f$.
- **Beschränktheit:** $\left|\int_a^b f\right| \le \left(\sup_{[a,b]} |f|\right) \cdot (b - a)$.
- **Monotonie:** Aus $f \le g$ folgt $\int_a^b f \le \int_a^b g$.`,
          proof: String.raw`Exemplarisch für die Summenregel: Seien $T_n \xrightarrow{\mathrm{glm.}} f$ und $S_n \xrightarrow{\mathrm{glm.}} g$ Folgen von Treppenfunktionen. Dann gilt:
$$\sup_{[a,b]} |(f + g) - (T_n + S_n)| \le \sup_{[a,b]} |f - T_n| + \sup_{[a,b]} |g - S_n| \xrightarrow{n \to \infty} 0,$$
also $T_n + S_n \xrightarrow{\mathrm{glm.}} f + g$. Mit den Rechenregeln für Treppenfunktionen und Grenzwerte folgt:
$$\int_a^b (f + g) = \lim_{n\to\infty} \int_a^b (T_n + S_n) = \lim_{n\to\infty} \int_a^b T_n + \lim_{n\to\infty} \int_a^b S_n = \int_a^b f + \int_a^b g.$$`,
        },
        {
          id: 'b10-2-9',
          type: 'definition',
          number: '10.2.9',
          title: 'Stückweise stetige Funktion',
          scriptPage: '131–132',
          content: String.raw`Eine Funktion $f : [a, b] \to \mathbb{R}$ heißt **stückweise stetig**, falls es eine Zerlegung $(x_0, \dots, x_m)$ von $[a, b]$ gibt, so dass für alle $i = 1, \dots, m$:
- $f$ auf jedem offenen Intervall $(x_{i-1}, x_i)$ stetig ist und
- die einseitigen Grenzwerte $\lim_{x \to x_{i-1}+} f(x)$ und $\lim_{x \to x_i-} f(x)$ in $\mathbb{R}$ existieren.`,
        },
        {
          id: 'b10-2-10',
          type: 'theorem',
          number: '10.2.10',
          title: 'Stückweise stetige Funktionen sind Regelfunktionen',
          scriptPage: '132',
          content: String.raw`Jede stückweise stetige Funktion auf $[a, b]$ ist eine Regelfunktion. Insbesondere sind alle **stetigen** und damit alle **elementaren Funktionen** auf jedem abgeschlossenen Teilintervall ihres Definitionsbereichs integrierbar (vgl. Bemerkung 10.2.11, z. B. Bsp. 10.2.12: $f(x) = \frac{(x^2-3x+1)e^{-x^2}}{1+\cos^2 x}$).`,
        },
        {
          id: 'b10-2-13',
          type: 'definition',
          number: '10.2.13',
          title: 'Konvention für Integrationsgrenzen',
          scriptPage: '132',
          content: String.raw`Sei $f : I \to \mathbb{R}$ eine Regelfunktion und $a, b \in I$:
- Für $a = b$ setzt man $\int_a^b f := 0$.
- Für $a > b$ setzt man $\int_a^b f := -\int_b^a f$.`,
        },
        {
          id: 'b10-2-14',
          type: 'theorem',
          number: '10.2.14',
          title: 'Integration über angrenzende Intervalle',
          scriptPage: '133',
          content: String.raw`Ist $f$ eine Regelfunktion auf einem Intervall $I \subset \mathbb{R}$ und sind $a, b, c \in I$, dann gilt:
$$\int_a^b f + \int_b^c f = \int_a^c f.$$
Außerdem ändert das Abändern von $f$ an **endlich vielen Stellen** den Integralwert nicht.`,
        },
        {
          id: 'b10-2-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Fläche vs. Integral',
          scriptPage: '130–131',
          content: String.raw`Ist nach dem **Flächeninhalt** gefragt (z. B. für $f(x) = \sin x$ auf $[0, 2\pi]$), darf man **nicht** einfach $\int_0^{2\pi} \sin x\,\mathrm{d}x = 0$ berechnen! Man muss an den Nullstellen aufteilen und Beträge nehmen:
$$\int_0^{2\pi} |\sin x|\,\mathrm{d}x = \left|\int_0^\pi \sin x\,\mathrm{d}x\right| + \left|\int_\pi^{2\pi} \sin x\,\mathrm{d}x\right| = 2 + 2 = 4.$$`,
          tags: ['klausurfalle', 'flächeninhalt'],
        },
      ],
    },
    {
      id: '10.3',
      chapterId: 10,
      title: 'Hauptsatz der Analysis',
      pageRange: '133–137',
      labId: 'integral-step',
      summary: String.raw`Stammfunktionen und der Hauptsatz der Differential- und Integralrechnung (beide Teile inkl. Beweis) als Brücke zwischen Integrieren und Differenzieren.`,
      learningGoals: [
        'Stammfunktionen erkennen und ihre Eindeutigkeit bis auf additive Konstanten begründen.',
        'Beide Teile des Hauptsatzes der Analysis präzise formulieren und die Beweisidee erklären.',
        'Bestimmte Integrale über Stammfunktionen effizient auswerten.',
      ],
      keyConcepts: [
        { id: 'c10-3-stammfkt', label: String.raw`Stammfunktion $F' = f$ & Eindeutigkeit ($+C$)` },
        { id: 'c10-3-tabelle', label: String.raw`Grundstammfunktionen ($x^\alpha$, $1/x$, $e^x$, $\sin$, $\cos$, $\log$)` },
        { id: 'c10-3-hdi1', label: String.raw`Hauptsatz Teil 1: Ableitung der Flächenfunktion` },
        { id: 'c10-3-hdi2', label: String.raw`Hauptsatz Teil 2: $\int_a^b f = F(b) - F(a)$` },
      ],
      estimatedMinutes: 35,
      blocks: [
        {
          id: 'b10-3-1',
          type: 'definition',
          number: '10.3.1',
          title: 'Stammfunktion',
          scriptPage: '133',
          content: String.raw`Sei $I \subset \mathbb{R}$ ein Intervall. Eine Funktion $F : I \to \mathbb{R}$ heißt **Stammfunktion** von $f : I \to \mathbb{R}$, falls:
- $F$ auf $I$ differenzierbar ist und
- $F'(x) = f(x)$ für alle $x \in I$.`,
        },
        {
          id: 'b10-3-2',
          type: 'theorem',
          number: '10.3.2',
          title: 'Eindeutigkeit von Stammfunktionen',
          scriptPage: '134',
          content: String.raw`Sei $F$ eine Stammfunktion von $f : I \to \mathbb{R}$. Dann gilt:
- Für jedes $C \in \mathbb{R}$ ist auch $F + C$ eine Stammfunktion von $f$.
- Ist auch $G$ eine Stammfunktion von $f$, so existiert ein $C \in \mathbb{R}$ mit $G = F + C$.`,
          proof: String.raw`Es gilt $(G - F)' = G' - F' = f - f = 0$ auf dem Intervall $I$. Nach dem Monotoniekriterium (Satz 8.2.3) ist $G - F$ somit konstant, also $G = F + C$ für ein $C \in \mathbb{R}$.`,
        },
        {
          id: 'b10-3-3',
          type: 'example',
          number: '10.3.3',
          title: 'Wichtige Grundstammfunktionen',
          scriptPage: '134',
          content: String.raw`| $f(x)$ | Stammfunktion $F(x)$ | Gültigkeitsbereich |
|---|---|---|
| $x^\alpha$ | $\frac{1}{\alpha + 1} x^{\alpha + 1}$ | $\alpha \neq -1$, $x > 0$ |
| $\frac{1}{x}$ | $\log\|x\|$ | $x \neq 0$ (je Intervall) |
| $e^x$ | $e^x$ | $\mathbb{R}$ |
| $\sin x$ | $-\cos x$ | $\mathbb{R}$ |
| $\cos x$ | $\sin x$ | $\mathbb{R}$ |
| $\log x$ | $x \log x - x$ | $x > 0$ |`,
          tags: ['stammfunktion', 'tabelle'],
        },
        {
          id: 'b10-3-4',
          type: 'theorem',
          number: '10.3.4',
          title: 'Hauptsatz der Analysis',
          scriptPage: '134–136',
          labId: 'integral-step',
          content: String.raw`Sei $f : I \to \mathbb{R}$ eine Regelfunktion, und seien $a, b \in I$.

1. Sei $F : I \to \mathbb{R}$ die **Flächenfunktion** von $f$, definiert durch
$$F(x) := \int_a^x f(t)\,\mathrm{d}t.$$
Ist $f$ stetig, so ist $F$ eine Stammfunktion von $f$. Genauer: Ist $f$ stetig in $x_0 \in I$, so ist $F$ differenzierbar in $x_0$ und $F'(x_0) = f(x_0)$.

2. Sei $F$ eine beliebige Stammfunktion von $f$. Dann gilt:
$$\int_a^b f(x)\,\mathrm{d}x = F(b) - F(a) =: F(x)\big|_a^b =: [F(x)]_a^b.$$`,
          proof: String.raw`**Teil 1:** Sei $x_0$ Stetigkeitsstelle von $f$. Für $h \neq 0$ mit $x_0 + h \in I$ gilt
$$\frac{F(x_0 + h) - F(x_0)}{h} = \frac{1}{h} \int_{x_0}^{x_0 + h} f(t)\,\mathrm{d}t = \frac{1}{|h|} \int_{u_h}^{v_h} f(t)\,\mathrm{d}t$$
auf $J_h := [u_h, v_h]$ (mit Endpunkten $x_0, x_0+h$). Durch Monotonie des Integrals folgt
$$\inf_{J_h} f \le \frac{F(x_0 + h) - F(x_0)}{h} \le \sup_{J_h} f.$$
Wegen der Stetigkeit von $f$ in $x_0$ streben $\inf_{J_h} f$ und $\sup_{J_h} f$ für $h \to 0$ beide gegen $f(x_0)$. Der Einschnürungssatz liefert $F'(x_0) = f(x_0)$.

**Teil 2:** Ist $G$ eine Stammfunktion der Regelfunktion $f$, lässt sich zunächst zeigen, dass $f$ stetig sein muss (über Mittelwertsatz auf $G$ und gleichmäßige Approximation von $f$ durch Treppenfunktionen). Nach Teil 1 ist $F(x) := \int_a^x f(t)\,\mathrm{d}t$ eine Stammfunktion von $f$. Nach Satz 10.3.2 gilt $F(x) = G(x) + C$. Mit $F(a) = 0$ folgt:
$$\int_a^b f(t)\,\mathrm{d}t = F(b) - F(a) = (G(b) + C) - (G(a) + C) = G(b) - G(a).$$`,
          tags: ['hauptsatz', 'hdi', 'beweis'],
        },
        {
          id: 'b10-3-5',
          type: 'example',
          number: '10.3.5 & 10.3.6',
          title: 'Integrale berechnen mit dem Hauptsatz',
          scriptPage: '136–137',
          content: String.raw`- **Beispiel 10.3.5:** Mit $F(x) = \frac{1}{2}x^2$ gilt:
$$\int_0^1 x\,\mathrm{d}x = \left[\frac{1}{2}x^2\right]_0^1 = \frac{1}{2} - 0 = \frac{1}{2}.$$
- **Beispiel 10.3.6:** Mit $F(x) = \frac{2}{3}x^3 - 2x^2 + x$ gilt:
$$\int_1^5 (2x^2 - 4x + 1)\,\mathrm{d}x = \left[\frac{2}{3}x^3 - 2x^2 + x\right]_1^5 = \left(\frac{250}{3} - 50 + 5\right) - \left(\frac{2}{3} - 2 + 1\right) = \frac{116}{3}.$$`,
        },
        {
          id: 'b10-3-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Stammfunktion von $1/x$ & Polstellen',
          scriptPage: '134',
          content: String.raw`- Die Stammfunktion von $\frac{1}{x}$ lautet $\log|x|$ (mit Betragsstrichen!) und gilt nur jeweils auf $(0, \infty)$ oder $(-\infty, 0)$.
- Ein Integral wie $\int_{-1}^{1} \frac{1}{x}\,\mathrm{d}x$ darf **nicht** mit dem Hauptsatz als $\log|1| - \log|-1| = 0$ ausgewertet werden, weil $\frac{1}{x}$ bei $x = 0$ eine Polstelle hat (keine Regelfunktion auf $[-1, 1]$!).`,
          tags: ['klausurfalle', 'hauptsatz'],
        },
      ],
    },
  ],
};
