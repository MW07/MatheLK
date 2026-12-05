/* ============================================================================
   Main Application Controller: Navigation, Adaptive Layout Engine, Theme & Init
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { showToast } = MT.utils;

    function detectDeviceLayout() {
        const w = window.innerWidth;
        const ua = navigator.userAgent || '';
        const isIPad = /iPad/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        if (w < 680) return 'handy';
        if (isIPad || w < 1120) return 'ipad';
        return 'pc';
    }

    function applyLayout() {
        const resolved = MT.state.layoutMode === 'auto' ? detectDeviceLayout() : MT.state.layoutMode;
        MT.state.activeLayout = resolved;
        document.documentElement.setAttribute('data-layout', resolved);

        ['auto', 'pc', 'ipad', 'handy'].forEach(mode => {
            const btn = document.getElementById(`lay-${mode}`);
            if (!btn) return;
            const isSelected = MT.state.layoutMode === mode;
            const isAutoActive = MT.state.layoutMode === 'auto' && mode === resolved;
            const sizeCls = mode === 'auto' ? 'px-2 py-1 text-[11px] font-bold' : 'p-1.5';

            btn.setAttribute('aria-pressed', String(isSelected));
            if (isSelected) {
                btn.className = `lay-btn ${sizeCls} rounded-lg transition-all bg-indigo-600 text-white shadow-sm`;
            } else if (isAutoActive) {
                btn.className = `lay-btn ${sizeCls} rounded-lg transition-all bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300`;
            } else {
                btn.className = `lay-btn ${sizeCls} rounded-lg transition-all text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white`;
            }
        });
    }

    function setLayoutMode(mode) {
        MT.state.layoutMode = mode;
        try { localStorage.setItem('q2_layout_mode', mode); } catch (e) {}
        applyLayout();
        const labels = {
            auto: `Auto-Layout aktiv (${MT.state.activeLayout.toUpperCase()} erkannt)`,
            pc: 'PC-Layout aktiviert',
            ipad: 'iPad-Layout aktiviert',
            handy: 'Handy-Layout aktiviert'
        };
        showToast(labels[mode]);
    }

    function switchTab(tab) {
        MT.state.activeTab = tab;
        ['practice', 'win', 'exam', 'formulas'].forEach(t => {
            document.getElementById(`tab-${t}`).classList.toggle('hidden', t !== tab);
            const dBtn = document.getElementById(`nav-${t}`);
            const mBtn = document.getElementById(`mnav-${t}`);
            const hBtn = document.getElementById(`hnav-${t}`);
            const active = t === tab;

            [dBtn, mBtn, hBtn].forEach(b => b && b.setAttribute('aria-current', active ? 'page' : 'false'));

            if (active) {
                dBtn.className = 'nav-btn whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold transition-all bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm';
                mBtn.className = 'mnav-btn touch-target flex-1 py-2.5 px-2 rounded-xl text-sm font-semibold text-center whitespace-nowrap transition-all bg-indigo-600 text-white shadow-sm';
                hBtn.className = 'hnav-btn flex-1 py-2 rounded-xl text-xs font-semibold flex flex-col items-center gap-0.5 transition-all bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400';
            } else {
                dBtn.className = 'nav-btn whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold transition-all text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white';
                mBtn.className = 'mnav-btn touch-target flex-1 py-2.5 px-2 rounded-xl text-sm font-semibold text-center whitespace-nowrap transition-all bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
                hBtn.className = 'hnav-btn flex-1 py-2 rounded-xl text-xs font-semibold flex flex-col items-center gap-0.5 transition-all text-slate-500 dark:text-slate-400';
            }
        });

        if (tab === 'formulas') MT.formulasUI.renderFormulaLibrary();
        if (tab === 'win') MT.win.renderWinTasks();
        if (tab === 'exam') MT.exam.renderExamEmptyState();
    }

    function setDifficulty(scope, diff) {
        if (scope === 'practice') MT.state.practiceDiff = diff;
        else MT.state.examDiff = diff;

        const activeCls = scope === 'practice'
            ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-500'
            : 'border-violet-500 bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 ring-1 ring-violet-500';
        const inactiveCls = 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800';

        document.querySelectorAll(`.diff-btn-${scope}`).forEach(btn => {
            const isSelected = btn.dataset.diff === diff;
            btn.setAttribute('aria-pressed', String(isSelected));
            btn.className = `diff-btn-${scope} touch-target py-2.5 px-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all flex flex-col items-center justify-center leading-tight ${isSelected ? activeCls : inactiveCls}`;
        });
    }

    function toggleDarkMode() {
        const isDark = document.documentElement.classList.toggle('dark');
        try { localStorage.setItem('q2_theme', isDark ? 'dark' : 'light'); } catch (e) {}
    }

    // Expose clean global functions for HTML event handlers
    Object.assign(root, {
        switchTab,
        setLayoutMode,
        setDifficulty,
        toggleDarkMode,
        toggleSolution: MT.cards.toggleSolution,
        toggleSolutionStep: MT.cards.toggleSolutionStep,
        toggleCardSolutions: MT.cards.toggleCardSolutions,
        toggleAllSolutions: MT.cards.toggleAllSolutions,
        exportCardToPDF: MT.cards.exportCardToPDF,
        exportContainerToPDF: MT.cards.exportContainerToPDF,
        generateSingleTask: MT.practice.generateSingleTask,
        renderWinTasks: () => MT.win.renderWinTasks(true),
        setSingleWinTask: MT.win.setSingleWinTask,
        resetAllWinToOriginal: MT.win.resetAllWinToOriginal,
        regenerateAllWinTasks: MT.win.regenerateAllWinTasks,
        generateFullExam: MT.exam.generateFullExam,
        toggleTimer: MT.exam.toggleTimer,
        resetTimer: MT.exam.resetTimer,
        setFormulaFilter: MT.formulasUI.setFormulaFilter,
        renderFormulaLibrary: () => MT.formulasUI.renderFormulaLibrary(false),
        openFormulaModal: MT.formulasUI.openFormulaModal,
        closeFormulaModal: MT.formulasUI.closeFormulaModal,
        toggleGeoGebra: MT.panels.toggleGeoGebra,
        toggleGeoGebraExpand: MT.panels.toggleGeoGebraExpand,
        toggleFormelsammlung: MT.panels.toggleFormelsammlung,
        toggleFormelsammlungExpand: MT.panels.toggleFormelsammlungExpand,
        scrollFormelsammlungTo: MT.panels.scrollFormelsammlungTo,
        filterFormelsammlung: MT.panels.filterFormelsammlung,
        clearFormelsammlungSearch: MT.panels.clearFormelsammlungSearch
    });

    // Initialization
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
        window.addEventListener('DOMContentLoaded', () => {
            try {
                if (localStorage.getItem('q2_theme') === 'dark') {
                    document.documentElement.classList.add('dark');
                }
                const savedLayout = localStorage.getItem('q2_layout_mode');
                if (savedLayout && ['auto', 'pc', 'ipad', 'handy'].includes(savedLayout)) {
                    MT.state.layoutMode = savedLayout;
                }
            } catch (e) {}

            applyLayout();

            let resizeTimer = null;
            window.addEventListener('resize', () => {
                if (MT.state.layoutMode !== 'auto') return;
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(applyLayout, 100);
            });

            switchTab('practice');
            setDifficulty('practice', 'mittel');
            setDifficulty('exam', 'mittel');
            MT.formulasUI.setFormulaFilter('all');
            MT.practice.generateSingleTask();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape') return;
            const modal = document.getElementById('formula-modal');
            if (modal && !modal.classList.contains('hidden')) {
                MT.formulasUI.closeFormulaModal();
                return;
            }
            if (MT.state.activeLayout === 'handy') {
                if (MT.state.ggbOpen) MT.panels.toggleGeoGebra(false);
                if (MT.state.fsOpen) MT.panels.toggleFormelsammlung(false);
            }
        });
    }
})(typeof globalThis !== 'undefined' ? globalThis : window);
