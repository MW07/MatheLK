/* ============================================================================
   SVG Diagram Generators (Baumdiagramm, Histogramm, Kumuliert, Skaterampe)
   Dark-Mode-Ready & Accessible
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});
    const { fmtDE, binomP, binomCDF } = MT.utils;

    function createTreeSVG({ a1, a2, pA1, pA2, b1, b2, pB1_A1, pB2_A1, pB1_A2, pB2_A2 }) {
        return `
        <div class="my-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 overflow-x-auto">
            <svg viewBox="0 0 420 200" role="img" aria-label="Zweistufiges Baumdiagramm" class="w-full max-w-md mx-auto h-auto text-slate-800 dark:text-slate-200">
                <!-- Root to Level 1 -->
                <line x1="30" y1="100" x2="170" y2="50" stroke="currentColor" stroke-width="2" opacity="0.6"/>
                <line x1="30" y1="100" x2="170" y2="150" stroke="currentColor" stroke-width="2" opacity="0.6"/>
                <!-- Level 1 to Level 2 -->
                <line x1="200" y1="50" x2="345" y2="25" stroke="currentColor" stroke-width="2" opacity="0.6"/>
                <line x1="200" y1="50" x2="345" y2="75" stroke="currentColor" stroke-width="2" opacity="0.6"/>
                <line x1="200" y1="150" x2="345" y2="125" stroke="currentColor" stroke-width="2" opacity="0.6"/>
                <line x1="200" y1="150" x2="345" y2="175" stroke="currentColor" stroke-width="2" opacity="0.6"/>
                <!-- Nodes -->
                <circle cx="30" cy="100" r="5" fill="#6366f1"/>
                <circle cx="185" cy="50" r="15" class="svg-node-primary" stroke-width="2"/>
                <text x="185" y="54" text-anchor="middle" font-size="12" font-weight="700" class="svg-node-primary-text">${a1}</text>
                <circle cx="185" cy="150" r="15" class="svg-node-primary" stroke-width="2"/>
                <text x="185" y="154" text-anchor="middle" font-size="12" font-weight="700" class="svg-node-primary-text">${a2}</text>

                <circle cx="360" cy="25" r="14" class="svg-node-secondary" stroke-width="2"/>
                <text x="360" y="29" text-anchor="middle" font-size="11" font-weight="700" class="svg-node-secondary-text">${b1}</text>
                <circle cx="360" cy="75" r="14" class="svg-node-secondary" stroke-width="2"/>
                <text x="360" y="79" text-anchor="middle" font-size="11" font-weight="700" class="svg-node-secondary-text">${b2}</text>
                <circle cx="360" cy="125" r="14" class="svg-node-secondary" stroke-width="2"/>
                <text x="360" y="129" text-anchor="middle" font-size="11" font-weight="700" class="svg-node-secondary-text">${b1}</text>
                <circle cx="360" cy="175" r="14" class="svg-node-secondary" stroke-width="2"/>
                <text x="360" y="179" text-anchor="middle" font-size="11" font-weight="700" class="svg-node-secondary-text">${b2}</text>

                <!-- Branch Labels -->
                <text x="95" y="64" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">${pA1}</text>
                <text x="95" y="144" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">${pA2}</text>
                <text x="272" y="30" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">${pB1_A1}</text>
                <text x="272" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">${pB2_A1}</text>
                <text x="272" y="130" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">${pB1_A2}</text>
                <text x="272" y="178" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">${pB2_A2}</text>
            </svg>
        </div>`;
    }

    function createHistogramSVG(n, p, title, maxKOverride = null) {
        const kMaxAxis = maxKOverride !== null ? maxKOverride : n;
        const w = 280, h = 152, padL = 32, padB = 24, padT = 18, padR = 10;
        const plotW = w - padL - padR;
        const plotH = h - padT - padB;
        const probs = [];
        let maxP = 0;
        for (let k = 0; k <= kMaxAxis; k++) {
            const pk = k <= n ? binomP(n, p, k) : 0;
            probs.push(pk);
            if (pk > maxP) maxP = pk;
        }
        const yMax = Math.max(0.15, Math.ceil(maxP * 20) / 20);
        const barW = plotW / (kMaxAxis + 1);
        let bars = '';
        for (let k = 0; k <= kMaxAxis; k++) {
            const bh = (probs[k] / yMax) * plotH;
            const x = padL + k * barW + 0.8;
            const y = padT + plotH - bh;
            if (bh > 0.3) {
                bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(1.5, barW - 1.6).toFixed(1)}" height="${bh.toFixed(1)}" rx="1.2" fill="#6366f1" opacity="0.88"/>`;
            }
        }
        const step = kMaxAxis <= 13 ? 1 : (kMaxAxis <= 25 ? 5 : 10);
        let ticks = '';
        for (let k = 0; k <= kMaxAxis; k += step) {
            const tx = padL + (k + 0.5) * barW;
            ticks += `<text x="${tx.toFixed(1)}" y="${h - 7}" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.78">${k}</text>`;
        }
        const midY = (padT + plotH / 2).toFixed(1);
        return `
        <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center">
            <div class="text-xs font-bold mb-1 text-slate-700 dark:text-slate-200">${title}</div>
            <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}" class="w-full h-auto text-slate-700 dark:text-slate-300">
                <line x1="${padL}" y1="${padT}" x2="${w - padR}" y2="${padT}" stroke="currentColor" stroke-width="0.6" stroke-dasharray="2,2" opacity="0.22"/>
                <line x1="${padL}" y1="${midY}" x2="${w - padR}" y2="${midY}" stroke="currentColor" stroke-width="0.6" stroke-dasharray="2,2" opacity="0.22"/>
                <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="currentColor" stroke-width="1" opacity="0.55"/>
                <line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="currentColor" stroke-width="1" opacity="0.55"/>
                <text x="${padL - 4}" y="${padT + 3}" text-anchor="end" font-size="8" fill="currentColor" opacity="0.72">${fmtDE(yMax, 2)}</text>
                <text x="${padL - 4}" y="${(padT + plotH / 2 + 3).toFixed(1)}" text-anchor="end" font-size="8" fill="currentColor" opacity="0.72">${fmtDE(yMax / 2, 2)}</text>
                <text x="${padL - 4}" y="${padT + plotH}" text-anchor="end" font-size="8" fill="currentColor" opacity="0.72">0</text>
                ${bars}
                ${ticks}
            </svg>
        </div>`;
    }

    function createCumulativeBarSVG(n, p, kStart, kEnd, title) {
        const w = 520, h = 212, padL = 44, padB = 30, padT = 22, padR = 18;
        const plotW = w - padL - padR;
        const plotH = h - padT - padB;
        const yMin = 0.72, yMax = 1.01;
        const count = kEnd - kStart + 1;
        const barW = plotW / count;
        let bars = '', ticks = '', grid = '';
        [0.75, 0.80, 0.85, 0.90, 0.95, 1.00].forEach(yv => {
            const y = padT + plotH - ((yv - yMin) / (yMax - yMin)) * plotH;
            const is95 = Math.abs(yv - 0.95) < 1e-6;
            grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="${is95 ? '#ef4444' : 'currentColor'}" stroke-width="${is95 ? '1.4' : '0.7'}" stroke-dasharray="${is95 ? '4,3' : '2,2'}" opacity="${is95 ? '0.85' : '0.28'}"/>`;
            grid += `<text x="${padL - 5}" y="${(y + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="${is95 ? '#ef4444' : 'currentColor'}" font-weight="${is95 ? '700' : '400'}" opacity="0.88">${fmtDE(yv, 2)}</text>`;
        });
        for (let k = kStart; k <= kEnd; k++) {
            const cdf = binomCDF(n, p, k);
            const x = padL + (k - kStart) * barW + 2;
            if (cdf > yMin) {
                const topY = padT + plotH - ((Math.min(cdf, yMax) - yMin) / (yMax - yMin)) * plotH;
                const bh = padT + plotH - topY;
                const above95 = cdf >= 0.95;
                bars += `<rect x="${x.toFixed(1)}" y="${topY.toFixed(1)}" width="${Math.max(4, barW - 4).toFixed(1)}" height="${bh.toFixed(1)}" rx="1.5" fill="${above95 ? '#6366f1' : '#94a3b8'}" stroke="${above95 ? '#4338ca' : '#475569'}" stroke-width="0.9" opacity="0.85"/>`;
            }
            const tx = padL + (k - kStart + 0.5) * barW;
            ticks += `<text x="${tx.toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.85">${k}</text>`;
        }
        return `
        <div class="my-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 overflow-x-auto">
            <div class="text-xs font-bold mb-1.5 text-center text-slate-700 dark:text-slate-200">${title}</div>
            <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}" class="w-full max-w-xl mx-auto h-auto text-slate-700 dark:text-slate-300">
                ${grid}
                <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="currentColor" stroke-width="1.2"/>
                <line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="currentColor" stroke-width="1.2"/>
                ${bars}
                ${ticks}
            </svg>
        </div>`;
    }

    function createRampSVG(L, H) {
        const w = 480, h = 175, padL = 44, padR = 20, padT = 22, padB = 30;
        const plotW = w - padL - padR;
        const plotH = h - padT - padB;
        const xMin = -1, xMax = L + 1.2;
        const yMin = -0.15 * H, yMax = 1.35 * H;
        const sx = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
        const sy = (y) => padT + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

        let curvePts = '';
        const steps = 40;
        for (let i = 0; i <= steps; i++) {
            const x = (L * i) / steps;
            const y = (-2 * H / Math.pow(L, 3)) * Math.pow(x, 3) + (3 * H / (L * L)) * x * x;
            curvePts += `${i === 0 ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)} `;
        }
        const fillPath = `${curvePts} L ${sx(L).toFixed(1)} ${sy(0).toFixed(1)} L ${sx(0).toFixed(1)} ${sy(0).toFixed(1)} Z`;

        return `
        <div class="my-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 overflow-x-auto">
            <div class="text-xs font-bold mb-1 text-center text-slate-700 dark:text-slate-200">Querschnitt der Skaterampe (Skizze, $x$ und $f(x)$ in m)</div>
            <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Querschnitt einer Skaterampe" class="w-full max-w-lg mx-auto h-auto text-slate-700 dark:text-slate-300">
                <!-- Axes -->
                <line x1="${padL}" y1="${sy(0).toFixed(1)}" x2="${w - padR}" y2="${sy(0).toFixed(1)}" stroke="currentColor" stroke-width="1" opacity="0.5"/>
                <line x1="${sx(0).toFixed(1)}" y1="${padT}" x2="${sx(0).toFixed(1)}" y2="${padT + plotH}" stroke="currentColor" stroke-width="1" opacity="0.5"/>
                <!-- Concrete fill -->
                <path d="${fillPath}" fill="#6366f1" opacity="0.18"/>
                <!-- Ground & Platform (Dark-Mode-Ready) -->
                <line x1="${sx(-0.9).toFixed(1)}" y1="${sy(0).toFixed(1)}" x2="${sx(0).toFixed(1)}" y2="${sy(0).toFixed(1)}" class="svg-ramp-ground" stroke-width="3" stroke-linecap="round"/>
                <line x1="${sx(L).toFixed(1)}" y1="${sy(H).toFixed(1)}" x2="${sx(L + 1.1).toFixed(1)}" y2="${sy(H).toFixed(1)}" class="svg-ramp-ground" stroke-width="3" stroke-linecap="round"/>
                <!-- Ramp curve -->
                <path d="${curvePts}" fill="none" class="svg-ramp-curve" stroke-width="3" stroke-linecap="round"/>
                <!-- Labels -->
                <text x="${sx(-0.5).toFixed(1)}" y="${(sy(0) - 8).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">Boden</text>
                <text x="${sx(L + 0.55).toFixed(1)}" y="${(sy(H) - 8).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">Plattform (${fmtDE(H, 1)} m)</text>
                <text x="${sx(0).toFixed(1)}" y="${(padT + plotH + 14).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="currentColor">0</text>
                <text x="${sx(L / 2).toFixed(1)}" y="${(padT + plotH + 14).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="currentColor">${fmtDE(L / 2, 1)}</text>
                <text x="${sx(L).toFixed(1)}" y="${(padT + plotH + 14).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="currentColor">${fmtDE(L, 1)} m</text>
                <text x="${(sx(0) - 6).toFixed(1)}" y="${(sy(H) + 3).toFixed(1)}" text-anchor="end" font-size="9.5" fill="currentColor">${fmtDE(H, 1)}</text>
            </svg>
        </div>`;
    }

    MT.diagrams = {
        createTreeSVG,
        createHistogramSVG,
        createCumulativeBarSVG,
        createRampSVG
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
