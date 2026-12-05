/* ============================================================================
   Main Application Controller: Navigation, 3 Device Layouts, Theme & Init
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
            const sizeCls = mode === 'auto' ? 'whitespace-nowrap px-1.5 py-1 text-[11px] font-medium' : 'p-1';

            btn.setAttribute('aria-pressed', String(isSelected));
            if (isSelected) {
                btn.className = `lay-btn ${sizeCls} rounded-md transition-colors ui-btn-primary`;
            } else if (isAutoActive) {
                btn.className = `lay-btn ${sizeCls} rounded-md transition-colors ui-seg-hint`;
            } else {
                btn.className = `lay-btn ${sizeCls} rounded-md transition-colors ui-seg-inactive`;
            }
        });
    }

    function setLayoutMode(mode) {
        MT.state.layoutMode = mode;
        try { localStorage.setItem('q2_layout_mode', mode); } catch (e) {}
        applyLayout();
        const labels = {
            auto: `Auto-Layout (${MT.state.activeLayout.toUpperCase()})`,
            pc: 'PC-Layout',
            ipad: 'iPad-Layout',
            handy: 'Handy-Layout'
        };
        showToast(labels[mode]);
    }

    function switchTab(tab) {
        MT.state.activeTab = tab;
        ['practice', 'win', 'exam', 'quiz', 'formulas'].forEach(t => {
            document.getElementById(`tab-${t}`).classList.toggle('hidden', t !== tab);
            const dBtn = document.getElementById(`nav-${t}`);
            const mBtn = document.getElementById(`mnav-${t}`);
            const hBtn = document.getElementById(`hnav-${t}`);
            const active = t === tab;

            [dBtn, mBtn, hBtn].forEach(b => b && b.setAttribute('aria-current', active ? 'page' : 'false'));

            if (active) {
                dBtn.className = 'nav-btn whitespace-nowrap px-2.5 py-1 rounded-md text-[13px] font-medium transition-colors ui-seg-active';
                mBtn.className = 'mnav-btn touch-target flex-1 py-2 px-3 rounded-lg text-sm font-medium text-center whitespace-nowrap transition-colors ui-btn-primary';
                hBtn.className = 'hnav-btn flex-1 py-1.5 rounded-lg text-[11px] font-semibold flex flex-col items-center gap-0.5 transition-colors ui-seg-hint';
            } else {
                dBtn.className = 'nav-btn whitespace-nowrap px-2.5 py-1 rounded-md text-[13px] font-medium transition-colors ui-seg-inactive';
                mBtn.className = 'mnav-btn touch-target flex-1 py-2 px-3 rounded-lg text-sm font-medium text-center whitespace-nowrap transition-colors ui-btn-ghost';
                hBtn.className = 'hnav-btn flex-1 py-1.5 rounded-lg text-[11px] font-medium flex flex-col items-center gap-0.5 transition-colors ui-seg-inactive';
            }
        });

        if (tab === 'formulas') MT.formulasUI.renderFormulaLibrary();
        if (tab === 'win') MT.win.renderWinTasks();
        if (tab === 'exam') MT.exam.renderExamEmptyState();
        if (tab === 'quiz') MT.quizUI.ensureQuizInitialized();
    }

    function setDifficulty(scope, diff) {
        if (scope === 'practice') MT.state.practiceDiff = diff;
        else MT.state.examDiff = diff;

        document.querySelectorAll(`.diff-btn-${scope}`).forEach(btn => {
            const isSelected = btn.dataset.diff === diff;
            btn.setAttribute('aria-pressed', String(isSelected));
            btn.className = `diff-btn-${scope} touch-target py-1.5 px-2 rounded-md text-xs font-medium transition-colors ${isSelected ? 'ui-seg-active' : 'ui-seg-inactive'}`;
        });
    }

    function toggleDarkMode() {
        const isDark = document.documentElement.classList.toggle('dark');
        try { localStorage.setItem('q2_theme', isDark ? 'dark' : 'light'); } catch (e) {}
    }

    // Global bridges for HTML event handlers
    Object.assign(root, {
        switchTab,
        setLayoutMode,
        setDifficulty,
        toggleDarkMode,
        toggleSolution: MT.cards.toggleSolution,
        toggleSolutionStep: MT.cards.toggleSolutionStep,
        toggleCardSolutions: MT.cards.toggleCardSolutions,
        toggleAllSolutions: MT.cards.toggleAllSolutions,
        toggleStepHint: MT.cards.toggleStepHint,
        revealNextHint: MT.cards.revealNextHint,
        toggleAnswerCheck: MT.cards.toggleAnswerCheck,
        checkStepAnswer: MT.cards.checkStepAnswer,
        toggleGeoGebraGuide: MT.cards.toggleGeoGebraGuide,
        copyGeoGebraCommand: MT.cards.copyGeoGebraCommand,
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
        setQuizTopic: MT.quizUI.setQuizTopic,
        setQuizMode: MT.quizUI.setQuizMode,
        startNewQuiz: () => MT.quizUI.startNewQuiz(),
        retryMissedQuestions: MT.quizUI.retryMissedQuestions,
        selectQuizOption: MT.quizUI.selectQuizOption,
        nextQuizQuestion: MT.quizUI.nextQuizQuestion,
        toggleGeoGebra: MT.panels.toggleGeoGebra,
        toggleGeoGebraExpand: MT.panels.toggleGeoGebraExpand,
        toggleFormelsammlung: MT.panels.toggleFormelsammlung,
        toggleFormelsammlungExpand: MT.panels.toggleFormelsammlungExpand,
        scrollFormelsammlungTo: MT.panels.scrollFormelsammlungTo,
        filterFormelsammlung: MT.panels.filterFormelsammlung,
        clearFormelsammlungSearch: MT.panels.clearFormelsammlungSearch
    });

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
            if (e.key === 'Escape') {
                const modal = document.getElementById('formula-modal');
                if (modal && !modal.classList.contains('hidden')) {
                    MT.formulasUI.closeFormulaModal();
                    return;
                }
                if (MT.state.activeLayout === 'handy') {
                    if (MT.state.ggbOpen) MT.panels.toggleGeoGebra(false);
                    if (MT.state.fsOpen) MT.panels.toggleFormelsammlung(false);
                }
                return;
            }
            if (MT.quizUI) MT.quizUI.handleQuizKeydown(e);
        });
    }
})(typeof globalThis !== 'undefined' ? globalThis : window);
