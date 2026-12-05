/* ============================================================================
   Tab 1: Übungsaufgaben & Pakete (Einzeln, Teil A, Teil B, Teil A + B gesamt)
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { pick } = MT.utils;
    const { diffBadge, renderFormulaChips, buildTaskCardHTML } = MT.cards;

    function generateSingleTask() {
        const topicVal = document.getElementById('practice-topic').value;
        const out = document.getElementById('practice-output');
        const ts = Date.now();

        // Komplette Pakete für Teil A, Teil B oder Teil A + B gesamt
        if (topicVal === 'allA' || topicVal === 'allB' || topicVal === 'allAB') {
            const nums = topicVal === 'allA'
                ? [1, 2, 3, 4, 5]
                : (topicVal === 'allB' ? [6, 7, 8] : MT.ALL_TASK_NUMS);
            const tasks = nums.map(n => MT.TASK_GENERATORS[n](MT.state.practiceDiff));
            const totalPoints = tasks.reduce((acc, t) => acc + t.points, 0);
            const uniqueFormulas = [...new Set(tasks.flatMap(t => t.formulas))];

            const headerTitle = topicVal === 'allA'
                ? 'Teil A gesamt · Hilfsmittelfrei (ohne Taschenrechner)'
                : (topicVal === 'allB'
                    ? 'Teil B gesamt · Mit Hilfsmitteln (GTR / GeoGebra)'
                    : 'Teil A + Teil B gesamt · Alle Klausuraufgaben');
            const headerAccent = topicVal === 'allA'
                ? 'from-teal-900 to-emerald-950'
                : (topicVal === 'allB' ? 'from-violet-900 to-indigo-950' : 'from-slate-900 to-indigo-950');

            let cardsHTML = '';
            if (topicVal === 'allAB') {
                const partA = tasks.filter(t => t.part === 'A');
                const partB = tasks.filter(t => t.part === 'B');
                cardsHTML = `
                    <div class="print-surface flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60">
                        <div>
                            <h4 class="font-extrabold text-sm text-teal-900 dark:text-teal-200">Teil A · Hilfsmittelfrei (ohne Taschenrechner)</h4>
                            <p class="text-xs text-teal-700 dark:text-teal-300">Aufgaben 1, 2, 3, 4 und 5 – vollständig ohne TR lösbar.</p>
                        </div>
                        <span class="text-xs font-bold text-teal-800 dark:text-teal-200 shrink-0">${partA.reduce((a, t) => a + t.points, 0)} BE</span>
                    </div>
                    ${partA.map((t, i) => buildTaskCardHTML(t, MT.state.practiceDiff, `pa-${i}-${ts}`, false)).join('')}
                    <div class="print-surface flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-violet-50 dark:bg-violet-950/40 border border-violet-200 dark:border-violet-800/60 mt-2">
                        <div>
                            <h4 class="font-extrabold text-sm text-violet-900 dark:text-violet-200">Teil B · Mit Hilfsmitteln (GTR / GeoGebra)</h4>
                            <p class="text-xs text-violet-700 dark:text-violet-300">Aufgaben 6, 7 und 8 – mit GeoGebra oder Taschenrechner.</p>
                        </div>
                        <div class="flex items-center gap-2 shrink-0">
                            <button type="button" onclick="toggleGeoGebra(true)" class="px-2.5 py-1 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition-colors no-print">GeoGebra öffnen</button>
                            <span class="text-xs font-bold text-violet-800 dark:text-violet-200">${partB.reduce((a, t) => a + t.points, 0)} BE</span>
                        </div>
                    </div>
                    ${partB.map((t, i) => buildTaskCardHTML(t, MT.state.practiceDiff, `pb-${i}-${ts}`, false)).join('')}
                `;
            } else {
                cardsHTML = tasks.map((t, i) => buildTaskCardHTML(t, MT.state.practiceDiff, `pg-${i}-${ts}`, false)).join('');
            }

            out.innerHTML = `
                <div class="space-y-6">
                    <div class="print-banner bg-gradient-to-br ${headerAccent} text-white rounded-2xl p-5 shadow-md space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <div class="flex flex-wrap items-center gap-2 mb-1">
                                    <span class="px-2.5 py-0.5 rounded-md bg-white/15 text-xs font-bold uppercase tracking-wider">Übungspaket</span>
                                    ${diffBadge(MT.state.practiceDiff)}
                                </div>
                                <h3 class="text-lg sm:text-xl font-extrabold">${headerTitle}</h3>
                                <p class="text-xs sm:text-sm text-white/80 mt-0.5">${tasks.length} Aufgaben · Insgesamt <strong>${totalPoints} BE</strong></p>
                            </div>
                            <div class="flex flex-wrap items-center gap-2 no-print">
                                <button type="button" onclick="toggleAllSolutions('practice-output', this)" class="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold transition-colors">Alle Lösungen anzeigen</button>
                                <button type="button" onclick="exportContainerToPDF('practice-output', '${headerTitle}', '${tasks.length} Aufgaben · ${totalPoints} BE')" class="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold transition-colors" title="Aufgabenstellung + Lösungen auf Folgeseite als PDF speichern">Als PDF speichern</button>
                                ${topicVal !== 'allA' ? `<button type="button" onclick="toggleGeoGebra(true)" class="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold transition-colors">GeoGebra öffnen</button>` : ''}
                            </div>
                        </div>
                        <div class="pt-3 border-t border-white/15 no-print">
                            <p class="text-[11px] font-bold uppercase tracking-wider text-white/80 mb-2">Benötigte Systeme &amp; Formeln für dieses Paket (${uniqueFormulas.length}):</p>
                            <div class="flex flex-wrap gap-2">${renderFormulaChips(uniqueFormulas)}</div>
                        </div>
                    </div>
                    ${cardsHTML}
                </div>
            `;
            return;
        }

        // Einzelne Aufgabe
        let taskNum;
        if (topicVal === 'random') taskNum = pick(MT.ALL_TASK_NUMS);
        else if (topicVal === 'randomA') taskNum = pick([1, 2, 3, 4, 5]);
        else if (topicVal === 'randomB') taskNum = pick([6, 7, 8]);
        else taskNum = Number(topicVal);

        const task = MT.TASK_GENERATORS[taskNum](MT.state.practiceDiff);
        out.innerHTML = buildTaskCardHTML(task, MT.state.practiceDiff, 'p-' + ts, false, { showQuickRefresh: true });
    }

    MT.practice = { generateSingleTask };
})(typeof globalThis !== 'undefined' ? globalThis : window);
