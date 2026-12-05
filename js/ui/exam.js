/* ============================================================================
   Tab 3: Beispielklausur Generator, Timer & PDF-Export (Editorial UI)
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { showToast } = MT.utils;
    const { diffBadge, renderFormulaChips, buildTaskCardHTML } = MT.cards;

    function formatTime(sec) {
        const safe = Math.max(0, Math.floor(sec));
        const h = Math.floor(safe / 3600);
        const m = Math.floor((safe % 3600) / 60);
        const s = safe % 60;
        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function updateTimerDisplay() {
        const disp = document.getElementById('exam-timer-display');
        if (!disp) return;
        disp.textContent = formatTime(MT.state.timerSeconds);
        const isUrgent = MT.state.timerSeconds <= 600;
        disp.classList.toggle('text-red-600', isUrgent);
        disp.classList.toggle('dark:text-red-400', isUrgent);
    }

    function stopTimer() {
        MT.state.timerRunning = false;
        if (MT.state.timerInterval) {
            clearInterval(MT.state.timerInterval);
            MT.state.timerInterval = null;
        }
    }

    function resetTimer() {
        stopTimer();
        MT.state.timerSeconds = MT.state.examDurationSeconds;
        updateTimerDisplay();
        const btn = document.getElementById('exam-timer-btn');
        if (btn) btn.textContent = 'Start';
    }

    function toggleTimer() {
        const btn = document.getElementById('exam-timer-btn');
        if (MT.state.timerRunning) {
            stopTimer();
            if (btn) btn.textContent = 'Fortsetzen';
            return;
        }
        if (MT.state.timerSeconds <= 0) {
            MT.state.timerSeconds = MT.state.examDurationSeconds;
            updateTimerDisplay();
        }
        MT.state.timerRunning = true;
        if (btn) btn.textContent = 'Pause';
        MT.state.timerInterval = setInterval(() => {
            if (MT.state.timerSeconds > 0) {
                MT.state.timerSeconds--;
                updateTimerDisplay();
                if (MT.state.timerSeconds === 0) {
                    stopTimer();
                    if (btn) btn.textContent = 'Neu starten';
                    showToast('Die Bearbeitungszeit ist abgelaufen!');
                }
            }
        }, 1000);
    }

    function renderExamEmptyState() {
        const out = document.getElementById('exam-output');
        if (!out || MT.state.currentExam) return;
        out.innerHTML = `
            <div class="ui-surface rounded-xl p-8 sm:p-10 text-center space-y-3">
                <p class="text-sm font-medium ui-ink-primary">Noch keine Beispielklausur erstellt</p>
                <p class="text-xs ui-ink-muted max-w-md mx-auto">
                    Wähle oben Umfang und Niveau aus, um eine vollständige Übungsklausur mit Punkteverteilung, Timer und PDF-Export (Lösungen auf der Folgeseite) zu generieren.
                </p>
                <div class="pt-1">
                    <button type="button" onclick="generateFullExam()" class="ui-btn-primary touch-target px-4 py-2 rounded-lg text-xs font-medium">
                        Klausur erstellen
                    </button>
                </div>
            </div>
        `;
    }

    function generateFullExam() {
        stopTimer();
        const scope = document.getElementById('exam-scope').value;
        let nums = MT.ALL_TASK_NUMS;
        if (scope === 'teilA') nums = [1, 2, 3, 4, 5];
        else if (scope === 'teilB') nums = [6, 7, 8];
        else if (scope === 'analysis') nums = [1, 6, 7];
        else if (scope === 'stochastik') nums = [2, 3, 4, 5, 8];

        const tasks = nums.map(n => MT.TASK_GENERATORS[n](MT.state.examDiff));
        const totalPoints = tasks.reduce((a, t) => a + t.points, 0);
        const uniqueFormulas = [...new Set(tasks.flatMap(t => t.formulas))];
        const mins = MT.state.examDiff === 'einfach' ? 90 : (MT.state.examDiff === 'mittel' ? 135 : 180);
        MT.state.examDurationSeconds = mins * 60;
        MT.state.timerSeconds = mins * 60;
        MT.state.currentExam = { scope, diff: MT.state.examDiff, tasks, totalPoints, mins };

        const ts = Date.now();
        const partA = tasks.filter(t => t.part === 'A');
        const partB = tasks.filter(t => t.part === 'B');

        let bodyHTML = '';
        if (partA.length > 0) {
            bodyHTML += `
                <div class="flex items-center justify-between gap-3 pt-2 pb-1 border-b" style="border-color: var(--border-hairline);">
                    <h3 class="text-xs font-semibold uppercase tracking-wider ui-ink-muted">Teil A · Hilfsmittelfrei (ohne Taschenrechner)</h3>
                    <span class="font-mono text-xs ui-ink-muted">${partA.reduce((a, t) => a + t.points, 0)} BE</span>
                </div>
                ${partA.map((t, i) => buildTaskCardHTML(t, MT.state.examDiff, `ea-${i}-${ts}`, true)).join('')}
            `;
        }
        if (partB.length > 0) {
            bodyHTML += `
                <div class="flex items-center justify-between gap-3 pt-4 pb-1 border-b" style="border-color: var(--border-hairline);">
                    <h3 class="text-xs font-semibold uppercase tracking-wider ui-ink-muted">Teil B · Mit Hilfsmitteln (GTR / GeoGebra)</h3>
                    <span class="font-mono text-xs ui-ink-muted">${partB.reduce((a, t) => a + t.points, 0)} BE</span>
                </div>
                ${partB.map((t, i) => buildTaskCardHTML(t, MT.state.examDiff, `eb-${i}-${ts}`, true)).join('')}
            `;
        }

        document.getElementById('exam-output').innerHTML = `
            <div class="space-y-5">
                <!-- Clean Editorial Exam Header -->
                <div class="ui-surface rounded-xl p-5 space-y-4">
                    <div class="flex flex-wrap items-start justify-between gap-4">
                        <div class="space-y-1">
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="text-[11px] font-semibold uppercase tracking-wider ui-ink-muted">Q2 · 1. HJ · 2. Klausur</span>
                                ${diffBadge(MT.state.examDiff)}
                            </div>
                            <h2 class="text-lg font-semibold tracking-tight ui-ink-primary">Beispielklausur Mathematik</h2>
                            <p class="text-xs ui-ink-muted">
                                ${tasks.length} Aufgaben · <span class="font-mono">${totalPoints} BE</span> · <span class="font-mono">${mins} min</span>
                            </p>
                        </div>

                        <div class="flex flex-wrap items-center gap-1.5 no-print">
                            <div id="exam-timer-display" class="ui-subtle px-3 py-1.5 rounded-lg font-mono text-sm font-semibold ui-ink-primary">${formatTime(MT.state.timerSeconds)}</div>
                            <button type="button" onclick="toggleTimer()" id="exam-timer-btn" class="ui-btn-primary px-3 py-1.5 rounded-lg text-xs font-medium">Start</button>
                            <button type="button" onclick="resetTimer()" class="ui-btn-secondary px-2.5 py-1.5 rounded-lg text-xs font-medium" title="Timer zurücksetzen">Reset</button>
                            <button type="button" onclick="toggleAllSolutions('exam-output', this)" class="ui-btn-secondary px-3 py-1.5 rounded-lg text-xs font-medium">Alle Lösungen</button>
                            <button type="button" onclick="exportContainerToPDF('exam-output', 'Beispielklausur Mathematik (Analysis & Stochastik)', '${tasks.length} Aufgaben · ${totalPoints} BE · ${mins} Minuten')" class="ui-btn-secondary px-3 py-1.5 rounded-lg text-xs font-medium" title="Aufgabenstellung + Lösungen auf Folgeseite als PDF speichern">Als PDF speichern</button>
                        </div>
                    </div>

                    <div class="pt-3 border-t no-print flex flex-wrap items-center gap-1.5" style="border-color: var(--border-hairline);">
                        <span class="text-[11px] font-medium ui-ink-muted mr-1">Benötigte Systeme (${uniqueFormulas.length}):</span>
                        ${renderFormulaChips(uniqueFormulas)}
                    </div>
                </div>

                ${bodyHTML}
            </div>
        `;
    }

    MT.exam = {
        renderExamEmptyState,
        generateFullExam,
        formatTime,
        toggleTimer,
        resetTimer,
        stopTimer
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
