/* ============================================================================
   UI Card Builders & Solution Toggles (Single, Package, WIN, Exam)
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { renderMathString } = MT.utils;

    function diffBadge(diff) {
        const map = {
            einfach: { label: 'Einfach · Verstehen', cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300' },
            mittel: { label: 'Mittel · Klausur (GK)', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300' },
            schwer: { label: 'Schwer · LK-Niveau', cls: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300' }
        };
        const d = map[diff] || map.mittel;
        return `<span class="px-2.5 py-0.5 rounded-md text-xs font-bold ${d.cls}">${d.label}</span>`;
    }

    function partBadge(part) {
        if (part === 'A') {
            return `<span class="px-2.5 py-0.5 rounded-md text-xs font-bold bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300">Teil A · Ohne TR</span>`;
        }
        return `<button type="button" onclick="toggleGeoGebra(true)" class="px-2.5 py-0.5 rounded-md text-xs font-bold bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-300 hover:bg-violet-200 dark:hover:bg-violet-800/60 transition-colors" title="GeoGebra Classic öffnen">Teil B · Mit TR / GeoGebra ↗</button>`;
    }

    function renderFormulaChips(formulaIds) {
        return formulaIds.map(fid => {
            const f = MT.FORMULAS[fid];
            if (!f) return '';
            return `
                <button type="button" onclick="openFormulaModal('${fid}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/80 border border-indigo-200 dark:border-indigo-800/70 text-indigo-700 dark:text-indigo-300 text-xs font-semibold transition-all shadow-sm">
                    <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"/></svg>
                    <span>${f.title}</span>
                </button>
            `;
        }).join('');
    }

    function buildTaskCardHTML(task, diff, uid, isExamMode, options = {}) {
        const promptRendered = renderMathString(task.prompt);
        const solutionRendered = renderMathString(task.solution);
        const accentBorder = task.part === 'A'
            ? 'border-l-4 border-l-teal-500/80'
            : 'border-l-4 border-l-violet-500/80';

        const quickRefreshBtn = options.showQuickRefresh
            ? `<button type="button" onclick="generateSingleTask()" class="touch-target px-3.5 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/70 text-xs font-semibold transition-all inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"/></svg>
                    Neue Variation
               </button>`
            : '';

        return `
        <article class="animate-card bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 ${accentBorder} shadow-sm hover:shadow-md transition-shadow overflow-hidden print-break">
            <!-- Card Header -->
            <div class="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex flex-wrap items-center justify-between gap-3">
                <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="px-2.5 py-0.5 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-extrabold">Aufgabe ${task.num}</span>
                        ${partBadge(task.part)}
                        <span class="px-2.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold">${task.category}</span>
                        ${!isExamMode ? diffBadge(diff) : ''}
                    </div>
                    <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">${task.title}</h3>
                </div>
                <div class="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shrink-0">
                    ${task.points} BE
                </div>
            </div>

            <!-- Required Formulas Banner -->
            <div class="px-5 py-3 bg-indigo-50/40 dark:bg-indigo-950/20 border-b border-slate-200 dark:border-slate-800 no-print">
                <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-2">
                    Benötigte Systeme &amp; Formeln (klicken für Erklärung):
                </div>
                <div class="flex flex-wrap gap-2">
                    ${renderFormulaChips(task.formulas)}
                </div>
            </div>

            <!-- Task Prompt -->
            <div class="p-5 sm:p-6 text-sm sm:text-[15px] leading-relaxed text-slate-800 dark:text-slate-200 space-y-2">
                ${promptRendered}
            </div>

            <!-- Actions Footer -->
            <div class="px-5 py-3.5 bg-slate-50/70 dark:bg-slate-800/30 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 no-print">
                <button type="button" onclick="toggleSolution('${uid}')" id="sol-btn-${uid}" aria-expanded="false" aria-controls="sol-box-${uid}" class="touch-target sol-toggle-btn px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-900 text-xs font-semibold transition-all">
                    Lösung &amp; Rechenweg anzeigen
                </button>
                ${quickRefreshBtn}
            </div>

            <!-- Collapsible Solution -->
            <div id="sol-box-${uid}" class="sol-box hidden px-5 sm:px-6 py-5 bg-emerald-50/50 dark:bg-emerald-950/20 border-t border-emerald-200 dark:border-emerald-800/60 text-sm leading-relaxed space-y-2 text-slate-800 dark:text-slate-200">
                <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">Musterlösung &amp; Rechenweg</div>
                ${solutionRendered}
            </div>
        </article>`;
    }

    function buildWinTaskCardHTML(task, uid) {
        const promptRendered = renderMathString(task.prompt);
        const solutionRendered = renderMathString(task.solution);
        const originBadge = task.isOriginal
            ? `<span class="px-2.5 py-0.5 rounded-md text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">Original vom Blatt</span>`
            : `<span class="px-2.5 py-0.5 rounded-md text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">Neu generiert (Variation)</span>`;
        const accentBorder = task.part === 'A'
            ? 'border-l-4 border-l-teal-500/80'
            : 'border-l-4 border-l-emerald-500/80';

        return `
        <article data-win-key="${task.key}" class="animate-card bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 ${accentBorder} shadow-sm hover:shadow-md transition-shadow overflow-hidden print-break">
            <div class="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex flex-wrap items-center justify-between gap-3">
                <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="px-2.5 py-0.5 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-extrabold">${task.num}</span>
                        ${partBadge(task.part)}
                        ${originBadge}
                        <span class="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">${task.points} BE</span>
                    </div>
                    <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">${task.title}</h3>
                </div>
                <div class="flex flex-wrap items-center gap-2 no-print">
                    ${!task.isOriginal ? `<button type="button" onclick="setSingleWinTask('${task.key}', true)" class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 transition-colors">Original</button>` : ''}
                    <button type="button" onclick="setSingleWinTask('${task.key}', false)" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors flex items-center gap-1.5">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"/></svg>
                        Neu generieren
                    </button>
                </div>
            </div>

            <div class="px-5 py-3 bg-indigo-50/40 dark:bg-indigo-950/20 border-b border-slate-200 dark:border-slate-800 no-print">
                <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-2">
                    Benötigte Systeme &amp; Formeln (klicken für Erklärung):
                </div>
                <div class="flex flex-wrap gap-2">${renderFormulaChips(task.formulas)}</div>
            </div>

            <div class="p-5 sm:p-6 text-sm sm:text-[15px] leading-relaxed text-slate-800 dark:text-slate-200 space-y-2">
                ${promptRendered}
            </div>

            <div class="px-5 py-3.5 bg-slate-50/70 dark:bg-slate-800/30 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 no-print">
                <button type="button" onclick="toggleSolution('${uid}')" id="sol-btn-${uid}" aria-expanded="false" aria-controls="sol-box-${uid}" class="touch-target sol-toggle-btn px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-900 text-xs font-semibold transition-all">
                    Lösung &amp; Rechenweg anzeigen
                </button>
            </div>

            <div id="sol-box-${uid}" class="sol-box hidden px-5 sm:px-6 py-5 bg-emerald-50/50 dark:bg-emerald-950/20 border-t border-emerald-200 dark:border-emerald-800/60 text-sm leading-relaxed space-y-2 text-slate-800 dark:text-slate-200">
                <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">Musterlösung &amp; Rechenweg</div>
                ${solutionRendered}
            </div>
        </article>`;
    }

    function toggleSolution(uid, forceOpen) {
        const box = document.getElementById(`sol-box-${uid}`);
        const btn = document.getElementById(`sol-btn-${uid}`);
        if (!box || !btn) return;
        const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : box.classList.contains('hidden');
        box.classList.toggle('hidden', !shouldOpen);
        btn.setAttribute('aria-expanded', String(shouldOpen));
        btn.textContent = shouldOpen ? 'Lösung ausblenden' : 'Lösung & Rechenweg anzeigen';
    }

    function toggleAllSolutions(containerId, triggerBtn) {
        const container = document.getElementById(containerId);
        if (!container) return;
        const boxes = container.querySelectorAll('.sol-box');
        if (boxes.length === 0) return;
        const anyHidden = Array.from(boxes).some(b => b.classList.contains('hidden'));
        boxes.forEach(box => {
            const uid = box.id.replace('sol-box-', '');
            toggleSolution(uid, anyHidden);
        });
        if (triggerBtn) {
            triggerBtn.textContent = anyHidden ? 'Alle Lösungen ausblenden' : 'Alle Lösungen anzeigen';
        }
    }

    MT.cards = {
        diffBadge,
        partBadge,
        renderFormulaChips,
        buildTaskCardHTML,
        buildWinTaskCardHTML,
        toggleSolution,
        toggleAllSolutions
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
