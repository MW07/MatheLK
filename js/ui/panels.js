/* ============================================================================
   Split Tool Panels: GeoGebra Classic & Offizielle Formelsammlung (abitur.nrw)
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { renderMathString } = MT.utils;

    function syncSplitPanelScrollLock() {
        const anyOpen = MT.state.ggbOpen || MT.state.fsOpen;
        document.documentElement.classList.toggle('split-panel-open', anyOpen);
    }

    function toggleGeoGebra(forceState) {
        const nextState = typeof forceState === 'boolean' ? forceState : !MT.state.ggbOpen;
        if (nextState && MT.state.fsOpen) {
            toggleFormelsammlung(false);
        }
        MT.state.ggbOpen = nextState;

        const panel = document.getElementById('geogebra-panel');
        const dot = document.getElementById('ggb-status-dot');
        const btn = document.getElementById('ggb-toggle-btn');

        if (nextState) {
            if (!MT.state.ggbLoaded) {
                document.getElementById('ggb-iframe').src = 'https://www.geogebra.org/classic?lang=de';
                MT.state.ggbLoaded = true;
            }
            panel.classList.remove('hidden');
            dot.className = 'w-2 h-2 rounded-full bg-emerald-500 transition-colors';
            btn.classList.add('ring-2', 'ring-indigo-500');
            btn.setAttribute('aria-expanded', 'true');
        } else {
            panel.classList.add('hidden');
            dot.className = 'w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600 transition-colors';
            btn.classList.remove('ring-2', 'ring-indigo-500');
            btn.setAttribute('aria-expanded', 'false');
        }
        syncSplitPanelScrollLock();
    }

    function toggleGeoGebraExpand() {
        MT.state.ggbExpanded = !MT.state.ggbExpanded;
        const panel = document.getElementById('geogebra-panel');
        const btn = document.getElementById('ggb-expand-btn');
        panel.classList.toggle('panel-expanded', MT.state.ggbExpanded);
        btn.textContent = MT.state.ggbExpanded ? 'Verkleinern' : 'Vergrößern';
    }

    function toggleFormelsammlung(forceState) {
        const nextState = typeof forceState === 'boolean' ? forceState : !MT.state.fsOpen;
        if (nextState && MT.state.ggbOpen) {
            toggleGeoGebra(false);
        }
        MT.state.fsOpen = nextState;

        const panel = document.getElementById('formelsammlung-panel');
        const dot = document.getElementById('fs-status-dot');
        const btn = document.getElementById('fs-toggle-btn');

        if (nextState) {
            if (!MT.state.fsLoaded) {
                renderFormelsammlungContent();
                MT.state.fsLoaded = true;
            }
            panel.classList.remove('hidden');
            dot.className = 'w-2 h-2 rounded-full bg-emerald-500 transition-colors';
            btn.classList.add('ring-2', 'ring-amber-500');
            btn.setAttribute('aria-expanded', 'true');
        } else {
            panel.classList.add('hidden');
            dot.className = 'w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600 transition-colors';
            btn.classList.remove('ring-2', 'ring-amber-500');
            btn.setAttribute('aria-expanded', 'false');
        }
        syncSplitPanelScrollLock();
    }

    function toggleFormelsammlungExpand() {
        MT.state.fsExpanded = !MT.state.fsExpanded;
        const panel = document.getElementById('formelsammlung-panel');
        const btn = document.getElementById('fs-expand-btn');
        panel.classList.toggle('panel-expanded', MT.state.fsExpanded);
        btn.textContent = MT.state.fsExpanded ? 'Verkleinern' : 'Vergrößern';
    }

    function scrollFormelsammlungTo(secId) {
        // Suchfilter zurücksetzen, falls das gewünschte Kapitel gerade gefiltert wäre
        const input = document.getElementById('fs-search');
        if (input && input.value.trim()) {
            input.value = '';
            filterFormelsammlung();
        }
        const target = document.getElementById(secId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function clearFormelsammlungSearch() {
        const input = document.getElementById('fs-search');
        if (input) {
            input.value = '';
            input.focus();
        }
        filterFormelsammlung();
    }

    function filterFormelsammlung() {
        const input = document.getElementById('fs-search');
        const clearBtn = document.getElementById('fs-search-clear');
        const q = (input ? input.value : '').toLowerCase().trim();
        if (clearBtn) clearBtn.classList.toggle('hidden', !q);

        let totalVisible = 0;
        document.querySelectorAll('#fs-content .fs-section').forEach(section => {
            let sectionVisible = 0;
            section.querySelectorAll('.fs-card').forEach(card => {
                const match =
                    !q ||
                    card.textContent.toLowerCase().includes(q) ||
                    (card.dataset.tags || '').toLowerCase().includes(q);
                card.classList.toggle('hidden', !match);
                if (match) sectionVisible++;
            });
            section.classList.toggle('hidden', sectionVisible === 0);
            totalVisible += sectionVisible;
        });

        const emptyEl = document.getElementById('fs-empty-state');
        if (emptyEl) emptyEl.classList.toggle('hidden', totalVisible > 0);
    }

    function renderFormelsammlungContent() {
        const container = document.getElementById('fs-content');
        if (!container) return;
        container.innerHTML = renderMathString(MT.FORMELSAMMLUNG_HTML);
    }

    MT.panels = {
        toggleGeoGebra,
        toggleGeoGebraExpand,
        toggleFormelsammlung,
        toggleFormelsammlungExpand,
        scrollFormelsammlungTo,
        clearFormelsammlungSearch,
        filterFormelsammlung,
        renderFormelsammlungContent
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
