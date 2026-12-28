import type { Chapter } from '../../types/curriculum';

export const ch08: Chapter = {
  id: 8,
  title: 'Differentialrechnung II',
  subtitle: 'Extremstellen, Mittelwertsatz, Monotonie, höhere Ableitungen und Konvexität',
  pageRange: '96–110',
  guidingIdeas: [
    String.raw`Ableitungen beschreiben das Verhalten auf einem Intervall: Das Vorzeichen von $f'$ bestimmt die Monotonie, das Vorzeichen von $f''$ die Krümmung. Der Mittelwertsatz verknüpft lokale Änderungsraten mit globalen Änderungen.`,
    String.raw`Ableitungen helfen, lokale Extremstellen zu finden: Nullstellen von $f'$ (stationäre Punkte) liefern Kandidaten. Vorzeichenwechsel von $f'$ oder höhere Ableitungen entscheiden über Maximum, Minimum oder Sattelpunkt — Randpunkte müssen gesondert geprüft werden.`,
  ],
  sections: [
    {
      id: '8.1',
      chapterId: 8,
      title: 'Ableitung und Extremstellen',
      pageRange: '96–99',
      summary: String.raw`Lokale Extrema, die notwendige Bedingung f'(x₀) = 0 (Fermat) an inneren Punkten, stationäre Punkte, Sattelpunkte sowie Optimierungsprobleme auf abgeschlossenen Intervallen mit Randpunktprüfung.`,
      learningGoals: [
        String.raw`Lokale und globale Extrema definieren und voneinander abgrenzen.`,
        String.raw`Die notwendige Bedingung (Satz 8.1.3) beweisen und erklären, warum sie weder hinreichend ist noch an Randpunkten gilt.`,
        String.raw`Stationäre Punkte und Sattelpunkte (nach Skriptdefinition 8.1.6) identifizieren.`,
        String.raw`Einfache Optimierungsprobleme inklusive Randpunktvergleich lösen.`,
      ],
      keyConcepts: [
        { id: 'c8-1-lok-extr', label: 'Lokales Maximum & Minimum' },
        { id: 'c8-1-notw-bed', label: 'Notwendige Bedingung f′(x₀) = 0' },
        { id: 'c8-1-stationaer', label: 'Stationärer Punkt & Sattelpunkt' },
        { id: 'c8-1-randpunkte', label: 'Randpunkte bei Optimierung prüfen' },
      ],
      labId: 'derivative-curve',
      estimatedMinutes: 30,
      blocks: [
        {
          id: 'b8-1-1',
          type: 'definition',
          number: '8.1.1',
          title: 'Lokales Maximum und Minimum',
          content: String.raw`Sei $f : D \to \mathbb{R}$ und $x_0 \in D$. Die Funktion $f$ hat an der Stelle $x_0$ ein:
- **lokales Maximum**, wenn es ein $\delta > 0$ gibt, so dass für alle $x \in D$ gilt:
$$x \in U_\delta(x_0) \implies f(x) \leq f(x_0).$$
- **lokales Minimum**, wenn es ein $\delta > 0$ gibt, so dass für alle $x \in D$ gilt:
$$x \in U_\delta(x_0) \implies f(x_0) \leq f(x).$$

*(Bemerkung 8.1.2:)* Jedes globale Extremum ist auch ein lokales Extremum; die Umkehrung gilt nicht (z. B. hat $f(x) = x^3 - 12x$ auf $\mathbb{R}$ bei $\pm 2$ lokale, aber keine globalen Extrema).`,
          scriptPage: '96–97',
          tags: ['Definition', 'Bemerkung'],
        },
        {
          id: 'b8-1-3',
          type: 'theorem',
          number: '8.1.3',
          title: 'Notwendige Bedingung für lokale Extrema',
          content: String.raw`Sei $f : I \to \mathbb{R}$ in $x_0 \in I$ differenzierbar und $x_0$ **kein Randpunkt** des Intervalls $I$. Dann gilt:
$$f \text{ hat bei } x_0 \text{ ein lokales Extremum} \implies f'(x_0) = 0.$$`,
          proof: String.raw`Angenommen $f$ hat in $x_0$ ein lokales Minimum (Maximum analog). Dann gibt es $\delta > 0$ mit $f(x_0) \leq f(x)$ für alle $x \in D := U_\delta(x_0) \cap I$.
- Für $x \in D$ mit $x < x_0$ ist $\frac{f(x) - f(x_0)}{x - x_0} \leq 0$ („$\geq 0$ durch $< 0$“).
- Für $x \in D$ mit $x > x_0$ ist $\frac{f(x) - f(x_0)}{x - x_0} \geq 0$ („$\geq 0$ durch $> 0$“).

Da $f$ in $x_0$ differenzierbar und $x_0$ kein Randpunkt ist, existieren $f'(x_0^+)$ und $f'(x_0^-)$ und stimmen überein:
$$f'(x_0^+) = \lim_{x \to x_0^+} \frac{f(x) - f(x_0)}{x - x_0} \geq 0 \geq \lim_{x \to x_0^-} \frac{f(x) - f(x_0)}{x - x_0} = f'(x_0^-).$$
Folglich ist $f'(x_0) = 0$.`,
          scriptPage: '97',
          tags: ['Satz', 'Beweis', 'Klausurrelevant'],
        },
        {
          id: 'b8-1-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Weder hinreichend noch auf Randpunkte anwendbar!',
          content: String.raw`*(Bemerkung 8.1.4:)*
1. **Nicht hinreichend:** Aus $f'(x_0) = 0$ folgt *kein* Extremum — z. B. hat $f(x) = x^3$ bei $x_0 = 0$ keinen Extremwert, obwohl $f'(0) = 0$.
2. **Randpunkte:** Ist $x_0$ ein Randpunkt von $I$, kann dort ein Extremum vorliegen, **ohne** dass $f'(x_0) = 0$ gilt (z. B. $f(x) = x$ auf $[0, 1]$).`,
          scriptPage: '98',
          tags: ['Klausurfalle', 'Randpunkte'],
        },
        {
          id: 'b8-1-5',
          type: 'definition',
          number: '8.1.5–8.1.6',
          title: 'Stationärer Punkt und Sattelpunkt',
          content: String.raw`Sei $f : I \to \mathbb{R}$ differenzierbar und $x_0 \in I$ kein Randpunkt.
- $x_0$ heißt **stationärer (oder kritischer) Punkt** von $f$, falls $f'(x_0) = 0$ gilt *(8.1.5)*.
- Ein stationärer Punkt $x_0$ heißt **Sattelpunkt**, wenn es in jeder Umgebung $U_\delta(x_0)$ ($\delta > 0$) Stellen $x_1, x_2 \in U_\delta(x_0) \cap I$ gibt mit $f(x_1) < f(x_0) < f(x_2)$ — also wenn dort weder lokales Maximum noch Minimum vorliegt *(8.1.6)*.

*(Bemerkung 8.1.7:)* Im Skript ist ein Sattelpunkt also jeder stationäre Punkt ohne lokales Extremum (in manchen Büchern wird zusätzlich eine Wendestelle gefordert).`,
          scriptPage: '98–99',
          labId: 'derivative-curve',
          tags: ['Definition', 'Sattelpunkt'],
        },
        {
          id: 'b8-1-8',
          type: 'example',
          number: '8.1.8',
          title: 'Optimierungsbeispiel: Rechteck mit Umfang 2',
          content: String.raw`Welches Rechteck mit Umfang $2x + 2y = 2$ ($x, y \geq 0$) hat maximale bzw. minimale Fläche?
- Nebenbedingung: $y = 1 - x$, $x \in [0, 1]$. Zielfunktion: $f(x) = x(1 - x) = x - x^2$.
- **Randpunkte:** $f(0) = f(1) = 0$ und $f(x) > 0$ auf $(0, 1)$ $\implies$ globale Minima bei $x = 0$ und $x = 1$.
- **Inneres:** Nach dem Satz vom Max/Min (6.1.12) muss das globale Maximum in $(0, 1)$ liegen. Aus $f'(x) = 1 - 2x = 0$ folgt eindeutig $x = \frac{1}{2}$ (ein Quadrat mit Seitenlänge $\frac{1}{2}$).`,
          scriptPage: '99',
          tags: ['Beispiel', 'Optimierung'],
        },
      ],
    },
    {
      id: '8.2',
      chapterId: 8,
      title: 'Ableitung und Monotonie',
      pageRange: '100–103',
      summary: String.raw`Der Satz von Rolle und der Mittelwertsatz schlagen die Brücke vom lokalen Ableitungswert zum globalen Änderungsverhalten und begründen die Monotoniekriterien.`,
      learningGoals: [
        String.raw`Den Satz von Rolle (8.2.1) und den Mittelwertsatz (8.2.2) inklusive ihrer Beweise wiedergeben.`,
        String.raw`Die geometrische Bedeutung des Mittelwertsatzes (Tangente parallel zur Sekante) erläutern.`,
        String.raw`Die Monotoniekriterien (8.2.3) sicher anwenden und beachten, warum für *strenge* Monotonie keine Äquivalenz gilt.`,
      ],
      keyConcepts: [
        { id: 'c8-2-rolle', label: 'Satz von Rolle' },
        { id: 'c8-2-mws', label: 'Mittelwertsatz der Differentialrechnung' },
        { id: 'c8-2-monotonie', label: 'Monotoniekriterien (f′ ≥ 0 ⇔ wachsend)' },
        { id: 'c8-2-inv-x', label: 'Gegenbeispiel 1/x auf ℝ \\ {0}' },
      ],
      estimatedMinutes: 35,
      blocks: [
        {
          id: 'b8-2-1',
          type: 'theorem',
          number: '8.2.1',
          title: 'Satz von Rolle',
          content: String.raw`Seien $a < b$ und $f : [a, b] \to \mathbb{R}$ eine auf $[a, b]$ **stetige** und auf $(a, b)$ **differenzierbare** Funktion mit $f(a) = f(b)$.

Dann existiert ein $x_0 \in (a, b)$ mit
$$f'(x_0) = 0.$$`,
          proof: String.raw`- Ist $f$ konstant, so gilt $f'(x) = 0$ überall in $(a, b)$.
- Ist $f$ nicht konstant, gibt es ein $c \in (a, b)$ mit $f(c) \neq f(a)$. O. B. d. A. sei $f(c) > f(a)$ (der Fall $f(c) < f(a)$ verläuft analog über das Minimum).
- Da $f$ auf $[a, b]$ stetig ist, besitzt $f$ nach dem Satz vom Max/Min eine Maximalstelle $x_0 \in [a, b]$. Wegen $f(x_0) \geq f(c) > f(a) = f(b)$ muss $x_0 \in (a, b)$ sein.
- Da $f$ in $x_0$ differenzierbar ist, folgt nach Satz 8.1.3: $f'(x_0) = 0$.`,
          scriptPage: '100–101',
          tags: ['Satz', 'Beweis', 'Klausurrelevant'],
        },
        {
          id: 'b8-2-2',
          type: 'theorem',
          number: '8.2.2',
          title: 'Mittelwertsatz (MWS)',
          content: String.raw`Seien $a < b$ und $f : [a, b] \to \mathbb{R}$ eine auf $[a, b]$ **stetige** und auf $(a, b)$ **differenzierbare** Funktion. Dann existiert ein $x_0 \in (a, b)$ mit
$$f'(x_0) = \frac{f(b) - f(a)}{b - a} \quad \text{bzw.} \quad f(b) - f(a) = f'(x_0)(b - a).$$
*Geometrisch:* Es gibt eine Stelle $x_0 \in (a, b)$, an der die Tangente parallel zur Sekante durch $(a, f(a))$ und $(b, f(b))$ verläuft.`,
          proof: String.raw`Definiere die Hilfsfunktion $h : [a, b] \to \mathbb{R}$ als Differenz von $f$ und der Sekante:
$$h(x) := f(x) - f(a) - \frac{f(b) - f(a)}{b - a}(x - a).$$
Dann ist $h$ auf $[a, b]$ stetig, auf $(a, b)$ differenzierbar, und es gilt $h(a) = 0 = h(b)$. Nach dem Satz von Rolle existiert ein $x_0 \in (a, b)$ mit $h'(x_0) = 0$. Wegen $h'(x_0) = f'(x_0) - \frac{f(b) - f(a)}{b - a}$ folgt die Behauptung.`,
          scriptPage: '101–102',
          tags: ['Satz', 'Beweis', 'Klausurrelevant'],
        },
        {
          id: 'b8-2-3',
          type: 'theorem',
          number: '8.2.3',
          title: 'Monotoniekriterien',
          content: String.raw`Seien $a < b$ und $f : [a, b] \to \mathbb{R}$ auf $[a, b]$ stetig und auf $(a, b)$ differenzierbar. Dann gilt:
- $f'(x) = 0$ für alle $x \in (a, b) \iff f$ ist konstant.
- $f'(x) \geq 0$ für alle $x \in (a, b) \iff f$ ist monoton wachsend.
- $f'(x) > 0$ für alle $x \in (a, b) \implies f$ ist streng monoton wachsend.
- $f'(x) \leq 0$ für alle $x \in (a, b) \iff f$ ist monoton fallend.
- $f'(x) < 0$ für alle $x \in (a, b) \implies f$ ist streng monoton fallend.`,
          proof: String.raw`Für die erste Aussage: „$\Leftarrow$“ ist klar. Für „$\Rightarrow$“ liefern für alle $x < y$ in $[a, b]$ der MWS ein $x_0 \in (x, y)$ mit $f(y) - f(x) = f'(x_0)(y - x) = 0$, also $f(x) = f(y)$.

Für die zweite Aussage: „$\Leftarrow$“ folgt aus $\frac{f(x) - f(x_0)}{x - x_0} \geq 0$ für alle $x \neq x_0$. Für „$\Rightarrow$“ liefert der MWS für $x < y$ ein $x_0 \in (x, y)$ mit $f(y) - f(x) = f'(x_0)(y - x) \geq 0$, also $f(x) \leq f(y)$. Die übrigen drei Aussagen folgen analog.`,
          scriptPage: '102–103',
          tags: ['Satz', 'Beweis', 'Monotonie', 'Klausurrelevant'],
        },
        {
          id: 'b8-2-4',
          type: 'remark',
          number: '8.2.4',
          title: 'Strenge Monotonie: Umkehrung gilt nicht!',
          content: String.raw`- Die Monotoniekriterien gelten analog auch für unbeschränkte Intervalle ($a, b \in \overline{\mathbb{R}}$).
- Bei der **strengen** Monotonie gilt die Rückrichtung *nicht*: $f(x) = x^3$ ist auf ganz $\mathbb{R}$ streng monoton wachsend, dennoch gilt $f'(0) = 0$.`,
          scriptPage: '103',
          tags: ['Bemerkung', 'Gegenbeispiel'],
        },
        {
          id: 'b8-2-5',
          type: 'example',
          number: '8.2.5–8.2.7',
          title: 'Monotonie-Beispiele: log(x), Polynom 3. Grades und 1/x',
          content: String.raw`- **8.2.5:** $f(x) = \log(x)$ ist auf $(0, \infty)$ streng monoton wachsend, denn $f'(x) = \frac{1}{x} > 0$.
- **8.2.6:** $f(x) = x^3 - 9x^2 + 33x - 14$ ist auf ganz $\mathbb{R}$ streng monoton wachsend, denn $f'(x) = 3(x^2 - 6x + 11) = 3((x - 3)^2 + 2) > 0$.
- **8.2.7:** $f(x) = \frac{1}{x}$ hat $f'(x) = -\frac{1}{x^2} < 0$ für $x \neq 0$, ist also *jeweils* auf $(-\infty, 0)$ und auf $(0, \infty)$ streng monoton fallend.`,
          scriptPage: '103',
          tags: ['Beispiel', 'Monotonie'],
        },
        {
          id: 'b8-2-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: 1/x ist NICHT auf ℝ \\ {0} monoton fallend!',
          content: String.raw`Da $\mathbb{R} \setminus \{0\}$ **kein Intervall** ist, darf man Satz 8.2.3 dort nicht pauschal anwenden: Es gilt $-1 < 1$, aber $f(-1) = -1 < 1 = f(1)$! Man muss die Intervalle $(-\infty, 0)$ und $(0, \infty)$ stets **getrennt** angeben.`,
          scriptPage: '103',
          tags: ['Klausurfalle', 'Intervall'],
        },
      ],
    },
    {
      id: '8.3',
      chapterId: 8,
      title: 'Extremwertkriterien',
      pageRange: '104–105',
      summary: String.raw`Klassifikation stationärer Punkte mithilfe des Monotonieverhaltens bzw. des Vorzeichenwechsels der ersten Ableitung (Vorzeichenwechselkriterium) samt Musterbeispielen.`,
      learningGoals: [
        String.raw`Stationäre Punkte über den Vorzeichenwechsel von $f'$ sicher als lokales Maximum, Minimum oder Sattelpunkt klassifizieren.`,
        String.raw`Bei stetiger erster Ableitung geeignete Teststellen zwischen benachbarten Nullstellen von $f'$ wählen.`,
      ],
      keyConcepts: [
        { id: 'c8-3-vzw', label: 'Vorzeichenwechselkriterium (f′)' },
        { id: 'c8-3-teststellen', label: 'Teststellen bei stetigem f′' },
        { id: 'c8-3-sattel', label: 'Kein Vorzeichenwechsel ⇒ Sattelpunkt' },
      ],
      labId: 'derivative-curve',
      estimatedMinutes: 20,
      blocks: [
        {
          id: 'b8-3-1',
          type: 'theorem',
          number: '8.3.1–8.3.2',
          title: 'Extremwertkriterium mit der ersten Ableitung',
          content: String.raw`Sei $f : I \to \mathbb{R}$ differenzierbar und $x_0 \in I$ ein stationärer Punkt von $f$. Gibt es eine Umgebung $U := U_\delta(x_0) \subseteq I$ ($\delta > 0$), so gilt:

1. **Vorzeichenwechsel $+ \to -$** ($f'(x) > 0$ links, $f'(x) < 0$ rechts von $x_0$): $f$ hat bei $x_0$ ein **lokales Maximum**.
2. **Vorzeichenwechsel $- \to +$** ($f'(x) < 0$ links, $f'(x) > 0$ rechts von $x_0$): $f$ hat bei $x_0$ ein **lokales Minimum**.
3. **Kein Vorzeichenwechsel** ($f'(x) > 0$ oder $f'(x) < 0$ auf ganz $U \setminus \{x_0\}$): $f$ hat bei $x_0$ einen **Sattelpunkt**.

*(Bemerkung 8.3.3:)* Ist $f'$ in $U_\delta(x_0)$ stetig und $x_0$ dort die einzige Nullstelle von $f'$, genügt es, das Vorzeichen von $f'$ an jeweils einer Teststelle links und rechts von $x_0$ zu prüfen.`,
          proof: String.raw`Da $f$ in $x_0$ differenzierbar und damit stetig ist, folgt die Aussage direkt aus den Monotoniekriterien (8.2.3) links und rechts von $x_0$.`,
          scriptPage: '104–105',
          labId: 'derivative-curve',
          tags: ['Satz', 'Folgerung', 'Klausurrelevant'],
        },
        {
          id: 'b8-3-4',
          type: 'example',
          number: '8.3.4',
          title: 'Sattelpunkt bei f(x) = eˣ / (x² + 1)',
          content: String.raw`Die erste Ableitung lautet:
$$f'(x) = \frac{e^x}{(x^2 + 1)^2}(x - 1)^2.$$
Einziger stationärer Punkt ist $x_0 = 1$. Da $f'(x) > 0$ für alle $x \neq 1$, findet **kein Vorzeichenwechsel** statt ($f$ ist links und rechts streng monoton wachsend). Somit liegt bei $x_0 = 1$ ein **Sattelpunkt** vor.`,
          scriptPage: '105',
          labId: 'derivative-curve',
          tags: ['Beispiel', 'Sattelpunkt'],
        },
        {
          id: 'b8-3-5',
          type: 'example',
          number: '8.3.5',
          title: 'Extrema von f(x) = x⁴ − 4x² + 2 per Vorzeichenwechsel',
          content: String.raw`Es ist $f'(x) = 4x^3 - 8x = 4x(x^2 - 2)$ mit den stationären Punkten $-\sqrt{2}, 0, \sqrt{2}$. Teststellen in den vier offenen Teilintervallen:
$$f'(-2) = -16 < 0, \quad f'(-1) = 4 > 0, \quad f'(1) = -4 < 0, \quad f'(2) = 16 > 0.$$
Daraus folgt: lokale Minima bei $-\sqrt{2}$ und $\sqrt{2}$ ($- \to +$) sowie lokales Maximum bei $0$ ($+ \to -$).`,
          scriptPage: '105',
          labId: 'derivative-curve',
          tags: ['Beispiel', 'Extremstellen'],
        },
      ],
    },
    {
      id: '8.4',
      chapterId: 8,
      title: 'Höhere Ableitungen',
      pageRange: '105–110',
      summary: String.raw`Rekursive Definition höherer Ableitungen, Extremwertkriterium mit höheren Ableitungen, Konvexität/Konkavität und Wendestellen sowie eine vollständige Kurvendiskussion.`,
      learningGoals: [
        String.raw`Die $n$-te Ableitung $f^{(n)}$ sauber von der $n$-ten Potenz $f^n$ unterscheiden.`,
        String.raw`Das Extremwertkriterium mit höheren Ableitungen (8.4.5) für gerades und ungerades $n$ anwenden.`,
        String.raw`Konvexität, Konkavität und Wendestellen über das Vorzeichen von $f''$ bestimmen.`,
        String.raw`Eine vollständige Kurvendiskussion (Nullstellen, Extrema, Monotonie, Krümmung) durchführen.`,
      ],
      keyConcepts: [
        { id: 'c8-4-hoehere', label: 'n-te Ableitung f⁽ⁿ⁾ & unendlich oft diff’bar' },
        { id: 'c8-4-extr-hoeher', label: 'Extremwertkriterium mit f⁽ⁿ⁾' },
        { id: 'c8-4-konvex', label: 'Konvexität, Konkavität & Wendestelle' },
        { id: 'c8-4-kurvendisk', label: 'Vollständige Kurvendiskussion' },
      ],
      labId: 'derivative-curve',
      estimatedMinutes: 35,
      blocks: [
        {
          id: 'b8-4-1',
          type: 'definition',
          number: '8.4.1',
          title: 'Höhere Ableitungen (rekursiv)',
          content: String.raw`Sei $f : I \to \mathbb{R}$ auf $I$ differenzierbar. Ist $f' : I \to \mathbb{R}$ wieder auf $I$ differenzierbar, heißt $f$ *zweimal differenzierbar* mit $f''(x) := (f')'(x)$. Allgemein definiert man rekursiv für $n \in \mathbb{N}_0$:
$$f^{(0)} := f, \qquad f^{(n+1)} := (f^{(n)})'.$$
*Notation:* $f^{(n)}$ bezeichnet die $n$-te **Ableitung**, während $f^n(x) = (f(x))^n$ im Skript für die $n$-te **Potenz** steht!`,
          scriptPage: '105–106',
          tags: ['Definition', 'Notation'],
        },
        {
          id: 'b8-4-2',
          type: 'example',
          number: '8.4.2',
          title: 'Differenzierbar, aber nicht zweimal differenzierbar',
          content: String.raw`Die Funktion
$$f(x) = \begin{cases} \frac{1}{2} x^2 & \text{für } x \geq 0, \\ -\frac{1}{2} x^2 & \text{für } x < 0 \end{cases}$$
ist auf ganz $\mathbb{R}$ differenzierbar (auch bei $0$, da $f'(0^-) = 0 = f'(0^+)$) mit Ableitung $f'(x) = |x|$. Da $|x|$ in $0$ nicht differenzierbar ist, ist $f$ **nicht zweimal differenzierbar**.`,
          scriptPage: '106',
          tags: ['Beispiel', 'Gegenbeispiel'],
        },
        {
          id: 'b8-4-3',
          type: 'definition',
          number: '8.4.3',
          title: 'Unendlich oft differenzierbare Funktionen',
          content: String.raw`Eine Funktion $f : I \to \mathbb{R}$ heißt **unendlich oft differenzierbar**, wenn für jedes $n \in \mathbb{N}$ die $n$-te Ableitung $f^{(n)}$ auf $I$ existiert.

*(Beispiele 8.4.4:)* Polynome (ab $n+1$ identisch $0$), Potenzreihen im Inneren ihres Konvergenzintervalls sowie $\exp$, $\log$, $\sin$, $\cos$, allgemeine Exponential- und Potenzfunktionen.`,
          scriptPage: '106',
          tags: ['Definition', 'Beispiel'],
        },
        {
          id: 'b8-4-5',
          type: 'theorem',
          number: '8.4.5',
          title: 'Extremwertkriterium mit höheren Ableitungen',
          content: String.raw`Sei $x_0 \in I$ kein Randpunkt, $n \geq 2$, $f : I \to \mathbb{R}$ sei $n$-mal differenzierbar auf $I$ und $f^{(n)}$ sei in $x_0$ stetig. Gelte
$$f'(x_0) = \ldots = f^{(n-1)}(x_0) = 0 \quad \text{und} \quad f^{(n)}(x_0) \neq 0.$$
- Ist **$n$ gerade**: Für $f^{(n)}(x_0) < 0$ liegt ein **lokales Maximum**, für $f^{(n)}(x_0) > 0$ ein **lokales Minimum** vor.
- Ist **$n$ ungerade**: $f$ hat bei $x_0$ einen **Sattelpunkt**.

Speziell für $n = 2$: $f''(x_0) < 0 \implies$ lok. Max., $f''(x_0) > 0 \implies$ lok. Min.`,
          scriptPage: '106–107',
          labId: 'derivative-curve',
          tags: ['Satz', 'Klausurrelevant'],
        },
        {
          id: 'b8-4-6',
          type: 'example',
          number: '8.4.6',
          title: 'Extrema von x⁴ − 4x² + 2 mit der zweiten Ableitung',
          content: String.raw`Mit $f'(x) = 4x(x^2 - 2)$ (Nullstellen $-\sqrt{2}, 0, \sqrt{2}$) und $f''(x) = 12x^2 - 8$ gilt:
$$f''(0) = -8 < 0 \text{ (lok. Max.)}, \qquad f''(\pm\sqrt{2}) = 16 > 0 \text{ (lok. Min.)}.$$`,
          scriptPage: '107',
          tags: ['Beispiel'],
        },
        {
          id: 'b8-4-7',
          type: 'definition',
          number: '8.4.7',
          title: 'Konvexität, Konkavität und Wendestelle',
          content: String.raw`Sei $f : I \to \mathbb{R}$ eine Funktion auf einem Intervall $I \subseteq \mathbb{R}$.
- $f$ heißt **konvex** auf $I$, falls für je zwei verschiedene $x_0, x_1 \in I$ und alle $t \in (0, 1)$ gilt:
$$f\bigl((1 - t)x_0 + t x_1\bigr) \leq (1 - t)f(x_0) + t f(x_1).$$
Bei strikter Ungleichung heißt $f$ **streng konvex** (jede Verbindungsstrecke zweier Graphenpunkte liegt über dem Graphen).
- $f$ heißt **(streng) konkav**, falls die umgekehrte Ungleichung gilt. (Äquivalent: $-f$ ist (streng) konvex.)
- Bei einer differenzierbaren Funktion heißt $x_0 \in I$ eine **Wendestelle**, wenn $f$ in einer Umgebung links von $x_0$ streng konvex und rechts streng konkav ist oder umgekehrt. Der Punkt $(x_0, f(x_0))$ heißt **Wendepunkt**.`,
          scriptPage: '107–108',
          tags: ['Definition', 'Konvexität'],
        },
        {
          id: 'b8-4-8',
          type: 'theorem',
          number: '8.4.8',
          title: 'Konvexitätskriterien',
          content: String.raw`Sei $f : I \to \mathbb{R}$ auf $I$ zweimal differenzierbar. Dann gilt:
- $f''(x) \geq 0$ für alle $x \in I \iff f$ ist konvex.
- $f''(x) > 0$ für alle $x \in I \implies f$ ist streng konvex.
- $f''(x) \leq 0$ für alle $x \in I \iff f$ ist konkav.
- $f''(x) < 0$ für alle $x \in I \implies f$ ist streng konkav.`,
          scriptPage: '108',
          tags: ['Satz', 'Konvexität', 'Klausurrelevant'],
        },
        {
          id: 'b8-4-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Umkehrung bei strenger Konvexität gilt nicht!',
          content: String.raw`*(Bemerkung 8.4.9:)* Im zweiten und vierten Kriterium von Satz 8.4.8 gelten die Umkehrschlüsse **nicht**: Die Funktion $f(x) = x^4$ ist auf ganz $\mathbb{R}$ streng konvex, obwohl $f''(0) = 0$ ist!`,
          scriptPage: '108',
          tags: ['Klausurfalle', 'Gegenbeispiel'],
        },
        {
          id: 'b8-4-10',
          type: 'example',
          number: '8.4.10',
          title: 'Kurvendiskussion von f(x) = x³ − 3x',
          content: String.raw`Untersuchung von $f(x) = x^3 - 3x = x(x^2 - 3)$ auf ganz $\mathbb{R}$:
- **Nullstellen:** $0$, $\sqrt{3}$, $-\sqrt{3}$.
- **Ableitungen:** $f'(x) = 3x^2 - 3$ und $f''(x) = 6x$.
- **Stationäre Punkte:** $x_1 = -1$ und $x_2 = 1$.
- **Extrema:** $f''(-1) = -6 < 0 \implies$ lok. Maximum bei $-1$ ($f(-1) = 2$); $f''(1) = 6 > 0 \implies$ lok. Minimum bei $1$ ($f(1) = -2$).
- **Monotonie:** streng wachsend auf $(-\infty, -1)$ und $(1, \infty)$; streng fallend auf $(-1, 1)$.
- **Krümmung:** streng konkav auf $(-\infty, 0)$, streng konvex auf $(0, \infty)$; Wendepunkt bei $(0, 0)$.`,
          scriptPage: '109–110',
          labId: 'derivative-curve',
          tags: ['Beispiel', 'Kurvendiskussion'],
        },
      ],
    },
  ],
};
