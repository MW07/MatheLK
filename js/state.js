/* ============================================================================
   Application State & Constants
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});

    MT.ALL_TASK_NUMS = [1, 2, 3, 4, 5, 6, 7, 8];

    MT.WIN_TASK_KEYS = [
        'win_binomkoeff',
        'win_busfahrt',
        'win_fahrradclub',
        'win_getraenke',
        'win_heiner',
        'win_binomvert',
        'win_skaterampe'
    ];

    MT.state = {
        activeTab: 'practice',
        practiceDiff: 'mittel',
        examDiff: 'mittel',
        formulaFilter: 'all',
        currentExam: null,
        examDurationSeconds: 0,
        timerSeconds: 0,
        timerInterval: null,
        timerRunning: false,
        ggbOpen: false,
        ggbLoaded: false,
        ggbExpanded: false,
        fsOpen: false,
        fsLoaded: false,
        fsExpanded: false,
        winRendered: false,
        formulasLastKey: '',
        layoutMode: 'auto',
        activeLayout: 'pc',
        lastVariants: {}
    };

    MT.winTaskState = {};
})(typeof globalThis !== 'undefined' ? globalThis : window);
