/* ============================================================================
   Tab 4: Formel-Bibliothek & Accessible Explanation Modal
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { renderMathString } = MT.utils;

    function setFormulaFilter(cat) {
        MT.state.formulaFilter = cat;
        document.querySelectorAll('.ff-btn').forEach(b => {
            const active = b.id === `ff-${cat}`;
            b.setAttribute('aria-pressed', String(active));
            b.className = `ff-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`;
        });
        renderFormulaLibrary(true);
    }

    function renderFormulaLibrary(force = false) {
        const input = document.getElementById('formula-search');
        const grid = document.getElementById('formula-grid');
        if (!grid) return;

        const q = (input ? input.value : '').toLowerCase().trim();
        const cacheKey = `${MT.state.formulaFilter}::${q}`;
        if (!force && MT.state.formulasLastKey === cacheKey) {
            return;
        }
        MT.state.formulasLastKey = cacheKey;

        const items = Object.values(MT.FORMULAS).filter(f => {
            const catOk = MT.state.formulaFilter === 'all' || f.category === MT.state.formulaFilter;
            const qOk =
                !q ||
                f.title.toLowerCase().includes(q) ||
                f.summary.toLowerCase().includes(q) ||
                f.taskRef.toLowerCase().includes(q);
            return catOk && qOk;
        });

        if (items.length === 0) {
            grid.innerHTML = `<div class="col-span-full text-center py-10 text-slate-500 dark:text-slate-400 text-sm">Keine passenden Formeln gefunden.</div>`;
            return;
        }

        grid.innerHTML = items.map(f => `
            <button type="button" onclick="openFormulaModal('${f.id}')" class="text-left p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-md transition-all flex flex-col justify-between gap-3 group">
                <div class="space-y-2">
                    <div class="flex items-center justify-between gap-2">
                        <span class="px-2 py-0.5 rounded-md text-[11px] font-bold ${f.category === 'Analysis' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'}">${f.category}</span>
                        <span class="text-[11px] font-semibold text-slate-400">${f.taskRef}</span>
                    </div>
                    <h3 class="font-bold text-slate-900 dark:text-white text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">${f.title}</h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${f.summary}</p>
                </div>
                <div class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Ausführlich erklären →</div>
            </button>
        `).join('');
    }

    function openFormulaModal(fid) {
        const f = MT.FORMULAS[fid];
        if (!f) return;

        document.getElementById('modal-badges').innerHTML = `
            <span class="px-2.5 py-0.5 rounded-md text-xs font-bold ${f.category === 'Analysis' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'}">${f.category}</span>
            <span class="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">${f.taskRef}</span>
        `;
        document.getElementById('modal-title').textContent = f.title;

        const bodyHTML = `
            <p class="text-slate-600 dark:text-slate-300">${f.summary}</p>
            <div class="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/70 text-center">
                <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-1">Zentrale Formel</div>
                $$${f.formula}$$
            </div>
            <div>
                <h4 class="font-bold text-slate-900 dark:text-white mb-2">Schritt-für-Schritt-Vorgehen</h4>
                <ol class="list-decimal pl-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                    ${f.steps.map(s => `<li>${s}</li>`).join('')}
                </ol>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Beispiel</div>
                <p>${f.example}</p>
            </div>
            <div class="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 text-amber-900 dark:text-amber-200 text-xs">
                <strong>Klausurtipp:</strong> ${f.tip}
            </div>
        `;
        document.getElementById('modal-body').innerHTML = renderMathString(bodyHTML);

        const modal = document.getElementById('formula-modal');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.classList.add('overflow-hidden');
    }

    function closeFormulaModal() {
        const modal = document.getElementById('formula-modal');
        if (!modal || modal.classList.contains('hidden')) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.classList.remove('overflow-hidden');
    }

    MT.formulasUI = {
        setFormulaFilter,
        renderFormulaLibrary,
        openFormulaModal,
        closeFormulaModal
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
