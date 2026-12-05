/* ============================================================================
   Task Generators – Teil A (Aufgaben 1–5 · Hilfsmittelfrei / ohne TR)
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { pick, pickFresh, fracLatex, fmtDE, signedConst, nCr } = MT.utils;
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
                const area = a * Math.pow(b, 3) + c * b;
                return {
                    num: 1, part: 'A',
                    title: 'Parameter aus Punkt, Stammfunktion & Flächeninhalt (ohne TR)',
                    category: 'Analysis', points: 8,
                    formulas: ['parameter_bestimmen', 'stammfunktion', 'flaecheninhalt_integral'],
                    prompt: `
                        <p>Gegeben ist die Funktion $f_a(x) = 3a x^2 + ${c}$ mit dem Parameter $a \\in \\mathbb{R}$. Der Graph von $f_a$ verläuft durch den Punkt $P(${xP} \\mid ${yP})$.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Bestimme den Wert des Parameters $a$ rechnerisch ohne Taschenrechner.</li>
                            <li>Gib für $a = ${a}$ eine Stammfunktion $F(x)$ von $f(x) = ${3 * a}x^2 + ${c}$ an.</li>
                            <li>Berechne den Inhalt der Fläche zwischen dem Graphen von $f$ und der $x$-Achse im Intervall $[0; ${b}]$.</li>
                        </ol>
                    `,
                    solution: `
                        <p><strong>a) Parameter $a$ bestimmen:</strong></p>
                        <p>Punkt $P(${xP} \\mid ${yP})$ einsetzen: $3a \\cdot ${xP}^2 + ${c} = ${yP} \\iff ${3 * xP * xP}a = ${yP - c} \\iff a = ${a}$.</p>
                        <p><strong>b) Stammfunktion:</strong></p>
                        <p>$$F(x) = ${a === 1 ? '' : a}x^3 + ${c}x$$</p>
                        <p><strong>c) Flächeninhalt auf $[0; ${b}]$:</strong></p>
                        <p>Da $f(x) > 0$ auf $[0; ${b}]$ gilt: $$A = \\int_0^{${b}} (${3 * a}x^2 + ${c})\\,dx = \\left[${a === 1 ? '' : a}x^3 + ${c}x\\right]_0^{${b}} = ${area}\\text{ FE}$$</p>
                    `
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
                const yP = 4 * Math.pow(xP, 3) + c;
                const area = Math.pow(b, 4) + c * b;
                return {
                    num: 1, part: 'A',
                    title: 'Kubische Funktion: Parameter c, Stammfunktion & Integral (ohne TR)',
                    category: 'Analysis', points: 8,
                    formulas: ['parameter_bestimmen', 'stammfunktion', 'flaecheninhalt_integral'],
                    prompt: `
                        <p>Gegeben ist die Funktion $f_c(x) = 4x^3 + c$ mit $c > 0$. Der Graph verläuft durch $P(${xP} \\mid ${yP})$.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Berechne den Parameter $c$ und gib den $y$-Achsenabschnitt des Graphen an.</li>
                            <li>Bestimme diejenige Stammfunktion $F(x)$ von $f(x) = 4x^3 + ${c}$, deren Graph durch den Punkt $Q(0 \\mid 3)$ verläuft.</li>
                            <li>Berechne das bestimmte Integral $\\int_0^{${b}} f(x)\\,dx$.</li>
                        </ol>
                    `,
                    solution: `
                        <p><strong>a) Parameter $c$:</strong></p>
                        <p>$4 \\cdot ${xP}^3 + c = ${yP} \\implies c = ${c}$. Der $y$-Achsenabschnitt liegt bei $S(0 \\mid ${c})$.</p>
                        <p><strong>b) Spezielle Stammfunktion:</strong></p>
                        <p>Allgemein: $F(x) = x^4 + ${c}x + C$. Mit $F(0) = 3$ folgt $C = 3$, also $F(x) = x^4 + ${c}x + 3$.</p>
                        <p><strong>c) Integral:</strong></p>
                        <p>$$\\int_0^{${b}} (4x^3 + ${c})\\,dx = \\left[x^4 + ${c}x\\right]_0^{${b}} = ${Math.pow(b, 4)} + ${c * b} = ${area}$$</p>
                    `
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
            const area = cfg.b * cfg.b + a * cfg.b;
            const kTerm = signedConst(cfg.k, 0);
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
                solution: `
                    <p><strong>a) Parameter $a$ aus Nullstelle:</strong></p>
                    <p>$f_a(${cfg.x0}) = 2 \\cdot (${cfg.x0}) + a = 0 \\implies a = ${a}$.</p>
                    <p><strong>b) Stammfunktion:</strong></p>
                    <p>$$F(x) = x^2 + ${a}x ${kTerm}$$</p>
                    <p><strong>c) Flächeninhalt auf $[0; ${cfg.b}]$:</strong></p>
                    <p>$$A = \\int_0^{${cfg.b}} (2x + ${a})\\,dx = \\left[x^2 + ${a}x\\right]_0^{${cfg.b}} = ${cfg.b * cfg.b} + ${a * cfg.b} = ${area}\\text{ FE}$$</p>
                    <p>Trapez-Kontrolle: $\\frac{f(0) + f(${cfg.b})}{2} \\cdot ${cfg.b} = \\frac{${a} + ${2 * cfg.b + a}}{2} \\cdot ${cfg.b} = ${area}\\text{ FE}$.</p>
                `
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
                const y0 = a * r2;
                return {
                    num: 1, part: 'A',
                    title: 'Parabel-Schar: Parameter, Nullstellen & eingeschlossene Fläche (ohne TR)',
                    category: 'Analysis', points: 10,
                    formulas: ['parameter_bestimmen', 'stammfunktion', 'flaecheninhalt_integral'],
                    prompt: `
                        <p>Gegeben ist die Funktionenschar $f_a(x) = -a x^2 + ${r2}a$ mit $a > 0$. Der Graph schneidet die $y$-Achse im Punkt $S(0 \\mid ${y0})$.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Bestimme den Parameter $a$ und gib die konkrete Funktionsgleichung $f(x)$ an.</li>
                            <li>Bestimme die Nullstellen von $f$ sowie eine Stammfunktion $F(x)$.</li>
                            <li>Berechne den Inhalt der Fläche, die der Graph von $f$ mit der $x$-Achse vollständig einschließt (als gekürzten Bruch).</li>
                        </ol>
                    `,
                    solution: `
                        <p><strong>a) Parameter $a$:</strong></p>
                        <p>$f_a(0) = ${r2}a = ${y0} \\implies a = ${a}$. Also $f(x) = -${a === 1 ? '' : a}x^2 + ${y0}$.</p>
                        <p><strong>b) Nullstellen &amp; Stammfunktion:</strong></p>
                        <p>$x_1 = -${r}, \\; x_2 = ${r}$ und $F(x) = -${fracLatex(a, 3)}x^3 + ${y0}x$.</p>
                        <p><strong>c) Eingeschlossener Flächeninhalt:</strong></p>
                        <p>$$A = 2 \\cdot \\int_0^{${r}} (-${a === 1 ? '' : a}x^2 + ${y0})\\,dx = 2 \\cdot \\left[-${fracLatex(a, 3)}x^3 + ${y0}x\\right]_0^{${r}} = ${fracLatex(4 * a * Math.pow(r, 3), 3)}\\text{ FE}$$</p>
                    `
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
                const intVal = 15 * a - 7;
                return {
                    num: 1, part: 'A',
                    title: 'Funktion 3. Grades: Parameter, spezielle Stammfunktion & Fläche (ohne TR)',
                    category: 'Analysis', points: 10,
                    formulas: ['parameter_bestimmen', 'stammfunktion', 'flaecheninhalt_integral'],
                    prompt: `
                        <p>Gegeben ist $f_a(x) = 4a x^3 - 3x^2$ ($a \\ge 1$). Der Graph verläuft durch $P(1 \\mid ${y1})$.</p>
                        <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                            <li>Berechne den Parameter $a$.</li>
                            <li>Bestimme diejenige Stammfunktion $F(x)$ von $f(x) = ${4 * a}x^3 - 3x^2$, für die $F(1) = ${k}$ gilt.</li>
                            <li>Berechne den Flächeninhalt zwischen dem Graphen von $f$ und der $x$-Achse im Intervall $[1; 2]$.</li>
                        </ol>
                    `,
                    solution: `
                        <p><strong>a) Parameter $a$:</strong></p>
                        <p>$f_a(1) = 4a - 3 = ${y1} \\implies a = ${a}$.</p>
                        <p><strong>b) Spezielle Stammfunktion:</strong></p>
                        <p>$F(x) = ${a === 1 ? '' : a}x^4 - x^3 + C$. Mit $F(1) = ${a - 1} + C = ${k}$ folgt $C = ${C}$, also $F(x) = ${a === 1 ? '' : a}x^4 - x^3${cTerm ? ' ' + cTerm : ''}$.</p>
                        <p><strong>c) Flächeninhalt auf $[1; 2]$:</strong></p>
                        <p>Da $f(x) = x^2(${4 * a}x - 3) > 0$ für $x \\in [1; 2]$ gilt: $$A = \\int_1^2 (${4 * a}x^3 - 3x^2)\\,dx = \\left[${a === 1 ? '' : a}x^4 - x^3\\right]_1^2 = (${16 * a - 8}) - (${a - 1}) = ${intVal}\\text{ FE}$$</p>
                    `
                };
            }
            // type === 2: Fläche unterhalb der x-Achse (Betrag!)
            const cfg = pickFresh('t1_m2', [{ r: 1 }, { r: 2 }, { r: 3 }]);
            const { r } = cfg;
            const c = 3 * r * r;
            const area = 4 * Math.pow(r, 3);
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
                solution: `
                    <p><strong>a) Parameter $c$ &amp; Nullstellen:</strong></p>
                    <p>$f_c(${r}) = 3 \\cdot ${r}^2 - c = 0 \\implies c = ${c}$. Nullstellen: $x_1 = -${r}$ und $x_2 = ${r}$.</p>
                    <p><strong>b) Stammfunktion &amp; Integral:</strong></p>
                    <p>$F(x) = x^3 - ${c}x$. $$\\int_{-${r}}^{${r}} (3x^2 - ${c})\\,dx = \\left[x^3 - ${c}x\\right]_{-${r}}^{${r}} = (${-2 * Math.pow(r, 3)}) - (${2 * Math.pow(r, 3)}) = -${area}$$</p>
                    <p><strong>c) Deutung &amp; Flächeninhalt:</strong></p>
                    <p>Das Integral ist negativ, da der Graph von $f$ im Intervall $[-${r}; ${r}]$ vollständig <em>unterhalb</em> der $x$-Achse verläuft. Der Flächeninhalt beträgt $A = |-${area}| = ${area}\\text{ FE}$.</p>
                `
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
            const intU = Math.pow(u, 3) - (k / 2) * a * u * u;
            const fAtX0 = Math.pow(x0, 3) - (k / 2) * a * x0 * x0;
            const fAtUpper = Math.pow(upper, 3) - (k / 2) * a * upper * upper;
            const area1 = Math.abs(fAtX0);
            const area2 = Math.abs(fAtUpper - fAtX0);
            const halfK = k / 2;
            const halfKTex = halfK === 1 ? '' : `${halfK}`;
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
                solution: `
                    <p><strong>a) Stammfunktion:</strong> $F_a(x) = x^3 - ${halfKTex}a x^2$.</p>
                    <p><strong>b) Parameter $a$:</strong> $${Math.pow(u, 3)} - ${halfK * u * u}a = ${intU} \\iff a = ${a}$.</p>
                    <p><strong>c) Gesamtfläche auf $[0; ${upper}]$:</strong></p>
                    <p>Nullstellen von $f_{${a}}(x) = 3x(x - ${x0}) = 0$: $x_1 = 0, \\; x_2 = ${x0}$ (Vorzeichenwechsel!).</p>
                    <p>$A = |F(${x0}) - F(0)| + |F(${upper}) - F(${x0})| = ${area1} + ${area2} = ${area1 + area2}\\text{ FE}$.</p>
                `
            };
        }
        if (type === 1) {
            const k = pickFresh('t1_s1', [3, 6]);
            const x0 = (2 * k) / 3;
            const partArea = Math.abs(Math.pow(x0, 3) - k * x0 * x0);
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
                solution: `
                    <p><strong>a) Stammfunktion &amp; Nullstellen:</strong></p>
                    <p>$F(x) = x^3 - ${k}x^2$. Aus $3x(x - ${x0}) = 0$ folgen $x_1 = 0$ und $x_2 = ${x0}$.</p>
                    <p><strong>b) Obere Grenze $b > 0$:</strong></p>
                    <p>$$\\int_0^b (3x^2 - ${2 * k}x)\\,dx = b^3 - ${k}b^2 = b^2(b - ${k}) = 0 \\implies b = ${k}$$</p>
                    <p>Geometrisch bedeutet dies, dass die Fläche unterhalb der $x$-Achse auf $[0; ${x0}]$ genau so groß ist wie die Fläche oberhalb auf $[${x0}; ${k}]$.</p>
                    <p><strong>c) Tatsächlicher Flächeninhalt:</strong></p>
                    <p>$A_1 = |F(${x0}) - F(0)| = |-${partArea}| = ${partArea}\\text{ FE}$, $A_2 = F(${k}) - F(${x0}) = ${partArea}\\text{ FE} \\implies A = ${2 * partArea}\\text{ FE}$.</p>
                `
            };
        }
        // type === 2: Parameter aus Ableitung f_a'(1) + punktsymmetrische Fläche
        const a = pickFresh('t1_s2', [1, 2, 3, 4]);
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
            solution: `
                <p><strong>a) Parameter $a$:</strong></p>
                <p>$f_a'(x) = 3a x^2 - 4a \\implies f_a'(1) = 3a - 4a = -a = -${a} \\implies a = ${a}$.</p>
                <p><strong>b) Nullstellen &amp; Symmetrie-Integral:</strong></p>
                <p>$f_{${a}}(x) = ${a === 1 ? '' : a}x(x^2 - 4) = 0 \\implies x_1 = -2, \\; x_2 = 0, \\; x_3 = 2$. Wegen der Punktsymmetrie zum Ursprung heben sich die Flächen auf $[-2; 0]$ und $[0; 2]$ gegenseitig auf: $\\int_{-2}^2 f_{${a}}(x)\\,dx = 0$.</p>
                <p><strong>c) Gesamtfläche:</strong></p>
                <p>$F(x) = ${fracLatex(a, 4)}x^4 - ${2 * a}x^2$. Auf $[0; 2]$ gilt $|F(2) - F(0)| = |${4 * a} - ${8 * a}| = ${4 * a}\\text{ FE}$.</p>
                <p>Wegen Punktsymmetrie beträgt die Gesamtfläche $A = 2 \\cdot ${4 * a} = ${8 * a}\\text{ FE}$.</p>
            `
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
                const numB = pA * pB_A + pNA * pB_NA;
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
                    solution: `
                        <p><strong>a) Fehlende Äste:</strong> $P(\\bar{${lbl.a1}}) = 0{,}${pNA}$ und $P_{\\bar{${lbl.a1}}}(\\bar{${lbl.b1}}) = 0{,}${pNB_NA}$.</p>
                        <p><strong>b) 1. Pfadregel:</strong> $P(${lbl.a1} \\cap ${lbl.b1}) = 0{,}${pA} \\cdot 0{,}${pB_A} = ${fmtDE(numAB / 100, 2)}$.</p>
                        <p><strong>c) 2. Pfadregel:</strong> $P(${lbl.b1}) = ${fmtDE(numAB / 100, 2)} + ${fmtDE((pNA * pB_NA) / 100, 2)} = ${fmtDE(numB / 100, 2)}$.</p>
                    `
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
                    solution: `
                        <p><strong>a) Zweimal gleich:</strong> $P(TT) + P(NN) = \\frac{${cfg.pN * cfg.pN}}{${den}} + \\frac{${qN * qN}}{${den}} = ${fracLatex(cfg.pN * cfg.pN + qN * qN, den)}$.</p>
                        <p><strong>b) Genau ein Treffer:</strong> $P(TN) + P(NT) = 2 \\cdot \\frac{${cfg.pN * qN}}{${den}} = ${fracLatex(2 * cfg.pN * qN, den)}$.</p>
                        <p><strong>c) Mindestens ein Treffer:</strong> $1 - P(NN) = 1 - \\frac{${qN * qN}}{${den}} = ${fracLatex(den - qN * qN, den)}$.</p>
                    `
                };
            }
            // type === 2: Urne mit Zurücklegen
            const cfg = pickFresh('t2_e2', [
                { r: 2, b: 3 }, { r: 3, b: 1 }, { r: 4, b: 1 }, { r: 3, b: 2 }
            ]);
            const tot = cfg.r + cfg.b;
            const den = tot * tot;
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
                solution: `
                    <p><strong>a) Erst rot, dann blau:</strong> $P(R, B) = \\frac{${cfg.r}}{${tot}} \\cdot \\frac{${cfg.b}}{${tot}} = ${fracLatex(cfg.r * cfg.b, den)}$.</p>
                    <p><strong>b) Verschiedene Farben:</strong> $P(R, B) + P(B, R) = ${fracLatex(2 * cfg.r * cfg.b, den)}$.</p>
                    <p><strong>c) Mindestens einmal rot:</strong> $1 - P(B, B) = 1 - \\frac{${cfg.b * cfg.b}}{${den}} = ${fracLatex(den - cfg.b * cfg.b, den)}$.</p>
                `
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
                    solution: `
                        <p><strong>a) Beide $${l1}$:</strong> $\\frac{${r}}{${tot}} \\cdot \\frac{${r - 1}}{${tot - 1}} = ${fracLatex(r * (r - 1), den)}$.</p>
                        <p><strong>b) Verschiedene Farben:</strong> $2 \\cdot \\frac{${r}}{${tot}} \\cdot \\frac{${b}}{${tot - 1}} = ${fracLatex(2 * r * b, den)}$.</p>
                        <p><strong>c) Mindestens eine $${l1}$:</strong> $1 - \\frac{${b}}{${tot}} \\cdot \\frac{${b - 1}}{${tot - 1}} = ${fracLatex(den - b * (b - 1), den)}$.</p>
                    `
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
                    solution: `
                        <p><strong>a) $M_1$ und defekt:</strong> $P(M_1 \\cap D) = 0{,}${cfg.m1} \\cdot 0{,}${cfg.d1} = ${fmtDE(pM1D / 100, 2)}$.</p>
                        <p><strong>b) Defekt gesamt:</strong> $P(D) = ${fmtDE(pM1D / 100, 2)} + 0{,}${m2} \\cdot 0{,}${cfg.d2} = ${fmtDE(pM1D / 100, 2)} + ${fmtDE(pM2D / 100, 2)} = ${fmtDE(pD / 100, 2)}$.</p>
                        <p><strong>c) Einwandfrei:</strong> $P(\\bar{D}) = 1 - P(D) = ${fmtDE((100 - pD) / 100, 2)}$.</p>
                    `
                };
            }
            // type === 2: Zweistufiges Experiment (erst Münze/Würfel, dann Urne A oder B)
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
                solution: `
                    <p><strong>a) $P(A \\cap G)$:</strong> $\\frac{${cfg.pA[0]}}{${cfg.pA[1]}} \\cdot \\frac{${cfg.gA[0]}}{${cfg.gA[1]}} = ${fracLatex(n1, d1)}$.</p>
                    <p><strong>b) Gesamte Gewinnwahrscheinlichkeit:</strong> $P(G) = ${fracLatex(n1, d1)} + ${fracLatex(n2, d2)} = ${fracLatex(numG, denG)}$.</p>
                    <p><strong>c) Verlust:</strong> $P(V) = 1 - ${fracLatex(numG, denG)} = ${fracLatex(denG - numG, denG)}$.</p>
                `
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
                solution: `
                    <p><strong>a) Parameter $x$:</strong> Aus $P(B) = ${fracLatex(cfg.pAB[0], cfg.pAB[1])} + ${fracLatex(pNA[0], pNA[1])}x = ${fracLatex(cfg.pB[0], cfg.pB[1])}$ folgt $x = ${fracLatex(cfg.x[0], cfg.x[1])}$.</p>
                    <p><strong>b) Unabhängigkeit:</strong> Da $P_A(B) = ${fracLatex(cfg.pBA[0], cfg.pBA[1])} \\ne ${fracLatex(cfg.pB[0], cfg.pB[1])} = P(B)$ gilt, sind $A$ und $B$ <strong>stochastisch abhängig</strong>.</p>
                    <p><strong>c) Umkehrwahrscheinlichkeit:</strong> $P_B(A) = \\frac{P(A \\cap B)}{P(B)} = \\frac{${fracLatex(cfg.pAB[0], cfg.pAB[1])}}{${fracLatex(cfg.pB[0], cfg.pB[1])}} = ${fracLatex(cfg.pB_A_inv[0], cfg.pB_A_inv[1])}$.</p>
                `
            };
        }
        if (type === 1) {
            const cfg = pickFresh('t2_s1', [
                { bA: [1, 2], bNA: [1, 4], pB: [3, 8], pSol: [1, 2], pAB: [1, 4], pBAinv: [2, 3] },
                { bA: [3, 4], bNA: [1, 4], pB: [5, 12], pSol: [1, 3], pAB: [1, 4], pBAinv: [3, 5] },
                { bA: [2, 3], bNA: [1, 3], pB: [1, 2], pSol: [1, 2], pAB: [1, 3], pBAinv: [2, 3] },
                { bA: [4, 5], bNA: [1, 5], pB: [1, 2], pSol: [1, 2], pAB: [2, 5], pBAinv: [4, 5] }
            ]);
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
                solution: `
                    <p><strong>a) Parameter $p$:</strong></p>
                    <p>$P(B) = p \\cdot ${fracLatex(cfg.bA[0], cfg.bA[1])} + (1 - p) \\cdot ${fracLatex(cfg.bNA[0], cfg.bNA[1])} = ${fracLatex(cfg.pB[0], cfg.pB[1])} \\implies p = ${fracLatex(cfg.pSol[0], cfg.pSol[1])}$.</p>
                    <p><strong>b) Schnittwahrscheinlichkeit:</strong> $P(A \\cap B) = ${fracLatex(cfg.pSol[0], cfg.pSol[1])} \\cdot ${fracLatex(cfg.bA[0], cfg.bA[1])} = ${fracLatex(cfg.pAB[0], cfg.pAB[1])}$.</p>
                    <p><strong>c) Umkehrwahrscheinlichkeit:</strong> $P_B(A) = \\frac{${fracLatex(cfg.pAB[0], cfg.pAB[1])}}{${fracLatex(cfg.pB[0], cfg.pB[1])}} = ${fracLatex(cfg.pBAinv[0], cfg.pBAinv[1])}$.</p>
                `
            };
        }
        // type === 2: Satz von Bayes / Umgekehrtes Baumdiagramm ohne Parameter
        const cfg = pickFresh('t2_s2', [
            { pA: [1, 4], bA: [2, 3], bNA: [1, 3], pAB: [1, 6], pNAB: [1, 4], pB: [5, 12], pBA: [2, 5], pNBA_A: [1, 7] },
            { pA: [1, 3], bA: [3, 4], bNA: [1, 4], pAB: [1, 4], pNAB: [1, 6], pB: [5, 12], pBA: [3, 5], pNBA_A: [1, 7] },
            { pA: [2, 5], bA: [1, 2], bNA: [1, 6], pAB: [1, 5], pNAB: [1, 10], pB: [3, 10], pBA: [2, 3], pNBA_A: [2, 7] }
        ]);
        const pNA = [cfg.pA[1] - cfg.pA[0], cfg.pA[1]];
        const svg = createTreeSVG({
            a1: 'A', a2: 'Ā', pA1: `${cfg.pA[0]}/${cfg.pA[1]}`, pA2: `${pNA[0]}/${pNA[1]}`,
            b1: 'B', b2: 'B̄',
            pB1_A1: `${cfg.bA[0]}/${cfg.bA[1]}`, pB2_A1: `${cfg.bA[1] - cfg.bA[0]}/${cfg.bA[1]}`,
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
            solution: `
                <p><strong>a) Gesamtwahrscheinlichkeiten:</strong></p>
                <p>$P(B) = ${fracLatex(cfg.pAB[0], cfg.pAB[1])} + ${fracLatex(cfg.pNAB[0], cfg.pNAB[1])} = ${fracLatex(cfg.pB[0], cfg.pB[1])}$, also $P(\\bar{B}) = ${fracLatex(cfg.pB[1] - cfg.pB[0], cfg.pB[1])}$.</p>
                <p><strong>b) Umgekehrte bedingte Wahrscheinlichkeiten:</strong></p>
                <p>$P_B(A) = \\frac{P(A \\cap B)}{P(B)} = ${fracLatex(cfg.pBA[0], cfg.pBA[1])}$ und $P_{\\bar{B}}(A) = \\frac{P(A \\cap \\bar{B})}{P(\\bar{B})} = ${fracLatex(cfg.pNBA_A[0], cfg.pNBA_A[1])}$.</p>
                <p><strong>c) Unabhängigkeit:</strong> Da $P_B(A) \\ne P(A)$ (und $P_B(A) \\ne P_{\\bar{B}}(A)$), sind $A$ und $B$ <strong>stochastisch abhängig</strong>.</p>
            `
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
                    solution: `
                        <p><strong>a) Fehlende Wahrscheinlichkeit:</strong> $P(X = ${vals[miss]}) = 1 - ${fracLatex(sumKnown, den)} = ${fracLatex(pNum[miss], den)}$.</p>
                        <p><strong>b) Erwartungswert:</strong> $E(X) = ${fracLatex(expNum, den)} = ${fmtDE(expNum / den, 2)}$.</p>
                        <p><strong>c) $P(X \\ge ${vals[cutIdx]})$:</strong> $${fracLatex(pNum[cutIdx], den)} + ${fracLatex(pNum[cutIdx + 1], den)} = ${fracLatex(geNum, den)}$.</p>
                    `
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
                    solution: `
                        <p><strong>a) Tabelle:</strong> $P(X=${cfg.vals[0]}) = ${fracLatex(cfg.pNum[0], cfg.den)}$, $P(X=${cfg.vals[1]}) = ${fracLatex(cfg.pNum[1], cfg.den)}$, $P(X=${cfg.vals[2]}) = ${fracLatex(cfg.pNum[2], cfg.den)}$.</p>
                        <p><strong>b) Erwartungswert:</strong> $E(X) = ${cfg.vals.map((v, i) => `${v} \\cdot ${fracLatex(cfg.pNum[i], cfg.den)}`).join(' + ')} = ${fracLatex(expNum, cfg.den)} = ${fmtDE(expNum / cfg.den, 2)}$.</p>
                        <p><strong>c) $P(X \\le ${cfg.vals[1]})$:</strong> $${fracLatex(cfg.pNum[0], cfg.den)} + ${fracLatex(cfg.pNum[1], cfg.den)} = ${fracLatex(leNum, cfg.den)}$.</p>
                    `
                };
            }
            // type === 2: Negative und positive Punktewerte
            const cfg = pickFresh('t3_e2', [
                { vals: [-4, 0, 2, 6], pNum: [1, 2, 1, 1], den: 5 },
                { vals: [-2, 0, 4, 8], pNum: [2, 1, 2, 1], den: 6 },
                { vals: [-6, -2, 2, 6], pNum: [1, 1, 1, 1], den: 4 }
            ]);
            const expNum = cfg.vals.reduce((acc, v, i) => acc + v * cfg.pNum[i], 0);
            const posNum = cfg.vals.reduce((acc, v, i) => acc + (v > 0 ? cfg.pNum[i] : 0), 0);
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
                solution: `
                    <p><strong>a) $P(X > 0)$:</strong> $${fracLatex(posNum, cfg.den)}$.</p>
                    <p><strong>b) Erwartungswert:</strong> $E(X) = ${fracLatex(expNum, cfg.den)} = ${fmtDE(expNum / cfg.den, 2)}$ Punkte.</p>
                    <p><strong>c) Deutung:</strong> ${expNum > 0 ? 'Da $E(X) > 0$ ist, steigt der Punktestand langfristig an.' : (expNum === 0 ? 'Da $E(X) = 0$ ist, bleibt der Punktestand langfristig etwa ausgeglichen.' : 'Da $E(X) < 0$ ist, sinkt der Punktestand langfristig.')}</p>
                `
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
                    solution: `
                        <p><strong>a) Erwartungswert:</strong> $E(X) = ${c}$ (Symmetrie um $${c}$).</p>
                        <p><strong>b) Varianz &amp; $\\sigma$:</strong> $\\operatorname{Var}(X) = ${v * v} \\cdot ${fracLatex(2 * pNum, den)} = ${varVal} \\implies \\sigma = \\sqrt{${varVal}} = ${sigVal}$.</p>
                        <p><strong>c) Verschiebung:</strong> $E(Y) = ${c + shift}$, $\\sigma_Y = ${sigVal}$ (Verschiebung ändert die Streuung nicht).</p>
                    `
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
                    solution: `
                        <p><strong>a) Erwartungswert:</strong> $E(X) = ${cfg.a} \\cdot ${fracLatex(qN, cfg.pD)} + ${cfg.b} \\cdot ${fracLatex(cfg.pN, cfg.pD)} = ${cfg.exp}$.</p>
                        <p><strong>b) Varianz &amp; $\\sigma$:</strong> $\\operatorname{Var}(X) = (${cfg.a - cfg.exp})^2 \\cdot ${fracLatex(qN, cfg.pD)} + (${cfg.b - cfg.exp})^2 \\cdot ${fracLatex(cfg.pN, cfg.pD)} = ${cfg.varV} \\implies \\sigma = ${cfg.sig}$.</p>
                        <p><strong>c) Bedeutung:</strong> Der Wert $${cfg.exp}$ tritt in der Tabelle nicht auf – $E(X)$ ist der langfristige Durchschnittswert bei sehr vielen Wiederholungen.</p>
                    `
                };
            }
            // type === 2: Vergleich zweier Verteilungen X und Y mit gleichem E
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
                solution: `
                    <p><strong>a) Erwartungswerte:</strong> Wegen Symmetrie um $${cfg.c}$ gilt $E(X) = E(Y) = ${cfg.c}$ Tage.</p>
                    <p><strong>b) Varianzen:</strong> $\\operatorname{Var}(X) = ${cfg.dx}^2 \\cdot \\frac{1}{2} = ${varX}$ und $\\operatorname{Var}(Y) = ${cfg.dy}^2 \\cdot \\frac{1}{2} = ${varY}$.</p>
                    <p><strong>c) Entscheidung:</strong> Lieferant $X$ hat die deutlich kleinere Varianz ($${varX} < ${varY}$) und streut daher weniger – er ist planungssicherer.</p>
                `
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
                solution: `
                    <p><strong>a) $p$ und $q$:</strong> Aus $p + q = \\frac{1}{2}$ und $E(X) = ${exp}$ folgt $p = \\frac{1}{3}$ und $q = \\frac{1}{6}$.</p>
                    <p><strong>b) Varianz &amp; $\\sigma$:</strong> $\\operatorname{Var}(X) = ${varVal} \\implies \\sigma = ${sig}$.</p>
                    <p><strong>c) Skalierung:</strong> $\\operatorname{Var}(${scale}X) = ${scale * scale * varVal}$ und $\\sigma_{${scale}X} = ${scale * sig}$.</p>
                `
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
                solution: `
                    <p><strong>a) Wert $a$:</strong> $(${c - d}) \\cdot \\frac{1}{8} + ${c} \\cdot \\frac{3}{4} + a \\cdot \\frac{1}{8} = ${c} \\implies a = ${c + d}$.</p>
                    <p><strong>b) Varianz &amp; $\\sigma$:</strong> $\\operatorname{Var}(X) = (-${d})^2 \\cdot \\frac{1}{8} + 0 + ${d}^2 \\cdot \\frac{1}{8} = ${sig * sig} \\implies \\sigma = ${sig}$.</p>
                    <p><strong>c) Einfluss von $a$:</strong> Wird $a$ vergrößert, rückt der größte Wert weiter von den übrigen Werten weg – die Streuung $\\sigma$ wird größer.</p>
                `
            };
        }
        // type === 2: Lineare Transformation Y = kX + d rückwärts bestimmen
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
            solution: `
                <p><strong>a) Kennwerte von $X$:</strong> $E(X) = ${cfg.c}$, $\\operatorname{Var}(X) = ${sigX * sigX} \\implies \\sigma_X = ${sigX}$.</p>
                <p><strong>b) $k$ und $d$ bestimmen:</strong></p>
                <p>Aus $\\sigma_Y = k \\cdot \\sigma_X \\implies ${targetSig} = k \\cdot ${sigX} \\implies k = ${cfg.k}$.</p>
                <p>Aus $E(Y) = k \\cdot E(X) + d \\implies ${targetE} = ${cfg.k} \\cdot ${cfg.c} + d \\implies d = ${cfg.shift}$.</p>
                <p><strong>c) Varianz von $Y$:</strong> $\\operatorname{Var}(Y) = \\sigma_Y^2 = ${targetSig * targetSig}$.</p>
            `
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
                const netExp = x.reduce((acc, v, i) => acc + v * (p[i][0] / p[i][1]), 0) - einsatz;
                const isFair = Math.abs(netExp) < 1e-9;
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
                    solution: `
                        <p><strong>a) Reingewinne:</strong> $${g.join('\\text{ €}, \\; ')}\\text{ €}$.</p>
                        <p><strong>b) $E(G)$:</strong> $${fmtDE(netExp, 2)}\\text{ €}$.</p>
                        <p><strong>c) Fairness:</strong> ${isFair ? 'Da $E(G) = 0\\text{ €}$, ist das Spiel <strong>fair</strong>.' : (netExp < 0 ? 'Da $E(G) < 0$, ist das Spiel <strong>nicht fair</strong> (Vorteil Betreiber).' : 'Da $E(G) > 0$, ist das Spiel <strong>nicht fair</strong> (Vorteil Spieler).')}</p>
                    `
                };
            }
            if (type === 1) {
                const cfg = pickFresh('t4_e1', [
                    { g: [-2, 1, 5], p: [[1, 2], [1, 4], [1, 4]], exp: 0.5 },
                    { g: [-3, 0, 6], p: [[1, 2], [1, 4], [1, 4]], exp: 0 },
                    { g: [-4, 0, 6], p: [[1, 2], [1, 4], [1, 4]], exp: -0.5 }
                ]);
                const isFair = cfg.exp === 0;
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
                    solution: `
                        <p><strong>a) Erwarteter Reingewinn:</strong> $E(G) = ${fmtDE(cfg.exp, 2)}\\text{ €}$.</p>
                        <p><strong>b) Beurteilung:</strong> ${isFair ? 'Das Spiel ist <strong>fair</strong> ($E(G)=0$).' : (cfg.exp > 0 ? 'Günstig für den <strong>Spieler</strong> ($E(G) > 0$).' : 'Günstig für den <strong>Betreiber</strong> ($E(G) < 0$).')}</p>
                        <p><strong>c) Einsatzanpassung:</strong> ${isFair ? 'Keine Anpassung nötig.' : (cfg.exp > 0 ? `Der Einsatz müsste um $${fmtDE(cfg.exp, 2)}\\text{ €}$ erhöht werden.` : `Der Einsatz müsste um $${fmtDE(-cfg.exp, 2)}\\text{ €}$ gesenkt werden.`)}</p>
                    `
                };
            }
            // type === 2: Glücksrad im Text beschrieben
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
                solution: `
                    <p><strong>a) Erwartete Auszahlung:</strong> $E(X) = 0 + ${cfg.w2} \\cdot ${fracLatex(cfg.f2, cfg.fields)} + ${cfg.w3} \\cdot ${fracLatex(cfg.f3, cfg.fields)} = ${fmtDE(expX, 2)}\\text{ €}$.</p>
                    <p><strong>b) Vergleich mit Einsatz ($${cfg.einsatz}\\text{ €}$):</strong> ${verdict}</p>
                `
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
                const midContrib = cfg.midWin * (cfg.p[1][0] / cfg.p[1][1]);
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
                    solution: `
                        <p><strong>a) Faires $a$:</strong> Aus $E(X) = ${cfg.midWin} \\cdot ${fracLatex(cfg.p[1][0], cfg.p[1][1])} + a \\cdot ${fracLatex(cfg.p[2][0], cfg.p[2][1])} = ${cfg.einsatz}$ folgt $a = ${aFair}\\text{ €}$.</p>
                        <p><strong>b) Fairer Einsatz bei $a = ${cfg.aAlt}\\text{ €}$:</strong> $e = E(X) = ${fmtDE(eFairAlt, 2)}\\text{ €}$.</p>
                    `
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
                    solution: `
                        <p><strong>a) Fairer Einsatz:</strong> $e = E(X) = ${fmtDE(cfg.eFair, 2)}\\text{ €}$.</p>
                        <p><strong>b) Betreibergewinn:</strong> Pro Spiel gewinnt der Betreiber im Schnitt $${fmtDE(eHigh, 2)} - ${fmtDE(cfg.eFair, 2)} = 0{,}50\\text{ €}$, also bei $${cfg.nGames}$ Spielen insgesamt $${totalLoss}\\text{ €}$.</p>
                    `
                };
            }
            // type === 2: Zwei Spielvarianten vergleichen (exakte Dezimalwerte ohne TR)
            const cfg = pickFresh('t4_m2', [
                { eA: 2, pA: [1, 4], wA: 8, eB: 3, pB: [1, 4], wB: 10 },
                { eA: 3, pA: [1, 5], wA: 12, eB: 2, pB: [1, 4], wB: 8 },
                { eA: 2, pA: [1, 6], wA: 15, eB: 4, pB: [1, 2], wB: 8 }
            ]);
            const expGA = cfg.wA * (cfg.pA[0] / cfg.pA[1]) - cfg.eA;
            const expGB = cfg.wB * (cfg.pB[0] / cfg.pB[1]) - cfg.eB;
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
                solution: `
                    <p><strong>a) Erwartete Reingewinne:</strong></p>
                    <p>$E(G_A) = ${cfg.wA} \\cdot ${fracLatex(cfg.pA[0], cfg.pA[1])} - ${cfg.eA} = ${fmtDE(expGA, 2)}\\text{ €}$ und $E(G_B) = ${cfg.wB} \\cdot ${fracLatex(cfg.pB[0], cfg.pB[1])} - ${cfg.eB} = ${fmtDE(expGB, 2)}\\text{ €}$.</p>
                    <p><strong>b) Vergleich:</strong> ${Math.abs(expGA) < 1e-9 ? 'Spiel A ist fair.' : (Math.abs(expGB) < 1e-9 ? 'Spiel B ist fair.' : 'Keines der Spiele ist fair.')} Für den Spieler günstiger: <strong>${better}</strong>.</p>
                `
            };
        }

        // Schwer (LK, ohne TR): 3 strukturell verschiedene Typen
        const type = pickFresh('t4_s_type', [0, 1, 2]);
        if (type === 0) {
            const cfg = pickFresh('t4_s0', [
                { intro: 'Auf einem Schulfest kostet ein Spiel $2\\text{ €}$ Einsatz (2 faire Münzen):', items: ['0× Kopf: $0\\text{ €}$', '1× Kopf: $1\\text{ €}$', '2× Kopf: $a\\text{ €}$'], einsatz: 2, aFair: 6, games: 100, profit: 25, aProfit: 5 },
                { intro: 'Auf einem Sommerfest kostet ein Spiel $3\\text{ €}$ Einsatz (2 faire Münzen):', items: ['0× Zahl: $0\\text{ €}$', '1× Zahl: $2\\text{ €}$', '2× Zahl: $a\\text{ €}$'], einsatz: 3, aFair: 8, games: 100, profit: 50, aProfit: 6 },
                { intro: 'Ein Glücksrad mit 8 gleich großen Feldern kostet $2\\text{ €}$ Einsatz (4× Niete, 3× Klein, 1× Haupt):', items: ['Niete: $0\\text{ €}$', 'Kleingewinn: $2\\text{ €}$', 'Hauptgewinn: $a\\text{ €}$'], einsatz: 2, aFair: 10, games: 80, profit: 20, aProfit: 8 }
            ]);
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
                solution: `
                    <p><strong>a) Faires $a$:</strong> Aus $E(X) = ${cfg.einsatz}\\text{ €}$ folgt $a = ${cfg.aFair}\\text{ €}$.</p>
                    <p><strong>b) Überschussplanung:</strong> Pro Spiel wird ein Überschuss von $\\frac{${cfg.profit}}{${cfg.games}} = ${fmtDE(cfg.profit / cfg.games, 2)}\\text{ €}$ benötigt. Damit muss $E(X) = ${fmtDE(cfg.einsatz - cfg.profit / cfg.games, 2)}\\text{ €}$ sein, was $a = ${cfg.aProfit}\\text{ €}$ ergibt.</p>
                `
            };
        }
        if (type === 1) {
            const cfg = pickFresh('t4_s1', [
                { N: 8, einsatz: 2, win: 8, kFair: 2 },
                { N: 12, einsatz: 3, win: 9, kFair: 4 },
                { N: 10, einsatz: 2, win: 10, kFair: 2 },
                { N: 12, einsatz: 2, win: 8, kFair: 3 }
            ]);
            const newExp = ((cfg.kFair - 1) * cfg.win) / cfg.N - cfg.einsatz;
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
                solution: `
                    <p><strong>a) Anzahl $k$:</strong> $E(X) = \\frac{k}{${cfg.N}} \\cdot ${cfg.win} = ${cfg.einsatz} \\iff k = ${cfg.kFair}$ Gewinnfelder.</p>
                    <p><strong>b) Ein Gewinnfeld weniger:</strong> $E(G) = \\frac{${cfg.kFair - 1}}{${cfg.N}} \\cdot ${cfg.win} - ${cfg.einsatz} = ${fmtDE(newExp, 2)}\\text{ €}$.</p>
                `
            };
        }
        // type === 2: Spiel mit "Einsatz zurück" (Freispiel) + Regeländerung
        const cfg = pickFresh('t4_s2', [
            { einsatz: 2, pFree: [1, 2], pWin: [1, 6], aFair: 6, newE: 3 },
            { einsatz: 4, pFree: [1, 4], pWin: [1, 4], aFair: 12, newE: 5 },
            { einsatz: 3, pFree: [1, 3], pWin: [1, 6], aFair: 12, newE: 4 }
        ]);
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
            solution: `
                <p><strong>a) Faires $a$:</strong> $${cfg.einsatz} \\cdot ${fracLatex(cfg.pFree[0], cfg.pFree[1])} + a \\cdot ${fracLatex(cfg.pWin[0], cfg.pWin[1])} = ${cfg.einsatz} \\implies a = ${cfg.aFair}\\text{ €}$.</p>
                <p><strong>b) Neuer fairer Einsatz:</strong> $e_{\\text{neu}} = ${2 * cfg.einsatz} \\cdot ${fracLatex(cfg.pFree[0], cfg.pFree[1])} + ${cfg.aFair} \\cdot ${fracLatex(cfg.pWin[0], cfg.pWin[1])} = ${cfg.newE}\\text{ €}$.</p>
            `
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
                    solution: `
                        <p><strong>a) Binomialkoeffizient:</strong> $\\binom{${cfg.n}}{${cfg.k}} = ${coeff}$ (Anzahl der Pfade mit genau ${cfg.k} Treffern).</p>
                        <p><strong>b) Genau ${cfg.k} Treffer:</strong> $P(X = ${cfg.k}) = \\frac{${coeff}}{${den}} = ${fracLatex(coeff, den)}$.</p>
                        <p><strong>c) Mindestens 1 Treffer:</strong> $P(X \\ge 1) = 1 - \\frac{1}{${den}} = \\frac{${den - 1}}{${den}}$.</p>
                    `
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
                    solution: `
                        <p><strong>a) Einzelwahrscheinlichkeiten:</strong> $P(X=0) = \\frac{${num0}}{${den}}$ und $P(X=1) = 3 \\cdot \\frac{${cfg.pN}}{${cfg.pD}} \\cdot \\left(\\frac{${qN}}{${cfg.pD}}\\right)^2 = \\frac{${num1}}{${den}}$.</p>
                        <p><strong>b) Höchstens 1 Treffer:</strong> $P(X \\le 1) = \\frac{${num0 + num1}}{${den}} = ${fracLatex(num0 + num1, den)}$.</p>
                    `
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
                solution: `
                    <p><strong>a) Binomialkoeffizienten:</strong> $\\binom{${cfg.b1[0]}}{${cfg.b1[1]}} = ${nCr(cfg.b1[0], cfg.b1[1])}$ und $\\binom{${cfg.b2[0]}}{${cfg.b2[1]}} = ${nCr(cfg.b2[0], cfg.b2[1])}$.</p>
                    <p><strong>b) Kette:</strong> $P(X = ${cfg.n}) = \\frac{${numAll}}{${den}}$ und $P(X \\le ${cfg.n - 1}) = 1 - \\frac{${numAll}}{${den}} = ${fracLatex(den - numAll, den)}$.</p>
                `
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
                const numK = nCr(n, k) * Math.pow(pN, k) * Math.pow(qN, n - k);
                const numGe2 = denN - Math.pow(qN, n) - n * pN * Math.pow(qN, n - 1);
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
                    solution: `
                        <p><strong>a) Begründung:</strong> Genau zwei Ausgänge (Treffer/Niete) und konstantes $p = \\frac{${pN}}{${pD}}$ bei ${n} unabhängigen Durchgängen.</p>
                        <p><strong>b) Genau ${k} Treffer:</strong> $P(X = ${k}) = ${fracLatex(numK, denN)}$.</p>
                        <p><strong>c) Mindestens 2 Treffer:</strong> $P(X \\ge 2) = 1 - P(X \\le 1) = ${fracLatex(numGe2, denN)}$.</p>
                    `
                };
            }
            if (type === 1) {
                const cfg = pickFresh('t5_m1', [
                    { n: 4, pN: 1, pD: 3 }, { n: 4, pN: 1, pD: 2 }, { n: 3, pN: 2, pD: 3 }
                ]);
                const qN = cfg.pD - cfg.pN;
                const den = Math.pow(cfg.pD, cfg.n);
                const singlePath = Math.pow(cfg.pN, 2) * Math.pow(qN, cfg.n - 2);
                const allPaths = nCr(cfg.n, 2) * singlePath;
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
                    solution: `
                        <p><strong>a) Feste Reihenfolge (1 Pfad):</strong> $\\left(\\frac{${cfg.pN}}{${cfg.pD}}\\right)^2 \\cdot \\left(\\frac{${qN}}{${cfg.pD}}\\right)^{${cfg.n - 2}} = ${fracLatex(singlePath, den)}$.</p>
                        <p><strong>b) Beliebige Reihenfolge:</strong> $\\binom{${cfg.n}}{2} \\cdot ${fracLatex(singlePath, den)} = ${fracLatex(allPaths, den)}$.</p>
                        <p><strong>c) Faktor:</strong> Genau um den Binomialkoeffizienten $\\binom{${cfg.n}}{2} = ${nCr(cfg.n, 2)}$, da es so viele verschiedene Reihenfolgen für 2 Treffer gibt.</p>
                    `
                };
            }
            // type === 2: Erwartungswert μ und Wahrscheinlichkeit P(X = μ)
            const cfg = pickFresh('t5_m2', [
                { n: 4, pN: 1, pD: 2, mu: 2 },
                { n: 3, pN: 1, pD: 3, mu: 1 },
                { n: 3, pN: 2, pD: 3, mu: 2 }
            ]);
            const qN = cfg.pD - cfg.pN;
            const den = Math.pow(cfg.pD, cfg.n);
            const numMu = nCr(cfg.n, cfg.mu) * Math.pow(cfg.pN, cfg.mu) * Math.pow(qN, cfg.n - cfg.mu);
            let numMore = 0;
            for (let k = cfg.mu + 1; k <= cfg.n; k++) {
                numMore += nCr(cfg.n, k) * Math.pow(cfg.pN, k) * Math.pow(qN, cfg.n - k);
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
                solution: `
                    <p><strong>a) Erwartungswert:</strong> $\\mu = ${cfg.n} \\cdot \\frac{${cfg.pN}}{${cfg.pD}} = ${cfg.mu}$.</p>
                    <p><strong>b) $P(X = ${cfg.mu})$:</strong> $\\binom{${cfg.n}}{${cfg.mu}} \\cdot \\left(\\frac{${cfg.pN}}{${cfg.pD}}\\right)^{${cfg.mu}} \\cdot \\left(\\frac{${qN}}{${cfg.pD}}\\right)^{${cfg.n - cfg.mu}} = ${fracLatex(numMu, den)}$.</p>
                    <p><strong>c) $P(X > ${cfg.mu})$:</strong> $${fracLatex(numMore, den)}$.</p>
                `
            };
        }

        // Schwer (LK, ohne TR): 3 strukturell verschiedene Typen
        const type = pickFresh('t5_s_type', [0, 1, 2]);
        if (type === 0) {
            const cfg = pickFresh('t5_s0', [
                { ctx: 'Bei einem Multiple-Choice-Test ($p = \\frac{1}{4}$) werden Fragen geraten.', term: '1 - \\left(\\frac{3}{4}\\right)^5 - 5 \\cdot \\frac{1}{4} \\cdot \\left(\\frac{3}{4}\\right)^4', meaningMath: 'P(X \\ge 2)', meaningText: 'Mindestens 2 von 5 Fragen sind richtig.', n2: 3, k2: 2, pN: 1, pD: 4 },
                { ctx: 'Ein Schütze trifft mit $p = \\frac{1}{3}$.', term: '1 - \\left(\\frac{2}{3}\\right)^6', meaningMath: 'P(X \\ge 1)', meaningText: 'Bei 6 Schüssen wird mindestens einmal getroffen.', n2: 4, k2: 3, pN: 1, pD: 3 },
                { ctx: 'In einer Produktion ist jedes 5. Teil zweiter Wahl ($p = \\frac{1}{5}$).', term: '\\left(\\frac{4}{5}\\right)^4 + 4 \\cdot \\frac{1}{5} \\cdot \\left(\\frac{4}{5}\\right)^3', meaningMath: 'P(X \\le 1)', meaningText: 'Unter 4 Teilen ist höchstens eines zweiter Wahl.', n2: 3, k2: 2, pN: 1, pD: 5 }
            ]);
            const qN = cfg.pD - cfg.pN;
            const numB = nCr(cfg.n2, cfg.k2) * Math.pow(cfg.pN, cfg.k2) * Math.pow(qN, cfg.n2 - cfg.k2);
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
                solution: `
                    <p><strong>a) Bedeutung:</strong> $${cfg.meaningMath}$: „${cfg.meaningText}“</p>
                    <p><strong>b) Berechnung:</strong> $P(X = ${cfg.k2}) = ${fracLatex(numB, denB)}$.</p>
                    <p><strong>c) Nachweis:</strong> $\\binom{n}{2} = \\frac{n!}{2!(n-2)!} = \\frac{n(n-1)(n-2)!}{2(n-2)!} = \\frac{n(n-1)}{2}$.</p>
                `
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
                solution: `
                    <p><strong>a) Parameter $p$:</strong> $(1 - p)^{${cfg.n}} = \\frac{${cfg.p0N}}{${cfg.p0D}} \\implies 1 - p = \\frac{${qN}}{${cfg.pD}} \\implies p = \\frac{${cfg.pN}}{${cfg.pD}}$.</p>
                    <p><strong>b) Wahrscheinlichkeiten:</strong> $P(X = 1) = ${fracLatex(num1, den)}$ und $P(X \\ge 1) = 1 - \\frac{${cfg.p0N}}{${cfg.p0D}} = ${fracLatex(cfg.p0D - cfg.p0N, cfg.p0D)}$.</p>
                `
            };
        }
        // type === 2: Zwei Bernoulli-Ketten vergleichen ohne TR
        const cfg = pickFresh('t5_s2', [
            { n1: 2, p1: [1, 2], n2: 3, p2: [1, 3], ge1: [3, 4], ge2: [19, 27], winner: 'Kette 1' },
            { n1: 2, p1: [1, 3], n2: 3, p2: [1, 4], ge1: [5, 9], ge2: [37, 64], winner: 'Kette 2' },
            { n1: 3, p1: [1, 2], n2: 2, p2: [2, 3], ge1: [7, 8], ge2: [8, 9], winner: 'Kette 2' }
        ]);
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
            solution: `
                <p><strong>a) Mindestens ein Treffer:</strong></p>
                <p>Kette 1: $1 - \\left(${fracLatex(cfg.p1[1] - cfg.p1[0], cfg.p1[1])}\\right)^{${cfg.n1}} = ${fracLatex(cfg.ge1[0], cfg.ge1[1])}$.</p>
                <p>Kette 2: $1 - \\left(${fracLatex(cfg.p2[1] - cfg.p2[0], cfg.p2[1])}\\right)^{${cfg.n2}} = ${fracLatex(cfg.ge2[0], cfg.ge2[1])}$.</p>
                <p><strong>b) Vergleich:</strong> Durch Kreuzmultiplikation ergibt sich: <strong>${cfg.winner}</strong> hat die größere Wahrscheinlichkeit.</p>
            `
        };
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
