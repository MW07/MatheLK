/* ============================================================================
   Mathematical Utilities, Safe Probability Functions & Cached KaTeX Renderer
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});

    // Precomputed log-factorials for overflow-free binomial probabilities
    const LOG_FACT_CACHE = [0];
    function logFact(n) {
        for (let i = LOG_FACT_CACHE.length; i <= n; i++) {
            LOG_FACT_CACHE[i] = LOG_FACT_CACHE[i - 1] + Math.log(i);
        }
        return LOG_FACT_CACHE[n];
    }

    function randInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function pick(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function pickFresh(key, arr) {
        if (arr.length <= 1) return arr[0];
        const lastIdx = MT.state.lastVariants[key];
        let idx = Math.floor(Math.random() * arr.length);
        if (idx === lastIdx) {
            idx = (idx + 1 + Math.floor(Math.random() * (arr.length - 1))) % arr.length;
        }
        MT.state.lastVariants[key] = idx;
        return arr[idx];
    }

    function shuffle(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
        }
        return copy;
    }

    function gcd(a, b) {
        a = Math.abs(Math.round(a));
        b = Math.abs(Math.round(b));
        while (b !== 0) {
            const t = b;
            b = a % b;
            a = t;
        }
        return a || 1;
    }

    function fracLatex(num, den) {
        if (den < 0) {
            num = -num;
            den = -den;
        }
        if (num === 0) return '0';
        const g = gcd(num, den);
        num /= g;
        den /= g;
        if (den === 1) return `${num}`;
        return num < 0 ? `-\\frac{${-num}}{${den}}` : `\\frac{${num}}{${den}}`;
    }

    function fmtDE(val, decimals = 2) {
        let num = Number(val);
        if (!Number.isFinite(num)) return '0';
        const eps = Math.pow(10, -(decimals + 1));
        if (Math.abs(num) < eps) num = 0; // verhindert "-0"
        const fixed = num.toFixed(decimals);
        const cleaned = decimals > 0 ? fixed.replace(/\.?0+$/, '') : fixed;
        return (cleaned === '-0' ? '0' : cleaned).replace('.', ',');
    }

    /** Formats a signed constant term like "+ 3", "- 2", or "" when 0 */
    function signedConst(val, decimals = 2) {
        const eps = Math.pow(10, -(decimals + 1));
        if (Math.abs(val) < eps) return '';
        return val > 0 ? `+ ${fmtDE(val, decimals)}` : `- ${fmtDE(-val, decimals)}`;
    }

    /** Formats leading coefficient before a variable (omits "1") */
    function leadCoef(val, decimals = 2) {
        if (Math.abs(val - 1) < 1e-9) return '';
        if (Math.abs(val + 1) < 1e-9) return '-';
        return fmtDE(val, decimals);
    }

    function nCr(n, k) {
        if (k < 0 || k > n) return 0;
        if (k === 0 || k === n) return 1;
        k = Math.min(k, n - k);
        let res = 1;
        for (let i = 1; i <= k; i++) {
            res = (res * (n - k + i)) / i;
        }
        return Math.round(res);
    }

    function binomP(n, p, k) {
        if (k < 0 || k > n || !Number.isInteger(k)) return 0;
        if (p <= 0) return k === 0 ? 1 : 0;
        if (p >= 1) return k === n ? 1 : 0;
        if (n <= 30) {
            return nCr(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
        }
        const logP =
            logFact(n) -
            logFact(k) -
            logFact(n - k) +
            k * Math.log(p) +
            (n - k) * Math.log(1 - p);
        return Math.exp(logP);
    }

    function binomCDF(n, p, k) {
        if (k < 0) return 0;
        if (k >= n) return 1;
        const limit = Math.floor(k);
        let sum = 0;
        for (let i = 0; i <= limit; i++) {
            sum += binomP(n, p, i);
        }
        return Math.min(1, Math.max(0, sum));
    }

    // Memoized KaTeX renderer (drastically speeds up repeated rendering)
    const katexCache = new Map();
    const MAX_CACHE_ENTRIES = 2000;

    function renderLatex(tex, displayMode) {
        const trimmed = tex.trim();
        const key = (displayMode ? 'D:' : 'I:') + trimmed;
        if (katexCache.has(key)) {
            return katexCache.get(key);
        }
        let rendered;
        try {
            const html = root.katex.renderToString(trimmed, {
                displayMode,
                throwOnError: false
            });
            rendered = displayMode ? `<div class="math-display">${html}</div>` : html;
        } catch (e) {
            rendered = displayMode ? `$$${tex}$$` : `$${tex}$`;
        }
        if (katexCache.size >= MAX_CACHE_ENTRIES) {
            katexCache.clear();
        }
        katexCache.set(key, rendered);
        return rendered;
    }

    function renderMathString(html) {
        if (typeof root.katex === 'undefined') return html;
        html = html.replace(/\$\$([\s\S]*?)\$\$/g, (_, tex) => renderLatex(tex, true));
        html = html.replace(/\$([^$\n]+?)\$/g, (_, tex) => renderLatex(tex, false));
        return html;
    }

    function showToast(msg) {
        const el = typeof document !== 'undefined' ? document.getElementById('toast') : null;
        if (!el) return;
        el.textContent = msg;
        el.classList.remove('hidden');
        clearTimeout(el._timer);
        el._timer = setTimeout(() => el.classList.add('hidden'), 2600);
    }

    /** Baut einen übersichtlichen, kleinschrittigen Lösungsblock */
    function solStep(title, steps, result = '') {
        const listHTML = steps && steps.length
            ? `<ul class="sol-steps-list">${steps.map(s => `<li>${s}</li>`).join('')}</ul>`
            : '';
        const resHTML = result ? `<div class="sol-result">${result}</div>` : '';
        return `<div class="sol-step"><div class="sol-step-title">${title}</div>${listHTML}${resHTML}</div>`;
    }

    MT.utils = {
        randInt,
        pick,
        pickFresh,
        shuffle,
        gcd,
        fracLatex,
        fmtDE,
        signedConst,
        leadCoef,
        nCr,
        binomP,
        binomCDF,
        renderMathString,
        showToast,
        solStep
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
