/* ============================================================================
   Task Generators – Teil B (Aufgaben 6–8 · Mit Hilfsmitteln / GTR / GeoGebra)
   Mit ausführlichen, kleinschrittigen Rechenwegen
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { pickFresh, shuffle, fmtDE, signedConst, leadCoef, binomCDF, solStep } = MT.utils;
    const { createHistogramSVG } = MT.diagrams;

    MT.TASK_GENERATORS = MT.TASK_GENERATORS || {};

    // -------------------------------------------------------------------------
    // AUFGABE 6 (Teil B · MIT TR): Rekonstruktion, Gerade, Optimierung, Schnitt, Integral
    // -------------------------------------------------------------------------
    MT.TASK_GENERATORS[6] = (diff) => {
        if (diff === 'einfach') {
            const type = pickFresh('t6_e_type', [0, 1]);
            if (type === 0) {
                const cfg = pickFresh('t6_e0', [
                    { a: 1, xH: 2, xB: 3, ctx: 'die Zuflussrate von Wasser in Litern/min ($t$ in min)', unit: 'Liter', time: 'Minuten' },
                    { a: 0.5, xH: 4, xB: 6, ctx: 'die Besucher-Zustromrate in Personen/h ($t$ in h)', unit: 'Personen', time: 'Stunden' },
                    { a: 2, xH: 2, xB: 3, ctx: 'die Förderleistung einer Pumpe in $\\text{m}^3/\\text{h}$ ($t$ in h)', unit: '$\\text{m}^3$', time: 'Stunden' }
                ]);
                const { a, xH, xB, ctx, unit, time } = cfg;
                const bCoef = 2 * a * xH;
                const yH = a * xH * xH;
                const yB = -a * xB * xB + bCoef * xB;
                const m = yB / xB;
                const xNull = 2 * xH;
                const uOpt = (4 * xH) / 3;
                const fuOpt = -a * uOpt * uOpt + bCoef * uOpt;
                const aMax = uOpt * fuOpt;
                const intVal = (4 * a * Math.pow(xH, 3)) / 3;
                return {
                    num: 6, part: 'B',
                    title: 'Parabel durch Ursprung: Rekonstruktion, Rechteck-Optimierung & Integral',
                    category: 'Analysis', points: 16,
                    formulas: ['rekonstruktion', 'nullstellen', 'gerade_zwei_punkte', 'optimierung', 'schnittpunkte', 'integral_interpretieren'],
                    prompt: `
                        <p>Eine Parabel 2. Grades $f(x) = ax^2 + bx + c$ verläuft durch den Ursprung $O(0 \\mid 0)$ und besitzt ihren Hochpunkt bei $H(${xH} \\mid ${fmtDE(yH, 2)})$.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Rekonstruiere $f(x)$ (Kontrollergebnis: $f(x) = ${leadCoef(-a, 2)}x^2 + ${fmtDE(bCoef, 2)}x$).</li>
                            <li>Stelle die Gleichung der Geraden $g$ durch $O(0 \\mid 0)$ und $B(${xB} \\mid ${fmtDE(yB, 2)})$ auf und bestimme alle Schnittpunkte von $f$ und $g$.</li>
                            <li>Unter dem Graphen von $f$ wird im 1. Quadranten ein achsenparalleles Rechteck mit den Eckpunkten $(0 \\mid 0)$, $(u \\mid 0)$ und $(u \\mid f(u))$ einbeschrieben. Bestimme $u$ für maximalen Flächeninhalt.</li>
                            <li>Angenommen $f(t)$ beschreibt ${ctx}. Interpretiere $\\int_0^{${xNull}} f(t)\\,dt \\approx ${fmtDE(intVal, 2)}$ im Sachzusammenhang.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Rekonstruktion von $f(x) = ax^2 + bx + c$', [
                            `Allgemeiner Ansatz und Ableitung: $f(x) = ax^2 + bx + c$ und $f'(x) = 2ax + b$.`,
                            `Bedingung (I) aus $O(0 \\mid 0)$: $f(0) = c = 0$.`,
                            `Bedingung (II) aus $H(${xH} \\mid ${fmtDE(yH, 2)})$: $f(${xH}) = ${xH * xH}a + ${xH}b = ${fmtDE(yH, 2)}$.`,
                            `Bedingung (III) aus Hochpunkt bei $x = ${xH}$: $f'(${xH}) = ${2 * xH}a + b = 0 \\implies b = -${2 * xH}a$.`,
                            `Einsetzen in (II): $${xH * xH}a + ${xH}(- ${2 * xH}a) = -${xH * xH}a = ${fmtDE(yH, 2)} \\implies a = -${fmtDE(a, 2)}$ und $b = ${fmtDE(bCoef, 2)}$.`
                        ], `Ergebnis: $f(x) = ${leadCoef(-a, 2)}x^2 + ${fmtDE(bCoef, 2)}x$.`),
                        solStep('b) Gerade $g$ &amp; Schnittpunkte von $f$ und $g$', [
                            `Steigung: $m = \\frac{${fmtDE(yB, 2)} - 0}{${xB} - 0} = ${fmtDE(m, 2)}$; wegen $O(0 \\mid 0)$ ist $b = 0 \\implies g(x) = ${leadCoef(m, 2)}x$.`,
                            `Gleichsetzen $f(x) = g(x)$: $${leadCoef(-a, 2)}x^2 + ${fmtDE(bCoef, 2)}x = ${leadCoef(m, 2)}x \\iff ${leadCoef(-a, 2)}x^2 + ${fmtDE(bCoef - m, 2)}x = 0$`,
                            `Ausklammern: $x(${leadCoef(-a, 2)}x + ${fmtDE(bCoef - m, 2)}) = 0 \\implies x_1 = 0$ und $x_2 = ${xB}$.`,
                            `$y$-Koordinaten einsetzen: $g(0) = 0$ und $g(${xB}) = ${fmtDE(yB, 2)}$.`
                        ], `Ergebnis: $g(x) = ${leadCoef(m, 2)}x$; Schnittpunkte $S_1(0 \\mid 0)$ und $S_2(${xB} \\mid ${fmtDE(yB, 2)})$.`),
                        solStep('c) Optimierung der Rechteckfläche', [
                            `Zielfunktion: $A(u) = u \\cdot f(u) = u(${leadCoef(-a, 2)}u^2 + ${fmtDE(bCoef, 2)}u) = ${leadCoef(-a, 2)}u^3 + ${fmtDE(bCoef, 2)}u^2$ für $u \\in (0; ${xNull})$.`,
                            `Ableitungen: $A'(u) = -${fmtDE(3 * a, 2)}u^2 + ${fmtDE(2 * bCoef, 2)}u$ und $A''(u) = -${fmtDE(6 * a, 2)}u + ${fmtDE(2 * bCoef, 2)}$.`,
                            `Notwendige Bedingung $A'(u) = 0$: $u(-${fmtDE(3 * a, 2)}u + ${fmtDE(2 * bCoef, 2)}) = 0 \\implies u_1 = 0$ (entfällt) oder $u = \\frac{${fmtDE(2 * bCoef, 2)}}{${fmtDE(3 * a, 2)}} = ${fmtDE(uOpt, 2)}$.`,
                            `Hinreichende Bedingung: $A''(${fmtDE(uOpt, 2)}) = -${fmtDE(2 * bCoef, 2)} < 0 \\implies$ lokales (und globales) Maximum.`,
                            `Maximalwert: $A(${fmtDE(uOpt, 2)}) = ${fmtDE(uOpt, 2)} \\cdot ${fmtDE(fuOpt, 2)} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$.`
                        ], `Ergebnis: Maximale Fläche $A_{\\max} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$ bei $u \\approx ${fmtDE(uOpt, 2)}$.`),
                        solStep('d) Sachzusammenhang des Integrals', [
                            `Einheit: $\\text{Änderungsrate} \\cdot \\text{Zeit} = ${unit}$; Grenzen $t = 0$ bis $t = ${xNull}$ ${time}.`
                        ], `Deutung: In den ersten ${xNull} ${time} beträgt die Gesamtmenge rund $${fmtDE(intVal, 2)}$ ${unit}.`)
                    ].join('')
                };
            }
            // type === 1
            const cfg = pickFresh('t6_e1', [
                { a: 1, r: 3 }, { a: 0.5, r: 4 }, { a: 0.25, r: 4 }
            ]);
            const c = cfg.a * cfg.r * cfg.r;
            const m = -c / cfg.r;
            const uOpt = cfg.r / Math.sqrt(3);
            const fuOpt = -cfg.a * uOpt * uOpt + c;
            const aMax = 0.5 * uOpt * fuOpt;
            const intVal = (4 * cfg.a * Math.pow(cfg.r, 3)) / 3;
            return {
                num: 6, part: 'B',
                title: 'Achsensymmetrische Parabel, Dreieck-Optimierung & Schnittpunkte',
                category: 'Analysis', points: 16,
                formulas: ['rekonstruktion', 'gerade_zwei_punkte', 'optimierung', 'schnittpunkte', 'integral_interpretieren'],
                prompt: `
                    <p>Ein Torbogen hat die Form einer zur $y$-Achse symmetrischen Parabel $f(x) = ax^2 + c$ mit dem Scheitelpunkt $S(0 \\mid ${fmtDE(c, 2)})$ und der Nullstelle $N(${cfg.r} \\mid 0)$.</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Rekonstruiere $f(x)$ (Kontrollergebnis: $f(x) = ${leadCoef(-cfg.a, 2)}x^2 + ${fmtDE(c, 2)}$).</li>
                        <li>Stelle die Gleichung der Geraden $g$ durch $S(0 \\mid ${fmtDE(c, 2)})$ und $N(${cfg.r} \\mid 0)$ auf und prüfe rechnerisch, ob es weitere Schnittpunkte von $f$ und $g$ gibt.</li>
                        <li>Im 1. Quadranten wird das rechtwinklige Dreieck mit den Eckpunkten $O(0 \\mid 0)$, $P(u \\mid 0)$ und $Q(u \\mid f(u))$ ($0 < u < ${cfg.r}$) betrachtet. Bestimme $u$ für maximale Dreiecksfläche $A(u) = \\frac{1}{2} u \\cdot f(u)$.</li>
                        <li>Interpretiere die Zahl $\\int_{-${cfg.r}}^{${cfg.r}} f(x)\\,dx \\approx ${fmtDE(intVal, 2)}$ für den Torbogen ($1\\text{ LE} = 1\\text{ m}$).</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Rekonstruktion von $f(x) = ax^2 + c$', [
                        `Scheitelpunkt $S(0 \\mid ${fmtDE(c, 2)})$: $f(0) = c = ${fmtDE(c, 2)}$.`,
                        `Nullstelle $N(${cfg.r} \\mid 0)$: $f(${cfg.r}) = a \\cdot ${cfg.r}^2 + ${fmtDE(c, 2)} = 0 \\iff ${cfg.r * cfg.r}a = -${fmtDE(c, 2)} \\implies a = -${fmtDE(cfg.a, 2)}$.`
                    ], `Ergebnis: $f(x) = ${leadCoef(-cfg.a, 2)}x^2 + ${fmtDE(c, 2)}$.`),
                    solStep('b) Gerade $g$ &amp; Schnittpunkte prüfen', [
                        `Steigung: $m = \\frac{0 - ${fmtDE(c, 2)}}{${cfg.r} - 0} = ${fmtDE(m, 2)}$, $y$-Achsenabschnitt $b = ${fmtDE(c, 2)} \\implies g(x) = ${leadCoef(m, 2)}x + ${fmtDE(c, 2)}$.`,
                        `Gleichsetzen $f(x) = g(x)$: $${leadCoef(-cfg.a, 2)}x^2 + ${fmtDE(c, 2)} = ${leadCoef(m, 2)}x + ${fmtDE(c, 2)} \\iff ${leadCoef(-cfg.a, 2)}x^2 + ${fmtDE(-m, 2)}x = 0$`,
                        `Ausklammern: $x(${leadCoef(-cfg.a, 2)}x + ${fmtDE(-m, 2)}) = 0 \\implies x_1 = 0, \\; x_2 = ${cfg.r}$.`
                    ], `Ergebnis: $g(x) = ${leadCoef(m, 2)}x + ${fmtDE(c, 2)}$; es gibt <strong>keine weiteren</strong> Schnittpunkte neben $S$ und $N$.`),
                    solStep('c) Dreieck-Optimierung', [
                        `Zielfunktion: $A(u) = \\frac{1}{2}u(${leadCoef(-cfg.a, 2)}u^2 + ${fmtDE(c, 2)}) = -${fmtDE(0.5 * cfg.a, 3)}u^3 + ${fmtDE(0.5 * c, 2)}u$.`,
                        `Ableitungen: $A'(u) = -${fmtDE(1.5 * cfg.a, 3)}u^2 + ${fmtDE(0.5 * c, 2)}$ und $A''(u) = -${fmtDE(3 * cfg.a, 2)}u$.`,
                        `$A'(u) = 0 \\iff u^2 = \\frac{${fmtDE(0.5 * c, 2)}}{${fmtDE(1.5 * cfg.a, 3)}} = \\frac{${cfg.r * cfg.r}}{3} \\implies u = \\frac{${cfg.r}}{\\sqrt{3}} \\approx ${fmtDE(uOpt, 2)}$ (da $u > 0$).`,
                        `Maximum prüfen: $A''(${fmtDE(uOpt, 2)}) < 0$ ✓. Fläche: $A(${fmtDE(uOpt, 2)}) = \\frac{1}{2} \\cdot ${fmtDE(uOpt, 2)} \\cdot ${fmtDE(fuOpt, 2)} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$.`
                    ], `Ergebnis: $u \\approx ${fmtDE(uOpt, 2)}$ mit $A_{\\max} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$.`),
                    solStep('d) Geometrische Deutung', [
                        `Die Grenzen $-${cfg.r}$ und $+${cfg.r}$ sind genau die beiden Nullstellen (Fußpunkte) des Bogens.`
                    ], `Deutung: Die gesamte Durchfahrtsfläche (Querschnittsfläche) unter dem Torbogen beträgt rund $${fmtDE(intVal, 2)}\\text{ m}^2$.`)
                ].join('')
            };
        }

        if (diff === 'mittel') {
            const type = pickFresh('t6_m_type', [0, 1]);
            if (type === 0) {
                const cfg = pickFresh('t6_m0', [
                    { a: 0.25, xH: 4, ctx: 'die Leistung einer Solaranlage in kW ($t$ in h)', unit: 'kW' },
                    { a: 0.5, xH: 2, ctx: 'die Leistung einer Windkraftanlage in MW ($t$ in h)', unit: 'MW' },
                    { a: 0.125, xH: 4, ctx: 'die Heizleistung eines Kraftwerks in kW ($t$ in h)', unit: 'kW' }
                ]);
                const { a, xH, ctx, unit } = cfg;
                const bCoef = 1.5 * a * xH;
                const yH = 0.5 * a * Math.pow(xH, 3);
                const x0 = 1.5 * xH;
                const m = yH / xH;
                const uOpt = (9 * xH) / 8;
                const fuOpt = -a * Math.pow(uOpt, 3) + bCoef * uOpt * uOpt;
                const aMax = 0.5 * uOpt * fuOpt;
                const avgVal = (9 * yH) / 16;
                return {
                    num: 6, part: 'B',
                    title: 'Grad 3 mit T(0|0) & H: Rekonstruktion, Dreieck-Optimierung & Mittelwert',
                    category: 'Analysis', points: 18,
                    formulas: ['rekonstruktion', 'nullstellen', 'gerade_zwei_punkte', 'optimierung', 'schnittpunkte', 'integral_interpretieren'],
                    prompt: `
                        <p>Eine ganzrationale Funktion 3. Grades $f(x) = ax^3 + bx^2 + cx + d$ hat einen Tiefpunkt im Ursprung $T(0 \\mid 0)$ und einen Hochpunkt bei $H(${xH} \\mid ${fmtDE(yH, 2)})$.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Rekonstruiere $f(x)$ (Kontrollergebnis: $f(x) = ${leadCoef(-a, 3)}x^3 + ${fmtDE(bCoef, 3)}x^2$).</li>
                            <li>Bestimme die Gleichung der Geraden $g$ durch $T$ und $H$ sowie alle Schnittpunkte von $f$ und $g$.</li>
                            <li>Bestimme $u \\in (0; ${x0})$ so, dass das Dreieck mit den Eckpunkten $(0 \\mid 0)$, $(u \\mid 0)$ und $(u \\mid f(u))$ maximalen Flächeninhalt hat.</li>
                            <li>Im Sachkontext beschreibt $f(t)$ ${ctx}. Deute $\\frac{1}{${x0}} \\int_0^{${x0}} f(t)\\,dt = ${fmtDE(avgVal, 3)}$ präzise.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Rekonstruktion (4 Bedingungen für Grad 3)', [
                            `Ansatz: $f(x) = ax^3 + bx^2 + cx + d$, Ableitung $f'(x) = 3ax^2 + 2bx + c$.`,
                            `Aus $T(0 \\mid 0)$ folgt (I) $f(0) = d = 0$ und (II) $f'(0) = c = 0$. Es bleibt $f(x) = ax^3 + bx^2$.`,
                            `Aus $H(${xH} \\mid ${fmtDE(yH, 2)})$: (III) $${Math.pow(xH, 3)}a + ${xH * xH}b = ${fmtDE(yH, 2)}$ und (IV) $f'(${xH}) = ${3 * xH * xH}a + ${2 * xH}b = 0 \\implies b = -${fmtDE(1.5 * xH, 2)}a$.`,
                            `In (III) einsetzen: $${Math.pow(xH, 3)}a - ${fmtDE(1.5 * Math.pow(xH, 3), 2)}a = -${fmtDE(0.5 * Math.pow(xH, 3), 2)}a = ${fmtDE(yH, 2)} \\implies a = -${fmtDE(a, 3)}$ und $b = ${fmtDE(bCoef, 3)}$.`
                        ], `Ergebnis: $f(x) = ${leadCoef(-a, 3)}x^3 + ${fmtDE(bCoef, 3)}x^2$.`),
                        solStep('b) Gerade $g$ &amp; alle Schnittpunkte', [
                            `Gerade durch $T(0 \\mid 0)$ und $H(${xH} \\mid ${fmtDE(yH, 2)})$: $m = \\frac{${fmtDE(yH, 2)}}{${xH}} = ${fmtDE(m, 2)} \\implies g(x) = ${leadCoef(m, 2)}x$.`,
                            `Gleichsetzen: $-${fmtDE(a, 3)}x^3 + ${fmtDE(bCoef, 3)}x^2 - ${fmtDE(m, 2)}x = 0 \\iff x(-${fmtDE(a, 3)}x^2 + ${fmtDE(bCoef, 3)}x - ${fmtDE(m, 2)}) = 0$.`,
                            `Satz vom Nullprodukt: $x_1 = 0$; quadratische Gleichung (GTR / pq-Formel) liefert $x_2 = ${fmtDE(xH / 2, 2)}$ und $x_3 = ${xH}$.`,
                            `$y$-Werte über $g(x)$: $S_1(0 \\mid 0)$, $S_2(${fmtDE(xH / 2, 2)} \\mid ${fmtDE(m * xH / 2, 2)})$, $S_3(${xH} \\mid ${fmtDE(yH, 2)})$.`
                        ], `Ergebnis: $g(x) = ${leadCoef(m, 2)}x$ mit den 3 Schnittpunkten $S_1, S_2, S_3$.`),
                        solStep('c) Dreieck-Optimierung auf $(0; ' + x0 + ')$', [
                            `Zielfunktion: $A(u) = \\frac{1}{2} u \\cdot f(u) = -${fmtDE(0.5 * a, 4)}u^4 + ${fmtDE(0.5 * bCoef, 4)}u^3$.`,
                            `1. Ableitung: $A'(u) = -${fmtDE(2 * a, 3)}u^3 + ${fmtDE(1.5 * bCoef, 3)}u^2 = u^2(-${fmtDE(2 * a, 3)}u + ${fmtDE(1.5 * bCoef, 3)}) = 0$.`,
                            `Für $u > 0$: $u = \\frac{${fmtDE(1.5 * bCoef, 3)}}{${fmtDE(2 * a, 3)}} = ${fmtDE(uOpt, 2)}$.`,
                            `Kontrolle: $A''(${fmtDE(uOpt, 2)}) < 0$ (Maximum) ✓; $A(${fmtDE(uOpt, 2)}) = \\frac{1}{2} \\cdot ${fmtDE(uOpt, 2)} \\cdot ${fmtDE(fuOpt, 2)} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$.`
                        ], `Ergebnis: Maximale Fläche $A_{\\max} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$ bei $u = ${fmtDE(uOpt, 2)}$.`),
                        solStep('d) Deutung des Mittelwert-Integrals', [
                            `Der Vorfaktor $\\frac{1}{b - a} = \\frac{1}{${x0} - 0}$ teilt das Integral durch die Länge des Zeitintervalls $[0; ${x0}]$.`,
                            `Die Einheit bleibt dabei dieselbe wie bei $f(t)$, nämlich ${unit}.`
                        ], `Deutung: Die durchschnittliche Leistung (Mittelwert) in den ersten ${x0} Stunden beträgt $${fmtDE(avgVal, 3)}$ ${unit}.`)
                    ].join('')
                };
            }
            // type === 1
            const cfg = pickFresh('t6_m1', [
                { a: 0.25, xH: 2 }, { a: 0.5, xH: 2 }, { a: 1, xH: 1 }
            ]);
            const c = 3 * cfg.a * cfg.xH * cfg.xH;
            const yH = 2 * cfg.a * Math.pow(cfg.xH, 3);
            const m = yH / cfg.xH;
            const xNull = Math.sqrt(3) * cfg.xH;
            const uOpt = Math.sqrt(1.5) * cfg.xH;
            const fuOpt = -cfg.a * Math.pow(uOpt, 3) + c * uOpt;
            const aMax = uOpt * fuOpt;
            const intVal = (9 / 4) * cfg.a * Math.pow(cfg.xH, 4);
            return {
                num: 6, part: 'B',
                title: 'Punktsymmetrische Funktion 3. Grades, Rechteck-Optimierung & Integral',
                category: 'Analysis', points: 18,
                formulas: ['rekonstruktion', 'gerade_zwei_punkte', 'optimierung', 'schnittpunkte', 'integral_interpretieren'],
                prompt: `
                    <p>Der Graph einer zum Ursprung punktsymmetrischen ganzrationalen Funktion 3. Grades $f(x) = ax^3 + cx$ hat seinen Hochpunkt bei $H(${cfg.xH} \\mid ${fmtDE(yH, 2)})$.</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Rekonstruiere $f(x)$ (Kontrollergebnis: $f(x) = ${leadCoef(-cfg.a, 2)}x^3 + ${fmtDE(c, 2)}x$).</li>
                        <li>Stelle die Gerade $g$ durch $O(0 \\mid 0)$ und $H(${cfg.xH} \\mid ${fmtDE(yH, 2)})$ auf und berechne alle drei Schnittpunkte von $f$ und $g$.</li>
                        <li>Im 1. Quadranten wird unter dem Graphen von $f$ ein achsenparalleles Rechteck mit $(0 \\mid 0)$, $(u \\mid 0)$ und $(u \\mid f(u))$ einbeschrieben. Bestimme $u$ für maximale Fläche $A(u) = u \\cdot f(u)$.</li>
                        <li>Für $t \\ge 0$ gibt $f(t)$ die Änderungsrate eines Lagerbestands (in Tonnen pro Tag) an. Deute $\\int_0^{${fmtDE(xNull, 2)}} f(t)\\,dt = ${fmtDE(intVal, 2)}$.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Rekonstruktion von $f(x) = ax^3 + cx$', [
                        `Ableitung: $f'(x) = 3ax^2 + c$.`,
                        `(I) Punkt $H(${cfg.xH} \\mid ${fmtDE(yH, 2)})$: $${Math.pow(cfg.xH, 3)}a + ${cfg.xH}c = ${fmtDE(yH, 2)}$.`,
                        `(II) Extremstelle $f'(${cfg.xH}) = 0$: $${3 * cfg.xH * cfg.xH}a + c = 0 \\implies c = -${3 * cfg.xH * cfg.xH}a$.`,
                        `Einsetzen in (I): $${Math.pow(cfg.xH, 3)}a - ${3 * Math.pow(cfg.xH, 3)}a = -${2 * Math.pow(cfg.xH, 3)}a = ${fmtDE(yH, 2)} \\implies a = -${fmtDE(cfg.a, 2)}$ und $c = ${fmtDE(c, 2)}$.`
                    ], `Ergebnis: $f(x) = ${leadCoef(-cfg.a, 2)}x^3 + ${fmtDE(c, 2)}x$.`),
                    solStep('b) Gerade $g$ &amp; Schnittpunkte', [
                        `Steigung: $m = \\frac{${fmtDE(yH, 2)}}{${cfg.xH}} = ${fmtDE(m, 2)} \\implies g(x) = ${leadCoef(m, 2)}x$.`,
                        `Gleichsetzen: $${leadCoef(-cfg.a, 2)}x^3 + ${fmtDE(c, 2)}x = ${leadCoef(m, 2)}x \\iff ${leadCoef(-cfg.a, 2)}x^3 + ${fmtDE(c - m, 2)}x = 0$.`,
                        `Ausklammern: $x(${leadCoef(-cfg.a, 2)}x^2 + ${fmtDE(c - m, 2)}) = 0 \\implies x_1 = 0$, $x^2 = ${cfg.xH * cfg.xH} \\implies x_{2,3} = \\pm ${cfg.xH}$.`,
                        `Schnittpunkte: $S_1(-${cfg.xH} \\mid -${fmtDE(yH, 2)})$, $S_2(0 \\mid 0)$, $S_3(${cfg.xH} \\mid ${fmtDE(yH, 2)})$.`
                    ]),
                    solStep('c) Rechteck-Optimierung', [
                        `Zielfunktion: $A(u) = u(${leadCoef(-cfg.a, 2)}u^3 + ${fmtDE(c, 2)}u) = ${leadCoef(-cfg.a, 2)}u^4 + ${fmtDE(c, 2)}u^2$.`,
                        `Ableitungen: $A'(u) = -${fmtDE(4 * cfg.a, 2)}u^3 + ${fmtDE(2 * c, 2)}u$ und $A''(u) = -${fmtDE(12 * cfg.a, 2)}u^2 + ${fmtDE(2 * c, 2)}$.`,
                        `$A'(u) = 0 \\implies u^2 = \\frac{${fmtDE(2 * c, 2)}}{${fmtDE(4 * cfg.a, 2)}} = ${fmtDE(1.5 * cfg.xH * cfg.xH, 2)} \\implies u \\approx ${fmtDE(uOpt, 2)}$ ($u > 0$).`,
                        `Prüfung: $A''(${fmtDE(uOpt, 2)}) < 0$ (Maximum) ✓; $A_{\\max} = ${fmtDE(uOpt, 2)} \\cdot ${fmtDE(fuOpt, 2)} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$.`
                    ], `Ergebnis: $u \\approx ${fmtDE(uOpt, 2)}$ mit $A_{\\max} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$.`),
                    solStep('d) Sachzusammenhang des Integrals', [
                        `Einheit: $\\frac{\\text{Tonnen}}{\\text{Tag}} \\cdot \\text{Tag} = \\text{Tonnen}$; positives Integral bedeutet Bestandszunahme.`
                    ], `Deutung: Von Tag $0$ bis Tag $${fmtDE(xNull, 2)}$ nimmt der Lagerbestand um insgesamt $${fmtDE(intVal, 2)}$ Tonnen zu.`)
                ].join('')
            };
        }

        // Schwer (LK)
        const type = pickFresh('t6_s_type', [0, 1]);
        if (type === 0) {
            const cfg = pickFresh('t6_s0', [
                { a: 0.25, xH: 2, c: 4 }, { a: 0.5, xH: 2, c: 2 }, { a: 0.25, xH: 2, c: 6 }
            ]);
            const { a, xH, c } = cfg;
            const bCoef = 2 * a * xH * xH;
            const yH = c + a * Math.pow(xH, 4);
            const m = (yH - c) / xH;
            const xS2 = (xH * (-1 - Math.sqrt(5))) / 2;
            const xS3 = (xH * (-1 + Math.sqrt(5))) / 2;
            const zOpt = (6 * bCoef + Math.sqrt(36 * bCoef * bCoef + 80 * a * c)) / (20 * a);
            const uOpt = Math.sqrt(zOpt);
            const aMax = 2 * uOpt * (-a * Math.pow(uOpt, 4) + bCoef * uOpt * uOpt + c);
            const intVal = (14 / 15) * a * Math.pow(xH, 5);
            return {
                num: 6, part: 'B',
                title: 'Achsensymmetrie (Grad 4), symmetrisches Rechteck & Differenzintegral (LK)',
                category: 'Analysis', points: 20,
                formulas: ['rekonstruktion', 'gerade_zwei_punkte', 'optimierung', 'schnittpunkte', 'integral_interpretieren'],
                prompt: `
                    <p>Eine zur $y$-Achse symmetrische ganzrationale Funktion 4. Grades $f$ schneidet die $y$-Achse bei $y = ${c}$ und besitzt in $H(${xH} \\mid ${fmtDE(yH, 2)})$ einen Hochpunkt.</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Rekonstruiere $f(x)$ (Kontrollergebnis: $f(x) = -${fmtDE(a, 2)}x^4 + ${fmtDE(bCoef, 2)}x^2 + ${c}$).</li>
                        <li>Stelle die Sekante $g$ durch $P(0 \\mid ${c})$ und $H(${xH} \\mid ${fmtDE(yH, 2)})$ auf und bestimme mit GTR/GeoGebra alle Schnittstellen.</li>
                        <li>Maximiere den Flächeninhalt $A(u) = 2u \\cdot f(u)$ des zur $y$-Achse symmetrischen Rechtecks unter $f$ ($u > 0$).</li>
                        <li>Deute $\\int_{-${xH}}^{${xH}} (f(t) - ${c})\\,dt \\approx ${fmtDE(intVal, 2)}$ geometrisch und als Bestandsänderung (bei Produktionsrate $f(t)$ und konstanter Abnahmerate $${c}$).</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Rekonstruktion (Achsensymmetrie → nur gerade Exponenten)', [
                        `Ansatz: $f(x) = ax^4 + bx^2 + c$, Ableitung: $f'(x) = 4ax^3 + 2bx$.`,
                        `(I) $f(0) = c = ${c}$.`,
                        `(II) $f'(${xH}) = ${4 * Math.pow(xH, 3)}a + ${2 * xH}b = 0 \\implies b = -${2 * xH * xH}a$.`,
                        `(III) $f(${xH}) = ${Math.pow(xH, 4)}a + ${xH * xH}b + ${c} = ${fmtDE(yH, 2)}$. Einsetzen von (II): $-${Math.pow(xH, 4)}a = ${fmtDE(yH - c, 2)} \\implies a = -${fmtDE(a, 2)}$ und $b = ${fmtDE(bCoef, 2)}$.`
                    ], `Ergebnis: $f(x) = -${fmtDE(a, 2)}x^4 + ${fmtDE(bCoef, 2)}x^2 + ${c}$.`),
                    solStep('b) Sekante $g$ &amp; alle 4 Schnittstellen', [
                        `Steigung: $m = \\frac{${fmtDE(yH, 2)} - ${c}}{${xH} - 0} = ${fmtDE(m, 2)}$, $y$-Achsenabschnitt $${c} \\implies g(x) = ${fmtDE(m, 2)}x + ${c}$.`,
                        `Gleichsetzen $f(x) - g(x) = 0$: $-${fmtDE(a, 2)}x^4 + ${fmtDE(bCoef, 2)}x^2 - ${fmtDE(m, 2)}x = 0$.`,
                        `Mit GTR / GeoGebra lösen (oder $x$ ausklammern und Polynomdivision durch $x - ${xH}$):`
                    ], `Schnittstellen: $x_1 \\approx ${fmtDE(xS2, 2)}, \\; x_2 = 0, \\; x_3 \\approx ${fmtDE(xS3, 2)}, \\; x_4 = ${xH}$.`),
                    solStep('c) Symmetrisches Rechteck optimieren', [
                        `Zielfunktion: $A(u) = 2u(-${fmtDE(a, 2)}u^4 + ${fmtDE(bCoef, 2)}u^2 + ${c}) = -${fmtDE(2 * a, 2)}u^5 + ${fmtDE(2 * bCoef, 2)}u^3 + ${2 * c}u$.`,
                        `1. Ableitung: $A'(u) = -${fmtDE(10 * a, 2)}u^4 + ${fmtDE(6 * bCoef, 2)}u^2 + ${2 * c} = 0$.`,
                        `Substitution $z = u^2$ (oder GTR): $z \\approx ${fmtDE(zOpt, 3)} \\implies u = \\sqrt{z} \\approx ${fmtDE(uOpt, 2)}$.`,
                        `Prüfung $A''(${fmtDE(uOpt, 2)}) < 0$ ✓ und Einsetzen: $A_{\\max} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$.`
                    ], `Ergebnis: $u \\approx ${fmtDE(uOpt, 2)}$ mit $A_{\\max} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$.`),
                    solStep('d) Geometrische &amp; sachliche Deutung', [
                        `Geometrisch: Da $f(t) \\ge ${c}$ auf $[-${xH}; ${xH}]$, entspricht das Integral der eingeschlossenen Fläche zwischen dem Graphen von $f$ und der Waagerechten $y = ${c}$.`,
                        `Im Sachkontext: $f(t) - ${c}$ ist die Netto-Änderungsrate (Produktion minus Abnahme).`
                    ], `Ergebnis: Netto-Bestandszuwachs von rund $${fmtDE(intVal, 2)}$ Einheiten auf $[-${xH}; ${xH}]$.`)
                ].join('')
            };
        }
        // type === 1
        const cfg = pickFresh('t6_s1', [
            { a: 0.25, mW: 3, d: 2 }, { a: 0.5, mW: 6, d: 1 }
        ]);
        const y2 = -cfg.a * 8 + cfg.mW * 2 + cfg.d;
        const mSec = (y2 - cfg.d) / 2;
        const uOpt = Math.sqrt(4 / 3);
        const dMax = -cfg.a * Math.pow(uOpt, 3) + 4 * cfg.a * uOpt;
        return {
            num: 6, part: 'B',
            title: 'Rekonstruktion über Wendepunkt & maximaler vertikaler Abstand (LK)',
            category: 'Analysis', points: 20,
            formulas: ['rekonstruktion', 'gerade_zwei_punkte', 'optimierung', 'schnittpunkte', 'integral_interpretieren'],
            prompt: `
                <p>Eine ganzrationale Funktion 3. Grades $f$ besitzt den Wendepunkt $W(0 \\mid ${cfg.d})$ mit der Wendesteigung $m_W = ${cfg.mW}$ sowie einen Hochpunkt an der Stelle $x_H = 2$.</p>
                <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                    <li>Rekonstruiere $f(x)$ (Kontrollergebnis: $f(x) = -${fmtDE(cfg.a, 2)}x^3 + ${cfg.mW}x + ${cfg.d}$).</li>
                    <li>Stelle die Gleichung der Geraden $g$ durch $W(0 \\mid ${cfg.d})$ und $H(2 \\mid ${fmtDE(y2, 2)})$ auf und bestimme alle Schnittpunkte von $f$ und $g$.</li>
                    <li><strong>Optimierung:</strong> Bestimme die Stelle $u \\in (0; 2)$, an der der vertikale Abstand $d(u) = f(u) - g(u)$ zwischen dem Graphen von $f$ und der Geraden $g$ maximal ist, sowie diesen maximalen Abstand.</li>
                    <li>Deute die Aussage $\\int_{-2}^{2} \\big(f(t) - g(t)\\big)\\,dt = 0$ geometrisch.</li>
                </ol>
            `,
            solution: [
                solStep('a) Rekonstruktion Schritt für Schritt', [
                    `Ansatz: $f(x) = ax^3 + bx^2 + cx + d$, $f'(x) = 3ax^2 + 2bx + c$, $f''(x) = 6ax + 2b$.`,
                    `(I) $f(0) = ${cfg.d} \\implies d = ${cfg.d}$.`,
                    `(II) Wendestelle bei $x = 0$: $f''(0) = 2b = 0 \\implies b = 0$.`,
                    `(III) Wendesteigung: $f'(0) = c = ${cfg.mW}$.`,
                    `(IV) Hochpunkt bei $x = 2$: $f'(2) = 12a + ${cfg.mW} = 0 \\implies a = -\\frac{${cfg.mW}}{12} = -${fmtDE(cfg.a, 2)}$.`
                ], `Ergebnis: $f(x) = -${fmtDE(cfg.a, 2)}x^3 + ${cfg.mW}x + ${cfg.d}$.`),
                solStep('b) Sekante $g$ &amp; Schnittpunkte', [
                    `Steigung: $m = \\frac{${fmtDE(y2, 2)} - ${cfg.d}}{2 - 0} = ${fmtDE(mSec, 2)} \\implies g(x) = ${fmtDE(mSec, 2)}x + ${cfg.d}$.`,
                    `Differenzfunktion: $f(x) - g(x) = -${fmtDE(cfg.a, 2)}x^3 + ${fmtDE(4 * cfg.a, 2)}x = -${fmtDE(cfg.a, 2)}x(x^2 - 4) = 0$.`,
                    `Schnittstellen: $x_1 = -2, \\; x_2 = 0, \\; x_3 = 2$.`,
                    `Schnittpunkte: $S_1(-2 \\mid ${fmtDE(-mSec * 2 + cfg.d, 2)})$, $S_2(0 \\mid ${cfg.d})$, $S_3(2 \\mid ${fmtDE(y2, 2)})$.`
                ]),
                solStep('c) Maximaler vertikaler Abstand $d(u) = f(u) - g(u)$', [
                    `Abstandsfunktion: $d(u) = -${fmtDE(cfg.a, 2)}u^3 + ${fmtDE(4 * cfg.a, 2)}u$.`,
                    `Ableitungen: $d'(u) = -${fmtDE(3 * cfg.a, 2)}u^2 + ${fmtDE(4 * cfg.a, 2)}$ und $d''(u) = -${fmtDE(6 * cfg.a, 2)}u$.`,
                    `$d'(u) = 0 \\iff u^2 = \\frac{4}{3} \\implies u = \\sqrt{\\frac{4}{3}} \\approx ${fmtDE(uOpt, 2)}$ (da $u \\in (0; 2)$).`,
                    `$d''(${fmtDE(uOpt, 2)}) < 0$ (Maximum) ✓; Einsetzen liefert $d_{\\max} \\approx ${fmtDE(dMax, 2)}\\text{ LE}$.`
                ], `Ergebnis: Maximaler Abstand $d_{\\max} \\approx ${fmtDE(dMax, 2)}\\text{ LE}$ bei $u \\approx ${fmtDE(uOpt, 2)}$.`),
                solStep('d) Geometrische Deutung', [
                    `Die Differenzfunktion $f(t) - g(t) = -${fmtDE(cfg.a, 2)}t^3 + ${fmtDE(4 * cfg.a, 2)}t$ ist punktsymmetrisch zum Ursprung.`
                ], `Deutung: Die eingeschlossene Fläche auf $[-2; 0]$ (wo $g$ über $f$ liegt) ist exakt gleich groß wie die Fläche auf $[0; 2]$ (wo $f$ über $g$ liegt) – die orientierten Teilintegrale heben sich auf.`)
            ].join('')
        };
    };

    // -------------------------------------------------------------------------
    // AUFGABE 7 (Teil B · MIT TR): Ganzrationale Anwendung, Abstand, Tangente, Fläche
    // -------------------------------------------------------------------------
    MT.TASK_GENERATORS[7] = (diff) => {
        if (diff === 'einfach') {
            const type = pickFresh('t7_e_type', [0, 1]);
            if (type === 0) {
                const cfg = pickFresh('t7_e0', [
                    { a: 0.5, scale: 10, name: 'einer Achterbahn', bridge: 'Wartungsbrücke', cable: 'Stahlseil' },
                    { a: 0.25, scale: 20, name: 'eines Mountainbike-Trails', bridge: 'Holzsteg', cable: 'Seilbahn' },
                    { a: 0.2, scale: 25, name: 'einer Skate-Bahn', bridge: 'Querbalken', cable: 'Spannseil' }
                ]);
                const { a, scale, name, bridge, cable } = cfg;
                const yH = 4 * a;
                const dist = Math.sqrt(4 + yH * yH);
                return {
                    num: 7, part: 'B',
                    title: `Anwendungsaufgabe: Profil ${name} (Grad 3)`,
                    category: 'Analysis', points: 16,
                    formulas: ['nullstellen', 'abstand_punkte', 'steigung_tangente', 'flaeche_zwei_funktionen', 'schnittpunkte'],
                    prompt: `
                        <p>Das Höhenprofil ${name} wird für $x \\in [0; 4]$ durch $f(x) = ${fmtDE(a, 2)}x^3 - ${fmtDE(6 * a, 2)}x^2 + ${fmtDE(9 * a, 2)}x$ beschrieben ($1\\text{ LE} = ${scale}\\text{ m}$).</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Bestimme Hochpunkt $H$ und Tiefpunkt $T$ der Strecke.</li>
                            <li>Berechne die Länge eines geraden ${cable}s zwischen $H$ und $T$ in Metern.</li>
                            <li>Bestimme die Steigung bei $x_0 = 2$ und stelle die Tangente $t(x)$ bei $x_0 = 2$ auf.</li>
                            <li>Ein(e) ${bridge} verläuft entlang $g(x) = ${fmtDE(a, 2)}x$. Berechne die Fläche zwischen $f$ und $g$ auf $[0; 2]$.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Extrempunkte $H$ und $T$', [
                            `Ableitungen: $f'(x) = ${fmtDE(3 * a, 2)}x^2 - ${fmtDE(12 * a, 2)}x + ${fmtDE(9 * a, 2)}$ und $f''(x) = ${fmtDE(6 * a, 2)}x - ${fmtDE(12 * a, 2)}$.`,
                            `$f'(x) = 0$: durch $${fmtDE(3 * a, 2)}$ teilen $\\implies x^2 - 4x + 3 = (x - 1)(x - 3) = 0 \\implies x_1 = 1, \\; x_2 = 3$.`,
                            `Art bestimmen: $f''(1) = -${fmtDE(6 * a, 2)} < 0 \\implies$ Hochpunkt; $f''(3) = +${fmtDE(6 * a, 2)} > 0 \\implies$ Tiefpunkt.`,
                            `$y$-Koordinaten: $f(1) = ${fmtDE(a, 2)} - ${fmtDE(6 * a, 2)} + ${fmtDE(9 * a, 2)} = ${fmtDE(yH, 2)}$ und $f(3) = 0$.`
                        ], `Ergebnis: $H(1 \\mid ${fmtDE(yH, 2)})$ und $T(3 \\mid 0)$.`),
                        solStep(`b) Länge des ${cable}s (Abstandsformel)`, [
                            `Differenzen: $\\Delta x = 3 - 1 = 2$ und $\\Delta y = 0 - ${fmtDE(yH, 2)} = -${fmtDE(yH, 2)}$.`,
                            `Pythagoras: $d(H, T) = \\sqrt{2^2 + (-${fmtDE(yH, 2)})^2} = \\sqrt{4 + ${fmtDE(yH * yH, 2)}} \\approx ${fmtDE(dist, 2)}\\text{ LE}$.`,
                            `In Meter umrechnen ($1\\text{ LE} = ${scale}\\text{ m}$): $${fmtDE(dist, 2)} \\cdot ${scale}\\text{ m} \\approx ${fmtDE(dist * scale, 1)}\\text{ m}$.`
                        ], `Ergebnis: Länge ca. $${fmtDE(dist * scale, 1)}\\text{ m}$.`),
                        solStep('c) Steigung &amp; Tangente bei $x_0 = 2$', [
                            `Berührpunkt: $f(2) = ${fmtDE(a, 2)} \\cdot 8 - ${fmtDE(6 * a, 2)} \\cdot 4 + ${fmtDE(9 * a, 2)} \\cdot 2 = ${fmtDE(2 * a, 2)} \\implies B(2 \\mid ${fmtDE(2 * a, 2)})$.`,
                            `Steigung: $m = f'(2) = ${fmtDE(3 * a, 2)} \\cdot 4 - ${fmtDE(12 * a, 2)} \\cdot 2 + ${fmtDE(9 * a, 2)} = -${fmtDE(3 * a, 2)}$.`,
                            `Tangentengleichung: $t(x) = -${fmtDE(3 * a, 2)}(x - 2) + ${fmtDE(2 * a, 2)} = -${fmtDE(3 * a, 2)}x + ${fmtDE(6 * a, 2)} + ${fmtDE(2 * a, 2)}$.`
                        ], `Ergebnis: $t(x) = -${fmtDE(3 * a, 2)}x + ${fmtDE(8 * a, 2)}$.`),
                        solStep('d) Fläche zwischen $f$ und $g$ auf $[0; 2]$', [
                            `Differenzfunktion: $d(x) = f(x) - g(x) = ${fmtDE(a, 2)}x^3 - ${fmtDE(6 * a, 2)}x^2 + ${fmtDE(8 * a, 2)}x = ${fmtDE(a, 2)}x(x - 2)(x - 4)$.`,
                            `Im Inneren von $[0; 2]$ gibt es keine weitere Schnittstelle ($d(x) \\ge 0$).`,
                            `Stammfunktion: $D(x) = ${fmtDE(a / 4, 3)}x^4 - ${fmtDE(2 * a, 2)}x^3 + ${fmtDE(4 * a, 2)}x^2$.`,
                            `Auswerten: $A = D(2) - D(0) = (${fmtDE(4 * a, 2)} - ${fmtDE(16 * a, 2)} + ${fmtDE(16 * a, 2)}) - 0 = ${fmtDE(4 * a, 2)}\\text{ FE}$.`
                        ], `Ergebnis: $A = ${fmtDE(4 * a, 2)}\\text{ FE}$.`)
                    ].join('')
                };
            }
            // type === 1
            const cfg = pickFresh('t7_e1', [
                { a: 0.25, b: 2, m: 0.5, scale: 10 },
                { a: 0.5, b: 3, m: 1, scale: 5 }
            ]);
            const xH = cfg.b / (2 * cfg.a);
            const yH = cfg.a * xH * xH;
            const distOH = Math.sqrt(xH * xH + yH * yH);
            const angle0 = (Math.atan(cfg.b) * 180) / Math.PI;
            const xS = (cfg.b - cfg.m) / cfg.a;
            const area = (cfg.a * Math.pow(xS, 3)) / 6;
            return {
                num: 7, part: 'B',
                title: 'Anwendungsaufgabe: Brückenbogen & Rampe (Parabel)',
                category: 'Analysis', points: 16,
                formulas: ['abstand_punkte', 'steigung_tangente', 'flaeche_zwei_funktionen', 'schnittpunkte'],
                prompt: `
                    <p>Ein Brückenbogen wird durch $f(x) = -${fmtDE(cfg.a, 2)}x^2 + ${cfg.b}x$ modelliert ($1\\text{ LE} = ${cfg.scale}\\text{ m}$). Eine gerade Rampe verläuft entlang $g(x) = ${leadCoef(cfg.m, 2)}x$.</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Bestimme den höchsten Punkt $H$ des Bogens und die Spannweite (Abstand der Nullstellen).</li>
                        <li>Berechne den direkten Abstand (Luftlinie) vom Startpunkt $O(0 \\mid 0)$ zum Hochpunkt $H$ in Metern.</li>
                        <li>Stelle die Tangente an den Bogen im Startpunkt $x_0 = 0$ auf und bestimme den dortigen Steigungswinkel $\\alpha$.</li>
                        <li>Berechne alle Schnittpunkte von $f$ und $g$ sowie den zwischen Bogen und Rampe eingeschlossenen Flächeninhalt.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Hochpunkt $H$ &amp; Spannweite', [
                        `1. Ableitung: $f'(x) = -${fmtDE(2 * cfg.a, 2)}x + ${cfg.b} = 0 \\implies x_H = ${fmtDE(xH, 2)}$.`,
                        `Höhe: $y_H = f(${fmtDE(xH, 2)}) = -${fmtDE(cfg.a, 2)} \\cdot ${fmtDE(xH * xH, 2)} + ${cfg.b} \\cdot ${fmtDE(xH, 2)} = ${fmtDE(yH, 2)}$.`,
                        `Nullstellen: $x(-${fmtDE(cfg.a, 2)}x + ${cfg.b}) = 0 \\implies x_1 = 0, \\; x_2 = ${fmtDE(2 * xH, 2)}$.`,
                        `Spannweite: $${fmtDE(2 * xH, 2)}\\text{ LE} \\cdot ${cfg.scale}\\text{ m/LE} = ${fmtDE(2 * xH * cfg.scale, 0)}\\text{ m}$.`
                    ], `Ergebnis: $H(${fmtDE(xH, 2)} \\mid ${fmtDE(yH, 2)})$ und Spannweite $${fmtDE(2 * xH * cfg.scale, 0)}\\text{ m}$.`),
                    solStep('b) Luftlinie $d(O, H)$', [
                        `Abstandsformel: $d(O, H) = \\sqrt{(${fmtDE(xH, 2)} - 0)^2 + (${fmtDE(yH, 2)} - 0)^2} = \\sqrt{${fmtDE(xH * xH + yH * yH, 2)}} \\approx ${fmtDE(distOH, 2)}\\text{ LE}$.`,
                        `In Metern: $${fmtDE(distOH, 2)} \\cdot ${cfg.scale}\\text{ m} \\approx ${fmtDE(distOH * cfg.scale, 1)}\\text{ m}$.`
                    ], `Ergebnis: ca. $${fmtDE(distOH * cfg.scale, 1)}\\text{ m}$.`),
                    solStep('c) Tangente &amp; Steigungswinkel bei $x_0 = 0$', [
                        `Punkt: $f(0) = 0$; Steigung: $m = f'(0) = ${cfg.b} \\implies t(x) = ${cfg.b}x$.`,
                        `Steigungswinkel: $\\tan(\\alpha) = ${cfg.b} \\implies \\alpha = \\arctan(${cfg.b}) \\approx ${fmtDE(angle0, 1)}^\\circ$.`
                    ], `Ergebnis: $t(x) = ${cfg.b}x$ und $\\alpha \\approx ${fmtDE(angle0, 1)}^\\circ$.`),
                    solStep('d) Schnittpunkte &amp; eingeschlossene Fläche', [
                        `Gleichsetzen: $-${fmtDE(cfg.a, 2)}x^2 + ${cfg.b}x = ${leadCoef(cfg.m, 2)}x \\iff x(-${fmtDE(cfg.a, 2)}x + ${fmtDE(cfg.b - cfg.m, 2)}) = 0 \\implies x_1 = 0, \\; x_2 = ${fmtDE(xS, 2)}$.`,
                        `Schnittpunkte: $S_1(0 \\mid 0)$ und $S_2(${fmtDE(xS, 2)} \\mid ${fmtDE(cfg.m * xS, 2)})$.`,
                        `Integral: $A = \\int_0^{${fmtDE(xS, 2)}} (-${fmtDE(cfg.a, 2)}x^2 + ${fmtDE(cfg.b - cfg.m, 2)}x)\\,dx = \\left[-\\frac{${fmtDE(cfg.a, 2)}}{3}x^3 + ${fmtDE((cfg.b - cfg.m) / 2, 2)}x^2\\right]_0^{${fmtDE(xS, 2)}} \\approx ${fmtDE(area, 2)}\\text{ FE}$.`
                    ], `Ergebnis: $A \\approx ${fmtDE(area, 2)}\\text{ FE}$.`)
                ].join('')
            };
        }

        if (diff === 'mittel') {
            const type = pickFresh('t7_m_type', [0, 1]);
            if (type === 0) {
                const cfg = pickFresh('t7_m0', [
                    { a: 0.1, c: 2, scale: 100, ctx: 'Ein Berg- und Talprofil' },
                    { a: 0.2, c: 3, scale: 50, ctx: 'Der Querschnitt eines Skigebiets' },
                    { a: 0.25, c: 4, scale: 40, ctx: 'Der Querschnitt einer Dünenlandschaft' }
                ]);
                const { a, c, scale, ctx } = cfg;
                const yT = c - 7 * a, yH = c + 25 * a, yW = c + 9 * a;
                const dist = Math.sqrt(16 + Math.pow(yH - yT, 2));
                const mW = 12 * a, bW = c - 27 * a;
                const mG = 8 * a, bG = c - 15 * a;
                return {
                    num: 7, part: 'B',
                    title: 'Anwendungsaufgabe: Geländequerschnitt & Straße',
                    category: 'Analysis', points: 18,
                    formulas: ['nullstellen', 'abstand_punkte', 'steigung_tangente', 'flaeche_zwei_funktionen', 'schnittpunkte'],
                    prompt: `
                        <p>${ctx} wird für $x \\in [0; 7]$ durch $f(x) = -${fmtDE(a, 2)}x^3 + ${fmtDE(9 * a, 2)}x^2 - ${fmtDE(15 * a, 2)}x + ${c}$ modelliert ($1\\text{ LE} = ${scale}\\text{ m}$).</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Bestimme Tal $T$ und Gipfel $H$ im Inneren des Intervalls.</li>
                            <li>Berechne die Luftlinie zwischen $T$ und $H$ in Metern.</li>
                            <li>Bestimme die maximale Steigung an der Wendestelle $x_W = 3$ und stelle die Wendetangente $t(x)$ auf.</li>
                            <li>Eine Straße verläuft entlang $g(x) = ${fmtDE(mG, 2)}x ${signedConst(bG, 2)}$. Berechne die gesamte Querschnittsfläche zwischen $f$ und $g$ auf $[1; 5]$.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Tal $T$ und Gipfel $H$ bestimmen', [
                            `Ableitungen: $f'(x) = -${fmtDE(3 * a, 2)}x^2 + ${fmtDE(18 * a, 2)}x - ${fmtDE(15 * a, 2)}$ und $f''(x) = -${fmtDE(6 * a, 2)}x + ${fmtDE(18 * a, 2)}$.`,
                            `$f'(x) = 0$: durch $-${fmtDE(3 * a, 2)}$ teilen $\\implies x^2 - 6x + 5 = (x - 1)(x - 5) = 0 \\implies x_1 = 1, \\; x_2 = 5$.`,
                            `Prüfung: $f''(1) = +${fmtDE(12 * a, 2)} > 0 \\implies$ Tiefpunkt $T$; $f''(5) = -${fmtDE(12 * a, 2)} < 0 \\implies$ Hochpunkt $H$.`,
                            `Funktionswerte: $f(1) = ${fmtDE(yT, 2)}$ und $f(5) = ${fmtDE(yH, 2)}$.`
                        ], `Ergebnis: $T(1 \\mid ${fmtDE(yT, 2)})$ und $H(5 \\mid ${fmtDE(yH, 2)})$.`),
                        solStep('b) Luftlinie zwischen $T$ und $H$', [
                            `$\\Delta x = 5 - 1 = 4$ und $\\Delta y = ${fmtDE(yH, 2)} - ${fmtDE(yT, 2)} = ${fmtDE(yH - yT, 2)}$.`,
                            `$d(T, H) = \\sqrt{4^2 + (${fmtDE(yH - yT, 2)})^2} = \\sqrt{${fmtDE(16 + Math.pow(yH - yT, 2), 2)}} \\approx ${fmtDE(dist, 2)}\\text{ LE}$.`,
                            `Umrechnung ($1\\text{ LE} = ${scale}\\text{ m}$): $${fmtDE(dist, 2)} \\cdot ${scale} \\approx ${fmtDE(dist * scale, 0)}\\text{ m}$.`
                        ], `Ergebnis: ca. $${fmtDE(dist * scale, 0)}\\text{ m}$.`),
                        solStep('c) Maximale Steigung &amp; Wendetangente bei $x_W = 3$', [
                            `Wendepunkt-Koordinate: $f(3) = ${fmtDE(yW, 2)} \\implies W(3 \\mid ${fmtDE(yW, 2)})$.`,
                            `Steigung: $m = f'(3) = ${fmtDE(mW, 2)}$.`,
                            `Tangente: $t(x) = ${fmtDE(mW, 2)}(x - 3) + ${fmtDE(yW, 2)} = ${fmtDE(mW, 2)}x ${signedConst(bW, 2)}$.`
                        ], `Ergebnis: $f'(3) = ${fmtDE(mW, 2)}$ und $t(x) = ${fmtDE(mW, 2)}x ${signedConst(bW, 2)}$.`),
                        solStep('d) Gesamte Querschnittsfläche auf $[1; 5]$', [
                            `Schnittstellen über $f(x) - g(x) = 0$: $x_1 = 1, \\; x_2 = 3, \\; x_3 = 5$ (Vorzeichenwechsel bei $x = 3$!).`,
                            `Intervall an $x = 3$ aufteilen:`,
                            `Teilfläche 1: $A_1 = \\left|\\int_1^3 (f(x) - g(x))\\,dx\\right| = ${fmtDE(4 * a, 2)}\\text{ FE}$`,
                            `Teilfläche 2: $A_2 = \\left|\\int_3^5 (f(x) - g(x))\\,dx\\right| = ${fmtDE(4 * a, 2)}\\text{ FE}$`
                        ], `Ergebnis: $A = A_1 + A_2 = ${fmtDE(8 * a, 2)}\\text{ FE}$.`)
                    ].join('')
                };
            }
            // type === 1
            const a = pickFresh('t7_m1', [0.25, 0.5]);
            const distHT = Math.sqrt(4 + 16 * a * a);
            const f2 = 2 * a, fp2 = 9 * a, tB = f2 - fp2 * 2;
            const xL = (1 - Math.sqrt(5)) / 2;
            const xR = (1 + Math.sqrt(5)) / 2;
            const Fdiff = (x) => a * (Math.pow(x, 4) / 4 - Math.pow(x, 3) / 3 - Math.pow(x, 2) / 2);
            const a1 = Math.abs(Fdiff(0) - Fdiff(xL));
            const a2 = Math.abs(Fdiff(xR) - Fdiff(0));
            const areaTotal = a1 + a2;
            return {
                num: 7, part: 'B',
                title: 'Anwendungsaufgabe: Flusslauf & geschwungener Radweg',
                category: 'Analysis', points: 18,
                formulas: ['abstand_punkte', 'steigung_tangente', 'flaeche_zwei_funktionen', 'schnittpunkte'],
                prompt: `
                    <p>Ein Flussverlauf wird durch $f(x) = ${fmtDE(a, 2)}x^3 - ${fmtDE(3 * a, 2)}x$ und ein neuer Radweg durch $g(x) = ${fmtDE(a, 2)}x^2 - ${fmtDE(2 * a, 2)}x$ beschrieben ($1\\text{ LE} = 100\\text{ m}$).</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Bestimme die beiden Extrempunkte $H$ und $T$ des Flusses sowie deren Abstand in Metern.</li>
                        <li>Stelle die Gleichung der Tangente $t$ an den Flusslauf bei $x_0 = 2$ auf.</li>
                        <li>Bestimme mithilfe von GTR/GeoGebra alle Schnittstellen von Fluss $f$ und Radweg $g$ sowie die gesamte von beiden eingeschlossene Wiesenfläche (in FE).</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Extrempunkte &amp; Abstand', [
                        `Ableitungen: $f'(x) = ${fmtDE(3 * a, 2)}x^2 - ${fmtDE(3 * a, 2)} = 0 \\iff x^2 = 1 \\implies x_1 = -1, \\; x_2 = 1$.`,
                        `$f''(x) = ${fmtDE(6 * a, 2)}x$: $f''(-1) < 0 \\implies H(-1 \\mid ${fmtDE(2 * a, 2)})$; $f''(1) > 0 \\implies T(1 \\mid -${fmtDE(2 * a, 2)})$.`,
                        `Abstand: $d(H, T) = \\sqrt{(1 - (-1))^2 + (-${fmtDE(2 * a, 2)} - ${fmtDE(2 * a, 2)})^2} = \\sqrt{4 + ${fmtDE(16 * a * a, 2)}} \\approx ${fmtDE(distHT, 2)}\\text{ LE}$.`,
                        `In Metern ($1\\text{ LE} = 100\\text{ m}$): ca. $${fmtDE(distHT * 100, 0)}\\text{ m}$.`
                    ], `Ergebnis: $H(-1 \\mid ${fmtDE(2 * a, 2)})$, $T(1 \\mid -${fmtDE(2 * a, 2)})$, $d \\approx ${fmtDE(distHT * 100, 0)}\\text{ m}$.`),
                    solStep('b) Tangente bei $x_0 = 2$', [
                        `Berührpunkt: $f(2) = ${fmtDE(a, 2)} \\cdot 8 - ${fmtDE(3 * a, 2)} \\cdot 2 = ${fmtDE(f2, 2)}$.`,
                        `Steigung: $f'(2) = ${fmtDE(3 * a, 2)} \\cdot 4 - ${fmtDE(3 * a, 2)} = ${fmtDE(fp2, 2)}$.`,
                        `Tangente: $t(x) = ${fmtDE(fp2, 2)}(x - 2) + ${fmtDE(f2, 2)} = ${fmtDE(fp2, 2)}x ${signedConst(tB, 2)}$.`
                    ], `Ergebnis: $t(x) = ${fmtDE(fp2, 2)}x ${signedConst(tB, 2)}$.`),
                    solStep('c) Schnittstellen &amp; eingeschlossene Wiesenfläche', [
                        `Differenzfunktion: $d(x) = f(x) - g(x) = ${fmtDE(a, 2)}(x^3 - x^2 - x) = 0$.`,
                        `Satz vom Nullprodukt &amp; pq-Formel: $x_2 = 0$ und $x_{1,3} = \\frac{1 \\pm \\sqrt{5}}{2}$, also $x_1 \\approx ${fmtDE(xL, 2)}$ und $x_3 \\approx ${fmtDE(xR, 2)}$.`,
                        `Zwei Teilflächen (an $x = 0$ aufteilen): $A_1 = \\left|\\int_{${fmtDE(xL, 2)}}^0 d(x)\\,dx\\right| \\approx ${fmtDE(a1, 3)}$ und $A_2 = \\left|\\int_0^{${fmtDE(xR, 2)}} d(x)\\,dx\\right| \\approx ${fmtDE(a2, 3)}$.`
                    ], `Ergebnis: Gesamtfläche $A = A_1 + A_2 \\approx ${fmtDE(areaTotal, 2)}\\text{ FE}$.`)
                ].join('')
            };
        }

        // Schwer (LK)
        const type = pickFresh('t7_s_type', [0, 1]);
        if (type === 0) {
            const cfg = pickFresh('t7_s0', [
                { a: 0.05, c: 2 }, { a: 0.1, c: 3 }, { a: 0.05, c: 4 }
            ]);
            const { a, c } = cfg;
            const yH = c + 36 * a;
            const dist = Math.sqrt(6 + Math.pow(36 * a, 2));
            const f3 = 27 * a + c, fp3 = -36 * a, tB = f3 - fp3 * 3;
            const angle = (Math.atan(Math.abs(fp3)) * 180) / Math.PI;
            const x1 = Math.sqrt(7 - Math.sqrt(17));
            const x2 = Math.sqrt(7 + Math.sqrt(17));
            const Fdiff = (x) => -a * (Math.pow(x, 5) / 5 - (14 * Math.pow(x, 3)) / 3 + 32 * x);
            const partMid = 2 * Math.abs(Fdiff(x1));
            const partSide = Math.abs(Fdiff(x2) - Fdiff(x1));
            const totalA = partMid + 2 * partSide;
            return {
                num: 7, part: 'B',
                title: 'Anwendungsaufgabe: Doppelbogen-Brücke & Tragbogen (LK)',
                category: 'Analysis', points: 20,
                formulas: ['abstand_punkte', 'steigung_tangente', 'flaeche_zwei_funktionen', 'schnittpunkte'],
                prompt: `
                    <p>Der obere Bogen einer Brücke wird durch $f(x) = -${fmtDE(a, 2)}x^4 + ${fmtDE(12 * a, 2)}x^2 + ${c}$ und der untere Tragbogen durch $g(x) = -${fmtDE(2 * a, 2)}x^2 + ${fmtDE(c + 32 * a, 2)}$ beschrieben (in Metern).</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Berechne $H_1, H_2$ und $T$ von $f$ sowie den Abstand $d(T, H_2)$.</li>
                        <li>Stelle die Tangente $t$ an $f$ bei $x_0 = 3$ auf und bestimme ihren Schnittwinkel mit der $x$-Achse.</li>
                        <li>Berechne mit GTR/GeoGebra alle vier Schnittstellen von $f$ und $g$ sowie die gesamte eingeschlossene Fläche zwischen den äußersten Schnittpunkten.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Extrempunkte &amp; Abstand $d(T, H_2)$', [
                        `Ableitung: $f'(x) = -${fmtDE(4 * a, 2)}x^3 + ${fmtDE(24 * a, 2)}x = -${fmtDE(4 * a, 2)}x(x^2 - 6) = 0 \\implies x = 0, \\; x = \\pm\\sqrt{6} \\approx \\pm 2{,}45$.`,
                        `$f''(0) > 0 \\implies T(0 \\mid ${c})$; $f''(\\pm\\sqrt{6}) < 0 \\implies H_{1,2}(\\pm\\sqrt{6} \\mid ${fmtDE(yH, 2)})$.`,
                        `Abstand: $d(T, H_2) = \\sqrt{(\\sqrt{6})^2 + (${fmtDE(yH - c, 2)})^2} = \\sqrt{6 + ${fmtDE(Math.pow(36 * a, 2), 2)}} \\approx ${fmtDE(dist, 2)}\\text{ m}$.`
                    ], `Ergebnis: $T(0 \\mid ${c})$, $H_{1,2}(\\pm\\sqrt{6} \\mid ${fmtDE(yH, 2)})$, $d(T, H_2) \\approx ${fmtDE(dist, 2)}\\text{ m}$.`),
                    solStep('b) Tangente bei $x_0 = 3$ &amp; Schnittwinkel', [
                        `Berührpunkt: $f(3) = ${fmtDE(f3, 2)}$; Steigung: $f'(3) = ${fmtDE(fp3, 2)}$.`,
                        `Tangente: $t(x) = ${fmtDE(fp3, 2)}(x - 3) + ${fmtDE(f3, 2)} = ${fmtDE(fp3, 2)}x + ${fmtDE(tB, 2)}$.`,
                        `Schnittwinkel mit der $x$-Achse (spitzer Winkel): $\\alpha = \\arctan(|${fmtDE(fp3, 2)}|) \\approx ${fmtDE(angle, 2)}^\\circ$.`
                    ], `Ergebnis: $t(x) = ${fmtDE(fp3, 2)}x + ${fmtDE(tB, 2)}$ und $\\alpha \\approx ${fmtDE(angle, 2)}^\\circ$.`),
                    solStep('c) Alle vier Schnittstellen &amp; Gesamtfläche (Symmetrie!)', [
                        `Differenzfunktion: $d(x) = f(x) - g(x) = -${fmtDE(a, 2)}(x^4 - 14x^2 + 32) = 0$.`,
                        `Substitution $z = x^2$ (oder GTR): $z = 7 \\pm \\sqrt{17} \\implies x \\approx \\pm ${fmtDE(x1, 2)}$ und $x \\approx \\pm ${fmtDE(x2, 2)}$.`,
                        `Wegen Achsensymmetrie: $A = 2 \\cdot \\left|\\int_0^{${fmtDE(x1, 2)}} d(x)\\,dx\\right| + 2 \\cdot \\left|\\int_{${fmtDE(x1, 2)}}^{${fmtDE(x2, 2)}} d(x)\\,dx\\right| \\approx ${fmtDE(partMid, 2)} + 2 \\cdot ${fmtDE(partSide, 2)}$.`
                    ], `Ergebnis: Gesamtfläche $A \\approx ${fmtDE(totalA, 2)}\\text{ m}^2$.`)
                ].join('')
            };
        }
        // type === 1
        const cfg = pickFresh('t7_s1', [
            { a: 0.25, mPar: 1.5 }, { a: 0.5, mPar: 3 }
        ]);
        const distWH = Math.sqrt(1 + 4 * cfg.a * cfg.a);
        const xT1 = 2 - Math.sqrt(3), xT2 = 2 + Math.sqrt(3);
        const xS1 = (7 - Math.sqrt(13)) / 2, xS2 = (7 + Math.sqrt(13)) / 2;
        const Fdiff = (x) => cfg.a * (Math.pow(x, 4) / 4 - (7 * Math.pow(x, 3)) / 3 + (9 * x * x) / 2);
        const a1 = Math.abs(Fdiff(xS1));
        const a2 = Math.abs(Fdiff(xS2) - Fdiff(xS1));
        const area = a1 + a2;
        return {
            num: 7, part: 'B',
            title: 'Parallele Tangente, Wendepunkt-Abstand & Fläche zweier Kurven (LK)',
            category: 'Analysis', points: 20,
            formulas: ['abstand_punkte', 'steigung_tangente', 'flaeche_zwei_funktionen', 'schnittpunkte'],
            prompt: `
                <p>Zwei Leitkurven einer Dachkonstruktion werden durch $f(x) = ${fmtDE(cfg.a, 2)}x^3 - ${fmtDE(6 * cfg.a, 2)}x^2 + ${fmtDE(9 * cfg.a, 2)}x$ und $g(x) = ${fmtDE(cfg.a, 2)}x^2$ beschrieben.</p>
                <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                    <li>Bestimme den Hochpunkt $H$ und den Wendepunkt $W$ von $f$ sowie deren Abstand $d(H, W)$.</li>
                    <li>An welchen Stellen $x_0$ ist die Tangente an den Graphen von $f$ parallel zur Geraden $h(x) = ${fmtDE(cfg.mPar, 2)}x + 5$?</li>
                    <li>Berechne mit GTR/GeoGebra alle Schnittstellen von $f$ und $g$ sowie die gesamte zwischen beiden Graphen eingeschlossene Fläche.</li>
                </ol>
            `,
            solution: [
                solStep('a) Hochpunkt $H$, Wendepunkt $W$ &amp; Abstand', [
                    `Ableitungen: $f'(x) = ${fmtDE(3 * cfg.a, 2)}(x^2 - 4x + 3)$ und $f''(x) = ${fmtDE(6 * cfg.a, 2)}(x - 2)$.`,
                    `Hochpunkt bei $x = 1$ ($f''(1) < 0$): $H(1 \\mid ${fmtDE(4 * cfg.a, 2)})$.`,
                    `Wendepunkt bei $x = 2$ ($f''(2) = 0, \\; f'''(2) \\ne 0$): $W(2 \\mid ${fmtDE(2 * cfg.a, 2)})$.`,
                    `Abstand: $d(H, W) = \\sqrt{(2 - 1)^2 + (${fmtDE(2 * cfg.a, 2)} - ${fmtDE(4 * cfg.a, 2)})^2} = \\sqrt{1 + ${fmtDE(4 * cfg.a * cfg.a, 2)}} \\approx ${fmtDE(distWH, 2)}\\text{ LE}$.`
                ], `Ergebnis: $H(1 \\mid ${fmtDE(4 * cfg.a, 2)})$, $W(2 \\mid ${fmtDE(2 * cfg.a, 2)})$, $d(H, W) \\approx ${fmtDE(distWH, 2)}\\text{ LE}$.`),
                solStep('b) Stellen mit paralleler Tangente ($m = ' + fmtDE(cfg.mPar, 2) + '$)', [
                    `Bedingung: $f'(x_0) = ${fmtDE(cfg.mPar, 2)}$, also $${fmtDE(3 * cfg.a, 2)}x_0^2 - ${fmtDE(12 * cfg.a, 2)}x_0 + ${fmtDE(9 * cfg.a, 2)} = ${fmtDE(cfg.mPar, 2)}$.`,
                    `Auf Normalform bringen: $x_0^2 - 4x_0 + 1 = 0$.`,
                    `pq-Formel: $x_{0;1,2} = 2 \\pm \\sqrt{4 - 1} = 2 \\pm \\sqrt{3}$.`
                ], `Ergebnis: $x_{0,1} \\approx ${fmtDE(xT1, 2)}$ und $x_{0,2} \\approx ${fmtDE(xT2, 2)}$.`),
                solStep('c) Schnittstellen &amp; Gesamtfläche', [
                    `Differenzfunktion: $d(x) = f(x) - g(x) = ${fmtDE(cfg.a, 2)}x(x^2 - 7x + 9) = 0$.`,
                    `Schnittstellen: $x_1 = 0$ sowie $x_{2,3} = \\frac{7 \\pm \\sqrt{13}}{2} \\implies x_2 \\approx ${fmtDE(xS1, 2)}, \\; x_3 \\approx ${fmtDE(xS2, 2)}$.`,
                    `Teilflächen auf $[0; x_2]$ und $[x_2; x_3]$: $A_1 \\approx ${fmtDE(a1, 2)}$ und $A_2 \\approx ${fmtDE(a2, 2)}$.`
                ], `Ergebnis: Gesamtfläche $A = A_1 + A_2 \\approx ${fmtDE(area, 2)}\\text{ FE}$.`)
            ].join('')
        };
    };

    // -------------------------------------------------------------------------
    // AUFGABE 8 (Teil B · MIT TR): Bedingt vs. Schnitt, Kumulativ, μ/σ, Histogramme, 3x-Mindestens
    // -------------------------------------------------------------------------
    MT.TASK_GENERATORS[8] = (diff) => {
        const p1Mode = pickFresh('t8_p1_mode', ['text', 'table']);
        const sc = pickFresh('t8_sc', [
            {
                title: 'Qualitätskontrolle', symA: 'D', symB: 'A',
                lblA: 'Bauteil ist defekt', lblB: 'Scanner schlägt Alarm',
                pA: 0.10, pInt: 0.09, pB: 0.15, pBA: 0.90,
                text: 'In einer Fabrik sind $10\\%$ aller Bauteile defekt ($D$). Ein Scanner schlägt bei $90\\%$ der defekten Teile Alarm ($A$), zudem gilt $P(\\bar{D} \\cap A) = 0{,}06$.',
                descInt: 'sowohl defekt sind als auch Alarm auslösen',
                descCond: 'tatsächlich defekt ist, wenn der Scanner Alarm schlägt'
            },
            {
                title: 'Medizinischer Schnelltest', symA: 'V', symB: 'P',
                lblA: 'Person trägt Virus', lblB: 'Test fällt positiv aus',
                pA: 0.08, pInt: 0.06, pB: 0.10, pBA: 0.75,
                text: 'In einer Stichprobe tragen $8\\%$ ein Virus ($V$). Ein Test ist bei $75\\%$ der Infizierten positiv ($P$); außerdem gilt $P(\\bar{V} \\cap P) = 0{,}04$.',
                descInt: 'sowohl infiziert sind als auch positiv getestet werden',
                descCond: 'tatsächlich infiziert ist, wenn der Test positiv ausfällt'
            },
            {
                title: 'Spam-Filter', symA: 'S', symB: 'M',
                lblA: 'E-Mail ist Spam', lblB: 'Filter markiert E-Mail',
                pA: 0.20, pInt: 0.18, pB: 0.20, pBA: 0.90,
                text: '$20\\%$ der E-Mails sind Spam ($S$). Der Filter markiert $90\\%$ der Spam-Mails ($M$); zusätzlich gilt $P(\\bar{S} \\cap M) = 0{,}02$.',
                descInt: 'sowohl Spam sind als auch markiert werden',
                descCond: 'tatsächlich Spam ist, wenn sie markiert wurde'
            },
            {
                title: 'Gepäckkontrolle', symA: 'V', symB: 'M',
                lblA: 'verbotener Gegenstand im Koffer', lblB: 'Gerät schlägt an',
                pA: 0.05, pInt: 0.04, pB: 0.10, pBA: 0.80,
                text: 'Bei $5\\%$ der Koffer liegt ein verbotener Gegenstand ($V$) vor. Das Gerät meldet $80\\%$ dieser Koffer ($M$); zudem gilt $P(\\bar{V} \\cap M) = 0{,}06$.',
                descInt: 'sowohl einen verbotenen Gegenstand enthalten als auch gemeldet werden',
                descCond: 'tatsächlich einen verbotenen Gegenstand enthält, sofern das Gerät anschlägt'
            }
        ]);
        const pCond = sc.pInt / sc.pB;
        const pNA_B = sc.pB - sc.pInt;
        const pA_NB = sc.pA - sc.pInt;
        const pNB = 1 - sc.pB;
        const pNA = 1 - sc.pA;
        const pNA_NB = pNA - pNA_B;

        const part1Prompt = p1Mode === 'text'
            ? `<p><strong>Teil 1 – ${sc.title} (Bedingte vs. Schnittwahrscheinlichkeit):</strong></p>
               <p>${sc.text}</p>
               <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                   <li>Erkläre den inhaltlichen Unterschied zwischen $P(${sc.symA} \\cap ${sc.symB})$ und $P_{${sc.symB}}(${sc.symA})$ und berechne beide Werte.</li>
               </ol>`
            : `<p><strong>Teil 1 – ${sc.title} (Vierfeldertafel):</strong></p>
               <p>Gegeben sind die Ereignisse $${sc.symA}$ (${sc.lblA}) und $${sc.symB}$ (${sc.lblB}):</p>
               <div class="my-2 overflow-x-auto">
                   <table class="w-full max-w-sm border-collapse text-center text-xs sm:text-sm">
                       <tr class="bg-slate-100 dark:bg-slate-800"><th class="border border-slate-300 dark:border-slate-700 p-1.5"></th><th class="border border-slate-300 dark:border-slate-700 p-1.5">$${sc.symA}$</th><th class="border border-slate-300 dark:border-slate-700 p-1.5">$\\bar{${sc.symA}}$</th><th class="border border-slate-300 dark:border-slate-700 p-1.5">Summe</th></tr>
                       <tr><th class="border border-slate-300 dark:border-slate-700 p-1.5">$${sc.symB}$</th><td class="border border-slate-300 dark:border-slate-700 p-1.5">$${fmtDE(sc.pInt, 2)}$</td><td class="border border-slate-300 dark:border-slate-700 p-1.5">$?$</td><td class="border border-slate-300 dark:border-slate-700 p-1.5">$${fmtDE(sc.pB, 2)}$</td></tr>
                       <tr><th class="border border-slate-300 dark:border-slate-700 p-1.5">$\\bar{${sc.symB}}$</th><td class="border border-slate-300 dark:border-slate-700 p-1.5">$?$</td><td class="border border-slate-300 dark:border-slate-700 p-1.5">$?$</td><td class="border border-slate-300 dark:border-slate-700 p-1.5">$?$</td></tr>
                       <tr class="bg-slate-50 dark:bg-slate-800/40"><th class="border border-slate-300 dark:border-slate-700 p-1.5">Summe</th><td class="border border-slate-300 dark:border-slate-700 p-1.5">$${fmtDE(sc.pA, 2)}$</td><td class="border border-slate-300 dark:border-slate-700 p-1.5">$?$</td><td class="border border-slate-300 dark:border-slate-700 p-1.5">$1$</td></tr>
                   </table>
               </div>
               <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                   <li>Ergänze die Vierfeldertafel, berechne $P_{${sc.symB}}(${sc.symA})$ und erkläre den Unterschied zu $P(${sc.symA} \\cap ${sc.symB})$.</li>
               </ol>`;

        const part1Steps = p1Mode === 'text'
            ? [
                `Schnittwahrscheinlichkeit (1. Pfadregel): $P(${sc.symA} \\cap ${sc.symB}) = P(${sc.symA}) \\cdot P_{${sc.symA}}(${sc.symB}) = ${fmtDE(sc.pA, 2)} \\cdot ${fmtDE(sc.pBA, 2)} = ${fmtDE(sc.pInt, 2)}$ (Anteil an <em>allen</em> Fällen, die ${sc.descInt}).`,
                `Gesamtwahrscheinlichkeit $P(${sc.symB})$: $P(${sc.symB}) = P(${sc.symA} \\cap ${sc.symB}) + P(\\bar{${sc.symA}} \\cap ${sc.symB}) = ${fmtDE(sc.pInt, 2)} + ${fmtDE(pNA_B, 2)} = ${fmtDE(sc.pB, 2)}$.`,
                `Bedingte Wahrscheinlichkeit: $P_{${sc.symB}}(${sc.symA}) = \\frac{P(${sc.symA} \\cap ${sc.symB})}{P(${sc.symB})} = \\frac{${fmtDE(sc.pInt, 2)}}{${fmtDE(sc.pB, 2)}} = ${fmtDE(pCond, 2)}$ (Anteil nur unter den Fällen mit $${sc.symB}$, dass ein Fall ${sc.descCond}).`
            ]
            : [
                `Randsummen ergänzen: $P(\\bar{${sc.symA}}) = 1 - ${fmtDE(sc.pA, 2)} = ${fmtDE(pNA, 2)}$ und $P(\\bar{${sc.symB}}) = 1 - ${fmtDE(sc.pB, 2)} = ${fmtDE(pNB, 2)}$.`,
                `Innere Felder durch Subtraktion: $P(\\bar{${sc.symA}} \\cap ${sc.symB}) = ${fmtDE(sc.pB, 2)} - ${fmtDE(sc.pInt, 2)} = ${fmtDE(pNA_B, 2)}$, $P(${sc.symA} \\cap \\bar{${sc.symB}}) = ${fmtDE(sc.pA, 2)} - ${fmtDE(sc.pInt, 2)} = ${fmtDE(pA_NB, 2)}$, $P(\\bar{${sc.symA}} \\cap \\bar{${sc.symB}}) = ${fmtDE(pNA, 2)} - ${fmtDE(pNA_B, 2)} = ${fmtDE(pNA_NB, 2)}$.`,
                `Bedingte Wahrscheinlichkeit: $P_{${sc.symB}}(${sc.symA}) = \\frac{P(${sc.symA} \\cap ${sc.symB})}{P(${sc.symB})} = \\frac{${fmtDE(sc.pInt, 2)}}{${fmtDE(sc.pB, 2)}} = ${fmtDE(pCond, 2)}$.`,
                `Unterschied: $P(${sc.symA} \\cap ${sc.symB}) = ${fmtDE(sc.pInt, 2)}$ bezieht sich auf die Grundmenge <em>aller</em> Fälle (${sc.descInt}); $P_{${sc.symB}}(${sc.symA}) = ${fmtDE(pCond, 2)}$ schränkt auf die Fälle mit $${sc.symB}$ ein (${sc.descCond}).`
            ];

        const binomCfg = diff === 'einfach'
            ? pickFresh('t8_be', [{ n: 20, p: 0.3, alpha: 0.90 }, { n: 25, p: 0.2, alpha: 0.90 }, { n: 15, p: 0.4, alpha: 0.95 }, { n: 30, p: 0.25, alpha: 0.85 }])
            : (diff === 'mittel'
                ? pickFresh('t8_bm', [{ n: 40, p: 0.25, alpha: 0.95 }, { n: 50, p: 0.2, alpha: 0.95 }, { n: 30, p: 0.35, alpha: 0.90 }, { n: 60, p: 0.15, alpha: 0.98 }])
                : pickFresh('t8_bs', [{ n: 60, p: 0.2, alpha: 0.99 }, { n: 80, p: 0.15, alpha: 0.99 }, { n: 100, p: 0.1, alpha: 0.95 }, { n: 50, p: 0.25, alpha: 0.98 }]));

        const { n, p, alpha } = binomCfg;
        const mu = n * p;
        const varVal = n * p * (1 - p);
        const sigma = Math.sqrt(varVal);
        const kMax = Math.max(1, Math.round(mu - 1));
        const kMin = Math.min(n - 1, Math.round(mu + 2));
        const cumMode = pickFresh('t8_cum_mode', ['le_ge', 'lt_gt']);

        const pCum1 = cumMode === 'le_ge' ? binomCDF(n, p, kMax) : binomCDF(n, p, kMax - 1);
        const pCum2Base = cumMode === 'le_ge' ? binomCDF(n, p, kMin - 1) : binomCDF(n, p, kMin);
        const pCum2 = 1 - pCum2Base;
        const pIntHigh = binomCDF(n, p, kMin);
        const pIntLow = binomCDF(n, p, kMax - 1);
        const pInt = pIntHigh - pIntLow;

        const hCfg = pickFresh('t8_h', [
            { hN: 15, pTrue: 0.3, w1: 0.5, w2: 0.7 },
            { hN: 12, pTrue: 0.25, w1: 0.5, w2: 0.75 },
            { hN: 18, pTrue: 0.7, w1: 0.5, w2: 0.3 },
            { hN: 20, pTrue: 0.4, w1: 0.2, w2: 0.65 }
        ]);
        const configs = shuffle([
            { p: hCfg.pTrue, correct: true },
            { p: hCfg.w1, correct: false },
            { p: hCfg.w2, correct: false }
        ]);
        const labels = ['Histogramm A', 'Histogramm B', 'Histogramm C'];
        const correctLabel = labels[configs.findIndex(c => c.correct)];
        const histHTML = `<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-3">${configs.map((c, idx) => createHistogramSVG(hCfg.hN, c.p, labels[idx])).join('')}</div>`;
        const hMu = hCfg.hN * hCfg.pTrue;
        const skewText = hCfg.pTrue < 0.5 ? 'rechtsschief (Peak links der Mitte)' : 'linksschief (Peak rechts der Mitte)';

        const nMinExact = Math.log(1 - alpha) / Math.log(1 - p);
        const nMin = Math.ceil(nMinExact);
        const askPInstead = diff === 'schwer' && pickFresh('t8_3m_type', ['n', 'p']) === 'p';
        const fixedN = 10;
        const pMinExact = 1 - Math.pow(1 - alpha, 1 / fixedN);

        const threeMinSteps = askPInstead
            ? [
                `Ungleichung über Gegenereignis: $P(X \\ge 1) = 1 - P(X = 0) = 1 - (1 - p)^{${fixedN}} \\ge ${fmtDE(alpha, 2)}$`,
                `Potenz isolieren: $(1 - p)^{${fixedN}} \\le 1 - ${fmtDE(alpha, 2)} = ${fmtDE(1 - alpha, 2)}$`,
                `${fixedN}. Wurzel ziehen: $1 - p \\le \\sqrt[${fixedN}]{${fmtDE(1 - alpha, 2)}} \\approx ${fmtDE(1 - pMinExact, 4)}$`,
                `Nach $p$ auflösen: $p \\ge 1 - ${fmtDE(1 - pMinExact, 4)} \\approx ${fmtDE(pMinExact, 4)}$`
            ]
            : [
                `Ungleichung über Gegenereignis: $P(X \\ge 1) = 1 - P(X = 0) = 1 - ${fmtDE(1 - p, 2)}^n \\ge ${fmtDE(alpha, 2)}$`,
                `Potenz isolieren: $${fmtDE(1 - p, 2)}^n \\le 1 - ${fmtDE(alpha, 2)} = ${fmtDE(1 - alpha, 2)}$`,
                `Logarithmieren: $n \\cdot \\ln(${fmtDE(1 - p, 2)}) \\le \\ln(${fmtDE(1 - alpha, 2)})$`,
                `Durch $\\ln(${fmtDE(1 - p, 2)}) < 0$ teilen (<strong>Ungleichheitszeichen umdrehen!</strong>): $n \\ge \\frac{\\ln(${fmtDE(1 - alpha, 2)})}{\\ln(${fmtDE(1 - p, 2)})} \\approx ${fmtDE(nMinExact, 2)}$`,
                `Immer aufrunden auf die nächste ganze Zahl: $n = ${nMin}$.`
            ];

        return {
            num: 8, part: 'B',
            title: 'Stochastik-Komplexaufgabe: Bedingte Wsk., Binomialverteilung & 3×-Mindestens',
            category: 'Stochastik',
            points: diff === 'einfach' ? 16 : (diff === 'mittel' ? 18 : 20),
            formulas: ['bedingte_schnitt_wsk', 'kumulative_wsk', 'mu_sigma_bernoulli', 'drei_mal_mindestens'],
            prompt: `
                ${part1Prompt}
                <p class="mt-4"><strong>Teil 2 – Binomialverteilung (GTR / GeoGebra):</strong></p>
                <p>Ein Prozess hat die konstante Trefferwahrscheinlichkeit $p = ${fmtDE(p, 2)}$ bei $n = ${n}$ unabhängigen Versuchen ($X$: Anzahl der Treffer).</p>
                <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2" start="2">
                    <li>${cumMode === 'le_ge'
                        ? `Berechne $P(X \\le ${kMax})$ („höchstens ${kMax}“), $P(X \\ge ${kMin})$ („mindestens ${kMin}“) sowie $P(${kMax} \\le X \\le ${kMin})$.`
                        : `Berechne $P(X < ${kMax})$ („weniger als ${kMax}“), $P(X > ${kMin})$ („mehr als ${kMin}“) sowie $P(${kMax} \\le X \\le ${kMin})$.`}</li>
                    <li>Berechne den Erwartungswert $\\mu$ und die Standardabweichung $\\sigma$ von $X$.</li>
                    <li>Wähle begründet (über $\\mu$ und Symmetrie) das richtige Histogramm für $n = ${hCfg.hN}$ und $p = ${fmtDE(hCfg.pTrue, 2)}$ aus:${histHTML}</li>
                    <li><strong>Drei-Mal-Mindestens:</strong> ${askPInstead
                        ? `Wie groß muss die Trefferwahrscheinlichkeit $p$ bei $n = ${fixedN}$ Versuchen <em>mindestens</em> sein, damit mit mindestens $${Math.round(alpha * 100)}\\%$ Wahrscheinlichkeit <em>mindestens</em> ein Treffer eintritt?`
                        : `Wie viele Versuche $n$ müssen bei $p = ${fmtDE(p, 2)}$ <em>mindestens</em> durchgeführt werden, damit mit mindestens $${Math.round(alpha * 100)}\\%$ Wahrscheinlichkeit <em>mindestens</em> ein Treffer eintritt?`}</li>
                </ol>
            `,
            solution: [
                solStep('a) Schnitt- vs. bedingte Wahrscheinlichkeit', part1Steps,
                    `Ergebnis: $P(${sc.symA} \\cap ${sc.symB}) = ${fmtDE(sc.pInt, 2)}$ und $P_{${sc.symB}}(${sc.symA}) = ${fmtDE(pCond, 2)}$.`),
                solStep(`b) Kumulierte Wahrscheinlichkeiten ($n = ${n}, \\; p = ${fmtDE(p, 2)}$)`, [
                    cumMode === 'le_ge'
                        ? `Direkt mit <code>binomCdf</code> / GeoGebra: $P(X \\le ${kMax}) = F_{${n}; ${fmtDE(p, 2)}}(${kMax}) \\approx ${fmtDE(pCum1, 4)}$`
                        : `In $\\le$ umschreiben: $P(X < ${kMax}) = P(X \\le ${kMax - 1}) = F_{${n}; ${fmtDE(p, 2)}}(${kMax - 1}) \\approx ${fmtDE(pCum1, 4)}$`,
                    cumMode === 'le_ge'
                        ? `Gegenereignis: $P(X \\ge ${kMin}) = 1 - P(X \\le ${kMin - 1}) \\approx 1 - ${fmtDE(pCum2Base, 4)} = ${fmtDE(pCum2, 4)}$`
                        : `Gegenereignis: $P(X > ${kMin}) = 1 - P(X \\le ${kMin}) \\approx 1 - ${fmtDE(pCum2Base, 4)} = ${fmtDE(pCum2, 4)}$`,
                    `Intervall als Differenz: $P(${kMax} \\le X \\le ${kMin}) = P(X \\le ${kMin}) - P(X \\le ${kMax - 1}) \\approx ${fmtDE(pIntHigh, 4)} - ${fmtDE(pIntLow, 4)} = ${fmtDE(pInt, 4)}$`
                ]),
                solStep('c) Erwartungswert $\\mu$ &amp; Standardabweichung $\\sigma$', [
                    `$\\mu = n \\cdot p = ${n} \\cdot ${fmtDE(p, 2)} = ${fmtDE(mu, 2)}$`,
                    `$\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} = \\sqrt{${n} \\cdot ${fmtDE(p, 2)} \\cdot ${fmtDE(1 - p, 2)}} = \\sqrt{${fmtDE(varVal, 3)}} \\approx ${fmtDE(sigma, 2)}$`
                ], `Ergebnis: $\\mu = ${fmtDE(mu, 2)}$ und $\\sigma \\approx ${fmtDE(sigma, 2)}$.`),
                solStep('d) Histogramm begründet auswählen', [
                    `Erwartungswert (höchster Balken): $\\mu = ${hCfg.hN} \\cdot ${fmtDE(hCfg.pTrue, 2)} = ${fmtDE(hMu, 2)}$.`,
                    `Form wegen $p = ${fmtDE(hCfg.pTrue, 2)} \\ne 0{,}5$: Die Verteilung ist ${skewText}.`
                ], `Ergebnis: Nur <strong>${correctLabel}</strong> passt zu $\\mu = ${fmtDE(hMu, 2)}$.`),
                solStep('e) Drei-Mal-Mindestens-Aufgabe', threeMinSteps,
                    askPInstead
                        ? `Ergebnis: Die Trefferwahrscheinlichkeit muss mindestens $p \\approx ${fmtDE(pMinExact, 4)}$ (ca. $${fmtDE(pMinExact * 100, 1)}\\%$) betragen.`
                        : `Ergebnis: Es müssen mindestens <strong>$n = ${nMin}$ Versuche</strong> durchgeführt werden.`)
            ].join('')
        };
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
