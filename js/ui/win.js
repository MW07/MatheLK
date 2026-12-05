/* ============================================================================
   Tab 2: Übungsaufgaben WIN (Original-Arbeitsblätter + gezieltes Neu-Rendern)
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { showToast } = MT.utils;
    const { buildWinTaskCardHTML } = MT.cards;

    function initWinTasks() {
        MT.WIN_TASK_KEYS.forEach(k => {
            if (!MT.winTaskState[k]) {
                MT.winTaskState[k] = MT.WIN_GENERATORS[k](true);
            }
        });
    }

    /** Aktualisiert nur die betroffene Karte im DOM statt alle 7 neu zu rendern */
    function setSingleWinTask(key, isOriginal) {
        MT.winTaskState[key] = MT.WIN_GENERATORS[key](isOriginal);
        const container = document.getElementById('win-output');
        const existingCard = container ? container.querySelector(`article[data-win-key="${key}"]`) : null;
        if (existingCard) {
            const temp = document.createElement('div');
            temp.innerHTML = buildWinTaskCardHTML(MT.winTaskState[key], `win-${key}-${Date.now()}`);
            const newCard = temp.firstElementChild;
            if (newCard) {
                existingCard.replaceWith(newCard);
                return;
            }
        }
        renderWinTasks(true);
    }

    function resetAllWinToOriginal() {
        MT.WIN_TASK_KEYS.forEach(k => {
            MT.winTaskState[k] = MT.WIN_GENERATORS[k](true);
        });
        renderWinTasks(true);
        showToast('Original-Aufgaben vom Blatt wiederhergestellt');
    }

    function regenerateAllWinTasks() {
        MT.WIN_TASK_KEYS.forEach(k => {
            MT.winTaskState[k] = MT.WIN_GENERATORS[k](false);
        });
        renderWinTasks(true);
        showToast('Alle WIN-Aufgaben neu generiert');
    }

    function renderWinTasks(force = false) {
        initWinTasks();
        const container = document.getElementById('win-output');
        if (!container) return;
        const filterEl = document.getElementById('win-filter');
        const filterVal = filterEl ? filterEl.value : 'all';

        // Bei bloßem Tab-Wechsel bestehende Karten & geöffnete Lösungen erhalten!
        if (!force && MT.state.winRendered && container.dataset.filter === filterVal) {
            return;
        }

        const keys = filterVal === 'all' ? MT.WIN_TASK_KEYS : [filterVal];
        const ts = Date.now();
        container.dataset.filter = filterVal;
        container.innerHTML = keys
            .map((k, idx) => buildWinTaskCardHTML(MT.winTaskState[k], `win-${idx}-${ts}`))
            .join('');
        MT.state.winRendered = true;
    }

    MT.win = {
        initWinTasks,
        setSingleWinTask,
        resetAllWinToOriginal,
        regenerateAllWinTasks,
        renderWinTasks
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
