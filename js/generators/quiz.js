/* ============================================================================
   Kopfrechen-Quiz Generatoren (16 Multiple-Choice-Typen: Analysis & Stochastik)
   Alle Aufgaben sind komplett ohne Taschenrechner in 5–20 Sekunden lösbar.
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { pick, pickFresh, shuffle, fmtDE, fracLatex, signedConst, nCr } = MT.utils;

    /** Baut ein fertiges Quiz-Objekt mit 4 eindeutigen, gemischten Antwortmöglichkeiten */
    function makeQuestion({ category, topic, formulaId, prompt, correct, distractors, explanation }) {
        const uniqueWrong = [];
        for (const d of distractors) {
            if (d !== correct && !uniqueWrong.includes(d)) {
                uniqueWrong.push(d);
            }
            if (uniqueWrong.length === 3) break;
        }
        const entries = shuffle([
            { text: correct, isCorrect: true },
            ...uniqueWrong.map(text => ({ text, isCorrect: false }))
        ]);
        const correctIndex = entries.findIndex(e => e.isCorrect);
        return {
            category,
            topic,
            formulaId: formulaId || null,
            prompt,
            options: entries.map(e => e.text),
            correctIndex,
            explanation
        };
    }

    /* ========================================================================
       ANALYSIS (8 Kopfrechen-Typen)
       ======================================================================== */
    const ANALYSIS_GENERATORS = [
        // 1. Ableitung an einer Stelle im Kopf
        () => {
            const cfg = pickFresh('q_deriv', [
                { a: 2, b: -3, c: 4, d: 5, x: 1 },
                { a: 1, b: 2, c: -5, d: 7, x: 2 },
                { a: 3, b: -1, c: 2, d: -4, x: 1 },
                { a: 1, b: -4, c: 3, d: 2, x: 2 },
                { a: 2, b: 3, c: -1, d: 6, x: -1 },
                { a: 1, b: 3, c: 2, d: -5, x: -2 }
            ]);
            const { a, b, c, d, x } = cfg;
            const val = 3 * a * x * x + 2 * b * x + c;
            const wrongFunc = a * x * x * x + b * x * x + c * x + d; // f(x) statt f'(x)
            const wrongDerivNoCoef = a * x * x + b * x + c; // Exponenten nicht vorgezogen
            const wrongSign = val === 0 ? 2 : -val;
            const aStr = a === 1 ? '' : `${a}`;
            const bStr = b > 0 ? `+ ${b === 1 ? '' : b}x^2` : `- ${Math.abs(b) === 1 ? '' : Math.abs(b)}x^2`;
            const cStr = c > 0 ? `+ ${c === 1 ? '' : c}x` : `- ${Math.abs(c) === 1 ? '' : Math.abs(c)}x`;
            const dStr = signedConst(d, 0);

            return makeQuestion({
                category: 'Analysis',
                topic: 'Ableitung im Kopf',
                formulaId: 'steigung_tangente',
                prompt: `Gegeben ist $f(x) = ${aStr}x^3 ${bStr} ${cStr} ${dStr}$. Welchen Wert hat die Ableitung $f'(${x})$?`,
                correct: `$${val}$`,
                distractors: [
                    `$${wrongFunc}$`,
                    `$${wrongDerivNoCoef}$`,
                    `$${wrongSign}$`,
                    `$${val + 2}$`,
                    `$${val - 2}$`
                ],
                explanation: `$f'(x) = ${3 * a}x^2 ${2 * b >= 0 ? '+ ' + 2 * b : '- ' + Math.abs(2 * b)}x ${signedConst(c, 0)}$. Einsetzen von $x = ${x}$ ergibt $f'(${x}) = ${3 * a * x * x} ${2 * b * x >= 0 ? '+ ' + 2 * b * x : '- ' + Math.abs(2 * b * x)} ${signedConst(c, 0)} = ${val}$.`
            });
        },

        // 2. Stammfunktion im Kopf erkennen
        () => {
            const cfg = pickFresh('q_antideriv', [
                { a: 6, n: 2, c: 4 },
                { a: 9, n: 2, c: -2 },
                { a: 8, n: 3, c: 5 },
                { a: 4, n: 3, c: -3 },
                { a: 12, n: 2, c: 1 },
                { a: 10, n: 4, c: -4 }
            ]);
            const { a, n, c } = cfg;
            const k = a / (n + 1);
            const kStr = k === 1 ? '' : `${k}`;
            const cTerm = c > 0 ? `+ ${c}x` : `- ${Math.abs(c)}x`;
            const cConst = signedConst(c, 0);
            const derivCoef = a * n;

            return makeQuestion({
                category: 'Analysis',
                topic: 'Stammfunktion im Kopf',
                formulaId: 'stammfunktion',
                prompt: `Welche Funktion $F(x)$ ist eine Stammfunktion von $f(x) = ${a}x^${n} ${cConst}$?`,
                correct: `$F(x) = ${kStr}x^${n + 1} ${cTerm}$`,
                distractors: [
                    `$F(x) = ${a}x^${n + 1} ${cTerm}$`,
                    `$F(x) = ${derivCoef}x^${n - 1}$`,
                    `$F(x) = ${kStr}x^${n + 1} ${cConst}$`,
                    `$F(x) = ${k + 1}x^${n + 1} ${cTerm}$`
                ],
                explanation: `Exponent um $1$ erhöhen ($x^${n} \\to x^${n + 1}$) und durch den neuen Exponenten teilen: $\\frac{${a}}{${n + 1}} = ${k}$. Aus der Konstanten $${c}$ wird $${c}x$.`
            });
        },

        // 3. Schnelles bestimmtes Integral im Kopf (Standard + Symmetrie-Trick)
        () => {
            const useSym = pick([true, false, false]);
            if (useSym) {
                const cfg = pickFresh('q_int_sym', [
                    { a: 3, c: 2, d: -5 },
                    { a: 4, c: 1, d: 3 },
                    { a: 2, c: 5, d: -2 },
                    { a: 5, c: 4, d: -1 }
                ]);
                const { a, c, d } = cfg;
                const cStr = c === 1 ? '' : `${c}`;
                const dStr = d > 0 ? `+ ${d}x` : `- ${Math.abs(d)}x`;
                return makeQuestion({
                    category: 'Analysis',
                    topic: 'Integral & Symmetrie',
                    formulaId: 'flaecheninhalt_integral',
                    prompt: `Berechne im Kopf den Wert des Integrals $\\int_{-${a}}^{${a}} (${cStr}x^3 ${dStr})\\,dx$.`,
                    correct: `$0$`,
                    distractors: [
                        `$${2 * a * a}$`,
                        `$${c * a * a}$`,
                        `$-${a * a}$`,
                        `$${2 * a}$`
                    ],
                    explanation: `Der Integrand hat nur ungerade Exponenten ($x^3$ und $x^1$) und ist damit punktsymmetrisch zum Ursprung. Auf einem symmetrischen Intervall $[-${a}; ${a}]$ heben sich die Teilflächen exakt auf $\\implies 0$.`
                });
            }

            const cfg = pickFresh('q_int_basic', [
                { coef: 3, pow: 2, b: 2, ans: 8, Fstr: 'x^3' },
                { coef: 3, pow: 2, b: 3, ans: 27, Fstr: 'x^3' },
                { coef: 6, pow: 2, b: 2, ans: 16, Fstr: '2x^3' },
                { coef: 4, pow: 3, b: 2, ans: 16, Fstr: 'x^4' },
                { coef: 2, pow: 1, b: 5, ans: 25, Fstr: 'x^2' },
                { coef: 6, pow: 1, b: 3, ans: 27, Fstr: '3x^2' }
            ]);
            const xPow = cfg.pow === 1 ? 'x' : `x^${cfg.pow}`;
            return makeQuestion({
                category: 'Analysis',
                topic: 'Bestimmtes Integral im Kopf',
                formulaId: 'flaecheninhalt_integral',
                prompt: `Welchen Wert hat das bestimmte Integral $\\int_0^{${cfg.b}} ${cfg.coef}${xPow}\\,dx$?`,
                correct: `$${cfg.ans}$`,
                distractors: [
                    `$${cfg.coef * Math.pow(cfg.b, cfg.pow)}$`,
                    `$${cfg.ans / 2}$`,
                    `$${cfg.ans * 2}$`,
                    `$${cfg.ans + cfg.b}$`
                ],
                explanation: `Stammfunktion ist $F(x) = ${cfg.Fstr}$. Damit gilt $F(${cfg.b}) - F(0) = ${cfg.ans} - 0 = ${cfg.ans}$.`
            });
        },

        // 4. Nullstellen im Kopf
        () => {
            const mode = pick([0, 1, 2]);
            if (mode === 0) {
                const k = pickFresh('q_null_ausk', [3, 4, 5, 6, 7, 8]);
                return makeQuestion({
                    category: 'Analysis',
                    topic: 'Nullstellen (Ausklammern)',
                    formulaId: 'nullstellen',
                    prompt: `Welche Nullstellen hat die Funktion $f(x) = x^2 - ${k}x$?`,
                    correct: `$x_1 = 0$ und $x_2 = ${k}$`,
                    distractors: [
                        `Nur $x = ${k}$`,
                        `$x_1 = 0$ und $x_2 = -${k}$`,
                        `$x_1 = -${k}$ und $x_2 = ${k}$`
                    ],
                    explanation: `$x$ ausklammern: $x(x - ${k}) = 0$. Nach dem Satz vom Nullprodukt gilt $x_1 = 0$ oder $x_2 = ${k}$ (niemals durch $x$ teilen!).`
                });
            }
            if (mode === 1) {
                const k = pickFresh('q_null_quad', [2, 3, 4, 5, 6]);
                return makeQuestion({
                    category: 'Analysis',
                    topic: 'Nullstellen (Reinquadratisch)',
                    formulaId: 'nullstellen',
                    prompt: `Welche Nullstellen hat $f(x) = x^2 - ${k * k}$?`,
                    correct: `$x_1 = -${k}$ und $x_2 = ${k}$`,
                    distractors: [
                        `Nur $x = ${k}$`,
                        `$x_1 = 0$ und $x_2 = ${k * k}$`,
                        `Keine reellen Nullstellen`
                    ],
                    explanation: `$x^2 = ${k * k} \\implies x = \\pm\\sqrt{${k * k}} = \\pm ${k}$ (beide Vorzeichen beachten!).`
                });
            }
            const pair = pickFresh('q_null_lin', [
                { a: 2, b: 5 }, { a: 3, b: 4 }, { a: 1, b: 6 }, { a: 4, b: 2 }
            ]);
            return makeQuestion({
                category: 'Analysis',
                topic: 'Nullstellen (Nullprodukt)',
                formulaId: 'nullstellen',
                prompt: `Welche Nullstellen besitzt $f(x) = (x - ${pair.a})(x + ${pair.b})$?`,
                correct: `$x_1 = ${pair.a}$ und $x_2 = -${pair.b}$`,
                distractors: [
                    `$x_1 = -${pair.a}$ und $x_2 = ${pair.b}$`,
                    `$x_1 = ${pair.a}$ und $x_2 = ${pair.b}$`,
                    `$x_1 = 0$ und $x_2 = ${pair.a - pair.b}$`
                ],
                explanation: `Ein Produkt ist $0$, wenn ein Faktor $0$ ist: $x - ${pair.a} = 0 \\implies x_1 = ${pair.a}$ und $x + ${pair.b} = 0 \\implies x_2 = -${pair.b}$.`
            });
        },

        // 5. Symmetrie sofort erkennen
        () => {
            const item = pickFresh('q_sym', [
                {
                    fn: 'f(x) = 2x^4 - 5x^2 + 3',
                    ans: 'Achsensymmetrisch zur $y$-Achse',
                    exp: 'Es kommen nur gerade Exponenten vor ($x^4$, $x^2$ und $3 = 3x^0$), daher gilt $f(-x) = f(x)$.'
                },
                {
                    fn: 'f(x) = -x^5 + 4x^3 - 2x',
                    ans: 'Punktsymmetrisch zum Ursprung',
                    exp: 'Es kommen ausschließlich ungerade Exponenten vor ($x^5, x^3, x^1$) und kein absolutes Glied, daher $f(-x) = -f(x)$.'
                },
                {
                    fn: 'f(x) = x^3 - 3x + 2',
                    ans: 'Weder achsen- noch punktsymmetrisch (Standard)',
                    exp: 'Die Konstante $+2$ hat den geraden Exponenten $x^0$, während $x^3$ und $x$ ungerade sind – gemischte Exponenten!'
                },
                {
                    fn: 'f(x) = 3x^4 + x^3 - 2x^2',
                    ans: 'Weder achsen- noch punktsymmetrisch (Standard)',
                    exp: 'Gerade ($x^4, x^2$) und ungerade ($x^3$) Exponenten sind gemischt.'
                },
                {
                    fn: 'f(x) = -0{,}5x^6 + 7x^2',
                    ans: 'Achsensymmetrisch zur $y$-Achse',
                    exp: 'Alle vorkommenden Exponenten ($6$ und $2$) sind gerade.'
                }
            ]);
            return makeQuestion({
                category: 'Analysis',
                topic: 'Symmetrie erkennen',
                formulaId: 'rekonstruktion',
                prompt: `Welche Symmetrie hat der Graph der Funktion $${item.fn}$?`,
                correct: item.ans,
                distractors: [
                    'Achsensymmetrisch zur $y$-Achse',
                    'Punktsymmetrisch zum Ursprung',
                    'Weder achsen- noch punktsymmetrisch (Standard)',
                    'Achsensymmetrisch zur $x$-Achse'
                ],
                explanation: item.exp
            });
        },

        // 6. Extrem- & Wendepunkt-Kriterien
        () => {
            const item = pickFresh('q_krit', [
                {
                    cond: "$f'(2) = 0$ und $f''(2) = -6$",
                    ans: 'Lokaler Hochpunkt',
                    exp: "Notwendig $f'(2) = 0$ und hinreichend $f''(2) < 0$ (Rechtskrümmung) $\\implies$ Hochpunkt."
                },
                {
                    cond: "$f'(-1) = 0$ und $f''(-1) = 4$",
                    ans: 'Lokaler Tiefpunkt',
                    exp: "Notwendig $f'(-1) = 0$ und hinreichend $f''(-1) > 0$ (Linkskrümmung) $\\implies$ Tiefpunkt."
                },
                {
                    cond: "$f'(3) = 0$, $f''(3) = 0$ und $f'''(3) = 6$",
                    ans: 'Sattelpunkt (Terrassenpunkt)',
                    exp: "Wegen $f''(3)=0$ und $f'''(3) \\ne 0$ liegt ein Wendepunkt vor; wegen $f'(3)=0$ hat er eine waagerechte Tangente $\\implies$ Sattelpunkt."
                },
                {
                    cond: "$f'(1) = 2$, $f''(1) = 0$ und $f'''(1) = -3$",
                    ans: 'Wendepunkt (ohne waagerechte Tangente)',
                    exp: "$f''(1) = 0$ und $f'''(1) \\ne 0$ weisen einen Wendepunkt nach; da $f'(1) = 2 \\ne 0$, ist es kein Sattelpunkt."
                }
            ]);
            return makeQuestion({
                category: 'Analysis',
                topic: 'Hinreichende Bedingungen',
                formulaId: 'optimierung',
                prompt: `Für eine Funktion $f$ gilt an der Stelle $x_0$: ${item.cond}. Was liegt dort sicher vor?`,
                correct: item.ans,
                distractors: [
                    'Lokaler Hochpunkt',
                    'Lokaler Tiefpunkt',
                    'Sattelpunkt (Terrassenpunkt)',
                    'Wendepunkt (ohne waagerechte Tangente)'
                ],
                explanation: item.exp
            });
        },

        // 7. Rekonstruktionsbedingungen übersetzen
        () => {
            const item = pickFresh('q_reko', [
                {
                    text: '„Der Graph von $f$ berührt die $x$-Achse bei $x = 3$.“',
                    ans: '$f(3) = 0$ und $f\'(3) = 0$',
                    distractors: [
                        '$f(3) = 0$ und $f\'\'(3) = 0$',
                        'Nur $f(3) = 0$',
                        '$f(0) = 3$ und $f\'(0) = 0$'
                    ],
                    exp: '„Berührt die $x$-Achse“ bedeutet: Nullstelle ($f(3)=0$) UND waagerechte Tangente ($f\'(3)=0$).'
                },
                {
                    text: '„Der Graph hat bei $x = 2$ eine Wendetangente mit der Steigung $-4$.“',
                    ans: '$f\'\'(2) = 0$ und $f\'(2) = -4$',
                    distractors: [
                        '$f\'(2) = 0$ und $f\'\'(2) = -4$',
                        '$f(2) = -4$ und $f\'\'(2) = 0$',
                        '$f\'\'(2) = -4$ und $f(2) = 0$'
                    ],
                    exp: 'Wendestelle liefert $f\'\'(2) = 0$, die Steigung der Tangente dort liefert $f\'(2) = -4$.'
                },
                {
                    text: '„Der Graph schneidet die $y$-Achse bei $5$ mit der Steigung $2$.“',
                    ans: '$f(0) = 5$ und $f\'(0) = 2$',
                    distractors: [
                        '$f(5) = 0$ und $f\'(5) = 2$',
                        '$f(0) = 2$ und $f\'(0) = 5$',
                        '$f(0) = 5$ und $f\'\'(0) = 2$'
                    ],
                    exp: 'Auf der $y$-Achse ist $x = 0$, also Funktionswert $f(0) = 5$ und Steigung $f\'(0) = 2$.'
                },
                {
                    text: '„Der Graph besitzt im Punkt $H(1 \\mid 4)$ einen Hochpunkt.“',
                    ans: '$f(1) = 4$ und $f\'(1) = 0$',
                    distractors: [
                        '$f(4) = 1$ und $f\'(4) = 0$',
                        '$f(1) = 4$ und $f\'\'(1) = 0$',
                        '$f\'(1) = 4$ und $f(1) = 0$'
                    ],
                    exp: 'Punkt $H(1 \\mid 4)$ gibt $f(1) = 4$; Hochpunkt liefert die notwendige Bedingung $f\'(1) = 0$.'
                }
            ]);
            return makeQuestion({
                category: 'Analysis',
                topic: 'Rekonstruktion übersetzen',
                formulaId: 'rekonstruktion',
                prompt: `Welche Gleichungen folgen aus der Aussage: ${item.text}`,
                correct: item.ans,
                distractors: item.distractors,
                explanation: item.exp
            });
        },

        // 8. Geradensteigung im Kopf
        () => {
            const cfg = pickFresh('q_slope', [
                { x1: 1, y1: 2, x2: 4, y2: 11 },
                { x1: 2, y1: 7, x2: 5, y2: 1 },
                { x1: -1, y1: 3, x2: 3, y2: 11 },
                { x1: 0, y1: 8, x2: 4, y2: 0 },
                { x1: 2, y1: -3, x2: 6, y2: 5 }
            ]);
            const dy = cfg.y2 - cfg.y1;
            const dx = cfg.x2 - cfg.x1;
            const m = dy / dx;
            const wrongInv = Math.round((dx / dy) * 100) / 100;
            return makeQuestion({
                category: 'Analysis',
                topic: 'Steigung im Kopf',
                formulaId: 'gerade_zwei_punkte',
                prompt: `Welche Steigung $m$ hat die Gerade durch $A(${cfg.x1} \\mid ${cfg.y1})$ und $B(${cfg.x2} \\mid ${cfg.y2})$?`,
                correct: `$m = ${m}$`,
                distractors: [
                    `$m = ${-m}$`,
                    `$m = ${dy}$`,
                    `$m = ${fmtDE(wrongInv, 2)}$`,
                    `$m = ${m + 1}$`
                ],
                explanation: `$m = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{${cfg.y2} - (${cfg.y1})}{${cfg.x2} - (${cfg.x1})} = \\frac{${dy}}{${dx}} = ${m}$.`
            });
        }
    ];

    /* ========================================================================
       STOCHASTIK (8 Kopfrechen-Typen)
       ======================================================================== */
    const STOCHASTIK_GENERATORS = [
        // 9. Binomialkoeffizient im Kopf
        () => {
            const cfg = pickFresh('q_ncr', [
                { n: 5, k: 2 }, { n: 6, k: 2 }, { n: 7, k: 2 },
                { n: 5, k: 3 }, { n: 6, k: 3 }, { n: 4, k: 2 },
                { n: 8, k: 1 }, { n: 9, k: 0 }, { n: 7, k: 6 }
            ]);
            const ans = nCr(cfg.n, cfg.k);
            const wrongProd = cfg.n * cfg.k;
            const wrongNoDiv = cfg.k === 2 ? cfg.n * (cfg.n - 1) : (cfg.k === 3 ? cfg.n * (cfg.n - 1) : cfg.n + cfg.k);
            return makeQuestion({
                category: 'Stochastik',
                topic: 'Binomialkoeffizient im Kopf',
                formulaId: 'bernoulli_klein',
                prompt: `Berechne den Binomialkoeffizienten $\\binom{${cfg.n}}{${cfg.k}}$ im Kopf.`,
                correct: `$${ans}$`,
                distractors: [
                    `$${wrongNoDiv}$`,
                    `$${wrongProd}$`,
                    `$${ans + cfg.n}$`,
                    `$${Math.max(0, ans - 2)}$`,
                    `$${cfg.n}$`
                ],
                explanation: cfg.k === 0
                    ? `Für jedes $n$ gilt $\\binom{n}{0} = 1$ (es gibt genau 1 Möglichkeit, nichts auszuwählen).`
                    : `$\\binom{${cfg.n}}{${cfg.k}} = \\frac{${cfg.n}!}{${cfg.k}! \\cdot ${cfg.n - cfg.k}!} = ${ans}$.`
            });
        },

        // 10. Erwartungswert mu = n * p im Kopf
        () => {
            const cfg = pickFresh('q_mu', [
                { n: 40, pStr: '0{,}25', p: 0.25 },
                { n: 60, pStr: '\\frac{1}{6}', p: 1 / 6 },
                { n: 80, pStr: '0{,}2', p: 0.2 },
                { n: 50, pStr: '0{,}4', p: 0.4 },
                { n: 120, pStr: '0{,}25', p: 0.25 },
                { n: 30, pStr: '0{,}3', p: 0.3 },
                { n: 200, pStr: '0{,}15', p: 0.15 }
            ]);
            const mu = Math.round(cfg.n * cfg.p);
            const qVal = Math.round(cfg.n * (1 - cfg.p));
            return makeQuestion({
                category: 'Stochastik',
                topic: 'Erwartungswert (Binomial)',
                formulaId: 'mu_sigma_bernoulli',
                prompt: `Eine Zufallsgröße $X$ ist binomialverteilt mit $n = ${cfg.n}$ und $p = ${cfg.pStr}$. Wie groß ist der Erwartungswert $\\mu = E(X)$?`,
                correct: `$${mu}$`,
                distractors: [
                    `$${qVal}$`,
                    `$${mu * 2}$`,
                    `$${Math.max(1, Math.round(mu / 2))}$`,
                    `$${mu + 5}$`
                ],
                explanation: `Bei einer Binomialverteilung gilt direkt $\\mu = n \\cdot p = ${cfg.n} \\cdot ${cfg.pStr} = ${mu}$.`
            });
        },

        // 11. Standardabweichung sigma = sqrt(n*p*(1-p)) mit glatter Wurzel
        () => {
            const cfg = pickFresh('q_sigma', [
                { n: 16, p: 0.5, pStr: '0{,}5', v: 4, s: 2 },
                { n: 36, p: 0.5, pStr: '0{,}5', v: 9, s: 3 },
                { n: 64, p: 0.5, pStr: '0{,}5', v: 16, s: 4 },
                { n: 100, p: 0.5, pStr: '0{,}5', v: 25, s: 5 },
                { n: 25, p: 0.2, pStr: '0{,}2', v: 4, s: 2 },
                { n: 100, p: 0.2, pStr: '0{,}2', v: 16, s: 4 },
                { n: 100, p: 0.8, pStr: '0{,}8', v: 16, s: 4 }
            ]);
            const mu = Math.round(cfg.n * cfg.p);
            return makeQuestion({
                category: 'Stochastik',
                topic: 'Standardabweichung im Kopf',
                formulaId: 'mu_sigma_bernoulli',
                prompt: `Für $X \\sim B(${cfg.n};\\; ${cfg.pStr})$ gilt $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)}$. Welchen Wert hat $\\sigma$?`,
                correct: `$${cfg.s}$`,
                distractors: [
                    `$${cfg.v}$`,
                    `$${mu}$`,
                    `$${cfg.s * 2}$`,
                    `$${cfg.s + 1}$`
                ],
                explanation: `Erst Varianz berechnen: $n \\cdot p \\cdot (1 - p) = ${cfg.n} \\cdot ${cfg.pStr} \\cdot ${fmtDE(1 - cfg.p, 1)} = ${cfg.v}$. Dann Wurzel ziehen: $\\sigma = \\sqrt{${cfg.v}} = ${cfg.s}$.`
            });
        },

        // 12. Kumulierte Wahrscheinlichkeit richtig umschreiben (GTR-Falle!)
        () => {
            const k = pickFresh('q_kum_k', [4, 5, 6, 7, 8, 10]);
            const variant = pick([0, 1, 2, 3]);
            if (variant === 0) {
                return makeQuestion({
                    category: 'Stochastik',
                    topic: 'Kumuliert umschreiben',
                    formulaId: 'kumulative_wsk',
                    prompt: `Wie schreibt man „<strong>mindestens ${k} Treffer</strong>“, also $P(X \\ge ${k})$, korrekt für die kumulierte Binomialverteilung um?`,
                    correct: `$1 - P(X \\le ${k - 1})$`,
                    distractors: [
                        `$1 - P(X \\le ${k})$`,
                        `$P(X \\le ${k})$`,
                        `$1 - P(X = ${k})$`
                    ],
                    explanation: `Das Gegenereignis zu „mindestens $${k}$“ ($${k}, ${k + 1}, \\dots$) ist „höchstens $${k - 1}$“ ($0, \\dots, ${k - 1}$). Deshalb $1 - P(X \\le ${k - 1})$!`
                });
            }
            if (variant === 1) {
                return makeQuestion({
                    category: 'Stochastik',
                    topic: 'Kumuliert umschreiben',
                    formulaId: 'kumulative_wsk',
                    prompt: `Wie schreibt man „<strong>mehr als ${k} Treffer</strong>“, also $P(X > ${k})$, korrekt mit $\\le$ um?`,
                    correct: `$1 - P(X \\le ${k})$`,
                    distractors: [
                        `$1 - P(X \\le ${k - 1})$`,
                        `$1 - P(X \\le ${k + 1})$`,
                        `$P(X \\le ${k})$`
                    ],
                    explanation: `„Mehr als $${k}$“ startet erst bei $${k + 1}$. Das Gegenereignis enthält also alle Zahlen bis einschließlich $${k}$ $\\implies 1 - P(X \\le ${k})$.`
                });
            }
            if (variant === 2) {
                return makeQuestion({
                    category: 'Stochastik',
                    topic: 'Kumuliert umschreiben',
                    formulaId: 'kumulative_wsk',
                    prompt: `Welche Schreibweise entspricht genau „<strong>weniger als ${k} Treffer</strong>“, also $P(X < ${k})$?`,
                    correct: `$P(X \\le ${k - 1})$`,
                    distractors: [
                        `$P(X \\le ${k})$`,
                        `$1 - P(X \\le ${k - 1})$`,
                        `$1 - P(X \\le ${k})$`
                    ],
                    explanation: `Bei ganzzahligen Treffern bedeutet „streng weniger als $${k}$“ genau „höchstens $${k - 1}$“, also $P(X \\le ${k - 1})$.`
                });
            }
            const a = k - 2;
            const b = k + 2;
            return makeQuestion({
                category: 'Stochastik',
                topic: 'Intervall-Wsk. umschreiben',
                formulaId: 'kumulative_wsk',
                prompt: `Wie berechnet man $P(${a} \\le X \\le ${b})$ („von ${a} bis ${b} einschließlich“) mit der kumulierten Verteilung?`,
                correct: `$P(X \\le ${b}) - P(X \\le ${a - 1})$`,
                distractors: [
                    `$P(X \\le ${b}) - P(X \\le ${a})$`,
                    `$P(X \\le ${b - 1}) - P(X \\le ${a})$`,
                    `$P(X \\le ${b}) + P(X \\le ${a - 1})$`
                ],
                explanation: `Damit $X = ${a}$ erhalten bleibt, darf man links nur bis $${a - 1}$ abziehen: $P(X \\le ${b}) - P(X \\le ${a - 1})$.`
            });
        },

        // 13. Faires Spiel im Kopf
        () => {
            const cfg = pickFresh('q_fair', [
                { den: 4, prize: 12, fair: 3 },
                { den: 5, prize: 20, fair: 4 },
                { den: 6, prize: 15, fair: 2.5 },
                { den: 8, prize: 20, fair: 2.5 },
                { den: 10, prize: 35, fair: 3.5 },
                { den: 4, prize: 6, fair: 1.5 }
            ]);
            return makeQuestion({
                category: 'Stochastik',
                topic: 'Faires Spiel im Kopf',
                formulaId: 'faires_spiel',
                prompt: `Bei einem Glücksspiel gewinnt man mit Wahrscheinlichkeit $\\frac{1}{${cfg.den}}$ eine Auszahlung von $${cfg.prize}\\text{ €}$ (sonst $0\\text{ €}$). Wie hoch ist der <strong>faire Einsatz</strong>?`,
                correct: `$${fmtDE(cfg.fair, 2)}\\text{ €}$`,
                distractors: [
                    `$${fmtDE(cfg.fair * 2, 2)}\\text{ €}$`,
                    `$${fmtDE(cfg.prize / 2, 2)}\\text{ €}$`,
                    `$${fmtDE(cfg.fair + 1, 2)}\\text{ €}$`,
                    `$${fmtDE(Math.max(0.5, cfg.fair - 1), 2)}\\text{ €}$`
                ],
                explanation: `Ein Spiel ist fair bei $E(\\text{Auszahlung}) = \\text{Einsatz}$: $e = \\frac{1}{${cfg.den}} \\cdot ${cfg.prize}\\text{ €} = ${fmtDE(cfg.fair, 2)}\\text{ €}$.`
            });
        },

        // 14. Pfadregel / Gegenereignis im Kopf
        () => {
            const cfg = pickFresh('q_pfad', [
                {
                    prompt: 'Eine faire Münze wird <strong>3-mal</strong> geworfen. Wie groß ist die Wahrscheinlichkeit für <strong>mindestens einmal Kopf</strong>?',
                    correct: `$\\frac{7}{8}$`,
                    distractors: [`$\\frac{1}{8}$`, `$\\frac{3}{8}$`, `$\\frac{1}{2}$`],
                    exp: `Über das Gegenereignis „keinmal Kopf“: $1 - \\left(\\frac{1}{2}\\right)^3 = 1 - \\frac{1}{8} = \\frac{7}{8}$.`
                },
                {
                    prompt: 'In einer Urne liegen <strong>3 rote</strong> und <strong>2 blaue</strong> Kugeln. Es wird 2-mal <strong>mit Zurücklegen</strong> gezogen. Wie groß ist $P(\\text{2-mal rot})$?',
                    correct: `$\\frac{9}{25}$`,
                    distractors: [`$\\frac{6}{25}$`, `$\\frac{3}{10}$`, `$\\frac{6}{10}$`],
                    exp: `1. Pfadregel (mit Zurücklegen): $\\frac{3}{5} \\cdot \\frac{3}{5} = \\frac{9}{25}$.`
                },
                {
                    prompt: 'In einer Urne liegen <strong>3 rote</strong> und <strong>2 blaue</strong> Kugeln. Es wird 2-mal <strong>ohne Zurücklegen</strong> gezogen. Wie groß ist $P(\\text{2-mal rot})$?',
                    correct: `$\\frac{3}{10}$`,
                    distractors: [`$\\frac{9}{25}$`, `$\\frac{6}{25}$`, `$\\frac{1}{2}$`],
                    exp: `Ohne Zurücklegen sinken Zähler und Nenner um 1: $\\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{6}{20} = \\frac{3}{10}$.`
                },
                {
                    prompt: 'Ein fairer Würfel wird <strong>2-mal</strong> geworfen. Wie groß ist die Wahrscheinlichkeit für <strong>keinen Sechser</strong>?',
                    correct: `$\\frac{25}{36}$`,
                    distractors: [`$\\frac{1}{36}$`, `$\\frac{11}{36}$`, `$\\frac{5}{12}$`],
                    exp: `Pro Wurf ist $P(\\text{keine } 6) = \\frac{5}{6}$. Für zwei unabhängige Würfe: $\\frac{5}{6} \\cdot \\frac{5}{6} = \\frac{25}{36}$.`
                }
            ]);
            return makeQuestion({
                category: 'Stochastik',
                topic: 'Pfadregel & Gegenereignis',
                formulaId: 'baumdiagramm',
                prompt: cfg.prompt,
                correct: cfg.correct,
                distractors: cfg.distractors,
                explanation: cfg.exp
            });
        },

        // 15. Bedingte Wahrscheinlichkeit & Unabhängigkeit im Kopf
        () => {
            const cfg = pickFresh('q_cond', [
                { pA: 0.5, pAB: 0.2, ans: 0.4 },
                { pA: 0.4, pAB: 0.1, ans: 0.25 },
                { pA: 0.6, pAB: 0.3, ans: 0.5 },
                { pA: 0.25, pAB: 0.15, ans: 0.6 },
                { pA: 0.8, pAB: 0.2, ans: 0.25 }
            ]);
            const wrongProd = Math.round(cfg.pA * cfg.pAB * 1000) / 1000;
            const wrongSub = Math.round((cfg.pA - cfg.pAB) * 100) / 100;
            return makeQuestion({
                category: 'Stochastik',
                topic: 'Bedingte Wahrscheinlichkeit',
                formulaId: 'bedingte_schnitt_wsk',
                prompt: `Bekannt sind $P(A) = ${fmtDE(cfg.pA, 2)}$ und $P(A \\cap B) = ${fmtDE(cfg.pAB, 2)}$. Berechne die bedingte Wahrscheinlichkeit $P_A(B)$ im Kopf.`,
                correct: `$${fmtDE(cfg.ans, 2)}$`,
                distractors: [
                    `$${fmtDE(wrongProd, 3)}$`,
                    `$${fmtDE(wrongSub, 2)}$`,
                    `$${fmtDE(cfg.pAB, 2)}$`,
                    `$${fmtDE(1 - cfg.ans, 2)}$`,
                    `$${fmtDE(cfg.pA, 2)}$`,
                    `$0{,}75$`
                ],
                explanation: `$P_A(B) = \\frac{P(A \\cap B)}{P(A)} = \\frac{${fmtDE(cfg.pAB, 2)}}{${fmtDE(cfg.pA, 2)}} = ${fmtDE(cfg.ans, 2)}$.`
            });
        },

        // 16. 3x-Mindestens Rundung & Unabhängigkeitskriterium
        () => {
            const item = pickFresh('q_concept_stoch', [
                {
                    topic: '3×-Mindestens-Aufgabe',
                    formulaId: 'drei_mal_mindestens',
                    prompt: 'Bei einer 3×-Mindestens-Aufgabe erhältst du am Ende die Ungleichung $n \\ge 14{,}08$. Wie viele Versuche sind mindestens nötig?',
                    correct: '$n = 15$ Versuche',
                    distractors: ['$n = 14$ Versuche', '$n = 14{,}1$ Versuche', '$n = 16$ Versuche'],
                    exp: 'Bei „mindestens“ muss $n \\ge 14{,}08$ erfüllt sein – für $n = 14$ wäre die Bedingung verletzt. Deshalb immer aufrunden: $n = 15$.'
                },
                {
                    topic: 'Stochastische Unabhängigkeit',
                    formulaId: 'bedingte_schnitt_wsk',
                    prompt: 'Es gilt $P(A) = 0{,}5$ und $P(B) = 0{,}4$. Welchen Wert muss $P(A \\cap B)$ haben, damit $A$ und $B$ <strong>stochastisch unabhängig</strong> sind?',
                    correct: '$0{,}2$',
                    distractors: ['$0{,}9$', '$0{,}1$', '$0{,}45$'],
                    exp: 'Unabhängigkeit gilt genau dann, wenn $P(A \\cap B) = P(A) \\cdot P(B) = 0{,}5 \\cdot 0{,}4 = 0{,}2$.'
                },
                {
                    topic: 'Erwartungswert aus Tabelle',
                    formulaId: 'erwartungswert_tabelle',
                    prompt: 'Eine Zufallsgröße $X$ nimmt die Werte $0$ (Wsk. $0{,}5$), $4$ (Wsk. $0{,}25$) und $8$ (Wsk. $0{,}25$) an. Wie groß ist $E(X)$?',
                    correct: '$3$',
                    distractors: ['$4$', '$2$', '$6$'],
                    exp: '$E(X) = 0 \\cdot 0{,}5 + 4 \\cdot 0{,}25 + 8 \\cdot 0{,}25 = 0 + 1 + 2 = 3$.'
                },
                {
                    topic: 'Varianz & Standardabweichung',
                    formulaId: 'erwartungswert_tabelle',
                    prompt: 'Eine Zufallsgröße $X$ hat die Varianz $\\operatorname{Var}(X) = 9$. Wie groß ist die Standardabweichung $\\sigma$?',
                    correct: '$\\sigma = 3$',
                    distractors: ['$\\sigma = 81$', '$\\sigma = 4{,}5$', '$\\sigma = 9$'],
                    exp: 'Es gilt immer $\\sigma = \\sqrt{\\operatorname{Var}(X)} = \\sqrt{9} = 3$.'
                }
            ]);
            return makeQuestion({
                category: 'Stochastik',
                topic: item.topic,
                formulaId: item.formulaId,
                prompt: item.prompt,
                correct: item.correct,
                distractors: item.distractors,
                explanation: item.exp
            });
        }
    ];

    /** Erzeugt eine zufällige Kopfrechen-Frage für topic = 'all' | 'Analysis' | 'Stochastik' */
    function generateQuizQuestion(topic = 'all', excludeTopics = []) {
        const pool = topic === 'Analysis'
            ? ANALYSIS_GENERATORS
            : (topic === 'Stochastik' ? STOCHASTIK_GENERATORS : [...ANALYSIS_GENERATORS, ...STOCHASTIK_GENERATORS]);

        // Kurzer Versuch, doppelte Themen direkt hintereinander zu vermeiden
        for (let attempt = 0; attempt < 6; attempt++) {
            const gen = pick(pool);
            const q = gen();
            if (!excludeTopics.includes(q.topic) || attempt === 5) {
                return q;
            }
        }
        return pick(pool)();
    }

    /** Erzeugt eine komplette Quiz-Runde mit ausgewogener Themenverteilung */
    function generateQuizRound(topic = 'all', count = 10) {
        const pool = topic === 'Analysis'
            ? ANALYSIS_GENERATORS
            : (topic === 'Stochastik' ? STOCHASTIK_GENERATORS : [...ANALYSIS_GENERATORS, ...STOCHASTIK_GENERATORS]);

        const questions = [];
        let bag = shuffle([...pool]);
        while (questions.length < count) {
            if (bag.length === 0) bag = shuffle([...pool]);
            const gen = bag.pop();
            questions.push(gen());
        }
        return questions;
    }

    MT.quizGen = {
        ANALYSIS_GENERATORS,
        STOCHASTIK_GENERATORS,
        generateQuizQuestion,
        generateQuizRound
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
