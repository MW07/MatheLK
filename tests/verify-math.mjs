/**
 * Automated Verification Suite for Mathe Q2 Klausur-Trainer
 * Run: node tests/verify-math.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const sandbox = {
    globalThis: null,
    window: null,
    Math,
    Number,
    String,
    Array,
    Object,
    Map,
    Set,
    RegExp,
    Error,
    console
};
sandbox.globalThis = sandbox;
sandbox.window = sandbox;
vm.createContext(sandbox);

const scripts = [
    'js/state.js',
    'js/math-utils.js',
    'js/data/formulas.js',
    'js/data/formelsammlung.js',
    'js/data/study-helpers.js',
    'js/diagrams.js',
    'js/generators/tasks-part-a.js',
    'js/generators/tasks-part-b.js',
    'js/generators/tasks-win.js',
    'js/generators/quiz.js'
];

for (const rel of scripts) {
    const code = fs.readFileSync(path.join(rootDir, rel), 'utf8');
    vm.runInContext(code, sandbox, { filename: rel });
}

const MT = sandbox.MatheTrainer;
const { binomP, binomCDF, fracLatex, fmtDE, signedConst, leadCoef, nCr } = MT.utils;

let passed = 0;
function test(name, fn) {
    fn();
    passed++;
    console.log(`  ✓ ${name}`);
}

function checkLatexDelimiters(text, contextLabel) {
    // Strip display math $$...$$ first, then check remaining $ count is even
    const withoutDisplay = text.replace(/\$\$[\s\S]*?\$\$/g, '');
    const dollarCount = (withoutDisplay.match(/\$/g) || []).length;
    assert.equal(
        dollarCount % 2,
        0,
        `Unbalanced inline $ delimiters (${dollarCount}) in ${contextLabel}`
    );
    assert.ok(!/undefined|NaN|Infinity/.test(text), `Invalid value (undefined/NaN/Infinity) in ${contextLabel}`);
    assert.ok(!/\$-0\$/.test(text), `Negative zero found in ${contextLabel}`);
}

console.log('\n1. Math Utilities');
test('fmtDE avoids negative zero and formats German decimals', () => {
    assert.equal(fmtDE(-0.00001, 2), '0');
    assert.equal(fmtDE(-0, 2), '0');
    assert.equal(fmtDE(3.5, 2), '3,5');
    assert.equal(fmtDE(3.14159, 2), '3,14');
});

test('fracLatex reduces fractions and normalizes signs', () => {
    assert.equal(fracLatex(4, 8), '\\frac{1}{2}');
    assert.equal(fracLatex(-4, 8), '-\\frac{1}{2}');
    assert.equal(fracLatex(4, -8), '-\\frac{1}{2}');
    assert.equal(fracLatex(6, 3), '2');
    assert.equal(fracLatex(0, 5), '0');
});

test('signedConst & leadCoef avoid + 0 and -1x', () => {
    assert.equal(signedConst(0, 0), '');
    assert.equal(signedConst(3, 0), '+ 3');
    assert.equal(signedConst(-2, 0), '- 2');
    assert.equal(leadCoef(1, 2), '');
    assert.equal(leadCoef(-1, 2), '-');
    assert.equal(leadCoef(-0.5, 2), '-0,5');
});

test('binomP & binomCDF handle small and large n without overflow', () => {
    assert.ok(Math.abs(binomP(4, 0.5, 2) - 0.375) < 1e-12);
    assert.ok(Math.abs(binomCDF(10, 0.5, 10) - 1) < 1e-12);
    // Large n=500 where direct nCr would lose precision or overflow for bigger n
    const largeP = binomP(500, 0.2, 100);
    assert.ok(Number.isFinite(largeP) && largeP > 0.04 && largeP < 0.05);
    assert.ok(Math.abs(binomCDF(200, 0.08, 200) - 1) < 1e-9);
});

test('Heiner Würfel thresholds match < 0.95 at k-1 and > 0.95 at k', () => {
    const cases = [
        { n: 120, p: 1 / 6, k: 27 },
        { n: 180, p: 1 / 6, k: 38 },
        { n: 60, p: 1 / 6, k: 15 },
        { n: 120, p: 1 / 4, k: 38 }
    ];
    for (const c of cases) {
        const fPrev = binomCDF(c.n, c.p, c.k - 1);
        const fAt = binomCDF(c.n, c.p, c.k);
        assert.ok(fPrev < 0.95, `Expected F(${c.k - 1}) < 0.95 for n=${c.n}, got ${fPrev}`);
        assert.ok(fAt >= 0.95, `Expected F(${c.k}) >= 0.95 for n=${c.n}, got ${fAt}`);
    }
});

console.log('\n2. All Task Generators (Aufgaben 1–8 × einfach/mittel/schwer × 40 runs)');
test('All 8 task generators produce valid tasks, formulas, and LaTeX', () => {
    const diffs = ['einfach', 'mittel', 'schwer'];
    for (const num of MT.ALL_TASK_NUMS) {
        for (const diff of diffs) {
            for (let run = 0; run < 40; run++) {
                const task = MT.TASK_GENERATORS[num](diff);
                const label = `Task ${num} (${diff}, run ${run})`;
                assert.equal(task.num, num);
                assert.ok(task.part === 'A' || task.part === 'B');
                assert.ok(task.points > 0);
                assert.ok(Array.isArray(task.formulas) && task.formulas.length > 0);
                for (const fid of task.formulas) {
                    assert.ok(MT.FORMULAS[fid], `Missing formula ID "${fid}" in ${label}`);
                }
                checkLatexDelimiters(task.prompt, `${label} prompt`);
                checkLatexDelimiters(task.solution, `${label} solution`);
                assert.ok(task.solution.includes('sol-step'), `Expected structured sol-step blocks in ${label}`);
                // Regression checks for previously fixed bugs:
                assert.ok(!/\+ 0\$/.test(task.solution), `Found "+ 0" in ${label}`);
                assert.ok(!/-1x\^/.test(task.prompt), `Found "-1x^" in ${label}`);
                assert.ok(!/3\{,\}33/.test(task.solution), `Found outdated 3,33 rounding in ${label}`);
            }
        }
    }
});

console.log('\n3. All 7 WIN Worksheet Generators (Original + 30 Variations each)');
test('All 7 WIN generators produce valid originals & variations', () => {
    for (const key of MT.WIN_TASK_KEYS) {
        // Original
        const orig = MT.WIN_GENERATORS[key](true);
        assert.equal(orig.isOriginal, true);
        for (const fid of orig.formulas) {
            assert.ok(MT.FORMULAS[fid], `Missing formula ID "${fid}" in ${key} original`);
        }
        checkLatexDelimiters(orig.prompt, `${key} original prompt`);
        checkLatexDelimiters(orig.solution, `${key} original solution`);
        assert.ok(orig.solution.includes('sol-step'), `Expected structured sol-step blocks in ${key} original`);

        // Variations
        for (let run = 0; run < 30; run++) {
            const vari = MT.WIN_GENERATORS[key](false);
            assert.equal(vari.isOriginal, false);
            checkLatexDelimiters(vari.prompt, `${key} variation ${run} prompt`);
            checkLatexDelimiters(vari.solution, `${key} variation ${run} solution`);
            if (key === 'win_binomvert') {
                // Variation should not hardcode "k = 6" when mu != 6
                assert.ok(!vari.solution.includes('n = 12, p = 0{,}5'), `Hardcoded original text leaked into ${key} variation`);
            }
        }
    }
});

console.log('\n4. Formula Knowledge Base & Formelsammlung');
test('All 20 formula definitions (incl. Nullstellen & whenToUse) have balanced LaTeX', () => {
    const entries = Object.values(MT.FORMULAS);
    assert.equal(entries.length, 20);
    assert.ok(MT.FORMULAS.nullstellen, 'Expected nullstellen formula entry');
    for (const f of entries) {
        assert.ok(f.whenToUse && f.whenToUse.length > 20, `Missing whenToUse for FORMULAS.${f.id}`);
        checkLatexDelimiters(f.whenToUse, `FORMULAS.${f.id}.whenToUse`);
        checkLatexDelimiters(`$$${f.formula}$$`, `FORMULAS.${f.id}.formula`);
        f.steps.forEach((s, i) => checkLatexDelimiters(s, `FORMULAS.${f.id}.steps[${i}]`));
        checkLatexDelimiters(f.example, `FORMULAS.${f.id}.example`);
        checkLatexDelimiters(f.tip, `FORMULAS.${f.id}.tip`);
    }
});

test('Official Formelsammlung HTML has balanced LaTeX', () => {
    checkLatexDelimiters(MT.FORMELSAMMLUNG_HTML, 'FORMELSAMMLUNG_HTML');
});

console.log('\n5. Study Helpers (Answer Checker, GeoGebra Guides, Operatoren & Fehlerfallen)');
test('Numeric answer extractor & evaluator handle decimals, fractions, percent and tolerance', () => {
    const { extractNumericTargets, evaluateUserAnswer } = MT.studyHelpers;

    const fracTargets = extractNumericTargets('Ergebnis: $\\frac{13}{25}$.');
    assert.equal(fracTargets.length, 1);
    assert.equal(evaluateUserAnswer('13/25', fracTargets).status, 'exact');
    assert.equal(evaluateUserAnswer('0,52', fracTargets).status, 'exact');
    assert.equal(evaluateUserAnswer('52%', fracTargets).status, 'exact');
    assert.equal(evaluateUserAnswer('0,50', fracTargets).status, 'near');
    assert.equal(evaluateUserAnswer('0,2', fracTargets).status, 'wrong');

    const pctTargets = extractNumericTargets('Ergebnis: ca. $1,55\\%$.');
    assert.equal(pctTargets.length, 1);
    assert.equal(evaluateUserAnswer('1,55%', pctTargets).status, 'exact');
    assert.equal(evaluateUserAnswer('1,55', pctTargets).status, 'exact');
    assert.equal(evaluateUserAnswer('0,0155', pctTargets).status, 'exact');

    const multiTargets = extractNumericTargets('Ergebnis: $\\mu = 7,5$ und $\\sigma \\approx 2,37$.');
    assert.equal(multiTargets.length, 2);
    assert.equal(evaluateUserAnswer('7,5; 2,37', multiTargets).status, 'exact');
    assert.equal(evaluateUserAnswer('7,5', multiTargets).status, 'partial');

    // Pure interpretation / function equation should be skipped (no false numeric inputs)
    assert.equal(extractNumericTargets('Deutung: Die Fläche beträgt rund $36\\text{ m}^2$.').length, 0);
    assert.equal(extractNumericTargets('Ergebnis: $f(x) = -x^2 + 9$.').length, 0);
    assert.equal(extractNumericTargets('Ergebnis: Nur <strong>Histogramm A</strong> passt zu $\\mu = 3$.').length, 0);
});

test('GeoGebra command helper covers Teil-B tasks and skips Teil-A tasks', () => {
    const { getGeoGebraCommandsForTask } = MT.studyHelpers;
    const taskA = MT.TASK_GENERATORS[1]('mittel');
    assert.equal(getGeoGebraCommandsForTask(taskA).length, 0);

    for (const num of [6, 7, 8]) {
        const taskB = MT.TASK_GENERATORS[num]('mittel');
        const cmds = getGeoGebraCommandsForTask(taskB);
        assert.ok(cmds.length >= 2, `Expected GeoGebra commands for Teil B task ${num}`);
    }
});

test('Operatoren & Fehlerfallen have balanced LaTeX and complete entries', () => {
    const { OPERATOREN, FEHLERFALLEN } = MT.studyHelpers;
    assert.ok(OPERATOREN.length >= 8);
    assert.ok(FEHLERFALLEN.length >= 10);
    OPERATOREN.forEach((o, i) => {
        checkLatexDelimiters(o.meaning, `OPERATOREN[${i}].meaning`);
        checkLatexDelimiters(o.example, `OPERATOREN[${i}].example`);
    });
    FEHLERFALLEN.forEach((f, i) => {
        checkLatexDelimiters(f.mistake, `FEHLERFALLEN[${i}].mistake`);
        checkLatexDelimiters(f.fix, `FEHLERFALLEN[${i}].fix`);
    });
});

test('All 16 mental-math quiz generators produce 4 unique options and valid LaTeX', () => {
    const allGens = [...MT.quizGen.ANALYSIS_GENERATORS, ...MT.quizGen.STOCHASTIK_GENERATORS];
    assert.equal(allGens.length, 16);
    allGens.forEach((gen, gIdx) => {
        for (let run = 0; run < 40; run++) {
            const q = gen();
            const label = `QuizGen[${gIdx}] (${q.topic}, run ${run})`;
            assert.ok(q.category === 'Analysis' || q.category === 'Stochastik', `Invalid category in ${label}`);
            assert.equal(q.options.length, 4, `Expected 4 options in ${label}`);
            assert.equal(new Set(q.options).size, 4, `Duplicate options in ${label}: ${q.options.join(' | ')}`);
            assert.ok(q.correctIndex >= 0 && q.correctIndex < 4, `Invalid correctIndex in ${label}`);
            if (q.formulaId) {
                assert.ok(MT.FORMULAS[q.formulaId], `Missing formulaId ${q.formulaId} in ${label}`);
            }
            checkLatexDelimiters(q.prompt, `${label} prompt`);
            q.options.forEach((opt, oi) => checkLatexDelimiters(opt, `${label} option[${oi}]`));
            checkLatexDelimiters(q.explanation, `${label} explanation`);
        }
    });
    const round = MT.quizGen.generateQuizRound('all', 15);
    assert.equal(round.length, 15);
});

console.log('\n6. DOM IDs & Event Handler Integrity');
test('All inline HTML event handlers exist in js/app.js and all static DOM IDs exist', () => {
    const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
    const allJsFiles = [
        'js/state.js', 'js/math-utils.js', 'js/data/formulas.js', 'js/data/formelsammlung.js',
        'js/data/study-helpers.js', 'js/diagrams.js', 'js/generators/tasks-part-a.js',
        'js/generators/tasks-part-b.js', 'js/generators/tasks-win.js', 'js/generators/quiz.js',
        'js/ui/cards.js', 'js/ui/practice.js', 'js/ui/win.js', 'js/ui/exam.js',
        'js/ui/quiz.js', 'js/ui/formulas-ui.js', 'js/ui/panels.js', 'js/app.js'
    ];
    const allJs = allJsFiles.map(f => fs.readFileSync(path.join(rootDir, f), 'utf8')).join('\n');
    const allSources = html + '\n' + allJs;
    const appJs = fs.readFileSync(path.join(rootDir, 'js/app.js'), 'utf8');

    const handlerMatches = [...allSources.matchAll(/on(?:click|input|change)="([^"]+)"/g)].map(m => m[1]);
    const fnNames = new Set();
    for (const h of handlerMatches) {
        const withoutStrings = h.replace(/'[^']*'/g, '');
        for (const m of withoutStrings.matchAll(/\b([a-zA-Z_]\w*)\s*\(/g)) {
            if (!['if', 'window', 'document', 'print', 'getElementById'].includes(m[1])) {
                fnNames.add(m[1]);
            }
        }
    }
    const missingHandlers = [...fnNames].filter(fn => !appJs.includes(fn));
    assert.deepEqual(missingHandlers, [], `Missing global handlers: ${missingHandlers.join(', ')}`);

    const idCalls = [...allJs.matchAll(/getElementById\('([^']+)'\)/g)].map(m => m[1]);
    const missingIds = [...new Set(idCalls)].filter(id => !allSources.includes(`id="${id}"`));
    assert.deepEqual(missingIds, [], `Missing DOM IDs: ${missingIds.join(', ')}`);
});

console.log(`\nAll ${passed} test suites passed successfully!\n`);
