import type { Chapter } from '../../types/curriculum';

export const ch05: Chapter = {
  id: 5,
  title: 'Stetigkeit und Grenzwerte I',
  subtitle: 'Folgenkriterium, ε-δ-Kriterium, Rechenregeln und Funktionsgrenzwerte',
  pageRange: '50–65',
  guidingIdeas: [
    String.raw`Stetigkeit als kontrollierte Änderung: Ist eine Funktion $f$ in $x_0$ stetig, so liegen ihre Werte beliebig nahe bei $f(x_0)$, wenn die Argumente hinreichend nahe bei $x_0$ liegen.`,
    String.raw`Ein Grenzwert für alle Annäherungen: Ein Funktionsgrenzwert gibt an, welchem Wert sich die Funktionswerte nähern, wenn die Argumente gegen eine Stelle streben. Entscheidend ist, dass jede zulässige Annäherung zum selben Grenzwert führt.`,
  ],
  sections: [
    {
      id: '5.1',
      chapterId: 5,
      title: 'Definition der Stetigkeit',
      pageRange: '50–52',
      summary: String.raw`Einführung der Stetigkeit reeller Funktionen über das Folgenkriterium, das Vertauschen von Limes und stetiger Funktion sowie erste Grundbeispiele inklusive der unstetigen Signumfunktion.`,
      learningGoals: [
        String.raw`Die zwei anschaulichen Sichtweisen der Stetigkeit einer Funktion in einem Punkt $x_0$ unterscheiden können.`,
        String.raw`Die Stetigkeit mit dem Folgenkriterium (Definition 5.1.3) formal wiedergeben und auf einfache Funktionen anwenden.`,
        String.raw`Die Unstetigkeit einer Funktion durch Angabe einer einzigen Gegenbeispiel-Folge widerlegen.`,
        String.raw`Verstehen, warum Grenzwertbildung und Funktionsanwendung bei stetigen Funktionen vertauscht werden dürfen.`,
      ],
      keyConcepts: [
        { id: 'c5-1-folgenkriterium', label: 'Stetigkeit (Folgenkriterium)' },
        { id: 'c5-1-vertauschen', label: 'Vertauschen von Limes und Funktion' },
        { id: 'c5-1-gegenbeispiel', label: 'Unstetigkeit per Gegenfolge zeigen' },
        { id: 'c5-1-grundbeispiele', label: 'Konstante, Identität, Quadratfunktion' },
        { id: 'c5-1-signum', label: 'Signumfunktion (Sprungstelle)' },
      ],
      estimatedMinutes: 30,
      blocks: [
        {
          id: 'b5-1-1',
          type: 'notation',
          number: '5.1.1',
          title: 'Kurzschreibweise für Funktionen auf Teilmengen',
          content: String.raw`Für eine Funktion $f : D \to Y$ mit $D \subseteq X$ schreiben wir kurz auch
$$f : D \subseteq X \to Y.$$
In der reellen Analysis untersuchen wir reelle Funktionen $f : D \subseteq \mathbb{R} \to \mathbb{R}$ (eindimensional) oder allgemeiner $\boldsymbol{f} : D \subseteq \mathbb{R}^n \to \mathbb{R}^m$ (mehrdimensional).`,
          scriptPage: '50',
          tags: ['Notation', 'Definitionsbereich'],
        },
        {
          id: 'b5-1-2',
          type: 'remark',
          number: '5.1.2',
          title: 'Zwei Sichtweisen der Stetigkeit',
          content: String.raw`Anschaulich ändert sich bei einer stetigen Funktion der Funktionswert kontinuierlich (ohne Sprünge), sodass sich der Graph ohne Unterbrechung zeichnen lässt, sofern es keine Definitionslücken gibt. Präzise gibt es zwei Sichtweisen der Stetigkeit von $f$ an einer Stelle $x_0$:

1. **Folgensicht:** Nähert sich das Argument $x$ der Stelle $x_0$ (egal wie), so nähern sich die Funktionswerte $f(x)$ dem Wert $f(x_0)$.
2. **Abstandssicht ($\varepsilon$-$\delta$):** Der Funktionswert $f(x)$ weicht beliebig wenig von $f(x_0)$ ab, wenn das Argument $x$ hinreichend wenig von $x_0$ abweicht.`,
          scriptPage: '51',
          tags: ['Anschauung', 'Stetigkeit'],
        },
        {
          id: 'b5-1-3',
          type: 'definition',
          number: '5.1.3',
          title: 'Stetigkeit (Folgenkriterium)',
          content: String.raw`Sei $f : D \subseteq \mathbb{R} \to \mathbb{R}$ eine Funktion.

- Wir nennen $f$ **stetig im Punkt $x_0 \in D$**, wenn für alle Folgen $(x_n)$ in $D$ gilt:
$$\lim_{n \to \infty} x_n = x_0 \implies \lim_{n \to \infty} f(x_n) = f(x_0).$$
Andernfalls heißt $f$ **unstetig in $x_0$** (und $x_0$ heißt *Unstetigkeitsstelle*).
- Die Funktion $f$ heißt **stetig auf $D$** (oder einfach nur *stetig*), wenn $f$ in jedem Punkt $x_0 \in D$ stetig ist.

Hierbei heißt $(x_n)_{n \in \mathbb{N}}$ eine *Folge in $D$*, falls $x_n \in D$ für alle $n \in \mathbb{N}$ gilt.`,
          scriptPage: '51',
          tags: ['Definition', 'Folgenkriterium', 'Klausurrelevant'],
        },
        {
          id: 'b5-1-4',
          type: 'proposition',
          number: '5.1.4',
          title: 'Vertauschen von Limes und stetiger Funktion',
          content: String.raw`Ist $f : D \subseteq \mathbb{R} \to \mathbb{R}$ stetig, dann gilt für alle konvergenten Folgen $(x_n)$ in $D$, deren Grenzwert in $D$ liegt:
$$\lim_{n \to \infty} f(x_n) = f\!\left(\lim_{n \to \infty} x_n\right).$$
Der Limes darf also in eine stetige Funktion „hineingezogen“ werden.`,
          proof: String.raw`Dies folgt unmittelbar aus Definition 5.1.3, angewandt auf $x_0 := \lim_{n \to \infty} x_n \in D$.`,
          scriptPage: '51',
          tags: ['Grenzwert', 'Rechenregel'],
        },
        {
          id: 'b5-1-5',
          type: 'remark',
          number: '5.1.5',
          title: 'Nachweis vs. Widerlegung mit dem Folgenkriterium',
          content: String.raw`- Die Stetigkeit ist mittels einer **Allquantifizierung** über alle Folgen $(x_n)$ in $D$ definiert. Das macht den direkten Beweis der Stetigkeit manchmal aufwändig.
- Zum Nachweis der **Unstetigkeit** in $x_0$ genügt dagegen eine **einzige Folge** $(x_n)$ in $D$ mit $\lim_{n \to \infty} x_n = x_0$, für die $(f(x_n))$ nicht gegen $f(x_0)$ konvergiert (also gegen einen anderen Wert strebt oder divergiert).`,
          scriptPage: '51',
          tags: ['Beweistechnik', 'Folgenkriterium'],
        },
        {
          id: 'b5-1-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Eine einzige Folge reicht NICHT für Stetigkeit!',
          content: String.raw`Ein häufiger Fehler ist es, nur *eine* Folge $x_n \to x_0$ (etwa $x_n = x_0 + \frac{1}{n}$) einzusetzen und aus $f(x_n) \to f(x_0)$ auf Stetigkeit zu schließen. Das genügt **niemals** — man muss entweder *alle* Folgen in $D$ mit $x_n \to x_0$ betrachten oder Rechenregeln bzw. das $\varepsilon$-$\delta$-Kriterium nutzen.`,
          scriptPage: '51',
          tags: ['Klausurfalle', 'Quantoren'],
        },
        {
          id: 'b5-1-6',
          type: 'example',
          number: '5.1.6',
          title: 'Konstante Funktion',
          content: String.raw`Jede konstante Funktion $f : \mathbb{R} \to \mathbb{R}$ mit $f(x) = c$ ($c \in \mathbb{R}$) ist stetig.

**Begründung:** Sei $(x_n)$ eine beliebige reelle Folge mit $\lim_{n \to \infty} x_n = x_0$. Dann gilt
$$\lim_{n \to \infty} f(x_n) = \lim_{n \to \infty} c = c = f(x_0).$$`,
          scriptPage: '51–52',
          tags: ['Beispiel'],
        },
        {
          id: 'b5-1-7',
          type: 'example',
          number: '5.1.7',
          title: 'Identische Abbildung',
          content: String.raw`Die identische Abbildung $f : \mathbb{R} \to \mathbb{R}$, $f(x) = x$, ist stetig auf $\mathbb{R}$.

**Begründung:** Für jede beliebige Folge $(x_n)$ mit $\lim_{n \to \infty} x_n = x_0$ gilt
$$\lim_{n \to \infty} f(x_n) = \lim_{n \to \infty} x_n = x_0 = f(x_0).$$`,
          scriptPage: '52',
          tags: ['Beispiel'],
        },
        {
          id: 'b5-1-8',
          type: 'example',
          number: '5.1.8',
          title: 'Quadratfunktion',
          content: String.raw`Die Quadratfunktion $f : \mathbb{R} \to \mathbb{R}$, $f(x) = x^2$, ist stetig auf $\mathbb{R}$.

**Begründung:** Sei $(x_n)$ eine beliebige reelle Folge mit $\lim_{n \to \infty} x_n = x_0$. Mit den Rechenregeln für konvergente Folgen ergibt sich:
$$\lim_{n \to \infty} f(x_n) = \lim_{n \to \infty} x_n^2 = \lim_{n \to \infty}(x_n \cdot x_n) = \left(\lim_{n \to \infty} x_n\right)\left(\lim_{n \to \infty} x_n\right) = x_0 \cdot x_0 = x_0^2 = f(x_0).$$`,
          scriptPage: '52',
          tags: ['Beispiel'],
        },
        {
          id: 'b5-1-9',
          type: 'example',
          number: '5.1.9',
          title: 'Signumfunktion (Sprungstelle bei 0)',
          content: String.raw`Die *Signumfunktion* (Vorzeichenfunktion) $\operatorname{sgn} : \mathbb{R} \to \mathbb{R}$ mit
$$\operatorname{sgn}(x) = \begin{cases} 1 & \text{für } x > 0, \\ 0 & \text{für } x = 0, \\ -1 & \text{für } x < 0 \end{cases}$$
ist an der Stelle $x_0 := 0$ **nicht stetig**, sondern hat dort eine *Sprungstelle*.

**Begründung:** Wähle die Folge $(x_n) = \left(\frac{1}{n}\right)$. Es gilt $\lim_{n \to \infty} x_n = 0 = x_0$, aber wegen $x_n = \frac{1}{n} > 0$ ist
$$\lim_{n \to \infty} \operatorname{sgn}(x_n) = \lim_{n \to \infty} 1 = 1 \neq 0 = \operatorname{sgn}(0) = \operatorname{sgn}(x_0).$$`,
          scriptPage: '52',
          labId: 'continuity-epsilon-delta',
          tags: ['Beispiel', 'Unstetigkeit', 'Sprungstelle'],
        },
      ],
    },
    {
      id: '5.2',
      chapterId: 5,
      title: 'Alternative Charakterisierung der Stetigkeit',
      pageRange: '52–56',
      summary: String.raw`Das ε-δ-Kriterium als zweite, zum Folgenkriterium äquivalente Definition der Stetigkeit, samt geometrischer Deutung (ε-δ-Kasten) und konkreten Nachweisen für lineare Funktionen, Betragsfunktion und Signumfunktion.`,
      learningGoals: [
        String.raw`Das $\varepsilon$-$\delta$-Kriterium für die Stetigkeit in Quantorenschreibweise exakt formulieren und negieren können.`,
        String.raw`Die Äquivalenz von Folgen- und $\varepsilon$-$\delta$-Kriterium (Satz 5.2.1) verstehen und begründen.`,
        String.raw`Zu vorgegebenem $\varepsilon > 0$ ein geeignetes $\delta > 0$ für einfache Funktionen explizit bestimmen.`,
        String.raw`Unstetigkeit mit der Negation des $\varepsilon$-$\delta$-Kriteriums nachweisen.`,
      ],
      keyConcepts: [
        { id: 'c5-2-eps-delta', label: 'ε-δ-Kriterium für Stetigkeit' },
        { id: 'c5-2-aequivalenz', label: 'Äquivalenz von Folgen- und ε-δ-Kriterium' },
        { id: 'c5-2-kasten', label: 'Geometrie: ε-δ-Kasten & Abhängigkeiten' },
        { id: 'c5-2-umg-dreieck', label: 'Umgekehrte Dreiecksungleichung' },
      ],
      labId: 'continuity-epsilon-delta',
      estimatedMinutes: 40,
      blocks: [
        {
          id: 'b5-2-1',
          type: 'theorem',
          number: '5.2.1',
          title: 'ε-δ-Kriterium für die Stetigkeit',
          content: String.raw`Eine Funktion $f : D \subseteq \mathbb{R} \to \mathbb{R}$ ist genau dann **stetig in $x_0 \in D$**, wenn die folgende Bedingung erfüllt ist:

Für alle $\varepsilon > 0$ existiert ein $\delta > 0$, so dass für alle $x \in D$ gilt:
$$|x - x_0| < \delta \implies |f(x) - f(x_0)| < \varepsilon.$$
In Quantoren: $\forall \varepsilon > 0 \; \exists \delta > 0 \; \forall x \in D : |x - x_0| < \delta \implies |f(x) - f(x_0)| < \varepsilon$.`,
          proof: String.raw`Für die Äquivalenz ($\iff$) von Folgen- und $\varepsilon$-$\delta$-Kriterium sind zwei Richtungen zu zeigen.

**„$\Leftarrow$“:** Es gelte das $\varepsilon$-$\delta$-Kriterium $(*)$. Sei $(x_n)$ eine beliebige Folge in $D$ mit $\lim_{n \to \infty} x_n = x_0$. Zu zeigen ist: $\forall \varepsilon > 0 \; \exists n_0 \in \mathbb{N} \; \forall n \geq n_0 : |f(x_n) - f(x_0)| < \varepsilon$.
- Sei $\varepsilon > 0$ beliebig gegeben.
- Wähle ein $\delta > 0$ gemäß $(*)$.
- Wegen $\lim_{n \to \infty} x_n = x_0$ existiert ein $n_0 \in \mathbb{N}$ mit $|x_n - x_0| < \delta$ für alle $n \geq n_0$.
- Mit $x := x_n$ folgt aus $(*)$, dass $|f(x_n) - f(x_0)| < \varepsilon$ für alle $n \geq n_0$ gilt.

**„$\Rightarrow$“:** Es gelte das Folgenkriterium. *Annahme:* Das $\varepsilon$-$\delta$-Kriterium gilt nicht.
- Dann existiert ein $\varepsilon > 0$, so dass es zu jedem $\delta > 0$ ein $x \in D$ gibt mit $|x - x_0| < \delta$ und $|f(x) - f(x_0)| \geq \varepsilon$.
- Wende dies jeweils auf $\delta_n := \frac{1}{n}$ ($n = 1, 2, 3, \ldots$) an.
- So erhält man für jedes $n \in \mathbb{N}$ ein $x_n \in D$ mit $|x_n - x_0| < \frac{1}{n}$ und $|f(x_n) - f(x_0)| \geq \varepsilon$.
- Für $(x_n)$ gilt $\lim_{n \to \infty} x_n = x_0$, aber $(f(x_n))$ konvergiert entweder nicht gegen $f(x_0)$ oder divergiert ganz — *Widerspruch* zum Folgenkriterium.`,
          scriptPage: '53–54',
          labId: 'continuity-epsilon-delta',
          tags: ['Satz', 'Beweis', 'Klausurrelevant'],
        },
        {
          id: 'b5-2-2',
          type: 'remark',
          number: '5.2.2',
          title: 'Anschauung und praktische Bedeutung des ε-δ-Kriteriums',
          content: String.raw`- **$\varepsilon$-$\delta$-Kasten:** Zu jedem (noch so niedrigen) horizontalen $\varepsilon$-Streifen um $f(x_0)$ lässt sich ein vertikaler $\delta$-Streifen um $x_0$ finden, sodass der Graph von $f$ den Kasten der Höhe $2\varepsilon$ und Breite $2\delta$ nur an den senkrechten Seiten schneidet.
- **Reihenfolge & Abhängigkeit:** Zuerst wird die Toleranz $\varepsilon$ für die Funktionswerte vorgegeben; erst danach wird $\delta$ gewählt. Dabei hängt $\delta$ im Allgemeinen von $f$, von der Stelle $x_0$ und von $\varepsilon$ ab.
- **Praxisbezug (Fehlerfortpflanzung):** Möchte man $f(x_0)$ berechnen, kennt $x_0$ aber nur näherungsweise als $\widetilde{x}_0$, garantiert Stetigkeit, dass für jede geforderte Ausgabegenauigkeit $\varepsilon$ eine hinreichend gute Eingabenäherung $\widetilde{x}_0$ ausreicht.`,
          scriptPage: '54–55',
          labId: 'continuity-epsilon-delta',
          tags: ['Anschauung', 'Praxis'],
        },
        {
          id: 'b5-2-3',
          type: 'example',
          number: '5.2.3',
          title: 'Stetigkeit von f(x) = 2x + 1 mit dem ε-δ-Kriterium',
          content: String.raw`Wir zeigen, dass $f : \mathbb{R} \to \mathbb{R}$, $f(x) = 2x + 1$, stetig auf ganz $\mathbb{R}$ ist.

Sei $x_0 \in \mathbb{R}$ und $\varepsilon > 0$. Für jedes $x \in \mathbb{R}$ gilt
$$|f(x) - f(x_0)| = |2x + 1 - (2x_0 + 1)| = 2|x - x_0|,$$
und somit
$$|f(x) - f(x_0)| < \varepsilon \iff |x - x_0| < \frac{\varepsilon}{2}.$$
Wir wählen also $\delta := \frac{\varepsilon}{2}$. Aus $|x - x_0| < \delta$ folgt dann wie gewünscht $|f(x) - f(x_0)| < \varepsilon$.`,
          scriptPage: '55',
          labId: 'continuity-epsilon-delta',
          tags: ['Beispiel', 'ε-δ-Beweis'],
        },
        {
          id: 'b5-2-4',
          type: 'example',
          number: '5.2.4',
          title: 'Stetigkeit der Betragsfunktion',
          content: String.raw`Die Betragsfunktion $f : \mathbb{R} \to \mathbb{R}$, $f(x) = |x|$, ist stetig auf $\mathbb{R}$.

**Begründung:** Aus der Dreiecksungleichung folgen $|x| - |y| \leq |x - y|$ und $-(|x| - |y|) = |y| - |x| \leq |y - x| = |x - y|$, zusammen also die *umgekehrte Dreiecksungleichung*:
$$\bigl||x| - |y|\bigr| \leq |x - y| \quad \text{für alle } x, y \in \mathbb{R}.$$
Seien nun $x_0 \in \mathbb{R}$ und $\varepsilon > 0$. Wähle $\delta := \varepsilon$. Dann gilt für alle $x \in \mathbb{R}$:
$$|x - x_0| < \delta \implies |f(x) - f(x_0)| = \bigl||x| - |x_0|\bigr| \leq |x - x_0| < \delta = \varepsilon.$$`,
          scriptPage: '56',
          tags: ['Beispiel', 'Betrag', 'Dreiecksungleichung'],
        },
        {
          id: 'b5-2-5',
          type: 'example',
          number: '5.2.5',
          title: 'Unstetigkeit der Signumfunktion per ε-δ-Kriterium',
          content: String.raw`Wir widerlegen die Stetigkeit von $\operatorname{sgn} : \mathbb{R} \to \mathbb{R}$ in $x_0 = 0$ mittels der Negation des $\varepsilon$-$\delta$-Kriteriums:

Wähle $\varepsilon = \frac{1}{2}$. Sei $\delta > 0$ beliebig und $x \in (0, \delta)$. Dann gilt $|x - x_0| = x < \delta$ und
$$|f(x) - f(x_0)| = |1 - 0| = 1 > \frac{1}{2} = \varepsilon.$$
Es existiert also kein passendes $\delta > 0$ für $\varepsilon = \frac{1}{2}$.`,
          scriptPage: '56',
          labId: 'continuity-epsilon-delta',
          tags: ['Beispiel', 'Unstetigkeit'],
        },
        {
          id: 'b5-2-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Quantorenreihenfolge bei ε-δ',
          content: String.raw`$\delta$ darf von $\varepsilon$ und $x_0$ abhängen, **aber niemals von $x$**! Außerdem ist die Negation von $\forall \varepsilon > 0 \; \exists \delta > 0 \; \forall x \in D : (|x - x_0| < \delta \implies |f(x) - f(x_0)| < \varepsilon)$:
$$\exists \varepsilon > 0 \; \forall \delta > 0 \; \exists x \in D : |x - x_0| < \delta \text{ und } |f(x) - f(x_0)| \geq \varepsilon.$$`,
          scriptPage: '54',
          tags: ['Klausurfalle', 'Negation'],
        },
      ],
    },
    {
      id: '5.3',
      chapterId: 5,
      title: 'Rechenregeln für stetige Funktionen',
      pageRange: '57–59',
      summary: String.raw`Summen, Differenzen, Produkte, Quotienten und Verkettungen stetiger Funktionen sind wieder stetig. Daraus folgt sofort die Stetigkeit aller Polynome, rationaler Funktionen und der Tangensfunktion auf ihrem jeweiligen Definitionsbereich.`,
      learningGoals: [
        String.raw`Die Rechenregeln für stetige Funktionen (Satz 5.3.1) und den Verkettungssatz (Satz 5.3.5) sicher anwenden.`,
        String.raw`Die Stetigkeit von Polynomen und rationalen Funktionen begründen können.`,
        String.raw`Verstehen, warum Definitionslücken (z. B. bei $\tan x$ an $\pm \frac{\pi}{2}$) keine Unstetigkeitsstellen sind.`,
      ],
      keyConcepts: [
        { id: 'c5-3-rechenregeln', label: 'Summe, Differenz, Produkt, Quotient' },
        { id: 'c5-3-polynome', label: 'Stetigkeit von Polynomen & rat. Funktionen' },
        { id: 'c5-3-tangens', label: 'Tangensfunktion & Definitionslücken' },
        { id: 'c5-3-verkettung', label: 'Verkettung stetiger Funktionen' },
      ],
      estimatedMinutes: 25,
      blocks: [
        {
          id: 'b5-3-1',
          type: 'theorem',
          number: '5.3.1',
          title: 'Rechenregeln für stetige Funktionen',
          content: String.raw`Sind die Funktionen $f, g : D \subseteq \mathbb{R} \to \mathbb{R}$ stetig in $x_0 \in D$, so sind auch die folgenden Funktionen wieder stetig in $x_0$:
$$\begin{aligned}
f + g : D \to \mathbb{R} &\quad \text{mit } (f+g)(x) = f(x) + g(x), \\
f - g : D \to \mathbb{R} &\quad \text{mit } (f-g)(x) = f(x) - g(x), \\
f \cdot g : D \to \mathbb{R} &\quad \text{mit } (f \cdot g)(x) = f(x) \cdot g(x), \\
\frac{f}{g} : \widehat{D} \to \mathbb{R} &\quad \text{mit } \left(\frac{f}{g}\right)(x) = \frac{f(x)}{g(x)},
\end{aligned}$$
wobei in der letzten Zeile $g(x_0) \neq 0$ und $\widehat{D} = \{x \in D \mid g(x) \neq 0\}$ ist.`,
          proof: String.raw`Die Aussagen folgen mit dem Folgenkriterium aus den Rechenregeln für konvergente Folgen. Exemplarisch für $f + g$: Sei $(x_n)$ eine Folge in $D$ mit $\lim_{n \to \infty} x_n = x_0$. Da $f$ und $g$ in $x_0$ stetig sind, gilt $\lim_{n \to \infty} f(x_n) = f(x_0)$ und $\lim_{n \to \infty} g(x_n) = g(x_0)$. Somit folgt:
$$\lim_{n \to \infty} (f+g)(x_n) = \lim_{n \to \infty}(f(x_n) + g(x_n)) = \lim_{n \to \infty} f(x_n) + \lim_{n \to \infty} g(x_n) = f(x_0) + g(x_0) = (f+g)(x_0).$$`,
          scriptPage: '57',
          tags: ['Satz', 'Beweis', 'Rechenregeln'],
        },
        {
          id: 'b5-3-2',
          type: 'corollary',
          number: '5.3.2',
          title: 'Polynome und rationale Funktionen',
          content: String.raw`- Jedes Polynom $f : \mathbb{R} \to \mathbb{R}$, $f(x) = a_n x^n + \cdots + a_1 x + a_0$, ist stetig.
- Für alle Polynome $f, g : \mathbb{R} \to \mathbb{R}$ ist auch die rationale Funktion $\frac{f}{g}$ stetig auf $\mathbb{R} \setminus \{x \in \mathbb{R} \mid g(x) = 0\}$.`,
          scriptPage: '57',
          tags: ['Folgerung', 'Polynome'],
        },
        {
          id: 'b5-3-3',
          type: 'remark',
          number: '5.3.3',
          title: 'Stetigkeit weiterer elementarer Funktionen',
          content: String.raw`In Kapitel 6 wird nachgewiesen, dass auch die folgenden Funktionen an jeder Stelle ihres Definitionsbereichs stetig sind:
- Exponentialfunktion $\exp(x)$ und allgemeiner $a^x$ ($a > 0$),
- Logarithmusfunktion $\log(x)$ (natürlicher Logarithmus) und allgemeiner $\log_a(x)$ ($a > 0$, $a \neq 1$),
- Potenzfunktionen $x^b$ ($b \in \mathbb{R}$), trigonometrische Funktionen $\sin(x)$, $\cos(x)$ u. a.`,
          scriptPage: '57',
          tags: ['Bemerkung', 'Elementarfunktionen'],
        },
        {
          id: 'b5-3-4',
          type: 'example',
          number: '5.3.4',
          title: 'Tangensfunktion',
          content: String.raw`Die Tangensfunktion $\tan : D \to \mathbb{R}$, $x \mapsto \tan(x) = \frac{\sin x}{\cos x}$, ist stetig auf ihrem gesamten Definitionsbereich
$$D = \{x \in \mathbb{R} \mid \cos x \neq 0\} = \mathbb{R} \setminus \left\{\pm\frac{\pi}{2}, \pm\frac{3\pi}{2}, \pm\frac{5\pi}{2}, \ldots\right\}.$$`,
          scriptPage: '58',
          tags: ['Beispiel', 'Trigonometrie'],
        },
        {
          id: 'b5-3-pitfall',
          type: 'pitfall',
          title: 'Klausurfalle: Definitionslücken sind keine Unstetigkeitsstellen!',
          content: String.raw`Bei $\tan(x)$ sind die Stellen $\pm\frac{\pi}{2}, \pm\frac{3\pi}{2}, \ldots$ **keine Unstetigkeitsstellen**, denn Stetigkeit bezieht sich ausschließlich auf Punkte des Definitionsbereichs $D$. Auch $\frac{1}{x}$ ist auf ganz $\mathbb{R} \setminus \{0\}$ stetig — obwohl man ihren Graphen nicht in einem Zug zeichnen kann!`,
          scriptPage: '58',
          tags: ['Klausurfalle', 'Definitionsbereich'],
        },
        {
          id: 'b5-3-5',
          type: 'theorem',
          number: '5.3.5',
          title: 'Verkettung stetiger Funktionen',
          content: String.raw`Es seien $D, E \subseteq \mathbb{R}$, $x_0 \in D$ und $f : D \to \mathbb{R}$, $g : E \to \mathbb{R}$ Funktionen mit $f(D) \subseteq E$. Ist $f$ stetig in $x_0$ und $g$ stetig in $f(x_0)$, dann ist auch die Hintereinanderausführung
$$g \circ f : D \to \mathbb{R} \quad \text{mit } (g \circ f)(x) = g(f(x))$$
wieder stetig in $x_0$.`,
          proof: String.raw`Sei $(x_n)$ eine beliebige konvergente Folge in $D$ mit $\lim_{n \to \infty} x_n = x_0$.
- Da $f$ in $x_0$ stetig ist, folgt $\lim_{n \to \infty} f(x_n) = f(x_0)$.
- Somit ist $(f(x_n))$ eine konvergente Folge in $E$ mit Grenzwert $f(x_0)$.
- Da $g$ in $f(x_0)$ stetig ist, folgt $\lim_{n \to \infty} g(f(x_n)) = g(f(x_0))$.`,
          scriptPage: '58',
          tags: ['Satz', 'Beweis', 'Komposition'],
        },
        {
          id: 'b5-3-6',
          type: 'example',
          number: '5.3.6',
          title: 'Stetigkeit von exp(-x²)',
          content: String.raw`Die Funktionen $f(x) := -x^2$ und $g(x) := \exp(x)$ sind stetig auf ganz $\mathbb{R}$. Nach Satz 5.3.5 ist daher auch die Verkettung
$$g(f(x)) = \exp(-x^2)$$
stetig auf ganz $\mathbb{R}$.`,
          scriptPage: '58–59',
          tags: ['Beispiel', 'Verkettung'],
        },
      ],
    },
    {
      id: '5.4',
      chapterId: 5,
      title: 'Grenzwerte von Funktionen',
      pageRange: '59–63',
      summary: String.raw`Verallgemeinerung des Grenzwertbegriffs von Folgen auf reelle Funktionen in Häufungspunkten (inkl. ±∞), sowohl über Folgen als auch über das ε-δ-Kriterium, samt Grenzwertkriterium für Stetigkeit und Rechenregeln.`,
      learningGoals: [
        String.raw`Häufungspunkte und isolierte Punkte einer Menge $D \subseteq \mathbb{R}$ sicher bestimmen.`,
        String.raw`Funktionsgrenzwerte in Häufungspunkten (auch an Definitionslücken und für $x \to \pm\infty$) berechnen.`,
        String.raw`Das Grenzwertkriterium für Stetigkeit (Satz 5.4.8) und das $\varepsilon$-$\delta$-Kriterium für Grenzwerte anwenden.`,
        String.raw`Die Grenzwerte $\lim_{x \to \infty} \exp(x) = \infty$ und $\lim_{x \to -\infty} \exp(x) = 0$ begründen.`,
      ],
      keyConcepts: [
        { id: 'c5-4-haeu', label: 'Häufungspunkt & isolierter Punkt' },
        { id: 'c5-4-def-limes', label: 'Funktionsgrenzwert (D \\ {x₀})' },
        { id: 'c5-4-gw-kriterium', label: 'Grenzwertkriterium für Stetigkeit' },
        { id: 'c5-4-eps-delta', label: 'ε-δ-Kriterium für Grenzwerte' },
        { id: 'c5-4-rechenregeln', label: 'Rechenregeln & Vertauschen mit stet. Funktion' },
      ],
      estimatedMinutes: 45,
      blocks: [
        {
          id: 'b5-4-1',
          type: 'definition',
          number: '5.4.1',
          title: 'Häufungspunkt und isolierter Punkt',
          content: String.raw`Sei $D \subseteq \mathbb{R}$.

- Ein Punkt $x_0 \in \overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, \infty\}$ heißt **Häufungspunkt von $D$**, falls es eine Folge $(x_n)$ in $D \setminus \{x_0\}$ gibt mit $\lim_{n \to \infty} x_n = x_0$.
- Ein Punkt $x_0 \in D$, der kein Häufungspunkt von $D$ ist, heißt **isolierter Punkt von $D$**.`,
          scriptPage: '59',
          tags: ['Definition', 'Topologie'],
        },
        {
          id: 'b5-4-2',
          type: 'example',
          number: '5.4.2',
          title: 'Häufungspunkte und isolierte Punkte einer Menge',
          content: String.raw`Sei $D := (0, 1] \cup \{2\} \cup [3, \infty)$.
- Alle $x_0 \in (0, 1]$ sind Häufungspunkte (z. B. mit $x_n = x_0(1 - \frac{1}{n+1})$). Ebenso alle $x_0 \in [3, \infty)$.
- $x_0 = 0$ ist ein Häufungspunkt von $D$ (mit $x_n = \frac{1}{n}$), obwohl $0 \notin D$!
- $x_0 = \infty$ ist ein Häufungspunkt von $D$ (mit $x_n = n + 3$).
- $x_0 = 2$ ist ein **isolierter Punkt** von $D$.`,
          scriptPage: '59',
          tags: ['Beispiel'],
        },
        {
          id: 'b5-4-3',
          type: 'theorem',
          number: '5.4.3',
          title: 'Charakterisierung von Häufungspunkten',
          content: String.raw`Sei $D \subseteq \mathbb{R}$ und $x_0 \in \overline{\mathbb{R}}$. Dann ist $x_0$ genau dann ein Häufungspunkt von $D$, wenn es zu jedem $\varepsilon > 0$ ein $x \in D \setminus \{x_0\}$ gibt mit $x \in U_\varepsilon(x_0)$.

Anschaulich enthält jede $\varepsilon$-Umgebung eines Häufungspunktes $x_0 \in \mathbb{R}$ einen von $x_0$ verschiedenen Punkt (und damit sogar unendlich viele) aus $D$. Ein Punkt $x_0 \in D$ ist genau dann isoliert, wenn es eine $\varepsilon$-Umgebung um $x_0$ gibt, die außer $x_0$ keinen Punkt aus $D$ enthält.`,
          scriptPage: '60',
          tags: ['Satz', 'Charakterisierung'],
        },
        {
          id: 'b5-4-4',
          type: 'definition',
          number: '5.4.4',
          title: 'Grenzwert einer Funktion (Folgenkriterium)',
          content: String.raw`Sei $x_0 \in \overline{\mathbb{R}}$ ein Häufungspunkt von $D \subseteq \mathbb{R}$. Die Funktion $f : D \to \mathbb{R}$ hat bei $x_0$ (oder für $x$ gegen $x_0$) den **Grenzwert $a \in \overline{\mathbb{R}}$**, geschrieben
$$\lim_{x \to x_0} f(x) = a \quad \text{oder} \quad f(x) \to a \text{ für } x \to x_0,$$
wenn für alle Folgen $(x_n)$ in $D \setminus \{x_0\}$ gilt:
$$\lim_{n \to \infty} x_n = x_0 \implies \lim_{n \to \infty} f(x_n) = a.$$`,
          scriptPage: '60',
          tags: ['Definition', 'Grenzwert', 'Klausurrelevant'],
        },
        {
          id: 'b5-4-5',
          type: 'remark',
          number: '5.4.5',
          title: 'Unabhängigkeit von f(x₀) und uneigentliche Grenzwerte',
          content: String.raw`- Die Existenz und Größe von $\lim_{x \to x_0} f(x)$ hat **nichts** damit zu tun, ob oder wie $f$ in $x_0$ definiert ist (weil $x_n \in D \setminus \{x_0\}$ gefordert wird).
- *Vorsicht:* Manche Lehrbücher verwenden einen „neueren Grenzwertbegriff“, der $x_n = x_0$ zulässt.
- In den Fällen $\lim_{x \to x_0} f(x) = \pm\infty$ spricht man von *uneigentlichen Grenzwerten*, sonst von *eigentlichen* (endlichen) Grenzwerten.`,
          scriptPage: '60',
          tags: ['Bemerkung', 'Notation'],
        },
        {
          id: 'b5-4-6',
          type: 'example',
          number: '5.4.6–5.4.7',
          title: 'Grenzwert an einer regulären Stelle und an einer Definitionslücke',
          content: String.raw`- **5.4.6:** Für $D = \mathbb{R}$ und $f(x) = x + 1$ gilt $\lim_{x \to 1} f(x) = 2$, denn aus $x_n \to 1$ folgt $x_n + 1 \to 1 + 1 = 2$.
- **5.4.7:** Für $D = \mathbb{R} \setminus \{1\}$ und $f(x) = \frac{x^2 - 1}{x - 1}$ gilt für alle $x \in D$:
$$f(x) = \frac{(x - 1)(x + 1)}{x - 1} = x + 1.$$
Daher gilt ebenfalls $\lim_{x \to 1} f(x) = 2$, obwohl $f$ in $x = 1$ gar nicht definiert ist.`,
          scriptPage: '60–61',
          tags: ['Beispiel', 'Definitionslücke'],
        },
        {
          id: 'b5-4-8',
          type: 'theorem',
          number: '5.4.8',
          title: 'Grenzwertkriterium für die Stetigkeit',
          content: String.raw`Eine Funktion $f : D \subseteq \mathbb{R} \to \mathbb{R}$ ist genau dann **stetig in $x_0 \in D$**, wenn gilt:

Entweder ist $x_0$ ein isolierter Punkt von $D$, oder $x_0$ ist ein Häufungspunkt von $D$ und
$$\lim_{x \to x_0} f(x) = f(x_0).$$
*Merke:* Den Grenzwert einer stetigen Funktion berechnet man durch einfaches Einsetzen!`,
          scriptPage: '61',
          tags: ['Satz', 'Stetigkeit', 'Klausurrelevant'],
        },
        {
          id: 'b5-4-9',
          type: 'remark',
          number: '5.4.9',
          title: 'Isolierte Punkte sind automatisch stetig',
          content: String.raw`- Ist $x_0$ ein isolierter Punkt von $D$, so ist $f$ **automatisch stetig in $x_0$** (z. B. ist jede Funktion $f : \mathbb{Z} \to \mathbb{R}$ stetig!).
- Ist $x_0$ ein Häufungspunkt von $D$, so ist $f$ genau dann stetig in $x_0$, wenn $\lim_{x \to x_0} f(x)$ existiert und gleich $f(x_0)$ ist.`,
          scriptPage: '61',
          tags: ['Bemerkung', 'Sonderfall'],
        },
        {
          id: 'b5-4-10',
          type: 'theorem',
          number: '5.4.10',
          title: 'ε-δ-Kriterium für Funktionsgrenzwerte',
          content: String.raw`Sei $f : D \subseteq \mathbb{R} \to \mathbb{R}$ eine Funktion, $x_0 \in \mathbb{R}$ ein Häufungspunkt von $D$ und $a \in \mathbb{R}$. Dann sind äquivalent:
1. $\lim_{x \to x_0} f(x) = a$.
2. Für alle $\varepsilon > 0$ gibt es ein $\delta > 0$, so dass für alle $x \in D \setminus \{x_0\}$ gilt:
$$|x - x_0| < \delta \implies |f(x) - a| < \varepsilon.$$`,
          scriptPage: '61',
          tags: ['Satz', 'ε-δ'],
        },
        {
          id: 'b5-4-11',
          type: 'remark',
          number: '5.4.11',
          title: 'Uneigentliche Fälle im ε-δ-Kriterium',
          content: String.raw`Das $\varepsilon$-$\delta$-Kriterium lässt sich auf $x_0 = \pm\infty$ oder $a = \pm\infty$ ausdehnen. Zum Beispiel bedeutet $\lim_{x \to x_0} f(x) = \infty$ (für $x_0 \in \mathbb{R}$):

Für alle $C > 0$ gibt es ein $\delta > 0$, so dass für alle $x \in D \setminus \{x_0\}$ gilt:
$$|x - x_0| < \delta \implies f(x) > C.$$`,
          scriptPage: '61',
          tags: ['Bemerkung', 'Uneigentlich'],
        },
        {
          id: 'b5-4-12',
          type: 'example',
          number: '5.4.12',
          title: 'Nachweis von lim_{x→1} 2x = 2 per ε-δ',
          content: String.raw`Sei $\varepsilon > 0$. Gesucht ist ein $\delta > 0$ mit $|x - 1| < \delta \implies |2x - 2| < \varepsilon$. Wegen $|2x - 2| = 2|x - 1|$ wählen wir $\delta := \frac{\varepsilon}{2}$. Dann folgt aus $|x - 1| < \delta$ sofort $|2x - 2| = 2|x - 1| < 2\delta = \varepsilon$.`,
          scriptPage: '61–62',
          tags: ['Beispiel', 'ε-δ'],
        },
        {
          id: 'b5-4-13',
          type: 'theorem',
          number: '5.4.13',
          title: 'Limes erhält Rechenoperationen',
          content: String.raw`Es seien $D \subseteq \mathbb{R}$, $f, g : D \to \mathbb{R}$ Funktionen und $x_0 \in \overline{\mathbb{R}}$ ein Häufungspunkt von $D$. Es gelte $\lim_{x \to x_0} f(x) = a$ und $\lim_{x \to x_0} g(x) = b$ mit $a, b \in \overline{\mathbb{R}}$. Dann gilt:
1. $\lim_{x \to x_0} (f(x) + g(x)) = a + b$,
2. $\lim_{x \to x_0} (f(x) - g(x)) = a - b$,
3. $\lim_{x \to x_0} (f(x) \cdot g(x)) = a \cdot b$,
4. $\lim_{x \to x_0} \frac{f(x)}{g(x)} = \frac{a}{b}$ für $g(x) \neq 0$ ($x \in D$) und $b \neq 0$,

falls die rechten Seiten im Sinne der Operationen auf $\overline{\mathbb{R}}$ definiert sind.

*(Bemerkung 5.4.14:)* Auch „Limes erhält Anordnung“ und der „Einschnürungssatz“ übertragen sich von Folgen auf Funktionen.`,
          scriptPage: '62',
          tags: ['Satz', 'Rechenregeln'],
        },
        {
          id: 'b5-4-15',
          type: 'theorem',
          number: '5.4.15',
          title: 'Funktionsgrenzwert und stetige Funktion',
          content: String.raw`Es seien $D, E \subseteq \mathbb{R}$, $f : D \to \mathbb{R}$, $g : E \to \mathbb{R}$, $f(D) \subseteq E$, $x_0 \in \overline{\mathbb{R}}$ ein Häufungspunkt von $D$ und $y_0 \in E$ ein Häufungspunkt von $E$. Weiter sei $\lim_{x \to x_0} f(x) = y_0$ und $g$ stetig in $y_0$. Dann gilt:
$$\lim_{x \to x_0} g(f(x)) = g(y_0).$$
*(Folgerung 5.4.16 — Vertauschen von Limes und stetiger Funktion:)*
$$\lim_{x \to x_0} g(f(x)) = g\!\left(\lim_{x \to x_0} f(x)\right).$$`,
          scriptPage: '62',
          tags: ['Satz', 'Folgerung', 'Komposition'],
        },
        {
          id: 'b5-4-17',
          type: 'example',
          number: '5.4.17–5.4.19',
          title: 'Rechenbeispiele für Funktionsgrenzwerte',
          content: String.raw`- **5.4.17 (Einsetzen):** $\lim_{x \to 3}(x^2 + 2x + 1) = 16$ und $\lim_{x \to -1} \sin(x + 1) = \sin 0 = 0$.
- **5.4.18 (Ausklammern für $x \to \infty$):**
$$\lim_{x \to \infty} \frac{-2x^3 + 3x + 2}{x^2 - 5x} = \lim_{x \to \infty} \frac{x\!\left(-2 + \frac{3}{x^2} + \frac{2}{x^3}\right)}{1 - \frac{5}{x}} = \frac{\infty \cdot (-2)}{1} = -\infty.$$
- **5.4.19 (Exponentialfunktion):** Aus $\exp(x) \geq 1 + x$ für alle $x \in \mathbb{R}$ folgt $\lim_{x \to \infty} \exp(x) = \infty$. Aus $0 < \exp(x) \leq \frac{1}{1 - x}$ für $x < 1$ folgt mit dem Einschnürungssatz $\lim_{x \to -\infty} \exp(x) = 0$.`,
          scriptPage: '63',
          tags: ['Beispiel', 'Exponentialfunktion'],
        },
      ],
    },
    {
      id: '5.5',
      chapterId: 5,
      title: 'Einseitige Grenzwerte und Stetigkeit',
      pageRange: '63–65',
      summary: String.raw`Rechts- und linksseitige Grenzwerte über Einschränkungen des Definitionsbereichs, die Äquivalenz zur Existenz des beidseitigen Grenzwerts und die Klassifikation von Unstetigkeitsstellen.`,
      learningGoals: [
        String.raw`Rechtsseitige ($\lim_{x \to x_0^+}$) und linksseitige ($\lim_{x \to x_0^-}$) Grenzwerte über Restriktionen definieren und berechnen.`,
        String.raw`Satz 5.5.4 anwenden, um Nichtexistenz eines Grenzwerts nachzuweisen (z. B. bei Sprungstellen).`,
        String.raw`Die vier Typen von Unstetigkeitsstellen (hebbar, Sprungstelle, Polstelle, kein einseitiger Grenzwert) sicher klassifizieren.`,
      ],
      keyConcepts: [
        { id: 'c5-5-restriktion', label: 'Einschränkung (Restriktion) f|_A' },
        { id: 'c5-5-einseitig', label: 'Rechts- und linksseitiger Grenzwert' },
        { id: 'c5-5-existenz', label: 'Beidseitiger GW = beide einseitige gleich' },
        { id: 'c5-5-klassifikation', label: 'Typen von Unstetigkeitsstellen' },
      ],
      estimatedMinutes: 30,
      blocks: [
        {
          id: 'b5-5-1',
          type: 'definition',
          number: '5.5.1',
          title: 'Einschränkung (Restriktion) einer Funktion',
          content: String.raw`Es sei $f : X \to Y$ eine beliebige Funktion und $A \subseteq X$. Die **Einschränkung** (oder *Restriktion*) $f|_A$ von $f$ auf $A$ entsteht aus $f$ durch Verkleinerung des Definitionsbereichs von $X$ auf $A$, formal $f|_A = f \cap (A \times Y)$.`,
          scriptPage: '63',
          tags: ['Definition'],
        },
        {
          id: 'b5-5-2',
          type: 'definition',
          number: '5.5.2',
          title: 'Rechtsseitiger und linksseitiger Grenzwert',
          content: String.raw`Sei $D \subseteq \mathbb{R}$, $f : D \to \mathbb{R}$, $a \in \overline{\mathbb{R}}$ sowie $D^+ := D \cap [x_0, \infty)$ und $D^- := D \cap (-\infty, x_0]$.

- Ist $x_0 \in \mathbb{R}$ ein Häufungspunkt von $D^+$ und existiert $a = \lim_{x \to x_0} f|_{D^+}(x)$, so heißt $a$ der **rechtsseitige Grenzwert** von $f$ bei $x_0$, geschrieben $a = \lim_{x \to x_0^+} f(x)$.
- Ist $x_0 \in \mathbb{R}$ ein Häufungspunkt von $D^-$ und existiert $a = \lim_{x \to x_0} f|_{D^-}(x)$, so heißt $a$ der **linksseitige Grenzwert** von $f$ bei $x_0$, geschrieben $a = \lim_{x \to x_0^-} f(x)$.`,
          scriptPage: '63',
          tags: ['Definition', 'Einseitige Grenzwerte'],
        },
        {
          id: 'b5-5-3',
          type: 'example',
          number: '5.5.3',
          title: 'Einseitige Grenzwerte einer abschnittsweise definierten Funktion',
          content: String.raw`Für $f : \mathbb{R} \to \mathbb{R}$ mit
$$f(x) = \begin{cases} x^2 + 1 & \text{für } x > 0, \\ 0 & \text{für } x = 0, \\ x - 1 & \text{für } x < 0 \end{cases}$$
gilt:
$$\lim_{x \to 0^+} f(x) = \lim_{x \to 0} (x^2 + 1) = 1 \quad \text{und} \quad \lim_{x \to 0^-} f(x) = \lim_{x \to 0} (x - 1) = -1.$$`,
          scriptPage: '64',
          tags: ['Beispiel'],
        },
        {
          id: 'b5-5-4',
          type: 'theorem',
          number: '5.5.4',
          title: 'Existenz des Grenzwerts über einseitige Grenzwerte',
          content: String.raw`Sei $D \subseteq \mathbb{R}$, $f : D \to \mathbb{R}$ und $a \in \overline{\mathbb{R}}$. Ist $x_0 \in \mathbb{R}$ Häufungspunkt sowohl von $D \cap [x_0, \infty)$ als auch von $D \cap (-\infty, x_0]$, so sind äquivalent:
1. $\lim_{x \to x_0} f(x) = a$.
2. $\lim_{x \to x_0^+} f(x) = \lim_{x \to x_0^-} f(x) = a$.`,
          scriptPage: '64',
          tags: ['Satz', 'Klausurrelevant'],
        },
        {
          id: 'b5-5-5',
          type: 'example',
          number: '5.5.5',
          title: 'Nichtexistenz von lim_{x→0} sgn(x)',
          content: String.raw`Der Grenzwert $\lim_{x \to 0} \operatorname{sgn}(x)$ existiert **nicht**, denn
$$\lim_{x \to 0^-} \operatorname{sgn}(x) = -1 \neq 1 = \lim_{x \to 0^+} \operatorname{sgn}(x).$$`,
          scriptPage: '64',
          labId: 'continuity-epsilon-delta',
          tags: ['Beispiel', 'Sprungstelle'],
        },
        {
          id: 'b5-5-6',
          type: 'corollary',
          number: '5.5.6',
          title: 'Stetigkeit und einseitige Grenzwerte',
          content: String.raw`Sei $f : D \subseteq \mathbb{R} \to \mathbb{R}$ und $x_0 \in D$ Häufungspunkt von $D \cap [x_0, \infty)$ und $D \cap (-\infty, x_0]$. Die Funktion $f$ ist genau dann **stetig in $x_0$**, wenn beide einseitigen Grenzwerte $\lim_{x \to x_0^+} f(x)$ und $\lim_{x \to x_0^-} f(x)$ existieren und **identisch mit $f(x_0)$** sind.`,
          scriptPage: '64–65',
          tags: ['Folgerung', 'Stetigkeit', 'Klausurrelevant'],
        },
        {
          id: 'b5-5-pitfall',
          type: 'pitfall',
          title: 'Klassifikation der Unstetigkeitsstellen (Klausurstandard)',
          content: String.raw`Für die Unstetigkeit von $f$ in $x_0$ (als beidseitigem Häufungspunkt) gibt es vier Möglichkeiten:

1. **Hebbare Unstetigkeitsstelle:** Beide einseitigen Grenzwerte existieren, sind endlich und *gleich*, weichen aber von $f(x_0)$ ab. (Durch Neufestlegung von $f(x_0)$ behebbar.)
2. **Sprungstelle:** Beide einseitigen Grenzwerte existieren und sind endlich, aber *verschieden* (z. B. $\operatorname{sgn}(x)$ bei $0$).
3. **Polstelle:** Beide einseitigen Grenzwerte existieren, aber mindestens einer nur im uneigentlichen Sinne ($\pm\infty$).
4. **Wesentliche Unstetigkeit / sonstige:** Mindestens einer der beiden einseitigen Grenzwerte existiert weder eigentlich noch uneigentlich (z. B. $\sin(1/x)$ bei $0$).`,
          scriptPage: '65',
          tags: ['Klausurfalle', 'Klassifikation'],
        },
      ],
    },
  ],
};
