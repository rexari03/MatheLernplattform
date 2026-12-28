import type { Flashcard } from '../../types/curriculum';

export const f01_04: Flashcard[] = [
  // ===================== KAPITEL 1 (11 Karten) =====================
  {
    id: 'f1-1',
    chapterId: 1,
    sectionId: '1.1',
    category: 'definition',
    front: String.raw`Was sind die drei Axiomengruppen, die $\mathbb{R}$ vollständig festlegen?`,
    back: String.raw`1. **Körperaxiome** (K1)–(K9) für $+, \cdot$
2. **Anordnungsaxiome** (O1)–(O4) und (A1), (A2) für $\leq$
3. **Vollständigkeitsaxiom** (V): Jede nichtleere, nach oben beschränkte Teilmenge hat ein Supremum.`,
    scriptRef: 'Definition 1.4.6, S. 11',
  },
  {
    id: 'f1-2',
    chapterId: 1,
    sectionId: '1.1',
    category: 'example',
    front: String.raw`Nenne ein Beispiel für eine Menge mit $+, \cdot$, die **kein** Körper ist, und begründe kurz.`,
    back: String.raw`$(\mathbb{Z}, +, \cdot)$ ist kein Körper, weil (K7) verletzt ist: z. B. besitzt $2 \in \mathbb{Z}$ kein multiplikatives Inverses in $\mathbb{Z}$ ($\frac{1}{2} \notin \mathbb{Z}$).`,
    scriptRef: 'Beispiel 1.1.4, S. 3',
  },
  {
    id: 'f1-3',
    chapterId: 1,
    sectionId: '1.2',
    category: 'pitfall',
    front: String.raw`Warum lässt sich der Körper $\mathbb{C}$ nicht anordnen?`,
    back: String.raw`In jedem angeordneten Körper gilt $x^2 \geq 0$ für alle $x$ und damit $1 = 1^2 > 0$, also $-1 < 0$. In $\mathbb{C}$ ist aber $i^2 = -1 < 0$ — Widerspruch.`,
    scriptRef: 'Beispiel 1.2.8, S. 5',
  },
  {
    id: 'f1-4',
    chapterId: 1,
    sectionId: '1.2',
    category: 'formula',
    front: String.raw`Wie lautet die Dreiecksungleichung für den Betrag in einem angeordneten Körper?`,
    back: String.raw`$$|x + y| \leq |x| + |y| \qquad \text{für alle } x, y \in K.$$`,
    scriptRef: 'Bemerkung 1.2.11, S. 6',
  },
  {
    id: 'f1-5',
    chapterId: 1,
    sectionId: '1.2',
    category: 'definition',
    front: String.raw`Wie ist die $\varepsilon$-Umgebung $U_\varepsilon(x_0)$ definiert?`,
    back: String.raw`$$U_\varepsilon(x_0) := \{x \in \mathbb{R} \mid |x - x_0| < \varepsilon\} = (x_0 - \varepsilon, x_0 + \varepsilon).$$
Mittelpunkt $x_0$, Radius $\varepsilon$, Länge $2\varepsilon$ (Randpunkte gehören **nicht** dazu).`,
    scriptRef: 'Definition 1.2.13, S. 6',
  },
  {
    id: 'f1-6',
    chapterId: 1,
    sectionId: '1.3',
    category: 'definition',
    front: String.raw`Was ist der Unterschied zwischen $\sup M$ und $\max M$?`,
    back: String.raw`- $\sup M$ ist die **kleinste obere Schranke** von $M$ (muss *nicht* in $M$ liegen).
- $\max M$ ist eine obere Schranke **mit $\max M \in M$**.
Liegt $\sup M \in M$, so ist $\sup M = \max M$.`,
    scriptRef: 'Def. 1.3.2, 1.3.7 & Satz 1.3.10, S. 7–8',
  },
  {
    id: 'f1-7',
    chapterId: 1,
    sectionId: '1.3',
    category: 'theorem',
    front: String.raw`Wie lautet die alternative Charakterisierung des Supremums (Satz 1.3.11)?`,
    back: String.raw`$a = \sup M$ genau dann, wenn:
1. $a$ ist obere Schranke von $M$ ($x \leq a$ für alle $x \in M$).
2. $\forall \varepsilon > 0 \ \exists x \in M : a - \varepsilon < x$.`,
    scriptRef: 'Satz 1.3.11, S. 9',
  },
  {
    id: 'f1-8',
    chapterId: 1,
    sectionId: '1.4',
    category: 'proof-idea',
    front: String.raw`Skizziere die Beweisidee für die Irrationalität von $\sqrt{2}$ (Satz 1.4.3).`,
    back: String.raw`Annahme $\sqrt{2} = \frac{m}{n}$ vollständig gekürzt ($m, n$ teilerfremd). Dann $m^2 = 2n^2 \implies m$ gerade ($m=2k$) $\implies 4k^2 = 2n^2 \implies n^2 = 2k^2 \implies n$ gerade. Widerspruch zur Teilerfremdheit!`,
    scriptRef: 'Satz 1.4.3, S. 10–11',
  },
  {
    id: 'f1-9',
    chapterId: 1,
    sectionId: '1.4',
    category: 'theorem',
    front: String.raw`Wie lautet das Archimedische Prinzip (beide Aussagen)?`,
    back: String.raw`1. $\forall x \in \mathbb{R} \ \exists n \in \mathbb{N} : n > x$.
2. $\forall \varepsilon > 0 \ \exists n \in \mathbb{N} : \frac{1}{n} < \varepsilon$.`,
    scriptRef: 'Satz 1.4.9, S. 12',
  },
  {
    id: 'f1-10',
    chapterId: 1,
    sectionId: '1.5',
    category: 'theorem',
    front: String.raw`Welche Mächtigkeit haben $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$ und $\mathbb{R} \setminus \mathbb{Q}$?`,
    back: String.raw`- $\mathbb{N}, \mathbb{Z}, \mathbb{Q}$: **abzählbar unendlich** (gleichmächtig zu $\mathbb{N}$).
- $\mathbb{R}$ und $\mathbb{R} \setminus \mathbb{Q}$: **überabzählbar** (2. Cantorsches Diagonalargument).`,
    scriptRef: 'Satz 1.5.5, S. 14',
  },
  {
    id: 'f1-11',
    chapterId: 1,
    sectionId: '1.4',
    category: 'theorem',
    front: String.raw`Was bedeutet „$\mathbb{Q}$ liegt dicht in $\mathbb{R}$“?`,
    back: String.raw`Für alle $a, b \in \mathbb{R}$ mit $a < b$ existiert ein $q \in \mathbb{Q}$ mit $a < q < b$ (und damit sogar unendlich viele rationale Zahlen).`,
    scriptRef: 'Satz 1.4.11, S. 13',
  },

  // ===================== KAPITEL 2 (11 Karten) =====================
  {
    id: 'f2-1',
    chapterId: 2,
    sectionId: '2.1',
    category: 'formula',
    front: String.raw`Wie lautet die Rekursionsformel des Heron-Verfahrens zur Approximation von $\sqrt{a}$ ($a > 0$)?`,
    back: String.raw`$$x_1 = a, \qquad x_{n+1} = \frac{1}{2}\left(x_n + \frac{a}{x_n}\right).$$`,
    scriptRef: 'Definition 2.1.1, S. 16',
  },
  {
    id: 'f2-2',
    chapterId: 2,
    sectionId: '2.2',
    category: 'definition',
    front: String.raw`Definiere $\lim_{n \to \infty} a_n = a$ in Quantorenschreibweise.`,
    back: String.raw`$$\forall \varepsilon > 0 \ \exists n_0 \in \mathbb{N} \ \forall n \geq n_0 : |a_n - a| < \varepsilon.$$
Äquivalent: Für jedes $\varepsilon > 0$ liegen *fast alle* $a_n$ in $U_\varepsilon(a)$.`,
    scriptRef: 'Def. 2.2.1 & Prop. 2.2.5, S. 17–18',
  },
  {
    id: 'f2-3',
    chapterId: 2,
    sectionId: '2.2',
    category: 'proof-idea',
    front: String.raw`Wie beweist man die Eindeutigkeit des Grenzwerts (Satz 2.2.6)?`,
    back: String.raw`Annahme $a_n \to a$, $a_n \to b$ mit $a \neq b$. Setze $\varepsilon := \frac{|a - b|}{2} > 0$. Dann liegen fast alle $a_n$ sowohl in $U_\varepsilon(a)$ als auch in $U_\varepsilon(b)$ — Widerspruch, da beide Intervalle disjunkt sind!`,
    scriptRef: 'Satz 2.2.6, S. 18',
  },
  {
    id: 'f2-4',
    chapterId: 2,
    sectionId: '2.2',
    category: 'theorem',
    front: String.raw`Wie zeigt man Divergenz einer Folge schnell über Teilfolgen (Folgerung 2.2.13)?`,
    back: String.raw`Indem man **eine divergente Teilfolge** oder **zwei Teilfolgen mit verschiedenen Grenzwerten** angibt (z. B. für $(-1)^n$: ungerade Glieder $\to -1$, gerade $\to 1$).`,
    scriptRef: 'Folgerung 2.2.13, S. 20',
  },
  {
    id: 'f2-5',
    chapterId: 2,
    sectionId: '2.3',
    category: 'pitfall',
    front: String.raw`Stimmt die Aussage „Jede beschränkte Folge konvergiert“?`,
    back: String.raw`**Nein!** Nur die Umgekehrte Richtung gilt: *Konvergenz $\implies$ Beschränktheit* (Satz 2.3.4). Gegenbeispiel: $((-1)^n)$ ist beschränkt, aber divergent.`,
    scriptRef: 'Satz 2.3.4, S. 21–22',
  },
  {
    id: 'f2-6',
    chapterId: 2,
    sectionId: '2.3',
    category: 'theorem',
    front: String.raw`Was gilt für das Produkt $(a_n b_n)$ einer Nullfolge $(a_n)$ und einer beschränkten Folge $(b_n)$?`,
    back: String.raw`$(a_n b_n)$ ist stets eine **Nullfolge** (Satz 2.3.6). Beispiel: $\frac{\sin n}{n} = \frac{1}{n} \cdot \sin n \to 0$.`,
    scriptRef: 'Satz 2.3.6, S. 22',
  },
  {
    id: 'f2-7',
    chapterId: 2,
    sectionId: '2.4',
    category: 'theorem',
    front: String.raw`Formuliere den Einschnürungssatz („Quetschlemma“).`,
    back: String.raw`Gilt $a_n \to a$, $b_n \to a$ und $a_n \leq c_n \leq b_n$ für alle (oder fast alle) $n \in \mathbb{N}$, dann gilt auch $c_n \to a$.`,
    scriptRef: 'Satz 2.4.3, S. 22',
  },
  {
    id: 'f2-8',
    chapterId: 2,
    sectionId: '2.4',
    category: 'pitfall',
    front: String.raw`Zwei Stolperfallen bei den Grenzwertregeln (Kap. 2.4)?`,
    back: String.raw`1. Aus $a_n < b_n$ folgt nur $\lim a_n \leq \lim b_n$ (nicht $<$!).
2. Aus der Konvergenz von $(a_n + b_n)$ folgt **nicht** die Konvergenz von $(a_n)$ und $(b_n)$ (z. B. $(-1)^{n+1} + (-1)^n = 0$).`,
    scriptRef: 'Bem. 2.4.2 & 2.4.7, S. 22–24',
  },
  {
    id: 'f2-9',
    chapterId: 2,
    sectionId: '2.5',
    category: 'pitfall',
    front: String.raw`Welche vier Ausdrücke sind in $\overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, \infty\}$ **nicht** definiert?`,
    back: String.raw`$$\infty - \infty, \qquad \frac{\infty}{\infty}, \qquad \infty \cdot 0, \qquad \frac{x}{0}.$$`,
    scriptRef: 'Bemerkung 2.5.6, S. 26',
  },
  {
    id: 'f2-10',
    chapterId: 2,
    sectionId: '2.6',
    category: 'formula',
    front: String.raw`Wann konvergiert die geometrische Folge $(q^n)$, wann divergiert sie?`,
    back: String.raw`$$q^n \to \begin{cases} 0, & |q| < 1, \\ 1, & q = 1, \\ \infty, & q > 1 \text{ (bestimmt div.)}. \end{cases}$$
Für $q \leq -1$ ist $(q^n)$ unbestimmt divergent.`,
    scriptRef: 'Satz 2.6.1, S. 27',
  },
  {
    id: 'f2-11',
    chapterId: 2,
    sectionId: '2.6',
    category: 'formula',
    front: String.raw`Nenne die 4 nützlichen Grenzwerte aus Satz 2.6.2 und die Exponentialfolge (2.6.3).`,
    back: String.raw`- $n^{-a} \to 0$ ($a > 0$)
- $q^n / n^a \to \infty$ ($q > 1, a > 0$)
- $q^n / n! \to 0$ ($q \in \mathbb{R}$)
- $\sqrt[n]{a} \to 1$ ($a > 0$) und $\sqrt[n]{n} \to 1$
- $\left(1 + \frac{x}{n}\right)^n \to e^x$ ($x \in \mathbb{R}$)`,
    scriptRef: 'Sätze 2.6.2 & 2.6.3, S. 27',
  },

  // ===================== KAPITEL 3 (10 Karten) =====================
  {
    id: 'f3-1',
    chapterId: 3,
    sectionId: '3.1',
    category: 'theorem',
    front: String.raw`Was besagt das Monotoniekriterium (Satz 3.1.6)?`,
    back: String.raw`- Monoton wachsend + nach oben beschränkt $\implies$ konvergent gegen $\sup a_n$.
- Monoton fallend + nach unten beschränkt $\implies$ konvergent gegen $\inf a_n$.`,
    scriptRef: 'Satz 3.1.6, S. 30',
  },
  {
    id: 'f3-2',
    chapterId: 3,
    sectionId: '3.1',
    category: 'proof-idea',
    front: String.raw`Wie zeigt man beim Heron-Verfahren, dass $x_{n+1} \geq \sqrt{a}$ und $x_{n+1} \geq x_{n+2}$ gilt?`,
    back: String.raw`1. $x_{n+1}^2 - a = \frac{1}{4}\left(x_n - \frac{a}{x_n}\right)^2 \geq 0 \implies x_{n+1} \geq \sqrt{a}$.
2. $x_{n+1} - x_{n+2} = \frac{x_{n+1}^2 - a}{2x_{n+1}} \geq 0$ (ab $n=2$ monoton fallend).
3. Grenzwert $g$ löst $g^2 = \frac{1}{2}(g^2 + a) \implies g = \sqrt{a}$.`,
    scriptRef: 'Beispiel 3.1.7, S. 30–31',
  },
  {
    id: 'f3-3',
    chapterId: 3,
    sectionId: '3.1',
    category: 'definition',
    front: String.raw`Welche drei Bedingungen definieren eine Intervallschachtelung $(I_n)$ mit $I_n = [a_n, b_n]$?`,
    back: String.raw`1. $I_n \neq \emptyset$ (d. h. $a_n \leq b_n$),
2. $I_{n+1} \subseteq I_n$ ($(a_n)$ wachsend, $(b_n)$ fallend),
3. $\lim_{n \to \infty}(b_n - a_n) = 0$.
Resultat: Es gibt **genau eine** Zahl $a \in \bigcap_{n=1}^\infty I_n$.`,
    scriptRef: 'Satz 3.1.8, S. 31–32',
  },
  {
    id: 'f3-4',
    chapterId: 3,
    sectionId: '3.1',
    category: 'theorem',
    front: String.raw`Formuliere den Satz von Bolzano-Weierstraß (Satz 3.1.11).`,
    back: String.raw`Jede **beschränkte** reelle Folge enthält eine **konvergente Teilfolge**.
*(Beweis über Lemma 3.1.10: monotone Teilfolge + Monotoniekriterium.)*`,
    scriptRef: 'Satz 3.1.11, S. 33',
  },
  {
    id: 'f3-5',
    chapterId: 3,
    sectionId: '3.2',
    category: 'formula',
    front: String.raw`Wie lautet die geometrische Summenformel für $q \neq 1$ und $n \in \mathbb{N}_0$?`,
    back: String.raw`$$\sum_{k=0}^{n} q^k = 1 + q + q^2 + \dots + q^n = \frac{1 - q^{n+1}}{1 - q}.$$`,
    scriptRef: 'Proposition 3.2.1, S. 34',
  },
  {
    id: 'f3-6',
    chapterId: 3,
    sectionId: '3.2',
    category: 'definition',
    front: String.raw`Wann heißt eine unendliche Reihe $\sum_{k=1}^{\infty} a_k$ konvergent?`,
    back: String.raw`Wenn die Folge $(s_n)$ ihrer **Partialsummen** $s_n := \sum_{k=1}^{n} a_k$ konvergiert. Ihr Grenzwert $\lim_{n \to \infty} s_n$ ist dann der Wert der Reihe.`,
    scriptRef: 'Definition 3.2.2 & 3.2.4, S. 35',
  },
  {
    id: 'f3-7',
    chapterId: 3,
    sectionId: '3.2',
    category: 'pitfall',
    front: String.raw`Wie lautet das Nullfolgenkriterium — und warum reicht es nicht für Konvergenz?`,
    back: String.raw`$\sum a_k$ konvergent $\implies a_n \to 0$ (nur **notwendig**!).
Die Umkehrung ist **falsch**: Die harmonische Reihe $\sum \frac{1}{n}$ divergiert trotz $\frac{1}{n} \to 0$.`,
    scriptRef: 'Satz 3.2.6 & Bsp. 3.3.2, S. 36–37',
  },
  {
    id: 'f3-8',
    chapterId: 3,
    sectionId: '3.3',
    category: 'formula',
    front: String.raw`Wann konvergiert die geometrische Reihe $\sum_{k=0}^{\infty} q^k$ und was ist ihr Wert?`,
    back: String.raw`Genau für $|q| < 1$:
$$\sum_{k=0}^{\infty} q^k = \frac{1}{1 - q}.$$
Für $|q| \geq 1$ ist sie divergent.`,
    scriptRef: 'Proposition 3.3.1, S. 36',
  },
  {
    id: 'f3-9',
    chapterId: 3,
    sectionId: '3.3',
    category: 'example',
    front: String.raw`Wie berechnet man $\sum_{k=1}^{\infty} \frac{1}{k(k+1)}$?`,
    back: String.raw`Als Teleskopreihe: $\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$. Also $s_n = 1 - \frac{1}{n+1} \to 1$.`,
    scriptRef: 'Beispiel 3.3.4, S. 37–38',
  },
  {
    id: 'f3-10',
    chapterId: 3,
    sectionId: '3.3',
    category: 'theorem',
    front: String.raw`Wann konvergiert die allgemeine harmonische Reihe $\sum_{n=1}^{\infty} \frac{1}{n^\alpha}$ ($\alpha > 0$)?`,
    back: String.raw`- Konvergent für **$\alpha > 1$** (hyperharmonische Reihe).
- Divergent für **$0 < \alpha \leq 1$** (z. B. $\alpha = 1$ harmonische Reihe, $\alpha = \frac{1}{2}$ Wurzelreihe).`,
    scriptRef: 'Satz 3.3.7, S. 38',
  },

  // ===================== KAPITEL 4 (10 Karten) =====================
  {
    id: 'f4-1',
    chapterId: 4,
    sectionId: '4.1',
    category: 'formula',
    front: String.raw`Wie funktioniert die Indexverschiebung einer unendlichen Reihe?`,
    back: String.raw`Für $p \in \mathbb{N}$ gilt:
$$\sum_{k=1}^{\infty} a_k \equiv \sum_{k=1+p}^{\infty} a_{k-p}.$$
*(Startindex um $p$ erhöhen $\iff$ Index $k$ im Term durch $k-p$ ersetzen.)*`,
    scriptRef: 'Proposition 4.1.3, S. 40',
  },
  {
    id: 'f4-2',
    chapterId: 4,
    sectionId: '4.1',
    category: 'example',
    front: String.raw`Warum ist $\mathbb{Q}$ eine „Nullmenge“ (Beispiel 4.1.5)?`,
    back: String.raw`Da $\mathbb{Q} = \{r_1, r_2, \dots\}$ abzählbar ist, überdecken die Intervalle $I_k = \left(r_k - \frac{\varepsilon}{2^{k+1}}, r_k + \frac{\varepsilon}{2^{k+1}}\right)$ ganz $\mathbb{Q}$ mit Gesamtlänge $\sum_{k=1}^\infty \frac{\varepsilon}{2^k} = \varepsilon$ für jedes beliebig kleine $\varepsilon > 0$.`,
    scriptRef: 'Beispiel 4.1.5, S. 40–41',
  },
  {
    id: 'f4-3',
    chapterId: 4,
    sectionId: '4.2',
    category: 'theorem',
    front: String.raw`Formuliere das Majorantenkriterium (Satz 4.2.1).`,
    back: String.raw`Gilt $|a_k| \leq b_k$ für alle $k \geq k_0$ und konvergiert die Majorante $\sum b_k$, so konvergiert auch $\sum a_k$ (sogar $\sum |a_k|$).`,
    scriptRef: 'Satz 4.2.1, S. 41',
  },
  {
    id: 'f4-4',
    chapterId: 4,
    sectionId: '4.2',
    category: 'theorem',
    front: String.raw`Wie lauten Quotienten- und Wurzelkriterium — und was gilt für $q = 1$?`,
    back: String.raw`- Quotient: $q = \lim \frac{|a_{n+1}|}{|a_n|}$ ($a_n \neq 0$)
- Wurzel: $q = \lim \sqrt[n]{|a_n|}$
**$q < 1$:** konvergent · **$q > 1$:** divergent · **$q = 1$:** **keine Aussage möglich!**
*(Das Wurzelkriterium ist schärfer als das Quotientenkriterium.)*`,
    scriptRef: 'Sätze 4.2.3, 4.2.4 & Bem. 4.2.6, S. 41–42',
  },
  {
    id: 'f4-5',
    chapterId: 4,
    sectionId: '4.2',
    category: 'theorem',
    front: String.raw`Welche Voraussetzungen verlangt das Leibniz-Kriterium?`,
    back: String.raw`$(a_n)$ muss eine **monoton fallende Nullfolge** sein. Dann konvergiert $\sum_{n=1}^{\infty} (-1)^{n-1} a_n$.
*(Beispiel: alternierende harmonische Reihe $\sum (-1)^{n-1}/n$.)*`,
    scriptRef: 'Satz 4.2.7 & Bsp. 4.2.8, S. 42–43',
  },
  {
    id: 'f4-6',
    chapterId: 4,
    sectionId: '4.3',
    category: 'definition',
    front: String.raw`Wann konvergiert eine Funktionenfolge $(f_n)$ **punktweise** gegen $f$ auf $D$?`,
    back: String.raw`Wenn für **jedes** feste $x \in D$ die Zahlenfolge $(f_n(x))$ gegen $f(x)$ konvergiert:
$$\forall x \in D : \lim_{n \to \infty} f_n(x) = f(x).$$`,
    scriptRef: 'Definition 4.3.2, S. 43',
  },
  {
    id: 'f4-7',
    chapterId: 4,
    sectionId: '4.4',
    category: 'definition',
    front: String.raw`Wie ist eine Potenzreihe mit Entwicklungspunkt $x_0$ definiert?`,
    back: String.raw`$$\sum_{n=0}^{\infty} a_n (x - x_0)^n \equiv a_0 + a_1(x - x_0) + a_2(x - x_0)^2 + \dots$$
mit Konvention $0^0 := 1$ (für $x = x_0$ konvergiert sie immer gegen $a_0$).`,
    scriptRef: 'Def. 4.4.1 & Bem. 4.4.2, S. 45–46',
  },
  {
    id: 'f4-8',
    chapterId: 4,
    sectionId: '4.4',
    category: 'pitfall',
    front: String.raw`Was darf man beim Konvergenzradius $0 < R < \infty$ einer Potenzreihe nicht vergessen?`,
    back: String.raw`Die **Randpunkte $x_0 - R$ und $x_0 + R$** müssen **gesondert** untersucht werden! Sie können beide, einer oder keiner in der Konvergenzmenge $D$ liegen.`,
    scriptRef: 'Bemerkung 4.4.7, S. 47',
  },
  {
    id: 'f4-9',
    chapterId: 4,
    sectionId: '4.5',
    category: 'formula',
    front: String.raw`Wie sind $\exp(x)$ und die Eulersche Zahl $e$ über Potenzreihen definiert?`,
    back: String.raw`$$\exp(x) := \sum_{n=0}^{\infty} \frac{x^n}{n!} \quad (R = \infty), \qquad e := \exp(1) = \sum_{n=0}^{\infty} \frac{1}{n!} \approx 2{,}71828.$$`,
    scriptRef: 'Def. 4.5.2 & 4.5.4, S. 48',
  },
  {
    id: 'f4-10',
    chapterId: 4,
    sectionId: '4.5',
    category: 'formula',
    front: String.raw`Wie lauten die Potenzreihendefinitionen von $\sin(x)$ und $\cos(x)$?`,
    back: String.raw`$$\sin(x) := \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{(2n+1)!} = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots$$
$$\cos(x) := \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n}}{(2n)!} = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots$$
*(Beide konvergieren auf ganz $\mathbb{R}$, $R = \infty$.)*`,
    scriptRef: 'Bemerkung 4.5.5, S. 49',
  },
];
