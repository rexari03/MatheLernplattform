import type { Chapter } from '../../types/curriculum';

export const ch09: Chapter = {
  id: 9,
  title: 'Differentialrechnung III',
  subtitle: String.raw`Regel von L'Hospital, Newton-Verfahren, Taylorpolynome und Taylorreihen`,
  pageRange: '111–122',
  guidingIdeas: [
    String.raw`Ableitungen helfen bei Grenzwerten von Quotienten: Mit der Regel von L'Hospital lässt sich der Grenzwert eines unbestimmten Ausdrucks wie $\frac{0}{0}$ oder $\frac{\infty}{\infty}$ unter geeigneten Voraussetzungen über den Quotienten der Ableitungen bestimmen.`,
    String.raw`Tangenten liefern Näherungen für Nullstellen: Das Newton-Verfahren verwendet als nächsten Näherungswert die Stelle, an der die Tangente die $x$-Achse schneidet.`,
    String.raw`Höhere Ableitungen liefern Polynomnäherungen einer Funktion: Taylorpolynome stimmen am Entwicklungspunkt im Funktionswert und in den betrachteten Ableitungen mit der Funktion überein.`,
  ],
  sections: [
    {
      id: '9.1',
      chapterId: 9,
      title: String.raw`Regel von L'Hospital`,
      pageRange: '111–112',
      summary: String.raw`Berechnung unbestimmter Ausdrücke der Form $\frac{0}{0}$ und $\frac{\infty}{\infty}$ mithilfe von Ableitungen sowie gezielte Umformung von $0 \cdot \infty$, $\infty - \infty$, $0^0$, $\infty^0$ und $1^\infty$.`,
      learningGoals: [
        String.raw`Die Voraussetzungen der Regel von L'Hospital sicher überprüfen.`,
        String.raw`Unbestimmte Ausdrücke $\frac{0}{0}$ und $\frac{\infty}{\infty}$ (auch mehrfach) korrekt auswerten.`,
        String.raw`Andere unbestimmte Formen ($0\cdot\infty$, $\infty-\infty$, $0^0$, $\infty^0$, $1^\infty$) auf L'Hospital zurückführen.`,
      ],
      keyConcepts: [
        { id: 'c9-1-lhospital', label: String.raw`Satz von L'Hospital ($\frac{0}{0}$, $\frac{\infty}{\infty}$)` },
        { id: 'c9-1-voraussetzungen', label: String.raw`Voraussetzungen: $g'(x) \neq 0$ & Existenz von $\lim f'/g'$` },
        { id: 'c9-1-umformungen', label: String.raw`Umformung von $0\cdot\infty$ und $\infty-\infty$` },
        { id: 'c9-1-potenzen', label: String.raw`Exponentialtrick für $0^0$, $\infty^0$, $1^\infty$` },
      ],
      estimatedMinutes: 30,
      blocks: [
        {
          id: 'b9-1-1',
          type: 'theorem',
          number: '9.1.1',
          title: String.raw`Regel von L'Hospital`,
          scriptPage: '111–112',
          content: String.raw`Seien $a, b \in \overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, \infty\}$, $a < b$ und $f, g : (a, b) \to \mathbb{R}$ differenzierbare Funktionen mit $g'(x) \neq 0$ für alle $x \in (a, b)$.

Es gelte eine der beiden Bedingungen:
- $\lim_{x \to a} f(x) = 0$ und $\lim_{x \to a} g(x) = 0$ (symbolisch „$\frac{0}{0}$“),
- $\lim_{x \to a} f(x) = \pm\infty$ und $\lim_{x \to a} g(x) = \pm\infty$ (symbolisch „$\frac{\infty}{\infty}$“).

Existiert außerdem der Grenzwert von $f'/g'$ für $x \to a$ in $\overline{\mathbb{R}}$, so existiert auch der Grenzwert von $f/g$ und es gilt:
$$\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}.$$
Die analoge Aussage gilt für $x \to b$.`,
          proof: String.raw`Die Regel von L'Hospital kann mit einer Verallgemeinerung des Mittelwertsatzes (Cauchy-Mittelwertsatz) bewiesen werden. Im Skript wird der Beweis aus Zeitgründen übersprungen.`,
          tags: ['lhospital', 'grenzwert', 'unbestimmter ausdruck'],
        },
        {
          id: 'b9-1-2',
          type: 'example',
          number: '9.1.2',
          title: String.raw`Anwendung bei $\frac{\infty}{\infty}$`,
          scriptPage: '112',
          content: String.raw`Mit der Regel von L'Hospital („$\frac{\infty}{\infty}$“) berechnen wir (beachte: $\log$ bezeichnet den natürlichen Logarithmus $\ln$):
$$\lim_{x \to \infty} \frac{\log x}{2\sqrt{x}} = \lim_{x \to \infty} \frac{1/x}{1/\sqrt{x}} = \lim_{x \to \infty} \frac{\sqrt{x}}{x} = \lim_{x \to \infty} \frac{1}{\sqrt{x}} = 0.$$`,
        },
        {
          id: 'b9-1-3',
          type: 'example',
          number: '9.1.3',
          title: String.raw`Zweimalige Anwendung bei $\frac{0}{0}$`,
          scriptPage: '112',
          content: String.raw`Zweimalige Anwendung der Regel von L'Hospital (jeweils vom Typ „$\frac{0}{0}$“):
$$\lim_{x \to 0} \frac{e^x - x - 1}{x^2} = \lim_{x \to 0} \frac{e^x - 1}{2x} = \lim_{x \to 0} \frac{e^x}{2} = \frac{1}{2}.$$`,
        },
        {
          id: 'b9-1-4',
          type: 'remark',
          title: String.raw`Umformungen für weitere unbestimmte Ausdrücke`,
          scriptPage: '112',
          content: String.raw`Andere unbestimmte Ausdrücke als $\frac{0}{0}$ und $\frac{\infty}{\infty}$ müssen vor der Anwendung der Regel von L'Hospital geeignet umgeformt werden:

- **Fall $0 \cdot \infty$:**
$$f(x) \cdot g(x) = \frac{f(x)}{\frac{1}{g(x)}}.$$
- **Fall $\infty - \infty$:**
$$f(x) - g(x) = \frac{\frac{1}{g(x)} - \frac{1}{f(x)}}{\frac{1}{f(x) \cdot g(x)}}.$$
- **Fälle $0^0$, $\infty^0$ und $1^\infty$:**
$$f(x)^{g(x)} = e^{g(x) \cdot \log f(x)} \quad \text{für } f(x) > 0.$$`,
          tags: ['umformung', 'unbestimmte ausdrücke'],
        },
        {
          id: 'b9-1-5',
          type: 'example',
          number: '9.1.4',
          title: String.raw`Zurückführen von $0 \cdot \infty$ auf $\frac{\infty}{\infty}$`,
          scriptPage: '112',
          content: String.raw`Für $x \to 0+$ entsteht der Ausdruck $0 \cdot (-\infty)$. Umformen liefert Typ „$\frac{\infty}{\infty}$“:
$$\lim_{x \to 0+} (x \cdot \log(x)) = \lim_{x \to 0+} \frac{\log(x)}{\frac{1}{x}} = \lim_{x \to 0+} \frac{\frac{1}{x}}{-\frac{1}{x^2}} = \lim_{x \to 0+} (-x) = 0.$$`,
        },
        {
          id: 'b9-1-6',
          type: 'example',
          number: '9.1.5',
          title: String.raw`Zurückführen von $0^0$ mit der Stetigkeit von $\exp$`,
          scriptPage: '112',
          content: String.raw`Mit dem vorherigen Beispiel und der Stetigkeit von $\exp$ folgt:
$$\lim_{x \to 0+} x^x = \lim_{x \to 0+} \exp(x \log(x)) = \exp\!\left(\lim_{x \to 0+} x \log(x)\right) = \exp(0) = 1.$$`,
        },
        {
          id: 'b9-1-pitfall',
          type: 'pitfall',
          title: String.raw`Klausurfalle: Voraussetzungen & Ableitungsregel`,
          scriptPage: '111–112',
          content: String.raw`1. **Typ prüfen:** L'Hospital darf **nicht** angewendet werden, wenn kein unbestimmter Ausdruck $\frac{0}{0}$ oder $\frac{\infty}{\infty}$ vorliegt! (Beispiel: $\lim_{x\to 0} \frac{x+1}{x+2} = \frac{1}{2}$, aber $\frac{1}{1} = 1$ wäre falsch.)
2. **Keine Quotientenregel:** Es wird **Zähler und Nenner getrennt** abgeleitet ($\frac{f'}{g'}$), nicht $\left(\frac{f}{g}\right)'$!
3. **Existenz von $\lim \frac{f'}{g'}$:** Existiert $\lim \frac{f'}{g'}$ nicht (z. B. durch Oszillation), darf daraus **nicht** geschlossen werden, dass $\lim \frac{f}{g}$ nicht existiert.`,
          tags: ['klausurfalle', 'lhospital'],
        },
      ],
    },
    {
      id: '9.2',
      chapterId: 9,
      title: 'Newton-Verfahren',
      pageRange: '113–114',
      labId: 'newton-taylor',
      summary: String.raw`Iteratives Näherungsverfahren zur Lösung von $f(x) = 0$ durch wiederholte Linearisierung mit der Tangente; das Heron-Verfahren ergibt sich als Spezialfall.`,
      learningGoals: [
        String.raw`Die Iterationsformel des Newton-Verfahrens geometrisch aus der Tangentengleichung herleiten.`,
        String.raw`Einzelne Iterationsschritte von Hand für konkrete Gleichungen durchführen.`,
        String.raw`Das Heron-Verfahren als Spezialfall des Newton-Verfahrens erkennen und Grenzen der Konvergenz benennen.`,
      ],
      keyConcepts: [
        { id: 'c9-2-formel', label: String.raw`Iterationsformel $x_{n+1} = x_n - f(x_n)/f'(x_n)$` },
        { id: 'c9-2-tangente', label: String.raw`Geometrische Idee: Nullstelle der Tangente` },
        { id: 'c9-2-konvergenz', label: String.raw`Hinreichende Konvergenzbedingung (konvex, $f' > 0$)` },
        { id: 'c9-2-heron', label: String.raw`Heron-Verfahren als Spezialfall ($f(x)=x^2-a$)` },
      ],
      estimatedMinutes: 25,
      blocks: [
        {
          id: 'b9-2-1',
          type: 'definition',
          number: '9.2.1',
          title: 'Newton-Verfahren',
          scriptPage: '113–114',
          labId: 'newton-taylor',
          content: String.raw`Sei $f$ eine differenzierbare reelle Funktion. Das **Newton-Verfahren** zur Berechnung einer Nullstelle von $f$ beginnt mit einem Startwert $x_0$ im Definitionsbereich von $f$. Der nächste Wert ist die Nullstelle der Tangente $T(x) = f(x_n) + f'(x_n)(x - x_n)$:
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
Dieser Schritt ist definiert, wenn $x_n$ im Definitionsbereich liegt und $f'(x_n) \neq 0$ gilt.`,
          tags: ['newton', 'nullstelle', 'iteration'],
        },
        {
          id: 'b9-2-2',
          type: 'remark',
          number: '9.2.2',
          title: 'Konvergenz und Bezug zum Heron-Verfahren',
          scriptPage: '114',
          content: String.raw`- Die durch das Newton-Verfahren festgelegte Folge $(x_n)$ muss im Allgemeinen **nicht** konvergieren.
- **Hinreichendes Kriterium:** Die Funktion $f : [a, b] \to \mathbb{R}$ habe eine Nullstelle $r \in [a, b]$, sei differenzierbar und konvex. Die Ableitung $f'$ sei stetig, und es gelte $f'(x) > 0$ für alle $x \in [a, b]$. Wählt man als Startwert $x_0 = b$, so ist $(x_n)$ eine monoton fallende Folge mit Grenzwert $r$.
- **Heron-Verfahren als Spezialfall:** Für $a > 0$ liefert $f(x) = x^2 - a$ auf $(0, \infty)$ die Iteration
$$x_{n+1} = x_n - \frac{x_n^2 - a}{2x_n} = \frac{1}{2}\!\left(x_n + \frac{a}{x_n}\right).$$
Für $a \neq 1$ liegt $\sqrt{a}$ in $[\min\{1, a\}, \max\{1, a\}]$, wo $f$ konvex und $f'(x) = 2x$ stetig und positiv ist. Mit $x_0 = \max\{1, a\}$ konvergiert die Folge gegen $\sqrt{a}$.`,
        },
        {
          id: 'b9-2-3',
          type: 'example',
          number: '9.2.3',
          title: String.raw`Approximation der Lösung von $\cos x = x$`,
          scriptPage: '114',
          labId: 'newton-taylor',
          content: String.raw`Definiere $f(x) = \cos x - x$. Mit graphischem Startwert $x_0 = 1$ und $f'(x) = -\sin x - 1$ lautet die Iteration:
$$x_{n+1} = x_n + \frac{\cos x_n - x_n}{\sin x_n + 1}.$$
Schrittweise Näherungen:
- $x_1 \approx 0{,}75036387$,
- $x_2 \approx 0{,}73911289$,
- $x_3 \approx 0{,}73908513$.

Bereits $x_3$ hat sechs korrekte Dezimalstellen.`,
        },
        {
          id: 'b9-2-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Vorzeichenfehler & waagerechte Tangente',
          scriptPage: '113–114',
          content: String.raw`- Achte auf das **Minuszeichen**: $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$ (nicht $+$ und nicht Zähler/Nenner vertauscht!).
- Bei $f'(x_n) = 0$ ist die Tangente waagerecht und schneidet die $x$-Achse nicht (Division durch 0 — Verfahren bricht ab).
- Bei Fixpunktgleichungen wie $\cos x = x$ muss zuerst auf $f(x) = 0$ umgestellt werden ($f(x) = \cos x - x$).`,
          tags: ['klausurfalle', 'newton'],
        },
      ],
    },
    {
      id: '9.3',
      chapterId: 9,
      title: 'Approximation mit Taylorpolynomen',
      pageRange: '115–119',
      labId: 'newton-taylor',
      summary: String.raw`Charakterisierung der Differenzierbarkeit als lineare Approximierbarkeit, Verallgemeinerung auf das $n$-te Taylorpolynom und Fehlerabschätzung mit dem Restglied von Lagrange.`,
      learningGoals: [
        String.raw`Die Äquivalenz von Differenzierbarkeit und linearer Approximierbarkeit erklären und beweisen.`,
        String.raw`Das $n$-te Taylorpolynom $T_n(x)$ einer Funktion um einen Entwicklungspunkt $x_0$ berechnen.`,
        String.raw`Den Approximationsfehler mithilfe des Lagrange-Restglieds $R_n(x)$ auf einem Intervall abschätzen.`,
      ],
      keyConcepts: [
        { id: 'c9-3-linapprox', label: String.raw`Lineare Approximierbarkeit ($\lim R(x)/(x-x_0) = 0$)` },
        { id: 'c9-3-taylorpoly', label: String.raw`$n$-tes Taylorpolynom $T_{f,x_0,n}(x)$` },
        { id: 'c9-3-lagrange', label: String.raw`Restglied von Lagrange $R_n(x)$` },
        { id: 'c9-3-qualitativ', label: String.raw`Qualitative Taylorformel` },
      ],
      estimatedMinutes: 40,
      blocks: [
        {
          id: 'b9-3-1',
          type: 'definition',
          number: '9.3.1',
          title: 'Lineare Approximierbarkeit',
          scriptPage: '115',
          content: String.raw`Eine Funktion $f : I \to \mathbb{R}$ (auf einem Intervall $I$ positiver Länge) heißt bei $x_0 \in I$ **linear approximierbar**, wenn es eine affine Funktion (die *lineare Näherung*)
$$T(x) = f(x_0) + a(x - x_0) \quad (\text{mit } a \in \mathbb{R})$$
durch den Punkt $(x_0, f(x_0))$ gibt, so dass der Fehler $R(x) := f(x) - T(x)$ schneller als linear (oder *von höherer als erster Ordnung*) gegen Null strebt, d. h.:
$$\lim_{x \to x_0} \frac{R(x)}{x - x_0} = 0.$$`,
          tags: ['linearisierung', 'approximation'],
        },
        {
          id: 'b9-3-2',
          type: 'theorem',
          number: '9.3.2',
          title: 'Differenzierbarkeit ist lineare Approximierbarkeit',
          scriptPage: '115–116',
          content: String.raw`Sei $f : I \to \mathbb{R}$ eine Funktion und $x_0 \in I$. Dann gilt:
$$f \text{ ist in } x_0 \text{ differenzierbar} \iff f \text{ ist bei } x_0 \text{ linear approximierbar.}$$
In diesem Fall ist die lineare Näherung $T$ eindeutig bestimmt durch
$$T(x) = f(x_0) + f'(x_0)(x - x_0),$$
d. h. $T$ ist die Tangente an $f$ durch $(x_0, f(x_0))$.`,
          proof: String.raw`**„$\implies$“:** Sei $f$ in $x_0$ differenzierbar. Für $T(x) := f(x_0) + f'(x_0)(x - x_0)$ gilt:
$$\lim_{x \to x_0} \frac{f(x) - T(x)}{x - x_0} = \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0} - f'(x_0) = f'(x_0) - f'(x_0) = 0.$$

**„$\Longleftarrow$“:** Sei $f$ bei $x_0$ linear approximierbar mit $T(x) = f(x_0) + a(x - x_0)$ und $R(x) = f(x) - T(x)$ mit $\lim_{x \to x_0} \frac{R(x)}{x - x_0} = 0$. Für $x \in I \setminus \{x_0\}$ gilt:
$$\frac{f(x) - f(x_0)}{x - x_0} = \frac{f(x_0) + a(x - x_0) + R(x) - f(x_0)}{x - x_0} = a + \frac{R(x)}{x - x_0} \xrightarrow{x \to x_0} a.$$
Damit ist $f$ in $x_0$ differenzierbar und $f'(x_0) = a$. Dies legt $T$ eindeutig fest.`,
          tags: ['hauptsatz', 'differenzierbarkeit', 'linearisierung'],
        },
        {
          id: 'b9-3-3',
          type: 'example',
          number: '9.3.3',
          title: String.raw`Lineare Näherung von $\sqrt{1{,}1}$`,
          scriptPage: '116',
          content: String.raw`Für $f(x) := \sqrt{x}$ bei $x_0 = 1$ gilt $f(1) = 1$ und $f'(1) = \frac{1}{2\sqrt{1}} = \frac{1}{2}$. Die Tangente ergibt:
$$T(1{,}1) = f(1) + f'(1)(1{,}1 - 1) = 1 + \frac{1}{2} \cdot 0{,}1 = 1{,}05.$$
Exakter Vergleichswert: $\sqrt{1{,}1} \approx 1{,}0488088\ldots$`,
        },
        {
          id: 'b9-3-4',
          type: 'definition',
          number: '9.3.4',
          title: String.raw`$n$-tes Taylorpolynom und Restglied`,
          scriptPage: '117',
          labId: 'newton-taylor',
          content: String.raw`Sei $n \in \mathbb{N}_0$, $f : I \to \mathbb{R}$ eine $n$-mal differenzierbare Funktion und $x_0 \in I$. Dann heißt
$$\begin{aligned}
T_n(x) := T_{f, x_0, n}(x) &:= \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!} (x - x_0)^k \\
&= f(x_0) + f'(x_0)(x - x_0) + \frac{f''(x_0)}{2}(x - x_0)^2 + \cdots + \frac{f^{(n)}(x_0)}{n!}(x - x_0)^n
\end{aligned}$$
das **$n$-te Taylorpolynom** von $f$ bei $x_0$. Die Differenz (der Fehler)
$$R_n(x) := R_{f, x_0, n}(x) := f(x) - T_{f, x_0, n}(x)$$
heißt das **$n$-te Restglied** der Taylorapproximation von $f$ um $x_0$.`,
          tags: ['taylorpolynom', 'restglied'],
        },
        {
          id: 'b9-3-5',
          type: 'theorem',
          number: '9.3.5',
          title: 'Satz von Taylor (Restglied von Lagrange)',
          scriptPage: '117',
          content: String.raw`Sei $f : I \to \mathbb{R}$ eine $(n+1)$-mal differenzierbare Funktion ($n \in \mathbb{N}_0$) und $x_0 \in I$. Seien $T_n$ das $n$-te Taylorpolynom und $R_n$ das $n$-te Restglied von $f$ bei $x_0$, also $f(x) = T_n(x) + R_n(x)$.

Dann gibt es zu jedem $x \in I$ mit $x \neq x_0$ eine reelle Zahl $c$ zwischen $x$ und $x_0$ mit
$$R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!} (x - x_0)^{n+1}$$
(*Restglieddarstellung von Lagrange*). Für $x = x_0$ ist $R_n(x_0) = 0$.`,
          tags: ['taylor', 'lagrange-restglied', 'fehlerabschätzung'],
        },
        {
          id: 'b9-3-6',
          type: 'corollary',
          number: '9.3.6',
          title: 'Qualitative Taylorformel',
          scriptPage: '117',
          content: String.raw`Sei $f : I \to \mathbb{R}$ eine $(n+1)$-mal differenzierbare Funktion ($n \in \mathbb{N}_0$) und $x_0 \in I$. Für das $n$-te Restglied $R_n$ um $x_0$ gilt:
$$\lim_{x \to x_0} \frac{R_n(x)}{(x - x_0)^n} = 0,$$
d. h. $R_n$ strebt von höherer als $n$-ter Ordnung gegen Null.`,
        },
        {
          id: 'b9-3-7',
          type: 'example',
          number: '9.3.7',
          title: String.raw`Quadratisches Taylorpolynom von $\sqrt{x}$ bei $x_0 = 1$`,
          scriptPage: '118',
          labId: 'newton-taylor',
          content: String.raw`Für $f(x) = \sqrt{x} = x^{1/2}$ gilt $f'(x) = \frac{1}{2}x^{-1/2}$ und $f''(x) = -\frac{1}{4}x^{-3/2}$.
Auswerten bei $x_0 = 1$: $f(1) = 1$, $f'(1) = \frac{1}{2}$, $f''(1) = -\frac{1}{4}$.
Die Schmiegeparabel lautet:
$$T_2(x) = 1 + \frac{1}{2}(x - 1) - \frac{1}{8}(x - 1)^2.$$
Damit erhält man $T_2(1{,}1) = 1 + 0{,}05 - 0{,}00125 = 1{,}04875$ (deutlich besser als $T_1(1{,}1) = 1{,}05$).`,
        },
        {
          id: 'b9-3-8',
          type: 'example',
          number: '9.3.8',
          title: String.raw`Fünftes Taylorpolynom von $\sin(x)$ und Fehlerabschätzung`,
          scriptPage: '119',
          labId: 'newton-taylor',
          content: String.raw`Für $f(x) = \sin(x)$ bei $x_0 = 0$:
$$f(0)=0,\; f'(0)=1,\; f''(0)=0,\; f'''(0)=-1,\; f^{(4)}(0)=0,\; f^{(5)}(0)=1.$$
Also:
$$T_5(x) = x - \frac{1}{6}x^3 + \frac{1}{120}x^5.$$
**Fehlerabschätzung für $-0{,}1 \le x \le 0{,}1$:** Nach dem Satz von Taylor gibt es für $x \neq 0$ ein $c$ zwischen $x$ und $0$ mit $R_5(x) = \frac{f^{(6)}(c)}{6!} x^6 = \frac{-\sin(c)}{6!} x^6$. Mit $|\sin(c)| \le 1$ folgt:
$$|R_5(x)| \le \frac{0{,}1^6}{6!} < 1{,}4 \cdot 10^{-9}.$$
(Wegen $R_5(0) = 0$ gilt dies auch für $x = 0$; mit $|\sin(c)| \le |c| \le 0{,}1$ erhält man eine noch schärfere Schranke.)`,
        },
        {
          id: 'b9-3-pitfall',
          type: 'pitfall',
          title: String.raw`Klausurfalle: Fakultät & Auswertungsstelle im Restglied`,
          scriptPage: '117–119',
          content: String.raw`- Vergiss im Koeffizienten $\frac{f^{(k)}(x_0)}{k!}$ nicht das $k!$ (besonders für $k=2$: $\frac{1}{2}$, $k=3$: $\frac{1}{6}$).
- Im **Lagrange-Restglied** $R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$ wird die $(n+1)$-te Ableitung an einer **unbekannten Zwischenstelle $c$** zwischen $x$ und $x_0$ ausgewertet — **nicht** an $x_0$! Für eine Abschätzung muss $|f^{(n+1)}(c)|$ über das gesamte Intervall nach oben abgeschätzt werden.`,
          tags: ['klausurfalle', 'restglied', 'taylor'],
        },
      ],
    },
    {
      id: '9.4',
      chapterId: 9,
      title: 'Taylorreihen',
      pageRange: '119–122',
      summary: String.raw`Übergang von endlichen Taylorpolynomen zur unendlichen Taylorreihe, Identität von Potenzreihen und ihren Taylorreihen sowie Konvergenz über das Restglied (Beispiel $\log(1+x)$).`,
      learningGoals: [
        String.raw`Die Taylorreihe einer unendlich oft differenzierbaren Funktion um $x_0$ definieren und bilden.`,
        String.raw`Begründen, warum jede Potenzreihe mit $R > 0$ ihre eigene Taylorreihe ist.`,
        String.raw`Zwischen formaler Bildung der Taylorreihe und tatsächlicher Konvergenz gegen $f(x)$ unterscheiden.`,
      ],
      keyConcepts: [
        { id: 'c9-4-reihe', label: 'Taylorreihe als Potenzreihe' },
        { id: 'c9-4-eindeutigkeit', label: 'Potenzreihen sind ihre eigenen Taylorreihen (Satz 9.4.3)' },
        { id: 'c9-4-restglied-konv', label: String.raw`Konvergenzkriterium $\lim_{n\to\infty} R_n(x) = 0$` },
        { id: 'c9-4-log', label: String.raw`Taylorreihe von $\log(1+x)$ auf $(-1, 1]$` },
      ],
      estimatedMinutes: 30,
      blocks: [
        {
          id: 'b9-4-1',
          type: 'definition',
          number: '9.4.1',
          title: 'Taylorreihe',
          scriptPage: '119',
          content: String.raw`Sei $f : I \to \mathbb{R}$ unendlich oft differenzierbar und $x_0 \in I$. Die Potenzreihe
$$\sum_{k=0}^{\infty} \frac{f^{(k)}(x_0)}{k!} (x - x_0)^k$$
heißt **Taylorreihe** von $f$ um den Entwicklungspunkt $x_0$.`,
          tags: ['taylorreihe', 'potenzreihe'],
        },
        {
          id: 'b9-4-2',
          type: 'remark',
          number: '9.4.2',
          title: 'Partialsummen der Taylorreihe',
          scriptPage: '120',
          content: String.raw`Die Taylorpolynome $T_n$ von $f$ bei $x_0$ sind genau die **Partialsummen** der Taylorreihe.`,
        },
        {
          id: 'b9-4-3',
          type: 'theorem',
          number: '9.4.3',
          title: 'Potenzreihen sind ihre eigenen Taylorreihen',
          scriptPage: '120–121',
          content: String.raw`Hat die Potenzreihe $f(x) = \sum_{n=0}^{\infty} a_n (x - x_0)^n$ positiven Konvergenzradius $R > 0$, so ist $f$ in $x_0$ unendlich oft differenzierbar und es gilt
$$a_n = \frac{f^{(n)}(x_0)}{n!} \quad \text{für alle } n \in \mathbb{N}_0,$$
d. h. $f$ ist mit der Taylorreihe von $f$ um $x_0$ auf ihrem Konvergenzintervall identisch.`,
          proof: String.raw`Für $|x - x_0| < R$ darf man die Potenzreihe mehrfach gliedweise ableiten. Beim Einsetzen von $x_0$ verschwinden alle Reihenglieder mit dem Faktor $(x - x_0)$:
$$\begin{aligned}
f(x) &= \sum_{n=0}^\infty a_n (x - x_0)^n = a_0 + \dots \\
f'(x) &= \sum_{n=1}^\infty n a_n (x - x_0)^{n-1} = 1 \cdot a_1 + \dots \\
f''(x) &= \sum_{n=2}^\infty n(n-1) a_n (x - x_0)^{n-2} = 2 \cdot 1 \cdot a_2 + \dots \\
&\;\vdots \\
f^{(k)}(x) &= \sum_{n=k}^\infty n(n-1)\cdots(n-k+1) a_n (x - x_0)^{n-k} = k! \cdot a_k + \dots
\end{aligned}$$
Also gilt $f^{(k)}(x_0) = k! \, a_k$ und damit $a_k = \frac{f^{(k)}(x_0)}{k!}$ für alle $k \in \mathbb{N}_0$.`,
          tags: ['potenzreihe', 'taylorreihe', 'beweis'],
        },
        {
          id: 'b9-4-4',
          type: 'example',
          number: '9.4.4',
          title: String.raw`Taylorreihen von $\exp$, $\sin$ und $\cos$`,
          scriptPage: '121',
          content: String.raw`Die Taylorreihen von $\exp$, $\sin$ und $\cos$ um $x_0 = 0$ sind genau die Potenzreihendarstellungen, mit denen sie in Kapitel 4 definiert wurden. Zum Beispiel:
$$\sin(x) = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{(2n+1)!} = \frac{x^1}{1!} - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \dots$$`,
        },
        {
          id: 'b9-4-5',
          type: 'remark',
          number: '9.4.5',
          title: 'Konvergenz der Taylorreihe ist nicht garantiert',
          scriptPage: '121',
          content: String.raw`- Ist $f$ bei $x_0$ unendlich oft differenzierbar, lässt sich ihre Taylorreihe *formal* immer bilden.
- Sie muss jedoch für $x \neq x_0$ **nicht** konvergieren (der Konvergenzradius kann $0$ sein). Selbst wenn sie konvergiert, muss ihr Grenzwert **nicht** gleich $f(x)$ sein.
- Die Taylorreihe von $f$ konvergiert **genau dann** gegen $f(x)$, wenn für die Folge der Restglieder gilt:
$$\lim_{n \to \infty} R_n(x) = 0.$$`,
          tags: ['konvergenz', 'restglied'],
        },
        {
          id: 'b9-4-6',
          type: 'example',
          number: '9.4.6',
          title: String.raw`Taylorreihe von $\log(1 + x)$`,
          scriptPage: '121–122',
          content: String.raw`Für alle $x \in (-1, 1]$ gilt:
$$\log(1 + x) = \sum_{n=1}^{\infty} (-1)^{n-1} \frac{x^n}{n} = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \dots$$`,
          proof: String.raw`Für $f(x) := \log(1 + x)$ erhält man durch Ableiten und vollständige Induktion:
$$f^{(n)}(x) = (-1)^{n-1} \frac{(n-1)!}{(1 + x)^n} \quad (n \in \mathbb{N}).$$
Bei $x_0 = 0$ ergeben sich $a_0 = f(0) = 0$ und $a_n = \frac{f^{(n)}(0)}{n!} = (-1)^{n-1} \frac{1}{n}$ für $n \ge 1$.

Für $x \in (0, 1]$ liefert der Satz von Taylor ein $c \in (0, x)$ mit:
$$|R_n(x)| = \left|\frac{f^{(n+1)}(c)}{(n+1)!} x^{n+1}\right| = \left|(-1)^n \frac{x^{n+1}}{n+1} \frac{1}{(1+c)^{n+1}}\right| \le \frac{1}{n+1} \xrightarrow{n \to \infty} 0.$$
Zusammen mit $R_n(0) = 0$ konvergiert die Reihe auf $[0, 1]$ gegen $\log(1 + x)$. Für $x \in (-1, 0)$ führt eine andere Restgliedabschätzung zum Ziel.`,
        },
      ],
    },
  ],
};
