/* ============================================================================
   WIN Worksheet Generators (7 Original-Arbeitsblätter + Variationen)
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { pickFresh, shuffle, fracLatex, fmtDE, nCr, binomP, binomCDF } = MT.utils;
    const { createHistogramSVG, createCumulativeBarSVG, createRampSVG } = MT.diagrams;

    MT.WIN_GENERATORS = {
        // 1. AB Binomialkoeffizient (GA).pdf
        win_binomkoeff: (isOriginal) => {
            const cfg = isOriginal
                ? { g1: [5, 2], g2: [6, 3], g3: [7, 3], g4: [6, 2] }
                : pickFresh('win_bk_var', [
                    { g1: [6, 2], g2: [5, 3], g3: [8, 3], g4: [7, 2] },
                    { g1: [7, 2], g2: [7, 3], g3: [6, 3], g4: [8, 2] },
                    { g1: [4, 2], g2: [6, 2], g3: [8, 2], g4: [5, 2] },
                    { g1: [8, 2], g2: [5, 2], g3: [7, 4], g4: [9, 2] }
                ]);
            const r1 = nCr(cfg.g1[0], cfg.g1[1]);
            const r2 = nCr(cfg.g2[0], cfg.g2[1]);
            const r3 = nCr(cfg.g3[0], cfg.g3[1]);
            const r4 = nCr(cfg.g4[0], cfg.g4[1]);
            return {
                key: 'win_binomkoeff',
                num: 'WIN 1',
                part: 'A',
                isOriginal,
                title: 'AB Binomialkoeffizient (GA) – Gruppen 1 bis 4',
                category: 'Stochastik',
                points: 12,
                formulas: ['bernoulli_klein'],
                prompt: `
                    <div class="space-y-2.5">
                        <p><strong>Gruppe 1:</strong> An einem Judo-Turnier nehmen in der Gewichtsklasse von 70 bis 77 Kilogramm <strong>${cfg.g1[0]} Kämpfer</strong> teil. Wie viele verschiedene Einzelpaarungen sind möglich? Löse die Aufgabe durch Auszählen (und prüfe mit dem Binomialkoeffizienten).</p>
                        <p><strong>Gruppe 2:</strong> <strong>${cfg.g2[0]} Schüler</strong> sollen <strong>${cfg.g2[1]}er-Gruppen</strong> bilden. Wie viele verschiedene Gruppen sind möglich? Löse die Aufgabe durch Auszählen.</p>
                        <p><strong>Gruppe 3:</strong> Beim Minilotto mit <strong>${cfg.g3[0]} Zahlen</strong> sollen <strong>${cfg.g3[1]} Zahlen</strong> angekreuzt werden. Wie viele verschiedene Möglichkeiten gibt es dafür? Löse die Aufgabe durch Auszählen.</p>
                        <p><strong>Gruppe 4:</strong> Auf einer Dating-Party mit <strong>${cfg.g4[0]} Teilnehmern</strong> sollen Paare gebildet werden. Wie viele verschiedene Paare sind möglich? Löse die Aufgabe durch Auszählen.</p>
                    </div>
                `,
                solution: `
                    <p><strong>Gruppe 1 (Judo-Turnier):</strong> $\\binom{${cfg.g1[0]}}{${cfg.g1[1]}} = \\frac{${cfg.g1[0]} \\cdot ${cfg.g1[0] - 1}}{2} = \\mathbf{${r1}}$ verschiedene Einzelpaarungen.</p>
                    <p><strong>Gruppe 2 (Schülergruppen):</strong> $\\binom{${cfg.g2[0]}}{${cfg.g2[1]}} = \\mathbf{${r2}}$ verschiedene ${cfg.g2[1]}er-Gruppen.</p>
                    <p><strong>Gruppe 3 (Minilotto):</strong> $\\binom{${cfg.g3[0]}}{${cfg.g3[1]}} = \\mathbf{${r3}}$ verschiedene Tippscheine.</p>
                    <p><strong>Gruppe 4 (Dating-Party):</strong> $\\binom{${cfg.g4[0]}}{${cfg.g4[1]}} = \\mathbf{${r4}}$ verschiedene Paare.</p>
                `
            };
        },

        // 2. Aufgabe Busfahrt (min min min).pdf
        win_busfahrt: (isOriginal) => {
            const cfg = isOriginal
                ? { seats: 50, minSeats: 45, cancel: 0.08, alpha: 0.95, overBook: 53 }
                : pickFresh('win_bus_var', [
                    { seats: 48, minSeats: 42, cancel: 0.10, alpha: 0.95, overBook: 52 },
                    { seats: 60, minSeats: 54, cancel: 0.08, alpha: 0.95, overBook: 64 },
                    { seats: 40, minSeats: 36, cancel: 0.06, alpha: 0.90, overBook: 42 },
                    { seats: 50, minSeats: 44, cancel: 0.10, alpha: 0.95, overBook: 54 }
                ]);
            const pShow = 1 - cfg.cancel;
            const pAll = Math.pow(pShow, cfg.seats);
            const pMinAtSeats = 1 - binomCDF(cfg.seats, pShow, cfg.minSeats - 1);
            let nNeed = cfg.minSeats;
            while (1 - binomCDF(nNeed, pShow, cfg.minSeats - 1) < cfg.alpha && nNeed < 200) nNeed++;
            const pPrev = 1 - binomCDF(nNeed - 1, pShow, cfg.minSeats - 1);
            const pNeed = 1 - binomCDF(nNeed, pShow, cfg.minSeats - 1);
            const pOver = 1 - binomCDF(cfg.overBook, pShow, cfg.seats);

            return {
                key: 'win_busfahrt',
                num: 'WIN 2',
                part: 'B',
                isOriginal,
                title: 'Aufgabe Busfahrt (min min min)',
                category: 'Stochastik',
                points: 14,
                formulas: ['kumulative_wsk', 'drei_mal_mindestens'],
                prompt: `
                    <p>Ein Veranstalter will eine Fahrt mit dem Bus anbieten. Dazu mietet er einen Bus mit <strong>${cfg.seats} Plätzen</strong> an. Damit sich die Fahrt für ihn lohnt, muss er mindestens <strong>${cfg.minSeats} Plätze</strong> besetzen. Aus Erfahrung weiß er, dass etwa <strong>${Math.round(cfg.cancel * 100)}%</strong> der Buchungen storniert werden.</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Berechne die Wahrscheinlichkeit dafür, dass alle Plätze im Bus besetzt werden, wenn der Veranstalter genau ${cfg.seats} Buchungen hat.</li>
                        <li>Bestimme die Wahrscheinlichkeit dafür, dass mindestens ${cfg.minSeats} Plätze besetzt sind, wenn der Veranstalter ${cfg.seats} Buchungen hat.</li>
                        <li>Ermittle durch Probieren, wie viele Buchungen der Veranstalter mindestens benötigt, damit er mit einer Wahrscheinlichkeit von mindestens ${Math.round(cfg.alpha * 100)}% mindestens ${cfg.minSeats} Plätze besetzen kann.</li>
                        <li>Der Veranstalter hat ${cfg.overBook} Buchungen angenommen. Bestimme die Wahrscheinlichkeit, dass mehr Gäste erscheinen, als der Bus Plätze hat.</li>
                    </ol>
                `,
                solution: `
                    <p>Sei $X$ die Anzahl der erscheinenden Fahrgäste ($p = 1 - ${fmtDE(cfg.cancel, 2)} = ${fmtDE(pShow, 2)}$).</p>
                    <p><strong>a) Alle ${cfg.seats} Plätze besetzt ($n = ${cfg.seats}$):</strong> $P(X = ${cfg.seats}) = ${fmtDE(pShow, 2)}^{${cfg.seats}} \\approx ${fmtDE(pAll, 4)}$ ($\\approx ${fmtDE(pAll * 100, 2)}\\%$).</p>
                    <p><strong>b) Mindestens ${cfg.minSeats} Plätze ($n = ${cfg.seats}$):</strong> $P(X \\ge ${cfg.minSeats}) = 1 - P(X \\le ${cfg.minSeats - 1}) \\approx ${fmtDE(pMinAtSeats, 4)}$ ($\\approx ${fmtDE(pMinAtSeats * 100, 2)}\\%$).</p>
                    <p><strong>c) Mindestanzahl Buchungen durch Probieren:</strong><br>
                    Für $n = ${nNeed - 1}$: $P(X \\ge ${cfg.minSeats}) \\approx ${fmtDE(pPrev, 4)} < ${fmtDE(cfg.alpha, 2)}$<br>
                    Für <strong>$n = ${nNeed}$</strong>: $P(X \\ge ${cfg.minSeats}) \\approx ${fmtDE(pNeed, 4)} \\ge ${fmtDE(cfg.alpha, 2)}$ $\\implies$ mindestens <strong>${nNeed} Buchungen</strong>.</p>
                    <p><strong>d) Überbuchung bei $n = ${cfg.overBook}$:</strong> $P(X > ${cfg.seats}) = 1 - P(X \\le ${cfg.seats}) \\approx ${fmtDE(pOver, 4)}$ ($\\approx ${fmtDE(pOver * 100, 2)}\\%$).</p>
                `
            };
        },

        // 3. Aufgabe Fahrradclub.pdf (Abitur NRW M GK 2013)
        win_fahrradclub: (isOriginal) => {
            const cfg = isOriginal
                ? {
                    pADFCNum: 2, pADFCDen: 3, pADFCText: 'zwei Drittel', nA: 100, kA1: 70, kA3Low: 60, kA3High: 70,
                    pDefNum: 1, pDefDen: 6, pDefText: 'ein Sechstel', nB: 60, alphaB: 0.90,
                    nC: 200, kCLess: 13, pC: 0.08,
                    pSmall: 0.404, pBikeSmall: 0.370, pBikeBig: 0.425,
                    helmFactor: 4, agePct: 55
                }
                : pickFresh('win_fc_var', [
                    {
                        pADFCNum: 3, pADFCDen: 5, pADFCText: 'drei Fünftel', nA: 80, kA1: 50, kA3Low: 42, kA3High: 52,
                        pDefNum: 1, pDefDen: 5, pDefText: 'ein Fünftel', nB: 50, alphaB: 0.95,
                        nC: 150, kCLess: 11, pC: 0.08,
                        pSmall: 0.380, pBikeSmall: 0.350, pBikeBig: 0.440,
                        helmFactor: 3, agePct: 60
                    },
                    {
                        pADFCNum: 3, pADFCDen: 4, pADFCText: 'drei Viertel', nA: 120, kA1: 90, kA3Low: 82, kA3High: 94,
                        pDefNum: 1, pDefDen: 8, pDefText: 'ein Achtel', nB: 64, alphaB: 0.90,
                        nC: 200, kCLess: 15, pC: 0.09,
                        pSmall: 0.450, pBikeSmall: 0.360, pBikeBig: 0.480,
                        helmFactor: 4, agePct: 50
                    }
                ]);
            const pA = cfg.pADFCNum / cfg.pADFCDen;
            const pDef = cfg.pDefNum / cfg.pDefDen;
            const pE1 = binomP(cfg.nA, pA, cfg.kA1);
            const pE2 = 1 - binomCDF(cfg.nA, pA, cfg.kA1 - 1);
            const pE3 = binomCDF(cfg.nA, pA, cfg.kA3High) - binomCDF(cfg.nA, pA, cfg.kA3Low);
            const nBMinExact = Math.log(1 - cfg.alphaB) / Math.log(1 - pDef);
            const nBMin = Math.ceil(nBMinExact);
            const pCRes = 1 - binomCDF(cfg.nC, cfg.pC, cfg.kCLess - 1);
            const pBig = 1 - cfg.pSmall;
            const pPath1 = cfg.pSmall * cfg.pBikeSmall;
            const pPath2 = cfg.pSmall * (1 - cfg.pBikeSmall);
            const pPath3 = pBig * cfg.pBikeBig;
            const pPath4 = pBig * (1 - cfg.pBikeBig);
            const pBikeTotal = pPath1 + pPath3;
            const riskRatio = cfg.helmFactor / (cfg.agePct / 100);
            const riskPctHigher = (riskRatio - 1) * 100;

            const histB = createHistogramSVG(cfg.nB, pDef, `Binomialverteilung mit n = ${cfg.nB} und p = ${cfg.pDefNum}/${cfg.pDefDen}`);

            return {
                key: 'win_fahrradclub',
                num: 'WIN 3',
                part: 'B',
                isOriginal,
                title: 'Aufgabe Fahrradclub (Abitur NRW M GK)',
                category: 'Stochastik',
                points: 40,
                formulas: ['kumulative_wsk', 'mu_sigma_bernoulli', 'drei_mal_mindestens', 'baumdiagramm'],
                prompt: `
                    <p>Laut ADFC nutzen <strong>${cfg.pADFCText}</strong> ($p = \\frac{${cfg.pADFCNum}}{${cfg.pADFCDen}}$) aller Deutschen ihr Fahrrad privat oder auf dem Weg zur Arbeit wenigstens einmal im Monat.</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-2.5 mt-2">
                        <li>In einer repräsentativen Umfrage werden <strong>${cfg.nA}</strong> zufällig ausgewählte Deutsche befragt. Berechne die Wahrscheinlichkeiten für:<br>
                            (1) $E_1$: genau ${cfg.kA1} nutzen wenigstens einmal im Monat ihr Fahrrad.<br>
                            (2) $E_2$: mindestens ${cfg.kA1} nutzen wenigstens einmal im Monat ihr Fahrrad.<br>
                            (3) $E_3$: mehr als ${cfg.kA3Low} und höchstens ${cfg.kA3High} nutzen wenigstens einmal im Monat ihr Fahrrad.
                        </li>
                        <li>Bei Kontrollen der Polizei hat durchschnittlich <strong>${cfg.pDefText}</strong> ($p = \\frac{${cfg.pDefNum}}{${cfg.pDefDen}}$) der Fahrräder Mängel.
                            <div class="max-w-md my-2">${histB}</div>
                            (1) Beschreibe die Abbildung im Sachzusammenhang.<br>
                            (2) Erkläre, wie sich die Abbildung verändert, wenn der Parameter $n$ größer wird.<br>
                            (3) Bestimme die Anzahl $n$ der Fahrräder, die mindestens kontrolliert werden müssen, damit mit mindestens ${Math.round(cfg.alphaB * 100)}% Wahrscheinlichkeit wenigstens ein Fahrrad mit Mängeln entdeckt wird.
                        </li>
                        <li>Die Polizei vermutet, dass weniger als 10% der Fahrräder Mängel haben, und prüft ${cfg.nC} Fahrräder. Bei weniger als ${cfg.kCLess} Mängeln reduziert sie die Kontrollen. Nimm an, dass tatsächlich $p = ${fmtDE(cfg.pC, 2)}$ gilt: Berechne $P(X > ${cfg.kCLess - 1})$ und beschreibe die Bedeutung im Sachzusammenhang.</li>
                        <li>Nutzung des Fahrrads nach Ortsgröße:
                            <div class="my-2 overflow-x-auto">
                                <table class="w-full max-w-lg border-collapse text-center text-xs sm:text-sm">
                                    <tr class="bg-slate-100 dark:bg-slate-800"><th class="border border-slate-300 dark:border-slate-700 p-2">Ortsgröße</th><th class="border border-slate-300 dark:border-slate-700 p-2">Bevölkerungsanteil</th><th class="border border-slate-300 dark:border-slate-700 p-2">davon regelmäßige Nutzung</th></tr>
                                    <tr><td class="border border-slate-300 dark:border-slate-700 p-2">unter 20.000 EW</td><td class="border border-slate-300 dark:border-slate-700 p-2">${fmtDE(cfg.pSmall * 100, 1)}%</td><td class="border border-slate-300 dark:border-slate-700 p-2">${fmtDE(cfg.pBikeSmall * 100, 1)}%</td></tr>
                                    <tr><td class="border border-slate-300 dark:border-slate-700 p-2">über 20.000 EW</td><td class="border border-slate-300 dark:border-slate-700 p-2">${fmtDE(pBig * 100, 1)}%</td><td class="border border-slate-300 dark:border-slate-700 p-2">${fmtDE(cfg.pBikeBig * 100, 1)}%</td></tr>
                                </table>
                            </div>
                            (1) Stelle den Sachverhalt im Baumdiagramm (1. Stufe: Ortsgröße) dar und berechne alle 4 Pfadwahrscheinlichkeiten.<br>
                            (2) Bestimme die Gesamtwahrscheinlichkeit für regelmäßige Fahrradnutzung.
                        </li>
                        <li>Ohne Helm ist das Risiko für schwere Verletzungen <strong>${cfg.helmFactor}-mal so hoch</strong> wie mit Helm. Unabhängig davon beträgt das Unfallrisiko bei 20–40-Jährigen nur <strong>${cfg.agePct}%</strong> des Risikos von 10–15-jährigen Kindern. Um wie viel Prozent ist das Risiko für ein 10–15-jähriges Kind ohne Helm höher als für eine 20–40-jährige Person mit Helm?</li>
                    </ol>
                `,
                solution: `
                    <p><strong>a) Umfrage ($n = ${cfg.nA}, p = \\frac{${cfg.pADFCNum}}{${cfg.pADFCDen}}$):</strong><br>
                    (1) $P(X = ${cfg.kA1}) \\approx ${fmtDE(pE1, 4)}$ · (2) $P(X \\ge ${cfg.kA1}) \\approx ${fmtDE(pE2, 4)}$ · (3) $P(${cfg.kA3Low + 1} \\le X \\le ${cfg.kA3High}) \\approx ${fmtDE(pE3, 4)}$.</p>
                    <p><strong>b) Kontrollen:</strong><br>
                    (1) Das Histogramm zeigt die Wahrscheinlichkeitsverteilung der Anzahl $X$ mangelhafter Fahrräder bei ${cfg.nB} Kontrollen (Erwartungswert $\\mu = ${fmtDE(cfg.nB * pDef, 1)}$ als höchster Balken).<br>
                    (2) Bei größerem $n$ wandert das Maximum $\\mu = n \\cdot p$ nach rechts, die Verteilung wird breiter ($\\sigma = \\sqrt{np(1-p)}$ wächst) und die Balken werden flacher.<br>
                    (3) $1 - \\left(1 - \\frac{${cfg.pDefNum}}{${cfg.pDefDen}}\\right)^n \\ge ${fmtDE(cfg.alphaB, 2)} \\implies n \\ge ${fmtDE(nBMinExact, 2)} \\implies$ mindestens <strong>$n = ${nBMin}$ Fahrräder</strong>.</p>
                    <p><strong>c) Irrtumswahrscheinlichkeit:</strong> $P(X > ${cfg.kCLess - 1}) = 1 - P(X \\le ${cfg.kCLess - 1}) \\approx ${fmtDE(pCRes, 4)}$ ($\\approx ${fmtDE(pCRes * 100, 1)}\\%$). Dies ist die Wahrscheinlichkeit, dass die Polizei die Kontrollen <em>nicht</em> reduziert, obwohl die Mängelquote tatsächlich auf ${Math.round(cfg.pC * 100)}% gesunken ist.</p>
                    <p><strong>d) Baumdiagramm &amp; Gesamtwahrscheinlichkeit:</strong><br>
                    (1) Pfade: $P(K \\cap F) \\approx ${fmtDE(pPath1, 4)}$, $P(K \\cap \\bar{F}) \\approx ${fmtDE(pPath2, 4)}$, $P(G \\cap F) \\approx ${fmtDE(pPath3, 4)}$, $P(G \\cap \\bar{F}) \\approx ${fmtDE(pPath4, 4)}$.<br>
                    (2) $P(F) = ${fmtDE(pPath1, 4)} + ${fmtDE(pPath3, 4)} \\approx ${fmtDE(pBikeTotal, 4)}$ ($\\approx ${fmtDE(pBikeTotal * 100, 2)}\\%$).</p>
                    <p><strong>e) Risikovergleich:</strong> Sei $r$ das Risiko eines 10–15-jährigen Kindes mit Helm. Kind ohne Helm: $${cfg.helmFactor}r$; 20–40-Jährige mit Helm: $${fmtDE(cfg.agePct / 100, 2)}r$. Verhältnis: $\\frac{${cfg.helmFactor}}{${fmtDE(cfg.agePct / 100, 2)}} \\approx ${fmtDE(riskRatio, 4)} \\implies$ um rund <strong>${fmtDE(riskPctHigher, 1)}% höher</strong>.</p>
                `
            };
        },

        // 4. Aufgabe Getränkeabfüllung.pdf
        win_getraenke: (isOriginal) => {
            const cfg = isOriginal
                ? { target: 330, n: 20, vals: [327, 328, 329, 330, 331, 332, 333], freqA: [1, 1, 4, 9, 2, 2, 1], freqB: [0, 2, 3, 10, 3, 2, 0] }
                : pickFresh('win_get_var', [
                    { target: 500, n: 20, vals: [497, 498, 499, 500, 501, 502, 503], freqA: [2, 2, 3, 6, 3, 2, 2], freqB: [0, 1, 5, 8, 5, 1, 0] },
                    { target: 330, n: 25, vals: [327, 328, 329, 330, 331, 332, 333], freqA: [0, 2, 5, 11, 5, 2, 0], freqB: [2, 3, 4, 7, 4, 3, 2] },
                    { target: 250, n: 20, vals: [247, 248, 249, 250, 251, 252, 253], freqA: [1, 2, 4, 6, 4, 2, 1], freqB: [0, 1, 4, 10, 4, 1, 0] }
                ]);
            const calcStats = (vals, freqs, n) => {
                const mu = vals.reduce((s, v, i) => s + v * freqs[i], 0) / n;
                const vr = vals.reduce((s, v, i) => s + Math.pow(v - mu, 2) * freqs[i], 0) / n;
                return { mu, vr, sig: Math.sqrt(vr) };
            };
            const stA = calcStats(cfg.vals, cfg.freqA, cfg.n);
            const stB = calcStats(cfg.vals, cfg.freqB, cfg.n);
            const better = stB.sig < stA.sig ? 'Maschine B' : 'Maschine A';

            const makeTbl = (name, freqs) => `
                <div class="my-2 overflow-x-auto">
                    <div class="text-xs font-bold mb-1">${name}</div>
                    <table class="w-full max-w-lg border-collapse text-center text-xs sm:text-sm">
                        <tr class="bg-slate-100 dark:bg-slate-800"><th class="border border-slate-300 dark:border-slate-700 p-1.5 text-left">Füllmenge in ml</th>${cfg.vals.map(v => `<td class="border border-slate-300 dark:border-slate-700 p-1.5">${v}</td>`).join('')}</tr>
                        <tr><th class="border border-slate-300 dark:border-slate-700 p-1.5 text-left">Häufigkeit</th>${freqs.map(f => `<td class="border border-slate-300 dark:border-slate-700 p-1.5">${f}</td>`).join('')}</tr>
                    </table>
                </div>`;

            return {
                key: 'win_getraenke',
                num: 'WIN 4',
                part: 'B',
                isOriginal,
                title: 'Aufgabe Getränkeabfüllung (Maschine A vs. Maschine B)',
                category: 'Stochastik',
                points: 12,
                formulas: ['erwartungswert_tabelle'],
                prompt: `
                    <p>In einer Anlage zur Getränkeabfüllung werden zwei Maschinen zur Abfüllung von <strong>${cfg.target}-ml-Flaschen</strong> betrieben. Bei einer Kontrolle werden je <strong>${cfg.n} Flaschen</strong> stichprobenartig entnommen und die tatsächlichen Füllmengen gemessen:</p>
                    ${makeTbl('Maschine A', cfg.freqA)}
                    ${makeTbl('Maschine B', cfg.freqB)}
                    <p class="mt-2">Beurteile mithilfe der obigen Tabellen, welche der beiden Maschinen besser arbeitet. Berechne dazu jeweils den Erwartungswert und die Standardabweichung der Daten.</p>
                `,
                solution: `
                    <p><strong>Maschine A:</strong> $E(X_A) = ${fmtDE(stA.mu, 2)}\\text{ ml}$, $\\operatorname{Var}(X_A) = ${fmtDE(stA.vr, 2)}$, $\\sigma_A = \\sqrt{${fmtDE(stA.vr, 2)}} \\approx \\mathbf{${fmtDE(stA.sig, 2)}\\text{ ml}}$.</p>
                    <p><strong>Maschine B:</strong> $E(X_B) = ${fmtDE(stB.mu, 2)}\\text{ ml}$, $\\operatorname{Var}(X_B) = ${fmtDE(stB.vr, 2)}$, $\\sigma_B = \\sqrt{${fmtDE(stB.vr, 2)}} \\approx \\mathbf{${fmtDE(stB.sig, 2)}\\text{ ml}}$.</p>
                    <p><strong>Beurteilung:</strong> Beide Maschinen treffen im Mittel exakt den Sollwert von $${cfg.target}\\text{ ml}$. <strong>${better}</strong> besitzt jedoch die deutlich kleinere Standardabweichung und füllt daher gleichmäßiger bzw. präziser ab.</p>
                `
            };
        },

        // 5. Aufgabe Heiners Würfel.pdf
        win_heiner: (isOriginal) => {
            const cfg = isOriginal
                ? { n: 120, pDen: 6, kHeiner: 27, kAnnika: 35, pBadDen: 5, kStart: 18, kEnd: 32 }
                : pickFresh('win_hei_var', [
                    { n: 180, pDen: 6, kHeiner: 38, kAnnika: 48, pBadDen: 5, kStart: 30, kEnd: 44 },
                    { n: 60, pDen: 6, kHeiner: 15, kAnnika: 21, pBadDen: 4, kStart: 9, kEnd: 20 },
                    { n: 120, pDen: 4, kHeiner: 38, kAnnika: 47, pBadDen: 3, kStart: 28, kEnd: 43 }
                ]);
            const pGood = 1 / cfg.pDen;
            const pBad = 1 / cfg.pBadDen;
            const fHeiner = binomCDF(cfg.n, pGood, cfg.kHeiner);
            const fPrev = binomCDF(cfg.n, pGood, cfg.kHeiner - 1);
            const fAnnikaGood = binomCDF(cfg.n, pGood, cfg.kAnnika);
            const fAnnikaBad = binomCDF(cfg.n, pBad, cfg.kAnnika);
            const svg = createCumulativeBarSVG(cfg.n, pGood, cfg.kStart, cfg.kEnd, `Kumulierte Wahrscheinlichkeit P(X ≤ k) für n = ${cfg.n}, p = 1/${cfg.pDen}`);

            return {
                key: 'win_heiner',
                num: 'WIN 5',
                part: 'B',
                isOriginal,
                title: 'Aufgabe Heiners Würfel (Testen eines Würfels)',
                category: 'Stochastik',
                points: 14,
                formulas: ['kumulative_wsk', 'bernoulli_klein'],
                prompt: `
                    <p>Heiner möchte seinen neuen ${cfg.pDen === 6 ? 'Würfel' : '4-seitigen Würfel'} testen. Dazu zählt er bei <strong>${cfg.n} Würfen</strong> die Anzahl $k$ der ${cfg.pDen === 6 ? '6en' : 'Treffer ($p = \\frac{1}{4}$)'}. Er beschließt, dass er den Würfel als gut ansieht, wenn bei seinem Versuch <strong>${cfg.kHeiner}-mal oder seltener</strong> das Ereignis eintritt (Irrtumswahrscheinlichkeit kleiner als 5%).</p>
                    ${svg}
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>Begründe, dass Heiners Versuch als Bernoulli-Kette angesehen werden kann.</li>
                        <li>Erkläre Heiners Argumentation anhand der Abbildung der kumulierten Wahrscheinlichkeit.</li>
                        <li>Annika überlegt, ob es nicht sinnvoller wäre, den Würfel als gut anzusehen, wenn <strong>${cfg.kAnnika} oder weniger</strong> Treffer fallen.<br>
                            1. Erkläre anhand der Binomialverteilung, wie Annika zu dieser Überlegung kommt.<br>
                            2. Begründe, dass Annikas Überlegung keinen Sinn ergibt. Vergleiche dazu $F_{${cfg.n}; 1/${cfg.pDen}}(k)$ mit einem beschädigten Würfel $F_{${cfg.n}; 1/${cfg.pBadDen}}(k)$ (Tipp: GeoGebra nutzen).
                        </li>
                    </ol>
                `,
                solution: `
                    <p><strong>a) Bernoulli-Kette:</strong> Jeder Wurf hat genau zwei Ausgänge (Treffer / kein Treffer), die Würfe sind stochastisch unabhängig und die Trefferwahrscheinlichkeit $p = \\frac{1}{${cfg.pDen}}$ bleibt konstant.</p>
                    <p><strong>b) Heiners Argumentation:</strong> Aus der Abbildung liest man ab: $F_{${cfg.n}; 1/${cfg.pDen}}(${cfg.kHeiner - 1}) \\approx ${fmtDE(fPrev, 4)} < 0{,}95$, aber $F_{${cfg.n}; 1/${cfg.pDen}}(${cfg.kHeiner}) \\approx ${fmtDE(fHeiner, 4)} > 0{,}95$. Damit beträgt die Wahrscheinlichkeit, bei einem intakten Würfel mehr als ${cfg.kHeiner} Treffer zu werfen, $P(X > ${cfg.kHeiner}) \\approx ${fmtDE((1 - fHeiner) * 100, 2)}\\% < 5\\%$.</p>
                    <p><strong>c) Annikas Vorschlag ($k \\le ${cfg.kAnnika}$):</strong><br>
                    1. Bei $k = ${cfg.kAnnika}$ ist $F_{${cfg.n}; 1/${cfg.pDen}}(${cfg.kAnnika}) \\approx ${fmtDE(fAnnikaGood, 5)}$, also wird ein guter Würfel fast nie fälschlich aussortiert.<br>
                    2. Für den beschädigten Würfel ($p = \\frac{1}{${cfg.pBadDen}}$) gilt jedoch $F_{${cfg.n}; 1/${cfg.pBadDen}}(${cfg.kAnnika}) \\approx ${fmtDE(fAnnikaBad, 4)}$ ($\\approx ${fmtDE(fAnnikaBad * 100, 1)}\\%$). Der Test würde also fast jeden beschädigten Würfel trotzdem als „gut“ durchwinken – er ist unbrauchbar.</p>
                `
            };
        },

        // 6. Aufgaben Binomialverteilung.pdf
        win_binomvert: (isOriginal) => {
            const cfg = isOriginal
                ? {
                    n1: 10, p1: 0.8,
                    d1: [{ n: 10, p: 0.2, ok: false }, { n: 10, p: 0.8, ok: true }, { n: 10, p: 0.92, ok: false }],
                    n2: 10, p2: 0.6,
                    d2: [{ n: 10, p: 0.5, ok: false }, { n: 10, p: 0.6, ok: true }, { n: 12, p: 0.5, ok: false }]
                }
                : pickFresh('win_bv_var', [
                    {
                        n1: 10, p1: 0.3,
                        d1: [{ n: 10, p: 0.7, ok: false }, { n: 10, p: 0.3, ok: true }, { n: 12, p: 0.25, ok: false }],
                        n2: 10, p2: 0.4,
                        d2: [{ n: 10, p: 0.5, ok: false }, { n: 10, p: 0.4, ok: true }, { n: 12, p: 1 / 3, ok: false }]
                    },
                    {
                        n1: 12, p1: 0.75,
                        d1: [{ n: 12, p: 0.25, ok: false }, { n: 12, p: 0.75, ok: true }, { n: 12, p: 0.5, ok: false }],
                        n2: 10, p2: 0.7,
                        d2: [{ n: 10, p: 0.5, ok: false }, { n: 10, p: 0.7, ok: true }, { n: 12, p: 7 / 12, ok: false }]
                    }
                ]);
            const list1 = isOriginal ? cfg.d1 : shuffle(cfg.d1);
            const list2 = isOriginal ? cfg.d2 : shuffle(cfg.d2);
            const lbl1 = ['Abbildung 2', 'Abbildung 3', 'Abbildung 4'];
            const lbl2 = ['Diagramm (a)', 'Diagramm (b)', 'Diagramm (c)'];
            const ans1 = lbl1[list1.findIndex(x => x.ok)];
            const ans2 = lbl2[list2.findIndex(x => x.ok)];

            // Dynamische Begründung für Teil 2 (passt sowohl fürs Original als auch für jede Variation!)
            const mu2 = cfg.n2 * cfg.p2;
            const largerNDistractor = cfg.d2.find(d => !d.ok && d.n > cfg.n2);
            const distractorNote = largerNDistractor
                ? ` (im Gegensatz zu $n = ${largerNDistractor.n}, p \\approx ${fmtDE(largerNDistractor.p, 2)}$, das zwar denselben Peak bei $k = ${Math.round(mu2)}$ hat, aber noch Balken bis $k = ${largerNDistractor.n}$ besitzt)`
                : '';

            const grid1 = `<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-2">${list1.map((c, i) => createHistogramSVG(c.n, c.p, lbl1[i], 13)).join('')}</div>`;
            const grid2 = `<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-2">${list2.map((c, i) => createHistogramSVG(c.n, c.p, lbl2[i], 12)).join('')}</div>`;

            return {
                key: 'win_binomvert',
                num: 'WIN 6',
                part: 'B',
                isOriginal,
                title: 'Aufgaben zur Binomialverteilung (Histogramme zuordnen)',
                category: 'Stochastik',
                points: 10,
                formulas: ['mu_sigma_bernoulli'],
                prompt: `
                    <p><strong>Teil 1:</strong> Die Zufallsgröße $X$ ist binomialverteilt mit <strong>$n = ${cfg.n1}$</strong> und <strong>$p = ${fmtDE(cfg.p1, 2)}$</strong>. Eine der folgenden Abbildungen stellt die Wahrscheinlichkeitsverteilung von $X$ dar. Wähle sie begründet aus:</p>
                    ${grid1}
                    <p class="mt-4"><strong>Teil 2:</strong> Welches der folgenden Diagramme gehört zu einer Binomialverteilung mit <strong>$n = ${cfg.n2}$</strong> Versuchen und einer Erfolgswahrscheinlichkeit von <strong>$p = ${fmtDE(cfg.p2, 2)}$</strong>? Begründe deine Wahl (achte auf $\\mu$, Symmetrie und maximalen $k$-Wert):</p>
                    ${grid2}
                `,
                solution: `
                    <p><strong>Teil 1:</strong> $\\mu = n \\cdot p = ${cfg.n1} \\cdot ${fmtDE(cfg.p1, 2)} = ${fmtDE(cfg.n1 * cfg.p1, 2)}$ $\\implies$ das Maximum liegt bei $k = ${Math.round(cfg.n1 * cfg.p1)}$ mit $P(X = ${Math.round(cfg.n1 * cfg.p1)}) \\approx ${fmtDE(binomP(cfg.n1, cfg.p1, Math.round(cfg.n1 * cfg.p1)), 2)}$. Richtig ist <strong>${ans1}</strong>.</p>
                    <p><strong>Teil 2:</strong> $\\mu = ${cfg.n2} \\cdot ${fmtDE(cfg.p2, 2)} = ${fmtDE(mu2, 2)}$, die Verteilung ist wegen $p \\ne 0{,}5$ <em>nicht</em> symmetrisch und besitzt keine Balken für $k > ${cfg.n2}$${distractorNote}. Richtig ist <strong>${ans2}</strong>.</p>
                `
            };
        },

        // 7. Rekonstruktion_Abitur_Stil_Skaterampe.pdf
        win_skaterampe: (isOriginal) => {
            const cfg = isOriginal
                ? { L: 4, H: 1, B: 3 }
                : pickFresh('win_sk_var', [
                    { L: 4, H: 2, B: 3 },
                    { L: 6, H: 1.5, B: 4 },
                    { L: 5, H: 1.5, B: 3 },
                    { L: 6, H: 2, B: 3.5 }
                ]);
            const { L, H, B } = cfg;
            // Skaliere mit 2 bei halbzahligem H, damit immer exakte gekürzte Brüche entstehen
            const scale = Number.isInteger(H) ? 1 : 2;
            const aNum = Math.round(-2 * H * scale);
            const aDen = Math.pow(L, 3) * scale;
            const bNum = Math.round(3 * H * scale);
            const bDen = L * L * scale;
            const xW = L / 2, yW = H / 2;
            const mMax = (3 * H) / (2 * L);
            const mPct = mMax * 100;
            const area = (L * H) / 2;
            const vol = area * B;

            const aTex = fracLatex(aNum, aDen);
            const bTex = fracLatex(bNum, bDen);

            return {
                key: 'win_skaterampe',
                num: 'WIN 7',
                part: 'B',
                isOriginal,
                title: 'Rekonstruktion Abitur-Stil: Skaterampe',
                category: 'Analysis',
                points: 20,
                formulas: ['rekonstruktion', 'steigung_tangente', 'flaecheninhalt_integral'],
                prompt: `
                    <p>In einem Skatepark verbindet eine Rampe den ebenen Boden mit einer waagerechten Plattform, die <strong>${fmtDE(H, 1)} m</strong> höher liegt. Der Querschnitt der Rampe wird für $0 \\le x \\le ${L}$ modellhaft durch den Graphen einer ganzrationalen Funktion $f$ dritten Grades beschrieben ($x$ und $f(x)$ in Metern). Sowohl am Beginn ($x = 0$) als auch am Ende ($x = ${L}$) geht der Graph ohne Sprung und ohne Knick in den Boden bzw. die Plattform über.</p>
                    ${createRampSVG(L, H)}
                    <ol class="list-[lower-alpha] pl-5 space-y-1.5 mt-2">
                        <li>(1) Gib vier Bedingungen an, die die Funktion $f$ erfüllen muss.<br>
                            (2) Bestimme eine Gleichung von $f$. [Kontrolle: $f(x) = ${aTex}x^3 + ${bTex}x^2$]
                        </li>
                        <li>(1) Bestimme die größte Steigung der Rampe in Prozent und gib an, an welcher Stelle sie auftritt.<br>
                            (2) Zeige, dass der Graph von $f$ punktsymmetrisch zum Wendepunkt $W(${fmtDE(xW, 1)} \\mid ${fmtDE(yW, 2)})$ ist.
                        </li>
                        <li>Unter der Rampe soll ein Betonkörper gegossen werden, der <strong>${fmtDE(B, 1)} m</strong> breit ist und dessen Querschnitt von der Rampe, dem Boden und der Geraden $x = ${L}$ begrenzt wird. Berechne das Volumen des Betons.</li>
                        <li>Ein Planer möchte die Rampe stattdessen mit einer quadratischen Funktion beschreiben, die dieselben Übergangsbedingungen am Beginn und am Ende erfüllt. Zeige, dass dies nicht möglich ist.</li>
                    </ol>
                `,
                solution: `
                    <p><strong>a) Bedingungen &amp; Rekonstruktion:</strong><br>
                    (1) $f(0) = 0, \\; f'(0) = 0, \\; f(${L}) = ${fmtDE(H, 1)}, \\; f'(${L}) = 0$.<br>
                    (2) Aus $f(0)=0$ und $f'(0)=0$ folgt $d = 0, \\; c = 0$. Das LGS für $a, b$ liefert $f(x) = ${aTex}x^3 + ${bTex}x^2$.</p>
                    <p><strong>b) Größte Steigung &amp; Punktsymmetrie:</strong><br>
                    (1) $f''(x) = 0 \\implies x = ${fmtDE(xW, 1)}\\text{ m}$ (Maximum von $f'$ wegen $f'''(${fmtDE(xW, 1)}) < 0$). $f'(${fmtDE(xW, 1)}) = ${fmtDE(mMax, 4)} = \\mathbf{${fmtDE(mPct, 1)}\\%}$.<br>
                    (2) Zu zeigen: $f(${fmtDE(xW, 1)} + h) + f(${fmtDE(xW, 1)} - h) = 2 \\cdot ${fmtDE(yW, 2)} = ${fmtDE(H, 1)}$. Beim Ausmultiplizieren heben sich alle $h^3$- und $h$-Terme sowie die $h^2$-Terme exakt weg, sodass stets $${fmtDE(H, 1)}$ übrig bleibt.</p>
                    <p><strong>c) Betonvolumen:</strong> Querschnittsfläche $A = \\int_0^{${L}} f(x)\\,dx = ${fmtDE(area, 2)}\\text{ m}^2 \\implies V = ${fmtDE(B, 1)}\\text{ m} \\cdot ${fmtDE(area, 2)}\\text{ m}^2 = \\mathbf{${fmtDE(vol, 2)}\\text{ m}^3}$.</p>
                    <p><strong>d) Unmöglichkeit für Grad 2:</strong> Ansatz $g(x) = px^2 + qx + r$. Aus $g(0)=0$ und $g'(0)=0$ folgt $r=q=0$, also $g(x) = px^2$. Aus $g'(${L}) = ${2 * L}p = 0$ folgt $p = 0 \\implies g(x) = 0$, was im Widerspruch zu $g(${L}) = ${fmtDE(H, 1)} \\ne 0$ steht.</p>
                `
            };
        }
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
