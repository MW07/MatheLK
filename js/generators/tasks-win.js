/* ============================================================================
   WIN Worksheet Generators (7 Original-Arbeitsblätter + Variationen)
   Mit ausführlichen, kleinschrittigen Rechenwegen
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { pickFresh, shuffle, fracLatex, fmtDE, nCr, binomP, binomCDF, solStep } = MT.utils;
    const { createHistogramSVG, createCumulativeBarSVG, createRampSVG } = MT.diagrams;

    function expandBinomStep(n, k) {
        const kEff = Math.min(k, n - k);
        const top = Array.from({ length: kEff }, (_, i) => n - i).join(' \\cdot ');
        const bot = Array.from({ length: kEff }, (_, i) => kEff - i).join(' \\cdot ');
        return `\\binom{${n}}{${k}} = \\frac{${n}!}{${k}! \\cdot ${n - k}!} = \\frac{${top}}{${bot}} = \\mathbf{${nCr(n, k)}}`;
    }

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
                solution: [
                    solStep('Gruppe 1 – Judo-Turnier (Auswahl ohne Reihenfolge, ohne Zurücklegen)', [
                        `Aus $n = ${cfg.g1[0]}$ Kämpfern werden $k = ${cfg.g1[1]}$ für einen Kampf ausgewählt.`,
                        `$${expandBinomStep(cfg.g1[0], cfg.g1[1])}$`
                    ], `Ergebnis: Es sind <strong>${r1}</strong> verschiedene Einzelpaarungen möglich.`),
                    solStep('Gruppe 2 – Schülergruppen', [
                        `Aus $n = ${cfg.g2[0]}$ Schülern werden $k = ${cfg.g2[1]}$ ohne Beachtung der Reihenfolge gewählt.`,
                        `$${expandBinomStep(cfg.g2[0], cfg.g2[1])}$`
                    ], `Ergebnis: Es sind <strong>${r2}</strong> verschiedene ${cfg.g2[1]}er-Gruppen möglich.`),
                    solStep('Gruppe 3 – Minilotto', [
                        `Aus $n = ${cfg.g3[0]}$ Zahlen werden $k = ${cfg.g3[1]}$ angekreuzt.`,
                        `$${expandBinomStep(cfg.g3[0], cfg.g3[1])}$`
                    ], `Ergebnis: Es gibt <strong>${r3}</strong> verschiedene Tippscheine.`),
                    solStep('Gruppe 4 – Dating-Party', [
                        `Aus $n = ${cfg.g4[0]}$ Teilnehmern werden $k = ${cfg.g4[1]}$ für ein Paar ausgewählt.`,
                        `$${expandBinomStep(cfg.g4[0], cfg.g4[1])}$`
                    ], `Ergebnis: Es sind <strong>${r4}</strong> verschiedene Paare möglich.`)
                ].join('')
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
            const pLessAtSeats = binomCDF(cfg.seats, pShow, cfg.minSeats - 1);
            const pMinAtSeats = 1 - pLessAtSeats;
            let nNeed = cfg.minSeats;
            while (1 - binomCDF(nNeed, pShow, cfg.minSeats - 1) < cfg.alpha && nNeed < 200) nNeed++;
            const pPrev = 1 - binomCDF(nNeed - 1, pShow, cfg.minSeats - 1);
            const pNeed = 1 - binomCDF(nNeed, pShow, cfg.minSeats - 1);
            const pOverBase = binomCDF(cfg.overBook, pShow, cfg.seats);
            const pOver = 1 - pOverBase;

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
                solution: [
                    solStep('Modellierung der Zufallsgröße', [
                        `Sei $X$ die Anzahl der erscheinenden Fahrgäste (binomialverteilt).`,
                        `Erscheinungswahrscheinlichkeit: $p = 1 - ${fmtDE(cfg.cancel, 2)} = ${fmtDE(pShow, 2)}$.`
                    ]),
                    solStep(`a) Alle ${cfg.seats} Plätze besetzt ($n = ${cfg.seats}$)`, [
                        `Alle ${cfg.seats} gebuchten Gäste müssen erscheinen: $X = ${cfg.seats}$.`,
                        `$P(X = ${cfg.seats}) = \\binom{${cfg.seats}}{${cfg.seats}} \\cdot ${fmtDE(pShow, 2)}^{${cfg.seats}} \\cdot ${fmtDE(cfg.cancel, 2)}^0 = ${fmtDE(pShow, 2)}^{${cfg.seats}} \\approx ${fmtDE(pAll, 4)}$`
                    ], `Ergebnis: ca. $${fmtDE(pAll * 100, 2)}\\%$.`),
                    solStep(`b) Mindestens ${cfg.minSeats} Plätze ($n = ${cfg.seats}$)`, [
                        `Über das Gegenereignis in $\\le$ umschreiben: $P(X \\ge ${cfg.minSeats}) = 1 - P(X \\le ${cfg.minSeats - 1})$.`,
                        `Mit GTR / GeoGebra: $P(X \\le ${cfg.minSeats - 1}) \\approx ${fmtDE(pLessAtSeats, 4)}$.`,
                        `Subtrahieren: $1 - ${fmtDE(pLessAtSeats, 4)} = ${fmtDE(pMinAtSeats, 4)}$.`
                    ], `Ergebnis: ca. $${fmtDE(pMinAtSeats * 100, 2)}\\%$.`),
                    solStep('c) Mindestanzahl Buchungen $n$ durch systematisches Probieren', [
                        `Gesucht ist das kleinste $n$ mit $P_{n; ${fmtDE(pShow, 2)}}(X \\ge ${cfg.minSeats}) = 1 - P(X \\le ${cfg.minSeats - 1}) \\ge ${fmtDE(cfg.alpha, 2)}$.`,
                        `Test $n = ${nNeed - 1}$: $P(X \\ge ${cfg.minSeats}) \\approx ${fmtDE(pPrev, 4)} < ${fmtDE(cfg.alpha, 2)}$ (noch zu klein).`,
                        `Test $n = ${nNeed}$: $P(X \\ge ${cfg.minSeats}) \\approx ${fmtDE(pNeed, 4)} \\ge ${fmtDE(cfg.alpha, 2)}$ (erfüllt!).`
                    ], `Ergebnis: Der Veranstalter benötigt mindestens <strong>${nNeed} Buchungen</strong>.`),
                    solStep(`d) Überbuchung bei $n = ${cfg.overBook}$ Buchungen`, [
                        `Mehr Gäste als Plätze bedeutet $X > ${cfg.seats}$.`,
                        `Gegenereignis: $P(X > ${cfg.seats}) = 1 - P(X \\le ${cfg.seats}) \\approx 1 - ${fmtDE(pOverBase, 4)} = ${fmtDE(pOver, 4)}$.`
                    ], `Ergebnis: ca. $${fmtDE(pOver * 100, 2)}\\%$.`)
                ].join('')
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
            const pE2Base = binomCDF(cfg.nA, pA, cfg.kA1 - 1);
            const pE2 = 1 - pE2Base;
            const pE3High = binomCDF(cfg.nA, pA, cfg.kA3High);
            const pE3Low = binomCDF(cfg.nA, pA, cfg.kA3Low);
            const pE3 = pE3High - pE3Low;
            const nBMinExact = Math.log(1 - cfg.alphaB) / Math.log(1 - pDef);
            const nBMin = Math.ceil(nBMinExact);
            const pCBase = binomCDF(cfg.nC, cfg.pC, cfg.kCLess - 1);
            const pCRes = 1 - pCBase;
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
                solution: [
                    solStep(`a) Umfrage ($X \\sim B_{${cfg.nA}; \\frac{${cfg.pADFCNum}}{${cfg.pADFCDen}}}$)`, [
                        `(1) Punktwahrscheinlichkeit: $P(X = ${cfg.kA1}) = \\binom{${cfg.nA}}{${cfg.kA1}} \\cdot (\\frac{${cfg.pADFCNum}}{${cfg.pADFCDen}})^{${cfg.kA1}} \\cdot (\\frac{${cfg.pADFCDen - cfg.pADFCNum}}{${cfg.pADFCDen}})^{${cfg.nA - cfg.kA1}} \\approx ${fmtDE(pE1, 4)}$`,
                        `(2) Gegenereignis: $P(X \\ge ${cfg.kA1}) = 1 - P(X \\le ${cfg.kA1 - 1}) \\approx 1 - ${fmtDE(pE2Base, 4)} = ${fmtDE(pE2, 4)}$`,
                        `(3) Intervall („mehr als ${cfg.kA3Low}“ startet bei ${cfg.kA3Low + 1}): $P(${cfg.kA3Low + 1} \\le X \\le ${cfg.kA3High}) = P(X \\le ${cfg.kA3High}) - P(X \\le ${cfg.kA3Low}) \\approx ${fmtDE(pE3High, 4)} - ${fmtDE(pE3Low, 4)} = ${fmtDE(pE3, 4)}$`
                    ]),
                    solStep('b) Polizeikontrollen &amp; Drei-Mal-Mindestens', [
                        `(1) Das Histogramm zeigt die Wahrscheinlichkeitsverteilung der Anzahl $X$ mangelhafter Fahrräder unter ${cfg.nB} kontrollierten Rädern. Der höchste Balken liegt am Erwartungswert $\\mu = ${cfg.nB} \\cdot \\frac{${cfg.pDefNum}}{${cfg.pDefDen}} = ${fmtDE(cfg.nB * pDef, 1)}$.`,
                        `(2) Wächst $n$, so wandert $\\mu = n \\cdot p$ nach rechts, die Streuung $\\sigma = \\sqrt{np(1-p)}$ wird größer (Verteilung breiter) und die einzelnen Balken werden flacher.`,
                        `(3) Ansatz: $1 - \\left(\\frac{${cfg.pDefDen - cfg.pDefNum}}{${cfg.pDefDen}}\\right)^n \\ge ${fmtDE(cfg.alphaB, 2)} \\iff \\left(\\frac{${cfg.pDefDen - cfg.pDefNum}}{${cfg.pDefDen}}\\right)^n \\le ${fmtDE(1 - cfg.alphaB, 2)}$`,
                        `Logarithmieren (Vorzeichenwechsel wegen $\\ln < 0$!): $n \\ge \\frac{\\ln(${fmtDE(1 - cfg.alphaB, 2)})}{\\ln(${cfg.pDefDen - cfg.pDefNum}/${cfg.pDefDen})} \\approx ${fmtDE(nBMinExact, 2)} \\implies n = ${nBMin}$.`
                    ], `Ergebnis zu (3): Mindestens <strong>$n = ${nBMin}$ Fahrräder</strong> müssen kontrolliert werden.`),
                    solStep(`c) Berechnung &amp; Deutung von $P(X > ${cfg.kCLess - 1})$`, [
                        `Parameter: $n = ${cfg.nC}, \\; p = ${fmtDE(cfg.pC, 2)}$.`,
                        `$P(X > ${cfg.kCLess - 1}) = 1 - P(X \\le ${cfg.kCLess - 1}) \\approx 1 - ${fmtDE(pCBase, 4)} = ${fmtDE(pCRes, 4)}$ ($\\approx ${fmtDE(pCRes * 100, 1)}\\%$).`,
                        `Bedeutung: Dies ist die Wahrscheinlichkeit, dass mindestens ${cfg.kCLess} mangelhafte Räder gefunden werden und die Polizei ihre Kontrollen <em>nicht</em> reduziert, obwohl die tatsächliche Mängelquote bereits auf ${Math.round(cfg.pC * 100)}% gesunken ist.`
                    ]),
                    solStep('d) Baumdiagramm &amp; Gesamtwahrscheinlichkeit', [
                        `1. Stufe: $P(K) = ${fmtDE(cfg.pSmall, 3)}$ (unter 20.000 EW) und $P(G) = 1 - ${fmtDE(cfg.pSmall, 3)} = ${fmtDE(pBig, 3)}$ (über 20.000 EW).`,
                        `(1) Die 4 Pfade (1. Pfadregel):<br>• $P(K \\cap F) = ${fmtDE(cfg.pSmall, 3)} \\cdot ${fmtDE(cfg.pBikeSmall, 3)} \\approx ${fmtDE(pPath1, 4)}$<br>• $P(K \\cap \\bar{F}) = ${fmtDE(cfg.pSmall, 3)} \\cdot ${fmtDE(1 - cfg.pBikeSmall, 3)} \\approx ${fmtDE(pPath2, 4)}$<br>• $P(G \\cap F) = ${fmtDE(pBig, 3)} \\cdot ${fmtDE(cfg.pBikeBig, 3)} \\approx ${fmtDE(pPath3, 4)}$<br>• $P(G \\cap \\bar{F}) = ${fmtDE(pBig, 3)} \\cdot ${fmtDE(1 - cfg.pBikeBig, 3)} \\approx ${fmtDE(pPath4, 4)}$`,
                        `(2) 2. Pfadregel: $P(F) = P(K \\cap F) + P(G \\cap F) \\approx ${fmtDE(pPath1, 4)} + ${fmtDE(pPath3, 4)} = ${fmtDE(pBikeTotal, 4)}$.`
                    ], `Ergebnis zu (2): ca. $${fmtDE(pBikeTotal * 100, 2)}\\%$ nutzen regelmäßig das Fahrrad.`),
                    solStep('e) Prozentualer Risikovergleich', [
                        `Sei $r$ das Risiko eines 10–15-jährigen Kindes <em>mit</em> Helm.`,
                        `Kind <em>ohne</em> Helm: $r_1 = ${cfg.helmFactor} \\cdot r$.`,
                        `20–40-Jährige Person <em>mit</em> Helm: $r_2 = ${fmtDE(cfg.agePct / 100, 2)} \\cdot r$.`,
                        `Verhältnis bilden: $\\frac{r_1}{r_2} = \\frac{${cfg.helmFactor}r}{${fmtDE(cfg.agePct / 100, 2)}r} = \\frac{${cfg.helmFactor}}{${fmtDE(cfg.agePct / 100, 2)}} \\approx ${fmtDE(riskRatio, 4)}$.`,
                        `Prozentuale Erhöhung: $(${fmtDE(riskRatio, 4)} - 1) \\cdot 100\\% \\approx ${fmtDE(riskPctHigher, 1)}\\%$.`
                    ], `Ergebnis: Das Risiko ist um rund <strong>${fmtDE(riskPctHigher, 1)}% höher</strong>.`)
                ].join('')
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
                const sqSum = vals.reduce((s, v, i) => s + Math.pow(v - mu, 2) * freqs[i], 0);
                const vr = sqSum / n;
                const sqTerms = vals
                    .map((v, i) => (freqs[i] > 0 && v !== mu) ? `${freqs[i]} \\cdot (${v - mu})^2` : null)
                    .filter(Boolean)
                    .join(' + ');
                return { mu, sqSum, vr, sig: Math.sqrt(vr), sqTerms };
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
                solution: [
                    solStep('1. Kennwerte für Maschine A ($n = ' + cfg.n + '$)', [
                        `Erwartungswert: $E(X_A) = \\frac{1}{${cfg.n}} \\sum h_i \\cdot x_i = \\frac{${cfg.target * cfg.n}}{${cfg.n}} = ${fmtDE(stA.mu, 2)}\\text{ ml}$.`,
                        `Varianz: $\\operatorname{Var}(X_A) = \\frac{1}{${cfg.n}} \\big(${stA.sqTerms}\\big) = \\frac{${stA.sqSum}}{${cfg.n}} = ${fmtDE(stA.vr, 2)}$.`,
                        `Standardabweichung: $\\sigma_A = \\sqrt{${fmtDE(stA.vr, 2)}} \\approx \\mathbf{${fmtDE(stA.sig, 2)}\\text{ ml}}$.`
                    ]),
                    solStep('2. Kennwerte für Maschine B ($n = ' + cfg.n + '$)', [
                        `Erwartungswert: $E(X_B) = \\frac{1}{${cfg.n}} \\sum h_i \\cdot x_i = \\frac{${cfg.target * cfg.n}}{${cfg.n}} = ${fmtDE(stB.mu, 2)}\\text{ ml}$.`,
                        `Varianz: $\\operatorname{Var}(X_B) = \\frac{1}{${cfg.n}} \\big(${stB.sqTerms}\\big) = \\frac{${stB.sqSum}}{${cfg.n}} = ${fmtDE(stB.vr, 2)}$.`,
                        `Standardabweichung: $\\sigma_B = \\sqrt{${fmtDE(stB.vr, 2)}} \\approx \\mathbf{${fmtDE(stB.sig, 2)}\\text{ ml}}$.`
                    ]),
                    solStep('3. Beurteilung im Vergleich', [
                        `Beide Maschinen treffen im Durchschnitt exakt den Sollwert von $${cfg.target}\\text{ ml}$.`,
                        `Vergleich der Streuung: $\\sigma_A \\approx ${fmtDE(stA.sig, 2)}\\text{ ml}$ gegenüber $\\sigma_B \\approx ${fmtDE(stB.sig, 2)}\\text{ ml}$.`
                    ], `Fazit: <strong>${better}</strong> arbeitet besser, da sie die kleinere Standardabweichung hat und damit deutlich gleichmäßiger abfüllt.`)
                ].join('')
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
                solution: [
                    solStep('a) Begründung der Bernoulli-Kette', [
                        `1. Zwei Ausgänge pro Wurf: Treffer (${cfg.pDen === 6 ? '6' : 'Trefferseite'}) oder kein Treffer.`,
                        `2. Unabhängigkeit: Das Ergebnis eines Wurfs beeinflusst keinen anderen Wurf.`,
                        `3. Konstante Trefferwahrscheinlichkeit: Bei einem intakten Würfel gilt stets $p = \\frac{1}{${cfg.pDen}}$ bei $n = ${cfg.n}$ Würfen.`
                    ]),
                    solStep('b) Heiners Argumentation an der 95%-Linie', [
                        `Gesucht ist der erste Balken, der die rote $0{,}95$-Grenze überschreitet:`,
                        `Bei $k = ${cfg.kHeiner - 1}$: $F_{${cfg.n}; 1/${cfg.pDen}}(${cfg.kHeiner - 1}) \\approx ${fmtDE(fPrev, 4)} < 0{,}95$ (Irrtumswahrscheinlichkeit $> 5\\%$).`,
                        `Bei $k = ${cfg.kHeiner}$: $F_{${cfg.n}; 1/${cfg.pDen}}(${cfg.kHeiner}) \\approx ${fmtDE(fHeiner, 4)} > 0{,}95$.`,
                        `Damit gilt für den Fehler 1. Art: $P(X > ${cfg.kHeiner}) = 1 - ${fmtDE(fHeiner, 4)} \\approx ${fmtDE((1 - fHeiner) * 100, 2)}\\% < 5\\%$.`
                    ], `Fazit: Ab $k = ${cfg.kHeiner}$ wird ein intakter Würfel mit weniger als $5\\%$ Wahrscheinlichkeit fälschlich aussortiert.`),
                    solStep(`c) Annikas Vorschlag ($k \\le ${cfg.kAnnika}$)`, [
                        `1. Annikas Gedanke: Für einen guten Würfel gilt $F_{${cfg.n}; 1/${cfg.pDen}}(${cfg.kAnnika}) \\approx ${fmtDE(fAnnikaGood, 5)}$ – die Gefahr, einen guten Würfel abzulehnen, sinkt auf nahezu $0\\%$.`,
                        `2. Gegenprobe mit beschädigtem Würfel ($p = \\frac{1}{${cfg.pBadDen}}$): $F_{${cfg.n}; 1/${cfg.pBadDen}}(${cfg.kAnnika}) \\approx ${fmtDE(fAnnikaBad, 4)}$ ($\\approx ${fmtDE(fAnnikaBad * 100, 1)}\\%$).`,
                        `Konsequenz: Selbst ein deutlich manipulierter Würfel würde in rund $${fmtDE(fAnnikaBad * 100, 1)}\\%$ der Fälle fälschlich als „gut“ durchgewinkt (riesiger Fehler 2. Art).`
                    ], `Fazit: Annikas Grenze ist viel zu hoch – der Test erkennt defekte Würfel fast nie.`)
                ].join('')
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

            const mu1 = cfg.n1 * cfg.p1;
            const kPeak1 = Math.round(mu1);
            const mu2 = cfg.n2 * cfg.p2;
            const largerNDistractor = cfg.d2.find(d => !d.ok && d.n > cfg.n2);
            const distractorStep = largerNDistractor
                ? `Maximaler $k$-Wert: Da $n = ${cfg.n2}$, darf für $k > ${cfg.n2}$ kein Balken existieren (Ausschluss des Diagramms mit $n = ${largerNDistractor.n}, \\; p \\approx ${fmtDE(largerNDistractor.p, 2)}$, das zwar denselben Peak bei $k = ${Math.round(mu2)}$ hat, aber bis $k = ${largerNDistractor.n}$ reicht).`
                : `Maximaler $k$-Wert: Für $k > ${cfg.n2}$ gibt es keine Balken.`;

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
                solution: [
                    solStep(`Teil 1 ($n = ${cfg.n1}, \\; p = ${fmtDE(cfg.p1, 2)}$)`, [
                        `1. Erwartungswert (Peak): $\\mu = n \\cdot p = ${cfg.n1} \\cdot ${fmtDE(cfg.p1, 2)} = ${fmtDE(mu1, 2)} \\implies$ höchster Balken bei $k = ${kPeak1}$.`,
                        `2. Höhe des höchsten Balkens: $P(X = ${kPeak1}) \\approx ${fmtDE(binomP(cfg.n1, cfg.p1, kPeak1), 2)}$.`,
                        `3. Symmetrie &amp; Spannweite: Wegen $p = ${fmtDE(cfg.p1, 2)}$ ist die Verteilung ${cfg.p1 > 0.5 ? 'linksschief' : 'rechtsschief'} und endet spätestens bei $k = ${cfg.n1}$.`
                    ], `Ergebnis: Richtig ist <strong>${ans1}</strong>.`),
                    solStep(`Teil 2 ($n = ${cfg.n2}, \\; p = ${fmtDE(cfg.p2, 2)}$)`, [
                        `1. Erwartungswert: $\\mu = ${cfg.n2} \\cdot ${fmtDE(cfg.p2, 2)} = ${fmtDE(mu2, 2)}$ (schließt das symmetrische Diagramm mit $p = 0{,}5$ und Peak bei $k = 5$ aus).`,
                        `2. Symmetrie: Da $p = ${fmtDE(cfg.p2, 2)} \\ne 0{,}5$, ist die Verteilung <em>nicht</em> symmetrisch.`,
                        `3. ${distractorStep}`
                    ], `Ergebnis: Richtig ist <strong>${ans2}</strong>.`)
                ].join('')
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
            const aIntTex = fracLatex(aNum, 4 * aDen);
            const bIntTex = fracLatex(bNum, 3 * bDen);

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
                solution: [
                    solStep('a) Bedingungen &amp; Rekonstruktion', [
                        `Ansatz Grad 3: $f(x) = ax^3 + bx^2 + cx + d$, Ableitung $f'(x) = 3ax^2 + 2bx + c$.`,
                        `(1) Die 4 Übergangsbedingungen:<br>• Sprungfrei am Boden: $f(0) = 0$<br>• Knickfrei am Boden: $f'(0) = 0$<br>• Sprungfrei an Plattform: $f(${L}) = ${fmtDE(H, 1)}$<br>• Knickfrei an Plattform: $f'(${L}) = 0$`,
                        `(2) Aus $f(0) = 0$ folgt $d = 0$; aus $f'(0) = 0$ folgt $c = 0$. Es bleibt $f(x) = ax^3 + bx^2$.`,
                        `LGS für $a, b$: (I) $${Math.pow(L, 3)}a + ${L * L}b = ${fmtDE(H, 1)}$ und (II) $${3 * L * L}a + ${2 * L}b = 0 \\implies b = -${fmtDE(1.5 * L, 1)}a$.`,
                        `In (I) einsetzen: $${Math.pow(L, 3)}a - ${fmtDE(1.5 * Math.pow(L, 3), 1)}a = -${fmtDE(0.5 * Math.pow(L, 3), 1)}a = ${fmtDE(H, 1)} \\implies a = ${aTex}$ und $b = ${bTex}$.`
                    ], `Ergebnis: $f(x) = ${aTex}x^3 + ${bTex}x^2$.`),
                    solStep('b) Größte Steigung &amp; Punktsymmetrie', [
                        `(1) Ableitungen: $f'(x) = ${fracLatex(3 * aNum, aDen)}x^2 + ${fracLatex(2 * bNum, bDen)}x$, $\\; f''(x) = ${fracLatex(6 * aNum, aDen)}x + ${fracLatex(2 * bNum, bDen)}$.`,
                        `Wendestelle über $f''(x) = 0$: $x_W = ${fmtDE(xW, 1)}\\text{ m}$ (Maximum von $f'$, da $f'''(${fmtDE(xW, 1)}) = ${fracLatex(6 * aNum, aDen)} < 0$).`,
                        `Steigung einsetzen: $f'(${fmtDE(xW, 1)}) = ${fmtDE(mMax, 4)} = \\mathbf{${fmtDE(mPct, 1)}\\%}$.`,
                        `(2) Punktsymmetrie zu $W(${fmtDE(xW, 1)} \\mid ${fmtDE(yW, 2)})$: Zu zeigen ist $f(${fmtDE(xW, 1)} + h) + f(${fmtDE(xW, 1)} - h) = 2 \\cdot ${fmtDE(yW, 2)} = ${fmtDE(H, 1)}$ (oder alternativ $g(h) = f(h + ${fmtDE(xW, 1)}) - ${fmtDE(yW, 2)}$ besitzt nur ungerade Potenzen von $h$). Beim Ausmultiplizieren kürzen sich alle $h^3$-, $h^2$- und $h$-Terme vollständig heraus, sodass stets $${fmtDE(H, 1)}$ übrig bleibt ✓.`
                    ], `Ergebnis: Maximale Steigung $${fmtDE(mPct, 1)}\\%$ bei $x = ${fmtDE(xW, 1)}\\text{ m}$; Punktsymmetrie nachgewiesen.`),
                    solStep('c) Betonvolumen berechnen', [
                        `Stammfunktion: $F(x) = ${aIntTex}x^4 + ${bIntTex}x^3$.`,
                        `Querschnittsfläche: $A = \\int_0^{${L}} f(x)\\,dx = F(${L}) - F(0) = ${fmtDE(-0.5 * L * H, 2)} + ${fmtDE(L * H, 2)} = ${fmtDE(area, 2)}\\text{ m}^2$.`,
                        `Prisma-Volumen ($V = A \\cdot \\text{Breite}$): $V = ${fmtDE(area, 2)}\\text{ m}^2 \\cdot ${fmtDE(B, 1)}\\text{ m} = ${fmtDE(vol, 2)}\\text{ m}^3$.`
                    ], `Ergebnis: Das Betonvolumen beträgt <strong>$${fmtDE(vol, 2)}\\text{ m}^3$</strong>.`),
                    solStep('d) Nachweis: Quadratische Funktion ist unmöglich', [
                        `Ansatz Grad 2: $g(x) = px^2 + qx + r$ mit $g'(x) = 2px + q$.`,
                        `Aus $g(0) = 0$ folgt $r = 0$; aus $g'(0) = 0$ folgt $q = 0 \\implies g(x) = px^2$.`,
                        `Knickfreier Übergang oben: $g'(${L}) = ${2 * L}p = 0 \\implies p = 0 \\implies g(x) = 0$.`,
                        `Widerspruch: Dann wäre $g(${L}) = 0 \\ne ${fmtDE(H, 1)}$ (Plattformhöhe wird nicht erreicht).`
                    ], `Ergebnis: Eine quadratische Funktion kann nicht alle vier Bedingungen gleichzeitig erfüllen.`)
                ].join('')
            };
        }
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
