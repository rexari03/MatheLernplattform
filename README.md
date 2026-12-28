# Mathematik 3 — Analysis | Interaktive Lernplattform

Interaktive Web-Lernplattform zur Vorlesung **Mathematik 3 — Analysis** (Prof. Dr. Adrian Pigors, Hochschule Hannover, Wintersemester 2026/27) mit **12 Kapiteln** und **48 Abschnitten**.

## Features

- **Strukturierter Skript-Begleiter**: 12 Kapitel / 48 Abschnitte mit Definitionen, Sätzen, Lemmata, Korollaren, Beispielen, Bemerkungen, typischen Stolperfallen und Beweisideen — sauber gerendert mit **KaTeX**.
- **Interaktive Analysis-Labore**: Visualisierungen zu ε-N-Folgenkonvergenz, Partialsummen/Reihen, ε-δ-Stetigkeit, Ableitung & Kurvendiskussion, Newton-Verfahren & Taylor-Polynomen, Riemann-/Treppensummen sowie Gradient & Höhenlinien.
- **Lernkontrolle & Klausurtrainer**: Single-Choice-, Wahr/Falsch- und numerische Aufgaben nach Kapitel und Schwierigkeitsgrad mit Erklärungen, Hinweisen und Skriptverweisen.
- **Spaced-Repetition-Karteikarten**: Leitner-basiertes SRS (Boxen 1–5) für Definitionen, Sätze, Formeln, Beispiele, Stolperfallen und Beweisideen.
- **Formelsammlung**: Durchsuchbare LaTeX-Referenz mit Anwendungsbedingungen und Tags.
- **Fortschritt & Statistik**: Lokale Speicherung im Browser (`localStorage`) mit Abschnittsstatus, Lernzielen, Notizen, Konfidenz, Streak und Klausurergebnissen.

## Lokale Entwicklung

### Voraussetzungen

- Node.js **22+** (getestet mit Node v26.10.0)
- npm **10+**

### Befehle

```bash
# Abhängigkeiten installieren
npm install

# Entwicklungsserver starten
npm run dev

# TypeScript-Typprüfung ausführen
npm run typecheck

# Produktions-Build erstellen (Ausgabe in dist/)
npm run build

# Produktions-Build lokal vorschauen
npm run preview
```

## Auf GitHub veröffentlichen & GitHub Pages aktivieren

1. **Neues GitHub-Repository anlegen** (z. B. `MatheLernplattform`, ohne README/.gitignore/Lizenz zu initialisieren).
2. **Lokales Repository verbinden und pushen**:
   ```bash
   git add .
   git commit -m "Initial commit: Mathematik 3 Analysis Lernplattform"
   git remote add origin https://github.com/<DEIN-USER>/<DEIN-REPO>.git
   git push -u origin main
   ```
3. **GitHub Pages aktivieren**:
   - Im GitHub-Repository auf **Settings** → **Pages** gehen.
   - Unter **Build and deployment** → **Source** die Option **GitHub Actions** auswählen.
4. **Automatisches Deployment**:
   - Der Workflow [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) startet automatisch bei jedem Push auf `main` (oder manuell unter **Actions** → **Deploy to GitHub Pages** → **Run workflow**).
   - Nach Abschluss ist die Plattform unter `https://<DEIN-USER>.github.io/<DEIN-REPO>/` erreichbar.
   - Durch `base: './'` in `vite.config.ts` und `public/.nojekyll` funktionieren alle Assets ohne zusätzliche Pfad-Anpassungen unter jedem Subpfad.

## Tech-Stack

- React 19 & TypeScript (strict mode)
- Vite
- KaTeX
- Lucide React
- GitHub Pages & GitHub Actions
