/* ============================================================================
   Tab: Kopfrechen-Quiz (Multiple Choice · Editorial UI)
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { renderMathString, showToast } = MT.utils;

    const LETTERS = ['A', 'B', 'C', 'D'];

    const quizState = {
        topic: 'all',       // 'all' | 'Analysis' | 'Stochastik'
        mode: '10',         // '5' | '10' | '15' | 'endless'
        questions: [],
        index: 0,
        answered: false,
        selectedIndex: -1,
        correctCount: 0,
        answeredCount: 0,
        streak: 0,
        bestStreak: 0,
        missed: [],
        catStats: {
            Analysis: { right: 0, total: 0 },
            Stochastik: { right: 0, total: 0 }
        },
        finished: false,
        initialized: false
    };

    function setQuizTopic(topic) {
        quizState.topic = topic;
        document.querySelectorAll('.qt-btn').forEach(btn => {
            const active = btn.id === `qt-${topic}`;
            btn.setAttribute('aria-pressed', String(active));
            btn.className = `qt-btn px-3 py-1 rounded-md text-xs font-medium transition-colors ${active ? 'ui-seg-active' : 'ui-seg-inactive'}`;
        });
        startNewQuiz();
    }

    function setQuizMode(mode) {
        quizState.mode = String(mode);
        document.querySelectorAll('.qm-btn').forEach(btn => {
            const active = btn.id === `qm-${mode}`;
            btn.setAttribute('aria-pressed', String(active));
            btn.className = `qm-btn px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${active ? 'ui-seg-active' : 'ui-seg-inactive'}`;
        });
        startNewQuiz();
    }

    function resetStats() {
        quizState.index = 0;
        quizState.answered = false;
        quizState.selectedIndex = -1;
        quizState.correctCount = 0;
        quizState.answeredCount = 0;
        quizState.streak = 0;
        quizState.bestStreak = 0;
        quizState.missed = [];
        quizState.catStats = {
            Analysis: { right: 0, total: 0 },
            Stochastik: { right: 0, total: 0 }
        };
        quizState.finished = false;
        quizState.initialized = true;
    }

    function startNewQuiz(customQuestions = null) {
        resetStats();
        if (Array.isArray(customQuestions) && customQuestions.length > 0) {
            quizState.questions = customQuestions;
        } else if (quizState.mode === 'endless') {
            quizState.questions = [MT.quizGen.generateQuizQuestion(quizState.topic)];
        } else {
            const count = parseInt(quizState.mode, 10) || 10;
            quizState.questions = MT.quizGen.generateQuizRound(quizState.topic, count);
        }
        renderQuiz();
    }

    function retryMissedQuestions() {
        if (!quizState.missed.length) {
            startNewQuiz();
            return;
        }
        // Gleiche verpasste Fragen in neuer Reihenfolge & neu gemischten Optionen wiederholen
        const retryQs = MT.utils.shuffle(quizState.missed.map(m => {
            const q = m.question;
            const correctText = q.options[q.correctIndex];
            const reshuffled = MT.utils.shuffle([...q.options]);
            return {
                ...q,
                options: reshuffled,
                correctIndex: reshuffled.indexOf(correctText)
            };
        }));
        // Temporär feste Länge für die Wiederholungsrunde nutzen
        if (quizState.mode === 'endless') {
            quizState.mode = String(retryQs.length);
        }
        startNewQuiz(retryQs);
        showToast(`${retryQs.length} verpasste ${retryQs.length === 1 ? 'Frage' : 'Fragen'} geladen`);
    }

    function selectQuizOption(optIdx) {
        if (quizState.answered || quizState.finished) return;
        const q = quizState.questions[quizState.index];
        if (!q || optIdx < 0 || optIdx >= q.options.length) return;

        quizState.answered = true;
        quizState.selectedIndex = optIdx;
        quizState.answeredCount++;

        const isCorrect = optIdx === q.correctIndex;
        const catBucket = quizState.catStats[q.category];
        if (catBucket) catBucket.total++;

        if (isCorrect) {
            quizState.correctCount++;
            quizState.streak++;
            if (quizState.streak > quizState.bestStreak) quizState.bestStreak = quizState.streak;
            if (catBucket) catBucket.right++;
        } else {
            quizState.streak = 0;
            quizState.missed.push({
                question: q,
                chosenText: q.options[optIdx]
            });
        }

        renderQuiz();
    }

    function nextQuizQuestion() {
        if (!quizState.answered || quizState.finished) return;

        if (quizState.mode === 'endless') {
            const recentTopics = quizState.questions.slice(-2).map(q => q.topic);
            quizState.questions.push(MT.quizGen.generateQuizQuestion(quizState.topic, recentTopics));
            quizState.index++;
            quizState.answered = false;
            quizState.selectedIndex = -1;
            renderQuiz();
            return;
        }

        if (quizState.index + 1 >= quizState.questions.length) {
            quizState.finished = true;
            renderQuiz();
            return;
        }

        quizState.index++;
        quizState.answered = false;
        quizState.selectedIndex = -1;
        renderQuiz();
    }

    function renderSummaryHTML() {
        const total = quizState.answeredCount || 1;
        const pct = Math.round((quizState.correctCount / total) * 100);
        const evalText = pct >= 90
            ? 'Sehr sicher im Kopfrechnen — klausurfit.'
            : (pct >= 70
                ? 'Gute Grundlage. Die restlichen Fehler noch kurz wiederholen.'
                : 'Guter Trainingslauf — schau dir unten die verpassten Fragen an.');

        const catCards = ['Analysis', 'Stochastik']
            .filter(c => quizState.catStats[c].total > 0)
            .map(c => {
                const st = quizState.catStats[c];
                const cPct = Math.round((st.right / st.total) * 100);
                const cls = c === 'Analysis' ? 'ui-tag-analysis' : 'ui-tag-stochastik';
                return `
                    <div class="ui-subtle rounded-lg px-3.5 py-2.5 flex items-center justify-between gap-2">
                        <span class="${cls} px-2 py-0.5 rounded text-[11px] font-medium">${c}</span>
                        <span class="font-mono text-xs font-semibold ui-ink-primary">${st.right} / ${st.total} (${cPct}%)</span>
                    </div>`;
            }).join('');

        const missedHTML = quizState.missed.length > 0 ? `
            <div class="space-y-2.5 pt-2">
                <div class="text-[11px] font-semibold uppercase tracking-wider ui-ink-muted">
                    Verpasste Fragen (${quizState.missed.length})
                </div>
                <div class="space-y-2">
                    ${quizState.missed.map(m => `
                        <div class="ui-subtle rounded-lg p-3.5 space-y-1.5 text-xs">
                            <div class="flex items-center justify-between gap-2">
                                <span class="font-semibold ui-ink-primary">${m.question.topic}</span>
                                <span class="${m.question.category === 'Analysis' ? 'ui-tag-analysis' : 'ui-tag-stochastik'} px-2 py-0.5 rounded text-[10px] font-medium">${m.question.category}</span>
                            </div>
                            <div class="ui-ink-primary">${renderMathString(m.question.prompt)}</div>
                            <div class="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                                <span class="trap-bad-label">Deine Wahl: ${renderMathString(m.chosenText)}</span>
                                <span class="trap-good-label font-medium">Richtig: ${renderMathString(m.question.options[m.question.correctIndex])}</span>
                            </div>
                            <div class="ui-ink-secondary pt-1 border-t" style="border-color: var(--border-hairline);">
                                ${renderMathString(m.question.explanation)}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>` : `
            <div class="sol-result text-xs sm:text-sm">
                Fehlerfreie Runde — alle Fragen im Kopf richtig gelöst.
            </div>`;

        return `
        <div class="animate-card ui-surface rounded-xl p-5 sm:p-6 space-y-5">
            <div class="space-y-1">
                <div class="text-[11px] font-semibold uppercase tracking-wider ui-ink-muted">Runde abgeschlossen</div>
                <h2 class="text-lg font-semibold tracking-tight ui-ink-primary">${quizState.correctCount} von ${total} richtig (${pct}%)</h2>
                <p class="text-xs sm:text-sm ui-ink-secondary">${evalText}</p>
            </div>

            <div class="grid grid-cols-3 gap-2.5">
                <div class="ui-subtle rounded-lg p-3 text-center">
                    <div class="text-[11px] ui-ink-muted">Richtig</div>
                    <div class="font-mono text-base font-semibold ui-ink-primary mt-0.5">${quizState.correctCount}/${total}</div>
                </div>
                <div class="ui-subtle rounded-lg p-3 text-center">
                    <div class="text-[11px] ui-ink-muted">Quote</div>
                    <div class="font-mono text-base font-semibold ui-ink-primary mt-0.5">${pct}%</div>
                </div>
                <div class="ui-subtle rounded-lg p-3 text-center">
                    <div class="text-[11px] ui-ink-muted">Beste Serie</div>
                    <div class="font-mono text-base font-semibold ui-ink-primary mt-0.5">${quizState.bestStreak}</div>
                </div>
            </div>

            ${catCards ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${catCards}</div>` : ''}

            ${missedHTML}

            <div class="flex flex-wrap items-center justify-end gap-2 pt-2 border-t" style="border-color: var(--border-hairline);">
                ${quizState.missed.length > 0 ? `
                    <button type="button" onclick="retryMissedQuestions()" class="ui-btn-secondary touch-target px-4 py-2 rounded-lg text-xs font-medium">
                        Fehler nochmal üben (${quizState.missed.length})
                    </button>` : ''}
                <button type="button" onclick="startNewQuiz()" class="ui-btn-primary touch-target px-4 py-2 rounded-lg text-xs font-medium">
                    Neue Runde starten
                </button>
            </div>
        </div>`;
    }

    function renderQuiz() {
        const container = document.getElementById('quiz-output');
        if (!container) return;

        if (!quizState.initialized) {
            startNewQuiz();
            return;
        }

        if (quizState.finished) {
            container.innerHTML = renderSummaryHTML();
            return;
        }

        const q = quizState.questions[quizState.index];
        if (!q) return;

        const isEndless = quizState.mode === 'endless';
        const total = quizState.questions.length;
        const stepLabel = isEndless ? `Frage ${quizState.index + 1}` : `Frage ${quizState.index + 1} / ${total}`;
        const progressPct = isEndless ? 100 : Math.round(((quizState.index + (quizState.answered ? 1 : 0)) / total) * 100);
        const catCls = q.category === 'Analysis' ? 'ui-tag-analysis' : 'ui-tag-stochastik';

        const optionsHTML = q.options.map((opt, idx) => {
            let stateCls = 'quiz-opt-default';
            let statusIcon = '';
            if (quizState.answered) {
                if (idx === q.correctIndex) {
                    stateCls = 'quiz-opt-correct';
                    statusIcon = `<span class="text-xs font-semibold shrink-0">✓</span>`;
                } else if (idx === quizState.selectedIndex) {
                    stateCls = 'quiz-opt-wrong';
                    statusIcon = `<span class="text-xs font-semibold shrink-0">✕</span>`;
                } else {
                    stateCls = 'quiz-opt-muted';
                }
            }
            return `
            <button type="button" onclick="selectQuizOption(${idx})" ${quizState.answered ? 'disabled' : ''} class="quiz-opt-btn ${stateCls} w-full text-left px-4 py-3 rounded-lg flex items-center justify-between gap-3 transition-colors">
                <span class="flex items-center gap-3 min-w-0">
                    <span class="quiz-opt-key w-6 h-6 rounded text-xs font-mono font-semibold flex items-center justify-center shrink-0">${LETTERS[idx]}</span>
                    <span class="text-sm leading-snug">${renderMathString(opt)}</span>
                </span>
                ${statusIcon}
            </button>`;
        }).join('');

        const isLast = !isEndless && (quizState.index + 1 >= total);
        const isCorrect = quizState.selectedIndex === q.correctIndex;

        const feedbackHTML = quizState.answered ? `
            <div class="pt-2 space-y-3">
                <div class="${isCorrect ? 'check-fb-exact' : 'check-fb-wrong'} rounded-lg px-4 py-3 text-xs sm:text-sm space-y-1">
                    <div class="font-semibold">${isCorrect ? '✓ Richtig im Kopf gelöst!' : 'Nicht ganz richtig'}</div>
                    <div class="leading-relaxed opacity-95">${renderMathString(q.explanation)}</div>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        ${q.formulaId && MT.FORMULAS[q.formulaId] ? `
                            <button type="button" onclick="openFormulaModal('${q.formulaId}')" class="ui-formula-chip px-2.5 py-1 rounded-md text-xs font-medium">
                                Formel: ${MT.FORMULAS[q.formulaId].title}
                            </button>` : ''}
                    </div>
                    <button type="button" onclick="nextQuizQuestion()" class="ui-btn-primary touch-target px-4 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5">
                        <span>${isLast ? 'Auswertung anzeigen' : 'Nächste Frage →'}</span>
                    </button>
                </div>
            </div>` : `
            <div class="flex items-center justify-between pt-1 text-[11px] ui-ink-muted">
                <span>Tipp: Tasten <kbd class="font-mono">1–4</kbd> oder <kbd class="font-mono">A–D</kbd> zum Antworten</span>
                <span>Ohne Taschenrechner</span>
            </div>`;

        container.innerHTML = `
        <article class="animate-card ui-surface rounded-xl overflow-hidden">
            <!-- Quiet Progress Bar -->
            ${!isEndless ? `
            <div class="h-1 w-full" style="background-color: var(--bg-subtle);">
                <div class="h-full transition-all duration-200" style="width: ${progressPct}%; background-color: var(--ink-primary);"></div>
            </div>` : ''}

            <!-- Quiz Meta Header -->
            <div class="px-5 sm:px-6 py-3.5 border-b flex flex-wrap items-center justify-between gap-2" style="border-color: var(--border-hairline);">
                <div class="flex flex-wrap items-center gap-2">
                    <span class="font-mono text-xs font-semibold ui-ink-primary">${stepLabel}</span>
                    <span class="ui-ink-muted text-xs">·</span>
                    <span class="${catCls} px-2 py-0.5 rounded text-[11px] font-medium">${q.category}</span>
                    <span class="ui-tag-neutral px-2 py-0.5 rounded text-[11px] font-medium">${q.topic}</span>
                </div>
                <div class="flex items-center gap-3 font-mono text-xs ui-ink-secondary">
                    <span>✓ ${quizState.correctCount}/${quizState.answeredCount}</span>
                    ${quizState.streak >= 2 ? `<span class="ui-tag-stochastik px-2 py-0.5 rounded text-[11px] font-medium">Serie ${quizState.streak}</span>` : ''}
                </div>
            </div>

            <!-- Question & Choices -->
            <div class="p-5 sm:p-6 space-y-4">
                <div class="text-[15px] sm:text-base font-medium leading-relaxed ui-ink-primary">
                    ${renderMathString(q.prompt)}
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    ${optionsHTML}
                </div>

                ${feedbackHTML}
            </div>
        </article>`;
    }

    function ensureQuizInitialized() {
        if (!quizState.initialized) {
            setQuizTopic(quizState.topic);
            // Sync mode buttons visually without double-starting
            document.querySelectorAll('.qm-btn').forEach(btn => {
                const active = btn.id === `qm-${quizState.mode}`;
                btn.setAttribute('aria-pressed', String(active));
                btn.className = `qm-btn px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${active ? 'ui-seg-active' : 'ui-seg-inactive'}`;
            });
        } else {
            renderQuiz();
        }
    }

    function handleQuizKeydown(e) {
        if (MT.state.activeTab !== 'quiz' || quizState.finished) return;
        const modal = document.getElementById('formula-modal');
        if (modal && !modal.classList.contains('hidden')) return;
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

        if (!quizState.answered) {
            const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
            const idx = keyMap[e.key.toLowerCase()];
            if (typeof idx === 'number') {
                e.preventDefault();
                selectQuizOption(idx);
            }
        } else if (e.key === 'Enter' || e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            nextQuizQuestion();
        }
    }

    MT.quizUI = {
        setQuizTopic,
        setQuizMode,
        startNewQuiz,
        retryMissedQuestions,
        selectQuizOption,
        nextQuizQuestion,
        ensureQuizInitialized,
        handleQuizKeydown
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
