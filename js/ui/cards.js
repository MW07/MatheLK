/* ============================================================================
   UI Card Builders, Individual Sub-Task Solutions & PDF Export (Editorial UI)
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { renderMathString, showToast } = MT.utils;

    function diffBadge(diff) {
        const map = {
            einfach: 'Einfach',
            mittel: 'Mittel · GK',
            schwer: 'Schwer · LK'
        };
        const label = map[diff] || map.mittel;
        return `<span class="ui-tag-neutral px-2 py-0.5 rounded text-[11px] font-medium">${label}</span>`;
    }

    function partBadge(part) {
        if (part === 'A') {
            return `<span class="ui-tag-neutral px-2 py-0.5 rounded text-[11px] font-medium">Teil A · ohne TR</span>`;
        }
        return `<button type="button" onclick="toggleGeoGebra(true)" class="ui-formula-chip px-2 py-0.5 rounded text-[11px] font-medium" title="GeoGebra Classic öffnen">Teil B · GTR ↗</button>`;
    }

    function catBadge(category) {
        const cls = category === 'Analysis' ? 'ui-tag-analysis' : 'ui-tag-stochastik';
        return `<span class="${cls} px-2 py-0.5 rounded text-[11px] font-medium">${category}</span>`;
    }

    function renderFormulaChips(formulaIds) {
        return formulaIds.map(fid => {
            const f = MT.FORMULAS[fid];
            if (!f) return '';
            return `
                <button type="button" onclick="openFormulaModal('${fid}')" class="ui-formula-chip inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium">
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
            <div class="sol-item">
                <button type="button" onclick="toggleSolutionStep('${itemId}')" id="sol-step-btn-${itemId}" aria-expanded="false" aria-controls="sol-step-body-${itemId}" class="sol-item-btn w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left text-xs sm:text-[13px] font-medium">
                    <span class="flex items-center gap-2.5">
                        <span class="ui-tag-neutral w-5 h-5 rounded text-[11px] font-mono font-medium flex items-center justify-center shrink-0">${idx + 1}</span>
                        <span>${step.label} <span class="sol-btn-hint ui-ink-muted font-normal">· Lösung anzeigen</span></span>
                    </span>
                    <svg class="sol-chevron w-3.5 h-3.5 ui-ink-muted transition-transform duration-150 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5"/></svg>
                </button>
                <div id="sol-step-body-${itemId}" class="sol-item-body hidden px-4 py-3.5 text-sm leading-relaxed">
                    ${step.html}
                </div>
            </div>`;
        }).join('');

        return `
        <div id="sol-box-${uid}" class="sol-drawer sol-group px-5 sm:px-6 py-4 space-y-2.5 no-print">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-medium uppercase tracking-wider ui-ink-muted">
                    Rechenwege (${steps.length} ${steps.length === 1 ? 'Teil' : 'Teile'})
                </span>
                <button type="button" onclick="toggleCardSolutions('${uid}')" id="sol-btn-${uid}" aria-expanded="false" class="ui-btn-secondary px-2.5 py-1 rounded-md text-xs font-medium">
                    Alle anzeigen
                </button>
            </div>
            <div class="space-y-1.5">
                ${itemsHTML}
            </div>
        </div>`;
    }

    function escapeAttr(str) {
        return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function buildTaskCardHTML(task, diff, uid, isExamMode, options = {}) {
        const promptRendered = renderMathString(task.prompt);
        const partLabel = task.part === 'A' ? 'Teil A · ohne TR' : 'Teil B · mit TR / GeoGebra';

        const quickRefreshBtn = options.showQuickRefresh
            ? `<button type="button" onclick="generateSingleTask()" class="ui-btn-secondary touch-target px-3.5 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"/></svg>
                    Neue Variation
               </button>`
            : '';

        return `
        <article data-task-card="${uid}" data-task-label="Aufgabe ${escapeAttr(task.num)}" data-task-title="${escapeAttr(task.title)}" data-task-points="${task.points} BE" data-task-part="${partLabel}" class="animate-card ui-surface rounded-xl overflow-hidden print-break">
            <!-- Header -->
            <div class="px-5 sm:px-6 pt-5 pb-4 border-b flex items-start justify-between gap-4" style="border-color: var(--border-hairline);">
                <div class="space-y-1.5 min-w-0">
                    <div class="flex flex-wrap items-center gap-1.5">
                        <span class="font-mono text-xs font-semibold ui-ink-primary">Aufgabe ${task.num}</span>
                        <span class="ui-ink-muted text-xs">·</span>
                        ${partBadge(task.part)}
                        ${catBadge(task.category)}
                        ${!isExamMode ? diffBadge(diff) : ''}
                    </div>
                    <h2 class="text-[15px] sm:text-base font-semibold tracking-tight ui-ink-primary leading-snug">${task.title}</h2>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" onclick="exportCardToPDF('${uid}')" class="ui-btn-ghost no-print px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1" title="Aufgabenstellung + Lösungen auf Folgeseite als PDF speichern">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5z"/></svg>
                        <span>PDF</span>
                    </button>
                    <span class="ui-tag-neutral font-mono text-xs font-medium px-2.5 py-1 rounded-md">${task.points} BE</span>
                </div>
            </div>

            <!-- Prompt -->
            <div class="task-prompt-body px-5 sm:px-6 py-5 text-sm sm:text-[15px] leading-relaxed ui-ink-primary space-y-2.5">
                ${promptRendered}
            </div>

            <!-- Quiet Formula Reference Row -->
            <div class="px-5 sm:px-6 pb-4 flex flex-wrap items-center gap-1.5 no-print">
                <span class="text-[11px] font-medium ui-ink-muted mr-1">Hilfen:</span>
                ${renderFormulaChips(task.formulas)}
            </div>

            <!-- Individual Collapsible Solutions -->
            ${buildIndividualSolutionsSection(task.solution, uid)}

            ${quickRefreshBtn ? `
            <div class="px-5 sm:px-6 py-3 border-t flex items-center justify-end no-print" style="border-color: var(--border-hairline);">
                ${quickRefreshBtn}
            </div>` : ''}
        </article>`;
    }

    function buildWinTaskCardHTML(task, uid) {
        const promptRendered = renderMathString(task.prompt);
        const originLabel = task.isOriginal ? 'Original' : 'Variation';
        const partLabel = task.part === 'A' ? 'Teil A · ohne TR' : 'Teil B · mit TR / GeoGebra';

        return `
        <article data-win-key="${task.key}" data-task-card="${uid}" data-task-label="${escapeAttr(task.num)}" data-task-title="${escapeAttr(task.title)}" data-task-points="${task.points} BE" data-task-part="${partLabel}" class="animate-card ui-surface rounded-xl overflow-hidden print-break">
            <div class="px-5 sm:px-6 pt-5 pb-4 border-b flex flex-wrap items-start justify-between gap-3" style="border-color: var(--border-hairline);">
                <div class="space-y-1.5 min-w-0">
                    <div class="flex flex-wrap items-center gap-1.5">
                        <span class="font-mono text-xs font-semibold ui-ink-primary">${task.num}</span>
                        <span class="ui-ink-muted text-xs">·</span>
                        ${partBadge(task.part)}
                        <span class="ui-tag-neutral px-2 py-0.5 rounded text-[11px] font-medium">${originLabel}</span>
                        <span class="ui-tag-neutral font-mono px-2 py-0.5 rounded text-[11px] font-medium">${task.points} BE</span>
                    </div>
                    <h2 class="text-[15px] sm:text-base font-semibold tracking-tight ui-ink-primary leading-snug">${task.title}</h2>
                </div>
                <div class="flex flex-wrap items-center gap-1.5 no-print shrink-0">
                    <button type="button" onclick="exportCardToPDF('${uid}')" class="ui-btn-ghost px-2.5 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1" title="Arbeitsblatt + Lösungen auf Folgeseite als PDF speichern">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5z"/></svg>
                        <span>PDF</span>
                    </button>
                    ${!task.isOriginal ? `<button type="button" onclick="setSingleWinTask('${task.key}', true)" class="ui-btn-secondary px-2.5 py-1.5 rounded-md text-xs font-medium">Original</button>` : ''}
                    <button type="button" onclick="setSingleWinTask('${task.key}', false)" class="ui-btn-secondary px-2.5 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"/></svg>
                        Neu
                    </button>
                </div>
            </div>

            <div class="task-prompt-body px-5 sm:px-6 py-5 text-sm sm:text-[15px] leading-relaxed ui-ink-primary space-y-2.5">
                ${promptRendered}
            </div>

            <div class="px-5 sm:px-6 pb-4 flex flex-wrap items-center gap-1.5 no-print">
                <span class="text-[11px] font-medium ui-ink-muted mr-1">Hilfen:</span>
                ${renderFormulaChips(task.formulas)}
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
        allBtn.textContent = allOpen ? 'Alle ausblenden' : 'Alle anzeigen';
    }

    function toggleSolutionStep(itemId, forceOpen) {
        const body = document.getElementById(`sol-step-body-${itemId}`);
        const btn = document.getElementById(`sol-step-btn-${itemId}`);
        if (!body || !btn) return;
        const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : body.classList.contains('hidden');
        body.classList.toggle('hidden', !shouldOpen);
        btn.setAttribute('aria-expanded', String(shouldOpen));
        const hint = btn.querySelector('.sol-btn-hint');
        if (hint) hint.textContent = shouldOpen ? '· ausblenden' : '· Lösung anzeigen';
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
            triggerBtn.textContent = anyHidden ? 'Alle ausblenden' : 'Alle Lösungen';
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
                <section class="print-break mb-6 pb-5 border-b border-zinc-300">
                    <div class="flex items-baseline justify-between gap-4 mb-2">
                        <div>
                            <span class="text-xs font-semibold uppercase tracking-wider text-zinc-600">${label} · ${part}</span>
                            <h2 class="text-base font-bold text-zinc-900">${title}</h2>
                        </div>
                        <span class="font-mono text-xs font-semibold px-2.5 py-0.5 rounded border border-zinc-400 text-zinc-800 shrink-0">${points}</span>
                    </div>
                    <div class="text-sm leading-relaxed text-zinc-900 space-y-2">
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
                    <div class="mb-2 pb-1 border-b border-zinc-300">
                        <span class="text-xs font-semibold uppercase tracking-wider text-zinc-600">Musterlösung · ${label}</span>
                        <h3 class="text-sm font-bold text-zinc-900">${title}</h3>
                    </div>
                    <div class="text-sm leading-relaxed space-y-2">
                        ${combined}
                    </div>
                </section>
            `;
        }).join('');

        sheet.innerHTML = `
            <div class="max-w-4xl mx-auto px-4 py-2 text-zinc-900">
                <header class="mb-6 pb-3 border-b-2 border-zinc-900 flex items-end justify-between gap-4">
                    <div>
                        <div class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Mathe Q2 · Aufgabenstellung</div>
                        <h1 class="text-xl font-bold text-zinc-900">${docTitle}</h1>
                        ${docSubtitle ? `<p class="text-xs text-zinc-600 mt-0.5">${docSubtitle}</p>` : ''}
                    </div>
                    <div class="text-xs text-zinc-500 shrink-0">${dateStr}</div>
                </header>
                <div>${tasksHTML}</div>

                <section class="print-solutions-page">
                    <header class="mb-6 pb-3 border-b-2 border-zinc-900 flex items-end justify-between gap-4">
                        <div>
                            <div class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Mathe Q2 · Musterlösungen</div>
                            <h1 class="text-xl font-bold text-zinc-900">Lösungen &amp; Rechenwege</h1>
                            <p class="text-xs text-zinc-600 mt-0.5">${docTitle}</p>
                        </div>
                        <div class="text-xs text-zinc-500 shrink-0">${dateStr}</div>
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
        catBadge,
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
