/* ============================================================================
   Offizielle Formelsammlung (abitur.nrw, ab Abitur 2026) – Editorial Theme
   ============================================================================ */
(function (root) {
    'use strict';

    const MT = (root.MatheTrainer = root.MatheTrainer || {});

    MT.FORMELSAMMLUNG_HTML = `
        <div class="ui-subtle p-3 rounded-lg text-[11px] ui-ink-secondary">
            <strong class="ui-ink-primary">abitur.nrw – Dokument mit mathematischen Formeln</strong> (ab Abitur 2026). Bezeichnungen werden im Allgemeinen nicht erklärt und Voraussetzungen nicht genannt.
        </div>

        <!-- 1 GRUNDLAGEN -->
        <div id="fs-sec-1" class="fs-section space-y-2.5 scroll-mt-4">
            <h3 class="text-xs font-semibold uppercase tracking-wider ui-ink-muted border-b pb-1" style="border-color: var(--border-hairline);">1 Grundlagen</h3>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1.5" data-tags="ähnlichkeit dreieck winkel seitenverhältnis">
                <h4 class="font-semibold ui-ink-primary">Ähnlichkeit zweier Dreiecke</h4>
                <p class="ui-ink-secondary">Die folgenden Aussagen zu zwei Dreiecken sind äquivalent:</p>
                <ul class="list-disc list-inside space-y-0.5 ui-ink-secondary">
                    <li>Die Dreiecke sind ähnlich.</li>
                    <li>Die Größen der Winkel des einen Dreiecks stimmen mit den Größen der Winkel des anderen Dreiecks überein.</li>
                    <li>Die Verhältnisse der Seitenlängen des einen Dreiecks stimmen mit den Verhältnissen der Seitenlängen des anderen Dreiecks überein.</li>
                </ul>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1" data-tags="binomische formeln">
                <h4 class="font-semibold ui-ink-primary">Binomische Formeln</h4>
                <p>$a^2 + 2ab + b^2 = (a + b)^2$</p>
                <p>$a^2 - 2ab + b^2 = (a - b)^2$</p>
                <p>$a^2 - b^2 = (a + b) \\cdot (a - b)$</p>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-2" data-tags="maße figuren fläche umfang dreieck parallelogramm raute trapez drachenviereck kreis">
                <h4 class="font-semibold ui-ink-primary">Maße von Figuren</h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    <div class="ui-surface p-2 rounded-md"><strong>Dreieck:</strong> $A = \\frac{1}{2} \\cdot g \\cdot h$</div>
                    <div class="ui-surface p-2 rounded-md"><strong>Parallelogramm¹:</strong> $A = g \\cdot h$</div>
                    <div class="ui-surface p-2 rounded-md"><strong>Trapez:</strong> $A = \\frac{1}{2} \\cdot (a + c) \\cdot h$</div>
                    <div class="ui-surface p-2 rounded-md"><strong>Drachenviereck:</strong> $A = \\frac{1}{2} \\cdot e \\cdot f$</div>
                    <div class="ui-surface p-2 rounded-md sm:col-span-2"><strong>Kreis:</strong> $A = \\pi \\cdot r^2$, $\\quad U = 2\\pi \\cdot r$</div>
                </div>
                <p class="text-[11px] ui-ink-muted">¹ Ein Parallelogramm mit vier gleich langen Seiten wird als Raute bezeichnet.</p>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1.5" data-tags="maße körper volumen oberfläche prisma pyramide zylinder kegel kugel">
                <h4 class="font-semibold ui-ink-primary">Maße von Körpern</h4>
                <p><strong>Prisma:</strong> $V = A_G \\cdot h$</p>
                <p><strong>Pyramide:</strong> $V = \\frac{1}{3} \\cdot A_G \\cdot h$</p>
                <p><strong>Zylinder:</strong> $V = A_G \\cdot h$; gerade Zylinder: $A_O = 2 \\cdot A_G + 2\\pi \\cdot r \\cdot h$</p>
                <p><strong>Kegel:</strong> $V = \\frac{1}{3} \\cdot A_G \\cdot h$; gerade Kegel: $A_O = A_G + \\pi \\cdot r \\cdot m$</p>
                <p><strong>Kugel:</strong> $V = \\frac{4}{3}\\pi \\cdot r^3$, $\\quad A_O = 4\\pi \\cdot r^2$</p>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-2" data-tags="potenzen logarithmen wurzel exponent">
                <h4 class="font-semibold ui-ink-primary">Potenzen und Logarithmen</h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    <div>$a^r \\cdot b^r = (a \\cdot b)^r$</div>
                    <div>$\\frac{a^r}{b^r} = \\left(\\frac{a}{b}\\right)^r$</div>
                    <div>$a^r \\cdot a^s = a^{r+s}$</div>
                    <div>$\\frac{a^r}{a^s} = a^{r-s}$</div>
                    <div>$(a^r)^s = a^{r\\cdot s}$</div>
                    <div>$a^{-r} = \\frac{1}{a^r}$</div>
                    <div class="sm:col-span-2">$a^{\\frac{m}{n}} = \\sqrt[n]{a^m} = \\left(\\sqrt[n]{a}\\right)^m$</div>
                </div>
                <div class="pt-1.5 border-t space-y-1" style="border-color: var(--border-hairline);">
                    <p>$\\log_a(b \\cdot c) = \\log_a b + \\log_a c$</p>
                    <p>$\\log_a \\frac{b}{c} = \\log_a b - \\log_a c$</p>
                    <p>$\\log_a b^r = r \\cdot \\log_a b$</p>
                </div>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1.5" data-tags="quadratische gleichung pq-formel pq formel nullstellen">
                <h4 class="font-semibold ui-ink-primary">Quadratische Gleichung (pq-Formel)</h4>
                <p>$$x_1 = -\\frac{p}{2} - \\sqrt{\\left(\\frac{p}{2}\\right)^2 - q} \\quad \\text{und} \\quad x_2 = -\\frac{p}{2} + \\sqrt{\\left(\\frac{p}{2}\\right)^2 - q}$$</p>
                <p class="ui-ink-secondary">sind die Lösungen der Gleichung $x^2 + px + q = 0$.</p>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1.5" data-tags="rechtwinkliges dreieck pythagoras thales sinus kosinus tangens">
                <h4 class="font-semibold ui-ink-primary">Rechtwinkliges Dreieck</h4>
                <p>$\\sin \\varphi = \\frac{u}{w}$, $\\quad \\cos \\varphi = \\frac{v}{w}$, $\\quad \\tan \\varphi = \\frac{\\sin \\varphi}{\\cos \\varphi} = \\frac{u}{v}$</p>
                <p><strong>Satz des Pythagoras:</strong> $u^2 + v^2 = w^2$ (Katheten $u, v$, Hypotenuse $w$).</p>
                <p><strong>Satz des Thales:</strong> Rechter Winkel bei $W \\iff W$ liegt auf dem Thaleskreis über der gegenüberliegenden Seite.</p>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1" data-tags="mengen symbole intervall schnitt vereinigung">
                <h4 class="font-semibold ui-ink-primary">Symbole in Verbindung mit Mengen</h4>
                <p>$\\mathbb{N} = \\{0, 1, 2, 3, \\dots\\}$, $\\quad \\mathbb{Z} = \\{\\dots, -2, -1, 0, 1, 2, \\dots\\}$</p>
                <p>$\\mathbb{R}^+ = \\{x \\in \\mathbb{R} \\mid x > 0\\}$, $\\quad \\mathbb{R}_0^+ = \\{x \\in \\mathbb{R} \\mid x \\ge 0\\}$</p>
                <p>$[a; b] = \\{x \\in \\mathbb{R} \\mid a \\le x \\le b\\}$, $\\quad ]a; b[ = \\{x \\in \\mathbb{R} \\mid a < x < b\\}$</p>
                <p>$A \\cap B = \\{x \\mid x \\in A \\wedge x \\in B\\}$, $\\quad A \\cup B = \\{x \\mid x \\in A \\vee x \\in B\\}$, $\\quad A \\setminus B = \\{x \\mid x \\in A \\wedge x \\notin B\\}$</p>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1" data-tags="trigonometrie sinus kosinus bogenmaß gradmaß winkelmaße">
                <h4 class="font-semibold ui-ink-primary">Trigonometrie &amp; Winkelmaße</h4>
                <p>$\\sin(-\\varphi) = -\\sin \\varphi$, $\\quad \\cos(-\\varphi) = \\cos \\varphi$</p>
                <p>$\\sin(\\varphi - 90^\\circ) = -\\cos \\varphi$, $\\quad \\cos(\\varphi - 90^\\circ) = \\sin \\varphi$</p>
                <p>$(\\sin \\varphi)^2 + (\\cos \\varphi)^2 = 1$, $\\quad 360^\\circ \\hat{=} 2\\pi$</p>
            </div>
        </div>

        <!-- 2 ANALYSIS -->
        <div id="fs-sec-2" class="fs-section space-y-2.5 scroll-mt-4">
            <h3 class="text-xs font-semibold uppercase tracking-wider ui-ink-muted border-b pb-1" style="border-color: var(--border-hairline);">2 Analysis</h3>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1.5" data-tags="ableitung differenzialquotient grenzwert">
                <h4 class="font-semibold ui-ink-primary">Ableitung</h4>
                <p>$$f'(x_0) = \\lim_{x \\to x_0} \\frac{f(x) - f(x_0)}{x - x_0} = \\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h}$$</p>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-2" data-tags="ableitungen ausgewählter funktionen ableitungsregeln produktregel kettenregel summenregel faktorregel">
                <h4 class="font-semibold ui-ink-primary">Ableitungen ausgewählter Funktionen</h4>
                <table class="w-full border-collapse text-center text-xs">
                    <tr class="bg-slate-100"><th class="border p-1.5">Funktion</th><th class="border p-1.5">Ableitung</th></tr>
                    <tr><td class="border p-1.5">$x^r$</td><td class="border p-1.5">$r \\cdot x^{r-1}$</td></tr>
                    <tr><td class="border p-1.5">$\\sin x$</td><td class="border p-1.5">$\\cos x$</td></tr>
                    <tr><td class="border p-1.5">$\\cos x$</td><td class="border p-1.5">$-\\sin x$</td></tr>
                    <tr><td class="border p-1.5">$e^x$</td><td class="border p-1.5">$e^x$</td></tr>
                    <tr><td class="border p-1.5">$\\ln x$</td><td class="border p-1.5">$\\frac{1}{x}$</td></tr>
                    <tr><td class="border p-1.5">$-x + x \\cdot \\ln x$</td><td class="border p-1.5">$\\ln x$</td></tr>
                </table>

                <h4 class="font-semibold ui-ink-primary pt-1.5">Ableitungsregeln</h4>
                <table class="w-full border-collapse text-center text-xs">
                    <tr class="bg-slate-100"><th class="border p-1.5">Funktion</th><th class="border p-1.5">Ableitung</th></tr>
                    <tr><td class="border p-1.5">$k \\cdot u(x)$</td><td class="border p-1.5">$k \\cdot u'(x)$</td></tr>
                    <tr><td class="border p-1.5">$u(x) + v(x)$</td><td class="border p-1.5">$u'(x) + v'(x)$</td></tr>
                    <tr><td class="border p-1.5">$u(x) \\cdot v(x)$</td><td class="border p-1.5">$u'(x) \\cdot v(x) + u(x) \\cdot v'(x)$</td></tr>
                    <tr><td class="border p-1.5">$u(v(x))$</td><td class="border p-1.5">$u'(v(x)) \\cdot v'(x)$</td></tr>
                </table>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1.5" data-tags="integral integralfunktion bestimmtes integral stammfunktion hauptsatz rotationskörper">
                <h4 class="font-semibold ui-ink-primary">Integralrechnung &amp; Rotationskörper</h4>
                <p><strong>Ableitung von Integralfunktionen:</strong> Für $I(x) = \\int_a^x f(t)\\,dt$ gilt $I'(x) = f(x)$.</p>
                <p><strong>Bestimmtes Integral:</strong> $$\\int_a^b f(x)\\,dx = \\big[F(x)\\big]_a^b = F(b) - F(a)$$</p>
                <p><strong>Rotationskörper:</strong> $V = \\pi \\cdot \\int_a^b (f(x))^2\\,dx$</p>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1.5" data-tags="grenzwerte polynom exponentialfunktion ln">
                <h4 class="font-semibold ui-ink-primary">Grenzwerte</h4>
                <p>$\\lim_{x \\to +\\infty} \\frac{p(x)}{e^x} = 0$, $\\quad \\lim_{x \\to +\\infty} \\frac{\\ln x}{p(x)} = 0$, $\\quad \\lim_{x \\to 0} (p(x) \\cdot \\ln x) = 0$</p>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1.5" data-tags="schneiden berühren senkrechte geraden orthogonal steigung">
                <h4 class="font-semibold ui-ink-primary">Schneiden, Berühren &amp; senkrechte Geraden</h4>
                <p><strong>Schneiden:</strong> Gemeinsamer Punkt. <strong>Berühren:</strong> Gemeinsamer Punkt &amp; gleiche Steigung.</p>
                <p><strong>Senkrechte Geraden:</strong> $m_1 \\cdot m_2 = -1$.</p>
            </div>
        </div>

        <!-- 3 ANALYTISCHE GEOMETRIE -->
        <div id="fs-sec-3" class="fs-section space-y-2.5 scroll-mt-4">
            <h3 class="text-xs font-semibold uppercase tracking-wider ui-ink-muted border-b pb-1" style="border-color: var(--border-hairline);">3 Analytische Geometrie / Lineare Algebra</h3>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1.5" data-tags="skalarprodukt vektor winkel länge">
                <h4 class="font-semibold ui-ink-primary">Skalarprodukt</h4>
                <p>$\\vec{a} \\circ \\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 = |\\vec{a}| \\cdot |\\vec{b}| \\cdot \\cos \\varphi$, $\\quad \\vec{a} \\circ \\vec{a} = |\\vec{a}|^2$</p>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1" data-tags="ebenen parameterform koordinatenform normalenform">
                <h4 class="font-semibold ui-ink-primary">Ebenen</h4>
                <p><strong>Parameterform:</strong> $\\vec{x} = \\vec{a} + \\lambda \\cdot \\vec{u} + \\mu \\cdot \\vec{v}$</p>
                <p><strong>Koordinatenform:</strong> $n_1 x_1 + n_2 x_2 + n_3 x_3 + k = 0$</p>
                <p><strong>Normalenform:</strong> $\\vec{n} \\circ (\\vec{x} - \\vec{a}) = 0$</p>
            </div>
        </div>

        <!-- 4 STOCHASTIK -->
        <div id="fs-sec-4" class="fs-section space-y-2.5 scroll-mt-4">
            <h3 class="text-xs font-semibold uppercase tracking-wider ui-ink-muted border-b pb-1" style="border-color: var(--border-hairline);">4 Stochastik</h3>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1.5" data-tags="bedingte wahrscheinlichkeit stochastische unabhängigkeit">
                <h4 class="font-semibold ui-ink-primary">Bedingte Wahrscheinlichkeit &amp; stochastische Unabhängigkeit</h4>
                <p>$$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$$</p>
                <p>$A$ und $B$ sind stochastisch unabhängig $\\iff P_B(A) = P(A) \\iff P_A(B) = P(B)$.</p>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1" data-tags="binomialkoeffizient fakultät">
                <h4 class="font-semibold ui-ink-primary">Binomialkoeffizient</h4>
                <p>$$\\binom{n}{k} = \\frac{n!}{k! \\cdot (n - k)!}$$</p>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1.5" data-tags="zufallsgrößen erwartungswert varianz standardabweichung binomialverteilung bernoulli normalverteilung dichtefunktion">
                <h4 class="font-semibold ui-ink-primary">Zufallsgrößen</h4>
                <p>• Erwartungswert: $E(X) = \\sum_{i=1}^n x_i \\cdot P(X = x_i)$</p>
                <p>• Varianz: $\\operatorname{Var}(X) = \\sum_{i=1}^n (x_i - E(X))^2 \\cdot P(X = x_i)$, $\\quad \\sigma = \\sqrt{\\operatorname{Var}(X)}$</p>
                <p class="pt-1.5 border-t" style="border-color: var(--border-hairline);"><strong>Binomialverteilung:</strong></p>
                <p>$$P_p^n(X = k) = \\binom{n}{k} \\cdot p^k \\cdot (1 - p)^{n - k}$$</p>
                <p>• $\\mu = n \\cdot p$, $\\qquad \\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)}$</p>
                <p class="pt-1.5 border-t" style="border-color: var(--border-hairline);"><strong>Dichtefunktion (Normalverteilung):</strong></p>
                <p>$$\\varphi(x) = \\frac{1}{\\sigma \\cdot \\sqrt{2\\pi}} \\cdot e^{-\\frac{1}{2}\\left(\\frac{x - \\mu}{\\sigma}\\right)^2}$$</p>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1" data-tags="sigma-regeln sigma regeln normalverteilung">
                <h4 class="font-semibold ui-ink-primary">Sigma-Regeln (normalverteilte Zufallsgröße $X$)</h4>
                <p>• $P(\\mu - \\sigma \\le X \\le \\mu + \\sigma) \\approx 68{,}3\\,\\%$</p>
                <p>• $P(\\mu - 1{,}64\\sigma \\le X \\le \\mu + 1{,}64\\sigma) \\approx 90{,}0\\,\\%$</p>
                <p>• $P(\\mu - 1{,}96\\sigma \\le X \\le \\mu + 1{,}96\\sigma) \\approx 95{,}0\\,\\%$</p>
                <p>• $P(\\mu - 2\\sigma \\le X \\le \\mu + 2\\sigma) \\approx 95{,}4\\,\\%$</p>
                <p>• $P(\\mu - 2{,}58\\sigma \\le X \\le \\mu + 2{,}58\\sigma) \\approx 99{,}0\\,\\%$</p>
                <p>• $P(\\mu - 3\\sigma \\le X \\le \\mu + 3\\sigma) \\approx 99{,}7\\,\\%$</p>
            </div>

            <div class="fs-card ui-subtle p-3.5 rounded-lg space-y-1.5" data-tags="prognoseintervall konfidenzintervall binomialverteilung">
                <h4 class="font-semibold ui-ink-primary">Prognoseintervall &amp; Konfidenzintervall</h4>
                <p><strong>Prognoseintervall:</strong> $\\left[p - c \\cdot \\sqrt{\\frac{p \\cdot (1 - p)}{n}}\\,;\\; p + c \\cdot \\sqrt{\\frac{p \\cdot (1 - p)}{n}}\\right]$</p>
                <p><strong>Konfidenzintervall:</strong> $|h - p| = c \\cdot \\sqrt{\\frac{p \\cdot (1 - p)}{n}}$</p>
            </div>
        </div>

        <div id="fs-empty-state" class="hidden text-center py-8 text-xs ui-ink-muted">
            Keine passenden Einträge in der Formelsammlung gefunden.
        </div>
    `;
})(typeof globalThis !== 'undefined' ? globalThis : window);
