import type { Flashcard } from '../../types/curriculum';

export const f05_08: Flashcard[] = [
  // =========================================================================
  // Kapitel 5: Stetigkeit und Grenzwerte I (10 Karten)
  // =========================================================================
  {
    id: 'f5-1',
    chapterId: 5,
    sectionId: '5.1',
    category: 'definition',
    front: String.raw`Wie ist die **Stetigkeit** von $f : D \subseteq \mathbb{R} \to \mathbb{R}$ in $x_0 \in D$ über das *Folgenkriterium* definiert?`,
    back: String.raw`Für **alle** Folgen $(x_n)$ in $D$ gilt:
$$\lim_{n \to \infty} x_n = x_0 \implies \lim_{n \to \infty} f(x_n) = f(x_0).$$`,
    scriptRef: 'Def. 5.1.3 (S. 51)',
  },
  {
    id: 'f5-2',
    chapterId: 5,
    sectionId: '5.1',
    category: 'pitfall',
    front: String.raw`Wie widerlegt man Stetigkeit in $x_0$ am schnellsten mit dem Folgenkriterium?`,
    back: String.raw`Es genügt eine **einzige Folge** $(x_n)$ in $D$ mit $x_n \to x_0$, für die $(f(x_n))$ **nicht** gegen $f(x_0)$ konvergiert (z. B. $x_n = \frac{1}{n}$ bei $\operatorname{sgn}(x)$ in $x_0 = 0$).`,
    scriptRef: 'Bem. 5.1.5 / Bsp. 5.1.9',
  },
  {
    id: 'f5-3',
    chapterId: 5,
    sectionId: '5.2',
    category: 'theorem',
    front: String.raw`Wie lautet das **$\varepsilon$-$\delta$-Kriterium** für die Stetigkeit von $f : D \subseteq \mathbb{R} \to \mathbb{R}$ in $x_0 \in D$?`,
    back: String.raw`$$\forall \varepsilon > 0 \; \exists \delta > 0 \; \forall x \in D : |x - x_0| < \delta \implies |f(x) - f(x_0)| < \varepsilon.$$
Merke: Erst $\varepsilon$ vorgeben, dann $\delta$ (darf von $f, x_0, \varepsilon$, aber nicht von $x$ abhängen) wählen!`,
    scriptRef: 'Satz 5.2.1 (S. 53)',
  },
  {
    id: 'f5-4',
    chapterId: 5,
    sectionId: '5.2',
    category: 'proof-idea',
    front: String.raw`Wie beweist man „Folgenkriterium $\implies$ $\varepsilon$-$\delta$-Kriterium“ (Satz 5.2.1)?`,
    back: String.raw`**Widerspruchsbeweis:** Nimm an, es gibt $\varepsilon > 0$, sodass zu *jedem* $\delta > 0$ ein $x \in D$ mit $|x - x_0| < \delta$ und $|f(x) - f(x_0)| \geq \varepsilon$ existiert. Setze $\delta_n := \frac{1}{n}$ $\implies$ man erhält eine Folge $x_n \to x_0$ mit $|f(x_n) - f(x_0)| \geq \varepsilon$, also $f(x_n) \not\to f(x_0)$. Widerspruch!`,
    scriptRef: 'Satz 5.2.1 (S. 54)',
  },
  {
    id: 'f5-5',
    chapterId: 5,
    sectionId: '5.2',
    category: 'formula',
    front: String.raw`Wie lautet die **umgekehrte Dreiecksungleichung** (verwendet im Stetigkeitsbeweis von $|x|$)?`,
    back: String.raw`$$\bigl||x| - |y|\bigr| \leq |x - y| \quad \text{für alle } x, y \in \mathbb{R}.$$
Damit wählt man im $\varepsilon$-$\delta$-Beweis für $f(x) = |x|$ einfach $\delta := \varepsilon$.`,
    scriptRef: 'Beispiel 5.2.4 (S. 56)',
  },
  {
    id: 'f5-6',
    chapterId: 5,
    sectionId: '5.3',
    category: 'pitfall',
    front: String.raw`Sind die Stellen $\pm \frac{\pi}{2}, \pm \frac{3\pi}{2}, \ldots$ **Unstetigkeitsstellen** der Tangensfunktion $\tan(x)$?`,
    back: String.raw`**Nein!** Sie liegen gar nicht im Definitionsbereich $D = \{x \in \mathbb{R} \mid \cos x \neq 0\}$. Stetigkeit bezieht sich nur auf Punkte in $D$; daher ist $\tan$ auf ganz $D$ stetig.`,
    scriptRef: 'Beispiel 5.3.4 (S. 58)',
  },
  {
    id: 'f5-7',
    chapterId: 5,
    sectionId: '5.4',
    category: 'definition',
    front: String.raw`Was ist ein **Häufungspunkt** $x_0 \in \overline{\mathbb{R}}$ und was ist ein **isolierter Punkt** einer Menge $D \subseteq \mathbb{R}$?`,
    back: String.raw`- **Häufungspunkt:** Es existiert eine Folge $(x_n)$ in $D \setminus \{x_0\}$ mit $x_n \to x_0$. (Äquivalent: Jede $\varepsilon$-Umgebung enthält ein $x \in D \setminus \{x_0\}$.)
- **Isolierter Punkt:** Ein Punkt $x_0 \in D$, der *kein* Häufungspunkt von $D$ ist.`,
    scriptRef: 'Def. 5.4.1 / Satz 5.4.3',
  },
  {
    id: 'f5-8',
    chapterId: 5,
    sectionId: '5.4',
    category: 'theorem',
    front: String.raw`Wie lautet das **Grenzwertkriterium für die Stetigkeit** von $f : D \subseteq \mathbb{R} \to \mathbb{R}$ in $x_0 \in D$?`,
    back: String.raw`Entweder ist $x_0$ ein **isolierter Punkt** von $D$ (dann automatisch stetig!), oder $x_0$ ist ein Häufungspunkt von $D$ und
$$\lim_{x \to x_0} f(x) = f(x_0).$$`,
    scriptRef: 'Satz 5.4.8 (S. 61)',
  },
  {
    id: 'f5-9',
    chapterId: 5,
    sectionId: '5.4',
    category: 'example',
    front: String.raw`Wie beweist man $\lim_{x \to -\infty} \exp(x) = 0$ und $\lim_{x \to \infty} \exp(x) = \infty$?`,
    back: String.raw`- Für $x \to \infty$: Aus $\exp(x) \geq 1 + x$ folgt mit „Limes erhält Anordnung“ $\lim_{x \to \infty} \exp(x) = \infty$.
- Für $x \to -\infty$: Aus $0 < \exp(x) \leq \frac{1}{1 - x}$ (für $x < 1$) folgt mit dem Einschnürungssatz $\lim_{x \to -\infty} \exp(x) = 0$.`,
    scriptRef: 'Beispiel 5.4.19 (S. 63)',
  },
  {
    id: 'f5-10',
    chapterId: 5,
    sectionId: '5.5',
    category: 'definition',
    front: String.raw`Welche vier Typen von **Unstetigkeitsstellen** unterscheidet das Skript?`,
    back: String.raw`1. **Hebbar:** Beide einseitigen GW existieren, sind endlich und gleich, aber $\neq f(x_0)$.
2. **Sprungstelle:** Beide einseitigen GW endlich, aber verschieden.
3. **Polstelle:** Beide existieren, mindestens einer ist $\pm\infty$.
4. **Sonstige:** Mindestens ein einseitiger GW existiert weder eigentlich noch uneigentlich.`,
    scriptRef: 'Abschnitt 5.5 (S. 65)',
  },

  // =========================================================================
  // Kapitel 6: Stetigkeit und Grenzwerte II (10 Karten)
  // =========================================================================
  {
    id: 'f6-1',
    chapterId: 6,
    sectionId: '6.1',
    category: 'theorem',
    front: String.raw`Was besagt der **Nullstellensatz** (Satz 6.1.1)?`,
    back: String.raw`Sei $a < b$ und $f : [a, b] \to \mathbb{R}$ **stetig** mit $f(a) \cdot f(b) < 0$. Dann existiert mindestens ein $x \in (a, b)$ mit $f(x) = 0$.`,
    scriptRef: 'Satz 6.1.1 (S. 66)',
  },
  {
    id: 'f6-2',
    chapterId: 6,
    sectionId: '6.1',
    category: 'proof-idea',
    front: String.raw`Wie lautet die Beweisidee für den **Nullstellensatz**?`,
    back: String.raw`**Bisektion (Intervallschachtelung):** Halbiere $[a_n, b_n]$ an $m_n = \frac{a_n+b_n}{2}$ und behalte stets die Hälfte, auf der der Vorzeichenwechsel liegt ($f(a_n) < 0 \leq f(b_n)$). Der eindeutige Punkt $x \in \bigcap I_n$ erfüllt wegen Stetigkeit $f(x) = \lim f(a_n) \leq 0 \leq \lim f(b_n) = f(x)$, also $f(x) = 0$.`,
    scriptRef: 'Satz 6.1.1 (S. 66–67)',
  },
  {
    id: 'f6-3',
    chapterId: 6,
    sectionId: '6.1',
    category: 'theorem',
    front: String.raw`Was besagt der **Zwischenwertsatz** (Satz 6.1.3) und wie folgt er aus dem Nullstellensatz?`,
    back: String.raw`Eine stetige Funktion $f : [a, b] \to \mathbb{R}$ nimmt jeden Wert $s$ zwischen $f(a)$ und $f(b)$ (inklusive) mindestens einmal an. **Beweis:** Wende den Nullstellensatz auf $g(x) := f(x) - s$ an.`,
    scriptRef: 'Satz 6.1.3 (S. 67–68)',
  },
  {
    id: 'f6-4',
    chapterId: 6,
    sectionId: '6.1',
    category: 'theorem',
    front: String.raw`Was besagt der **Satz vom Maximum und Minimum** (Weierstraß, Satz 6.1.12)?`,
    back: String.raw`Ist $f : [a, b] \to \mathbb{R}$ stetig auf einem **abgeschlossenen, beschränkten** Intervall, so ist $f$ beschränkt und nimmt dort sowohl ein globales **Maximum** als auch ein globales **Minimum** an.`,
    scriptRef: 'Satz 6.1.12 (S. 70)',
  },
  {
    id: 'f6-5',
    chapterId: 6,
    sectionId: '6.1',
    category: 'pitfall',
    front: String.raw`Warum funktioniert der Satz vom Max/Min auf $(0, \infty)$ oder $(0, 1)$ nicht?`,
    back: String.raw`Auf offenen/unbeschränkten Intervallen müssen Extremwerte nicht angenommen werden: $f(x) = \frac{1}{x}$ auf $(0, \infty)$ ist stetig, hat aber weder Maximum noch Minimum! Außerdem: Auf $[a, b]$ können Extrema an den **Randpunkten** $a, b$ liegen.`,
    scriptRef: 'Bem. 6.1.13 / Bsp. 6.1.14',
  },
  {
    id: 'f6-6',
    chapterId: 6,
    sectionId: '6.2',
    category: 'definition',
    front: String.raw`Wann konvergiert eine Funktionenfolge $(f_n)$ auf $D$ **gleichmäßig** gegen $f$?`,
    back: String.raw`$$\lim_{n \to \infty} \sup_{x \in D} |f_n(x) - f(x)| = 0.$$
Quantoren: $\forall \varepsilon > 0 \; \exists n_0 \in \mathbb{N} \; \forall n \geq n_0 \; \forall x \in D : |f_n(x) - f(x)| < \varepsilon$.`,
    scriptRef: 'Def. 6.2.3 / Prop. 6.2.5',
  },
  {
    id: 'f6-7',
    chapterId: 6,
    sectionId: '6.2',
    category: 'example',
    front: String.raw`Vergleiche $f_n(x) = x^n$ auf $[0, 1]$ und $g_n(x) = x + \frac{1}{n}$ auf $\mathbb{R}$ bzgl. gleichmäßiger Konvergenz.`,
    back: String.raw`- $f_n(x) = x^n$: nur **punktweise** ($\sup_{[0,1]} |f_n - f| = 1 \not\to 0$; Grenzfunktion unstetig bei $1$).
- $g_n(x) = x + \frac{1}{n}$: **gleichmäßig** ($\sup_{\mathbb{R}} |g_n - g| = \frac{1}{n} \to 0$; Grenzfunktion $x$ stetig).`,
    scriptRef: 'Bsp. 6.2.4 & 6.2.8',
  },
  {
    id: 'f6-8',
    chapterId: 6,
    sectionId: '6.2',
    category: 'proof-idea',
    front: String.raw`Wie funktioniert der **$\frac{\varepsilon}{3}$-Beweis** für die Stetigkeit der gleichmäßigen Grenzfunktion (Satz 6.2.9)?`,
    back: String.raw`Mit Dreiecksungleichung auf $f(x) - f(x_0)$:
$$|f(x) - f(x_0)| \leq \underbrace{|f(x) - f_{n_0}(x)|}_{< \varepsilon/3\text{ (glm.)}} + \underbrace{|f_{n_0}(x) - f_{n_0}(x_0)|}_{< \varepsilon/3\text{ (Stet. von }f_{n_0}\text{)}} + \underbrace{|f_{n_0}(x_0) - f(x_0)|}_{< \varepsilon/3\text{ (glm.)}} < \varepsilon.$$`,
    scriptRef: 'Satz 6.2.9 (S. 76–77)',
  },
  {
    id: 'f6-9',
    chapterId: 6,
    sectionId: '6.2',
    category: 'theorem',
    front: String.raw`Was folgt für die Stetigkeit von **Potenzreihen** $P(x) = \sum_{n=0}^{\infty} a_n(x - x_0)^n$ mit $R > 0$?`,
    back: String.raw`Auf jedem abgeschlossenen Teilintervall $[x_0 - r, x_0 + r]$ ($0 < r < R$) konvergieren die Partialsummen **gleichmäßig** (Satz 6.2.10). Daher ist $P$ auf dem offenen Intervall $(x_0 - R, x_0 + R)$ **stetig** (Folgerung 6.2.12). Insbesondere sind $\exp, \sin, \cos$ stetig!`,
    scriptRef: 'Satz 6.2.10 / Folg. 6.2.12',
  },
  {
    id: 'f6-10',
    chapterId: 6,
    sectionId: '6.3',
    category: 'formula',
    front: String.raw`Wie lautet die Skript-Konvention für $\log(x)$ und wie ist die allgemeine Potenz $a^x$ ($a > 0$) definiert?`,
    back: String.raw`Im Skript steht $\log(x) := \ln(x) = \exp^{-1}(x)$ stets für den **natürlichen Logarithmus** (Basis $e$)!
$$a^x := \exp(x \log a) = e^{x \log a} \quad (a > 0, \; x \in \mathbb{R}).$$`,
    scriptRef: 'Def. 6.3.3 & 6.3.7',
  },

  // =========================================================================
  // Kapitel 7: Differentialrechnung I (10 Karten)
  // =========================================================================
  {
    id: 'f7-1',
    chapterId: 7,
    sectionId: '7.1',
    category: 'definition',
    front: String.raw`Wie ist die **Ableitung** $f'(x_0)$ einer Funktion $f : I \to \mathbb{R}$ definiert (beide Darstellungen)?`,
    back: String.raw`$$f'(x_0) := \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0} = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h}$$
(sofern dieser Grenzwert in $\mathbb{R}$ existiert).`,
    scriptRef: 'Def. 7.1.1 (S. 83)',
  },
  {
    id: 'f7-2',
    chapterId: 7,
    sectionId: '7.1',
    category: 'formula',
    front: String.raw`Wie lautet die **Tangentengleichung** an den Graphen von $f$ im Punkt $(x_0, f(x_0))$?`,
    back: String.raw`$$T(x) = f(x_0) + f'(x_0)(x - x_0).$$`,
    scriptRef: 'Prop. 7.1.5 (S. 84)',
  },
  {
    id: 'f7-3',
    chapterId: 7,
    sectionId: '7.1',
    category: 'theorem',
    front: String.raw`Wie hängen **Differenzierbarkeit** und **Stetigkeit** zusammen?`,
    back: String.raw`Differenzierbar in $x_0 \implies$ stetig in $x_0$ (Satz 7.1.11). **Beweis:**
$$\lim_{x \to x_0}(f(x) - f(x_0)) = \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0} \cdot (x - x_0) = f'(x_0) \cdot 0 = 0.$$
Die Umkehrung ist **falsch** (z. B. $f(x) = |x|$ bei $x_0 = 0$).`,
    scriptRef: 'Satz 7.1.11 / Bsp. 7.1.12',
  },
  {
    id: 'f7-4',
    chapterId: 7,
    sectionId: '7.1',
    category: 'example',
    front: String.raw`Warum ist $f(x) = |x|$ an der Stelle $x_0 = 0$ nicht differenzierbar?`,
    back: String.raw`Der Differenzenquotient ist $\frac{|x|}{x}$. Rechtsseitige Ableitung: $f'(0^+) = 1$, linksseitige Ableitung: $f'(0^-) = -1$. Da $1 \neq -1$, existiert der Grenzwert nicht (geometrisch: „Ecke“).`,
    scriptRef: 'Beispiel 7.1.12 (S. 87)',
  },
  {
    id: 'f7-5',
    chapterId: 7,
    sectionId: '7.2',
    category: 'formula',
    front: String.raw`Nenne **Produkt-**, **Quotienten-** und **Kehrwertregel** in Kurzform.`,
    back: String.raw`- **Produkt:** $(f \cdot g)' = f' \cdot g + f \cdot g'$
- **Quotient:** $\left(\frac{f}{g}\right)' = \frac{f' \cdot g - f \cdot g'}{g^2}$ ($g \neq 0$)
- **Kehrwert:** $\left(\frac{1}{f}\right)' = -\frac{f'}{f^2}$ ($f \neq 0$)`,
    scriptRef: 'Satz 7.2.3 / Folg. 7.2.4',
  },
  {
    id: 'f7-6',
    chapterId: 7,
    sectionId: '7.2',
    category: 'proof-idea',
    front: String.raw`Welchen Trick nutzt der Beweis der **Produktregel** (Satz 7.2.3)?`,
    back: String.raw`Man fügt im Zähler $-f(x_0)g(x) + f(x_0)g(x)$ ein und spaltet auf:
$$g(x)\frac{f(x) - f(x_0)}{x - x_0} + f(x_0)\frac{g(x) - g(x_0)}{x - x_0}.$$
Weil $g$ in $x_0$ differenzierbar ist, ist $g$ dort stetig, also $g(x) \to g(x_0)$.`,
    scriptRef: 'Satz 7.2.3 (S. 89)',
  },
  {
    id: 'f7-7',
    chapterId: 7,
    sectionId: '7.2',
    category: 'formula',
    front: String.raw`Wie lautet die **Kettenregel** und was ist die typische Merkregel?`,
    back: String.raw`$$(f \circ g)'(x) = f'(g(x)) \cdot g'(x).$$
„Äußere Ableitung **an der Stelle $g(x)$** mal innere Ableitung.“`,
    scriptRef: 'Satz 7.2.6 (S. 90)',
  },
  {
    id: 'f7-8',
    chapterId: 7,
    sectionId: '7.2',
    category: 'theorem',
    front: String.raw`Wann ist die Umkehrfunktion $f^{-1}$ differenzierbar in $y := f(x)$, und wie lautet ihre Ableitung?`,
    back: String.raw`Sei $f : I \to f(I)$ streng monoton, stetig und in $x$ differenzierbar. Dann ist $f^{-1}$ in $y = f(x)$ genau dann differenzierbar, wenn **$f'(x) \neq 0$** gilt, und:
$$(f^{-1})'(y) = \frac{1}{f'(x)} = \frac{1}{f'(f^{-1}(y))}.$$`,
    scriptRef: 'Satz 7.2.8 (S. 91)',
  },
  {
    id: 'f7-9',
    chapterId: 7,
    sectionId: '7.2',
    category: 'formula',
    front: String.raw`Liste alle wichtigen Grundableitungen aus Bemerkung 7.2.19 auf!`,
    back: String.raw`- $(c)' = 0$
- $(x^a)' = a x^{a-1}$ ($x > 0$)
- $(a^x)' = a^x \log(a)$ ($a > 0$)
- $\exp'(x) = \exp(x)$
- $\log'(x) = \frac{1}{x}$ ($x > 0$)
- $\sin'(x) = \cos(x)$, $\quad \cos'(x) = -\sin(x)$`,
    scriptRef: 'Bem. 7.2.19 (S. 95)',
  },
  {
    id: 'f7-10',
    chapterId: 7,
    sectionId: '7.2',
    category: 'pitfall',
    front: String.raw`Warum darf man $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ nicht bei $x = 0$ anwenden, obwohl $\sqrt{0} = 0$ definiert ist?`,
    back: String.raw`Weil für die Umkehrfunktion $f(t) = t^2$ an $t = 0$ gilt $f'(0) = 0$. Nach Satz 7.2.8 ist $\sqrt{x}$ daher in $x = 0$ **nicht differenzierbar** (senkrechte Tangente).`,
    scriptRef: 'Beispiel 7.2.9 (S. 92)',
  },

  // =========================================================================
  // Kapitel 8: Differentialrechnung II (10 Karten)
  // =========================================================================
  {
    id: 'f8-1',
    chapterId: 8,
    sectionId: '8.1',
    category: 'theorem',
    front: String.raw`Wie lautet die **notwendige Bedingung** für lokale Extrema (Satz 8.1.3)?`,
    back: String.raw`Ist $f : I \to \mathbb{R}$ in $x_0 \in I$ differenzierbar und $x_0$ **kein Randpunkt** von $I$, dann gilt:
$$f \text{ hat bei } x_0 \text{ ein lokales Extremum} \implies f'(x_0) = 0.$$`,
    scriptRef: 'Satz 8.1.3 (S. 97)',
  },
  {
    id: 'f8-2',
    chapterId: 8,
    sectionId: '8.1',
    category: 'pitfall',
    front: String.raw`Welche zwei Fehler muss man bei der Suche nach Extremstellen mit $f'(x) = 0$ vermeiden?`,
    back: String.raw`1. $f'(x_0) = 0$ ist **nicht hinreichend** (es kann ein Sattelpunkt vorliegen, z. B. $x^3$ bei $0$).
2. **Randpunkte** des Intervalls können Extrema sein, *ohne* dass $f'(x_0) = 0$ gilt! (Ebenso nicht differenzierbare Stellen.)`,
    scriptRef: 'Bem. 8.1.4 (S. 98)',
  },
  {
    id: 'f8-3',
    chapterId: 8,
    sectionId: '8.1',
    category: 'definition',
    front: String.raw`Wie definiert das Skript einen **stationären Punkt** und einen **Sattelpunkt**?`,
    back: String.raw`- **Stationärer Punkt:** Innerer Punkt $x_0 \in I$ mit $f'(x_0) = 0$.
- **Sattelpunkt:** Stationärer Punkt ohne lokales Extremum (in jeder Umgebung gibt es $x_1, x_2$ mit $f(x_1) < f(x_0) < f(x_2)$).`,
    scriptRef: 'Def. 8.1.5 & 8.1.6',
  },
  {
    id: 'f8-4',
    chapterId: 8,
    sectionId: '8.2',
    category: 'theorem',
    front: String.raw`Was besagt der **Satz von Rolle** (Satz 8.2.1)?`,
    back: String.raw`Ist $f : [a, b] \to \mathbb{R}$ auf $[a, b]$ stetig, auf $(a, b)$ differenzierbar und gilt $f(a) = f(b)$, so existiert ein $x_0 \in (a, b)$ mit $f'(x_0) = 0$.`,
    scriptRef: 'Satz 8.2.1 (S. 100)',
  },
  {
    id: 'f8-5',
    chapterId: 8,
    sectionId: '8.2',
    category: 'theorem',
    front: String.raw`Was besagt der **Mittelwertsatz** (Satz 8.2.2) und welche Hilfsfunktion nutzt der Beweis?`,
    back: String.raw`Ist $f$ auf $[a, b]$ stetig und auf $(a, b)$ differenzierbar, existiert $x_0 \in (a, b)$ mit:
$$f'(x_0) = \frac{f(b) - f(a)}{b - a}.$$
**Beweis:** Wende Rolle auf $h(x) := f(x) - f(a) - \frac{f(b) - f(a)}{b - a}(x - a)$ an.`,
    scriptRef: 'Satz 8.2.2 (S. 101–102)',
  },
  {
    id: 'f8-6',
    chapterId: 8,
    sectionId: '8.2',
    category: 'pitfall',
    front: String.raw`Warum ist $f(x) = \frac{1}{x}$ **nicht** auf ganz $\mathbb{R} \setminus \{0\}$ monoton fallend, und warum gilt bei strenger Monotonie keine Äquivalenz zu $f' > 0$?`,
    back: String.raw`1. $\mathbb{R} \setminus \{0\}$ ist kein Intervall ($-1 < 1$, aber $f(-1) = -1 < 1 = f(1)$).
2. $f(x) = x^3$ ist auf ganz $\mathbb{R}$ streng wachsend, aber $f'(0) = 0$ (nicht überall $> 0$).`,
    scriptRef: 'Bem. 8.2.4 / Bsp. 8.2.7',
  },
  {
    id: 'f8-7',
    chapterId: 8,
    sectionId: '8.3',
    category: 'theorem',
    front: String.raw`Wie klassifiziert man einen stationären Punkt $x_0$ mit dem **Vorzeichenwechselkriterium** der ersten Ableitung?`,
    back: String.raw`- VZW von **$+$ nach $-$**: lokales **Maximum**.
- VZW von **$-$ nach $+$**: lokales **Minimum**.
- **Kein** VZW ($+$ und $+$, oder $-$ und $-$): **Sattelpunkt**.`,
    scriptRef: 'Folgerung 8.3.2 (S. 104)',
  },
  {
    id: 'f8-8',
    chapterId: 8,
    sectionId: '8.4',
    category: 'theorem',
    front: String.raw`Wie lautet das **Extremwertkriterium mit höheren Ableitungen** (Satz 8.4.5)?`,
    back: String.raw`Ist $f'(x_0) = \ldots = f^{(n-1)}(x_0) = 0$ und $f^{(n)}(x_0) \neq 0$ ($n \geq 2$, $f^{(n)}$ stetig in $x_0$):
- **$n$ gerade:** $f^{(n)}(x_0) < 0 \implies$ lok. Max., $f^{(n)}(x_0) > 0 \implies$ lok. Min.
- **$n$ ungerade:** **Sattelpunkt**.`,
    scriptRef: 'Satz 8.4.5 (S. 106–107)',
  },
  {
    id: 'f8-9',
    chapterId: 8,
    sectionId: '8.4',
    category: 'definition',
    front: String.raw`Wann heißt eine Funktion $f : I \to \mathbb{R}$ **konvex** (bzw. **konkav**)?`,
    back: String.raw`Für je zwei verschiedene $x_0, x_1 \in I$ und alle $t \in (0, 1)$ gilt:
$$f\bigl((1 - t)x_0 + t x_1\bigr) \leq (1 - t)f(x_0) + t f(x_1)$$
(für *konkav* mit $\geq$). Geometrisch liegt jede Sekantenstrecke oberhalb (bzw. unterhalb) des Graphen.`,
    scriptRef: 'Def. 8.4.7 (S. 107)',
  },
  {
    id: 'f8-10',
    chapterId: 8,
    sectionId: '8.4',
    category: 'theorem',
    front: String.raw`Wie lauten die **Konvexitätskriterien** mit der zweiten Ableitung (Satz 8.4.8)?`,
    back: String.raw`Für zweimal differenzierbares $f$ auf $I$:
- $f'' \geq 0 \iff f$ konvex $\quad$ | $\quad f'' > 0 \implies f$ streng konvex
- $f'' \leq 0 \iff f$ konkav $\quad$ | $\quad f'' < 0 \implies f$ streng konkav

*Achtung:* Bei strenger Konvexität gilt die Umkehrung nicht (Gegenbeispiel: $x^4$ mit $f''(0) = 0$).`,
    scriptRef: 'Satz 8.4.8 / Bem. 8.4.9',
  },
];
