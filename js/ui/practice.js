/* ============================================================================
   Tab 1: Übungsaufgaben & Pakete (Editorial UI)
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

        if (topicVal === 'allA' || topicVal === 'allB' || topicVal === 'allAB') {
            const nums = topicVal === 'allA'
                ? [1, 2, 3, 4, 5]
                : (topicVal === 'allB' ? [6, 7, 8] : MT.ALL_TASK_NUMS);
            const tasks = nums.map(n => MT.TASK_GENERATORS[n](MT.state.practiceDiff));
            const totalPoints = tasks.reduce((acc, t) => acc + t.points, 0);
            const uniqueFormulas = [...new Set(tasks.flatMap(t => t.formulas))];

            const headerTitle = topicVal === 'allA'
                ? 'Teil A · Hilfsmittelfrei (Aufg. 1–5)'
                : (topicVal === 'allB'
                    ? 'Teil B · Mit Hilfsmitteln (Aufg. 6–8)'
                    : 'Gesamtpaket · Teil A + Teil B (Aufg. 1–8)');

            let cardsHTML = '';
            if (topicVal === 'allAB') {
                const partA = tasks.filter(t => t.part === 'A');
                const partB = tasks.filter(t => t.part === 'B');
                cardsHTML = `
                    <div class="flex items-center justify-between gap-3 pt-2 pb-1 border-b" style="border-color: var(--border-hairline);">
                        <h3 class="text-xs font-semibold uppercase tracking-wider ui-ink-muted">Teil A · Hilfsmittelfrei (ohne TR)</h3>
                        <span class="font-mono text-xs ui-ink-muted">${partA.reduce((a, t) => a + t.points, 0)} BE</span>
                    </div>
                    ${partA.map((t, i) => buildTaskCardHTML(t, MT.state.practiceDiff, `pa-${i}-${ts}`, false)).join('')}
                    <div class="flex items-center justify-between gap-3 pt-4 pb-1 border-b" style="border-color: var(--border-hairline);">
                        <h3 class="text-xs font-semibold uppercase tracking-wider ui-ink-muted">Teil B · Mit Hilfsmitteln (GTR / GeoGebra)</h3>
                        <span class="font-mono text-xs ui-ink-muted">${partB.reduce((a, t) => a + t.points, 0)} BE</span>
                    </div>
                    ${partB.map((t, i) => buildTaskCardHTML(t, MT.state.practiceDiff, `pb-${i}-${ts}`, false)).join('')}
                `;
            } else {
                cardsHTML = tasks.map((t, i) => buildTaskCardHTML(t, MT.state.practiceDiff, `pg-${i}-${ts}`, false)).join('');
            }

            out.innerHTML = `
                <div class="space-y-5">
                    <div class="ui-surface rounded-xl p-5 space-y-4">
                        <div class="flex flex-wrap items-center justify-between gap-3">
                            <div class="space-y-1">
                                <div class="flex flex-wrap items-center gap-2">
                                    <span class="text-[11px] font-semibold uppercase tracking-wider ui-ink-muted">Übungspaket</span>
                                    ${diffBadge(MT.state.practiceDiff)}
                                </div>
                                <h2 class="text-base sm:text-lg font-semibold tracking-tight ui-ink-primary">${headerTitle}</h2>
                                <p class="text-xs ui-ink-muted">${tasks.length} Aufgaben · <span class="font-mono">${totalPoints} BE</span></p>
                            </div>
                            <div class="flex flex-wrap items-center gap-2 no-print">
                                <button type="button" onclick="toggleAllSolutions('practice-output', this)" class="ui-btn-secondary px-3 py-1.5 rounded-lg text-xs font-medium">Alle Lösungen</button>
                                <button type="button" onclick="exportContainerToPDF('practice-output', '${headerTitle}', '${tasks.length} Aufgaben · ${totalPoints} BE')" class="ui-btn-secondary px-3 py-1.5 rounded-lg text-xs font-medium" title="Aufgabenstellung + Lösungen auf Folgeseite als PDF speichern">Als PDF speichern</button>
                                ${topicVal !== 'allA' ? `<button type="button" onclick="toggleGeoGebra(true)" class="ui-btn-secondary px-3 py-1.5 rounded-lg text-xs font-medium">GeoGebra</button>` : ''}
                            </div>
                        </div>
                        <div class="pt-3 border-t no-print flex flex-wrap items-center gap-1.5" style="border-color: var(--border-hairline);">
                            <span class="text-[11px] font-medium ui-ink-muted mr-1">Systeme (${uniqueFormulas.length}):</span>
                            ${renderFormulaChips(uniqueFormulas)}
                        </div>
                    </div>
                    ${cardsHTML}
                </div>
            `;
            return;
        }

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
