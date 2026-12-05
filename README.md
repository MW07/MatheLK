# Mathe Q2 Klausur-Trainer (Analysis & Stochastik)

Interaktiver Klausur-Trainer für die Q2 (1. Halbjahr, 2. Klausur) mit Aufgabengenerator (Teil A hilfsmittelfrei & Teil B mit GTR/GeoGebra), WIN-Arbeitsblättern, Beispielklausur-Modus mit Timer, integrierter Formelsammlung (`abitur.nrw`) und GeoGebra Classic.

## Projektstruktur

```text
MatheLK/
├── index.html                      # HTML-Grundgerüst (direkt im Browser startbar)
├── css/
│   └── styles.css                  # Warm-Cream / Dark-Theme, PC/iPad/Handy-Layouts, Druck-Styles
├── js/
│   ├── state.js                    # Zentraler Zustand & Konstanten
│   ├── math-utils.js               # Mathe-Helfer, überlaufsichere Binomialverteilung & KaTeX-Cache
│   ├── diagrams.js                 # Dark-Mode-fähige SVG-Diagramme (Baum, Histogramm, Rampe)
│   ├── data/
│   │   ├── formulas.js             # 19 Klausur-Systeme & Rechenrezepte
│   │   └── formelsammlung.js       # Offizielle Formelsammlung (abitur.nrw ab 2026)
│   ├── generators/
│   │   ├── tasks-part-a.js         # Aufgaben 1–5 (Teil A · ohne TR)
│   │   ├── tasks-part-b.js         # Aufgaben 6–8 (Teil B · mit TR / GeoGebra)
│   │   └── tasks-win.js            # 7 WIN-Arbeitsblätter (Original + Variationen)
│   ├── ui/
│   │   ├── cards.js                # Aufgabenkarten & Sammel-Umschalter für Lösungen
│   │   ├── practice.js             # Tab „Übungsaufgaben“
│   │   ├── win.js                  # Tab „Übungsaufgaben WIN“ (einzelnes Nachrendern)
│   │   ├── exam.js                 # Tab „Beispielklausur“ + Timer (Start/Pause/Reset)
│   │   ├── formulas-ui.js          # Tab „Formeln & Systeme“ + Erklär-Modal
│   │   └── panels.js               # GeoGebra- & Formelsammlung-Split-Panels
│   └── app.js                      # Navigation, Layout-Engine, Theme & Tastaturkürzel
└── tests/
    └── verify-math.mjs             # Automatisierte Mathe- & LaTeX-Prüfung (Node.js)
```

## Starten

Einfach `index.html` per Doppelklick im Browser öffnen (funktioniert komplett ohne Build-Schritt über `file://` sowie über jeden lokalen Webserver).

## Automatisierte Tests ausführen

```bash
node tests/verify-math.mjs
```
