/* ============================================================================
   UI Card Builders, Individual Sub-Task Solutions & PDF Export (Solutions on Next Page)
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { renderMathString, showToast } = MT.utils;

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

    function extractShortStepLabel(rawTitle, index) {
        const plain = rawTitle.replace(/<[^>]+>/g, '').replace(/\$[^$]*\$/g, '').trim();
        const letterMatch = plain.match(/^([a-z])\)/i);
        if (letterMatch) return `Teilaufgabe ${letterMatch[1].toLowerCase()})`;
        const groupMatch = plain.match(/^(Gruppe\s+\d+)/i);
        if (groupMatch) return groupMatch[1];
        const partMatch = plain.match(/^(Teil\s+\d+)/i);
        if (partMatch) return partMatch[1];
        const numMatch = plain.match(/^(\d+)\.\s*([^(:–-]+)/);
        if (numMatch) return `${numMatch[1]}. ${numMatch[2].trim()}`;
        if (/^Modellierung/i.test(plain)) return 'Modellierung & Ansatz';
        return `Schritt ${index + 1}`;
    }

    function splitSolutionSteps(rawSolutionHTML) {
        const marker = '<div class="sol-step">';
        if (!rawSolutionHTML.includes(marker)) {
            return [{ label: 'Gesamtlösung', html: renderMathString(rawSolutionHTML) }];
        }
        const parts = rawSolutionHTML.split(marker).slice(1);
        return parts.map((chunk, idx) => {
            const fullRaw = marker + chunk;
            const titleMatch = fullRaw.match(/<div class="sol-step-title">([\s\S]*?)<\/div>/);
            const label = titleMatch ? extractShortStepLabel(titleMatch[1], idx) : `Teil ${idx + 1}`;
            return {
                label,
                html: renderMathString(fullRaw)
            };
        });
    }

    function buildIndividualSolutionsSection(rawSolutionHTML, uid) {
        const steps = splitSolutionSteps(rawSolutionHTML);
        const itemsHTML = steps.map((step, idx) => {
            const itemId = `${uid}-s${idx}`;
            return `
            <div class="rounded-xl border border-emerald-200/80 dark:border-emerald-800/60 bg-emerald-50/35 dark:bg-emerald-950/15 overflow-hidden">
                <button type="button" onclick="toggleSolutionStep('${itemId}')" id="sol-step-btn-${itemId}" aria-expanded="false" aria-controls="sol-step-body-${itemId}" class="sol-item-btn w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-semibold text-emerald-900 dark:text-emerald-200 hover:bg-emerald-100/60 dark:hover:bg-emerald-900/30 transition-colors">
                    <span class="flex items-center gap-2">
                        <span class="w-5 h-5 rounded-md bg-emerald-600/15 dark:bg-emerald-400/15 text-emerald-700 dark:text-emerald-300 flex items-center justify-center text-[11px] font-bold shrink-0">${idx + 1}</span>
                        <span>Lösung zu <strong>${step.label}</strong> <span class="sol-btn-hint font-normal opacity-75">anzeigen</span></span>
                    </span>
                    <svg class="sol-chevron w-4 h-4 text-emerald-600 dark:text-emerald-400 transition-transform duration-200 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5"/></svg>
                </button>
                <div id="sol-step-body-${itemId}" class="sol-item-body hidden p-3.5 sm:p-4 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    ${step.html}
                </div>
            </div>`;
        }).join('');

        return `
        <div id="sol-box-${uid}" class="sol-group px-5 sm:px-6 py-4 bg-slate-50/70 dark:bg-slate-800/25 border-t border-slate-200 dark:border-slate-800 space-y-2.5 no-print">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-1">
                <span class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Lösungen einzeln einblenden (${steps.length} ${steps.length === 1 ? 'Teil' : 'Teile'})
                </span>
                <button type="button" onclick="toggleCardSolutions('${uid}')" id="sol-btn-${uid}" aria-expanded="false" class="sol-card-all-btn px-3 py-1 rounded-lg bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-900 text-xs font-semibold transition-all">
                    Alle Lösungen anzeigen
                </button>
            </div>
            <div class="space-y-2">
                ${itemsHTML}
            </div>
        </div>`;
    }

    function escapeAttr(str) {
        return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function buildTaskCardHTML(task, diff, uid, isExamMode, options = {}) {
        const promptRendered = renderMathString(task.prompt);
        const accentBorder = task.part === 'A'
            ? 'border-l-4 border-l-teal-500/80'
            : 'border-l-4 border-l-violet-500/80';
        const partLabel = task.part === 'A' ? 'Teil A · Ohne TR' : 'Teil B · Mit TR / GeoGebra';

        const quickRefreshBtn = options.showQuickRefresh
            ? `<button type="button" onclick="generateSingleTask()" class="touch-target px-3.5 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/70 text-xs font-semibold transition-all inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"/></svg>
                    Neue Variation
               </button>`
            : '';

        return `
        <article data-task-card="${uid}" data-task-label="Aufgabe ${escapeAttr(task.num)}" data-task-title="${escapeAttr(task.title)}" data-task-points="${task.points} BE" data-task-part="${partLabel}" class="animate-card bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 ${accentBorder} shadow-sm hover:shadow-md transition-shadow overflow-hidden print-break">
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
                <div class="flex items-center gap-2 shrink-0">
                    <button type="button" onclick="exportCardToPDF('${uid}')" class="no-print px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors" title="Diese Aufgabe + Lösungen auf Folgeseite als PDF speichern">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5z"/></svg>
                        <span>PDF</span>
                    </button>
                    <div class="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                        ${task.points} BE
                    </div>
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
            <div class="task-prompt-body p-5 sm:p-6 text-sm sm:text-[15px] leading-relaxed text-slate-800 dark:text-slate-200 space-y-2">
                ${promptRendered}
            </div>

            <!-- Individual Collapsible Solutions -->
            ${buildIndividualSolutionsSection(task.solution, uid)}

            ${quickRefreshBtn ? `
            <div class="px-5 py-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-end gap-2 no-print">
                ${quickRefreshBtn}
            </div>` : ''}
        </article>`;
    }

    function buildWinTaskCardHTML(task, uid) {
        const promptRendered = renderMathString(task.prompt);
        const originBadge = task.isOriginal
            ? `<span class="px-2.5 py-0.5 rounded-md text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">Original vom Blatt</span>`
            : `<span class="px-2.5 py-0.5 rounded-md text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">Neu generiert (Variation)</span>`;
        const accentBorder = task.part === 'A'
            ? 'border-l-4 border-l-teal-500/80'
            : 'border-l-4 border-l-emerald-500/80';
        const partLabel = task.part === 'A' ? 'Teil A · Ohne TR' : 'Teil B · Mit TR / GeoGebra';

        return `
        <article data-win-key="${task.key}" data-task-card="${uid}" data-task-label="${escapeAttr(task.num)}" data-task-title="${escapeAttr(task.title)}" data-task-points="${task.points} BE" data-task-part="${partLabel}" class="animate-card bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 ${accentBorder} shadow-sm hover:shadow-md transition-shadow overflow-hidden print-break">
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
                    <button type="button" onclick="exportCardToPDF('${uid}')" class="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 inline-flex items-center gap-1.5 transition-colors" title="Dieses Arbeitsblatt + Lösungen auf Folgeseite als PDF speichern">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5z"/></svg>
                        <span>PDF</span>
                    </button>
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

            <div class="task-prompt-body p-5 sm:p-6 text-sm sm:text-[15px] leading-relaxed text-slate-800 dark:text-slate-200 space-y-2">
                ${promptRendered}
            </div>

            ${buildIndividualSolutionsSection(task.solution, uid)}
        </article>`;
    }

    function syncCardToggleButton(cardEl) {
        if (!cardEl) return;
        const uid = cardEl.dataset.taskCard;
        const allBtn = document.getElementById(`sol-btn-${uid}`);
        if (!allBtn) return;
        const bodies = cardEl.querySelectorAll('.sol-item-body');
        const allOpen = bodies.length > 0 && Array.from(bodies).every(b => !b.classList.contains('hidden'));
        allBtn.setAttribute('aria-expanded', String(allOpen));
        allBtn.textContent = allOpen ? 'Alle Lösungen ausblenden' : 'Alle Lösungen anzeigen';
    }

    function toggleSolutionStep(itemId, forceOpen) {
        const body = document.getElementById(`sol-step-body-${itemId}`);
        const btn = document.getElementById(`sol-step-btn-${itemId}`);
        if (!body || !btn) return;
        const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : body.classList.contains('hidden');
        body.classList.toggle('hidden', !shouldOpen);
        btn.setAttribute('aria-expanded', String(shouldOpen));
        const hint = btn.querySelector('.sol-btn-hint');
        if (hint) hint.textContent = shouldOpen ? 'ausblenden' : 'anzeigen';
        syncCardToggleButton(btn.closest('article[data-task-card]'));
    }

    function toggleCardSolutions(uid, forceOpen) {
        const group = document.getElementById(`sol-box-${uid}`);
        if (!group) return;
        const bodies = group.querySelectorAll('.sol-item-body');
        const shouldOpen = typeof forceOpen === 'boolean'
            ? forceOpen
            : Array.from(bodies).some(b => b.classList.contains('hidden'));
        bodies.forEach(b => {
            const itemId = b.id.replace('sol-step-body-', '');
            toggleSolutionStep(itemId, shouldOpen);
        });
    }

    function toggleAllSolutions(containerId, triggerBtn) {
        const container = document.getElementById(containerId);
        if (!container) return;
        const bodies = container.querySelectorAll('.sol-item-body');
        if (bodies.length === 0) return;
        const anyHidden = Array.from(bodies).some(b => b.classList.contains('hidden'));
        bodies.forEach(b => {
            const itemId = b.id.replace('sol-step-body-', '');
            toggleSolutionStep(itemId, anyHidden);
        });
        if (triggerBtn) {
            triggerBtn.textContent = anyHidden ? 'Alle Lösungen ausblenden' : 'Alle Lösungen anzeigen';
        }
    }

    /* ========================================================================
       PDF EXPORT: Aufgabenstellung (Seite 1 ff.) + Lösungen auf Folgeseite
       ======================================================================== */
    function buildAndPrintSheet(cardElements, docTitle, docSubtitle) {
        const sheet = document.getElementById('print-sheet');
        if (!sheet || cardElements.length === 0) {
            showToast('Keine Aufgaben zum Exportieren gefunden.');
            return;
        }

        const dateStr = new Date().toLocaleDateString('de-DE', {
            day: '2-digit', month: '2-digit', year: 'numeric'
        });

        const tasksHTML = cardElements.map(card => {
            const label = card.dataset.taskLabel || '';
            const title = card.dataset.taskTitle || '';
            const points = card.dataset.taskPoints || '';
            const part = card.dataset.taskPart || '';
            const promptEl = card.querySelector('.task-prompt-body');
            return `
                <section class="print-break mb-6 pb-5 border-b border-slate-300">
                    <div class="flex items-baseline justify-between gap-4 mb-2">
                        <div>
                            <span class="text-xs font-extrabold uppercase tracking-wider text-slate-600">${label} · ${part}</span>
                            <h2 class="text-base font-bold text-slate-900">${title}</h2>
                        </div>
                        <span class="text-xs font-bold px-2.5 py-1 rounded border border-slate-400 text-slate-800 shrink-0">${points}</span>
                    </div>
                    <div class="text-sm leading-relaxed text-slate-900 space-y-2">
                        ${promptEl ? promptEl.innerHTML : ''}
                    </div>
                </section>
            `;
        }).join('');

        const solutionsHTML = cardElements.map(card => {
            const label = card.dataset.taskLabel || '';
            const title = card.dataset.taskTitle || '';
            const stepBodies = Array.from(card.querySelectorAll('.sol-item-body'));
            const combined = stepBodies.map(el => el.innerHTML).join('');
            return `
                <section class="mb-6">
                    <div class="mb-2 pb-1 border-b border-slate-300">
                        <span class="text-xs font-extrabold uppercase tracking-wider text-slate-600">Musterlösung · ${label}</span>
                        <h3 class="text-sm font-bold text-slate-900">${title}</h3>
                    </div>
                    <div class="text-sm leading-relaxed space-y-2">
                        ${combined}
                    </div>
                </section>
            `;
        }).join('');

        sheet.innerHTML = `
            <div class="max-w-4xl mx-auto px-4 py-2 text-slate-900">
                <!-- SEITE 1 ff.: AUFGABENSTELLUNG -->
                <header class="mb-6 pb-3 border-b-2 border-slate-800 flex items-end justify-between gap-4">
                    <div>
                        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Mathe Q2 Klausur-Trainer · Aufgabenstellung</div>
                        <h1 class="text-xl font-extrabold text-slate-900">${docTitle}</h1>
                        ${docSubtitle ? `<p class="text-xs text-slate-600 mt-0.5">${docSubtitle}</p>` : ''}
                    </div>
                    <div class="text-xs text-slate-500 shrink-0">Datum: ${dateStr}</div>
                </header>
                <div>${tasksHTML}</div>

                <!-- FOLGESEITE ff.: LÖSUNGEN & RECHENWEGE -->
                <section class="print-solutions-page">
                    <header class="mb-6 pb-3 border-b-2 border-slate-800 flex items-end justify-between gap-4">
                        <div>
                            <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Mathe Q2 Klausur-Trainer · Musterlösungen</div>
                            <h1 class="text-xl font-extrabold text-slate-900">Lösungen &amp; kleinschrittige Rechenwege</h1>
                            <p class="text-xs text-slate-600 mt-0.5">${docTitle}</p>
                        </div>
                        <div class="text-xs text-slate-500 shrink-0">Datum: ${dateStr}</div>
                    </header>
                    <div>${solutionsHTML}</div>
                </section>
            </div>
        `;

        const cleanup = () => {
            document.body.classList.remove('print-sheet-active');
            sheet.innerHTML = '';
            window.removeEventListener('afterprint', cleanup);
        };
        window.addEventListener('afterprint', cleanup);
        document.body.classList.add('print-sheet-active');
        window.print();
    }

    function exportCardToPDF(uid) {
        const card = document.querySelector(`article[data-task-card="${uid}"]`);
        if (!card) return;
        const title = `${card.dataset.taskLabel || 'Aufgabe'} – ${card.dataset.taskTitle || ''}`;
        const sub = `${card.dataset.taskPart || ''} · ${card.dataset.taskPoints || ''}`;
        buildAndPrintSheet([card], title, sub);
    }

    function exportContainerToPDF(containerId, docTitle, docSubtitle = '') {
        const container = document.getElementById(containerId);
        if (!container) return;
        const cards = Array.from(container.querySelectorAll('article[data-task-card]'));
        buildAndPrintSheet(cards, docTitle, docSubtitle);
    }

    MT.cards = {
        diffBadge,
        partBadge,
        renderFormulaChips,
        buildTaskCardHTML,
        buildWinTaskCardHTML,
        toggleSolutionStep,
        toggleCardSolutions,
        toggleSolution: toggleCardSolutions,
        toggleAllSolutions,
        exportCardToPDF,
        exportContainerToPDF
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
