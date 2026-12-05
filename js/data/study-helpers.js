/* ============================================================================
   Study Helpers: GeoGebra Command Guides, Numeric Answer Checker,
   Operatoren & Typische Fehlerfallen (Q2 Analysis & Stochastik)
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});

    /* ------------------------------------------------------------------------
       1. GEOGEBRA COMMAND GUIDES (mapped by formula ID for Teil-B tasks)
       ------------------------------------------------------------------------ */
    const GEOGEBRA_COMMANDS = {
        rekonstruktion: [
            {
                label: 'Funktion allgemein definieren',
                cmd: 'f(x) := a*x^3 + b*x^2 + c*x + d',
                note: 'Mit := definieren (Grad je nach Aufgabe anpassen, z. B. ax^2 + bx + c).'
            },
            {
                label: 'LGS automatisch lösen (CAS)',
                cmd: 'Löse({f(0)=0, f(2)=4, f\'(2)=0, f\'\'(1)=0}, {a, b, c, d})',
                note: 'Bedingungen aus dem Text als Gleichungsliste in { ... } eintragen.'
            }
        ],
        gerade_zwei_punkte: [
            {
                label: 'Gerade durch zwei Punkte',
                cmd: 'Gerade((x1, y1), (x2, y2))',
                note: 'Gibt direkt die Funktionsgleichung der Sekante/Geraden aus.'
            }
        ],
        schnittpunkte: [
            {
                label: 'Schnittpunkte bestimmen',
                cmd: 'Schneide(f, g)',
                note: 'Alternativ im CAS exakt: Löse(f(x) = g(x), x).'
            }
        ],
        optimierung: [
            {
                label: 'Zielfunktion & Maximum finden',
                cmd: 'A(u) := u * f(u)',
                note: 'Danach Extremum(A) oder im CAS Löse(A\'(u) = 0, u) ausführen.'
            },
            {
                label: 'Extremstellen berechnen',
                cmd: 'Löse(A\'(u) = 0, u)',
                note: 'Anschließend A\'\'(u) < 0 und Randwerte des Intervalls prüfen!'
            }
        ],
        nullstellen: [
            {
                label: 'Nullstellen berechnen',
                cmd: 'Nullstelle(f)',
                note: 'Bei gebrochenen oder komplizierten Termen im CAS: Löse(f(x) = 0, x).'
            }
        ],
        steigung_tangente: [
            {
                label: 'Tangente an Stelle x0',
                cmd: 'Tangente(x0, f)',
                note: 'Gibt die komplette Geradengleichung t(x) = m·x + b aus.'
            },
            {
                label: 'Steigungswinkel in Grad',
                cmd: 'atan(f\'(x0)) * 180 / pi',
                note: 'Achtung: GeoGebra rechnet atan im Bogenmaß – mit 180/pi in Grad umrechnen.'
            },
            {
                label: 'Hoch- & Tiefpunkte / Wendepunkte',
                cmd: 'Extremum(f) / Wendepunkt(f)',
                note: 'Rechnerisch immer zusätzlich f\'(x) = 0 bzw. f\'\'(x) = 0 nachweisen.'
            }
        ],
        abstand_punkte: [
            {
                label: 'Abstand zweier Punkte',
                cmd: 'Abstand((x1, y1), (x2, y2))',
                note: 'Entspricht √((x2 - x1)² + (y2 - y1)²).'
            }
        ],
        flaecheninhalt_integral: [
            {
                label: 'Bestimmtes Integral',
                cmd: 'Integral(f, a, b)',
                note: 'Vorher Nullstellen prüfen! Bei Vorzeichenwechsel abschnittsweise mit |...| rechnen.'
            }
        ],
        flaeche_zwei_funktionen: [
            {
                label: 'Fläche zwischen zwei Graphen',
                cmd: 'IntegralZwischen(f, g, a, b)',
                note: 'An Schnittstellen aufteilen oder Integral(abs(f(x) - g(x)), a, b) nutzen.'
            }
        ],
        integral_interpretieren: [
            {
                label: 'Bestimmtes Integral prüfen',
                cmd: 'Integral(f, a, b)',
                note: 'Für die Deutung: Einheit = (Einheit von f(x)) · (Einheit von x).'
            }
        ],
        bernoulli_klein: [
            {
                label: 'Einzelwahrscheinlichkeit P(X = k)',
                cmd: 'Binomial(n, p, k, false)',
                note: 'false = genau k Treffer. Binomialkoeffizient allein: nCr(n, k).'
            }
        ],
        kumulative_wsk: [
            {
                label: 'Höchstens k Treffer: P(X ≤ k)',
                cmd: 'Binomial(n, p, k, true)',
                note: 'true = kumuliert von 0 bis einschließlich k.'
            },
            {
                label: 'Mindestens k Treffer: P(X ≥ k)',
                cmd: '1 - Binomial(n, p, k - 1, true)',
                note: 'Wichtig: k - 1 verwenden, damit k selbst mitgezählt wird!'
            },
            {
                label: 'Intervall: P(a ≤ X ≤ b)',
                cmd: 'Binomial(n, p, b, true) - Binomial(n, p, a - 1, true)',
                note: 'Obere Grenze b minus (untere Grenze minus 1).'
            }
        ],
        drei_mal_mindestens: [
            {
                label: '3×-Mindestens direkt lösen',
                cmd: 'NLöse(1 - (1 - p)^n = 0.95, n)',
                note: 'Ergebnis immer auf die nächste ganze Zahl AUFrunden!'
            },
            {
                label: 'Allgemein (k Treffer) durch Probieren',
                cmd: '1 - Binomial(n, p, k - 1, true)',
                note: 'n schrittweise erhöhen, bis der Wert erstmals ≥ Zielwahrscheinlichkeit ist.'
            }
        ],
        mu_sigma_bernoulli: [
            {
                label: 'Wahrscheinlichkeitsrechner / Histogramm',
                cmd: 'Binomial(n, p)',
                note: 'Zeigt im Grafikfenster das Histogramm; μ = n*p und σ = sqrt(n*p*(1-p)).'
            }
        ],
        erwartungswert_tabelle: [
            {
                label: 'Erwartungswert & Standardabweichung',
                cmd: 'Mittelwert({x1, x2, x3}, {p1, p2, p3})',
                note: 'Standardabweichung analog mit SD({x1, x2, x3}, {p1, p2, p3}).'
            }
        ],
        bedingte_schnitt_wsk: [
            {
                label: 'Bedingte Wahrscheinlichkeit',
                cmd: 'P_A_B = P_AnB / P_A',
                note: 'Vierfeldertafel als Bruch oder Dezimalzahl direkt im Eingabefeld prüfen.'
            }
        ]
    };

    /** Liefert deduplizierte GeoGebra-Befehle passend zu den Formeln einer Teil-B-Aufgabe */
    function getGeoGebraCommandsForTask(task) {
        if (!task || task.part !== 'B') return [];
        const formulas = Array.isArray(task.formulas) ? task.formulas : [];
        const seen = new Set();
        const result = [];
        formulas.forEach(fid => {
            const list = GEOGEBRA_COMMANDS[fid];
            if (!list) return;
            list.forEach(item => {
                if (!seen.has(item.cmd)) {
                    seen.add(item.cmd);
                    result.push(item);
                }
            });
        });
        return result;
    }

    /* ------------------------------------------------------------------------
       2. NUMERIC ANSWER EXTRACTOR & CHECKER (Feature 4)
       ------------------------------------------------------------------------ */
    /**
     * Parst eine Nutzereingabe (z. B. "0,8", "-0.5", "13/25", "1,55%", "7,5; 2,37")
     * in eine Liste von { val, hasPercent }.
     */
    function parseUserInputValues(raw) {
        if (!raw || typeof raw !== 'string') return [];
        const cleaned = raw
            .replace(/\s*(FE|LE|BE|€|EUR|m²|m³|m2|m3|m|cm|km|Punkte|Versuche|Buchungen|Fahrräder|°|Grad)\s*/gi, ' ')
            .trim();
        if (!cleaned) return [];

        const parts = cleaned.split(/[;|]+/).map(s => s.trim()).filter(Boolean);
        const parsed = [];

        for (const part of parts) {
            // Optional "x = 2" oder "a = 3" Prefix entfernen
            const withoutPrefix = part.replace(/^[a-zA-Zαβγμσ_0-9]+\s*[=≈]\s*/, '').trim();
            const hasPercent = withoutPrefix.includes('%');
            const norm = withoutPrefix
                .replace(/%/g, '')
                .replace(/−/g, '-')
                .replace(/\s+/g, '')
                .replace(/,/g, '.');

            // Bruch a/b unterstützen
            const fracMatch = norm.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
            if (fracMatch) {
                const num = parseFloat(fracMatch[1]);
                const den = parseFloat(fracMatch[2]);
                if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
                    parsed.push({ val: num / den, hasPercent });
                    continue;
                }
            }

            if (/^-?\d+(?:\.\d+)?$/.test(norm)) {
                const v = parseFloat(norm);
                if (Number.isFinite(v)) {
                    parsed.push({ val: v, hasPercent });
                }
            }
        }
        return parsed;
    }

    /**
     * Extrahiert prüfbare numerische Zielwerte aus dem Roh-HTML von <div class="sol-result">.
     * Gibt [] zurück für reine Textdeutungen, Multiple-Choice oder reine Funktionsgleichungen.
     */
    function extractNumericTargets(rawResultHTML) {
        if (!rawResultHTML) return [];
        const plain = rawResultHTML.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

        // Reine Text-Deutungen / Multiple-Choice / reine Begründungen überspringen
        if (/^(Deutung|Fazit|Da\s|Das\s+Spiel|Eine\s+quadratische)/i.test(plain)) return [];
        if (/(Histogramm\s+[A-Z]|Abbildung\s+\d|Diagramm\s*\([a-z]\)|Maschine\s+[AB]|stochastisch\s+(un)?abhängig|Betreiber|Spieler|keine\s+weiteren|nicht\s+alle\s+vier)/i.test(plain)) {
            return [];
        }

        // Reine Funktionsgleichungen ohne separaten Skalarwert (z. B. f(x)=..., F(x)=..., g(x)=..., t(x)=...) überspringen
        const hasStandaloneScalar = /(?:Nullstellen|Schnittpunkte|Spannweite|Fläche|Betonvolumen|Steigung|Abstand|Einsatz|Gesamtgewinn|Faktor|Versuche|Buchungen|Fahrräder|Einzelpaarungen|Gruppen|Tippscheine|Paare|\\alpha|u\s*[=≈]|A_\{?\\max\}?|d_\{?\\max\}?|d\()/i.test(plain);
        if (/^[A-Za-z\s:()]*\$[fFgGtT]\(x\)\s*=/.test(plain) && !hasStandaloneScalar) {
            return [];
        }

        // Relevante Bereinigungen für präzise Zahl-Extraktion:
        let work = plain;
        // Funktionsgleichungs-Teile (f(x)=..., F(x)=..., g(x)=..., t(x)=..., Y = 2X - 1) entfernen, wenn andere Skalarwerte folgen
        work = work.replace(/[fFgGtT]\(x\)\s*=[^$;]+(?=\$|\s*;|\s+und\s+)/g, ' ');
        work = work.replace(/\(also\s+\$?Y\s*=[^)]+\)/g, ' ');
        // Komplettes Integral links vom Gleichheitszeichen entfernen: \int_a^b (...) dx =
        work = work.replace(/\\int[^=]*?\\,?d[a-z]\s*=/g, ' ');
        work = work.replace(/\\big\[[\s\S]*?\\big\]_\{?[^}\s^]+\}?\^\{?[^}\s]+\}?/g, ' ');
        // Ungleichungen wie E(G) < 0, E(X) > 0, E(G) = 0 in Klammern entfernen
        work = work.replace(/\(\s*\$?E\([A-Z]\)\s*[<>!=]+\s*0\$?\s*\)/g, ' ');
        work = work.replace(/P\([^)]*\)/g, ' ');
        work = work.replace(/\\binom\{[^}]*\}\{[^}]*\}/g, ' ');
        // Punktkoordinaten wie S(0 \mid 2), H(4 \mid 4), H_{1,2}(\pm\sqrt{6} \mid 3,8) entfernen
        work = work.replace(/[A-Za-z](?:_\{?[0-9,]+\}?)?\([^)]*\\mid[^)]*\)/g, ' ');
        work = work.replace(/x_\{?[0-9,]+\}?/g, ' ');
        work = work.replace(/\\text\{[^}]*\}/g, ' ');
        work = work.replace(/\\operatorname\{[^}]*\}/g, ' ');
        work = work.replace(/\^\{?[0-9]+\}?/g, ' ');
        work = work.replace(/\^\\circ/g, ' ');
        work = work.replace(/_\{?[a-zA-Z0-9,]+\}?/g, ' ');
        // Intervalle wie [-2; 2], [0; 4] und Stufen-/Quadranten-Nummern entfernen
        work = work.replace(/\[[^\]\n]*;[^\]\n]*\]/g, ' ');
        work = work.replace(/\b\d+\.\s*(?:Stufe|Pfad|Zug|Quadrant|Ableitung|Ordnung)\b/gi, ' ');
        // Auch 3er-Gruppen, 2er-Gruppen, "zu (2):", "zu (3):" entfernen
        work = work.replace(/\b\d+er-/gi, ' ');
        work = work.replace(/zu\s*\(\d+\)\s*:/gi, ' ');

        const targets = [];
        const addTarget = (val, isPercent, rawLabel) => {
            if (!Number.isFinite(val)) return;
            // Duplikate vermeiden (z. B. 4/5 = 0,8 oder 0,3238 ≈ 32,4%)
            const existingIdx = targets.findIndex(t => {
                if (t.isPercent === isPercent && Math.abs(t.val - val) < 1e-4) return true;
                if (!t.isPercent && isPercent && Math.abs(t.val * 100 - val) <= Math.max(0.15, Math.abs(val) * 0.015)) return true;
                if (t.isPercent && !isPercent && Math.abs(t.val - val * 100) <= Math.max(0.15, Math.abs(t.val) * 0.015)) return true;
                return false;
            });
            if (existingIdx !== -1) {
                // Prozent-Darstellung bevorzugen, da sie beide Formen (Dezimal + %) akzeptiert
                if (isPercent && !targets[existingIdx].isPercent) {
                    targets[existingIdx] = { val, isPercent, display: rawLabel };
                }
                return;
            }
            targets.push({ val, isPercent, display: rawLabel });
        };

        // Wenn "= |-32| = 32" vorkommt, das innere |-32| entfernen damit nur 32 bleibt
        work = work.replace(/\\left\|[^|]*\\right\|/g, ' ');
        // Wenn "= 64 - 0 = 64" vorkommt, den Rechenschritt vor dem letzten "=" überspringen
        work = work.replace(/=\s*-?\d+(?:[.,]\d+)?\s*[+-]\s*\d+(?:[.,]\d+)?\s*=/g, '=');

        // 1) Brüche \frac{a}{b} (ggf. mit Minus davor)
        const fracRe = /(-?)\s*\\frac\{(-?\d+(?:[.,]\d+)?)\}\{(-?\d+(?:[.,]\d+)?)\}/g;
        let m;
        while ((m = fracRe.exec(work)) !== null) {
            const sign = m[1] === '-' ? -1 : 1;
            const num = parseFloat(m[2].replace(',', '.'));
            const den = parseFloat(m[3].replace(',', '.'));
            if (den !== 0) {
                addTarget(sign * (num / den), false, `${m[1]}${m[2]}/${m[3]}`);
            }
        }
        work = work.replace(fracRe, ' ');

        // 2) Zahlen (Dezimal / Ganzzahl, optional mit %)
        const numRe = /(-?\d+(?:,\d+|\.\d+)?)(\s*\\%|\s*%)?/g;
        while ((m = numRe.exec(work)) !== null) {
            const rawNum = m[1];
            const isPct = Boolean(m[2]);
            const val = parseFloat(rawNum.replace(',', '.'));
            addTarget(val, isPct, rawNum + (isPct ? '%' : ''));
        }

        // Maximal 3 Zielwerte pro Teilaufgabe
        if (targets.length === 0 || targets.length > 3) return [];
        return targets;
    }

    /** Vergleicht einen einzelnen Eingabewert mit einem Zielwert */
    function matchSingleValue(inputObj, targetObj) {
        const candidates = [inputObj.val];
        // Wenn Ziel in % angegeben (z. B. 1,55%): sowohl 1,55 als auch 0,0155 akzeptieren!
        if (targetObj.isPercent) {
            if (!inputObj.hasPercent && Math.abs(inputObj.val) <= 1.0001 && Math.abs(targetObj.val) > 1) {
                candidates.push(inputObj.val * 100);
            }
        } else if (inputObj.hasPercent && Math.abs(targetObj.val) <= 1.0001) {
            // Wenn Ziel eine Wahrscheinlichkeit wie 0,4 ist und Nutzer "40%" eingibt
            candidates.push(inputObj.val / 100);
        }

        const t = targetObj.val;
        const absT = Math.abs(t);
        const exactTol = Number.isInteger(t) && !targetObj.isPercent
            ? 0.005
            : Math.max(0.015, absT * 0.015);
        const nearTol = Math.max(0.08, absT * 0.05);

        let best = 'wrong';
        for (const c of candidates) {
            const diff = Math.abs(c - t);
            if (diff <= exactTol) return 'exact';
            if (diff <= nearTol) best = 'near';
        }
        return best;
    }

    /**
     * Prüft Nutzereingabe gegen eine Liste von Zielwerten.
     * Gibt { status: 'empty'|'invalid'|'exact'|'partial'|'near'|'wrong', message } zurück.
     */
    function evaluateUserAnswer(rawInput, targets) {
        if (!rawInput || !rawInput.trim()) {
            return { status: 'empty', message: '' };
        }
        const inputs = parseUserInputValues(rawInput);
        if (inputs.length === 0) {
            return {
                status: 'invalid',
                message: 'Bitte eine Zahl, einen Bruch (z. B. 3/8) oder Prozentwert eingeben.'
            };
        }

        const matchedTargetIdx = new Set();
        let hasNear = false;

        inputs.forEach(inp => {
            let matched = false;
            for (let i = 0; i < targets.length; i++) {
                if (matchedTargetIdx.has(i)) continue;
                const res = matchSingleValue(inp, targets[i]);
                if (res === 'exact') {
                    matchedTargetIdx.add(i);
                    matched = true;
                    break;
                }
            }
            if (!matched) {
                for (let i = 0; i < targets.length; i++) {
                    if (matchedTargetIdx.has(i)) continue;
                    if (matchSingleValue(inp, targets[i]) === 'near') {
                        hasNear = true;
                        break;
                    }
                }
            }
        });

        if (matchedTargetIdx.size === targets.length && inputs.length === targets.length) {
            return {
                status: 'exact',
                message: targets.length > 1 ? 'Alle Werte richtig!' : 'Richtig!'
            };
        }
        if (matchedTargetIdx.size > 0) {
            const remaining = targets.length - matchedTargetIdx.size;
            if (remaining === 0) {
                return { status: 'exact', message: 'Richtig!' };
            }
            return {
                status: 'partial',
                message: `Stimmt! (In dieser Teilaufgabe gibt es noch ${remaining} weiteren Zahlenwert – bei Bedarf mit „;“ trennen.)`
            };
        }
        if (hasNear) {
            return {
                status: 'near',
                message: 'Knapp daneben – Rundung, Vorzeichen oder Zwischenschritt prüfen.'
            };
        }
        return {
            status: 'wrong',
            message: 'Noch nicht ganz – nutze den Tipp oder prüfe den Rechenweg.'
        };
    }

    /* ------------------------------------------------------------------------
       3. KLAUSUR-OPERATOREN & TYPISCHE FEHLERFALLEN (Feature 7)
       ------------------------------------------------------------------------ */
    const OPERATOREN = [
        {
            op: 'Angeben / Nennen',
            afb: 'I',
            meaning: 'Ergebnis oder Eigenschaft ohne Rechenweg und ohne Begründung direkt hinschreiben.',
            example: '„Gib eine Stammfunktion $F$ an“ → $F(x) = x^3 + 2x$ reicht aus.'
        },
        {
            op: 'Berechnen',
            afb: 'I–II',
            meaning: 'Vollständiger, nachvollziehbarer Rechenweg von Hand (Ansatz → Umformungen → Ergebnis). Auch in Teil B nicht nur GTR-Ergebnis!',
            example: '„Berechne die Nullstellen“ → Gleichung $f(x)=0$ lösen und alle Schritte zeigen.'
        },
        {
            op: 'Bestimmen / Ermitteln',
            afb: 'II',
            meaning: 'Lösungsweg frei wählbar (in Teil B auch mit GTR/GeoGebra), aber Ansatz, verwendete Gleichung und Ergebnis müssen dokumentiert werden.',
            example: '„Bestimme $P(X \\ge 10)$“ → $P(X \\ge 10) = 1 - P(X \\le 9) \\approx 0,42$ angeben.'
        },
        {
            op: 'Zeigen / Nachweisen',
            afb: 'II–III',
            meaning: 'Lückenlose mathematische Herleitung oder Überprüfung aller notwendigen und hinreichenden Bedingungen.',
            example: '„Zeige, dass $H(2 \\mid 4)$ ein Hochpunkt ist“ → $f(2)=4$, $f\'(2)=0$ und $f\'\'(2) < 0$ nachweisen.'
        },
        {
            op: 'Begründen',
            afb: 'II–III',
            meaning: 'Mathematische Argumentation mit Fachbegriffen, Sätzen oder Rechnungen (kein reines „sieht man im Graphen“).',
            example: '„Begründe, warum genau eine Nullstelle existiert“ → Streng monoton + Vorzeichenwechsel.'
        },
        {
            op: 'Untersuchen',
            afb: 'II–III',
            meaning: 'Eigenschaften systematisch nach festgelegten Kriterien prüfen (z. B. Symmetrie, Monotonie, stochastische Unabhängigkeit).',
            example: 'Unabhängigkeit: Prüfen, ob $P(A \\cap B) = P(A) \\cdot P(B)$ gilt.'
        },
        {
            op: 'Entscheiden',
            afb: 'II',
            meaning: 'Klare Ja/Nein-Festlegung treffen — in Mathe-Klausuren fast immer mit kurzer rechnerischer oder fachlicher Begründung.',
            example: '„Entscheide, ob das Spiel fair ist“ → $E(G) \\ne 0 \\implies$ nicht fair.'
        },
        {
            op: 'Interpretieren / Deuten',
            afb: 'II–III',
            meaning: 'Mathematisches Ergebnis in den konkreten Sachzusammenhang übersetzen: mit Bezugsgröße, Zeit/Ort und korrekter Einheit.',
            example: '$\\int_0^5 f(t)\\,dt = 18$ → „In den ersten 5 Stunden fließen insgesamt 18 Liter zu.“'
        }
    ];

    const FEHLERFALLEN = [
        {
            category: 'Stochastik',
            mistake: '$P(X \\ge k) = 1 - P(X \\le k)$ gerechnet',
            fix: 'Immer um 1 verschieben: $P(X \\ge k) = 1 - P(X \\le k - 1)$, sonst fehlt der Fall $X = k$.'
        },
        {
            category: 'Analysis',
            mistake: 'Bei Extrema nur $f\'(x) = 0$ geprüft',
            fix: 'Immer die hinreichende Bedingung ($f\'\'(x_0) \\ne 0$ oder Vorzeichenwechsel von $f\'$) und den $y$-Wert angeben.'
        },
        {
            category: 'Analysis',
            mistake: 'Flächeninhalt über eine Nullstelle hinweg in einem Integral berechnet',
            fix: 'Nullstellen im Intervall zuerst bestimmen, abschnittsweise integrieren und Beträge addieren: $A = |I_1| + |I_2|$.'
        },
        {
            category: 'Stochastik',
            mistake: 'Bedingte Wsk. $P_A(B)$ mit Schnittwsk. $P(A \\cap B)$ verwechselt',
            fix: '„… und …“ = Schnitt $P(A \\cap B)$ (Innenfeld). „Unter den A …“ = bedingt $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$.'
        },
        {
            category: 'Stochastik',
            mistake: 'Bei 3×-Mindestens normal gerundet (z. B. $n \\ge 12,1 \\to 12$)',
            fix: 'Mindestanzahl $n$ immer auf die nächste ganze Zahl **aufrunden** ($n \\ge 12,1 \\implies n = 13$).'
        },
        {
            category: 'Allgemein',
            mistake: 'Antwortsatz oder Einheit weggelassen',
            fix: 'Bei jeder Sachaufgabe einen kurzen Antwortsatz mit konkretem Wert, Einheit (€, m², %, Stunden) und Bezug schreiben.'
        },
        {
            category: 'Analysis',
            mistake: 'Bei Optimierung nur lokales Maximum berechnet, Randwerte ignoriert',
            fix: 'Definitionsbereich $u \\in (a; b)$ angeben und kurz prüfen, ob an den Rändern größere Werte auftreten.'
        },
        {
            category: 'Allgemein',
            mistake: 'In Teil B nur das GTR-Ergebnis ohne Ansatz notiert',
            fix: 'Immer den mathematischen Ansatz (z. B. $f(x) = g(x)$, $X \\sim B(n; p)$) und die Eingabeidee knapp aufschreiben.'
        },
        {
            category: 'Stochastik',
            mistake: 'Varianz $\\operatorname{Var}(X)$ und Standardabweichung $\\sigma$ verwechselt',
            fix: 'Merke: $\\sigma = \\sqrt{\\operatorname{Var}(X)}$. Nur $\\sigma$ hat dieselbe Einheit wie die Zufallsgröße $X$.'
        },
        {
            category: 'Analysis',
            mistake: 'Beim Ausklammern die Lösung $x = 0$ vergessen',
            fix: 'Bei $x(\\dots) = 0$ sofort den Satz vom Nullprodukt notieren: $x_1 = 0$ oder $(\\dots) = 0$.'
        }
    ];

    MT.studyHelpers = {
        GEOGEBRA_COMMANDS,
        getGeoGebraCommandsForTask,
        parseUserInputValues,
        extractNumericTargets,
        evaluateUserAnswer,
        OPERATOREN,
        FEHLERFALLEN
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);
