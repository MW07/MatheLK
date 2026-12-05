/* ============================================================================
   Tab 4: Formel-Bibliothek, Entscheidungshilfe & Modal (Editorial UI)
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { renderMathString } = MT.utils;

    function buildDecisionGuideHTML(filterCat) {
        const showAnalysis = filterCat === 'all' || filterCat === 'Analysis';
        const showStochastik = filterCat === 'all' || filterCat === 'Stochastik';

        const stochastikTable = showStochastik ? `
            <div class="space-y-2">
                <div class="text-xs font-semibold uppercase tracking-wider ui-ink-muted">Stochastik – Methodenwahl</div>
                <div class="overflow-x-auto">
                    <table class="w-full border-collapse text-xs text-left">
                        <thead>
                            <tr class="bg-slate-100">
                                <th class="border p-2 font-semibold ui-ink-primary">Signalwörter</th>
                                <th class="border p-2 font-semibold ui-ink-primary">Verfahren</th>
                                <th class="border p-2 font-semibold ui-ink-primary">Ansatz / GTR</th>
                            </tr>
                        </thead>
                        <tbody class="ui-ink-secondary">
                            <tr>
                                <td class="border p-2">„<strong>genau</strong> $k$ Treffer“ (feste $n, p$)</td>
                                <td class="border p-2"><button type="button" onclick="openFormulaModal('bernoulli_klein')" class="font-medium ui-ink-primary underline decoration-dotted underline-offset-2">Einzelwsk. (Bernoulli)</button></td>
                                <td class="border p-2"><code>binomPdf(n, p, k)</code></td>
                            </tr>
                            <tr>
                                <td class="border p-2">„<strong>höchstens</strong> / <strong>mindestens</strong> / <strong>mehr als</strong> / <strong>zwischen</strong>“</td>
                                <td class="border p-2"><button type="button" onclick="openFormulaModal('kumulative_wsk')" class="font-medium ui-ink-primary underline decoration-dotted underline-offset-2">Kumulierte Wsk.</button></td>
                                <td class="border p-2"><code>binomCdf</code> ($\\le$, ggf. $1 - \\dots$)</td>
                            </tr>
                            <tr>
                                <td class="border p-2">„Wie viele Versuche <strong>mind.</strong> … <strong>mind.</strong> 95% … <strong>mind.</strong> 1 Treffer?“</td>
                                <td class="border p-2"><button type="button" onclick="openFormulaModal('drei_mal_mindestens')" class="font-medium ui-ink-primary underline decoration-dotted underline-offset-2">3×-Mindestens</button></td>
                                <td class="border p-2">$1 - (1-p)^n \\ge \\alpha$ mit $\\ln$</td>
                            </tr>
                            <tr>
                                <td class="border p-2">„<strong>unter den …</strong>“, „<strong>sofern …</strong>“, „<strong>wenn bekannt …</strong>“</td>
                                <td class="border p-2"><button type="button" onclick="openFormulaModal('bedingte_schnitt_wsk')" class="font-medium ui-ink-primary underline decoration-dotted underline-offset-2">Bedingte Wsk. $P_A(B)$</button></td>
                                <td class="border p-2">$\\frac{P(A \\cap B)}{P(A)}$ / Vierfeldertafel</td>
                            </tr>
                            <tr>
                                <td class="border p-2">Wenige Züge, <strong>ohne Zurücklegen</strong> / 2 Maschinen</td>
                                <td class="border p-2"><button type="button" onclick="openFormulaModal('baumdiagramm')" class="font-medium ui-ink-primary underline decoration-dotted underline-offset-2">Baumdiagramm</button></td>
                                <td class="border p-2">1. &amp; 2. Pfadregel</td>
                            </tr>
                            <tr>
                                <td class="border p-2">Wertetabelle (€, Punkte, ml) / <strong>faires Spiel</strong></td>
                                <td class="border p-2"><button type="button" onclick="openFormulaModal('erwartungswert_tabelle')" class="font-medium ui-ink-primary underline decoration-dotted underline-offset-2">Tabellen-$E(X)$ &amp; $\\operatorname{Var}$</button></td>
                                <td class="border p-2">$\\sum x_i P(X=x_i)$, fair: $E(G)=0$</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>` : '';

        const analysisTable = showAnalysis ? `
            <div class="space-y-2">
                <div class="text-xs font-semibold uppercase tracking-wider ui-ink-muted">Analysis – Methodenwahl</div>
                <div class="overflow-x-auto">
                    <table class="w-full border-collapse text-xs text-left">
                        <thead>
                            <tr class="bg-slate-100">
                                <th class="border p-2 font-semibold ui-ink-primary">Aufgabentyp / Gleichung</th>
                                <th class="border p-2 font-semibold ui-ink-primary">Verfahren</th>
                                <th class="border p-2 font-semibold ui-ink-primary">Ansatz</th>
                            </tr>
                        </thead>
                        <tbody class="ui-ink-secondary">
                            <tr>
                                <td class="border p-2">Nullstelle: <strong>kein absolutes Glied</strong> ($ax^3+bx^2+cx=0$)</td>
                                <td class="border p-2"><button type="button" onclick="openFormulaModal('nullstellen')" class="font-medium ui-ink-primary underline decoration-dotted underline-offset-2">Ausklammern</button></td>
                                <td class="border p-2">$x(\\dots) = 0$ (Nullprodukt)</td>
                            </tr>
                            <tr>
                                <td class="border p-2">Nullstelle: $x^2 + px + q = 0$ / nur $x^4$ &amp; $x^2$</td>
                                <td class="border p-2"><button type="button" onclick="openFormulaModal('nullstellen')" class="font-medium ui-ink-primary underline decoration-dotted underline-offset-2">pq-Formel / Substitution</button></td>
                                <td class="border p-2">pq-Formel bzw. $z = x^2$</td>
                            </tr>
                            <tr>
                                <td class="border p-2">Term unbekannt, Eigenschaften im Text</td>
                                <td class="border p-2"><button type="button" onclick="openFormulaModal('rekonstruktion')" class="font-medium ui-ink-primary underline decoration-dotted underline-offset-2">Rekonstruktion (LGS)</button></td>
                                <td class="border p-2">$f(x_0), f'(x_0), f''(x_0)$</td>
                            </tr>
                            <tr>
                                <td class="border p-2">Fläche unter <strong>einem</strong> vs. zwischen <strong>zwei</strong> Graphen</td>
                                <td class="border p-2"><button type="button" onclick="openFormulaModal('flaeche_zwei_funktionen')" class="font-medium ui-ink-primary underline decoration-dotted underline-offset-2">Integral mit Beträgen</button></td>
                                <td class="border p-2">An Null-/Schnittstellen teilen</td>
                            </tr>
                            <tr>
                                <td class="border p-2">„maximaler Flächeninhalt / größter Abstand“</td>
                                <td class="border p-2"><button type="button" onclick="openFormulaModal('optimierung')" class="font-medium ui-ink-primary underline decoration-dotted underline-offset-2">Optimierung</button></td>
                                <td class="border p-2">Zielfunktion $A(u)$, $A'(u)=0$</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>` : '';

        return renderMathString(`
            <details open class="group">
                <summary class="cursor-pointer list-none px-5 py-3 flex items-center justify-between gap-3 select-none" style="background-color: var(--bg-subtle);">
                    <div class="flex items-center gap-2">
                        <span class="font-semibold text-sm ui-ink-primary">Entscheidungshilfe: Wann benutze ich was?</span>
                    </div>
                    <span class="text-xs font-medium ui-ink-muted group-open:hidden">Einblenden ▾</span>
                    <span class="text-xs font-medium ui-ink-muted hidden group-open:inline">Ausblenden ▴</span>
                </summary>
                <div class="p-5 grid grid-cols-1 ${showAnalysis && showStochastik ? 'xl:grid-cols-2' : ''} gap-5 border-t" style="border-color: var(--border-hairline);">
                    ${stochastikTable}
                    ${analysisTable}
                </div>
            </details>
        `);
    }

    function buildOperatorenAndFehlerHTML(query = '') {
        const helpers = MT.studyHelpers;
        if (!helpers) return '';
        const q = query.toLowerCase().trim();

        const ops = (helpers.OPERATOREN || []).filter(item => {
            if (!q) return true;
            return `${item.op} ${item.afb} ${item.meaning} ${item.example}`.toLowerCase().includes(q);
        });

        const traps = (helpers.FEHLERFALLEN || []).filter(item => {
            if (!q) return true;
            return `${item.category} ${item.mistake} ${item.fix}`.toLowerCase().includes(q);
        });

        if (ops.length === 0 && traps.length === 0) {
            return `<div class="ui-surface rounded-xl p-8 text-center ui-ink-muted text-sm">Keine passenden Operatoren oder Fehlerfallen gefunden.</div>`;
        }

        const opsSection = ops.length ? `
            <div class="ui-surface rounded-xl overflow-hidden">
                <div class="px-5 py-3.5 border-b flex items-baseline justify-between gap-2" style="border-color: var(--border-hairline); background-color: var(--bg-subtle);">
                    <h2 class="text-sm font-semibold ui-ink-primary">Klausur-Operatoren (NRW / KMK)</h2>
                    <span class="text-[11px] ui-ink-muted">Wie viel Rechenweg verlangt die Korrektur?</span>
                </div>
                <div class="p-4 sm:p-5 overflow-x-auto">
                    <table class="w-full border-collapse text-xs text-left">
                        <thead>
                            <tr class="bg-slate-100">
                                <th class="border p-2.5 font-semibold ui-ink-primary whitespace-nowrap">Operator</th>
                                <th class="border p-2.5 font-semibold ui-ink-primary whitespace-nowrap text-center">AFB</th>
                                <th class="border p-2.5 font-semibold ui-ink-primary">Erwartung &amp; Beispiel</th>
                            </tr>
                        </thead>
                        <tbody class="ui-ink-secondary">
                            ${ops.map(item => `
                                <tr>
                                    <td class="border p-2.5 font-semibold ui-ink-primary align-top whitespace-nowrap">${item.op}</td>
                                    <td class="border p-2.5 text-center align-top"><span class="ui-tag-neutral font-mono px-1.5 py-0.5 rounded text-[11px]">${item.afb}</span></td>
                                    <td class="border p-2.5 align-top space-y-1">
                                        <div class="ui-ink-primary">${item.meaning}</div>
                                        <div class="text-[11px] ui-ink-muted">${item.example}</div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>` : '';

        const trapsSection = traps.length ? `
            <div class="ui-surface rounded-xl overflow-hidden">
                <div class="px-5 py-3.5 border-b flex items-baseline justify-between gap-2" style="border-color: var(--border-hairline); background-color: var(--bg-subtle);">
                    <h2 class="text-sm font-semibold ui-ink-primary">Top 10 Punktabzugs-Fallen (Q2)</h2>
                    <span class="text-[11px] ui-ink-muted">Kurz vor der Klausur einmal durchgehen</span>
                </div>
                <div class="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    ${traps.map((t, idx) => {
                        const catCls = t.category === 'Analysis'
                            ? 'ui-tag-analysis'
                            : (t.category === 'Stochastik' ? 'ui-tag-stochastik' : 'ui-tag-neutral');
                        return `
                        <div class="ui-subtle rounded-lg p-3.5 space-y-2 flex flex-col justify-between">
                            <div class="space-y-1.5">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="${catCls} px-2 py-0.5 rounded text-[10px] font-medium">${t.category}</span>
                                    <span class="font-mono text-[10px] ui-ink-muted">#${idx + 1}</span>
                                </div>
                                <div class="text-xs font-medium ui-ink-primary leading-snug">
                                    <span class="trap-bad-label font-semibold mr-1">Falle:</span>${t.mistake}
                                </div>
                            </div>
                            <div class="pt-2 border-t text-xs ui-ink-secondary leading-snug" style="border-color: var(--border-hairline);">
                                <span class="trap-good-label font-semibold mr-1">Besser:</span>${t.fix}
                            </div>
                        </div>`;
                    }).join('')}
                </div>
            </div>` : '';

        return renderMathString(`${opsSection}${trapsSection}`);
    }

    function setFormulaFilter(cat) {
        MT.state.formulaFilter = cat;
        document.querySelectorAll('.ff-btn').forEach(b => {
            const active = b.id === `ff-${cat}`;
            b.setAttribute('aria-pressed', String(active));
            b.className = `ff-btn px-3 py-1 rounded-md text-xs font-medium transition-colors ${active ? 'ui-seg-active' : 'ui-seg-inactive'}`;
        });
        renderFormulaLibrary(true);
    }

    function renderFormulaLibrary(force = false) {
        const input = document.getElementById('formula-search');
        const grid = document.getElementById('formula-grid');
        const guideEl = document.getElementById('formula-decision-guide');
        const examGuideEl = document.getElementById('formula-exam-guide');
        if (!grid) return;

        const q = (input ? input.value : '').toLowerCase().trim();
        const cacheKey = `${MT.state.formulaFilter}::${q}`;
        if (!force && MT.state.formulasLastKey === cacheKey) {
            return;
        }
        MT.state.formulasLastKey = cacheKey;

        // Ansicht: Operatoren & Typische Fehlerfallen
        if (MT.state.formulaFilter === 'Klausur') {
            if (guideEl) guideEl.classList.add('hidden');
            grid.classList.add('hidden');
            if (examGuideEl) {
                examGuideEl.classList.remove('hidden');
                examGuideEl.innerHTML = buildOperatorenAndFehlerHTML(q);
            }
            return;
        }

        if (examGuideEl) examGuideEl.classList.add('hidden');
        grid.classList.remove('hidden');

        if (guideEl) {
            guideEl.classList.toggle('hidden', Boolean(q));
            if (!q) {
                guideEl.innerHTML = buildDecisionGuideHTML(MT.state.formulaFilter);
            }
        }

        const items = Object.values(MT.FORMULAS).filter(f => {
            const catOk = MT.state.formulaFilter === 'all' || f.category === MT.state.formulaFilter;
            const qOk =
                !q ||
                f.title.toLowerCase().includes(q) ||
                f.summary.toLowerCase().includes(q) ||
                (f.whenToUse || '').toLowerCase().includes(q) ||
                f.taskRef.toLowerCase().includes(q);
            return catOk && qOk;
        });

        if (items.length === 0) {
            grid.innerHTML = `<div class="col-span-full text-center py-10 ui-ink-muted text-sm">Keine passenden Formeln gefunden.</div>`;
            return;
        }

        grid.innerHTML = items.map(f => {
            const catCls = f.category === 'Analysis' ? 'ui-tag-analysis' : 'ui-tag-stochastik';
            const whenPreview = f.whenToUse
                ? `<p class="mt-2 pt-2 border-t text-[11px] leading-snug ui-ink-secondary line-clamp-3" style="border-color: var(--border-hairline);"><strong class="ui-ink-primary">Wann:</strong> ${renderMathString(f.whenToUse)}</p>`
                : '';
            return `
            <button type="button" onclick="openFormulaModal('${f.id}')" class="ui-surface text-left p-4 rounded-xl hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors flex flex-col justify-between gap-2.5 group">
                <div class="space-y-1.5">
                    <div class="flex items-center justify-between gap-2">
                        <span class="${catCls} px-2 py-0.5 rounded text-[11px] font-medium">${f.category}</span>
                        <span class="font-mono text-[11px] ui-ink-muted">${f.taskRef}</span>
                    </div>
                    <h3 class="font-semibold ui-ink-primary text-sm leading-snug">${f.title}</h3>
                    <p class="text-xs ui-ink-secondary leading-relaxed">${f.summary}</p>
                    ${whenPreview}
                </div>
                <div class="text-xs font-medium ui-ink-muted group-hover:underline">Öffnen →</div>
            </button>
        `;
        }).join('');
    }

    function openFormulaModal(fid) {
        const f = MT.FORMULAS[fid];
        if (!f) return;

        const catCls = f.category === 'Analysis' ? 'ui-tag-analysis' : 'ui-tag-stochastik';
        document.getElementById('modal-badges').innerHTML = `
            <span class="${catCls} px-2 py-0.5 rounded text-xs font-medium">${f.category}</span>
            <span class="ui-tag-neutral font-mono px-2 py-0.5 rounded text-xs font-medium">${f.taskRef}</span>
        `;
        document.getElementById('modal-title').textContent = f.title;

        const whenBlock = f.whenToUse ? `
            <div class="ui-subtle p-4 rounded-lg text-xs sm:text-sm leading-relaxed ui-ink-primary">
                <div class="text-[11px] font-semibold uppercase tracking-wider ui-ink-muted mb-1">Wann benutze ich das?</div>
                <p>${f.whenToUse}</p>
            </div>
        ` : '';

        const bodyHTML = `
            <p class="ui-ink-secondary">${f.summary}</p>
            ${whenBlock}
            <div class="ui-subtle p-4 rounded-lg text-center">
                <div class="text-[11px] font-semibold uppercase tracking-wider ui-ink-muted mb-1">Zentrale Formel</div>
                $$${f.formula}$$
            </div>
            <div>
                <h4 class="font-semibold ui-ink-primary mb-2">Vorgehen</h4>
                <ol class="list-decimal pl-5 space-y-1.5 ui-ink-secondary">
                    ${f.steps.map(s => `<li>${s}</li>`).join('')}
                </ol>
            </div>
            <div class="ui-subtle p-4 rounded-lg">
                <div class="text-[11px] font-semibold uppercase tracking-wider ui-ink-muted mb-1">Beispiel</div>
                <p class="ui-ink-primary">${f.example}</p>
            </div>
            <div class="sol-result text-xs sm:text-sm">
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
