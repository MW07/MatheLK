/* ============================================================================
   Task Generators – Teil A (Aufgaben 1–5 · Hilfsmittelfrei / ohne TR)
   Mit ausführlichen, kleinschrittigen Rechenwegen
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { pick, pickFresh, fracLatex, fmtDE, signedConst, nCr, solStep } = MT.utils;
    const { createTreeSVG } = MT.diagrams;

    MT.TASK_GENERATORS = MT.TASK_GENERATORS || {};

    // -------------------------------------------------------------------------
    // AUFGABE 1 (Teil A · OHNE TR): Parameter, Stammfunktion & Flächeninhalt
    // -------------------------------------------------------------------------
    MT.TASK_GENERATORS[1] = (diff) => {
        if (diff === 'einfach') {
            const type = pickFresh('t1_e_type', [0, 1, 2]);
            if (type === 0) {
                const cfg = pickFresh('t1_e0', [
                    { a: 1, c: 2, xP: 2, b: 2 },
                    { a: 2, c: 1, xP: 2, b: 2 },
                    { a: 1, c: 3, xP: 1, b: 3 },
                    { a: 3, c: 2, xP: 1, b: 2 },
                    { a: 2, c: 4, xP: 1, b: 2 }
                ]);
                const { a, c, xP, b } = cfg;
                const yP = 3 * a * xP * xP + c;
                const b3 = Math.pow(b, 3);
                const area = a * b3 + c * b;
                const aTex = a === 1 ? '' : `${a}`;
                return {
                    num: 1, part: 'A',
                    title: 'Parameter aus Punkt, Stammfunktion & Flächeninhalt (ohne TR)',
                    category: 'Analysis', points: 8,
                    formulas: ['parameter_bestimmen', 'nullstellen', 'stammfunktion', 'flaecheninhalt_integral'],
                    prompt: `
                        <p>Gegeben ist die Funktion $f_a(x) = 3a x^2 + ${c}$ mit dem Parameter $a \\in \\mathbb{R}$. Der Graph von $f_a$ verläuft durch den Punkt $P(${xP} \\mid ${yP})$.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Bestimme den Wert des Parameters $a$ rechnerisch ohne Taschenrechner.</li>
                            <li>Gib für $a = ${a}$ eine Stammfunktion $F(x)$ von $f(x) = ${3 * a}x^2 + ${c}$ an.</li>
                            <li>Berechne den Inhalt der Fläche zwischen dem Graphen von $f$ und der $x$-Achse im Intervall $[0; ${b}]$.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Parameter $a$ bestimmen', [
                            `Bedingung aufstellen: Der Punkt $P(${xP} \\mid ${yP})$ liegt auf dem Graphen, also gilt $f_a(${xP}) = ${yP}$.`,
                            `Einsetzen in $f_a(x) = 3a x^2 + ${c}$: $3a \\cdot ${xP}^2 + ${c} = ${yP}$`,
                            `Potenz ausrechnen: $3a \\cdot ${xP * xP} + ${c} = ${yP} \\iff ${3 * xP * xP}a + ${c} = ${yP}$`,
                            `Nach $a$ auflösen: $| - ${c} \\implies ${3 * xP * xP}a = ${yP - c} \\quad | : ${3 * xP * xP}$`
                        ], `Ergebnis: $a = ${a}$ und damit $f(x) = ${3 * a}x^2 + ${c}$.`),
                        solStep('b) Stammfunktion $F(x)$ bilden', [
                            `Potenzregel rückwärts anwenden: Aus $x^2$ wird $\\frac{1}{3}x^3$, aus der Konstanten $${c}$ wird $${c}x$.`,
                            `Vorfaktor verrechnen: $F(x) = ${3 * a} \\cdot \\frac{1}{3}x^3 + ${c}x = ${aTex}x^3 + ${c}x$.`,
                            `Kurze Ableitungsprobe: $F'(x) = ${3 * a}x^2 + ${c} = f(x)$ ✓`
                        ], `Ergebnis: $F(x) = ${aTex}x^3 + ${c}x$ (allgemein $+ C$).`),
                        solStep(`c) Flächeninhalt auf $[0; ${b}]$`, [
                            `Vorzeichen prüfen: Da $x^2 \\ge 0$ und $${c} > 0$, gilt $f(x) > 0$ auf dem gesamten Intervall $[0; ${b}]$ (keine Nullstelle).`,
                            `Hauptsatz anwenden: $A = \\int_0^{${b}} (${3 * a}x^2 + ${c})\\,dx = \\big[${aTex}x^3 + ${c}x\\big]_0^{${b}} = F(${b}) - F(0)$`,
                            `Obere Grenze einsetzen: $F(${b}) = ${a === 1 ? '' : a + ' \\cdot '}${b}^3 + ${c} \\cdot ${b} = ${a * b3} + ${c * b} = ${area}$`,
                            `Untere Grenze einsetzen: $F(0) = 0 + 0 = 0$`
                        ], `Ergebnis: $A = ${area} - 0 = ${area}\\text{ FE}$.`)
                    ].join('')
                };
            }
            if (type === 1) {
                const cfg = pickFresh('t1_e1', [
                    { c: 2, xP: 1, b: 2 },
                    { c: 5, xP: 1, b: 2 },
                    { c: 1, xP: 2, b: 2 },
                    { c: 3, xP: 2, b: 1 }
                ]);
                const { c, xP, b } = cfg;
                const xP3 = Math.pow(xP, 3);
                const yP = 4 * xP3 + c;
                const b4 = Math.pow(b, 4);
                const area = b4 + c * b;
                return {
                    num: 1, part: 'A',
                    title: 'Kubische Funktion: Parameter c, Stammfunktion & Integral (ohne TR)',
                    category: 'Analysis', points: 8,
                    formulas: ['parameter_bestimmen', 'nullstellen', 'stammfunktion', 'flaecheninhalt_integral'],
                    prompt: `
                        <p>Gegeben ist die Funktion $f_c(x) = 4x^3 + c$ mit $c > 0$. Der Graph verläuft durch $P(${xP} \\mid ${yP})$.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Berechne den Parameter $c$ und gib den $y$-Achsenabschnitt des Graphen an.</li>
                            <li>Bestimme diejenige Stammfunktion $F(x)$ von $f(x) = 4x^3 + ${c}$, deren Graph durch den Punkt $Q(0 \\mid 3)$ verläuft.</li>
                            <li>Berechne das bestimmte Integral $\\int_0^{${b}} f(x)\\,dx$.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Parameter $c$ &amp; $y$-Achsenabschnitt', [
                            `Punkt $P(${xP} \\mid ${yP})$ in $f_c(x) = 4x^3 + c$ einsetzen: $4 \\cdot ${xP}^3 + c = ${yP}$`,
                            `Ausrechnen: $4 \\cdot ${xP3} + c = ${yP} \\iff ${4 * xP3} + c = ${yP} \\quad | - ${4 * xP3}$`,
                            `$y$-Achsenabschnitt über $x = 0$: $f(0) = 4 \\cdot 0^3 + ${c} = ${c}$`
                        ], `Ergebnis: $c = ${c}$; der $y$-Achsenabschnitt ist $S(0 \\mid ${c})$.`),
                        solStep('b) Spezielle Stammfunktion durch $Q(0 \\mid 3)$', [
                            `Allgemeine Stammfunktion bilden: $F(x) = 4 \\cdot \\frac{1}{4}x^4 + ${c}x + C = x^4 + ${c}x + C$`,
                            `Bedingung $F(0) = 3$ einsetzen: $0^4 + ${c} \\cdot 0 + C = 3 \\implies C = 3$`
                        ], `Ergebnis: $F(x) = x^4 + ${c}x + 3$.`),
                        solStep(`c) Bestimmtes Integral auf $[0; ${b}]$`, [
                            `Hauptsatz (die Konstante $C$ fällt bei der Differenz weg): $\\int_0^{${b}} (4x^3 + ${c})\\,dx = \\big[x^4 + ${c}x\\big]_0^{${b}}$`,
                            `Grenzen einsetzen: $F(${b}) - F(0) = (${b}^4 + ${c} \\cdot ${b}) - (0^4 + ${c} \\cdot 0) = (${b4} + ${c * b}) - 0$`
                        ], `Ergebnis: $\\int_0^{${b}} f(x)\\,dx = ${area}$.`)
                    ].join('')
                };
            }
            // type === 2: Lineare Funktion mit Nullstelle
            const cfg = pickFresh('t1_e2', [
                { x0: -2, b: 3, k: 1 },
                { x0: -3, b: 2, k: 4 },
                { x0: -1, b: 4, k: -2 },
                { x0: -4, b: 2, k: 5 }
            ]);
            const a = -2 * cfg.x0;
            const b2 = cfg.b * cfg.b;
            const area = b2 + a * cfg.b;
            const kTerm = signedConst(cfg.k, 0);
            const fb = 2 * cfg.b + a;
            return {
                num: 1, part: 'A',
                title: 'Parameter aus Nullstelle, Stammfunktion & Fläche (ohne TR)',
                category: 'Analysis', points: 8,
                formulas: ['parameter_bestimmen', 'stammfunktion', 'flaecheninhalt_integral'],
                prompt: `
                    <p>Die lineare Funktion $f_a(x) = 2x + a$ besitzt eine Nullstelle bei $x_0 = ${cfg.x0}$.</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Bestimme den Parameter $a$ rechnerisch.</li>
                        <li>Gib eine Stammfunktion $F(x)$ von $f(x) = 2x + ${a}$ mit $F(0) = ${cfg.k}$ an.</li>
                        <li>Berechne den Flächeninhalt zwischen dem Graphen von $f$ und der $x$-Achse auf $[0; ${cfg.b}]$ mithilfe eines Integrals (und kontrolliere das Ergebnis als Trapezfläche).</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Parameter $a$ aus Nullstelle bestimmen', [
                        `Nullstellenbedingung: $f_a(${cfg.x0}) = 0$`,
                        `Einsetzen: $2 \\cdot (${cfg.x0}) + a = 0 \\iff ${2 * cfg.x0} + a = 0 \\quad | + ${a}$`
                    ], `Ergebnis: $a = ${a}$, also $f(x) = 2x + ${a}$.`),
                    solStep(`b) Stammfunktion mit $F(0) = ${cfg.k}$`, [
                        `Allgemeine Stammfunktion: $F(x) = 2 \\cdot \\frac{1}{2}x^2 + ${a}x + C = x^2 + ${a}x + C$`,
                        `Bedingung einsetzen: $F(0) = 0^2 + ${a} \\cdot 0 + C = ${cfg.k} \\implies C = ${cfg.k}$`
                    ], `Ergebnis: $F(x) = x^2 + ${a}x ${kTerm}$.`),
                    solStep(`c) Flächeninhalt auf $[0; ${cfg.b}]$ &amp; Trapez-Kontrolle`, [
                        `Da $f(0) = ${a} > 0$ und $f(${cfg.b}) = ${fb} > 0$, liegt der Graph auf $[0; ${cfg.b}]$ komplett oberhalb der $x$-Achse.`,
                        `Integral berechnen: $A = \\int_0^{${cfg.b}} (2x + ${a})\\,dx = \\big[x^2 + ${a}x\\big]_0^{${cfg.b}} = (${cfg.b}^2 + ${a} \\cdot ${cfg.b}) - 0 = ${b2} + ${a * cfg.b} = ${area}\\text{ FE}$`,
                        `Trapez-Kontrolle: Parallele Seiten $f(0) = ${a}$ und $f(${cfg.b}) = ${fb}$, Höhe $h = ${cfg.b} - 0 = ${cfg.b}$`,
                        `$A_{\\text{Trapez}} = \\frac{${a} + ${fb}}{2} \\cdot ${cfg.b} = \\frac{${a + fb}}{2} \\cdot ${cfg.b} = ${(a + fb) / 2} \\cdot ${cfg.b} = ${area}\\text{ FE}$ ✓`
                    ], `Ergebnis: Der Flächeninhalt beträgt $A = ${area}\\text{ FE}$.`)
                ].join('')
            };
        }

        if (diff === 'mittel') {
            const type = pickFresh('t1_m_type', [0, 1, 2]);
            if (type === 0) {
                const cfg = pickFresh('t1_m0', [
                    { a: 1, r: 2 }, { a: 2, r: 2 }, { a: 3, r: 2 }, { a: 1, r: 3 }, { a: 2, r: 3 }
                ]);
                const { a, r } = cfg;
                const r2 = r * r;
                const r3 = r * r * r;
                const y0 = a * r2;
                const aTex = a === 1 ? '' : `${a}`;
                const halfNum = 2 * a * r3;
                const fullNum = 4 * a * r3;
                return {
                    num: 1, part: 'A',
                    title: 'Parabel-Schar: Parameter, Nullstellen & eingeschlossene Fläche (ohne TR)',
                    category: 'Analysis', points: 10,
                    formulas: ['parameter_bestimmen', 'nullstellen', 'stammfunktion', 'flaecheninhalt_integral'],
                    prompt: `
                        <p>Gegeben ist die Funktionenschar $f_a(x) = -a x^2 + ${r2}a$ mit $a > 0$. Der Graph schneidet die $y$-Achse im Punkt $S(0 \\mid ${y0})$.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Bestimme den Parameter $a$ und gib die konkrete Funktionsgleichung $f(x)$ an.</li>
                            <li>Bestimme die Nullstellen von $f$ sowie eine Stammfunktion $F(x)$.</li>
                            <li>Berechne den Inhalt der Fläche, die der Graph von $f$ mit der $x$-Achse vollständig einschließt (als gekürzten Bruch).</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Parameter $a$ bestimmen', [
                            `Schnittpunkt $S(0 \\mid ${y0})$ einsetzen: $f_a(0) = -a \\cdot 0^2 + ${r2}a = ${y0}$`,
                            `Gleichung lösen: $${r2}a = ${y0} \\quad | : ${r2} \\implies a = ${a}$`
                        ], `Ergebnis: $a = ${a}$ und $f(x) = -${aTex}x^2 + ${y0}$.`),
                        solStep('b) Nullstellen &amp; Stammfunktion', [
                            `Nullstellenbedingung $f(x) = 0$: $-${aTex}x^2 + ${y0} = 0 \\quad | + ${aTex}x^2 \\implies ${aTex}x^2 = ${y0}${a > 1 ? ` \\quad | : ${a} \\implies x^2 = ${r2}` : ''}$`,
                            `Wurzel ziehen: $x_1 = -${r}$ und $x_2 = ${r}$`,
                            `Stammfunktion bilden: $F(x) = -${fracLatex(a, 3)}x^3 + ${y0}x$`
                        ], `Ergebnis: $x_1 = -${r}, \\; x_2 = ${r}$ und $F(x) = -${fracLatex(a, 3)}x^3 + ${y0}x$.`),
                        solStep('c) Eingeschlossener Flächeninhalt', [
                            `Symmetrie nutzen: Da $f$ achsensymmetrisch zur $y$-Achse ist und auf $[-${r}; ${r}]$ oberhalb der $x$-Achse verläuft, gilt $A = 2 \\cdot \\int_0^{${r}} f(x)\\,dx$.`,
                            `Obere Grenze in $F$ einsetzen: $F(${r}) = -${fracLatex(a, 3)} \\cdot ${r}^3 + ${y0} \\cdot ${r} = -${fracLatex(a * r3, 3)} + ${y0 * r}$`,
                            `Auf gemeinsamen Nenner $3$ bringen: $-\\frac{${a * r3}}{3} + \\frac{${3 * y0 * r}}{3} = \\frac{${halfNum}}{3} = ${fracLatex(halfNum, 3)}$`,
                            `Verdoppeln für das gesamte Intervall $[-${r}; ${r}]$: $A = 2 \\cdot ${fracLatex(halfNum, 3)} = ${fracLatex(fullNum, 3)}$`
                        ], `Ergebnis: $A = ${fracLatex(fullNum, 3)}\\text{ FE}$.`)
                    ].join('')
                };
            }
            if (type === 1) {
                const cfg = pickFresh('t1_m1', [
                    { a: 1, k: 4 }, { a: 2, k: 3 }, { a: 3, k: 5 }, { a: 2, k: 1 }
                ]);
                const { a, k } = cfg;
                const y1 = 4 * a - 3;
                const C = k - (a - 1);
                const cTerm = signedConst(C, 0);
                const aTex = a === 1 ? '' : `${a}`;
                const f2 = 16 * a - 8;
                const f1 = a - 1;
                const intVal = f2 - f1;
                return {
                    num: 1, part: 'A',
                    title: 'Funktion 3. Grades: Parameter, spezielle Stammfunktion & Fläche (ohne TR)',
                    category: 'Analysis', points: 10,
                    formulas: ['parameter_bestimmen', 'nullstellen', 'stammfunktion', 'flaecheninhalt_integral'],
                    prompt: `
                        <p>Gegeben ist $f_a(x) = 4a x^3 - 3x^2$ ($a \\ge 1$). Der Graph verläuft durch $P(1 \\mid ${y1})$.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Berechne den Parameter $a$.</li>
                            <li>Bestimme diejenige Stammfunktion $F(x)$ von $f(x) = ${4 * a}x^3 - 3x^2$, für die $F(1) = ${k}$ gilt.</li>
                            <li>Berechne den Flächeninhalt zwischen dem Graphen von $f$ und der $x$-Achse im Intervall $[1; 2]$.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Parameter $a$ bestimmen', [
                            `Punkt $P(1 \\mid ${y1})$ einsetzen: $f_a(1) = 4a \\cdot 1^3 - 3 \\cdot 1^2 = ${y1}$`,
                            `Vereinfachen &amp; auflösen: $4a - 3 = ${y1} \\quad | + 3 \\implies 4a = ${y1 + 3} \\quad | : 4$`
                        ], `Ergebnis: $a = ${a}$, also $f(x) = ${4 * a}x^3 - 3x^2$.`),
                        solStep(`b) Spezielle Stammfunktion mit $F(1) = ${k}$`, [
                            `Allgemeine Stammfunktion: $F(x) = ${4 * a} \\cdot \\frac{1}{4}x^4 - 3 \\cdot \\frac{1}{3}x^3 + C = ${aTex}x^4 - x^3 + C$`,
                            `Bedingung $F(1) = ${k}$ einsetzen: $${a} \\cdot 1^4 - 1^3 + C = ${k} \\iff ${f1} + C = ${k}$`,
                            `Nach $C$ auflösen: $C = ${k} - ${f1} = ${C}$`
                        ], `Ergebnis: $F(x) = ${aTex}x^4 - x^3${cTerm ? ' ' + cTerm : ''}$.`),
                        solStep('c) Flächeninhalt auf $[1; 2]$', [
                            `Vorzeichen prüfen: $f(x) = x^2(${4 * a}x - 3)$. Für $x \\ge 1$ ist $x^2 > 0$ und $${4 * a}x - 3 \\ge ${4 * a - 3} > 0$, also keine Nullstelle in $[1; 2]$.`,
                            `Hauptsatz anwenden: $A = \\int_1^2 (${4 * a}x^3 - 3x^2)\\,dx = \\big[${aTex}x^4 - x^3\\big]_1^2 = F(2) - F(1)$`,
                            `Werte einsetzen: $F(2) = ${a === 1 ? '' : a + ' \\cdot '}16 - 8 = ${16 * a} - 8 = ${f2}$; $\\; F(1) = ${a} - 1 = ${f1}$`,
                            `Differenz bilden: $A = ${f2} - ${f1} = ${intVal}$`
                        ], `Ergebnis: $A = ${intVal}\\text{ FE}$.`)
                    ].join('')
                };
            }
            // type === 2: Fläche unterhalb der x-Achse (Betrag!)
            const cfg = pickFresh('t1_m2', [{ r: 1 }, { r: 2 }, { r: 3 }]);
            const { r } = cfg;
            const c = 3 * r * r;
            const r3 = Math.pow(r, 3);
            const fR = r3 - c * r;
            const fNegR = -r3 + c * r;
            const area = 4 * r3;
            return {
                num: 1, part: 'A',
                title: 'Fläche unterhalb der x-Achse & Betragsstriche (ohne TR)',
                category: 'Analysis', points: 10,
                formulas: ['parameter_bestimmen', 'stammfunktion', 'flaecheninhalt_integral'],
                prompt: `
                    <p>Die Parabel $f_c(x) = 3x^2 - c$ ($c > 0$) schneidet die $x$-Achse an der positiven Stelle $x_0 = ${r}$.</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Bestimme $c$ und gib beide Nullstellen von $f$ an.</li>
                        <li>Gib eine Stammfunktion $F(x)$ von $f(x) = 3x^2 - ${c}$ an und berechne $\\int_{-${r}}^{${r}} f(x)\\,dx$.</li>
                        <li>Erkläre das Vorzeichen des Integrals aus b) und gib den tatsächlichen Flächeninhalt zwischen dem Graphen und der $x$-Achse an.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Parameter $c$ &amp; beide Nullstellen', [
                        `Nullstelle $x_0 = ${r}$ einsetzen: $f_c(${r}) = 3 \\cdot ${r}^2 - c = 0 \\iff ${c} - c = 0 \\implies c = ${c}$`,
                        `Alle Nullstellen von $f(x) = 3x^2 - ${c}$: $3x^2 = ${c} \\iff x^2 = ${r * r} \\implies x_1 = -${r}, \\; x_2 = ${r}$`
                    ], `Ergebnis: $c = ${c}$, Nullstellen bei $x_1 = -${r}$ und $x_2 = ${r}$.`),
                    solStep(`b) Stammfunktion &amp; Integral auf $[-${r}; ${r}]$`, [
                        `Stammfunktion: $F(x) = 3 \\cdot \\frac{1}{3}x^3 - ${c}x = x^3 - ${c}x$`,
                        `Obere Grenze $x = ${r}$: $F(${r}) = ${r}^3 - ${c} \\cdot ${r} = ${r3} - ${c * r} = ${fR}$`,
                        `Untere Grenze $x = -${r}$: $F(-${r}) = (-${r})^3 - ${c} \\cdot (-${r}) = -${r3} + ${c * r} = ${fNegR}$`,
                        `Differenz: $F(${r}) - F(-${r}) = (${fR}) - (${fNegR}) = -${area}$`
                    ], `Ergebnis: $\\int_{-${r}}^{${r}} (3x^2 - ${c})\\,dx = -${area}$.`),
                    solStep('c) Vorzeichen deuten &amp; Flächeninhalt', [
                        `Testwert im Intervall: $f(0) = -${c} < 0$. Da die einzigen Nullstellen an den Rändern $\\pm ${r}$ liegen, verläuft der Graph im gesamten Intervall $[-${r}; ${r}]$ <em>unterhalb</em> der $x$-Achse.`,
                        `Daher ist das orientierte Integral negativ. Für den geometrischen Flächeninhalt setzt man Betragsstriche.`
                    ], `Ergebnis: $A = \\left|-${area}\\right| = ${area}\\text{ FE}$.`)
                ].join('')
            };
        }

        // Schwer (LK, ohne TR): 3 strukturell verschiedene Typen
        const type = pickFresh('t1_s_type', [0, 1, 2]);
        if (type === 0) {
            const cfg = pickFresh('t1_s0', [
                { k: 2, a: 3, u: 2, upper: 3 },
                { k: 2, a: 3, u: 2, upper: 4 },
                { k: 6, a: 1, u: 2, upper: 3 },
                { k: 6, a: 2, u: 2, upper: 5 }
            ]);
            const { k, a, u, upper } = cfg;
            const x0 = (k * a) / 3;
            const halfK = k / 2;
            const halfKTex = halfK === 1 ? '' : `${halfK}`;
            const u3 = Math.pow(u, 3);
            const u2Coef = halfK * u * u;
            const intU = u3 - u2Coef * a;
            const fAtX0 = Math.pow(x0, 3) - halfK * a * x0 * x0;
            const fAtUpper = Math.pow(upper, 3) - halfK * a * upper * upper;
            const area1 = Math.abs(fAtX0);
            const area2 = Math.abs(fAtUpper - fAtX0);
            return {
                num: 1, part: 'A',
                title: 'Parameter über Integral bestimmen & orientierte Fläche (LK, ohne TR)',
                category: 'Analysis', points: 11,
                formulas: ['parameter_bestimmen', 'stammfunktion', 'flaecheninhalt_integral'],
                prompt: `
                    <p>Gegeben ist die Funktionenschar $f_a(x) = 3x^2 - ${k}ax$ mit $a > 0$.</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Bestimme eine Stammfunktion $F_a(x)$ in Abhängigkeit von $a$.</li>
                        <li>Berechne $a$ ohne Taschenrechner so, dass $\\int_0^{${u}} f_a(x)\\,dx = ${intU}$ gilt.</li>
                        <li>Berechne für $a = ${a}$ den <strong>gesamten Flächeninhalt</strong> zwischen dem Graphen von $f_{${a}}$ und der $x$-Achse im Intervall $[0; ${upper}]$.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Stammfunktion $F_a(x)$', [
                        `Termweise aufleiten ($a$ wie eine feste Zahl behandeln): $3x^2 \\to x^3$ und $-${k}ax \\to -\\frac{${k}}{2}ax^2 = -${halfKTex}ax^2$.`
                    ], `Ergebnis: $F_a(x) = x^3 - ${halfKTex}ax^2$.`),
                    solStep('b) Parameter $a$ über das Integral bestimmen', [
                        `Hauptsatz anwenden: $\\int_0^{${u}} f_a(x)\\,dx = F_a(${u}) - F_a(0) = (${u}^3 - ${halfKTex}a \\cdot ${u}^2) - 0 = ${u3} - ${u2Coef}a$`,
                        `Gleichung aufstellen: $${u3} - ${u2Coef}a = ${intU} \\quad | - ${u3}$`,
                        `Auflösen: $-${u2Coef}a = ${intU - u3} \\quad | : (-${u2Coef}) \\implies a = ${a}$`
                    ], `Ergebnis: $a = ${a}$, also $f_{${a}}(x) = 3x^2 - ${k * a}x$ und $F_{${a}}(x) = x^3 - ${halfK * a}x^2$.`),
                    solStep(`c) Gesamtfläche auf $[0; ${upper}]$ (Intervall aufteilen!)`, [
                        `Nullstellen von $f_{${a}}$ suchen: $3x^2 - ${k * a}x = 3x(x - ${x0}) = 0 \\implies x_1 = 0, \\; x_2 = ${x0}$ (liegt im Intervall $[0; ${upper}]$!).`,
                        `Stammfunktionswerte berechnen: $F(0) = 0$; $\\; F(${x0}) = ${x0}^3 - ${halfK * a} \\cdot ${x0}^2 = ${Math.pow(x0, 3)} - ${halfK * a * x0 * x0} = ${fAtX0}$; $\\; F(${upper}) = ${upper}^3 - ${halfK * a} \\cdot ${upper}^2 = ${Math.pow(upper, 3)} - ${halfK * a * upper * upper} = ${fAtUpper}$.`,
                        `Teilfläche 1 auf $[0; ${x0}]$: $A_1 = |F(${x0}) - F(0)| = |${fAtX0} - 0| = ${area1}\\text{ FE}$`,
                        `Teilfläche 2 auf $[${x0}; ${upper}]$: $A_2 = |F(${upper}) - F(${x0})| = |${fAtUpper} - (${fAtX0})| = |${fAtUpper - fAtX0}| = ${area2}\\text{ FE}$`,
                        `Gesamtfläche addieren: $A = A_1 + A_2 = ${area1} + ${area2} = ${area1 + area2}\\text{ FE}$`
                    ], `Ergebnis: Der gesamte Flächeninhalt beträgt $A = ${area1 + area2}\\text{ FE}$.`)
                ].join('')
            };
        }
        if (type === 1) {
            const k = pickFresh('t1_s1', [3, 6]);
            const x0 = (2 * k) / 3;
            const fx0 = Math.pow(x0, 3) - k * x0 * x0;
            const partArea = Math.abs(fx0);
            return {
                num: 1, part: 'A',
                title: 'Obere Integrationsgrenze b bestimmen & Gesamtfläche (LK, ohne TR)',
                category: 'Analysis', points: 11,
                formulas: ['parameter_bestimmen', 'stammfunktion', 'flaecheninhalt_integral'],
                prompt: `
                    <p>Gegeben ist die Funktion $f(x) = 3x^2 - ${2 * k}x$.</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Bestimme eine Stammfunktion $F(x)$ von $f$ sowie alle Nullstellen von $f$.</li>
                        <li>Berechne die obere Integrationsgrenze $b > 0$ so, dass $\\int_0^b f(x)\\,dx = 0$ gilt, und deute dieses Ergebnis geometrisch.</li>
                        <li>Berechne den tatsächlichen Flächeninhalt zwischen dem Graphen von $f$ und der $x$-Achse auf $[0; ${k}]$.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Stammfunktion &amp; Nullstellen', [
                        `Stammfunktion: $F(x) = 3 \\cdot \\frac{1}{3}x^3 - ${2 * k} \\cdot \\frac{1}{2}x^2 = x^3 - ${k}x^2$`,
                        `Nullstellen durch Ausklammern: $3x^2 - ${2 * k}x = 0 \\iff 3x(x - ${x0}) = 0 \\implies x_1 = 0, \\; x_2 = ${x0}$`
                    ], `Ergebnis: $F(x) = x^3 - ${k}x^2$; Nullstellen bei $x_1 = 0$ und $x_2 = ${x0}$.`),
                    solStep('b) Obere Grenze $b > 0$ &amp; geometrische Deutung', [
                        `Integral mit oberer Grenze $b$: $\\int_0^b (3x^2 - ${2 * k}x)\\,dx = F(b) - F(0) = b^3 - ${k}b^2$`,
                        `Gleich $0$ setzen und $b^2$ ausklammern: $b^2(b - ${k}) = 0 \\implies b_1 = 0$ (entfällt wegen $b > 0$) oder $b = ${k}$.`,
                        `Geometrische Deutung: Die Fläche unterhalb der $x$-Achse auf $[0; ${x0}]$ und die Fläche oberhalb auf $[${x0}; ${k}]$ sind exakt gleich groß und heben sich im orientierten Integral gegenseitig auf.`
                    ], `Ergebnis: $b = ${k}$.`),
                    solStep(`c) Tatsächlicher Flächeninhalt auf $[0; ${k}]$`, [
                        `An der Nullstelle $x_2 = ${x0}$ aufteilen; Werte: $F(0) = 0$, $F(${x0}) = ${x0}^3 - ${k} \\cdot ${x0}^2 = ${Math.pow(x0, 3)} - ${k * x0 * x0} = ${fx0}$, $F(${k}) = ${k}^3 - ${k} \\cdot ${k}^2 = 0$.`,
                        `Teilfläche 1: $A_1 = |F(${x0}) - F(0)| = |${fx0}| = ${partArea}\\text{ FE}$`,
                        `Teilfläche 2: $A_2 = |F(${k}) - F(${x0})| = |0 - (${fx0})| = ${partArea}\\text{ FE}$`,
                        `Summe: $A = A_1 + A_2 = ${partArea} + ${partArea} = ${2 * partArea}\\text{ FE}$`
                    ], `Ergebnis: $A = ${2 * partArea}\\text{ FE}$.`)
                ].join('')
            };
        }
        // type === 2: Parameter aus Ableitung f_a'(1) + punktsymmetrische Fläche
        const a = pickFresh('t1_s2', [1, 2, 3, 4]);
        const aTex = a === 1 ? '' : `${a}`;
        return {
            num: 1, part: 'A',
            title: 'Parameter über Ableitung & punktsymmetrische Fläche (LK, ohne TR)',
            category: 'Analysis', points: 11,
            formulas: ['parameter_bestimmen', 'stammfunktion', 'flaecheninhalt_integral'],
            prompt: `
                <p>Gegeben ist die punktsymmetrische Funktionenschar $f_a(x) = a x^3 - 4a x$ mit $a > 0$. An der Stelle $x = 1$ beträgt die Steigung des Graphen $f_a'(1) = -${a}$.</p>
                <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                    <li>Bestimme den Parameter $a$ mithilfe der 1. Ableitung.</li>
                    <li>Berechne alle Nullstellen von $f_{${a}}$ und gib ohne Rechnung den Wert von $\\int_{-2}^2 f_{${a}}(x)\\,dx$ mit Begründung an.</li>
                    <li>Berechne den <strong>gesamten Flächeninhalt</strong>, den der Graph von $f_{${a}}$ mit der $x$-Achse einschließt.</li>
                </ol>
            `,
            solution: [
                solStep('a) Parameter $a$ über $f_a\'(1)$ bestimmen', [
                    `1. Ableitung bilden: $f_a'(x) = 3a x^2 - 4a$`,
                    `Stelle $x = 1$ einsetzen: $f_a'(1) = 3a \\cdot 1^2 - 4a = -a$`,
                    `Mit der Vorgabe gleichsetzen: $-a = -${a} \\quad | \\cdot (-1) \\implies a = ${a}$`
                ], `Ergebnis: $a = ${a}$, also $f_{${a}}(x) = ${aTex}x^3 - ${4 * a}x$.`),
                solStep('b) Nullstellen &amp; Symmetrie-Integral', [
                    `$f_{${a}}(x) = 0$: $${aTex}x^3 - ${4 * a}x = ${aTex}x(x^2 - 4) = ${aTex}x(x - 2)(x + 2) = 0$`,
                    `Nullstellen ablesen: $x_1 = -2, \\; x_2 = 0, \\; x_3 = 2$.`,
                    `Symmetrie-Argument: Da $f_{${a}}$ nur ungerade Exponenten besitzt, ist der Graph punktsymmetrisch zum Ursprung ($f(-x) = -f(x)$). Die Flächenbilanz auf $[-2; 0]$ und $[0; 2]$ hebt sich exakt auf.`
                ], `Ergebnis: Nullstellen $\\{-2; 0; 2\\}$ und $\\int_{-2}^2 f_{${a}}(x)\\,dx = 0$.`),
                solStep('c) Gesamter eingeschlossener Flächeninhalt', [
                    `Stammfunktion bilden: $F(x) = ${fracLatex(a, 4)}x^4 - ${2 * a}x^2$`,
                    `Teilfläche auf $[0; 2]$ berechnen: $F(2) = ${fracLatex(a, 4)} \\cdot 16 - ${2 * a} \\cdot 4 = ${4 * a} - ${8 * a} = -${4 * a}$ und $F(0) = 0$.`,
                    `Betrag der rechten Teilfläche: $A_{\\text{rechts}} = |F(2) - F(0)| = |-${4 * a}| = ${4 * a}\\text{ FE}$.`,
                    `Wegen der Punktsymmetrie ist $A_{\\text{links}} = A_{\\text{rechts}} = ${4 * a}\\text{ FE}$, also $A = 2 \\cdot ${4 * a} = ${8 * a}\\text{ FE}$.`
                ], `Ergebnis: Gesamtfläche $A = ${8 * a}\\text{ FE}$.`)
            ].join('')
        };
    };

    // -------------------------------------------------------------------------
    // AUFGABE 2 (Teil A · OHNE TR): Baumdiagramm & Wahrscheinlichkeiten
    // -------------------------------------------------------------------------
    MT.TASK_GENERATORS[2] = (diff) => {
        if (diff === 'einfach') {
            const type = pickFresh('t2_e_type', [0, 1, 2]);
            if (type === 0) {
                const pA = pick([2, 3, 4, 6, 7]);
                const pNA = 10 - pA;
                const pB_A = pick([2, 3, 5, 7, 8]);
                const pNB_A = 10 - pB_A;
                const pB_NA = pick([2, 4, 6, 8]);
                const pNB_NA = 10 - pB_NA;
                const lbl = pickFresh('t2_e0_lbl', [
                    { a1: 'A', a2: 'Ā', b1: 'B', b2: 'B̄' },
                    { a1: 'M', a2: 'M̄', b1: 'T', b2: 'T̄' },
                    { a1: 'K', a2: 'K̄', b1: 'P', b2: 'P̄' }
                ]);
                const numAB = pA * pB_A;
                const numNAB = pNA * pB_NA;
                const numB = numAB + numNAB;
                const svg = createTreeSVG({
                    a1: lbl.a1, a2: lbl.a2, pA1: `0,${pA}`, pA2: '?',
                    b1: lbl.b1, b2: lbl.b2, pB1_A1: `0,${pB_A}`, pB2_A1: `0,${pNB_A}`, pB1_A2: `0,${pB_NA}`, pB2_A2: '?'
                });
                return {
                    num: 2, part: 'A',
                    title: 'Baumdiagramm ergänzen & Pfadregeln anwenden (ohne TR)',
                    category: 'Stochastik', points: 8,
                    formulas: ['baumdiagramm'],
                    prompt: `
                        <p>Gegeben ist das folgende unvollständige Baumdiagramm eines zweistufigen Zufallsexperiments:</p>
                        ${svg}
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                            <li>Ergänze die beiden fehlenden Wahrscheinlichkeiten (mit $?$ markiert).</li>
                            <li>Berechne $P(${lbl.a1} \\cap ${lbl.b1})$ mithilfe der 1. Pfadregel.</li>
                            <li>Berechne die Gesamtwahrscheinlichkeit $P(${lbl.b1})$ mithilfe der 2. Pfadregel.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Fehlende Astwahrscheinlichkeiten ergänzen', [
                            `Regel: An jeder Verzweigung addieren sich die Wahrscheinlichkeiten zu $1$.`,
                            `1. Stufe: $P(\\bar{${lbl.a1}}) = 1 - P(${lbl.a1}) = 1 - 0{,}${pA} = 0{,}${pNA}$`,
                            `2. Stufe (unterer Knoten $\\bar{${lbl.a1}}$): $P_{\\bar{${lbl.a1}}}(\\bar{${lbl.b1}}) = 1 - 0{,}${pB_NA} = 0{,}${pNB_NA}$`
                        ], `Ergebnis: $P(\\bar{${lbl.a1}}) = 0{,}${pNA}$ und $P_{\\bar{${lbl.a1}}}(\\bar{${lbl.b1}}) = 0{,}${pNB_NA}$.`),
                        solStep(`b) $P(${lbl.a1} \\cap ${lbl.b1})$ mit der 1. Pfadregel (Produktregel)`, [
                            `Entlang des Pfades $${lbl.a1} \\to ${lbl.b1}$ multiplizieren:`,
                            `$P(${lbl.a1} \\cap ${lbl.b1}) = P(${lbl.a1}) \\cdot P_{${lbl.a1}}(${lbl.b1}) = 0{,}${pA} \\cdot 0{,}${pB_A} = ${fmtDE(numAB / 100, 2)}$`
                        ], `Ergebnis: $P(${lbl.a1} \\cap ${lbl.b1}) = ${fmtDE(numAB / 100, 2)}$ ($${numAB}\\%$).`),
                        solStep(`c) $P(${lbl.b1})$ mit der 2. Pfadregel (Summenregel)`, [
                            `Alle Pfade identifizieren, die auf $${lbl.b1}$ enden: $(${lbl.a1}, ${lbl.b1})$ und $(\\bar{${lbl.a1}}, ${lbl.b1})$.`,
                            `Zweiten Pfad berechnen: $P(\\bar{${lbl.a1}} \\cap ${lbl.b1}) = 0{,}${pNA} \\cdot 0{,}${pB_NA} = ${fmtDE(numNAB / 100, 2)}$`,
                            `Beide Pfadwahrscheinlichkeiten addieren: $P(${lbl.b1}) = ${fmtDE(numAB / 100, 2)} + ${fmtDE(numNAB / 100, 2)} = ${fmtDE(numB / 100, 2)}$`
                        ], `Ergebnis: $P(${lbl.b1}) = ${fmtDE(numB / 100, 2)}$ ($${numB}\\%$).`)
                    ].join('')
                };
            }
            if (type === 1) {
                const cfg = pickFresh('t2_e1', [
                    { pN: 1, pD: 3, ctx: 'Ein Glücksrad zeigt mit Wahrscheinlichkeit $\\frac{1}{3}$ einen Treffer ($T$) und mit $\\frac{2}{3}$ eine Niete ($N$).' },
                    { pN: 1, pD: 4, ctx: 'Ein Glücksrad zeigt mit Wahrscheinlichkeit $\\frac{1}{4}$ einen Treffer ($T$) und mit $\\frac{3}{4}$ eine Niete ($N$).' },
                    { pN: 2, pD: 5, ctx: 'Ein Glücksrad zeigt mit Wahrscheinlichkeit $\\frac{2}{5}$ einen Treffer ($T$) und mit $\\frac{3}{5}$ eine Niete ($N$).' }
                ]);
                const qN = cfg.pD - cfg.pN;
                const den = cfg.pD * cfg.pD;
                const pTT = cfg.pN * cfg.pN;
                const pNN = qN * qN;
                const pTN = cfg.pN * qN;
                const svg = createTreeSVG({
                    a1: 'T', a2: 'N', pA1: `${cfg.pN}/${cfg.pD}`, pA2: `${qN}/${cfg.pD}`,
                    b1: 'T', b2: 'N', pB1_A1: `${cfg.pN}/${cfg.pD}`, pB2_A1: `${qN}/${cfg.pD}`, pB1_A2: `${cfg.pN}/${cfg.pD}`, pB2_A2: `${qN}/${cfg.pD}`
                });
                return {
                    num: 2, part: 'A',
                    title: 'Zweimaliges Drehen am Glücksrad (mit Zurücklegen, ohne TR)',
                    category: 'Stochastik', points: 8,
                    formulas: ['baumdiagramm'],
                    prompt: `
                        <p>${cfg.ctx} Das Rad wird zweimal hintereinander gedreht:</p>
                        ${svg}
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                            <li>Berechne die Wahrscheinlichkeit für zweimal denselben Ausgang ($TT$ oder $NN$).</li>
                            <li>Berechne die Wahrscheinlichkeit für <strong>genau einen Treffer</strong>.</li>
                            <li>Berechne die Wahrscheinlichkeit für <strong>mindestens einen Treffer</strong> über das Gegenereignis.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Zweimal derselbe Ausgang ($TT$ oder $NN$)', [
                            `Pfad $TT$: $P(TT) = \\frac{${cfg.pN}}{${cfg.pD}} \\cdot \\frac{${cfg.pN}}{${cfg.pD}} = \\frac{${pTT}}{${den}}$`,
                            `Pfad $NN$: $P(NN) = \\frac{${qN}}{${cfg.pD}} \\cdot \\frac{${qN}}{${cfg.pD}} = \\frac{${pNN}}{${den}}$`,
                            `2. Pfadregel (addieren): $P(TT) + P(NN) = \\frac{${pTT}}{${den}} + \\frac{${pNN}}{${den}} = \\frac{${pTT + pNN}}{${den}}$`
                        ], `Ergebnis: $${fracLatex(pTT + pNN, den)}$.`),
                        solStep('b) Genau ein Treffer ($TN$ oder $NT$)', [
                            `Günstige Pfade: $TN$ und $NT$ (beide haben dieselbe Wahrscheinlichkeit).`,
                            `$P(TN) = \\frac{${cfg.pN}}{${cfg.pD}} \\cdot \\frac{${qN}}{${cfg.pD}} = \\frac{${pTN}}{${den}}$ und $P(NT) = \\frac{${qN}}{${cfg.pD}} \\cdot \\frac{${cfg.pN}}{${cfg.pD}} = \\frac{${pTN}}{${den}}$`,
                            `Summe: $\\frac{${pTN}}{${den}} + \\frac{${pTN}}{${den}} = \\frac{${2 * pTN}}{${den}}$`
                        ], `Ergebnis: $${fracLatex(2 * pTN, den)}$.`),
                        solStep('c) Mindestens ein Treffer (über Gegenereignis)', [
                            `Gegenereignis zu „mindestens ein Treffer“ ist „kein Treffer“, also der Pfad $NN$.`,
                            `Berechnung: $P(\\text{mind. } 1\\,T) = 1 - P(NN) = \\frac{${den}}{${den}} - \\frac{${pNN}}{${den}} = \\frac{${den - pNN}}{${den}}$`
                        ], `Ergebnis: $${fracLatex(den - pNN, den)}$.`)
                    ].join('')
                };
            }
            // type === 2: Urne mit Zurücklegen
            const cfg = pickFresh('t2_e2', [
                { r: 2, b: 3 }, { r: 3, b: 1 }, { r: 4, b: 1 }, { r: 3, b: 2 }
            ]);
            const tot = cfg.r + cfg.b;
            const den = tot * tot;
            const pRB = cfg.r * cfg.b;
            const pBB = cfg.b * cfg.b;
            const svg = createTreeSVG({
                a1: 'R', a2: 'B', pA1: `${cfg.r}/${tot}`, pA2: `${cfg.b}/${tot}`,
                b1: 'R', b2: 'B', pB1_A1: `${cfg.r}/${tot}`, pB2_A1: `${cfg.b}/${tot}`, pB1_A2: `${cfg.r}/${tot}`, pB2_A2: `${cfg.b}/${tot}`
            });
            return {
                num: 2, part: 'A',
                title: 'Urnenziehung mit Zurücklegen (ohne TR)',
                category: 'Stochastik', points: 8,
                formulas: ['baumdiagramm'],
                prompt: `
                    <p>In einer Urne befinden sich ${cfg.r} rote ($R$) und ${cfg.b} blaue ($B$) Kugeln. Es wird zweimal <strong>mit Zurücklegen</strong> gezogen.</p>
                    ${svg}
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                        <li>Berechne $P(R, B)$ (erst rot, dann blau).</li>
                        <li>Berechne die Wahrscheinlichkeit, dass die beiden Kugeln verschiedene Farben haben.</li>
                        <li>Berechne die Wahrscheinlichkeit, dass mindestens eine rote Kugel gezogen wird.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Erst rot, dann blau: $P(R, B)$', [
                        `Gesamtanzahl Kugeln: $${cfg.r} + ${cfg.b} = ${tot}$. Wegen „mit Zurücklegen“ bleiben die Wahrscheinlichkeiten auf der 2. Stufe gleich.`,
                        `1. Pfadregel: $P(R, B) = \\frac{${cfg.r}}{${tot}} \\cdot \\frac{${cfg.b}}{${tot}} = \\frac{${pRB}}{${den}}$`
                    ], `Ergebnis: $P(R, B) = ${fracLatex(pRB, den)}$.`),
                    solStep('b) Verschiedene Farben ($RB$ oder $BR$)', [
                        `Pfad $BR$: $P(B, R) = \\frac{${cfg.b}}{${tot}} \\cdot \\frac{${cfg.r}}{${tot}} = \\frac{${pRB}}{${den}}$`,
                        `2. Pfadregel: $P(\\text{verschieden}) = P(R, B) + P(B, R) = \\frac{${pRB}}{${den}} + \\frac{${pRB}}{${den}} = \\frac{${2 * pRB}}{${den}}$`
                    ], `Ergebnis: $${fracLatex(2 * pRB, den)}$.`),
                    solStep('c) Mindestens eine rote Kugel', [
                        `Gegenereignis: „keine rote Kugel“, also zweimal blau $(B, B)$.`,
                        `$P(B, B) = \\frac{${cfg.b}}{${tot}} \\cdot \\frac{${cfg.b}}{${tot}} = \\frac{${pBB}}{${den}}$`,
                        `$P(\\text{mind. } 1\\,R) = 1 - P(B, B) = \\frac{${den}}{${den}} - \\frac{${pBB}}{${den}} = \\frac{${den - pBB}}{${den}}$`
                    ], `Ergebnis: $${fracLatex(den - pBB, den)}$.`)
                ].join('')
            };
        }

        if (diff === 'mittel') {
            const type = pickFresh('t2_m_type', [0, 1, 2]);
            if (type === 0) {
                const cfg = pickFresh('t2_m0', [
                    { r: 3, b: 2, c1: 'rote', c2: 'blaue', l1: 'R', l2: 'B' },
                    { r: 4, b: 2, c1: 'rote', c2: 'blaue', l1: 'R', l2: 'B' },
                    { r: 3, b: 3, c1: 'grüne', c2: 'gelbe', l1: 'G', l2: 'Y' },
                    { r: 5, b: 2, c1: 'schwarze', c2: 'weiße', l1: 'S', l2: 'W' },
                    { r: 4, b: 3, c1: 'blaue', c2: 'grüne', l1: 'B', l2: 'G' }
                ]);
                const { r, b, c1, c2, l1, l2 } = cfg;
                const tot = r + b;
                const den = tot * (tot - 1);
                const svg = createTreeSVG({
                    a1: l1, a2: l2, pA1: `${r}/${tot}`, pA2: `${b}/${tot}`,
                    b1: l1, b2: l2, pB1_A1: `${r - 1}/${tot - 1}`, pB2_A1: `${b}/${tot - 1}`, pB1_A2: `${r}/${tot - 1}`, pB2_A2: `${b - 1}/${tot - 1}`
                });
                return {
                    num: 2, part: 'A',
                    title: 'Urnenziehung ohne Zurücklegen (ohne TR)',
                    category: 'Stochastik', points: 9,
                    formulas: ['baumdiagramm'],
                    prompt: `
                        <p>In einer Urne liegen ${r} ${c1} ($${l1}$) und ${b} ${c2} ($${l2}$) Kugeln. Es werden nacheinander zwei Kugeln <strong>ohne Zurücklegen</strong> gezogen.</p>
                        ${svg}
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                            <li>Berechne die Wahrscheinlichkeit für „Beide Kugeln sind $${l1}$“.</li>
                            <li>Berechne die Wahrscheinlichkeit für „Verschiedene Farben“.</li>
                            <li>Berechne „Mindestens eine Kugel ist $${l1}$“ über das Gegenereignis.</li>
                        </ol>
                    `,
                    solution: [
                        solStep(`a) Beide Kugeln sind $${l1}$`, [
                            `1. Zug: $${r}$ von $${tot}$ Kugeln sind $${l1}$. Nach dem Ziehen ohne Zurücklegen bleiben $${r - 1}$ von $${tot - 1}$ Kugeln.`,
                            `1. Pfadregel: $P(${l1}${l1}) = \\frac{${r}}{${tot}} \\cdot \\frac{${r - 1}}{${tot - 1}} = \\frac{${r * (r - 1)}}{${den}}$`
                        ], `Ergebnis (gekürzt): $${fracLatex(r * (r - 1), den)}$.`),
                        solStep('b) Verschiedene Farben', [
                            `Günstige Pfade: $(${l1}, ${l2})$ und $(${l2}, ${l1})$.`,
                            `$P(${l1}, ${l2}) = \\frac{${r}}{${tot}} \\cdot \\frac{${b}}{${tot - 1}} = \\frac{${r * b}}{${den}}$ und $P(${l2}, ${l1}) = \\frac{${b}}{${tot}} \\cdot \\frac{${r}}{${tot - 1}} = \\frac{${r * b}}{${den}}$`,
                            `2. Pfadregel (addieren): $\\frac{${r * b}}{${den}} + \\frac{${r * b}}{${den}} = \\frac{${2 * r * b}}{${den}}$`
                        ], `Ergebnis (gekürzt): $${fracLatex(2 * r * b, den)}$.`),
                        solStep(`c) Mindestens eine Kugel ist $${l1}$ (Gegenereignis)`, [
                            `Gegenereignis: „Keine Kugel ist $${l1}$“, also beide Kugeln sind $${l2}$: $(${l2}, ${l2})$.`,
                            `$P(${l2}${l2}) = \\frac{${b}}{${tot}} \\cdot \\frac{${b - 1}}{${tot - 1}} = \\frac{${b * (b - 1)}}{${den}}$`,
                            `$P(\\text{mind. } 1\\,${l1}) = 1 - \\frac{${b * (b - 1)}}{${den}} = \\frac{${den - b * (b - 1)}}{${den}}$`
                        ], `Ergebnis (gekürzt): $${fracLatex(den - b * (b - 1), den)}$.`)
                    ].join('')
                };
            }
            if (type === 1) {
                const cfg = pickFresh('t2_m1', [
                    { m1: 6, d1: 1, d2: 2 },
                    { m1: 7, d1: 1, d2: 3 },
                    { m1: 4, d1: 2, d2: 1 },
                    { m1: 8, d1: 1, d2: 2 }
                ]);
                const m2 = 10 - cfg.m1;
                const pM1D = cfg.m1 * cfg.d1;
                const pM2D = m2 * cfg.d2;
                const pD = pM1D + pM2D;
                const svg = createTreeSVG({
                    a1: 'M₁', a2: 'M₂', pA1: `0,${cfg.m1}`, pA2: `0,${m2}`,
                    b1: 'D', b2: 'D̄', pB1_A1: `0,${cfg.d1}`, pB2_A1: `0,${10 - cfg.d1}`, pB1_A2: `0,${cfg.d2}`, pB2_A2: `0,${10 - cfg.d2}`
                });
                return {
                    num: 2, part: 'A',
                    title: 'Produktionskontrolle: Zwei Maschinen im Baumdiagramm (ohne TR)',
                    category: 'Stochastik', points: 9,
                    formulas: ['baumdiagramm'],
                    prompt: `
                        <p>Ein Werk produziert Bauteile auf zwei Maschinen: Maschine $M_1$ übernimmt $${cfg.m1 * 10}\\%$ der Produktion (Ausschussquote $${cfg.d1 * 10}\\%$), Maschine $M_2$ den Rest (Ausschussquote $${cfg.d2 * 10}\\%$).</p>
                        ${svg}
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                            <li>Berechne die Wahrscheinlichkeit, dass ein zufällig gewähltes Bauteil von $M_1$ stammt und defekt ($D$) ist.</li>
                            <li>Berechne die Gesamtwahrscheinlichkeit $P(D)$, dass ein Bauteil defekt ist.</li>
                            <li>Berechne die Wahrscheinlichkeit, dass ein Bauteil einwandfrei ($\\bar{D}$) ist.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Von $M_1$ und defekt: $P(M_1 \\cap D)$', [
                            `1. Pfadregel entlang $M_1 \\to D$: $P(M_1 \\cap D) = P(M_1) \\cdot P_{M_1}(D)$`,
                            `Einsetzen: $0{,}${cfg.m1} \\cdot 0{,}${cfg.d1} = ${fmtDE(pM1D / 100, 2)}$`
                        ], `Ergebnis: $P(M_1 \\cap D) = ${fmtDE(pM1D / 100, 2)}$ ($${pM1D}\\%$).`),
                        solStep('b) Gesamtwahrscheinlichkeit $P(D)$', [
                            `Zweiten Defekt-Pfad ($M_2 \\to D$) berechnen: $P(M_2 \\cap D) = 0{,}${m2} \\cdot 0{,}${cfg.d2} = ${fmtDE(pM2D / 100, 2)}$`,
                            `2. Pfadregel (beide Defekt-Pfade addieren): $P(D) = ${fmtDE(pM1D / 100, 2)} + ${fmtDE(pM2D / 100, 2)} = ${fmtDE(pD / 100, 2)}$`
                        ], `Ergebnis: $P(D) = ${fmtDE(pD / 100, 2)}$ ($${pD}\\%$).`),
                        solStep('c) Einwandfreies Bauteil: $P(\\bar{D})$', [
                            `Gegenereignis zu $D$: $P(\\bar{D}) = 1 - P(D) = 1 - ${fmtDE(pD / 100, 2)} = ${fmtDE((100 - pD) / 100, 2)}$`
                        ], `Ergebnis: $P(\\bar{D}) = ${fmtDE((100 - pD) / 100, 2)}$ ($${100 - pD}\\%$).`)
                    ].join('')
                };
            }
            // type === 2
            const cfg = pickFresh('t2_m2', [
                { pA: [1, 2], gA: [1, 3], gB: [1, 4], desc: 'Zuerst wird eine faire Münze geworfen: Bei Kopf ($A$) zieht man aus Urne 1 (Gewinnchance $\\frac{1}{3}$), bei Zahl ($B$) aus Urne 2 (Gewinnchance $\\frac{1}{4}$).' },
                { pA: [1, 3], gA: [1, 2], gB: [1, 4], desc: 'Ein Würfel entscheidet: Bei 1 oder 2 ($A$) spielt man an Rad 1 (Gewinnchance $\\frac{1}{2}$), sonst ($B$) an Rad 2 (Gewinnchance $\\frac{1}{4}$).' },
                { pA: [2, 3], gA: [1, 4], gB: [1, 2], desc: 'Ein Würfel entscheidet: Bei 1 bis 4 ($A$) zieht man aus Box 1 (Gewinnchance $\\frac{1}{4}$), bei 5 oder 6 ($B$) aus Box 2 (Gewinnchance $\\frac{1}{2}$).' }
            ]);
            const pB = [cfg.pA[1] - cfg.pA[0], cfg.pA[1]];
            const n1 = cfg.pA[0] * cfg.gA[0], d1 = cfg.pA[1] * cfg.gA[1];
            const n2 = pB[0] * cfg.gB[0], d2 = pB[1] * cfg.gB[1];
            const numG = n1 * d2 + n2 * d1, denG = d1 * d2;
            const svg = createTreeSVG({
                a1: 'A', a2: 'B', pA1: `${cfg.pA[0]}/${cfg.pA[1]}`, pA2: `${pB[0]}/${pB[1]}`,
                b1: 'G', b2: 'V', pB1_A1: `${cfg.gA[0]}/${cfg.gA[1]}`, pB2_A1: `${cfg.gA[1] - cfg.gA[0]}/${cfg.gA[1]}`,
                pB1_A2: `${cfg.gB[0]}/${cfg.gB[1]}`, pB2_A2: `${cfg.gB[1] - cfg.gB[0]}/${cfg.gB[1]}`
            });
            return {
                num: 2, part: 'A',
                title: 'Zweistufiges Zufallsexperiment mit zwei Urnen/Rädern (ohne TR)',
                category: 'Stochastik', points: 9,
                formulas: ['baumdiagramm'],
                prompt: `
                    <p>${cfg.desc}</p>
                    ${svg}
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                        <li>Berechne $P(A \\cap G)$ als gekürzten Bruch.</li>
                        <li>Berechne die gesamte Gewinnwahrscheinlichkeit $P(G)$ als gekürzten Bruch.</li>
                        <li>Gib die Wahrscheinlichkeit $P(V)$ für einen Verlust an.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Pfad $A \\cap G$', [
                        `1. Pfadregel: $P(A \\cap G) = P(A) \\cdot P_A(G) = \\frac{${cfg.pA[0]}}{${cfg.pA[1]}} \\cdot \\frac{${cfg.gA[0]}}{${cfg.gA[1]}} = \\frac{${n1}}{${d1}}$`
                    ], `Ergebnis (gekürzt): $P(A \\cap G) = ${fracLatex(n1, d1)}$.`),
                    solStep('b) Gesamte Gewinnwahrscheinlichkeit $P(G)$', [
                        `Zweiten Gewinnpfad berechnen: $P(B \\cap G) = \\frac{${pB[0]}}{${pB[1]}} \\cdot \\frac{${cfg.gB[0]}}{${cfg.gB[1]}} = \\frac{${n2}}{${d2}} = ${fracLatex(n2, d2)}$`,
                        `2. Pfadregel (Brüche gleichnamig machen und addieren):`,
                        `$P(G) = ${fracLatex(n1, d1)} + ${fracLatex(n2, d2)} = \\frac{${n1 * d2} + ${n2 * d1}}{${denG}} = \\frac{${numG}}{${denG}}$`
                    ], `Ergebnis (gekürzt): $P(G) = ${fracLatex(numG, denG)}$.`),
                    solStep('c) Verlustwahrscheinlichkeit $P(V)$', [
                        `Gegenereignis zu Gewinn $G$: $P(V) = 1 - P(G) = 1 - ${fracLatex(numG, denG)}$`
                    ], `Ergebnis: $P(V) = ${fracLatex(denG - numG, denG)}$.`)
                ].join('')
            };
        }

        // Schwer (LK, ohne TR): 3 strukturell verschiedene Typen
        const type = pickFresh('t2_s_type', [0, 1, 2]);
        if (type === 0) {
            const cfg = pickFresh('t2_s0', [
                { pA: [3, 5], pBA: [1, 3], x: [1, 4], pB: [3, 10], pAB: [1, 5], pB_A_inv: [2, 3] },
                { pA: [1, 2], pBA: [2, 3], x: [1, 3], pB: [1, 2], pAB: [1, 3], pB_A_inv: [2, 3] },
                { pA: [2, 3], pBA: [1, 4], x: [1, 2], pB: [1, 3], pAB: [1, 6], pB_A_inv: [1, 2] },
                { pA: [2, 5], pBA: [1, 2], x: [1, 3], pB: [2, 5], pAB: [1, 5], pB_A_inv: [1, 2] }
            ]);
            const pNA = [cfg.pA[1] - cfg.pA[0], cfg.pA[1]];
            const pNBA = [cfg.pBA[1] - cfg.pBA[0], cfg.pBA[1]];
            const diffNum = cfg.pB[0] * cfg.pAB[1] - cfg.pAB[0] * cfg.pB[1];
            const diffDen = cfg.pB[1] * cfg.pAB[1];
            const svg = createTreeSVG({
                a1: 'A', a2: 'Ā', pA1: `${cfg.pA[0]}/${cfg.pA[1]}`, pA2: `${pNA[0]}/${pNA[1]}`,
                b1: 'B', b2: 'B̄', pB1_A1: `${cfg.pBA[0]}/${cfg.pBA[1]}`, pB2_A1: `${pNBA[0]}/${pNBA[1]}`, pB1_A2: 'x', pB2_A2: '1 - x'
            });
            return {
                num: 2, part: 'A',
                title: 'Parameter auf 2. Stufe & Umkehrwahrscheinlichkeit (LK, ohne TR)',
                category: 'Stochastik', points: 11,
                formulas: ['baumdiagramm', 'bedingte_schnitt_wsk'],
                prompt: `
                    <p>Betrachte das folgende Baumdiagramm mit unbekannter Wahrscheinlichkeit $x \\in [0; 1]$:</p>
                    ${svg}
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                        <li>Bestimme $x$ so, dass insgesamt $P(B) = ${fracLatex(cfg.pB[0], cfg.pB[1])}$ gilt.</li>
                        <li>Untersuche für das berechnete $x$, ob $A$ und $B$ stochastisch unabhängig sind.</li>
                        <li>Berechne die umgekehrte bedingte Wahrscheinlichkeit $P_B(A)$ als vollständig gekürzten Bruch.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Parameter $x$ über die 2. Pfadregel bestimmen', [
                        `Ansatz für $P(B)$: $P(B) = P(A \\cap B) + P(\\bar{A} \\cap B) = ${fracLatex(cfg.pA[0], cfg.pA[1])} \\cdot ${fracLatex(cfg.pBA[0], cfg.pBA[1])} + ${fracLatex(pNA[0], pNA[1])} \\cdot x$`,
                        `Erstes Produkt kürzen: $P(A \\cap B) = ${fracLatex(cfg.pAB[0], cfg.pAB[1])}$`,
                        `Gleichung aufstellen: $${fracLatex(cfg.pAB[0], cfg.pAB[1])} + ${fracLatex(pNA[0], pNA[1])}x = ${fracLatex(cfg.pB[0], cfg.pB[1])} \\quad | - ${fracLatex(cfg.pAB[0], cfg.pAB[1])}$`,
                        `Differenz rechts: $${fracLatex(pNA[0], pNA[1])}x = ${fracLatex(diffNum, diffDen)} \\quad | \\cdot ${fracLatex(pNA[1], pNA[0])}$`
                    ], `Ergebnis: $x = ${fracLatex(cfg.x[0], cfg.x[1])}$.`),
                    solStep('b) Stochastische Unabhängigkeit prüfen', [
                        `Kriterium: $A$ und $B$ sind genau dann unabhängig, wenn $P_A(B) = P(B)$ (bzw. $P_A(B) = P_{\\bar{A}}(B)$).`,
                        `Vergleich: $P_A(B) = ${fracLatex(cfg.pBA[0], cfg.pBA[1])} \\ne ${fracLatex(cfg.pB[0], cfg.pB[1])} = P(B)$ (und auch $\\ne ${fracLatex(cfg.x[0], cfg.x[1])} = x$).`
                    ], `Ergebnis: $A$ und $B$ sind <strong>stochastisch abhängig</strong>.`),
                    solStep('c) Umkehrwahrscheinlichkeit $P_B(A)$ (Satz von Bayes)', [
                        `Formel: $P_B(A) = \\frac{P(A \\cap B)}{P(B)}$`,
                        `Werte einsetzen &amp; mit Kehrwert multiplizieren: $P_B(A) = \\frac{${fracLatex(cfg.pAB[0], cfg.pAB[1])}}{${fracLatex(cfg.pB[0], cfg.pB[1])}} = ${fracLatex(cfg.pAB[0], cfg.pAB[1])} \\cdot ${fracLatex(cfg.pB[1], cfg.pB[0])}$`
                    ], `Ergebnis (gekürzt): $P_B(A) = ${fracLatex(cfg.pB_A_inv[0], cfg.pB_A_inv[1])}$.`)
                ].join('')
            };
        }
        if (type === 1) {
            const cfg = pickFresh('t2_s1', [
                { bA: [1, 2], bNA: [1, 4], pB: [3, 8], pSol: [1, 2], pAB: [1, 4], pBAinv: [2, 3] },
                { bA: [3, 4], bNA: [1, 4], pB: [5, 12], pSol: [1, 3], pAB: [1, 4], pBAinv: [3, 5] },
                { bA: [2, 3], bNA: [1, 3], pB: [1, 2], pSol: [1, 2], pAB: [1, 3], pBAinv: [2, 3] },
                { bA: [4, 5], bNA: [1, 5], pB: [1, 2], pSol: [1, 2], pAB: [2, 5], pBAinv: [4, 5] }
            ]);
            const coefNum = cfg.bA[0] * cfg.bNA[1] - cfg.bNA[0] * cfg.bA[1];
            const coefDen = cfg.bA[1] * cfg.bNA[1];
            const rhsNum = cfg.pB[0] * cfg.bNA[1] - cfg.bNA[0] * cfg.pB[1];
            const rhsDen = cfg.pB[1] * cfg.bNA[1];
            const svg = createTreeSVG({
                a1: 'A', a2: 'Ā', pA1: 'p', pA2: '1 - p',
                b1: 'B', b2: 'B̄',
                pB1_A1: `${cfg.bA[0]}/${cfg.bA[1]}`, pB2_A1: `${cfg.bA[1] - cfg.bA[0]}/${cfg.bA[1]}`,
                pB1_A2: `${cfg.bNA[0]}/${cfg.bNA[1]}`, pB2_A2: `${cfg.bNA[1] - cfg.bNA[0]}/${cfg.bNA[1]}`
            });
            return {
                num: 2, part: 'A',
                title: 'Parameter p auf 1. Stufe bestimmen & Bayes-Rückschluss (LK, ohne TR)',
                category: 'Stochastik', points: 11,
                formulas: ['baumdiagramm', 'bedingte_schnitt_wsk'],
                prompt: `
                    <p>Im folgenden Baumdiagramm ist die Wahrscheinlichkeit $p = P(A)$ unbekannt:</p>
                    ${svg}
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                        <li>Stelle eine Gleichung für $P(B)$ in Abhängigkeit von $p$ auf und bestimme $p$ so, dass $P(B) = ${fracLatex(cfg.pB[0], cfg.pB[1])}$ gilt.</li>
                        <li>Berechne für dieses $p$ die Schnittwahrscheinlichkeit $P(A \\cap B)$.</li>
                        <li>Berechne $P_B(A)$ als vollständig gekürzten Bruch.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Gleichung für $P(B)$ aufstellen &amp; nach $p$ auflösen', [
                        `2. Pfadregel: $P(B) = p \\cdot ${fracLatex(cfg.bA[0], cfg.bA[1])} + (1 - p) \\cdot ${fracLatex(cfg.bNA[0], cfg.bNA[1])}$`,
                        `Klammer ausmultiplizieren: $${fracLatex(cfg.bA[0], cfg.bA[1])}p + ${fracLatex(cfg.bNA[0], cfg.bNA[1])} - ${fracLatex(cfg.bNA[0], cfg.bNA[1])}p = ${fracLatex(coefNum, coefDen)}p + ${fracLatex(cfg.bNA[0], cfg.bNA[1])}$`,
                        `Gleichsetzen mit $P(B) = ${fracLatex(cfg.pB[0], cfg.pB[1])}$: $${fracLatex(coefNum, coefDen)}p + ${fracLatex(cfg.bNA[0], cfg.bNA[1])} = ${fracLatex(cfg.pB[0], cfg.pB[1])} \\quad | - ${fracLatex(cfg.bNA[0], cfg.bNA[1])}$`,
                        `Auflösen: $${fracLatex(coefNum, coefDen)}p = ${fracLatex(rhsNum, rhsDen)} \\implies p = ${fracLatex(cfg.pSol[0], cfg.pSol[1])}$`
                    ], `Ergebnis: $p = ${fracLatex(cfg.pSol[0], cfg.pSol[1])}$.`),
                    solStep('b) Schnittwahrscheinlichkeit $P(A \\cap B)$', [
                        `1. Pfadregel: $P(A \\cap B) = p \\cdot P_A(B) = ${fracLatex(cfg.pSol[0], cfg.pSol[1])} \\cdot ${fracLatex(cfg.bA[0], cfg.bA[1])}$`
                    ], `Ergebnis: $P(A \\cap B) = ${fracLatex(cfg.pAB[0], cfg.pAB[1])}$.`),
                    solStep('c) Umkehrwahrscheinlichkeit $P_B(A)$', [
                        `Formel: $P_B(A) = \\frac{P(A \\cap B)}{P(B)} = \\frac{${fracLatex(cfg.pAB[0], cfg.pAB[1])}}{${fracLatex(cfg.pB[0], cfg.pB[1])}} = ${fracLatex(cfg.pAB[0], cfg.pAB[1])} \\cdot ${fracLatex(cfg.pB[1], cfg.pB[0])}$`
                    ], `Ergebnis (gekürzt): $P_B(A) = ${fracLatex(cfg.pBAinv[0], cfg.pBAinv[1])}$.`)
                ].join('')
            };
        }
        // type === 2
        const cfg = pickFresh('t2_s2', [
            { pA: [1, 4], bA: [2, 3], bNA: [1, 3], pAB: [1, 6], pNAB: [1, 4], pB: [5, 12], pBA: [2, 5], pNBA_A: [1, 7] },
            { pA: [1, 3], bA: [3, 4], bNA: [1, 4], pAB: [1, 4], pNAB: [1, 6], pB: [5, 12], pBA: [3, 5], pNBA_A: [1, 7] },
            { pA: [2, 5], bA: [1, 2], bNA: [1, 6], pAB: [1, 5], pNAB: [1, 10], pB: [3, 10], pBA: [2, 3], pNBA_A: [2, 7] }
        ]);
        const pNA = [cfg.pA[1] - cfg.pA[0], cfg.pA[1]];
        const nbA = [cfg.bA[1] - cfg.bA[0], cfg.bA[1]];
        const pANBNum = cfg.pA[0] * nbA[0], pANBDen = cfg.pA[1] * nbA[1];
        const pNB = [cfg.pB[1] - cfg.pB[0], cfg.pB[1]];
        const svg = createTreeSVG({
            a1: 'A', a2: 'Ā', pA1: `${cfg.pA[0]}/${cfg.pA[1]}`, pA2: `${pNA[0]}/${pNA[1]}`,
            b1: 'B', b2: 'B̄',
            pB1_A1: `${cfg.bA[0]}/${cfg.bA[1]}`, pB2_A1: `${nbA[0]}/${nbA[1]}`,
            pB1_A2: `${cfg.bNA[0]}/${cfg.bNA[1]}`, pB2_A2: `${cfg.bNA[1] - cfg.bNA[0]}/${cfg.bNA[1]}`
        });
        return {
            num: 2, part: 'A',
            title: 'Baumdiagramm umkehren & bedingte Wahrscheinlichkeiten (LK, ohne TR)',
            category: 'Stochastik', points: 11,
            formulas: ['baumdiagramm', 'bedingte_schnitt_wsk'],
            prompt: `
                <p>Gegeben ist das vollständige Baumdiagramm eines zweistufigen Experiments:</p>
                ${svg}
                <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                    <li>Berechne $P(B)$ und $P(\\bar{B})$ als gekürzte Brüche.</li>
                    <li>Berechne die beiden umgekehrten bedingten Wahrscheinlichkeiten $P_B(A)$ und $P_{\\bar{B}}(A)$.</li>
                    <li>Begründe anhand deiner Ergebnisse aus b), ob $A$ und $B$ stochastisch unabhängig sind.</li>
                </ol>
            `,
            solution: [
                solStep('a) Gesamtwahrscheinlichkeiten $P(B)$ und $P(\\bar{B})$', [
                    `Pfad $A \\cap B$: $${fracLatex(cfg.pA[0], cfg.pA[1])} \\cdot ${fracLatex(cfg.bA[0], cfg.bA[1])} = ${fracLatex(cfg.pAB[0], cfg.pAB[1])}$`,
                    `Pfad $\\bar{A} \\cap B$: $${fracLatex(pNA[0], pNA[1])} \\cdot ${fracLatex(cfg.bNA[0], cfg.bNA[1])} = ${fracLatex(cfg.pNAB[0], cfg.pNAB[1])}$`,
                    `Summe: $P(B) = ${fracLatex(cfg.pAB[0], cfg.pAB[1])} + ${fracLatex(cfg.pNAB[0], cfg.pNAB[1])} = ${fracLatex(cfg.pB[0], cfg.pB[1])}$`,
                    `Gegenereignis: $P(\\bar{B}) = 1 - ${fracLatex(cfg.pB[0], cfg.pB[1])} = ${fracLatex(pNB[0], pNB[1])}$`
                ], `Ergebnis: $P(B) = ${fracLatex(cfg.pB[0], cfg.pB[1])}$ und $P(\\bar{B}) = ${fracLatex(pNB[0], pNB[1])}$.`),
                solStep('b) Umgekehrte bedingte Wahrscheinlichkeiten', [
                    `$P_B(A) = \\frac{P(A \\cap B)}{P(B)} = \\frac{${fracLatex(cfg.pAB[0], cfg.pAB[1])}}{${fracLatex(cfg.pB[0], cfg.pB[1])}} = ${fracLatex(cfg.pAB[0], cfg.pAB[1])} \\cdot ${fracLatex(cfg.pB[1], cfg.pB[0])} = ${fracLatex(cfg.pBA[0], cfg.pBA[1])}$`,
                    `Für $P_{\\bar{B}}(A)$ zuerst $P(A \\cap \\bar{B}) = ${fracLatex(cfg.pA[0], cfg.pA[1])} \\cdot ${fracLatex(nbA[0], nbA[1])} = ${fracLatex(pANBNum, pANBDen)}$ berechnen.`,
                    `$P_{\\bar{B}}(A) = \\frac{P(A \\cap \\bar{B})}{P(\\bar{B})} = \\frac{${fracLatex(pANBNum, pANBDen)}}{${fracLatex(pNB[0], pNB[1])}} = ${fracLatex(cfg.pNBA_A[0], cfg.pNBA_A[1])}$`
                ], `Ergebnis: $P_B(A) = ${fracLatex(cfg.pBA[0], cfg.pBA[1])}$ und $P_{\\bar{B}}(A) = ${fracLatex(cfg.pNBA_A[0], cfg.pNBA_A[1])}$.`),
                solStep('c) Stochastische Unabhängigkeit prüfen', [
                    `Bei Unabhängigkeit müsste $P_B(A) = P(A)$ (und $P_B(A) = P_{\\bar{B}}(A)$) gelten.`,
                    `Hier gilt jedoch $P_B(A) = ${fracLatex(cfg.pBA[0], cfg.pBA[1])} \\ne ${fracLatex(cfg.pA[0], cfg.pA[1])} = P(A)$.`
                ], `Ergebnis: $A$ und $B$ sind <strong>stochastisch abhängig</strong>.`)
            ].join('')
        };
    };

    // -------------------------------------------------------------------------
    // AUFGABE 3 (Teil A · OHNE TR): Tabelle, Erwartungswert, Varianz & σ
    // -------------------------------------------------------------------------
    MT.TASK_GENERATORS[3] = (diff) => {
        if (diff === 'einfach') {
            const type = pickFresh('t3_e_type', [0, 1, 2]);
            if (type === 0) {
                const cfg = pickFresh('t3_e0', [
                    { vals: [0, 2, 4, 6], pNum: [1, 1, 1, 1], den: 4, miss: 1, cutIdx: 2 },
                    { vals: [1, 3, 4, 9], pNum: [1, 2, 1, 1], den: 5, miss: 1, cutIdx: 2 },
                    { vals: [0, 3, 6, 9], pNum: [1, 2, 2, 1], den: 6, miss: 2, cutIdx: 2 },
                    { vals: [0, 5, 10, 20], pNum: [2, 4, 3, 1], den: 10, miss: 3, cutIdx: 2 }
                ]);
                const { vals, pNum, den, miss, cutIdx } = cfg;
                const sumKnown = den - pNum[miss];
                const expNum = vals.reduce((acc, v, i) => acc + v * pNum[i], 0);
                const geNum = pNum[cutIdx] + pNum[cutIdx + 1];
                const knownSumTerms = pNum.map((pn, i) => i === miss ? null : fracLatex(pn, den)).filter(Boolean).join(' + ');
                const expTerms = vals.map((v, i) => `${v} \\cdot ${fracLatex(pNum[i], den)}`).join(' + ');
                const expProducts = vals.map((v, i) => `\\frac{${v * pNum[i]}}{${den}}`).join(' + ');
                return {
                    num: 3, part: 'A',
                    title: 'Wahrscheinlichkeitstabelle ergänzen & Erwartungswert (ohne TR)',
                    category: 'Stochastik', points: 8,
                    formulas: ['erwartungswert_tabelle'],
                    prompt: `
                        <p>Gegeben ist die Wahrscheinlichkeitsverteilung einer Zufallsgröße $X$:</p>
                        <div class="my-3 overflow-x-auto">
                            <table class="w-full max-w-md border-collapse text-center text-sm">
                                <tr class="bg-slate-100 dark:bg-slate-800"><th class="border border-slate-300 dark:border-slate-700 p-2">$x_i$</th>${vals.map(v => `<td class="border border-slate-300 dark:border-slate-700 p-2">$${v}$</td>`).join('')}</tr>
                                <tr><th class="border border-slate-300 dark:border-slate-700 p-2">$P(X = x_i)$</th>${pNum.map((pn, idx) => `<td class="border border-slate-300 dark:border-slate-700 p-2">${idx === miss ? '$?$' : `$${fracLatex(pn, den)}$`}</td>`).join('')}</tr>
                            </table>
                        </div>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                            <li>Bestimme die fehlende Wahrscheinlichkeit $P(X = ${vals[miss]})$.</li>
                            <li>Berechne den Erwartungswert $E(X)$ ohne Taschenrechner.</li>
                            <li>Berechne die Wahrscheinlichkeit $P(X \\ge ${vals[cutIdx]})$.</li>
                        </ol>
                    `,
                    solution: [
                        solStep(`a) Fehlende Wahrscheinlichkeit $P(X = ${vals[miss]})$`, [
                            `Bedingung: Die Summe aller Wahrscheinlichkeiten beträgt stets $1$.`,
                            `Bekannte Werte addieren: $${knownSumTerms} = \\frac{${sumKnown}}{${den}}$`,
                            `Rest zu $1$ bilden: $P(X = ${vals[miss]}) = 1 - \\frac{${sumKnown}}{${den}} = \\frac{${pNum[miss]}}{${den}}$`
                        ], `Ergebnis: $P(X = ${vals[miss]}) = ${fracLatex(pNum[miss], den)}$.`),
                        solStep('b) Erwartungswert $E(X)$', [
                            `Formel: $E(X) = \\sum x_i \\cdot P(X = x_i)$`,
                            `Werte einsetzen: $E(X) = ${expTerms}$`,
                            `Auf Nenner $${den}$ schreiben &amp; addieren: $E(X) = ${expProducts} = \\frac{${expNum}}{${den}}$`
                        ], `Ergebnis: $E(X) = ${fracLatex(expNum, den)} = ${fmtDE(expNum / den, 2)}$.`),
                        solStep(`c) Wahrscheinlichkeit $P(X \\ge ${vals[cutIdx]})$`, [
                            `Alle Tabellenwerte $\\ge ${vals[cutIdx]}$ sind $x = ${vals[cutIdx]}$ und $x = ${vals[cutIdx + 1]}$.`,
                            `Addieren: $P(X \\ge ${vals[cutIdx]}) = ${fracLatex(pNum[cutIdx], den)} + ${fracLatex(pNum[cutIdx + 1], den)} = \\frac{${geNum}}{${den}}$`
                        ], `Ergebnis: $P(X \\ge ${vals[cutIdx]}) = ${fracLatex(geNum, den)}$.`)
                    ].join('')
                };
            }
            if (type === 1) {
                const cfg = pickFresh('t3_e1', [
                    { desc: 'Ein fairer sechsseitiger Würfel hat auf 3 Seiten die Zahl $1$, auf 2 Seiten die Zahl $4$ und auf 1 Seite die Zahl $7$.', vals: [1, 4, 7], pNum: [3, 2, 1], den: 6 },
                    { desc: 'Ein Glücksrad mit 8 gleich großen Feldern zeigt 4-mal die $0$, 3-mal die $4$ und 1-mal die $12$.', vals: [0, 4, 12], pNum: [4, 3, 1], den: 8 },
                    { desc: 'In einem Beutel liegen 5 Lose mit $0$ Punkten, 3 Lose mit $2$ Punkten und 2 Lose mit $8$ Punkten.', vals: [0, 2, 8], pNum: [5, 3, 2], den: 10 }
                ]);
                const expNum = cfg.vals.reduce((acc, v, i) => acc + v * cfg.pNum[i], 0);
                const leNum = cfg.pNum[0] + cfg.pNum[1];
                const prodTerms = cfg.vals.map((v, i) => `\\frac{${v * cfg.pNum[i]}}{${cfg.den}}`).join(' + ');
                return {
                    num: 3, part: 'A',
                    title: 'Verteilungstabelle aus Text aufstellen & E(X) berechnen (ohne TR)',
                    category: 'Stochastik', points: 8,
                    formulas: ['erwartungswert_tabelle'],
                    prompt: `
                        <p>${cfg.desc} Die Zufallsgröße $X$ gibt den erzielten Wert an.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Erstelle die vollständige Wahrscheinlichkeitsverteilung von $X$ als Tabelle.</li>
                            <li>Berechne den Erwartungswert $E(X)$.</li>
                            <li>Bestimme $P(X \\le ${cfg.vals[1]})$ als gekürzten Bruch.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Wahrscheinlichkeitsverteilung aufstellen', [
                            `Gesamtanzahl der gleich wahrscheinlichen Fälle: $${cfg.den}$.`,
                            `$P(X = ${cfg.vals[0]}) = \\frac{${cfg.pNum[0]}}{${cfg.den}} = ${fracLatex(cfg.pNum[0], cfg.den)}$, $\\; P(X = ${cfg.vals[1]}) = \\frac{${cfg.pNum[1]}}{${cfg.den}} = ${fracLatex(cfg.pNum[1], cfg.den)}$, $\\; P(X = ${cfg.vals[2]}) = \\frac{${cfg.pNum[2]}}{${cfg.den}} = ${fracLatex(cfg.pNum[2], cfg.den)}$.`,
                            `Kontrolle der Summe: $\\frac{${cfg.pNum[0]} + ${cfg.pNum[1]} + ${cfg.pNum[2]}}{${cfg.den}} = \\frac{${cfg.den}}{${cfg.den}} = 1$ ✓`
                        ]),
                        solStep('b) Erwartungswert $E(X)$', [
                            `Formel: $E(X) = ${cfg.vals.map((v, i) => `${v} \\cdot \\frac{${cfg.pNum[i]}}{${cfg.den}}`).join(' + ')}$`,
                            `Ausmultiplizieren &amp; addieren: $E(X) = ${prodTerms} = \\frac{${expNum}}{${cfg.den}}$`
                        ], `Ergebnis: $E(X) = ${fracLatex(expNum, cfg.den)} = ${fmtDE(expNum / cfg.den, 2)}$.`),
                        solStep(`c) $P(X \\le ${cfg.vals[1]})$`, [
                            `Günstige Werte: $X = ${cfg.vals[0]}$ oder $X = ${cfg.vals[1]}$.`,
                            `Addieren: $\\frac{${cfg.pNum[0]}}{${cfg.den}} + \\frac{${cfg.pNum[1]}}{${cfg.den}} = \\frac{${leNum}}{${cfg.den}}$`
                        ], `Ergebnis (gekürzt): $P(X \\le ${cfg.vals[1]}) = ${fracLatex(leNum, cfg.den)}$.`)
                    ].join('')
                };
            }
            // type === 2
            const cfg = pickFresh('t3_e2', [
                { vals: [-4, 0, 2, 6], pNum: [1, 2, 1, 1], den: 5 },
                { vals: [-2, 0, 4, 8], pNum: [2, 1, 2, 1], den: 6 },
                { vals: [-6, -2, 2, 6], pNum: [1, 1, 1, 1], den: 4 }
            ]);
            const expNum = cfg.vals.reduce((acc, v, i) => acc + v * cfg.pNum[i], 0);
            const posNum = cfg.vals.reduce((acc, v, i) => acc + (v > 0 ? cfg.pNum[i] : 0), 0);
            const posList = cfg.vals.filter(v => v > 0).map(v => `X = ${v}`).join(' \\text{ oder } ');
            const expTerms = cfg.vals.map((v, i) => `(${v}) \\cdot \\frac{${cfg.pNum[i]}}{${cfg.den}}`).join(' + ');
            const prodTerms = cfg.vals.map((v, i) => `\\frac{${v * cfg.pNum[i]}}{${cfg.den}}`).join(' + ');
            return {
                num: 3, part: 'A',
                title: 'Zufallsgröße mit negativen Werten & Erwartungswert (ohne TR)',
                category: 'Stochastik', points: 8,
                formulas: ['erwartungswert_tabelle'],
                prompt: `
                    <p>Bei einem Quiz können pro Runde positive oder negative Punkte $X$ erzielt werden:</p>
                    <div class="my-3 overflow-x-auto">
                        <table class="w-full max-w-md border-collapse text-center text-sm">
                            <tr class="bg-slate-100 dark:bg-slate-800"><th class="border border-slate-300 dark:border-slate-700 p-2">$x_i$ (Punkte)</th>${cfg.vals.map(v => `<td class="border border-slate-300 dark:border-slate-700 p-2">$${v}$</td>`).join('')}</tr>
                            <tr><th class="border border-slate-300 dark:border-slate-700 p-2">$P(X = x_i)$</th>${cfg.pNum.map(pn => `<td class="border border-slate-300 dark:border-slate-700 p-2">$${fracLatex(pn, cfg.den)}$</td>`).join('')}</tr>
                        </table>
                    </div>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                        <li>Berechne die Wahrscheinlichkeit $P(X > 0)$ für einen Punktegewinn.</li>
                        <li>Berechne den Erwartungswert $E(X)$ ohne Taschenrechner.</li>
                        <li>Beurteile anhand von $E(X)$, wie sich der Punktestand nach vielen Runden langfristig entwickelt.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Wahrscheinlichkeit für Punktegewinn $P(X > 0)$', [
                        `Alle positiven Werte ($> 0$): $${posList}$.`,
                        `Zugehörige Wahrscheinlichkeiten addieren: $\\frac{${posNum}}{${cfg.den}}$`
                    ], `Ergebnis: $P(X > 0) = ${fracLatex(posNum, cfg.den)}$.`),
                    solStep('b) Erwartungswert $E(X)$', [
                        `Einsetzen: $E(X) = ${expTerms}$`,
                        `Zusammenfassen: $E(X) = ${prodTerms} = \\frac{${expNum}}{${cfg.den}}$`
                    ], `Ergebnis: $E(X) = ${fracLatex(expNum, cfg.den)} = ${fmtDE(expNum / cfg.den, 2)}$ Punkte.`),
                    solStep('c) Langfristige Entwicklung', [
                        `Der Erwartungswert gibt die durchschnittliche Punkteänderung pro Runde bei sehr vielen Durchgängen an.`
                    ], expNum > 0
                        ? 'Da $E(X) > 0$ ist, steigt der Punktestand langfristig an.'
                        : (expNum === 0
                            ? 'Da $E(X) = 0$ ist, bleibt der Punktestand langfristig etwa ausgeglichen.'
                            : 'Da $E(X) < 0$ ist, sinkt der Punktestand langfristig.'))
                ].join('')
            };
        }

        if (diff === 'mittel') {
            const type = pickFresh('t3_m_type', [0, 1, 2]);
            if (type === 0) {
                const cfg = pickFresh('t3_m0', [
                    { c: 0, v: 6, pNum: 1, den: 8, shift: 2 },
                    { c: 2, v: 6, pNum: 1, den: 8, shift: 4 },
                    { c: 5, v: 8, pNum: 1, den: 8, shift: -3 },
                    { c: 4, v: 3, pNum: 2, den: 9, shift: 2 }
                ]);
                const { c, v, pNum, den, shift } = cfg;
                const midNum = den - 2 * pNum;
                const varVal = (2 * pNum * v * v) / den;
                const sigVal = Math.round(Math.sqrt(varVal));
                const shiftTxt = shift >= 0 ? `+ ${shift}` : `- ${Math.abs(shift)}`;
                return {
                    num: 3, part: 'A',
                    title: 'Erwartungswert, Varianz, σ & Verschiebung (ohne TR)',
                    category: 'Stochastik', points: 10,
                    formulas: ['erwartungswert_tabelle'],
                    prompt: `
                        <p>Die Tabelle zeigt die Wahrscheinlichkeitsverteilung einer Zufallsgröße $X$:</p>
                        <div class="my-3 overflow-x-auto">
                            <table class="w-full max-w-md border-collapse text-center text-sm">
                                <tr class="bg-slate-100 dark:bg-slate-800"><th class="border border-slate-300 dark:border-slate-700 p-2">$x_i$</th><td class="border border-slate-300 dark:border-slate-700 p-2">$${c - v}$</td><td class="border border-slate-300 dark:border-slate-700 p-2">$${c}$</td><td class="border border-slate-300 dark:border-slate-700 p-2">$${c + v}$</td></tr>
                                <tr><th class="border border-slate-300 dark:border-slate-700 p-2">$P(X = x_i)$</th><td class="border border-slate-300 dark:border-slate-700 p-2">$${fracLatex(pNum, den)}$</td><td class="border border-slate-300 dark:border-slate-700 p-2">$${fracLatex(midNum, den)}$</td><td class="border border-slate-300 dark:border-slate-700 p-2">$${fracLatex(pNum, den)}$</td></tr>
                            </table>
                        </div>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                            <li>Berechne den Erwartungswert $E(X)$.</li>
                            <li>Berechne die Varianz $\\operatorname{Var}(X)$ und die Standardabweichung $\\sigma$.</li>
                            <li>Gib für $Y = X ${shiftTxt}$ ohne neue Tabellenrechnung $E(Y)$ und $\\sigma_Y$ an und begründe kurz.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Erwartungswert $E(X)$', [
                            `Formel: $E(X) = (${c - v}) \\cdot ${fracLatex(pNum, den)} + ${c} \\cdot ${fracLatex(midNum, den)} + (${c + v}) \\cdot ${fracLatex(pNum, den)}$`,
                            `Zusammenfassen (oder direkt wegen Symmetrie um $${c}$): $\\frac{${(c - v) * pNum} + ${c * midNum} + ${(c + v) * pNum}}{${den}} = \\frac{${c * den}}{${den}} = ${c}$`
                        ], `Ergebnis: $E(X) = ${c}$.`),
                        solStep('b) Varianz $\\operatorname{Var}(X)$ &amp; Standardabweichung $\\sigma$', [
                            `Formel: $\\operatorname{Var}(X) = \\sum (x_i - E(X))^2 \\cdot P(X = x_i)$`,
                            `Abweichungen von $E(X) = ${c}$: $(${c - v} - ${c})^2 = (-${v})^2 = ${v * v}$; $\\; (${c} - ${c})^2 = 0$; $\\; (${c + v} - ${c})^2 = ${v}^2 = ${v * v}$`,
                            `Einsetzen: $\\operatorname{Var}(X) = ${v * v} \\cdot ${fracLatex(pNum, den)} + 0 \\cdot ${fracLatex(midNum, den)} + ${v * v} \\cdot ${fracLatex(pNum, den)} = ${v * v} \\cdot ${fracLatex(2 * pNum, den)} = ${varVal}$`,
                            `Wurzel ziehen: $\\sigma = \\sqrt{\\operatorname{Var}(X)} = \\sqrt{${varVal}} = ${sigVal}$`
                        ], `Ergebnis: $\\operatorname{Var}(X) = ${varVal}$ und $\\sigma = ${sigVal}$.`),
                        solStep(`c) Verschiebung $Y = X ${shiftTxt}$`, [
                            `Erwartungswert verschiebt sich mit: $E(Y) = E(X) ${shiftTxt} = ${c} ${shiftTxt} = ${c + shift}$.`,
                            `Standardabweichung bleibt gleich: Alle Abstände $(y_i - E(Y))$ bleiben bei einer konstanten Addition unverändert.`
                        ], `Ergebnis: $E(Y) = ${c + shift}$ und $\\sigma_Y = ${sigVal}$.`)
                    ].join('')
                };
            }
            if (type === 1) {
                const cfg = pickFresh('t3_m1', [
                    { a: 0, b: 10, pN: 1, pD: 5, exp: 2, varV: 16, sig: 4 },
                    { a: 0, b: 5, pN: 1, pD: 5, exp: 1, varV: 4, sig: 2 },
                    { a: 2, b: 12, pN: 1, pD: 5, exp: 4, varV: 16, sig: 4 },
                    { a: 0, b: 15, pN: 4, pD: 5, exp: 12, varV: 36, sig: 6 }
                ]);
                const qN = cfg.pD - cfg.pN;
                const d1 = cfg.a - cfg.exp;
                const d2 = cfg.b - cfg.exp;
                return {
                    num: 3, part: 'A',
                    title: 'Asymmetrische Verteilung: E(X), Varianz & σ (ohne TR)',
                    category: 'Stochastik', points: 10,
                    formulas: ['erwartungswert_tabelle'],
                    prompt: `
                        <p>Eine Zufallsgröße $X$ nimmt nur zwei Werte an:</p>
                        <div class="my-3 overflow-x-auto">
                            <table class="w-full max-w-xs border-collapse text-center text-sm">
                                <tr class="bg-slate-100 dark:bg-slate-800"><th class="border border-slate-300 dark:border-slate-700 p-2">$x_i$</th><td class="border border-slate-300 dark:border-slate-700 p-2">$${cfg.a}$</td><td class="border border-slate-300 dark:border-slate-700 p-2">$${cfg.b}$</td></tr>
                                <tr><th class="border border-slate-300 dark:border-slate-700 p-2">$P(X = x_i)$</th><td class="border border-slate-300 dark:border-slate-700 p-2">$${fracLatex(qN, cfg.pD)}$</td><td class="border border-slate-300 dark:border-slate-700 p-2">$${fracLatex(cfg.pN, cfg.pD)}$</td></tr>
                            </table>
                        </div>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                            <li>Berechne den Erwartungswert $E(X)$.</li>
                            <li>Berechne die Varianz $\\operatorname{Var}(X)$ und die Standardabweichung $\\sigma$ ohne Taschenrechner.</li>
                            <li>Prüfe, ob der Erwartungswert $E(X)$ selbst als Ergebnis auftreten kann, und erkläre kurz, was $E(X)$ bedeutet.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Erwartungswert $E(X)$', [
                            `Einsetzen: $E(X) = ${cfg.a} \\cdot ${fracLatex(qN, cfg.pD)} + ${cfg.b} \\cdot ${fracLatex(cfg.pN, cfg.pD)} = \\frac{${cfg.a * qN} + ${cfg.b * cfg.pN}}{${cfg.pD}} = \\frac{${cfg.a * qN + cfg.b * cfg.pN}}{${cfg.pD}} = ${cfg.exp}$`
                        ], `Ergebnis: $E(X) = ${cfg.exp}$.`),
                        solStep('b) Varianz &amp; Standardabweichung', [
                            `Quadrierte Abweichungen: $(${cfg.a} - ${cfg.exp})^2 = (${d1})^2 = ${d1 * d1}$ und $(${cfg.b} - ${cfg.exp})^2 = (${d2})^2 = ${d2 * d2}$`,
                            `Gewichtete Summe: $\\operatorname{Var}(X) = ${d1 * d1} \\cdot ${fracLatex(qN, cfg.pD)} + ${d2 * d2} \\cdot ${fracLatex(cfg.pN, cfg.pD)} = \\frac{${d1 * d1 * qN} + ${d2 * d2 * cfg.pN}}{${cfg.pD}} = \\frac{${d1 * d1 * qN + d2 * d2 * cfg.pN}}{${cfg.pD}} = ${cfg.varV}$`,
                            `Standardabweichung: $\\sigma = \\sqrt{${cfg.varV}} = ${cfg.sig}$`
                        ], `Ergebnis: $\\operatorname{Var}(X) = ${cfg.varV}$ und $\\sigma = ${cfg.sig}$.`),
                        solStep('c) Bedeutung von $E(X)$', [
                            `Die einzig möglichen Ergebnisse sind $${cfg.a}$ und $${cfg.b}$; der Wert $${cfg.exp}$ kommt selbst nicht vor.`,
                            `$E(X)$ ist der theoretische Langzeit-Durchschnitt (Mittelwert) bei sehr vielen Wiederholungen des Experiments.`
                        ])
                    ].join('')
                };
            }
            // type === 2
            const cfg = pickFresh('t3_m2', [
                { c: 5, dx: 2, dy: 4 },
                { c: 10, dx: 2, dy: 6 },
                { c: 6, dx: 4, dy: 6 }
            ]);
            const varX = (cfg.dx * cfg.dx) / 2;
            const varY = (cfg.dy * cfg.dy) / 2;
            return {
                num: 3, part: 'A',
                title: 'Zwei Verteilungen vergleichen: Gleicher E(X), andere Streuung (ohne TR)',
                category: 'Stochastik', points: 10,
                formulas: ['erwartungswert_tabelle'],
                prompt: `
                    <p>Zwei Lieferanten $X$ und $Y$ haben folgende Lieferzeiten (in Tagen) mit den Wahrscheinlichkeiten $\\frac{1}{4}, \\; \\frac{1}{2}, \\; \\frac{1}{4}$:</p>
                    <ul class="list-disc pl-5 space-y-1 my-2">
                        <li>Lieferant $X$: Werte $${cfg.c - cfg.dx}$, $${cfg.c}$, $${cfg.c + cfg.dx}$</li>
                        <li>Lieferant $Y$: Werte $${cfg.c - cfg.dy}$, $${cfg.c}$, $${cfg.c + cfg.dy}$</li>
                    </ul>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                        <li>Zeige, dass beide Lieferanten denselben Erwartungswert $E(X) = E(Y) = ${cfg.c}$ haben.</li>
                        <li>Berechne $\\operatorname{Var}(X)$ und $\\operatorname{Var}(Y)$.</li>
                        <li>Begründe, welchen Lieferanten ein Unternehmen wählen sollte, wenn Planungssicherheit am wichtigsten ist.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Nachweis: $E(X) = E(Y)$', [
                        `$E(X) = ${cfg.c - cfg.dx} \\cdot \\frac{1}{4} + ${cfg.c} \\cdot \\frac{1}{2} + ${cfg.c + cfg.dx} \\cdot \\frac{1}{4} = \\frac{${cfg.c - cfg.dx} + ${2 * cfg.c} + ${cfg.c + cfg.dx}}{4} = \\frac{${4 * cfg.c}}{4} = ${cfg.c}$`,
                        `$E(Y) = ${cfg.c - cfg.dy} \\cdot \\frac{1}{4} + ${cfg.c} \\cdot \\frac{1}{2} + ${cfg.c + cfg.dy} \\cdot \\frac{1}{4} = \\frac{${cfg.c - cfg.dy} + ${2 * cfg.c} + ${cfg.c + cfg.dy}}{4} = \\frac{${4 * cfg.c}}{4} = ${cfg.c}$`
                    ], `Beide Verteilungen sind symmetrisch um $${cfg.c}$ Tage, daher $E(X) = E(Y) = ${cfg.c}$.`),
                    solStep('b) Varianzen $\\operatorname{Var}(X)$ und $\\operatorname{Var}(Y)$', [
                        `$\\operatorname{Var}(X) = (-${cfg.dx})^2 \\cdot \\frac{1}{4} + 0^2 \\cdot \\frac{1}{2} + ${cfg.dx}^2 \\cdot \\frac{1}{4} = ${cfg.dx * cfg.dx} \\cdot \\frac{1}{2} = ${varX}$`,
                        `$\\operatorname{Var}(Y) = (-${cfg.dy})^2 \\cdot \\frac{1}{4} + 0^2 \\cdot \\frac{1}{2} + ${cfg.dy}^2 \\cdot \\frac{1}{4} = ${cfg.dy * cfg.dy} \\cdot \\frac{1}{2} = ${varY}$`
                    ], `Ergebnis: $\\operatorname{Var}(X) = ${varX}$ und $\\operatorname{Var}(Y) = ${varY}$.`),
                    solStep('c) Begründete Entscheidung', [
                        `Da beide im Durchschnitt gleich schnell liefern ($${cfg.c}$ Tage), entscheidet die Streuung (Varianz).`,
                        `Es gilt $\\operatorname{Var}(X) = ${varX} < ${varY} = \\operatorname{Var}(Y)$: Lieferant $X$ weicht deutlich weniger vom Mittelwert ab.`
                    ], `Empfehlung: <strong>Lieferant $X$</strong> bietet die höhere Planungssicherheit.`)
                ].join('')
            };
        }

        // Schwer (LK, ohne TR): 3 strukturell verschiedene Typen
        const type = pickFresh('t3_s_type', [0, 1, 2]);
        if (type === 0) {
            const cfg = pickFresh('t3_s0', [
                { x: [0, 2, 6], exp: 2, varVal: 4, sig: 2, scale: 2 },
                { x: [0, 3, 9], exp: 3, varVal: 9, sig: 3, scale: 2 },
                { x: [1, 3, 7], exp: 3, varVal: 4, sig: 2, scale: 3 },
                { x: [2, 5, 11], exp: 5, varVal: 9, sig: 3, scale: 2 }
            ]);
            const { x, exp, varVal, sig, scale } = cfg;
            const d0 = x[0] - exp, d1 = x[1] - exp, d2 = x[2] - exp;
            return {
                num: 3, part: 'A',
                title: 'Unbekannte Wahrscheinlichkeiten p, q aus E(X) & Skalierung (LK, ohne TR)',
                category: 'Stochastik', points: 11,
                formulas: ['erwartungswert_tabelle'],
                prompt: `
                    <p>Für eine Zufallsgröße $X$ ist folgende unvollständige Verteilung bekannt ($p, q > 0$):</p>
                    <div class="my-3 overflow-x-auto">
                        <table class="w-full max-w-md border-collapse text-center text-sm">
                            <tr class="bg-slate-100 dark:bg-slate-800"><th class="border border-slate-300 dark:border-slate-700 p-2">$x_i$</th><td class="border border-slate-300 dark:border-slate-700 p-2">$${x[0]}$</td><td class="border border-slate-300 dark:border-slate-700 p-2">$${x[1]}$</td><td class="border border-slate-300 dark:border-slate-700 p-2">$${x[2]}$</td></tr>
                            <tr><th class="border border-slate-300 dark:border-slate-700 p-2">$P(X = x_i)$</th><td class="border border-slate-300 dark:border-slate-700 p-2">$p$</td><td class="border border-slate-300 dark:border-slate-700 p-2">$\\frac{1}{2}$</td><td class="border border-slate-300 dark:border-slate-700 p-2">$q$</td></tr>
                        </table>
                    </div>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                        <li>Bestimme $p$ und $q$ so, dass $E(X) = ${exp}$ beträgt.</li>
                        <li>Berechne $\\operatorname{Var}(X)$ und $\\sigma$.</li>
                        <li>Gib $\\operatorname{Var}(${scale}X)$ und $\\sigma_{${scale}X}$ an.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Gleichungssystem für $p$ und $q$ lösen', [
                        `Gleichung (I) aus Wahrscheinlichkeitssumme $= 1$: $p + \\frac{1}{2} + q = 1 \\implies p = \\frac{1}{2} - q$`,
                        `Gleichung (II) aus $E(X) = ${exp}$: $${x[0]} \\cdot p + ${x[1]} \\cdot \\frac{1}{2} + ${x[2]} \\cdot q = ${exp}$`,
                        `$p = \\frac{1}{2} - q$ in (II) einsetzen: $${x[0]}(\\frac{1}{2} - q) + ${fmtDE(x[1] / 2, 2)} + ${x[2]}q = ${exp}$`,
                        `Zusammenfassen: $${x[2] - x[0]}q = ${fmtDE(exp - x[1] / 2 - x[0] / 2, 2)} \\implies q = \\frac{1}{6}$`,
                        `Rückeinsetzen in (I): $p = \\frac{1}{2} - \\frac{1}{6} = \\frac{3}{6} - \\frac{1}{6} = \\frac{2}{6} = \\frac{1}{3}$`
                    ], `Ergebnis: $p = \\frac{1}{3}$ und $q = \\frac{1}{6}$.`),
                    solStep('b) Varianz &amp; Standardabweichung', [
                        `Abweichungen quadrieren: $(${x[0]} - ${exp})^2 = ${d0 * d0}$, $(${x[1]} - ${exp})^2 = ${d1 * d1}$, $(${x[2]} - ${exp})^2 = ${d2 * d2}$`,
                        `$\\operatorname{Var}(X) = ${d0 * d0} \\cdot \\frac{1}{3} + 0 \\cdot \\frac{1}{2} + ${d2 * d2} \\cdot \\frac{1}{6} = \\frac{${2 * d0 * d0} + ${d2 * d2}}{6} = \\frac{${2 * d0 * d0 + d2 * d2}}{6} = ${varVal}$`,
                        `$\\sigma = \\sqrt{${varVal}} = ${sig}$`
                    ], `Ergebnis: $\\operatorname{Var}(X) = ${varVal}$ und $\\sigma = ${sig}$.`),
                    solStep(`c) Skalierung mit Faktor $${scale}$`, [
                        `Rechenregel für Varianz: $\\operatorname{Var}(k \\cdot X) = k^2 \\cdot \\operatorname{Var}(X) = ${scale}^2 \\cdot ${varVal} = ${scale * scale * varVal}$`,
                        `Rechenregel für Standardabweichung: $\\sigma_{k \\cdot X} = |k| \\cdot \\sigma_X = ${scale} \\cdot ${sig} = ${scale * sig}$`
                    ], `Ergebnis: $\\operatorname{Var}(${scale}X) = ${scale * scale * varVal}$ und $\\sigma_{${scale}X} = ${scale * sig}$.`)
                ].join('')
            };
        }
        if (type === 1) {
            const cfg = pickFresh('t3_s1', [
                { c: 4, d: 4 }, { c: 6, d: 6 }, { c: 10, d: 8 }, { c: 5, d: 10 }
            ]);
            const { c, d } = cfg;
            const sig = d / 2;
            return {
                num: 3, part: 'A',
                title: 'Unbekannter Tabellenwert a aus E(X) & Streuung (LK, ohne TR)',
                category: 'Stochastik', points: 11,
                formulas: ['erwartungswert_tabelle'],
                prompt: `
                    <p>Eine Zufallsgröße $X$ besitzt folgende Verteilung mit einem unbekannten Wert $a \\in \\mathbb{R}$:</p>
                    <div class="my-3 overflow-x-auto">
                        <table class="w-full max-w-md border-collapse text-center text-sm">
                            <tr class="bg-slate-100 dark:bg-slate-800"><th class="border border-slate-300 dark:border-slate-700 p-2">$x_i$</th><td class="border border-slate-300 dark:border-slate-700 p-2">$${c - d}$</td><td class="border border-slate-300 dark:border-slate-700 p-2">$${c}$</td><td class="border border-slate-300 dark:border-slate-700 p-2">$a$</td></tr>
                            <tr><th class="border border-slate-300 dark:border-slate-700 p-2">$P(X = x_i)$</th><td class="border border-slate-300 dark:border-slate-700 p-2">$\\frac{1}{8}$</td><td class="border border-slate-300 dark:border-slate-700 p-2">$\\frac{3}{4}$</td><td class="border border-slate-300 dark:border-slate-700 p-2">$\\frac{1}{8}$</td></tr>
                        </table>
                    </div>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                        <li>Bestimme $a$ ohne Taschenrechner so, dass $E(X) = ${c}$ gilt.</li>
                        <li>Berechne für dieses $a$ die Varianz $\\operatorname{Var}(X)$ und die Standardabweichung $\\sigma$.</li>
                        <li>Begründe, wie sich $\\sigma$ verändert, wenn man $a$ vergrößert (bei unveränderten Wahrscheinlichkeiten).</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Unbekannten Wert $a$ bestimmen', [
                        `Erwartungswert-Gleichung: $(${c - d}) \\cdot \\frac{1}{8} + ${c} \\cdot \\frac{3}{4} + a \\cdot \\frac{1}{8} = ${c}$`,
                        `Gleichung mit $8$ multiplizieren (Brüche beseitigen): $(${c - d}) + ${6 * c} + a = ${8 * c}$`,
                        `Zusammenfassen: $${7 * c - d} + a = ${8 * c} \\quad | - (${7 * c - d})$`
                    ], `Ergebnis: $a = ${c + d}$.`),
                    solStep('b) Varianz &amp; Standardabweichung', [
                        `Abweichungen von $E(X) = ${c}$: $-${d}$, $0$, $+${d}$.`,
                        `$\\operatorname{Var}(X) = (-${d})^2 \\cdot \\frac{1}{8} + 0^2 \\cdot \\frac{3}{4} + ${d}^2 \\cdot \\frac{1}{8} = ${d * d} \\cdot \\frac{2}{8} = \\frac{${d * d}}{4} = ${sig * sig}$`,
                        `$\\sigma = \\sqrt{${sig * sig}} = ${sig}$`
                    ], `Ergebnis: $\\operatorname{Var}(X) = ${sig * sig}$ und $\\sigma = ${sig}$.`),
                    solStep('c) Einfluss einer Vergrößerung von $a$', [
                        `Wird $a$ vergrößert, wächst der Abstand zwischen dem größten Wert $a$ und den beiden anderen Werten ($${c - d}$ und $${c}$).`,
                        `Da die quadrierten Abweichungen vom Mittelwert zunehmen, steigt die Varianz und somit auch die Standardabweichung $\\sigma$.`
                    ], `Ergebnis: Die Standardabweichung $\\sigma$ wird <strong>größer</strong>.`)
                ].join('')
            };
        }
        // type === 2
        const cfg = pickFresh('t3_s2', [
            { c: 2, d: 4, k: 3, shift: 4 },
            { c: 3, d: 6, k: 2, shift: -1 },
            { c: 5, d: 4, k: 4, shift: -5 }
        ]);
        const sigX = cfg.d / 2;
        const targetE = cfg.k * cfg.c + cfg.shift;
        const targetSig = cfg.k * sigX;
        return {
            num: 3, part: 'A',
            title: 'Lineare Transformation Y = kX + d bestimmen (LK, ohne TR)',
            category: 'Stochastik', points: 11,
            formulas: ['erwartungswert_tabelle'],
            prompt: `
                <p>Die Zufallsgröße $X$ nimmt die Werte $${cfg.c - cfg.d}$, $${cfg.c}$ und $${cfg.c + cfg.d}$ mit den Wahrscheinlichkeiten $\\frac{1}{8}$, $\\frac{3}{4}$ und $\\frac{1}{8}$ an.</p>
                <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                    <li>Berechne $E(X)$ und $\\sigma_X$ ohne Taschenrechner.</li>
                    <li>Durch eine lineare Umrechnung $Y = k \\cdot X + d$ (mit $k > 0$) soll eine neue Zufallsgröße mit $E(Y) = ${targetE}$ und $\\sigma_Y = ${targetSig}$ entstehen. Bestimme $k$ und $d$.</li>
                    <li>Gib die neue Varianz $\\operatorname{Var}(Y)$ an.</li>
                </ol>
            `,
            solution: [
                solStep('a) Kennwerte von $X$', [
                    `Wegen Symmetrie um $${cfg.c}$ gilt $E(X) = ${cfg.c}$.`,
                    `Varianz: $\\operatorname{Var}(X) = (-${cfg.d})^2 \\cdot \\frac{1}{8} + 0 + ${cfg.d}^2 \\cdot \\frac{1}{8} = ${cfg.d * cfg.d} \\cdot \\frac{1}{4} = ${sigX * sigX}$`,
                    `Standardabweichung: $\\sigma_X = \\sqrt{${sigX * sigX}} = ${sigX}$`
                ], `Ergebnis: $E(X) = ${cfg.c}$ und $\\sigma_X = ${sigX}$.`),
                solStep('b) Parameter $k$ und $d$ bestimmen', [
                    `1. Schritt ($k$ über $\\sigma_Y$): Da eine Verschiebung $+ d$ die Streuung nicht ändert, gilt $\\sigma_Y = k \\cdot \\sigma_X$ (für $k > 0$).`,
                    `Einsetzen: $${targetSig} = k \\cdot ${sigX} \\quad | : ${sigX} \\implies k = ${cfg.k}$`,
                    `2. Schritt ($d$ über $E(Y)$): Es gilt $E(Y) = k \\cdot E(X) + d$.`,
                    `Einsetzen: $${targetE} = ${cfg.k} \\cdot ${cfg.c} + d \\iff ${targetE} = ${cfg.k * cfg.c} + d \\quad | - ${cfg.k * cfg.c} \\implies d = ${cfg.shift}$`
                ], `Ergebnis: $k = ${cfg.k}$ und $d = ${cfg.shift}$ (also $Y = ${cfg.k}X ${signedConst(cfg.shift, 0)}$).`),
                solStep('c) Neue Varianz $\\operatorname{Var}(Y)$', [
                    `Zusammenhang nutzen: $\\operatorname{Var}(Y) = \\sigma_Y^2 = ${targetSig}^2 = ${targetSig * targetSig}$`
                ], `Ergebnis: $\\operatorname{Var}(Y) = ${targetSig * targetSig}$.`)
            ].join('')
        };
    };

    // -------------------------------------------------------------------------
    // AUFGABE 4 (Teil A · OHNE TR): Faires Spiel beurteilen & fair gestalten
    // -------------------------------------------------------------------------
    MT.TASK_GENERATORS[4] = (diff) => {
        if (diff === 'einfach') {
            const type = pickFresh('t4_e_type', [0, 1, 2]);
            if (type === 0) {
                const cfg = pickFresh('t4_e0', [
                    { ctx: 'Glücksrad-Spiel', einsatz: 2, x: [0, 2, 6], p: [[1, 2], [1, 4], [1, 4]] },
                    { ctx: 'Losbude-Spiel', einsatz: 3, x: [0, 2, 10], p: [[1, 2], [1, 4], [1, 4]] },
                    { ctx: 'Urnen-Spiel', einsatz: 3, x: [0, 3, 6], p: [[1, 2], [1, 4], [1, 4]] },
                    { ctx: 'Würfel-Spiel', einsatz: 2, x: [0, 3, 6], p: [[1, 2], [1, 3], [1, 6]] }
                ]);
                const { ctx, einsatz, x, p } = cfg;
                const g = x.map(v => v - einsatz);
                const expX = x.reduce((acc, v, i) => acc + v * (p[i][0] / p[i][1]), 0);
                const netExp = expX - einsatz;
                const isFair = Math.abs(netExp) < 1e-9;
                const gTerms = g.map((gv, i) => `(${gv}) \\cdot ${fracLatex(p[i][0], p[i][1])}`).join(' + ');
                const gProducts = g.map((gv, i) => fmtDE(gv * (p[i][0] / p[i][1]), 2)).join(' + ').replace(/\+ -/g, '- ');
                return {
                    num: 4, part: 'A',
                    title: 'Auszahlungstabelle in Reingewinn umrechnen & Fairness prüfen (ohne TR)',
                    category: 'Stochastik', points: 8,
                    formulas: ['faires_spiel', 'erwartungswert_tabelle'],
                    prompt: `
                        <p>Bei einem ${ctx} beträgt der Einsatz $${einsatz}\\text{ €}$. Die Tabelle zeigt die <strong>Auszahlung</strong> $X$ in Euro:</p>
                        <div class="my-3 overflow-x-auto">
                            <table class="w-full max-w-md border-collapse text-center text-sm">
                                <tr class="bg-slate-100 dark:bg-slate-800"><th class="border border-slate-300 dark:border-slate-700 p-2">$x_i$ (€)</th>${x.map(v => `<td class="border border-slate-300 dark:border-slate-700 p-2">$${v}$</td>`).join('')}</tr>
                                <tr><th class="border border-slate-300 dark:border-slate-700 p-2">$P(X = x_i)$</th>${p.map(([n, d]) => `<td class="border border-slate-300 dark:border-slate-700 p-2">$${fracLatex(n, d)}$</td>`).join('')}</tr>
                            </table>
                        </div>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                            <li>Gib die möglichen Werte für den <strong>Reingewinn</strong> $G = X - ${einsatz}$ an.</li>
                            <li>Berechne den erwarteten Reingewinn $E(G)$.</li>
                            <li>Beurteile begründet, ob das Spiel fair ist.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Reingewinn $G = X - \\text{Einsatz}$ berechnen', [
                            ...x.map((v, i) => `$g_${i + 1} = ${v} - ${einsatz} = ${g[i]}\\text{ €}$`)
                        ], `Mögliche Reingewinne: $${g.join('\\text{ €}, \\; ')}\\text{ €}$.`),
                        solStep('b) Erwarteten Reingewinn $E(G)$ berechnen', [
                            `Formel: $E(G) = \\sum g_i \\cdot P(G = g_i)$`,
                            `Werte einsetzen: $E(G) = ${gTerms}$`,
                            `Einzelprodukte ausrechnen: $E(G) = ${gProducts} = ${fmtDE(netExp, 2)}\\text{ €}$`
                        ], `Ergebnis: $E(G) = ${fmtDE(netExp, 2)}\\text{ €}$ (Kontrolle: $E(X) = ${fmtDE(expX, 2)}\\text{ €} \\implies ${fmtDE(expX, 2)} - ${einsatz} = ${fmtDE(netExp, 2)}\\text{ €}$).`),
                        solStep('c) Fairness beurteilen', [
                            `Ein Spiel ist genau dann fair, wenn $E(G) = 0\\text{ €}$ gilt.`
                        ], isFair
                            ? 'Da $E(G) = 0\\text{ €}$, ist das Spiel <strong>fair</strong>.'
                            : (netExp < 0
                                ? `Da $E(G) = ${fmtDE(netExp, 2)}\\text{ €} < 0$, ist das Spiel <strong>nicht fair</strong> (Vorteil für den Betreiber).`
                                : `Da $E(G) = ${fmtDE(netExp, 2)}\\text{ €} > 0$, ist das Spiel <strong>nicht fair</strong> (Vorteil für den Spieler).`))
                    ].join('')
                };
            }
            if (type === 1) {
                const cfg = pickFresh('t4_e1', [
                    { g: [-2, 1, 5], p: [[1, 2], [1, 4], [1, 4]], exp: 0.5 },
                    { g: [-3, 0, 6], p: [[1, 2], [1, 4], [1, 4]], exp: 0 },
                    { g: [-4, 0, 6], p: [[1, 2], [1, 4], [1, 4]], exp: -0.5 }
                ]);
                const isFair = cfg.exp === 0;
                const gTerms = cfg.g.map((v, i) => `(${v}) \\cdot ${fracLatex(cfg.p[i][0], cfg.p[i][1])}`).join(' + ');
                const gProds = cfg.g.map((v, i) => fracLatex(v * cfg.p[i][0], cfg.p[i][1])).join(' + ').replace(/\+ -/g, '- ');
                return {
                    num: 4, part: 'A',
                    title: 'Reingewinn-Tabelle direkt auswerten & Fairness beurteilen (ohne TR)',
                    category: 'Stochastik', points: 8,
                    formulas: ['faires_spiel', 'erwartungswert_tabelle'],
                    prompt: `
                        <p>Für ein Glücksspiel ist direkt die Verteilung des <strong>Reingewinns</strong> $G$ (in Euro) aus Sicht des Spielers gegeben:</p>
                        <div class="my-3 overflow-x-auto">
                            <table class="w-full max-w-md border-collapse text-center text-sm">
                                <tr class="bg-slate-100 dark:bg-slate-800"><th class="border border-slate-300 dark:border-slate-700 p-2">$g_i$ (€)</th>${cfg.g.map(v => `<td class="border border-slate-300 dark:border-slate-700 p-2">$${v}$</td>`).join('')}</tr>
                                <tr><th class="border border-slate-300 dark:border-slate-700 p-2">$P(G = g_i)$</th>${cfg.p.map(([n, d]) => `<td class="border border-slate-300 dark:border-slate-700 p-2">$${fracLatex(n, d)}$</td>`).join('')}</tr>
                            </table>
                        </div>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                            <li>Berechne $E(G)$ ohne Taschenrechner.</li>
                            <li>Entscheide, ob das Spiel fair, für den Spieler günstig oder für den Betreiber günstig ist.</li>
                            <li>Um wie viel Euro müsste der Einsatz angepasst werden, damit das Spiel exakt fair ist?</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Erwarteten Reingewinn $E(G)$ berechnen', [
                            `Einsetzen: $E(G) = ${gTerms}$`,
                            `Vereinfachen: $E(G) = ${gProds} = ${fmtDE(cfg.exp, 2)}\\text{ €}$`
                        ], `Ergebnis: $E(G) = ${fmtDE(cfg.exp, 2)}\\text{ €}$.`),
                        solStep('b) Beurteilung', [
                            `Vergleich von $E(G)$ mit $0\\text{ €}$:`
                        ], isFair
                            ? 'Das Spiel ist <strong>fair</strong> ($E(G) = 0\\text{ €}$).'
                            : (cfg.exp > 0 ? 'Das Spiel ist günstig für den <strong>Spieler</strong> ($E(G) > 0$).' : 'Das Spiel ist günstig für den <strong>Betreiber</strong> ($E(G) < 0$).')),
                        solStep('c) Einsatzanpassung für ein faires Spiel', [
                            `Soll $E(G_{\\text{neu}}) = 0$ werden, muss die Differenz von $|E(G)| = ${fmtDE(Math.abs(cfg.exp), 2)}\\text{ €}$ über den Einsatz ausgeglichen werden.`
                        ], isFair
                            ? 'Keine Anpassung nötig – das Spiel ist bereits fair.'
                            : (cfg.exp > 0
                                ? `Der Einsatz müsste um $${fmtDE(cfg.exp, 2)}\\text{ €}$ <strong>erhöht</strong> werden.`
                                : `Der Einsatz müsste um $${fmtDE(-cfg.exp, 2)}\\text{ €}$ <strong>gesenkt</strong> werden.`))
                    ].join('')
                };
            }
            // type === 2
            const cfg = pickFresh('t4_e2', [
                { fields: 8, einsatz: 2, f1: 4, f2: 3, w2: 2, f3: 1, w3: 10 },
                { fields: 6, einsatz: 3, f1: 3, f2: 2, w2: 3, f3: 1, w3: 6 },
                { fields: 10, einsatz: 2, f1: 5, f2: 4, w2: 2, f3: 1, w3: 12 }
            ]);
            const expX = (cfg.w2 * cfg.f2 + cfg.w3 * cfg.f3) / cfg.fields;
            const verdict = Math.abs(expX - cfg.einsatz) < 1e-9
                ? 'Da $E(X) = \\text{Einsatz}$, ist das Spiel <strong>fair</strong>.'
                : (expX < cfg.einsatz
                    ? 'Da $E(X) < \\text{Einsatz}$, ist das Spiel <strong>nicht fair</strong> (Vorteil Betreiber).'
                    : 'Da $E(X) > \\text{Einsatz}$, ist das Spiel <strong>nicht fair</strong> (Vorteil Spieler).');
            return {
                num: 4, part: 'A',
                title: 'Glücksrad-Regeln aus Text prüfen (ohne TR)',
                category: 'Stochastik', points: 8,
                formulas: ['faires_spiel', 'erwartungswert_tabelle'],
                prompt: `
                    <p>Ein Glücksrad hat ${cfg.fields} gleich große Sektoren. Ein Spiel kostet $${cfg.einsatz}\\text{ €}$ Einsatz:</p>
                    <ul class="list-disc pl-5 space-y-1 my-2">
                        <li>${cfg.f1} Felder sind Nieten ($0\\text{ €}$ Auszahlung).</li>
                        <li>${cfg.f2} Felder zahlen $${cfg.w2}\\text{ €}$ aus.</li>
                        <li>${cfg.f3} Feld zahlt den Hauptgewinn von $${cfg.w3}\\text{ €}$ aus.</li>
                    </ul>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                        <li>Berechne die erwartete Auszahlung $E(X)$.</li>
                        <li>Vergleiche $E(X)$ mit dem Einsatz und beurteile, ob das Spiel fair ist.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Erwartete Auszahlung $E(X)$', [
                        `Wahrscheinlichkeiten aus den ${cfg.fields} Sektoren: $P(0) = \\frac{${cfg.f1}}{${cfg.fields}}$, $P(${cfg.w2}) = \\frac{${cfg.f2}}{${cfg.fields}}$, $P(${cfg.w3}) = \\frac{${cfg.f3}}{${cfg.fields}}$.`,
                        `Einsetzen: $E(X) = 0 \\cdot \\frac{${cfg.f1}}{${cfg.fields}} + ${cfg.w2} \\cdot \\frac{${cfg.f2}}{${cfg.fields}} + ${cfg.w3} \\cdot \\frac{${cfg.f3}}{${cfg.fields}}$`,
                        `Zusammenfassen: $E(X) = \\frac{${cfg.w2 * cfg.f2} + ${cfg.w3 * cfg.f3}}{${cfg.fields}} = \\frac{${cfg.w2 * cfg.f2 + cfg.w3 * cfg.f3}}{${cfg.fields}} = ${fmtDE(expX, 2)}\\text{ €}$`
                    ], `Ergebnis: $E(X) = ${fmtDE(expX, 2)}\\text{ €}$.`),
                    solStep(`b) Vergleich mit Einsatz ($${cfg.einsatz}\\text{ €}$)`, [
                        `Fairness-Kriterium: Ein Spiel ist fair, wenn $E(X) = \\text{Einsatz}$ (bzw. $E(G) = E(X) - \\text{Einsatz} = 0$).`,
                        `Hier: $E(X) = ${fmtDE(expX, 2)}\\text{ €}$ gegenüber $\\text{Einsatz} = ${cfg.einsatz}\\text{ €}$.`
                    ], verdict)
                ].join('')
            };
        }

        if (diff === 'mittel') {
            const type = pickFresh('t4_m_type', [0, 1, 2]);
            if (type === 0) {
                const cfg = pickFresh('t4_m0', [
                    { einsatz: 3, midWin: 2, aAlt: 8, desc: 'Ein fairer sechsseitiger Würfel wird einmal geworfen', e1: 'Bei 1, 2 oder 3', e2: 'Bei 4 oder 5', e3: 'Bei einer 6', p: [[1, 2], [1, 3], [1, 6]] },
                    { einsatz: 2, midWin: 2, aAlt: 14, desc: 'Ein Glücksrad mit 8 gleich großen Sektoren wird gedreht', e1: 'Auf 4 weißen Feldern', e2: 'Auf 3 grünen Feldern', e3: 'Auf 1 goldenen Feld', p: [[1, 2], [3, 8], [1, 8]] },
                    { einsatz: 3, midWin: 4, aAlt: 10, desc: 'Aus einer Urne mit 4 schwarzen, 2 weißen und 2 roten Kugeln wird 1 Kugel gezogen', e1: 'Bei schwarz', e2: 'Bei weiß', e3: 'Bei rot', p: [[1, 2], [1, 4], [1, 4]] }
                ]);
                const midNum = cfg.midWin * cfg.p[1][0], midDen = cfg.p[1][1];
                const midContrib = midNum / midDen;
                const diffNum = cfg.einsatz * midDen - midNum;
                const aFair = Math.round((cfg.einsatz - midContrib) * (cfg.p[2][1] / cfg.p[2][0]));
                const eFairAlt = midContrib + cfg.aAlt * (cfg.p[2][0] / cfg.p[2][1]);
                return {
                    num: 4, part: 'A',
                    title: 'Hauptgewinn a oder Einsatz e fair gestalten (ohne TR)',
                    category: 'Stochastik', points: 10,
                    formulas: ['faires_spiel', 'erwartungswert_tabelle'],
                    prompt: `
                        <p>${cfg.desc}. Der Einsatz beträgt $${cfg.einsatz}\\text{ €}$:</p>
                        <ul class="list-disc pl-5 space-y-1 my-2">
                            <li>${cfg.e1}: $0\\text{ €}$ Auszahlung</li>
                            <li>${cfg.e2}: $${cfg.midWin}\\text{ €}$ Auszahlung</li>
                            <li>${cfg.e3}: Hauptgewinn von $a\\text{ €}$</li>
                        </ul>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                            <li>Bestimme $a$ so, dass das Spiel fair ist.</li>
                            <li>Wie hoch müsste stattdessen der Einsatz $e$ bei einem Hauptgewinn von $a = ${cfg.aAlt}\\text{ €}$ sein?</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Fairen Hauptgewinn $a$ bestimmen', [
                            `Fairness-Bedingung: $E(X) = \\text{Einsatz} = ${cfg.einsatz}\\text{ €}$`,
                            `Gleichung aufstellen: $0 \\cdot ${fracLatex(cfg.p[0][0], cfg.p[0][1])} + ${cfg.midWin} \\cdot ${fracLatex(cfg.p[1][0], cfg.p[1][1])} + a \\cdot ${fracLatex(cfg.p[2][0], cfg.p[2][1])} = ${cfg.einsatz}$`,
                            `Bekannten Teil zusammenfassen: $${fracLatex(midNum, midDen)} + ${fracLatex(cfg.p[2][0], cfg.p[2][1])}a = ${cfg.einsatz} \\quad | - ${fracLatex(midNum, midDen)}$`,
                            `Nach $a$ auflösen: $${fracLatex(cfg.p[2][0], cfg.p[2][1])}a = ${fracLatex(diffNum, midDen)} \\quad | \\cdot ${cfg.p[2][1]}$`
                        ], `Ergebnis: Der Hauptgewinn muss $a = ${aFair}\\text{ €}$ betragen.`),
                        solStep(`b) Fairer Einsatz $e$ bei $a = ${cfg.aAlt}\\text{ €}$`, [
                            `Für ein faires Spiel gilt $e = E(X)$.`,
                            `Einsetzen: $e = ${cfg.midWin} \\cdot ${fracLatex(cfg.p[1][0], cfg.p[1][1])} + ${cfg.aAlt} \\cdot ${fracLatex(cfg.p[2][0], cfg.p[2][1])} = ${fracLatex(midNum, midDen)} + ${fracLatex(cfg.aAlt * cfg.p[2][0], cfg.p[2][1])} = ${fmtDE(eFairAlt, 2)}\\text{ €}$`
                        ], `Ergebnis: Der faire Einsatz beträgt $e = ${fmtDE(eFairAlt, 2)}\\text{ €}$.`)
                    ].join('')
                };
            }
            if (type === 1) {
                const cfg = pickFresh('t4_m1', [
                    { x: [0, 3, 9], p: [[1, 2], [1, 3], [1, 6]], eFair: 2.5, nGames: 200 },
                    { x: [0, 4, 8], p: [[1, 2], [1, 4], [1, 4]], eFair: 3, nGames: 100 },
                    { x: [0, 2, 12], p: [[1, 2], [1, 4], [1, 4]], eFair: 3.5, nGames: 200 }
                ]);
                const eHigh = cfg.eFair + 0.5;
                const totalLoss = 0.5 * cfg.nGames;
                const terms = cfg.x.map((v, i) => `${v} \\cdot ${fracLatex(cfg.p[i][0], cfg.p[i][1])}`).join(' + ');
                const prods = cfg.x.map((v, i) => fmtDE(v * (cfg.p[i][0] / cfg.p[i][1]), 2)).join(' + ');
                return {
                    num: 4, part: 'A',
                    title: 'Fairen Einsatz bestimmen & Langzeit-Gewinn berechnen (ohne TR)',
                    category: 'Stochastik', points: 10,
                    formulas: ['faires_spiel', 'erwartungswert_tabelle'],
                    prompt: `
                        <p>Bei einem Spiel gelten folgende Auszahlungen $X$:</p>
                        <div class="my-3 overflow-x-auto">
                            <table class="w-full max-w-md border-collapse text-center text-sm">
                                <tr class="bg-slate-100 dark:bg-slate-800"><th class="border border-slate-300 dark:border-slate-700 p-2">$x_i$ (€)</th>${cfg.x.map(v => `<td class="border border-slate-300 dark:border-slate-700 p-2">$${v}$</td>`).join('')}</tr>
                                <tr><th class="border border-slate-300 dark:border-slate-700 p-2">$P(X = x_i)$</th>${cfg.p.map(([n, d]) => `<td class="border border-slate-300 dark:border-slate-700 p-2">$${fracLatex(n, d)}$</td>`).join('')}</tr>
                            </table>
                        </div>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                            <li>Bestimme den Einsatz $e$, bei dem das Spiel fair ist.</li>
                            <li>Der Betreiber legt den Einsatz auf $${fmtDE(eHigh, 2)}\\text{ €}$ fest. Welchen Gesamtgewinn darf der Betreiber bei $${cfg.nGames}$ Spielen im Erwartungswert erwarten?</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Fairen Einsatz $e$ bestimmen', [
                            `Fairness-Bedingung: $e = E(X)$`,
                            `Berechnung: $E(X) = ${terms} = ${prods} = ${fmtDE(cfg.eFair, 2)}\\text{ €}$`
                        ], `Ergebnis: Der faire Einsatz beträgt $e = ${fmtDE(cfg.eFair, 2)}\\text{ €}$.`),
                        solStep(`b) Erwarteter Gesamtgewinn bei $${cfg.nGames}$ Spielen`, [
                            `Überschuss des Betreibers pro Spiel: $\\text{Einsatz} - E(X) = ${fmtDE(eHigh, 2)}\\text{ €} - ${fmtDE(cfg.eFair, 2)}\\text{ €} = 0{,}50\\text{ €}$`,
                            `Hochrechnen auf $${cfg.nGames}$ Spiele: $${cfg.nGames} \\cdot 0{,}50\\text{ €} = ${totalLoss}\\text{ €}$`
                        ], `Ergebnis: Der Betreiber erwartet einen Gesamtgewinn von $${totalLoss}\\text{ €}$.`)
                    ].join('')
                };
            }
            // type === 2
            const cfg = pickFresh('t4_m2', [
                { eA: 2, pA: [1, 4], wA: 8, eB: 3, pB: [1, 4], wB: 10 },
                { eA: 3, pA: [1, 5], wA: 12, eB: 2, pB: [1, 4], wB: 8 },
                { eA: 2, pA: [1, 6], wA: 15, eB: 4, pB: [1, 2], wB: 8 }
            ]);
            const expXA = cfg.wA * (cfg.pA[0] / cfg.pA[1]);
            const expXB = cfg.wB * (cfg.pB[0] / cfg.pB[1]);
            const expGA = expXA - cfg.eA;
            const expGB = expXB - cfg.eB;
            const better = expGA > expGB ? 'Spiel A' : (expGB > expGA ? 'Spiel B' : 'Beide gleich');
            return {
                num: 4, part: 'A',
                title: 'Zwei Glücksspiele vergleichen (ohne TR)',
                category: 'Stochastik', points: 10,
                formulas: ['faires_spiel', 'erwartungswert_tabelle'],
                prompt: `
                    <p>Auf einem Jahrmarkt stehen zwei Spiele zur Auswahl (bei Niete gibt es $0\\text{ €}$):</p>
                    <ul class="list-disc pl-5 space-y-1 my-2">
                        <li><strong>Spiel A:</strong> Einsatz $${cfg.eA}\\text{ €}$, Gewinnwahrscheinlichkeit $${fracLatex(cfg.pA[0], cfg.pA[1])}$, Auszahlung $${cfg.wA}\\text{ €}$.</li>
                        <li><strong>Spiel B:</strong> Einsatz $${cfg.eB}\\text{ €}$, Gewinnwahrscheinlichkeit $${fracLatex(cfg.pB[0], cfg.pB[1])}$, Auszahlung $${cfg.wB}\\text{ €}$.</li>
                    </ul>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                        <li>Berechne für beide Spiele den erwarteten Reingewinn $E(G_A)$ und $E(G_B)$.</li>
                        <li>Prüfe, ob eines der Spiele fair ist, und begründe, welches Spiel für den Spieler vorteilhafter ist.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Erwartete Reingewinne $E(G_A)$ und $E(G_B)$', [
                        `Formel: $E(G) = E(\\text{Auszahlung}) - \\text{Einsatz}$`,
                        `Spiel A: $E(G_A) = ${cfg.wA} \\cdot ${fracLatex(cfg.pA[0], cfg.pA[1])} - ${cfg.eA} = ${fmtDE(expXA, 2)} - ${cfg.eA} = ${fmtDE(expGA, 2)}\\text{ €}$`,
                        `Spiel B: $E(G_B) = ${cfg.wB} \\cdot ${fracLatex(cfg.pB[0], cfg.pB[1])} - ${cfg.eB} = ${fmtDE(expXB, 2)} - ${cfg.eB} = ${fmtDE(expGB, 2)}\\text{ €}$`
                    ], `Ergebnis: $E(G_A) = ${fmtDE(expGA, 2)}\\text{ €}$ und $E(G_B) = ${fmtDE(expGB, 2)}\\text{ €}$.`),
                    solStep('b) Fairness &amp; Vergleich', [
                        `${Math.abs(expGA) < 1e-9 ? 'Spiel A hat $E(G_A) = 0\\text{ €}$ und ist daher <strong>fair</strong>.' : (Math.abs(expGB) < 1e-9 ? 'Spiel B hat $E(G_B) = 0\\text{ €}$ und ist daher <strong>fair</strong>.' : 'Keines der beiden Spiele ist fair.')}`,
                        `Vergleich für den Spieler: Je größer $E(G)$, desto vorteilhafter ($${fmtDE(Math.max(expGA, expGB), 2)}\\text{ €} > ${fmtDE(Math.min(expGA, expGB), 2)}\\text{ €}$).`
                    ], `Vorteilhafter für den Spieler: <strong>${better}</strong>.`)
                ].join('')
            };
        }

        // Schwer (LK, ohne TR)
        const type = pickFresh('t4_s_type', [0, 1, 2]);
        if (type === 0) {
            const cfg = pickFresh('t4_s0', [
                { intro: 'Auf einem Schulfest kostet ein Spiel $2\\text{ €}$ Einsatz (2 faire Münzen):', items: ['0× Kopf: $0\\text{ €}$', '1× Kopf: $1\\text{ €}$', '2× Kopf: $a\\text{ €}$'], probs: [[1, 4], [1, 2], [1, 4]], midWin: 1, einsatz: 2, aFair: 6, games: 100, profit: 25, aProfit: 5 },
                { intro: 'Auf einem Sommerfest kostet ein Spiel $3\\text{ €}$ Einsatz (2 faire Münzen):', items: ['0× Zahl: $0\\text{ €}$', '1× Zahl: $2\\text{ €}$', '2× Zahl: $a\\text{ €}$'], probs: [[1, 4], [1, 2], [1, 4]], midWin: 2, einsatz: 3, aFair: 8, games: 100, profit: 50, aProfit: 6 },
                { intro: 'Ein Glücksrad mit 8 gleich großen Feldern kostet $2\\text{ €}$ Einsatz (4× Niete, 3× Klein, 1× Haupt):', items: ['Niete: $0\\text{ €}$', 'Kleingewinn: $2\\text{ €}$', 'Hauptgewinn: $a\\text{ €}$'], probs: [[1, 2], [3, 8], [1, 8]], midWin: 2, einsatz: 2, aFair: 10, games: 80, profit: 20, aProfit: 8 }
            ]);
            const midContrib = cfg.midWin * (cfg.probs[1][0] / cfg.probs[1][1]);
            const profitPerGame = cfg.profit / cfg.games;
            const targetEX = cfg.einsatz - profitPerGame;
            return {
                num: 4, part: 'A',
                title: 'Faires Spiel & Überschussplanung des Veranstalters (LK, ohne TR)',
                category: 'Stochastik', points: 11,
                formulas: ['faires_spiel', 'erwartungswert_tabelle'],
                prompt: `
                    <p>${cfg.intro}</p>
                    <ul class="list-disc pl-5 space-y-1 my-2">${cfg.items.map(it => `<li>${it}</li>`).join('')}</ul>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                        <li>Bestimme $a$ so, dass das Spiel fair ist.</li>
                        <li>Der Veranstalter möchte bei $${cfg.games}$ Spielen im Erwartungswert genau $${cfg.profit}\\text{ €}$ Überschuss einnehmen. Auf welchen Betrag muss $a$ gesenkt werden?</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Faires $a$ bestimmen', [
                        `Wahrscheinlichkeiten: $${fracLatex(cfg.probs[0][0], cfg.probs[0][1])}$, $${fracLatex(cfg.probs[1][0], cfg.probs[1][1])}$, $${fracLatex(cfg.probs[2][0], cfg.probs[2][1])}$.`,
                        `Gleichung $E(X) = ${cfg.einsatz}$: $0 + ${cfg.midWin} \\cdot ${fracLatex(cfg.probs[1][0], cfg.probs[1][1])} + a \\cdot ${fracLatex(cfg.probs[2][0], cfg.probs[2][1])} = ${cfg.einsatz}$`,
                        `Vereinfachen: $${fmtDE(midContrib, 2)} + ${fracLatex(cfg.probs[2][0], cfg.probs[2][1])}a = ${cfg.einsatz} \\implies ${fracLatex(cfg.probs[2][0], cfg.probs[2][1])}a = ${fmtDE(cfg.einsatz - midContrib, 2)} \\quad | \\cdot ${cfg.probs[2][1]}$`
                    ], `Ergebnis: $a = ${cfg.aFair}\\text{ €}$.`),
                    solStep('b) Überschussplanung des Veranstalters', [
                        `Benötigter Überschuss pro Spiel: $\\frac{${cfg.profit}\\text{ €}}{${cfg.games}} = ${fmtDE(profitPerGame, 2)}\\text{ €}$`,
                        `Neue Ziel-Auszahlung pro Spiel: $E(X) = ${cfg.einsatz}\\text{ €} - ${fmtDE(profitPerGame, 2)}\\text{ €} = ${fmtDE(targetEX, 2)}\\text{ €}$`,
                        `Gleichung lösen: $${fmtDE(midContrib, 2)} + ${fracLatex(cfg.probs[2][0], cfg.probs[2][1])}a = ${fmtDE(targetEX, 2)} \\implies ${fracLatex(cfg.probs[2][0], cfg.probs[2][1])}a = ${fmtDE(targetEX - midContrib, 2)} \\quad | \\cdot ${cfg.probs[2][1]}$`
                    ], `Ergebnis: $a$ muss auf $${cfg.aProfit}\\text{ €}$ gesenkt werden.`)
                ].join('')
            };
        }
        if (type === 1) {
            const cfg = pickFresh('t4_s1', [
                { N: 8, einsatz: 2, win: 8, kFair: 2 },
                { N: 12, einsatz: 3, win: 9, kFair: 4 },
                { N: 10, einsatz: 2, win: 10, kFair: 2 },
                { N: 12, einsatz: 2, win: 8, kFair: 3 }
            ]);
            const newEX = ((cfg.kFair - 1) * cfg.win) / cfg.N;
            const newExp = newEX - cfg.einsatz;
            return {
                num: 4, part: 'A',
                title: 'Anzahl der Gewinnfelder k für Fairness bestimmen (LK, ohne TR)',
                category: 'Stochastik', points: 11,
                formulas: ['faires_spiel', 'erwartungswert_tabelle'],
                prompt: `
                    <p>Ein Glücksrad besteht aus $${cfg.N}$ gleich großen Sektoren. Der Einsatz beträgt $${cfg.einsatz}\\text{ €}$. Genau $k$ Sektoren sind Gewinnfelder mit $${cfg.win}\\text{ €}$ Auszahlung, die übrigen $${cfg.N} - k$ Felder sind Nieten ($0\\text{ €}$).</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Stelle $E(X)$ in Abhängigkeit von $k$ auf und bestimme $k$ so, dass das Spiel fair ist.</li>
                        <li>Angenommen, ein Gewinnfeld wird gestrichen (es gibt nur noch $${cfg.kFair - 1}$ Gewinnfelder). Berechne den neuen erwarteten Reingewinn $E(G)$ des Spielers.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) $E(X)$ in Abhängigkeit von $k$ &amp; faires $k$', [
                        `Gewinnwahrscheinlichkeit: $\\frac{k}{${cfg.N}}$, Nietenwahrscheinlichkeit: $\\frac{${cfg.N} - k}{${cfg.N}}$.`,
                        `$E(X) = \\frac{k}{${cfg.N}} \\cdot ${cfg.win} + \\frac{${cfg.N} - k}{${cfg.N}} \\cdot 0 = \\frac{${cfg.win}k}{${cfg.N}}$`,
                        `Fairness-Bedingung $E(X) = ${cfg.einsatz}$: $\\frac{${cfg.win}k}{${cfg.N}} = ${cfg.einsatz} \\quad | \\cdot ${cfg.N} \\implies ${cfg.win}k = ${cfg.einsatz * cfg.N} \\quad | : ${cfg.win}$`
                    ], `Ergebnis: Es werden $k = ${cfg.kFair}$ Gewinnfelder benötigt.`),
                    solStep(`b) Neuer Reingewinn bei $${cfg.kFair - 1}$ Gewinnfeldern`, [
                        `Neue erwartete Auszahlung: $E(X_{\\text{neu}}) = \\frac{${cfg.kFair - 1}}{${cfg.N}} \\cdot ${cfg.win} = ${fracLatex((cfg.kFair - 1) * cfg.win, cfg.N)} = ${fmtDE(newEX, 2)}\\text{ €}$`,
                        `Reingewinn: $E(G) = E(X_{\\text{neu}}) - \\text{Einsatz} = ${fmtDE(newEX, 2)}\\text{ €} - ${cfg.einsatz}\\text{ €} = ${fmtDE(newExp, 2)}\\text{ €}$`
                    ], `Ergebnis: $E(G) = ${fmtDE(newExp, 2)}\\text{ €}$ (Verlust für den Spieler).`)
                ].join('')
            };
        }
        // type === 2
        const cfg = pickFresh('t4_s2', [
            { einsatz: 2, pFree: [1, 2], pWin: [1, 6], aFair: 6, newE: 3 },
            { einsatz: 4, pFree: [1, 4], pWin: [1, 4], aFair: 12, newE: 5 },
            { einsatz: 3, pFree: [1, 3], pWin: [1, 6], aFair: 12, newE: 4 }
        ]);
        const freeVal = cfg.einsatz * (cfg.pFree[0] / cfg.pFree[1]);
        const winVal = cfg.aFair * (cfg.pWin[0] / cfg.pWin[1]);
        return {
            num: 4, part: 'A',
            title: 'Spiel mit „Einsatz zurück“-Feld & Regeländerung (LK, ohne TR)',
            category: 'Stochastik', points: 11,
            formulas: ['faires_spiel', 'erwartungswert_tabelle'],
            prompt: `
                <p>Ein Spiel kostet $${cfg.einsatz}\\text{ €}$ Einsatz. Mit Wahrscheinlichkeit $${fracLatex(cfg.pFree[0], cfg.pFree[1])}$ erhält man seinen Einsatz zurück (Auszahlung $${cfg.einsatz}\\text{ €}$), mit Wahrscheinlichkeit $${fracLatex(cfg.pWin[0], cfg.pWin[1])}$ gewinnt man den Hauptgewinn $a\\text{ €}$, und sonst $0\\text{ €}$.</p>
                <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                    <li>Bestimme $a$ so, dass das Spiel fair ist.</li>
                    <li>Die Regel wird geändert: Das „Einsatz zurück“-Feld zahlt ab sofort den <strong>doppelten</strong> Betrag ($${2 * cfg.einsatz}\\text{ €}$) aus, während $a = ${cfg.aFair}\\text{ €}$ gleich bleibt. Welcher neue Einsatz $e_{\\text{neu}}$ macht das geänderte Spiel fair?</li>
                </ol>
            `,
            solution: [
                solStep('a) Faires $a$ bestimmen', [
                    `Ansatz $E(X) = ${cfg.einsatz}$: $${cfg.einsatz} \\cdot ${fracLatex(cfg.pFree[0], cfg.pFree[1])} + a \\cdot ${fracLatex(cfg.pWin[0], cfg.pWin[1])} + 0 = ${cfg.einsatz}$`,
                    `Ausrechnen: $${fmtDE(freeVal, 2)} + ${fracLatex(cfg.pWin[0], cfg.pWin[1])}a = ${cfg.einsatz} \\quad | - ${fmtDE(freeVal, 2)}$`,
                    `Auflösen: $${fracLatex(cfg.pWin[0], cfg.pWin[1])}a = ${fmtDE(cfg.einsatz - freeVal, 2)} \\quad | \\cdot ${cfg.pWin[1]}$`
                ], `Ergebnis: $a = ${cfg.aFair}\\text{ €}$.`),
                solStep('b) Neuer fairer Einsatz $e_{\\text{neu}}$', [
                    `Neuer Erwartungswert der Auszahlung: $e_{\\text{neu}} = ${2 * cfg.einsatz} \\cdot ${fracLatex(cfg.pFree[0], cfg.pFree[1])} + ${cfg.aFair} \\cdot ${fracLatex(cfg.pWin[0], cfg.pWin[1])}$`,
                    `Beide Summanden berechnen: $${fmtDE(2 * freeVal, 2)} + ${fmtDE(winVal, 2)} = ${cfg.newE}\\text{ €}$`
                ], `Ergebnis: Der neue faire Einsatz beträgt $e_{\\text{neu}} = ${cfg.newE}\\text{ €}$.`)
            ].join('')
        };
    };

    // -------------------------------------------------------------------------
    // AUFGABE 5 (Teil A · OHNE TR): Kleine Bernoulli-Kette & Binomialkoeffizient
    // -------------------------------------------------------------------------
    MT.TASK_GENERATORS[5] = (diff) => {
        if (diff === 'einfach') {
            const type = pickFresh('t5_e_type', [0, 1, 2]);
            if (type === 0) {
                const cfg = pickFresh('t5_e0', [
                    { n: 4, k: 2, ctx: 'Eine faire Münze ($p = \\frac{1}{2}$) wird $n = 4$-mal geworfen.' },
                    { n: 5, k: 2, ctx: 'Eine faire Münze ($p = \\frac{1}{2}$) wird $n = 5$-mal geworfen.' },
                    { n: 4, k: 3, ctx: 'Bei 4 Richtig/Falsch-Fragen wird zufällig geraten ($p = \\frac{1}{2}$).' }
                ]);
                const coeff = nCr(cfg.n, cfg.k);
                const den = Math.pow(2, cfg.n);
                return {
                    num: 5, part: 'A',
                    title: 'Kleine Bernoulli-Kette mit p = 1/2 (ohne TR)',
                    category: 'Stochastik', points: 8,
                    formulas: ['bernoulli_klein'],
                    prompt: `
                        <p>${cfg.ctx} $X$ zählt die Anzahl der Treffer.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Berechne $\\binom{${cfg.n}}{${cfg.k}}$ und erkläre kurz seine Bedeutung für das Baumdiagramm.</li>
                            <li>Berechne $P(X = ${cfg.k})$ als gekürzten Bruch.</li>
                            <li>Berechne $P(X \\ge 1)$ über das Gegenereignis.</li>
                        </ol>
                    `,
                    solution: [
                        solStep(`a) Binomialkoeffizient $\\binom{${cfg.n}}{${cfg.k}}$`, [
                            `Formel: $\\binom{${cfg.n}}{${cfg.k}} = \\frac{${cfg.n}!}{${cfg.k}! \\cdot (${cfg.n} - ${cfg.k})!} = \\frac{${cfg.n}!}{${cfg.k}! \\cdot ${cfg.n - cfg.k}!} = ${coeff}$`,
                            `Bedeutung: Im ${cfg.n}-stufigen Baumdiagramm gibt es genau <strong>${coeff} Pfade</strong> mit exakt ${cfg.k} Treffern.`
                        ], `Ergebnis: $\\binom{${cfg.n}}{${cfg.k}} = ${coeff}$.`),
                        solStep(`b) $P(X = ${cfg.k})$ mit der Bernoulli-Formel`, [
                            `Formel: $P(X = ${cfg.k}) = \\binom{${cfg.n}}{${cfg.k}} \\cdot \\left(\\frac{1}{2}\\right)^{${cfg.k}} \\cdot \\left(\\frac{1}{2}\\right)^{${cfg.n - cfg.k}}$`,
                            `Potenzen zusammenfassen: $${coeff} \\cdot \\left(\\frac{1}{2}\\right)^{${cfg.n}} = ${coeff} \\cdot \\frac{1}{${den}} = \\frac{${coeff}}{${den}}$`
                        ], `Ergebnis (gekürzt): $P(X = ${cfg.k}) = ${fracLatex(coeff, den)}$.`),
                        solStep('c) $P(X \\ge 1)$ über das Gegenereignis', [
                            `Gegenereignis: $X = 0$ (kein einziger Treffer).`,
                            `$P(X = 0) = \\left(\\frac{1}{2}\\right)^{${cfg.n}} = \\frac{1}{${den}}$`,
                            `$P(X \\ge 1) = 1 - P(X = 0) = \\frac{${den}}{${den}} - \\frac{1}{${den}} = \\frac{${den - 1}}{${den}}$`
                        ], `Ergebnis: $P(X \\ge 1) = \\frac{${den - 1}}{${den}}$.`)
                    ].join('')
                };
            }
            if (type === 1) {
                const cfg = pickFresh('t5_e1', [
                    { n: 3, pN: 1, pD: 3 }, { n: 3, pN: 1, pD: 4 }, { n: 3, pN: 1, pD: 5 }
                ]);
                const qN = cfg.pD - cfg.pN;
                const den = Math.pow(cfg.pD, cfg.n);
                const num0 = Math.pow(qN, cfg.n);
                const num1 = cfg.n * cfg.pN * Math.pow(qN, cfg.n - 1);
                return {
                    num: 5, part: 'A',
                    title: 'Höchstens ein Treffer bei n = 3 Versuchen (ohne TR)',
                    category: 'Stochastik', points: 8,
                    formulas: ['bernoulli_klein'],
                    prompt: `
                        <p>Eine Zufallsgröße $X$ ist binomialverteilt mit $n = ${cfg.n}$ und $p = \\frac{${cfg.pN}}{${cfg.pD}}$.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Berechne $P(X = 0)$ und $P(X = 1)$ als Brüche.</li>
                            <li>Berechne damit die Wahrscheinlichkeit für <strong>höchstens einen Treffer</strong>, also $P(X \\le 1)$.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Einzelwahrscheinlichkeiten $P(X = 0)$ und $P(X = 1)$', [
                            `Gegenwahrscheinlichkeit: $1 - p = 1 - \\frac{${cfg.pN}}{${cfg.pD}} = \\frac{${qN}}{${cfg.pD}}$.`,
                            `$P(X = 0) = \\binom{3}{0} \\cdot \\left(\\frac{${cfg.pN}}{${cfg.pD}}\\right)^0 \\cdot \\left(\\frac{${qN}}{${cfg.pD}}\\right)^3 = 1 \\cdot 1 \\cdot \\frac{${num0}}{${den}} = \\frac{${num0}}{${den}}$`,
                            `$P(X = 1) = \\binom{3}{1} \\cdot \\left(\\frac{${cfg.pN}}{${cfg.pD}}\\right)^1 \\cdot \\left(\\frac{${qN}}{${cfg.pD}}\\right)^2 = 3 \\cdot \\frac{${cfg.pN}}{${cfg.pD}} \\cdot \\frac{${qN * qN}}{${cfg.pD * cfg.pD}} = \\frac{${num1}}{${den}}$`
                        ], `Ergebnis: $P(X = 0) = \\frac{${num0}}{${den}}$ und $P(X = 1) = \\frac{${num1}}{${den}}$.`),
                        solStep('b) Höchstens ein Treffer: $P(X \\le 1)$', [
                            `Addieren: $P(X \\le 1) = P(X = 0) + P(X = 1) = \\frac{${num0}}{${den}} + \\frac{${num1}}{${den}} = \\frac{${num0 + num1}}{${den}}$`
                        ], `Ergebnis (gekürzt): $P(X \\le 1) = ${fracLatex(num0 + num1, den)}$.`)
                    ].join('')
                };
            }
            // type === 2
            const cfg = pickFresh('t5_e2', [
                { b1: [5, 2], b2: [6, 2], n: 3, pN: 2, pD: 3 },
                { b1: [6, 3], b2: [5, 3], n: 3, pN: 3, pD: 4 },
                { b1: [7, 2], b2: [4, 2], n: 4, pN: 1, pD: 2 }
            ]);
            const den = Math.pow(cfg.pD, cfg.n);
            const numAll = Math.pow(cfg.pN, cfg.n);
            const expandBinom = (n, k) => {
                const top = Array.from({ length: k }, (_, i) => n - i).join(' \\cdot ');
                const bot = Array.from({ length: k }, (_, i) => k - i).join(' \\cdot ');
                return `\\frac{${top}}{${bot}} = ${nCr(n, k)}`;
            };
            return {
                num: 5, part: 'A',
                title: 'Binomialkoeffizienten & Gegenereignis „nicht alle Treffer“ (ohne TR)',
                category: 'Stochastik', points: 8,
                formulas: ['bernoulli_klein'],
                prompt: `
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                        <li>Berechne ohne Taschenrechner die Binomialkoeffizienten $\\binom{${cfg.b1[0]}}{${cfg.b1[1]}}$ und $\\binom{${cfg.b2[0]}}{${cfg.b2[1]}}$.</li>
                        <li>Eine Bernoulli-Kette hat die Parameter $n = ${cfg.n}$ und $p = \\frac{${cfg.pN}}{${cfg.pD}}$. Berechne $P(X = ${cfg.n})$ sowie $P(X \\le ${cfg.n - 1})$ über das Gegenereignis.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Binomialkoeffizienten kürzend berechnen', [
                        `$\\binom{${cfg.b1[0]}}{${cfg.b1[1]}} = ${expandBinom(cfg.b1[0], cfg.b1[1])}$`,
                        `$\\binom{${cfg.b2[0]}}{${cfg.b2[1]}} = ${expandBinom(cfg.b2[0], cfg.b2[1])}$`
                    ], `Ergebnis: $${nCr(cfg.b1[0], cfg.b1[1])}$ und $${nCr(cfg.b2[0], cfg.b2[1])}$.`),
                    solStep(`b) $P(X = ${cfg.n})$ und $P(X \\le ${cfg.n - 1})$`, [
                        `Alle $${cfg.n}$ Versuche sind Treffer (nur 1 Pfad): $P(X = ${cfg.n}) = \\left(\\frac{${cfg.pN}}{${cfg.pD}}\\right)^{${cfg.n}} = \\frac{${numAll}}{${den}}$`,
                        `Gegenereignis zu „höchstens $${cfg.n - 1}$ Treffer“ ist „alle $${cfg.n}$ Treffer“:`,
                        `$P(X \\le ${cfg.n - 1}) = 1 - P(X = ${cfg.n}) = \\frac{${den}}{${den}} - \\frac{${numAll}}{${den}} = \\frac{${den - numAll}}{${den}}$`
                    ], `Ergebnis: $P(X = ${cfg.n}) = \\frac{${numAll}}{${den}}$ und $P(X \\le ${cfg.n - 1}) = ${fracLatex(den - numAll, den)}$.`)
                ].join('')
            };
        }

        if (diff === 'mittel') {
            const type = pickFresh('t5_m_type', [0, 1, 2]);
            if (type === 0) {
                const cfg = pickFresh('t5_m0', [
                    { n: 4, pN: 1, pD: 3, k: 2 },
                    { n: 3, pN: 1, pD: 4, k: 2 },
                    { n: 3, pN: 2, pD: 5, k: 2 },
                    { n: 4, pN: 2, pD: 3, k: 3 }
                ]);
                const { n, pN, pD, k } = cfg;
                const qN = pD - pN;
                const denN = Math.pow(pD, n);
                const cK = nCr(n, k);
                const numK = cK * Math.pow(pN, k) * Math.pow(qN, n - k);
                const num0 = Math.pow(qN, n);
                const num1 = n * pN * Math.pow(qN, n - 1);
                const numGe2 = denN - num0 - num1;
                return {
                    num: 5, part: 'A',
                    title: `Bernoulli-Kette (n = ${n}, p = ${pN}/${pD}) & Gegenereignis (ohne TR)`,
                    category: 'Stochastik', points: 10,
                    formulas: ['bernoulli_klein'],
                    prompt: `
                        <p>Ein Versuch mit konstanter Trefferwahrscheinlichkeit $p = \\frac{${pN}}{${pD}}$ wird $n = ${n}$-mal unabhängig durchgeführt.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Begründe kurz, warum $X$ (Anzahl der Treffer) binomialverteilt ist.</li>
                            <li>Berechne $P(X = ${k})$ als vollständig gekürzten Bruch.</li>
                            <li>Berechne $P(X \\ge 2)$ mithilfe des Gegenereignisses $P(X \\le 1)$.</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Begründung der Binomialverteilung', [
                            `1. Jeder einzelne Durchgang hat genau zwei mögliche Ausgänge (Treffer / Niete).`,
                            `2. Die ${n} Durchgänge sind stochastisch unabhängig und die Trefferwahrscheinlichkeit $p = \\frac{${pN}}{${pD}}$ bleibt konstant.`
                        ], `Daher liegt eine Bernoulli-Kette mit $n = ${n}$ und $p = \\frac{${pN}}{${pD}}$ vor.`),
                        solStep(`b) Genau ${k} Treffer: $P(X = ${k})$`, [
                            `Binomialkoeffizient: $\\binom{${n}}{${k}} = ${cK}$; Gegenwahrscheinlichkeit $1 - p = \\frac{${qN}}{${pD}}$.`,
                            `Bernoulli-Formel: $P(X = ${k}) = ${cK} \\cdot \\left(\\frac{${pN}}{${pD}}\\right)^{${k}} \\cdot \\left(\\frac{${qN}}{${pD}}\\right)^{${n - k}} = ${cK} \\cdot \\frac{${Math.pow(pN, k) * Math.pow(qN, n - k)}}{${denN}} = \\frac{${numK}}{${denN}}$`
                        ], `Ergebnis (gekürzt): $P(X = ${k}) = ${fracLatex(numK, denN)}$.`),
                        solStep('c) Mindestens 2 Treffer über $P(X \\le 1)$', [
                            `$P(X = 0) = \\left(\\frac{${qN}}{${pD}}\\right)^{${n}} = \\frac{${num0}}{${denN}}$`,
                            `$P(X = 1) = ${n} \\cdot \\frac{${pN}}{${pD}} \\cdot \\left(\\frac{${qN}}{${pD}}\\right)^{${n - 1}} = \\frac{${num1}}{${denN}}$`,
                            `Gegenereignis: $P(X \\le 1) = \\frac{${num0} + ${num1}}{${denN}} = \\frac{${num0 + num1}}{${denN}}$`,
                            `$P(X \\ge 2) = 1 - \\frac{${num0 + num1}}{${denN}} = \\frac{${numGe2}}{${denN}}$`
                        ], `Ergebnis (gekürzt): $P(X \\ge 2) = ${fracLatex(numGe2, denN)}$.`)
                    ].join('')
                };
            }
            if (type === 1) {
                const cfg = pickFresh('t5_m1', [
                    { n: 4, pN: 1, pD: 3 }, { n: 4, pN: 1, pD: 2 }, { n: 3, pN: 2, pD: 3 }
                ]);
                const qN = cfg.pD - cfg.pN;
                const den = Math.pow(cfg.pD, cfg.n);
                const singlePath = Math.pow(cfg.pN, 2) * Math.pow(qN, cfg.n - 2);
                const c2 = nCr(cfg.n, 2);
                const allPaths = c2 * singlePath;
                return {
                    num: 5, part: 'A',
                    title: 'Feste Reihenfolge vs. beliebige Reihenfolge (ohne TR)',
                    category: 'Stochastik', points: 10,
                    formulas: ['bernoulli_klein'],
                    prompt: `
                        <p>Bei einem Bogenschützen liegt die Trefferwahrscheinlichkeit pro Schuss konstant bei $p = \\frac{${cfg.pN}}{${cfg.pD}}$. Er schießt $n = ${cfg.n}$-mal.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Berechne die Wahrscheinlichkeit, dass <strong>genau der erste und der letzte Schuss</strong> treffen (und alle anderen danebengehen).</li>
                            <li>Berechne die Wahrscheinlichkeit, dass er <strong>insgesamt genau zweimal</strong> trifft (Reihenfolge egal).</li>
                            <li>Erkläre, um welchen Faktor das Ergebnis aus b) größer ist als aus a).</li>
                        </ol>
                    `,
                    solution: [
                        solStep('a) Feste Reihenfolge (genau 1 Pfad)', [
                            `Nur der eine Pfad $T${'N'.repeat(cfg.n - 2)}T$ ist günstig (2 Treffer, ${cfg.n - 2} Nieten).`,
                            `1. Pfadregel: $\\left(\\frac{${cfg.pN}}{${cfg.pD}}\\right)^2 \\cdot \\left(\\frac{${qN}}{${cfg.pD}}\\right)^{${cfg.n - 2}} = \\frac{${singlePath}}{${den}}$`
                        ], `Ergebnis: $${fracLatex(singlePath, den)}$.`),
                        solStep('b) Beliebige Reihenfolge: $P(X = 2)$', [
                            `Anzahl der möglichen Anordnungen für 2 Treffer unter ${cfg.n} Schüssen: $\\binom{${cfg.n}}{2} = ${c2}$.`,
                            `Multiplikation mit der Einzelpfad-Wahrscheinlichkeit: $${c2} \\cdot \\frac{${singlePath}}{${den}} = \\frac{${allPaths}}{${den}}$`
                        ], `Ergebnis (gekürzt): $P(X = 2) = ${fracLatex(allPaths, den)}$.`),
                        solStep('c) Vergleichsfaktor', [
                            `Alle ${c2} Pfade mit genau 2 Treffern haben dieselbe Wahrscheinlichkeit $\\frac{${singlePath}}{${den}}$.`
                        ], `Das Ergebnis aus b) ist genau um den Faktor $\\binom{${cfg.n}}{2} = ${c2}$ größer.`)
                    ].join('')
                };
            }
            // type === 2
            const cfg = pickFresh('t5_m2', [
                { n: 4, pN: 1, pD: 2, mu: 2 },
                { n: 3, pN: 1, pD: 3, mu: 1 },
                { n: 3, pN: 2, pD: 3, mu: 2 }
            ]);
            const qN = cfg.pD - cfg.pN;
            const den = Math.pow(cfg.pD, cfg.n);
            const cMu = nCr(cfg.n, cfg.mu);
            const numMu = cMu * Math.pow(cfg.pN, cfg.mu) * Math.pow(qN, cfg.n - cfg.mu);
            const moreSteps = [];
            let numMore = 0;
            for (let k = cfg.mu + 1; k <= cfg.n; k++) {
                const ck = nCr(cfg.n, k);
                const nk = ck * Math.pow(cfg.pN, k) * Math.pow(qN, cfg.n - k);
                numMore += nk;
                moreSteps.push(`$P(X = ${k}) = \\binom{${cfg.n}}{${k}} \\cdot \\left(\\frac{${cfg.pN}}{${cfg.pD}}\\right)^{${k}} \\cdot \\left(\\frac{${qN}}{${cfg.pD}}\\right)^{${cfg.n - k}} = \\frac{${nk}}{${den}}$`);
            }
            return {
                num: 5, part: 'A',
                title: 'Erwartungswert μ & Wahrscheinlichkeit P(X = μ) (ohne TR)',
                category: 'Stochastik', points: 10,
                formulas: ['bernoulli_klein', 'mu_sigma_bernoulli'],
                prompt: `
                    <p>Für eine binomialverteilte Zufallsgröße $X$ gilt $n = ${cfg.n}$ und $p = \\frac{${cfg.pN}}{${cfg.pD}}$.</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Berechne den Erwartungswert $\\mu = n \\cdot p$.</li>
                        <li>Berechne die Wahrscheinlichkeit $P(X = \\mu)$, also dass exakt der Erwartungswert eintritt.</li>
                        <li>Berechne die Wahrscheinlichkeit $P(X > \\mu)$ als gekürzten Bruch.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Erwartungswert $\\mu$', [
                        `Formel für Binomialverteilung: $\\mu = n \\cdot p = ${cfg.n} \\cdot \\frac{${cfg.pN}}{${cfg.pD}} = ${cfg.mu}$`
                    ], `Ergebnis: $\\mu = ${cfg.mu}$.`),
                    solStep(`b) Wahrscheinlichkeit $P(X = ${cfg.mu})$`, [
                        `Bernoulli-Formel: $P(X = ${cfg.mu}) = \\binom{${cfg.n}}{${cfg.mu}} \\cdot \\left(\\frac{${cfg.pN}}{${cfg.pD}}\\right)^{${cfg.mu}} \\cdot \\left(\\frac{${qN}}{${cfg.pD}}\\right)^{${cfg.n - cfg.mu}}$`,
                        `Ausrechnen: $${cMu} \\cdot \\frac{${Math.pow(cfg.pN, cfg.mu) * Math.pow(qN, cfg.n - cfg.mu)}}{${den}} = \\frac{${numMu}}{${den}}$`
                    ], `Ergebnis (gekürzt): $P(X = ${cfg.mu}) = ${fracLatex(numMu, den)}$.`),
                    solStep(`c) Wahrscheinlichkeit $P(X > ${cfg.mu})$`, [
                        ...moreSteps,
                        `Summe bilden: $P(X > ${cfg.mu}) = \\frac{${numMore}}{${den}}$`
                    ], `Ergebnis (gekürzt): $P(X > ${cfg.mu}) = ${fracLatex(numMore, den)}$.`)
                ].join('')
            };
        }

        // Schwer (LK, ohne TR)
        const type = pickFresh('t5_s_type', [0, 1, 2]);
        if (type === 0) {
            const cfg = pickFresh('t5_s0', [
                { ctx: 'Bei einem Multiple-Choice-Test ($p = \\frac{1}{4}$) werden Fragen geraten.', term: '1 - \\left(\\frac{3}{4}\\right)^5 - 5 \\cdot \\frac{1}{4} \\cdot \\left(\\frac{3}{4}\\right)^4', meaningMath: 'P(X \\ge 2)', meaningExplain: 'Von $1$ werden $P(X = 0) = (\\frac{3}{4})^5$ und $P(X = 1) = \\binom{5}{1}(\\frac{1}{4})^1(\\frac{3}{4})^4$ abgezogen – übrig bleibt $P(X \\ge 2)$ bei $n = 5$.', meaningText: 'Mindestens 2 von 5 Fragen sind richtig.', n2: 3, k2: 2, pN: 1, pD: 4 },
                { ctx: 'Ein Schütze trifft mit $p = \\frac{1}{3}$.', term: '1 - \\left(\\frac{2}{3}\\right)^6', meaningMath: 'P(X \\ge 1)', meaningExplain: 'Von $1$ wird $P(X = 0) = (\\frac{2}{3})^6$ (6-mal daneben) abgezogen – das Gegenereignis ist mindestens ein Treffer bei $n = 6$.', meaningText: 'Bei 6 Schüssen wird mindestens einmal getroffen.', n2: 4, k2: 3, pN: 1, pD: 3 },
                { ctx: 'In einer Produktion ist jedes 5. Teil zweiter Wahl ($p = \\frac{1}{5}$).', term: '\\left(\\frac{4}{5}\\right)^4 + 4 \\cdot \\frac{1}{5} \\cdot \\left(\\frac{4}{5}\\right)^3', meaningMath: 'P(X \\le 1)', meaningExplain: 'Summe aus $P(X = 0) = (\\frac{4}{5})^4$ und $P(X = 1) = \\binom{4}{1}(\\frac{1}{5})^1(\\frac{4}{5})^3$ bei $n = 4$.', meaningText: 'Unter 4 Teilen ist höchstens eines zweiter Wahl.', n2: 3, k2: 2, pN: 1, pD: 5 }
            ]);
            const qN = cfg.pD - cfg.pN;
            const cB = nCr(cfg.n2, cfg.k2);
            const numB = cB * Math.pow(cfg.pN, cfg.k2) * Math.pow(qN, cfg.n2 - cfg.k2);
            const denB = Math.pow(cfg.pD, cfg.n2);
            return {
                num: 5, part: 'A',
                title: 'Bernoulli-Terme deuten & Symmetrie des Binomialkoeffizienten (LK, ohne TR)',
                category: 'Stochastik', points: 11,
                formulas: ['bernoulli_klein'],
                prompt: `
                    <p>${cfg.ctx}</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Gib ein Ereignis im Sachzusammenhang an, dessen Wahrscheinlichkeit durch $${cfg.term}$ berechnet wird.</li>
                        <li>Berechne für $n = ${cfg.n2}$ Versuche $P(X = ${cfg.k2})$ als gekürzten Bruch.</li>
                        <li>Zeige allgemein ohne Taschenrechner, dass $\\binom{n}{2} = \\frac{n(n-1)}{2}$ gilt.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Term-Deutung im Sachzusammenhang', [
                        cfg.meaningExplain
                    ], `Ereignis ($${cfg.meaningMath}$): „${cfg.meaningText}“`),
                    solStep(`b) Berechnung von $P(X = ${cfg.k2})$ bei $n = ${cfg.n2}$`, [
                        `Bernoulli-Formel: $P(X = ${cfg.k2}) = \\binom{${cfg.n2}}{${cfg.k2}} \\cdot \\left(\\frac{${cfg.pN}}{${cfg.pD}}\\right)^{${cfg.k2}} \\cdot \\left(\\frac{${qN}}{${cfg.pD}}\\right)^{${cfg.n2 - cfg.k2}}$`,
                        `Ausrechnen: $${cB} \\cdot \\frac{${Math.pow(cfg.pN, cfg.k2) * Math.pow(qN, cfg.n2 - cfg.k2)}}{${denB}} = \\frac{${numB}}{${denB}}$`
                    ], `Ergebnis (gekürzt): $P(X = ${cfg.k2}) = ${fracLatex(numB, denB)}$.`),
                    solStep('c) Allgemeiner Nachweis für $\\binom{n}{2}$', [
                        `Definition einsetzen: $\\binom{n}{2} = \\frac{n!}{2! \\cdot (n - 2)!}$`,
                        `Fakultät im Zähler abspalten: $n! = n \\cdot (n - 1) \\cdot (n - 2)!$`,
                        `$(n - 2)!$ kürzen und $2! = 2$ einsetzen: $\\frac{n(n-1)(n-2)!}{2 \\cdot (n-2)!} = \\frac{n(n-1)}{2}$ ✓`
                    ])
                ].join('')
            };
        }
        if (type === 1) {
            const cfg = pickFresh('t5_s1', [
                { n: 3, p0N: 8, p0D: 27, pN: 1, pD: 3 },
                { n: 2, p0N: 9, p0D: 16, pN: 1, pD: 4 },
                { n: 3, p0N: 1, p0D: 8, pN: 1, pD: 2 },
                { n: 2, p0N: 4, p0D: 25, pN: 3, pD: 5 }
            ]);
            const qN = cfg.pD - cfg.pN;
            const den = Math.pow(cfg.pD, cfg.n);
            const num1 = cfg.n * cfg.pN * Math.pow(qN, cfg.n - 1);
            return {
                num: 5, part: 'A',
                title: 'Unbekanntes p aus P(X = 0) bestimmen (LK, ohne TR)',
                category: 'Stochastik', points: 11,
                formulas: ['bernoulli_klein'],
                prompt: `
                    <p>Für eine Bernoulli-Kette der Länge $n = ${cfg.n}$ ist die Trefferwahrscheinlichkeit $p$ unbekannt. Man weiß jedoch, dass $P(X = 0) = \\frac{${cfg.p0N}}{${cfg.p0D}}$ gilt.</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Berechne $p$ ohne Taschenrechner.</li>
                        <li>Berechne damit $P(X = 1)$ und $P(X \\ge 1)$ als gekürzte Brüche.</li>
                    </ol>
                `,
                solution: [
                    solStep('a) Trefferwahrscheinlichkeit $p$ bestimmen', [
                        `Ansatz für $0$ Treffer: $P(X = 0) = (1 - p)^{${cfg.n}} = \\frac{${cfg.p0N}}{${cfg.p0D}}$`,
                        `${cfg.n}. Wurzel ziehen (Zähler und Nenner getrennt): $1 - p = \\sqrt[${cfg.n}]{\\frac{${cfg.p0N}}{${cfg.p0D}}} = \\frac{${qN}}{${cfg.pD}}$`,
                        `Nach $p$ auflösen: $p = 1 - \\frac{${qN}}{${cfg.pD}} = \\frac{${cfg.pN}}{${cfg.pD}}$`
                    ], `Ergebnis: $p = \\frac{${cfg.pN}}{${cfg.pD}}$.`),
                    solStep('b) $P(X = 1)$ und $P(X \\ge 1)$ berechnen', [
                        `$P(X = 1) = \\binom{${cfg.n}}{1} \\cdot \\left(\\frac{${cfg.pN}}{${cfg.pD}}\\right)^1 \\cdot \\left(\\frac{${qN}}{${cfg.pD}}\\right)^{${cfg.n - 1}} = ${cfg.n} \\cdot \\frac{${cfg.pN * Math.pow(qN, cfg.n - 1)}}{${den}} = \\frac{${num1}}{${den}} = ${fracLatex(num1, den)}$`,
                        `Gegenereignis nutzen: $P(X \\ge 1) = 1 - P(X = 0) = 1 - \\frac{${cfg.p0N}}{${cfg.p0D}} = \\frac{${cfg.p0D - cfg.p0N}}{${cfg.p0D}}$`
                    ], `Ergebnis: $P(X = 1) = ${fracLatex(num1, den)}$ und $P(X \\ge 1) = ${fracLatex(cfg.p0D - cfg.p0N, cfg.p0D)}$.`)
                ].join('')
            };
        }
        // type === 2
        const cfg = pickFresh('t5_s2', [
            { n1: 2, p1: [1, 2], n2: 3, p2: [1, 3], ge1: [3, 4], ge2: [19, 27], winner: 'Kette 1' },
            { n1: 2, p1: [1, 3], n2: 3, p2: [1, 4], ge1: [5, 9], ge2: [37, 64], winner: 'Kette 2' },
            { n1: 3, p1: [1, 2], n2: 2, p2: [2, 3], ge1: [7, 8], ge2: [8, 9], winner: 'Kette 2' }
        ]);
        const q1 = [cfg.p1[1] - cfg.p1[0], cfg.p1[1]];
        const q2 = [cfg.p2[1] - cfg.p2[0], cfg.p2[1]];
        const cross1 = cfg.ge1[0] * cfg.ge2[1];
        const cross2 = cfg.ge2[0] * cfg.ge1[1];
        const commonDen = cfg.ge1[1] * cfg.ge2[1];
        return {
            num: 5, part: 'A',
            title: 'Zwei Bernoulli-Ketten vergleichen (LK, ohne TR)',
            category: 'Stochastik', points: 11,
            formulas: ['bernoulli_klein'],
            prompt: `
                <p>Vergleiche zwei Strategien (jeweils Bernoulli-Ketten):</p>
                <ul class="list-disc pl-5 space-y-1 my-2">
                    <li><strong>Kette 1:</strong> $n_1 = ${cfg.n1}$ Versuche mit Trefferwahrscheinlichkeit $p_1 = ${fracLatex(cfg.p1[0], cfg.p1[1])}$.</li>
                    <li><strong>Kette 2:</strong> $n_2 = ${cfg.n2}$ Versuche mit Trefferwahrscheinlichkeit $p_2 = ${fracLatex(cfg.p2[0], cfg.p2[1])}$.</li>
                </ul>
                <ol class="list-[lower-alpha] pl-5 space-y-1.5">
                    <li>Berechne für beide Ketten die Wahrscheinlichkeit für <strong>mindestens einen Treffer</strong> als gekürzten Bruch.</li>
                    <li>Entscheide durch Gleichnamigmachen ohne Taschenrechner, welche Kette die höhere Chance auf mindestens einen Treffer bietet.</li>
                </ol>
            `,
            solution: [
                solStep('a) Mindestens ein Treffer (über Gegenereignis $X = 0$)', [
                    `Kette 1: $P(X_1 \\ge 1) = 1 - \\left(${fracLatex(q1[0], q1[1])}\\right)^{${cfg.n1}} = 1 - ${fracLatex(Math.pow(q1[0], cfg.n1), Math.pow(q1[1], cfg.n1))} = ${fracLatex(cfg.ge1[0], cfg.ge1[1])}$`,
                    `Kette 2: $P(X_2 \\ge 1) = 1 - \\left(${fracLatex(q2[0], q2[1])}\\right)^{${cfg.n2}} = 1 - ${fracLatex(Math.pow(q2[0], cfg.n2), Math.pow(q2[1], cfg.n2))} = ${fracLatex(cfg.ge2[0], cfg.ge2[1])}$`
                ], `Ergebnis: Kette 1: $${fracLatex(cfg.ge1[0], cfg.ge1[1])}$, Kette 2: $${fracLatex(cfg.ge2[0], cfg.ge2[1])}$.`),
                solStep('b) Vergleich durch Gleichnamigmachen', [
                    `Hauptnenner: $${cfg.ge1[1]} \\cdot ${cfg.ge2[1]} = ${commonDen}$`,
                    `Erweitern: $${fracLatex(cfg.ge1[0], cfg.ge1[1])} = \\frac{${cross1}}{${commonDen}}$ und $${fracLatex(cfg.ge2[0], cfg.ge2[1])} = \\frac{${cross2}}{${commonDen}}$`,
                    `Zähler vergleichen: $${cross1} ${cross1 > cross2 ? '>' : '<'} ${cross2}$`
                ], `Ergebnis: <strong>${cfg.winner}</strong> bietet die höhere Chance auf mindestens einen Treffer.`)
            ].join('')
        };
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
