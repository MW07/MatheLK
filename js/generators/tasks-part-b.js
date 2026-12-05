/* ============================================================================
   Task Generators – Teil B (Aufgaben 6–8 · Mit Hilfsmitteln / GTR / GeoGebra)
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { pickFresh, shuffle, fmtDE, signedConst, leadCoef, binomCDF } = MT.utils;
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
                const aMax = uOpt * (-a * uOpt * uOpt + bCoef * uOpt);
                const intVal = (4 * a * Math.pow(xH, 3)) / 3;
                return {
                    num: 6, part: 'B',
                    title: 'Parabel durch Ursprung: Rekonstruktion, Rechteck-Optimierung & Integral',
                    category: 'Analysis', points: 16,
                    formulas: ['rekonstruktion', 'gerade_zwei_punkte', 'optimierung', 'schnittpunkte', 'integral_interpretieren'],
                    prompt: `
                        <p>Eine Parabel 2. Grades $f(x) = ax^2 + bx + c$ verläuft durch den Ursprung $O(0 \\mid 0)$ und besitzt ihren Hochpunkt bei $H(${xH} \\mid ${fmtDE(yH, 2)})$.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Rekonstruiere $f(x)$ (Kontrollergebnis: $f(x) = ${leadCoef(-a, 2)}x^2 + ${fmtDE(bCoef, 2)}x$).</li>
                            <li>Stelle die Gleichung der Geraden $g$ durch $O(0 \\mid 0)$ und $B(${xB} \\mid ${fmtDE(yB, 2)})$ auf und bestimme alle Schnittpunkte von $f$ und $g$.</li>
                            <li>Unter dem Graphen von $f$ wird im 1. Quadranten ein achsenparalleles Rechteck mit den Eckpunkten $(0 \\mid 0)$, $(u \\mid 0)$ und $(u \\mid f(u))$ einbeschrieben. Bestimme $u$ für maximalen Flächeninhalt.</li>
                            <li>Angenommen $f(t)$ beschreibt ${ctx}. Interpretiere $\\int_0^{${xNull}} f(t)\\,dt \\approx ${fmtDE(intVal, 2)}$ im Sachzusammenhang.</li>
                        </ol>
                    `,
                    solution: `
                        <p><strong>a) Rekonstruktion:</strong> $c = 0$, $a = -${fmtDE(a, 2)}$, $b = ${fmtDE(bCoef, 2)}$.</p>
                        <p><strong>b) Gerade &amp; Schnittpunkte:</strong> $g(x) = ${leadCoef(m, 2)}x$, Schnittpunkte $S_1(0 \\mid 0)$ und $S_2(${xB} \\mid ${fmtDE(yB, 2)})$.</p>
                        <p><strong>c) Optimierung:</strong> $A(u) = u \\cdot f(u) \\implies A'(u) = 0 \\implies u = ${fmtDE(uOpt, 2)}$ mit $A_{\\max} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$.</p>
                        <p><strong>d) Integral:</strong> In den ersten ${xNull} ${time} beträgt die Gesamtmenge rund $${fmtDE(intVal, 2)}$ ${unit}.</p>
                    `
                };
            }
            // type === 1: Achsensymmetrische Parabel + Dreieck-Optimierung
            const cfg = pickFresh('t6_e1', [
                { a: 1, r: 3 }, { a: 0.5, r: 4 }, { a: 0.25, r: 4 }
            ]);
            const c = cfg.a * cfg.r * cfg.r;
            const uOpt = cfg.r / Math.sqrt(3);
            const aMax = 0.5 * uOpt * (-cfg.a * uOpt * uOpt + c);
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
                solution: `
                    <p><strong>a) Rekonstruktion:</strong> $f(0) = c = ${fmtDE(c, 2)}$ und $f(${cfg.r}) = 0 \\implies a = -${fmtDE(cfg.a, 2)}$.</p>
                    <p><strong>b) Gerade &amp; Schnittpunkte:</strong> $g(x) = ${leadCoef(-c / cfg.r, 2)}x + ${fmtDE(c, 2)}$. Gleichsetzen liefert nur $x_1 = 0$ und $x_2 = ${cfg.r}$ – keine weiteren Schnittpunkte.</p>
                    <p><strong>c) Dreieck-Optimierung:</strong> $A'(u) = -${fmtDE(1.5 * cfg.a, 2)}u^2 + ${fmtDE(0.5 * c, 2)} = 0 \\implies u \\approx ${fmtDE(uOpt, 2)}$ mit $A_{\\max} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$.</p>
                    <p><strong>d) Integral:</strong> Die gesamte Durchfahrtsfläche (Querschnittsfläche) unter dem Torbogen beträgt rund $${fmtDE(intVal, 2)}\\text{ m}^2$.</p>
                `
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
                const aMax = 0.5 * uOpt * (-a * Math.pow(uOpt, 3) + bCoef * uOpt * uOpt);
                const avgVal = (9 * yH) / 16;
                return {
                    num: 6, part: 'B',
                    title: 'Grad 3 mit T(0|0) & H: Rekonstruktion, Dreieck-Optimierung & Mittelwert',
                    category: 'Analysis', points: 18,
                    formulas: ['rekonstruktion', 'gerade_zwei_punkte', 'optimierung', 'schnittpunkte', 'integral_interpretieren'],
                    prompt: `
                        <p>Eine ganzrationale Funktion 3. Grades $f(x) = ax^3 + bx^2 + cx + d$ hat einen Tiefpunkt im Ursprung $T(0 \\mid 0)$ und einen Hochpunkt bei $H(${xH} \\mid ${fmtDE(yH, 2)})$.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Rekonstruiere $f(x)$ (Kontrollergebnis: $f(x) = ${leadCoef(-a, 3)}x^3 + ${fmtDE(bCoef, 3)}x^2$).</li>
                            <li>Bestimme die Gleichung der Geraden $g$ durch $T$ und $H$ sowie alle Schnittpunkte von $f$ und $g$.</li>
                            <li>Bestimme $u \\in (0; ${x0})$ so, dass das Dreieck mit den Eckpunkten $(0 \\mid 0)$, $(u \\mid 0)$ und $(u \\mid f(u))$ maximalen Flächeninhalt hat.</li>
                            <li>Im Sachkontext beschreibt $f(t)$ ${ctx}. Deute $\\frac{1}{${x0}} \\int_0^{${x0}} f(t)\\,dt = ${fmtDE(avgVal, 3)}$ präzise.</li>
                        </ol>
                    `,
                    solution: `
                        <p><strong>a) Rekonstruktion:</strong> $c = d = 0$, $a = -${fmtDE(a, 3)}$, $b = ${fmtDE(bCoef, 3)}$.</p>
                        <p><strong>b) Gerade &amp; Schnittpunkte:</strong> $g(x) = ${leadCoef(m, 2)}x$; Schnittstellen $x_1 = 0, \\; x_2 = ${fmtDE(xH / 2, 2)}, \\; x_3 = ${xH}$.</p>
                        <p><strong>c) Optimierung:</strong> $u = ${fmtDE(uOpt, 2)}$ mit $A_{\\max} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$.</p>
                        <p><strong>d) Integral:</strong> Der Durchschnittswert (Mittelwert) in den ersten ${x0} Stunden beträgt $${fmtDE(avgVal, 3)}$ ${unit}.</p>
                    `
                };
            }
            // type === 1: Punktsymmetrische Funktion 3. Grades + Rechteck-Optimierung
            const cfg = pickFresh('t6_m1', [
                { a: 0.25, xH: 2 }, { a: 0.5, xH: 2 }, { a: 1, xH: 1 }
            ]);
            const c = 3 * cfg.a * cfg.xH * cfg.xH;
            const yH = 2 * cfg.a * Math.pow(cfg.xH, 3);
            const xNull = Math.sqrt(3) * cfg.xH;
            const uOpt = Math.sqrt(1.5) * cfg.xH;
            const aMax = uOpt * (-cfg.a * Math.pow(uOpt, 3) + c * uOpt);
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
                solution: `
                    <p><strong>a) Rekonstruktion:</strong> Aus $f(${cfg.xH}) = ${fmtDE(yH, 2)}$ und $f'(${cfg.xH}) = 0$ folgt $a = -${fmtDE(cfg.a, 2)}, \\; c = ${fmtDE(c, 2)}$.</p>
                    <p><strong>b) Gerade &amp; Schnittpunkte:</strong> $g(x) = ${leadCoef(yH / cfg.xH, 2)}x$, Schnittstellen $x = 0$ und $x = \\pm ${cfg.xH}$.</p>
                    <p><strong>c) Rechteck-Optimierung:</strong> $A'(u) = -${fmtDE(4 * cfg.a, 2)}u^3 + ${fmtDE(2 * c, 2)}u = 0 \\implies u \\approx ${fmtDE(uOpt, 2)}$ mit $A_{\\max} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$.</p>
                    <p><strong>d) Integral:</strong> Von Tag $0$ bis Tag $${fmtDE(xNull, 2)}$ nimmt der Lagerbestand um insgesamt $${fmtDE(intVal, 2)}$ Tonnen zu.</p>
                `
            };
        }

        // Schwer (LK): 2 strukturell verschiedene Typen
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
                solution: `
                    <p><strong>a) Rekonstruktion:</strong> $f(x) = -${fmtDE(a, 2)}x^4 + ${fmtDE(bCoef, 2)}x^2 + ${c}$.</p>
                    <p><strong>b) Sekante &amp; Schnittstellen:</strong> $g(x) = ${fmtDE(m, 2)}x + ${c}$; Schnittstellen $x = 0, \\; ${xH}, \\; ${fmtDE(xS2, 2)}, \\; ${fmtDE(xS3, 2)}$.</p>
                    <p><strong>c) Optimierung:</strong> $u \\approx ${fmtDE(uOpt, 2)}$ mit $A_{\\max} \\approx ${fmtDE(aMax, 2)}\\text{ FE}$.</p>
                    <p><strong>d) Deutung:</strong> Fläche zwischen $f$ und $y = ${c}$ auf $[-${xH}; ${xH}]$ bzw. Netto-Bestandszuwachs von rund $${fmtDE(intVal, 2)}$ Einheiten.</p>
                `
            };
        }
        // type === 1: Grad 3 mit Wendepunkt + Optimierung des vertikalen Abstands d(u) = f(u) - g(u)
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
            solution: `
                <p><strong>a) Rekonstruktion:</strong> $f(0) = ${cfg.d} \\implies d = ${cfg.d}$; $f''(0) = 0 \\implies b = 0$; $f'(0) = ${cfg.mW} \\implies c = ${cfg.mW}$; $f'(2) = -12a + ${cfg.mW} = 0 \\implies a = -${fmtDE(cfg.a, 2)}$.</p>
                <p><strong>b) Gerade &amp; Schnittpunkte:</strong> $g(x) = ${fmtDE(mSec, 2)}x + ${cfg.d}$. Schnittstellen: $x = -2, \\; 0, \\; 2$.</p>
                <p><strong>c) Maximaler Abstand:</strong> $d(u) = -${fmtDE(cfg.a, 2)}u^3 + ${fmtDE(4 * cfg.a, 2)}u \\implies d'(u) = 0 \\implies u = \\sqrt{\\frac{4}{3}} \\approx ${fmtDE(uOpt, 2)}$ mit $d_{\\max} \\approx ${fmtDE(dMax, 2)}\\text{ LE}$.</p>
                <p><strong>d) Deutung:</strong> Die zwischen $f$ und $g$ eingeschlossene Fläche auf $[-2; 0]$ (wo $g$ über $f$ liegt) ist exakt gleich groß wie auf $[0; 2]$ (wo $f$ über $g$ liegt).</p>
            `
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
                    formulas: ['abstand_punkte', 'steigung_tangente', 'flaeche_zwei_funktionen', 'schnittpunkte'],
                    prompt: `
                        <p>Das Höhenprofil ${name} wird für $x \\in [0; 4]$ durch $f(x) = ${fmtDE(a, 2)}x^3 - ${fmtDE(6 * a, 2)}x^2 + ${fmtDE(9 * a, 2)}x$ beschrieben ($1\\text{ LE} = ${scale}\\text{ m}$).</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Bestimme Hochpunkt $H$ und Tiefpunkt $T$ der Strecke.</li>
                            <li>Berechne die Länge eines geraden ${cable}s zwischen $H$ und $T$ in Metern.</li>
                            <li>Bestimme die Steigung bei $x_0 = 2$ und stelle die Tangente $t(x)$ bei $x_0 = 2$ auf.</li>
                            <li>Ein(e) ${bridge} verläuft entlang $g(x) = ${fmtDE(a, 2)}x$. Berechne die Fläche zwischen $f$ und $g$ auf $[0; 2]$.</li>
                        </ol>
                    `,
                    solution: `
                        <p><strong>a) Extrempunkte:</strong> $H(1 \\mid ${fmtDE(yH, 2)})$, $T(3 \\mid 0)$.</p>
                        <p><strong>b) Abstand:</strong> $d(H, T) = \\sqrt{4 + ${fmtDE(yH * yH, 2)}} \\approx ${fmtDE(dist, 2)}\\text{ LE} \\approx ${fmtDE(dist * scale, 1)}\\text{ m}$.</p>
                        <p><strong>c) Tangente bei $x_0 = 2$:</strong> $f(2) = ${fmtDE(2 * a, 2)}, \\; f'(2) = -${fmtDE(3 * a, 2)} \\implies t(x) = -${fmtDE(3 * a, 2)}x + ${fmtDE(8 * a, 2)}$.</p>
                        <p><strong>d) Fläche auf $[0; 2]$:</strong> $A = \\int_0^2 (f(x) - g(x))\\,dx = ${fmtDE(4 * a, 2)}\\text{ FE}$.</p>
                    `
                };
            }
            // type === 1: Brückenbogen (Parabel) + schräge Rampe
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
                solution: `
                    <p><strong>a) Hochpunkt &amp; Spannweite:</strong> $H(${fmtDE(xH, 2)} \\mid ${fmtDE(yH, 2)})$, Nullstellen $x_1 = 0, \\; x_2 = ${fmtDE(2 * xH, 2)}$ (Spannweite $${fmtDE(2 * xH * cfg.scale, 0)}\\text{ m}$).</p>
                    <p><strong>b) Abstand $O$ zu $H$:</strong> $d(O, H) = \\sqrt{${fmtDE(xH * xH + yH * yH, 2)}} \\approx ${fmtDE(distOH, 2)}\\text{ LE} \\approx ${fmtDE(distOH * cfg.scale, 1)}\\text{ m}$.</p>
                    <p><strong>c) Tangente &amp; Winkel:</strong> $f'(0) = ${cfg.b} \\implies t(x) = ${cfg.b}x$ und $\\alpha = \\arctan(${cfg.b}) \\approx ${fmtDE(angle0, 1)}^\\circ$.</p>
                    <p><strong>d) Eingeschlossene Fläche:</strong> Schnittstellen $x = 0$ und $x = ${fmtDE(xS, 2)}$. $A = \\int_0^{${fmtDE(xS, 2)}} (f(x) - g(x))\\,dx \\approx ${fmtDE(area, 2)}\\text{ FE}$.</p>
                `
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
                const yT = c - 7 * a, yH = c + 25 * a;
                const dist = Math.sqrt(16 + Math.pow(yH - yT, 2));
                const mW = 12 * a, bW = c - 27 * a;
                const mG = 8 * a, bG = c - 15 * a;
                return {
                    num: 7, part: 'B',
                    title: 'Anwendungsaufgabe: Geländequerschnitt & Straße',
                    category: 'Analysis', points: 18,
                    formulas: ['abstand_punkte', 'steigung_tangente', 'flaeche_zwei_funktionen', 'schnittpunkte'],
                    prompt: `
                        <p>${ctx} wird für $x \\in [0; 7]$ durch $f(x) = -${fmtDE(a, 2)}x^3 + ${fmtDE(9 * a, 2)}x^2 - ${fmtDE(15 * a, 2)}x + ${c}$ modelliert ($1\\text{ LE} = ${scale}\\text{ m}$).</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Bestimme Tal $T$ und Gipfel $H$ im Inneren des Intervalls.</li>
                            <li>Berechne die Luftlinie zwischen $T$ und $H$ in Metern.</li>
                            <li>Bestimme die maximale Steigung an der Wendestelle $x_W = 3$ und stelle die Wendetangente $t(x)$ auf.</li>
                            <li>Eine Straße verläuft entlang $g(x) = ${fmtDE(mG, 2)}x ${signedConst(bG, 2)}$. Berechne die gesamte Querschnittsfläche zwischen $f$ und $g$ auf $[1; 5]$.</li>
                        </ol>
                    `,
                    solution: `
                        <p><strong>a) Extrempunkte:</strong> $T(1 \\mid ${fmtDE(yT, 2)})$ und $H(5 \\mid ${fmtDE(yH, 2)})$.</p>
                        <p><strong>b) Luftlinie:</strong> $d(T, H) \\approx ${fmtDE(dist, 2)}\\text{ LE} \\approx ${fmtDE(dist * scale, 0)}\\text{ m}$.</p>
                        <p><strong>c) Wendetangente:</strong> $f'(3) = ${fmtDE(mW, 2)}$, $t(x) = ${fmtDE(mW, 2)}x ${signedConst(bW, 2)}$.</p>
                        <p><strong>d) Querschnittsfläche:</strong> Schnittstellen $x = 1, 3, 5$ (aufteilen!). $A = ${fmtDE(4 * a, 2)} + ${fmtDE(4 * a, 2)} = ${fmtDE(8 * a, 2)}\\text{ FE}$.</p>
                    `
                };
            }
            // type === 1: Flussverlauf (Grad 3) + geschwungener Radweg (Parabel)
            const a = pickFresh('t7_m1', [0.25, 0.5]);
            const distHT = Math.sqrt(4 + 16 * a * a);
            const f2 = 2 * a, fp2 = 9 * a, tB = f2 - fp2 * 2;
            const xL = (1 - Math.sqrt(5)) / 2;
            const xR = (1 + Math.sqrt(5)) / 2;
            const Fdiff = (x) => a * (Math.pow(x, 4) / 4 - Math.pow(x, 3) / 3 - Math.pow(x, 2) / 2);
            const areaTotal = Math.abs(Fdiff(0) - Fdiff(xL)) + Math.abs(Fdiff(xR) - Fdiff(0));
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
                solution: `
                    <p><strong>a) Extrempunkte &amp; Abstand:</strong> $H(-1 \\mid ${fmtDE(2 * a, 2)})$, $T(1 \\mid -${fmtDE(2 * a, 2)})$, $d(H, T) = \\sqrt{4 + ${fmtDE(16 * a * a, 2)}} \\approx ${fmtDE(distHT, 2)}\\text{ LE} \\approx ${fmtDE(distHT * 100, 0)}\\text{ m}$.</p>
                    <p><strong>b) Tangente bei $x_0 = 2$:</strong> $f(2) = ${fmtDE(f2, 2)}$, $f'(2) = ${fmtDE(fp2, 2)} \\implies t(x) = ${fmtDE(fp2, 2)}x ${signedConst(tB, 2)}$.</p>
                    <p><strong>c) Schnittstellen &amp; Gesamtfläche:</strong> $x_1 \\approx ${fmtDE(xL, 2)}, \\; x_2 = 0, \\; x_3 \\approx ${fmtDE(xR, 2)}$. Gesamtfläche $A \\approx ${fmtDE(areaTotal, 2)}\\text{ FE}$.</p>
                `
            };
        }

        // Schwer (LK): 2 strukturell verschiedene Typen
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
            const totalA = 2 * (Math.abs(Fdiff(x1)) + Math.abs(Fdiff(x2) - Fdiff(x1)));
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
                solution: `
                    <p><strong>a) Extrempunkte &amp; Abstand:</strong> $T(0 \\mid ${c})$, $H_{1,2}(\\pm\\sqrt{6} \\mid ${fmtDE(yH, 2)})$, $d(T, H_2) \\approx ${fmtDE(dist, 2)}\\text{ m}$.</p>
                    <p><strong>b) Tangente &amp; Winkel:</strong> $t(x) = ${fmtDE(fp3, 2)}x + ${fmtDE(tB, 2)}$, $\\alpha \\approx ${fmtDE(angle, 2)}^\\circ$.</p>
                    <p><strong>c) Schnittstellen &amp; Gesamtfläche:</strong> $x \\approx \\pm ${fmtDE(x1, 2)}$ und $x \\approx \\pm ${fmtDE(x2, 2)}$; $A \\approx ${fmtDE(totalA, 2)}\\text{ m}^2$.</p>
                `
            };
        }
        // type === 1: Tangente parallel zu gegebener Gerade + Fläche zwischen Grad 3 und Parabel
        const cfg = pickFresh('t7_s1', [
            { a: 0.25, mPar: 1.5 }, { a: 0.5, mPar: 3 }
        ]);
        const distWH = Math.sqrt(1 + 4 * cfg.a * cfg.a);
        const xT1 = 2 - Math.sqrt(3), xT2 = 2 + Math.sqrt(3);
        const xS1 = (7 - Math.sqrt(13)) / 2, xS2 = (7 + Math.sqrt(13)) / 2;
        const Fdiff = (x) => cfg.a * (Math.pow(x, 4) / 4 - (7 * Math.pow(x, 3)) / 3 + (9 * x * x) / 2);
        const area = Math.abs(Fdiff(xS1)) + Math.abs(Fdiff(xS2) - Fdiff(xS1));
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
            solution: `
                <p><strong>a) $H, W$ &amp; Abstand:</strong> $H(1 \\mid ${fmtDE(4 * cfg.a, 2)})$, $W(2 \\mid ${fmtDE(2 * cfg.a, 2)})$, $d(H, W) = \\sqrt{1 + ${fmtDE(4 * cfg.a * cfg.a, 2)}} \\approx ${fmtDE(distWH, 2)}\\text{ LE}$.</p>
                <p><strong>b) Parallele Tangenten:</strong> $f'(x_0) = ${fmtDE(cfg.mPar, 2)} \\iff x_0^2 - 4x_0 + 1 = 0 \\implies x_{0,1} \\approx ${fmtDE(xT1, 2)}$ und $x_{0,2} \\approx ${fmtDE(xT2, 2)}$.</p>
                <p><strong>c) Schnittstellen &amp; Gesamtfläche:</strong> $x_1 = 0, \\; x_2 \\approx ${fmtDE(xS1, 2)}, \\; x_3 \\approx ${fmtDE(xS2, 2)}$. Gesamtfläche $A \\approx ${fmtDE(area, 2)}\\text{ FE}$.</p>
            `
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
                pA: 0.10, pInt: 0.09, pB: 0.15,
                text: 'In einer Fabrik sind $10\\%$ aller Bauteile defekt ($D$). Ein Scanner schlägt bei $90\\%$ der defekten Teile Alarm ($A$), zudem gilt $P(\\bar{D} \\cap A) = 0{,}06$.',
                descInt: 'sowohl defekt sind als auch Alarm auslösen',
                descCond: 'tatsächlich defekt ist, wenn der Scanner Alarm schlägt'
            },
            {
                title: 'Medizinischer Schnelltest', symA: 'V', symB: 'P',
                lblA: 'Person trägt Virus', lblB: 'Test fällt positiv aus',
                pA: 0.08, pInt: 0.06, pB: 0.10,
                text: 'In einer Stichprobe tragen $8\\%$ ein Virus ($V$). Ein Test ist bei $75\\%$ der Infizierten positiv ($P$); außerdem gilt $P(\\bar{V} \\cap P) = 0{,}04$.',
                descInt: 'sowohl infiziert sind als auch positiv getestet werden',
                descCond: 'tatsächlich infiziert ist, wenn der Test positiv ausfällt'
            },
            {
                title: 'Spam-Filter', symA: 'S', symB: 'M',
                lblA: 'E-Mail ist Spam', lblB: 'Filter markiert E-Mail',
                pA: 0.20, pInt: 0.18, pB: 0.20,
                text: '$20\\%$ der E-Mails sind Spam ($S$). Der Filter markiert $90\\%$ der Spam-Mails ($M$); zusätzlich gilt $P(\\bar{S} \\cap M) = 0{,}02$.',
                descInt: 'sowohl Spam sind als auch markiert werden',
                descCond: 'tatsächlich Spam ist, wenn sie markiert wurde'
            },
            {
                title: 'Gepäckkontrolle', symA: 'V', symB: 'M',
                lblA: 'verbotener Gegenstand im Koffer', lblB: 'Gerät schlägt an',
                pA: 0.05, pInt: 0.04, pB: 0.10,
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

        const tableSolutionExtra = p1Mode === 'table'
            ? `<p>Ergänzte Werte: $P(\\bar{${sc.symA}} \\cap ${sc.symB}) = ${fmtDE(pNA_B, 2)}$, $P(${sc.symA} \\cap \\bar{${sc.symB}}) = ${fmtDE(pA_NB, 2)}$, $P(\\bar{${sc.symA}} \\cap \\bar{${sc.symB}}) = ${fmtDE(pNA_NB, 2)}$, $P(\\bar{${sc.symA}}) = ${fmtDE(pNA, 2)}$, $P(\\bar{${sc.symB}}) = ${fmtDE(pNB, 2)}$.</p>`
            : '';

        const binomCfg = diff === 'einfach'
            ? pickFresh('t8_be', [{ n: 20, p: 0.3, alpha: 0.90 }, { n: 25, p: 0.2, alpha: 0.90 }, { n: 15, p: 0.4, alpha: 0.95 }, { n: 30, p: 0.25, alpha: 0.85 }])
            : (diff === 'mittel'
                ? pickFresh('t8_bm', [{ n: 40, p: 0.25, alpha: 0.95 }, { n: 50, p: 0.2, alpha: 0.95 }, { n: 30, p: 0.35, alpha: 0.90 }, { n: 60, p: 0.15, alpha: 0.98 }])
                : pickFresh('t8_bs', [{ n: 60, p: 0.2, alpha: 0.99 }, { n: 80, p: 0.15, alpha: 0.99 }, { n: 100, p: 0.1, alpha: 0.95 }, { n: 50, p: 0.25, alpha: 0.98 }]));

        const { n, p, alpha } = binomCfg;
        const mu = n * p;
        const sigma = Math.sqrt(n * p * (1 - p));
        const kMax = Math.max(1, Math.round(mu - 1));
        const kMin = Math.min(n - 1, Math.round(mu + 2));
        const cumMode = pickFresh('t8_cum_mode', ['le_ge', 'lt_gt']);

        const pCum1 = cumMode === 'le_ge' ? binomCDF(n, p, kMax) : binomCDF(n, p, kMax - 1);
        const pCum2 = cumMode === 'le_ge' ? 1 - binomCDF(n, p, kMin - 1) : 1 - binomCDF(n, p, kMin);
        const pInt = binomCDF(n, p, kMin) - binomCDF(n, p, kMax - 1);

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

        const nMinExact = Math.log(1 - alpha) / Math.log(1 - p);
        const nMin = Math.ceil(nMinExact);
        const askPInstead = diff === 'schwer' && pickFresh('t8_3m_type', ['n', 'p']) === 'p';
        const fixedN = 10;
        const pMinExact = 1 - Math.pow(1 - alpha, 1 / fixedN);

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
            solution: `
                <p><strong>a) Schnitt- vs. bedingte Wahrscheinlichkeit:</strong></p>
                ${tableSolutionExtra}
                <p>$P(${sc.symA} \\cap ${sc.symB}) = ${fmtDE(sc.pInt, 2)}$ (${sc.descInt}) und $P_{${sc.symB}}(${sc.symA}) = \\frac{${fmtDE(sc.pInt, 2)}}{${fmtDE(sc.pB, 2)}} = ${fmtDE(pCond, 2)}$ (${sc.descCond}).</p>
                <p><strong>b) Kumulierte Wahrscheinlichkeiten:</strong></p>
                <p>• ${cumMode === 'le_ge' ? `$P(X \\le ${kMax})$` : `$P(X < ${kMax}) = P(X \\le ${kMax - 1})$`} $\\approx ${fmtDE(pCum1, 4)}$</p>
                <p>• ${cumMode === 'le_ge' ? `$P(X \\ge ${kMin}) = 1 - P(X \\le ${kMin - 1})$` : `$P(X > ${kMin}) = 1 - P(X \\le ${kMin})$`} $\\approx ${fmtDE(pCum2, 4)}$</p>
                <p>• $P(${kMax} \\le X \\le ${kMin}) \\approx ${fmtDE(pInt, 4)}$</p>
                <p><strong>c) Kennwerte:</strong> $\\mu = ${fmtDE(mu, 2)}$, $\\sigma \\approx ${fmtDE(sigma, 2)}$.</p>
                <p><strong>d) Histogramm:</strong> $\\mu = ${fmtDE(hCfg.hN * hCfg.pTrue, 2)} \\implies$ <strong>${correctLabel}</strong>.</p>
                <p><strong>e) Drei-Mal-Mindestens:</strong> ${askPInstead
                    ? `$1 - (1 - p)^{${fixedN}} \\ge ${fmtDE(alpha, 2)} \\iff 1 - p \\le \\sqrt[${fixedN}]{${fmtDE(1 - alpha, 2)}} \\iff p \\ge ${fmtDE(pMinExact, 4)}$ (mindestens $${fmtDE(pMinExact * 100, 1)}\\%$).`
                    : `$1 - ${fmtDE(1 - p, 2)}^n \\ge ${fmtDE(alpha, 2)} \\implies n \\ge ${fmtDE(nMinExact, 2)} \\implies$ mindestens <strong>$n = ${nMin}$</strong> Versuche.`}</p>
            `
        };
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
