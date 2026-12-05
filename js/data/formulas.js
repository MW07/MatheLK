/* ============================================================================
   Formula & System Knowledge Base (20 Klausur-Systeme inkl. Nullstellen
   & ausführlicher "Wann benutze ich was?"-Erklärung)
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});

    MT.FORMULAS = {
        nullstellen: {
            id: 'nullstellen',
            title: 'Nullstellen bestimmen (Alle Verfahren)',
            category: 'Analysis',
            taskRef: 'Aufgabe 1, 6, 7',
            summary: 'Schnittpunkte mit der x-Achse finden, indem man f(x) = 0 mit dem passenden algebraischen Verfahren löst.',
            whenToUse: 'Immer wenn nach <strong>Schnittpunkten mit der $x$-Achse</strong>, <strong>Spannweite</strong>, <strong>Auftreffpunkten</strong>, <strong>Vorzeichenwechseln vor dem Integrieren</strong> oder nach $f\'(x) = 0$ (Extremstellen) bzw. $f(x) - g(x) = 0$ (Schnittstellen) gefragt ist. <strong>Verfahrenswahl:</strong> (1) Kommt $x$ nur einmal vor → direkt umstellen; (2) fehlt die Zahl ohne $x$ → ausklammern; (3) $x^2 + px + q = 0$ → pq-Formel; (4) nur $x^4$ und $x^2$ → Substitution $z = x^2$; (5) sonst ab Grad 3 → GTR/GeoGebra.',
            formula: 'f(x) = 0 \\quad \\text{(Umstellen · Ausklammern · pq-Formel · Substitution } z = x^2\\text{)}',
            steps: [
                '<strong>1. Direkt umstellen</strong> (wenn $x$ nur in einer Potenz vorkommt, z. B. $3x^2 - 12 = 0$): Potenz isolieren und Wurzel ziehen ($\\pm$ bei geraden Exponenten nicht vergessen!).',
                '<strong>2. Ausklammern &amp; Satz vom Nullprodukt</strong> (wenn <em>kein</em> absolutes Glied ohne $x$ vorhanden ist, z. B. $x^3 - 4x = 0$): Kleinste $x$-Potenz ausklammern $\\implies x(x^2 - 4) = 0 \\implies x_1 = 0$ oder $x^2 - 4 = 0$.',
                '<strong>3. pq-Formel</strong> (bei quadratischer Gleichung $ax^2 + bx + c = 0$): Zuerst durch $a$ teilen auf Normalform $x^2 + px + q = 0$, dann $x_{1,2} = -\\frac{p}{2} \\pm \\sqrt{(\\frac{p}{2})^2 - q}$.',
                '<strong>4. Substitution $z = x^2$</strong> (biquadratisch, z. B. $x^4 - 5x^2 + 4 = 0$): Ersetze $x^2$ durch $z \\implies z^2 - 5z + 4 = 0$, löse nach $z_1, z_2$ und mache die Rücksubstitution $x = \\pm\\sqrt{z}$ (nur für $z \\ge 0$).',
                '<strong>5. Ab Grad 3 mit Konstante</strong> (z. B. $x^3 - 2x^2 + x - 5 = 0$): In Teil B direkt mit GTR/GeoGebra lösen (<code>Nullstelle(f)</code> oder <code>Löse(f(x)=0)</code>).'
            ],
            example: '$f(x) = x^3 - 4x^2 + 3x = 0$: Kein absolutes Glied → $x$ ausklammern: $x(x^2 - 4x + 3) = 0 \\implies x_1 = 0$; Rest mit pq-Formel ($p = -4, q = 3$): $x_{2,3} = 2 \\pm \\sqrt{4 - 3} \\implies x_2 = 1, \\; x_3 = 3$.',
            tip: 'Prüfe vor der pq-Formel IMMER, ob vor $x^2$ wirklich eine $1$ steht! Und vergiss beim Ausklammern von $x$ niemals die Nullstelle $x_1 = 0$.'
        },
        parameter_bestimmen: {
            id: 'parameter_bestimmen',
            title: 'Parameter aus Punkt / Graph bestimmen',
            category: 'Analysis',
            taskRef: 'Aufgabe 1',
            summary: 'Unbekannten Parameter a oder c über einen gegebenen Punkt oder eine Nullstelle ablesen bzw. berechnen.',
            whenToUse: 'Wenn im Funktionsterm neben $x$ ein <strong>unbekannter Buchstabe ($a, c, k$)</strong> steht (Funktionenschar $f_a$) und dazu <em>eine</em> Zusatzinfo gegeben ist: z. B. „Graph verläuft durch $P(x_0 \\mid y_0)$“, „Nullstelle bei $x_0$“, „Steigung $f_a\'(x_0) = m$“ oder „Integral hat Wert $I$“.',
            formula: 'f(x_0) = y_0 \\implies \\text{nach dem Parameter auflösen}',
            steps: [
                'Lies einen markanten Punkt $P(x_0 \\mid y_0)$ (z. B. $y$-Achsenabschnitt, Nullstelle oder gegebenen Punkt) bzw. die Bedingung aus dem Text ab.',
                'Setze $x_0$ und $y_0$ in die Funktionsgleichung (bzw. Ableitung oder Stammfunktion) mit dem Parameter ein.',
                'Löse die entstandene Gleichung Schritt für Schritt nach dem Parameter auf.'
            ],
            example: 'Für $f_a(x) = a x^2 + 2$ mit $P(2 \\mid 10)$: $10 = a \\cdot 2^2 + 2 \\implies 8 = 4a \\implies a = 2$.',
            tip: 'In Teil A (ohne TR) sind die Werte so gewählt, dass sich Brüche sauber kürzen oder direkt im Kopf lösen lassen.'
        },
        stammfunktion: {
            id: 'stammfunktion',
            title: 'Stammfunktion bilden (Aufleiten)',
            category: 'Analysis',
            taskRef: 'Aufgabe 1, 6, 7',
            summary: 'Umkehrung der Ableitung für ganzrationale Funktionen mit der Potenzregel.',
            whenToUse: 'Immer wenn explizit nach einer <strong>Stammfunktion $F(x)$</strong> gefragt ist („Gib eine Stammfunktion an“, „Bestimme die Stammfunktion durch $Q(0 \\mid 3)$“) oder als erster Schritt zum <strong>Berechnen eines Integrals ohne GTR</strong>.',
            formula: 'f(x) = a \\cdot x^n \\implies F(x) = \\frac{a}{n+1} \\cdot x^{n+1} + C',
            steps: [
                'Erhöhe den Exponenten $n$ um $1$ (zu $n+1$).',
                'Teile den Vorfaktor $a$ durch den neuen Exponenten $n+1$.',
                'Eine Konstante $k$ wird zu $k \\cdot x$.',
                'Ist ein Punkt für $F$ vorgegeben (z. B. $F(1) = 4$), bestimme damit $+ C$.',
                'Probe: Leite $F(x)$ wieder ab – es muss exakt $f(x)$ herauskommen!'
            ],
            example: '$f(x) = 3x^2 - 4x + 5 \\implies F(x) = x^3 - 2x^2 + 5x$.',
            tip: 'Mache immer kurz die Ableitungsprobe $F\'(x) = f(x)$, um Vorzeichen- oder Bruchfehler sofort zu entdecken.'
        },
        flaecheninhalt_integral: {
            id: 'flaecheninhalt_integral',
            title: 'Bestimmtes Integral & Flächeninhalt',
            category: 'Analysis',
            taskRef: 'Aufgabe 1, 6',
            summary: 'Hauptsatz der Differential- und Integralrechnung zur Berechnung von Flächen zwischen Graph und x-Achse.',
            whenToUse: 'Unterscheide genau: Bei <strong>„Berechne das Integral $\\int_a^b f(x)\\,dx$“</strong> rechnest du einfach $F(b) - F(a)$ (kann negativ sein!). Bei <strong>„Berechne den Flächeninhalt“</strong> musst du <em>zuerst Nullstellen prüfen</em>, das Intervall dort teilen und um jedes Teilintegral Betragsstriche setzen!',
            formula: '\\int_a^b f(x)\\,dx = \\big[F(x)\\big]_a^b = F(b) - F(a)',
            steps: [
                'Prüfe bei Flächenaufgaben zuerst, ob $f$ im Intervall $[a; b]$ Nullstellen mit Vorzeichenwechsel hat.',
                'Falls ja: Teile das Intervall an den Nullstellen auf und bilde für jeden Teil den Betrag.',
                'Bestimme eine Stammfunktion $F(x)$ von $f(x)$.',
                'Berechne $F(\\text{oben}) - F(\\text{unten})$.'
            ],
            example: '$\\int_0^2 3x^2\\,dx = [x^3]_0^2 = 2^3 - 0^3 = 8$.',
            tip: 'Achtung bei negativem Integralwert: Ein Flächeninhalt ist immer positiv – setze Betragsstriche!'
        },
        baumdiagramm: {
            id: 'baumdiagramm',
            title: 'Baumdiagramm & Pfadregeln',
            category: 'Stochastik',
            taskRef: 'Aufgabe 2',
            summary: 'Mehrstufige Zufallsexperimente strukturieren und Wahrscheinlichkeiten mit 1. & 2. Pfadregel berechnen.',
            whenToUse: 'Immer bei <strong>mehrstufigen Zufallsexperimenten mit wenigen Stufen</strong> (meist 2–3 Züge), besonders wenn sich Wahrscheinlichkeiten ändern (<strong>ohne Zurücklegen</strong>, zwei verschiedene Maschinen/Urnen) oder wenn <strong>bedingte Wahrscheinlichkeiten</strong> gegeben sind. (Bei vielen <em>unabhängigen</em> Stufen mit festem $p$ stattdessen Binomialverteilung nutzen!)',
            formula: 'P(\\text{Pfad}) = p_1 \\cdot p_2 \\qquad \\text{und} \\qquad P(E) = \\sum P(\\text{günstige Pfade})',
            steps: [
                '1. Pfadregel (Produktregel): Entlang eines Pfades werden die Wahrscheinlichkeiten multipliziert.',
                '2. Pfadregel (Summenregel): Gehören mehrere Pfade zum Ereignis, werden ihre Endwahrscheinlichkeiten addiert.',
                'An jeder Verzweigung ist die Summe der abgehenden Äste immer gleich $1$.'
            ],
            example: 'Zweimal Ziehen ohne Zurücklegen aus 3 roten, 2 blauen Kugeln: $P(\\text{RR}) = \\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{6}{20} = \\frac{3}{10}$.',
            tip: 'Bei „ohne Zurücklegen“ verringert sich der Nenner auf der zweiten Stufe um 1!'
        },
        erwartungswert_tabelle: {
            id: 'erwartungswert_tabelle',
            title: 'Erwartungswert, Varianz & Standardabweichung (Tabelle)',
            category: 'Stochastik',
            taskRef: 'Aufgabe 3',
            summary: 'Aus einer Wahrscheinlichkeitsverteilung den Erwartungswert E(X), die Varianz Var(X) und die Standardabweichung σ berechnen.',
            whenToUse: 'Immer wenn eine <strong>Wertetabelle mit konkreten Ergebnissen $x_i$</strong> (z. B. Euro-Beträge, Punkte, Füllmengen in ml, Lieferzeiten) und zugehörigen Wahrscheinlichkeiten/Häufigkeiten vorliegt – also <em>keine</em> reine Trefferanzahl-Binomialverteilung!',
            formula: 'E(X) = \\sum_{i=1}^n x_i \\cdot P(X = x_i), \\quad \\operatorname{Var}(X) = \\sum_{i=1}^n (x_i - E(X))^2 \\cdot P(X = x_i)',
            steps: [
                'Prüfe ggf., ob die Summe aller Wahrscheinlichkeiten in der Tabelle $1$ ergibt (fehlender Wert = $1 - \\text{Rest}$).',
                'Multipliziere jeden Wert $x_i$ mit seiner Wahrscheinlichkeit $P(X=x_i)$ und addiere alle Produkte zu $E(X)$.',
                'Bilde für jeden Wert die quadrierte Abweichung $(x_i - E(X))^2$, multipliziere mit $P(X=x_i)$ und addiere zur Varianz $\\operatorname{Var}(X)$.',
                'Ziehe die Wurzel für die Standardabweichung: $\\sigma = \\sqrt{\\operatorname{Var}(X)}$.'
            ],
            example: 'Für $x_1 = -6$ ($\\frac{1}{8}$), $x_2 = 0$ ($\\frac{3}{4}$), $x_3 = 6$ ($\\frac{1}{8}$) gilt $E(X) = 0$, $\\operatorname{Var}(X) = 9$ und $\\sigma = 3$.',
            tip: 'In Teil A (ohne TR) ergeben die Varianzen saubere Quadratzahlen oder einfache Brüche – prüfe bei krummen Zahlen deine Rechnung!'
        },
        faires_spiel: {
            id: 'faires_spiel',
            title: 'Faires Spiel beurteilen & fair gestalten',
            category: 'Stochastik',
            taskRef: 'Aufgabe 4',
            summary: 'Prüfen, ob ein Glücksspiel fair ist, und Einsatz oder Auszahlung so bestimmen, dass der erwartete Reingewinn 0 € beträgt.',
            whenToUse: 'Bei Signalwörtern wie <strong>„Ist das Spiel fair?“</strong>, <strong>„Bestimme Einsatz $e$ / Hauptgewinn $a$ für Fairness“</strong>, <strong>„günstig für Spieler/Betreiber“</strong> oder <strong>„Überschuss bei 100 Spielen“</strong>.',
            formula: 'E(G) = 0 \\iff E(\\text{Auszahlung}) = \\text{Einsatz}',
            steps: [
                'Unterscheide klar zwischen <strong>Auszahlung $X$</strong> und <strong>Reingewinn $G = X - \\text{Einsatz}$</strong>.',
                'Berechne den Erwartungswert $E(G)$ (oder $E(X)$ und vergleiche ihn mit dem Einsatz).',
                'Ist $E(G) = 0$, ist das Spiel fair. Ist $E(G) < 0$, verliert der Spieler auf lange Sicht (Vorteil Betreiber); bei $E(G) > 0$ gewinnt der Spieler.',
                'Soll ein Spiel fair gemacht werden, setze $E(X) = \\text{Einsatz}$ (bzw. $E(G) = 0$) und löse nach der gesuchten Größe auf.'
            ],
            example: 'Bei $2\\text{ €}$ Einsatz und Auszahlungen $0\\text{ €}$ ($\\frac{1}{2}$), $2\\text{ €}$ ($\\frac{1}{4}$), $6\\text{ €}$ ($\\frac{1}{4}$) ist $E(X) = 2\\text{ €} = \\text{Einsatz} \\implies$ faires Spiel.',
            tip: 'Formuliere am Ende immer einen klaren Antwortsatz („Da $E(G) = 0$ ist, ist das Spiel fair.“).'
        },
        bernoulli_klein: {
            id: 'bernoulli_klein',
            title: 'Bernoulli-Formel & Binomialkoeffizient (Einzelwsk.)',
            category: 'Stochastik',
            taskRef: 'Aufgabe 5, 8',
            summary: 'Wahrscheinlichkeit für genau k Treffer bei n unabhängigen Versuchen mit konstanter Trefferwahrscheinlichkeit p.',
            whenToUse: 'Nutze die <strong>Einzelwahrscheinlichkeit (<code>binomPdf</code> / Bernoulli-Formel)</strong> immer bei <strong>„genau $k$ Treffer“</strong> ($P(X = k)$) – NICHT bei „höchstens“ oder „mindestens“ (dafür nimmst du die <em>kumulierte</em> Verteilung!). Voraussetzung: genau 2 Ausgänge und konstantes $p$ bei $n$ unabhängigen Versuchen.',
            formula: 'P(X = k) = \\binom{n}{k} \\cdot p^k \\cdot (1 - p)^{n-k}, \\qquad \\binom{n}{k} = \\frac{n!}{k!(n-k)!}',
            steps: [
                'Prüfe die Bernoulli-Bedingungen: genau 2 Ausgänge (Treffer/Niete) und konstante Wahrscheinlichkeit $p$.',
                'Bestimme $n$ (Anzahl Versuche), $p$ (Trefferwahrscheinlichkeit) und $k$ (Trefferanzahl).',
                'Berechne $\\binom{n}{k}$ (Anzahl der Pfade mit $k$ Treffern, z. B. $\\binom{4}{2} = 6$).',
                'Multipliziere mit $p^k \\cdot (1-p)^{n-k}$.'
            ],
            example: '$n=4, p=\\frac{1}{2}, k=2$: $P(X=2) = \\binom{4}{2} \\cdot (\\frac{1}{2})^2 \\cdot (\\frac{1}{2})^2 = 6 \\cdot \\frac{1}{16} = \\frac{3}{8}$.',
            tip: 'Für „mindestens 1 Treffer“ ist das Gegenereignis fast immer schneller: $P(X \\ge 1) = 1 - P(X = 0)$.'
        },
        rekonstruktion: {
            id: 'rekonstruktion',
            title: 'Funktionsgleichung rekonstruieren (Steckbrief)',
            category: 'Analysis',
            taskRef: 'Aufgabe 6',
            summary: 'Aus gegebenen Eigenschaften (Punkte, Extremstellen, Wendestellen, Symmetrie) ein LGS aufstellen und lösen.',
            whenToUse: 'Immer wenn der <strong>Funktionsterm $f(x)$ noch NICHT gegeben ist</strong>, sondern erst aus Eigenschaften (Punkte, Hoch-/Tiefpunkt, Wendepunkt, „knickfrei“, Symmetrie) bestimmt werden muss („Bestimme eine Gleichung von $f$“, „Rekonstruiere $f$“).',
            formula: 'f(x) = ax^3 + bx^2 + cx + d \\quad (\\text{Grad } 3 \\implies 4 \\text{ Bedingungen})',
            steps: [
                'Stelle den allgemeinen Ansatz auf (bei Achsensymmetrie nur gerade Exponenten, bei Punktsymmetrie nur ungerade).',
                'Bilde die Ableitungen $f\'(x)$ und $f\'\'(x)$.',
                'Übersetze jede Eigenschaft in eine Gleichung: Punkt $(x_0 \\mid y_0) \\to f(x_0)=y_0$; Extremstelle $\\to f\'(x_0)=0$; Wendestelle $\\to f\'\'(x_0)=0$; Steigung $m \\to f\'(x_0)=m$.',
                'Löse das lineare Gleichungssystem (LGS) mit dem GTR/GeoGebra oder per Hand.'
            ],
            example: 'Parabel durch $(0 \\mid 2)$ mit Tiefpunkt $(2 \\mid -2)$: $c=2$, $4a+2b+2=-2$, $4a+b=0 \\implies f(x) = x^2 - 4x + 2$.',
            tip: 'Du brauchst immer genau so viele Gleichungen wie unbekannte Parameter!'
        },
        gerade_zwei_punkte: {
            id: 'gerade_zwei_punkte',
            title: 'Geradengleichung aus zwei Punkten',
            category: 'Analysis',
            taskRef: 'Aufgabe 6',
            summary: 'Steigung m mit dem Differenzenquotienten berechnen und anschließend den y-Achsenabschnitt b bestimmen.',
            whenToUse: 'Wenn <strong>zwei Punkte</strong> $P_1(x_1 \\mid y_1)$ und $P_2(x_2 \\mid y_2)$ gegeben sind und die <strong>Gerade / Sekante</strong> durch beide Punkte gesucht ist. (Ist nur <em>ein</em> Punkt + Ableitung gegeben, nutze stattdessen die <em>Tangentenformel</em>!)',
            formula: 'g(x) = m \\cdot x + b, \\qquad m = \\frac{y_2 - y_1}{x_2 - x_1}',
            steps: [
                'Berechne die Steigung $m = \\frac{y_2 - y_1}{x_2 - x_1}$.',
                'Setze $m$ und die Koordinaten eines Punktes (z. B. $P_1(x_1 \\mid y_1)$) in $y = m \\cdot x + b$ ein.',
                'Löse nach $b$ auf und notiere die fertige Gleichung $g(x) = mx + b$.'
            ],
            example: '$A(1 \\mid 3), B(3 \\mid 7)$: $m = \\frac{7-3}{3-1} = 2$. Mit $A$: $3 = 2\\cdot 1 + b \\implies b = 1 \\implies g(x) = 2x + 1$.',
            tip: 'Mache die Probe mit dem zweiten Punkt $B$, um Rechenfehler auszuschließen.'
        },
        optimierung: {
            id: 'optimierung',
            title: 'Optimierungsaufgabe (Figur unter Graph)',
            category: 'Analysis',
            taskRef: 'Aufgabe 6',
            summary: 'Zielfunktion für Flächeninhalt oder Umfang einer geometrischen Figur (Rechteck/Dreieck) aufstellen und maximieren.',
            whenToUse: 'Bei Signalwörtern wie <strong>„maximaler Flächeninhalt“</strong>, <strong>„größtmöglicher Abstand“</strong>, <strong>„minimaler Materialverbrauch“</strong> in Abhängigkeit von einer variablen Stelle $u$ (z. B. Rechteck oder Dreieck unter einem Graphen).',
            formula: 'A(u) = \\text{Grundseite}(u) \\cdot \\text{Höhe}(u), \\quad A\'(u) = 0 \\text{ und } A\'\'(u) < 0',
            steps: [
                'Hauptbedingung: Schreibe die gesuchte Größe (z. B. Rechteckfläche $A = u \\cdot v$ oder Dreiecksfläche $A = \\frac{1}{2} \\cdot u \\cdot v$).',
                'Nebenbedingung: Der Eckpunkt liegt auf dem Graphen, also gilt $v = f(u)$.',
                'Zielfunktion: Setze $v = f(u)$ ein, sodass $A(u)$ nur noch von $u$ abhängt.',
                'Bestimme das Maximum über $A\'(u) = 0$, prüfe $A\'\'(u) < 0$ und vergleiche ggf. mit den Intervallrändern.'
            ],
            example: 'Rechteck unter $f(x) = -x^2 + 9$ im 1. Quadranten: $A(u) = u \\cdot (-u^2 + 9) = -u^3 + 9u$. $A\'(u) = -3u^2 + 9 = 0 \\implies u = \\sqrt{3}$.',
            tip: 'Gib am Ende immer sowohl die optimale Stelle $u$ als auch den maximalen Flächeninhalt $A(u)$ an!'
        },
        schnittpunkte: {
            id: 'schnittpunkte',
            title: 'Schnittpunkte zweier Graphen',
            category: 'Analysis',
            taskRef: 'Aufgabe 6, 7',
            summary: 'Funktionsterme gleichsetzen, Differenzfunktion bilden und Nullstellen berechnen.',
            whenToUse: 'Immer wenn zwei Funktionen $f$ und $g$ gegeben sind und gefragt wird: <strong>„Wo schneiden/treffen sich die Graphen?“</strong> oder als Pflicht-Vorbereitung für die <strong>Fläche zwischen zwei Graphen</strong>.',
            formula: 'f(x) = g(x) \\iff f(x) - g(x) = 0',
            steps: [
                'Setze die beiden Funktionsterme gleich: $f(x) = g(x)$.',
                'Bringe alles auf eine Seite: $d(x) = f(x) - g(x) = 0$.',
                'Löse die Gleichung (Ausklammern, pq-Formel oder GTR/GeoGebra).',
                'Setze die gefundenen $x$-Werte in $f(x)$ oder $g(x)$ ein, um die vollständigen Schnittpunkte $S(x \\mid y)$ anzugeben.'
            ],
            example: '$f(x) = x^2$ und $g(x) = 2x + 3 \\implies x^2 - 2x - 3 = 0 \\implies x_1 = -1, x_2 = 3$.',
            tip: 'Wenn nach Schnittpunkten (nicht nur Schnittstellen) gefragt ist, gehören die $y$-Koordinaten zwingend dazu!'
        },
        integral_interpretieren: {
            id: 'integral_interpretieren',
            title: 'Vorgegebenes Integral im Sachzusammenhang deuten',
            category: 'Analysis',
            taskRef: 'Aufgabe 6',
            summary: 'Das Integral über eine Änderungsrate ergibt die gesamte Bestandsänderung im angegebenen Intervall.',
            whenToUse: 'Wenn ein fertiges Integral (z. B. $\\int_0^4 f(t)\\,dt = 12$ oder $\\frac{1}{6}\\int_0^6 f(t)\\,dt$) bereits dasteht und die Aufgabe lautet: <strong>„Deute / Interpretiere im Sachzusammenhang“</strong>. Hier musst du nicht rechnen, sondern <em>Zeitraum + Größe mit Einheit + Wert</em> sauber formulieren!',
            formula: '\\int_{t_1}^{t_2} f(t)\\,dt = \\text{Gesamtänderung des Bestands zwischen } t_1 \\text{ und } t_2',
            steps: [
                'Prüfe die Einheit der $x$-Achse (z. B. Stunden) und der $y$-Achse (z. B. Liter pro Stunde).',
                'Multipliziere die Einheiten: $\\frac{\\text{Liter}}{\\text{h}} \\cdot \\text{h} = \\text{Liter}$ – das ist die Einheit des Integrals.',
                'Berücksichtige das Vorzeichen: Positiv = Zunahme, Negativ = Abnahme.',
                'Bei $\\frac{1}{b-a} \\int_a^b f(x)\\,dx$ handelt es sich um den durchschnittlichen Funktionswert (Mittelwert) auf $[a; b]$.'
            ],
            example: 'Ist $f(t)$ die Zuflussrate in $\\text{m}^3/\\text{h}$, so gibt $\\int_2^5 f(t)\\,dt = 12$ an, dass zwischen der 2. und 5. Stunde insgesamt $12\\,\\text{m}^3$ Wasser hinzugekommen sind.',
            tip: 'Nenne in deiner Antwort immer: 1. Zeitraum (Grenzen), 2. Sachgröße mit Einheit, 3. den konkreten Zahlenwert.'
        },
        abstand_punkte: {
            id: 'abstand_punkte',
            title: 'Abstand zwischen zwei Punkten (Pythagoras)',
            category: 'Analysis',
            taskRef: 'Aufgabe 7',
            summary: 'Direkte Luftlinien-Entfernung zwischen zwei Punkten P und Q im Koordinatensystem.',
            whenToUse: 'Bei Signalwörtern wie <strong>„direkter Abstand“</strong>, <strong>„Luftlinie“</strong> oder <strong>„Länge eines geraden Seils / einer Verbindung“</strong> zwischen zwei Punkten (z. B. Hoch- und Tiefpunkt). Nicht verwechseln mit dem <em>vertikalen</em> Abstand $f(x) - g(x)$!',
            formula: 'd(P, Q) = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
            steps: [
                'Bestimme zuerst die genauen Koordinaten beider Punkte $P(x_1 \\mid y_1)$ und $Q(x_2 \\mid y_2)$ (z. B. Hoch- und Tiefpunkt).',
                'Berechne $\\Delta x = x_2 - x_1$ und $\\Delta y = y_2 - y_1$.',
                'Setze in die Abstandsformel $d = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$ ein.'
            ],
            example: '$P(1 \\mid 4)$ und $Q(4 \\mid 0)$: $d = \\sqrt{(4-1)^2 + (0-4)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$.',
            tip: 'Achte bei Anwendungsaufgaben auf den Maßstab der Achsen (z. B. $1\\text{ LE} = 10\\text{ m}$).'
        },
        steigung_tangente: {
            id: 'steigung_tangente',
            title: 'Steigung & Tangente an einer Stelle x₀',
            category: 'Analysis',
            taskRef: 'Aufgabe 7',
            summary: 'Momentane Änderungsrate f\'(x₀) bestimmen und die zugehörige Tangentengleichung aufstellen.',
            whenToUse: 'Wenn nach der <strong>momentanen Steigung</strong>, dem <strong>Steigungswinkel</strong> ($\\tan(\\alpha) = f\'(x_0)$), der <strong>Tangente</strong> (oder Wendetangente) an <em>einer</em> Stelle $x_0$ oder nach <strong>parallelen Tangenten</strong> ($f\'(x_0) = m$) gefragt ist.',
            formula: 't(x) = f\'(x_0) \\cdot (x - x_0) + f(x_0)',
            steps: [
                'Berechne den Funktionswert $y_0 = f(x_0)$ (Berührpunkt $B(x_0 \\mid y_0)$).',
                'Bilde die 1. Ableitung $f\'(x)$ und berechne die Steigung $m = f\'(x_0)$.',
                'Setze $m, x_0, y_0$ in $t(x) = m(x - x_0) + y_0$ ein und vereinfache zu $t(x) = mx + b$.'
            ],
            example: '$f(x) = x^2$ an $x_0 = 2$: $f(2) = 4$, $f\'(2) = 4 \\implies t(x) = 4(x - 2) + 4 = 4x - 4$.',
            tip: 'Der Steigungswinkel $\\alpha$ ergibt sich über $\\tan(\\alpha) = f\'(x_0)$.'
        },
        flaeche_zwei_funktionen: {
            id: 'flaeche_zwei_funktionen',
            title: 'Fläche zwischen zwei Funktionsgraphen',
            category: 'Analysis',
            taskRef: 'Aufgabe 7',
            summary: 'Eingeschlossenen Flächeninhalt zwischen f und g über das Integral der Differenzfunktion berechnen.',
            whenToUse: 'Immer wenn die gesuchte Fläche <strong>von ZWEI Graphen $f$ und $g$</strong> begrenzt wird (z. B. „Fläche zwischen Bogen und Rampe“, „Wiesenfläche zwischen Fluss und Radweg“). Statt nur $f$ integrierst du immer die Differenz $f(x) - g(x)$!',
            formula: 'A = \\left| \\int_{x_1}^{x_2} \\big(f(x) - g(x)\\big)\\,dx \\right|',
            steps: [
                'Bestimme alle Schnittstellen von $f$ und $g$ durch $f(x) = g(x)$.',
                'Diese Schnittstellen sind die Integrationsgrenzen $x_1, x_2, \\dots$ (bzw. teile ein vorgegebenes Intervall an den Schnittstellen auf).',
                'Bilde die Differenzfunktion $d(x) = f(x) - g(x)$ und integriere von Schnittstelle zu Schnittstelle.',
                'Addiere die Beträge der Teilintegrale.'
            ],
            example: 'Zwischen $f(x) = 4 - x^2$ und $g(x) = x^2 - 4$ (Schnittstellen $\\pm 2$): $A = \\int_{-2}^{2} (8 - 2x^2)\\,dx = \\frac{64}{3} \\approx 21{,}33$.',
            tip: 'Wenn du nicht weißt, welcher Graph oben liegt, setze einfach Betragsstriche um jedes Teilintegral zwischen zwei benachbarten Schnittstellen!'
        },
        bedingte_schnitt_wsk: {
            id: 'bedingte_schnitt_wsk',
            title: 'Bedingte Wahrscheinlichkeit vs. Schnittwahrscheinlichkeit',
            category: 'Stochastik',
            taskRef: 'Aufgabe 2, 8',
            summary: 'Klare Unterscheidung zwischen „sowohl A als auch B“ P(A ∩ B) und „B unter der Bedingung A“ P_A(B).',
            whenToUse: '<strong>Schnittwahrscheinlichkeit $P(A \\cap B)$:</strong> Signalwörter „sowohl … als auch“, „und gleichzeitig“ (Grundmenge = <em>alle</em>).<br><strong>Bedingte Wahrscheinlichkeit $P_A(B)$:</strong> Signalwörter „unter den …“, „sofern …“, „wenn man weiß, dass …“, „von den positiv Getesteten …“ (Grundmenge wird auf $A$ eingeschränkt!).',
            formula: 'P_A(B) = \\frac{P(A \\cap B)}{P(A)} \\qquad \\text{bzw.} \\qquad P(A \\cap B) = P(A) \\cdot P_A(B)',
            steps: [
                'Schnittwahrscheinlichkeit $P(A \\cap B)$: Beide Ereignisse treten gleichzeitig ein (Grundmenge sind <em>alle</em> Fälle).',
                'Bedingte Wahrscheinlichkeit $P_A(B)$: Man weiß bereits, dass $A$ eingetreten ist (Grundmenge wird auf $A$ eingeschränkt).',
                'Erstelle bei Unklarheiten eine Vierfeldertafel oder ein Baumdiagramm.',
                'Stochastische Unabhängigkeit prüfen: $P(A \\cap B) = P(A) \\cdot P(B)$ bzw. $P_A(B) = P(B)$.'
            ],
            example: 'Sind $10\\%$ defekt ($D$) und $9\\%$ defekt mit Alarm ($D \\cap A$), bei insgesamt $15\\%$ Alarm ($A$), so gilt $P_A(D) = \\frac{0{,}09}{0{,}15} = 0{,}60$.',
            tip: 'Die bekannte Bedingung steht immer im <em>Index</em> (unten) und im <em>Nenner</em> des Bruchs!'
        },
        kumulative_wsk: {
            id: 'kumulative_wsk',
            title: 'Kumulierte Wahrscheinlichkeiten (Binomialverteilung)',
            category: 'Stochastik',
            taskRef: 'Aufgabe 8',
            summary: 'Umformung von „höchstens“, „mindestens“, „weniger als“, „mehr als“ und Intervallen für GTR/GeoGebra.',
            whenToUse: 'Nutze die <strong>kumulierte Binomialverteilung (<code>binomCdf</code> / $F_{n;p}(k)$)</strong> IMMER dann, wenn nach einem <strong>Bereich von Trefferanzahlen</strong> gefragt ist: <strong>„höchstens“</strong> ($\\le k$), <strong>„weniger als“</strong> ($\\le k-1$), <strong>„mindestens“</strong> ($1 - P(X \\le k-1)$), <strong>„mehr als“</strong> ($1 - P(X \\le k)$) oder <strong>„zwischen $a$ und $b$“</strong>. (Bei <em>genau</em> $k$ Treffern hingegen <code>binomPdf</code> nutzen!)',
            formula: 'P(X \\le k) = F_{n;p}(k), \\quad P(X \\ge k) = 1 - P(X \\le k-1), \\quad P(a \\le X \\le b) = F(b) - F(a-1)',
            steps: [
                'Höchstens $k$: $P(X \\le k)$ (direkt mit <code>binomCdf</code> / GeoGebra).',
                'Weniger als $k$: $P(X < k) = P(X \\le k - 1)$.',
                'Mindestens $k$: $P(X \\ge k) = 1 - P(X \\le k - 1)$.',
                'Mehr als $k$: $P(X > k) = 1 - P(X \\le k)$.',
                'Zwischen $a$ und $b$ (inkl.): $P(a \\le X \\le b) = P(X \\le b) - P(X \\le a - 1)$.'
            ],
            example: 'Bei $n = 20, p = 0{,}3$: $P(X \\ge 8) = 1 - P(X \\le 7)$.',
            tip: 'Schreibe vor der Eingabe in den GTR/GeoGebra immer erst die Ungleichung mit $\\le$ auf – das verhindert Off-by-One-Fehler!'
        },
        mu_sigma_bernoulli: {
            id: 'mu_sigma_bernoulli',
            title: 'Erwartungswert μ, Standardabweichung σ & Histogramme',
            category: 'Stochastik',
            taskRef: 'Aufgabe 5, 8',
            summary: 'Kennwerte einer Binomialverteilung berechnen und daraus das passende Histogramm erkennen.',
            whenToUse: 'Immer wenn $X$ <strong>binomialverteilt</strong> ist (feste $n$ und $p$) und nach dem <strong>durchschnittlichen Trefferwert $\\mu$</strong>, der <strong>Streuung $\\sigma$</strong> oder dem <strong>Zuordnen/Beschreiben eines Histogramms</strong> gefragt ist. (Viel schneller als die Tabellenformel!)',
            formula: '\\mu = n \\cdot p, \\qquad \\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)}',
            steps: [
                'Berechne $\\mu = n \\cdot p$: Der höchste Balken (Peak) des Histogramms liegt bei $k \\approx \\mu$.',
                'Prüfe die Symmetrie: Für $p = 0{,}5$ ist das Histogramm exakt symmetrisch; für $p < 0{,}5$ rechtsschief, für $p > 0{,}5$ linksschief.',
                'Je größer $\\sigma = \\sqrt{np(1-p)}$, desto breiter und flacher ist das Histogramm.'
            ],
            example: 'Für $n = 20, p = 0{,}3$ ist $\\mu = 6$ und $\\sigma = \\sqrt{20 \\cdot 0{,}3 \\cdot 0{,}7} \\approx 2{,}05$.',
            tip: 'Zum Aussortieren falscher Histogramme reichen meist der Peak bei $\\mu = n \\cdot p$ und der maximale $k$-Wert $n$.'
        },
        drei_mal_mindestens: {
            id: 'drei_mal_mindestens',
            title: 'Drei-Mal-Mindestens-Aufgabe (n oder p bestimmen)',
            category: 'Stochastik',
            taskRef: 'Aufgabe 8',
            summary: 'Mindestanzahl n an Versuchen (oder Mindestwahrscheinlichkeit p) berechnen, damit mit mindestens α mindestens 1 Treffer eintritt.',
            whenToUse: 'Erkennst du sofort an den <strong>drei „mindestens“</strong> im Text: „Wie viele Versuche $n$ (oder wie groß $p$) <strong>mindestens</strong>, damit mit <strong>mindestens</strong> $95\\%$ Wahrscheinlichkeit <strong>mindestens</strong> $1$ Treffer eintritt?“ (Bei „mindestens $k > 1$ Treffer“ stattdessen durch Probieren mit <code>binomCdf</code> wie bei der Busfahrt-Aufgabe!)',
            formula: 'P(X \\ge 1) \\ge \\alpha \\iff 1 - (1 - p)^n \\ge \\alpha \\iff n \\ge \\frac{\\ln(1 - \\alpha)}{\\ln(1 - p)}',
            steps: [
                'Stelle die Ungleichung über das Gegenereignis auf: $1 - P(X = 0) \\ge \\alpha$, also $1 - (1 - p)^n \\ge \\alpha$.',
                'Isoliere die Potenz: $(1 - p)^n \\le 1 - \\alpha$.',
                'Wende den Logarithmus $\\ln$ an: $n \\cdot \\ln(1 - p) \\le \\ln(1 - \\alpha)$.',
                'Teile durch $\\ln(1 - p)$ – <strong>Achtung:</strong> Da $\\ln(1 - p) < 0$ ist, dreht sich das Ungleichheitszeichen um! Runde $n$ immer <strong>auf</strong>.'
            ],
            example: 'Für $p = 0{,}2$ und $\\alpha = 0{,}95$: $n \\ge \\frac{\\ln(0{,}05)}{\\ln(0{,}8)} \\approx 13{,}43 \\implies n = 14$.',
            tip: 'Vergiss niemals das Umdrehen des Ungleichheitszeichens beim Teilen durch $\\ln(1 - p) < 0$!'
        }
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
