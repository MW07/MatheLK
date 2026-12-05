/* ============================================================================
   Tab 3: Beispielklausur Generator, Timer (Start/Pause/Reset) & PDF-Export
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
        const isLow = MT.state.timerSeconds > 0 && MT.state.timerSeconds <= 600;
        const isDone = MT.state.timerSeconds === 0;
        disp.classList.toggle('bg-rose-500/30', isLow || isDone);
        disp.classList.toggle('text-rose-200', isLow || isDone);
        disp.classList.toggle('bg-white/10', !isLow && !isDone);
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
        if (btn) btn.textContent = 'Timer starten';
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
        if (btn) btn.textContent = 'Pausieren';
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
            <div class="bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 sm:p-10 text-center space-y-4">
                <div class="w-12 h-12 mx-auto rounded-2xl bg-violet-100 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>
                </div>
                <div class="max-w-md mx-auto space-y-1">
                    <h3 class="text-base font-bold text-slate-900 dark:text-white">Noch keine Beispielklausur generiert</h3>
                    <p class="text-sm text-slate-500 dark:text-slate-400">
                        Wähle oben Klausurniveau und Umfang aus und starte deine individuelle Übungsklausur mit Timer, BE-Verteilung und druckfertiger PDF-Ansicht.
                    </p>
                </div>
                <button type="button" onclick="generateFullExam()" class="touch-target px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-sm transition-colors">
                    Jetzt Beispielklausur erstellen
                </button>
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
                <div class="print-surface flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60">
                    <div>
                        <h4 class="font-extrabold text-sm text-teal-900 dark:text-teal-200">Teil A · Hilfsmittelfreier Teil (ohne Taschenrechner)</h4>
                        <p class="text-xs text-teal-700 dark:text-teal-300">Alle Aufgaben in Teil A sind ohne GTR/GeoGebra lösbar.</p>
                    </div>
                    <span class="text-xs font-bold text-teal-800 dark:text-teal-200 shrink-0">${partA.reduce((a, t) => a + t.points, 0)} BE</span>
                </div>
                ${partA.map((t, i) => buildTaskCardHTML(t, MT.state.examDiff, `ea-${i}-${ts}`, true)).join('')}
            `;
        }
        if (partB.length > 0) {
            bodyHTML += `
                <div class="print-surface flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-violet-50 dark:bg-violet-950/40 border border-violet-200 dark:border-violet-800/60 mt-2">
                    <div>
                        <h4 class="font-extrabold text-sm text-violet-900 dark:text-violet-200">Teil B · Aufgaben mit Hilfsmitteln (GTR / GeoGebra)</h4>
                        <p class="text-xs text-violet-700 dark:text-violet-300">Hier darfst du GeoGebra Classic und die Formelsammlung nutzen.</p>
                    </div>
                    <span class="text-xs font-bold text-violet-800 dark:text-violet-200 shrink-0">${partB.reduce((a, t) => a + t.points, 0)} BE</span>
                </div>
                ${partB.map((t, i) => buildTaskCardHTML(t, MT.state.examDiff, `eb-${i}-${ts}`, true)).join('')}
            `;
        }

        document.getElementById('exam-output').innerHTML = `
            <div class="space-y-6">
                <!-- Exam Header Banner -->
                <div class="print-banner bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-5 sm:p-6 shadow-md space-y-4">
                    <div class="flex flex-wrap items-start justify-between gap-4">
                        <div>
                            <div class="flex flex-wrap items-center gap-2 mb-1.5">
                                <span class="px-2.5 py-0.5 rounded-md bg-white/15 text-xs font-bold uppercase tracking-wider">Q2 · 1. HJ · 2. Klausur</span>
                                ${diffBadge(MT.state.examDiff)}
                            </div>
                            <h3 class="text-xl font-extrabold">Beispielklausur Mathematik (Analysis &amp; Stochastik)</h3>
                            <p class="text-xs sm:text-sm text-white/80 mt-1">${tasks.length} Aufgaben · Gesamt: <strong>${totalPoints} BE</strong> · Bearbeitungszeit: <strong>${mins} Minuten</strong></p>
                        </div>
                        <div class="flex flex-wrap items-center gap-2 no-print">
                            <div class="px-3.5 py-2 rounded-xl bg-white/10 font-mono text-sm font-bold transition-colors" id="exam-timer-display">${formatTime(MT.state.timerSeconds)}</div>
                            <button type="button" onclick="toggleTimer()" id="exam-timer-btn" class="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors">Timer starten</button>
                            <button type="button" onclick="resetTimer()" class="px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors" title="Timer zurücksetzen">Reset</button>
                            <button type="button" onclick="toggleAllSolutions('exam-output', this)" class="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors">Alle Lösungen anzeigen</button>
                            <button type="button" onclick="exportContainerToPDF('exam-output', 'Beispielklausur Mathematik (Analysis & Stochastik)', '${tasks.length} Aufgaben · ${totalPoints} BE · ${mins} Minuten')" class="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors" title="Aufgabenstellung + Lösungen auf Folgeseite als PDF speichern">Als PDF speichern</button>
                        </div>
                    </div>

                    <div class="pt-3 border-t border-white/15 no-print">
                        <p class="text-[11px] font-bold uppercase tracking-wider text-white/80 mb-2">Alle benötigten Systeme &amp; Formeln für diese Klausur (${uniqueFormulas.length}):</p>
                        <div class="flex flex-wrap gap-2">${renderFormulaChips(uniqueFormulas)}</div>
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
