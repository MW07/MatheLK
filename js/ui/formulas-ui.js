/* ============================================================================
   Tab 4: Formel-Bibliothek, Entscheidungshilfe ("Wann was?") & Modal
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
                <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Stochastik – Wann nutze ich welche Methode?
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full border-collapse text-xs text-left">
                        <thead>
                            <tr class="bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200">
                                <th class="border border-slate-200 dark:border-slate-700 p-2">Signalwörter in der Aufgabe</th>
                                <th class="border border-slate-200 dark:border-slate-700 p-2">Welche Methode / Formel?</th>
                                <th class="border border-slate-200 dark:border-slate-700 p-2">GTR / Ansatz</th>
                            </tr>
                        </thead>
                        <tbody class="text-slate-700 dark:text-slate-300">
                            <tr>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">„<strong>genau</strong> $k$ Treffer“ (feste $n, p$)</td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2"><button type="button" onclick="openFormulaModal('bernoulli_klein')" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Einzelwsk. (Bernoulli)</button></td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2"><code>binomPdf(n, p, k)</code></td>
                            </tr>
                            <tr>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">„<strong>höchstens</strong> / <strong>mindestens</strong> / <strong>mehr als</strong> / <strong>zwischen</strong>“</td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2"><button type="button" onclick="openFormulaModal('kumulative_wsk')" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Kumulierte Wsk.</button></td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2"><code>binomCdf</code> ($\\le$, ggf. $1 - \\dots$)</td>
                            </tr>
                            <tr>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">„Wie viele Versuche <strong>mind.</strong> … <strong>mind.</strong> 95% … <strong>mind.</strong> 1 Treffer?“</td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2"><button type="button" onclick="openFormulaModal('drei_mal_mindestens')" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">3×-Mindestens</button></td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">$1 - (1-p)^n \\ge \\alpha$ mit $\\ln$</td>
                            </tr>
                            <tr>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">„<strong>unter den …</strong>“, „<strong>sofern …</strong>“, „<strong>wenn bekannt …</strong>“</td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2"><button type="button" onclick="openFormulaModal('bedingte_schnitt_wsk')" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Bedingte Wsk. $P_A(B)$</button></td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">$\\frac{P(A \\cap B)}{P(A)}$ / Vierfeldertafel</td>
                            </tr>
                            <tr>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">Wenige Züge, <strong>ohne Zurücklegen</strong> / 2 Maschinen</td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2"><button type="button" onclick="openFormulaModal('baumdiagramm')" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Baumdiagramm</button></td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">1. &amp; 2. Pfadregel</td>
                            </tr>
                            <tr>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">Wertetabelle (€, Punkte, ml) / <strong>faires Spiel</strong></td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2"><button type="button" onclick="openFormulaModal('erwartungswert_tabelle')" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Tabellen-$E(X)$ &amp; $\\operatorname{Var}$</button></td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">$\\sum x_i P(X=x_i)$, fair: $E(G)=0$</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>` : '';

        const analysisTable = showAnalysis ? `
            <div class="space-y-2">
                <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                    Analysis – Wann nutze ich welches Verfahren?
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full border-collapse text-xs text-left">
                        <thead>
                            <tr class="bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200">
                                <th class="border border-slate-200 dark:border-slate-700 p-2">Aufgabentyp / Gleichungsform</th>
                                <th class="border border-slate-200 dark:border-slate-700 p-2">Welche Methode?</th>
                                <th class="border border-slate-200 dark:border-slate-700 p-2">Ansatz</th>
                            </tr>
                        </thead>
                        <tbody class="text-slate-700 dark:text-slate-300">
                            <tr>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">Nullstelle: <strong>kein absolutes Glied</strong> ($ax^3+bx^2+cx=0$)</td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2"><button type="button" onclick="openFormulaModal('nullstellen')" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Ausklammern</button></td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">$x(\\dots) = 0$ (Nullprodukt!)</td>
                            </tr>
                            <tr>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">Nullstelle: $x^2 + px + q = 0$ / nur $x^4$ &amp; $x^2$</td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2"><button type="button" onclick="openFormulaModal('nullstellen')" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">pq-Formel / Substitution</button></td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">pq-Formel bzw. $z = x^2$</td>
                            </tr>
                            <tr>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">Term unbekannt, Eigenschaften im Text</td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2"><button type="button" onclick="openFormulaModal('rekonstruktion')" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Rekonstruktion (LGS)</button></td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">$f(x_0), f'(x_0), f''(x_0)$</td>
                            </tr>
                            <tr>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">Fläche unter <strong>einem</strong> Graph vs. zwischen <strong>zwei</strong> Graphen</td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2"><button type="button" onclick="openFormulaModal('flaeche_zwei_funktionen')" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Integral mit Beträgen</button></td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">An Null-/Schnittstellen teilen!</td>
                            </tr>
                            <tr>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">„maximaler Flächeninhalt / größter Abstand“</td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2"><button type="button" onclick="openFormulaModal('optimierung')" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Optimierung</button></td>
                                <td class="border border-slate-200 dark:border-slate-700 p-2">Zielfunktion $A(u)$, $A'(u)=0$</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>` : '';

        return renderMathString(`
            <details open class="group">
                <summary class="cursor-pointer list-none px-5 py-3.5 bg-indigo-50/50 dark:bg-indigo-950/25 flex items-center justify-between gap-3 select-none">
                    <div class="flex items-center gap-2">
                        <span class="px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider">Entscheidungshilfe</span>
                        <span class="font-bold text-sm text-slate-900 dark:text-white">Wann benutze ich was? (Signalwörter &amp; Methodenwahl)</span>
                    </div>
                    <span class="text-xs font-semibold text-indigo-600 dark:text-indigo-400 group-open:hidden">Einblenden ▾</span>
                    <span class="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hidden group-open:inline">Ausblenden ▴</span>
                </summary>
                <div class="p-5 grid grid-cols-1 ${showAnalysis && showStochastik ? 'xl:grid-cols-2' : ''} gap-5 border-t border-slate-200 dark:border-slate-800">
                    ${stochastikTable}
                    ${analysisTable}
                </div>
            </details>
        `);
    }

    function setFormulaFilter(cat) {
        MT.state.formulaFilter = cat;
        document.querySelectorAll('.ff-btn').forEach(b => {
            const active = b.id === `ff-${cat}`;
            b.setAttribute('aria-pressed', String(active));
            b.className = `ff-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`;
        });
        renderFormulaLibrary(true);
    }

    function renderFormulaLibrary(force = false) {
        const input = document.getElementById('formula-search');
        const grid = document.getElementById('formula-grid');
        const guideEl = document.getElementById('formula-decision-guide');
        if (!grid) return;

        const q = (input ? input.value : '').toLowerCase().trim();
        const cacheKey = `${MT.state.formulaFilter}::${q}`;
        if (!force && MT.state.formulasLastKey === cacheKey) {
            return;
        }
        MT.state.formulasLastKey = cacheKey;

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
            grid.innerHTML = `<div class="col-span-full text-center py-10 text-slate-500 dark:text-slate-400 text-sm">Keine passenden Formeln gefunden.</div>`;
            return;
        }

        grid.innerHTML = items.map(f => {
            const whenPreview = f.whenToUse
                ? `<div class="mt-2 p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/50 text-[11px] leading-snug text-amber-950 dark:text-amber-200 line-clamp-3"><strong class="text-amber-800 dark:text-amber-300">Wann?</strong> ${renderMathString(f.whenToUse)}</div>`
                : '';
            return `
            <button type="button" onclick="openFormulaModal('${f.id}')" class="text-left p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-md transition-all flex flex-col justify-between gap-3 group">
                <div class="space-y-2">
                    <div class="flex items-center justify-between gap-2">
                        <span class="px-2 py-0.5 rounded-md text-[11px] font-bold ${f.category === 'Analysis' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'}">${f.category}</span>
                        <span class="text-[11px] font-semibold text-slate-400">${f.taskRef}</span>
                    </div>
                    <h3 class="font-bold text-slate-900 dark:text-white text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">${f.title}</h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${f.summary}</p>
                    ${whenPreview}
                </div>
                <div class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Ausführlich erklären →</div>
            </button>
        `;
        }).join('');
    }

    function openFormulaModal(fid) {
        const f = MT.FORMULAS[fid];
        if (!f) return;

        document.getElementById('modal-badges').innerHTML = `
            <span class="px-2.5 py-0.5 rounded-md text-xs font-bold ${f.category === 'Analysis' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'}">${f.category}</span>
            <span class="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">${f.taskRef}</span>
        `;
        document.getElementById('modal-title').textContent = f.title;

        const whenBlock = f.whenToUse ? `
            <div class="p-4 rounded-xl bg-sky-50/80 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800/70 text-sky-950 dark:text-sky-100 text-xs sm:text-sm leading-relaxed">
                <div class="text-[11px] font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-300 mb-1">Wann benutze ich das? (Signalwörter &amp; Erkennung)</div>
                <p>${f.whenToUse}</p>
            </div>
        ` : '';

        const bodyHTML = `
            <p class="text-slate-600 dark:text-slate-300">${f.summary}</p>
            ${whenBlock}
            <div class="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/70 text-center">
                <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-1">Zentrale Formel</div>
                $$${f.formula}$$
            </div>
            <div>
                <h4 class="font-bold text-slate-900 dark:text-white mb-2">Schritt-für-Schritt-Vorgehen</h4>
                <ol class="list-decimal pl-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                    ${f.steps.map(s => `<li>${s}</li>`).join('')}
                </ol>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Beispiel</div>
                <p>${f.example}</p>
            </div>
            <div class="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 text-amber-900 dark:text-amber-200 text-xs">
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
