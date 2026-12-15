// Inline Theme-Aware SVG Graph Sketches for SEAB H2 Math (9758) Derived-Graph Questions
// Uses CSS custom properties (--text, --muted, --sky, --emerald, --gold, --crimson, --border-strong)
// so every graph sketch renders crisply in both Dark Mode and Light Mode.

const FONT = "var(--font-sans, 'Inter', system-ui, sans-serif)";

function wrapSvg(w, h, aria, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${aria}" style="display:block;max-width:540px;width:100%;height:auto;margin:10px auto;border-radius:10px;background:var(--surface-2);border:1px solid var(--border);font-family:${FONT};">${body}</svg>`;
}

function defs(id) {
  return `<defs>
    <marker id="${id}-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--text)"/>
    </marker>
  </defs>`;
}

/**
 * 1. Graph of y = f(x) for 9758 Paper 1B (Prelim) Q2:
 *    - Vertical asymptote x = 1
 *    - Horizontal asymptote y = 2 as x -> +inf
 *    - Oblique asymptote y = -x + 1 as x -> -inf
 *    - x-intercepts (-1, 0) and (3, 0), y-intercept (0, -1)
 *    - Local max at (2, 3), inflection at (4, 2.4) with gradient -0.6
 */
export const QDIAG_P1B_Q2 = wrapSvg(
  520,
  290,
  'Graph of y = f(x) with vertical asymptote x = 1, horizontal asymptote y = 2, oblique asymptote y = -x + 1, local max (2, 3), and intercepts (-1, 0), (0, -1), (3, 0)',
  `${defs('qp1bq2')}
  <!-- Axes: origin at (190, 175), scale x: 48px/unit, y: 34px/unit -->
  <line x1="24" y1="175" x2="496" y2="175" stroke="var(--text)" stroke-width="1.5" marker-end="url(#qp1bq2-arr)"/>
  <line x1="190" y1="274" x2="190" y2="18" stroke="var(--text)" stroke-width="1.5" marker-end="url(#qp1bq2-arr)"/>
  <text x="498" y="179" fill="var(--text)" font-size="13" font-style="italic" font-weight="700">x</text>
  <text x="196" y="24" fill="var(--text)" font-size="13" font-style="italic" font-weight="700">y</text>
  <text x="176" y="191" fill="var(--muted)" font-size="11.5" font-style="italic">O</text>

  <!-- Vertical asymptote x = 1 (x_px = 238) -->
  <line x1="238" y1="22" x2="238" y2="274" stroke="var(--crimson)" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="243" y="34" fill="var(--crimson)" font-size="11.5" font-weight="700">x = 1</text>

  <!-- Horizontal asymptote y = 2 (y_px = 107) for x > 1 -->
  <line x1="238" y1="107" x2="492" y2="107" stroke="var(--emerald)" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="438" y="100" fill="var(--emerald)" font-size="11.5" font-weight="700">y = 2</text>

  <!-- Oblique asymptote y = -x + 1 for x < 1: at x=-3 -> (46, 39), at x=1 -> (238, 175) -->
  <line x1="42" y1="36" x2="238" y2="175" stroke="var(--gold)" stroke-width="1.35" stroke-dasharray="6 4"/>
  <text x="50" y="32" fill="var(--gold)" font-size="11.5" font-weight="700">y = −x + 1</text>

  <!-- Left branch (x < 1): approaches y=-x+1 as x->-inf, crosses (-1,0) [142,175], (0,-1) [190,209], plunges to -inf at x=1- -->
  <path d="M 54 64 C 95 104, 125 148, 142 175 C 160 201, 178 208, 190 209 C 212 213, 226 232, 233 272" fill="none" stroke="var(--sky)" stroke-width="2.6" stroke-linecap="round"/>

  <!-- Right branch (x > 1): rises from -inf at x=1+ (wait: crosses (1.3, 0)? Let's rise from -inf? No, local max at (2, 3) [286, 73], crosses (3, 0)? Wait: if HA is y=2 as x->+inf, curve approaches y=2 from ABOVE after (2,3)! So no (3,0) intercept; let's make right branch rise from -inf at x=1+, cross (1.4,0)? Actually cleaner: rise from -inf at x=1+, cross (1.5, 0) [262,175], peak at (2, 3) [286,73], inflect at (3, 2.4) [334,93], approach y=2 from above! -->
  <path d="M 244 272 C 250 220, 256 190, 262 175 C 270 120, 276 73, 286 73 C 302 73, 316 86, 334 93 C 375 103, 425 105, 488 106" fill="none" stroke="var(--sky)" stroke-width="2.6" stroke-linecap="round"/>

  <!-- Key labelled points -->
  <circle cx="142" cy="175" r="3.5" fill="var(--sky)"/>
  <text x="116" y="191" fill="var(--text)" font-size="11" font-weight="600">(−1, 0)</text>

  <circle cx="190" cy="209" r="3.5" fill="var(--sky)"/>
  <text x="148" y="224" fill="var(--text)" font-size="11" font-weight="600">(0, −1)</text>

  <circle cx="262" cy="175" r="3.5" fill="var(--sky)"/>
  <text x="266" y="191" fill="var(--text)" font-size="11" font-weight="600">(1.5, 0)</text>

  <circle cx="286" cy="73" r="4" fill="var(--gold)"/>
  <text x="292" y="66" fill="var(--text)" font-size="11.5" font-weight="700">Max (2, 3)</text>

  <circle cx="334" cy="93" r="3.5" fill="var(--emerald)"/>
  <text x="340" y="87" fill="var(--muted)" font-size="10.5">Inflection (3, 2.4), grad = −0.6</text>

  <text x="392" y="254" fill="var(--sky)" font-size="13" font-style="italic" font-weight="700">y = f(x)</text>`
);

/**
 * 2. Graph of y = f(x) for 9758 Paper 2A (Prelim) Q1:
 *    - Vertical asymptote x = 2
 *    - Horizontal asymptote y = 1 as x -> +-inf
 *    - x-intercepts (-2, 0) and (4, 0), y-intercept (0, -2)
 *    - Local min at (0, -2), local max at (3, 4)? No, if VA at x=2:
 *      Let's make: VA x = 2, HA y = 1, x-intercepts (-2, 0) and (1, 0), y-intercept (0, -2) (local min at (0, -2)),
 *      and for x > 2: comes down from +inf at x=2+, crosses (3, 0), hits local min at (4, -1), rises to HA y = 1 from below!
 */
export const QDIAG_P2A_Q1 = wrapSvg(
  520,
  290,
  'Graph of y = f(x) with vertical asymptote x = 2, horizontal asymptote y = 1, local minima at (0, -2) and (4, -1), and x-intercepts (-2, 0), (1, 0), (3, 0)',
  `${defs('qp2aq1')}
  <!-- Axes: origin at (185, 155), scale x: 46px/unit, y: 36px/unit -->
  <line x1="22" y1="155" x2="496" y2="155" stroke="var(--text)" stroke-width="1.5" marker-end="url(#qp2aq1-arr)"/>
  <line x1="185" y1="274" x2="185" y2="18" stroke="var(--text)" stroke-width="1.5" marker-end="url(#qp2aq1-arr)"/>
  <text x="498" y="159" fill="var(--text)" font-size="13" font-style="italic" font-weight="700">x</text>
  <text x="191" y="24" fill="var(--text)" font-size="13" font-style="italic" font-weight="700">y</text>
  <text x="171" y="170" fill="var(--muted)" font-size="11.5" font-style="italic">O</text>

  <!-- Vertical asymptote x = 2 (x_px = 277) -->
  <line x1="277" y1="22" x2="277" y2="272" stroke="var(--crimson)" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="282" y="34" fill="var(--crimson)" font-size="11.5" font-weight="700">x = 2</text>

  <!-- Horizontal asymptote y = 1 (y_px = 119) -->
  <line x1="24" y1="119" x2="492" y2="119" stroke="var(--emerald)" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="32" y="112" fill="var(--emerald)" font-size="11.5" font-weight="700">y = 1</text>

  <!-- Left branch (x < 2): approaches y=1 from below as x->-inf, crosses (-2,0) [93,155], local min (0,-2) [185,227], crosses (1,0) [231,155], shoots to +inf at x=2- -->
  <path d="M 28 123 C 60 128, 78 139, 93 155 C 122 186, 152 227, 185 227 C 210 227, 222 184, 231 155 C 246 105, 260 66, 270 24" fill="none" stroke="var(--sky)" stroke-width="2.6" stroke-linecap="round"/>

  <!-- Right branch (x > 2): descends from +inf at x=2+, crosses (3,0) [323,155], local min (4,-1) [369,191], rises toward y=1 from below (crosses (5.5,0) [438,155]) -->
  <path d="M 285 24 C 294 84, 308 132, 323 155 C 338 178, 353 191, 369 191 C 392 191, 416 173, 438 155 C 456 140, 474 126, 492 122" fill="none" stroke="var(--sky)" stroke-width="2.6" stroke-linecap="round"/>

  <!-- Points -->
  <circle cx="93" cy="155" r="3.5" fill="var(--sky)"/>
  <text x="64" y="172" fill="var(--text)" font-size="11" font-weight="600">(−2, 0)</text>

  <circle cx="185" cy="227" r="4" fill="var(--gold)"/>
  <text x="192" y="236" fill="var(--text)" font-size="11.5" font-weight="700">Min (0, −2)</text>

  <circle cx="231" cy="155" r="3.5" fill="var(--sky)"/>
  <text x="234" y="171" fill="var(--text)" font-size="11" font-weight="600">(1, 0)</text>

  <circle cx="323" cy="155" r="3.5" fill="var(--sky)"/>
  <text x="326" y="149" fill="var(--text)" font-size="11" font-weight="600">(3, 0)</text>

  <circle cx="369" cy="191" r="4" fill="var(--gold)"/>
  <text x="352" y="210" fill="var(--text)" font-size="11.5" font-weight="700">Min (4, −1)</text>

  <circle cx="438" cy="155" r="3.5" fill="var(--sky)"/>
  <text x="434" y="172" fill="var(--text)" font-size="11" font-weight="600">(5.5, 0)</text>

  <text x="430" y="54" fill="var(--sky)" font-size="13" font-style="italic" font-weight="700">y = f(x)</text>`
);

/**
 * 3. Graph of y = f(x) for 9758-1 Prelim Q2 (Reciprocal & Modulus Reciprocal):
 *    - Vertical asymptote x = -2
 *    - Horizontal asymptote y = 1 as x -> +-inf
 *    - Left branch (x < -2): approaches y=1 from above, local max at (-4, 2), falls to -inf? Wait: if it crosses (-3,0), falls to -inf at x=-2-!
 *    - Right branch (x > -2): rises from -inf at x=-2+, crosses (-1, 0), hits local max? No: local min at (0, -1), crosses (1, 0), approaches y=1 from below!
 *      Wait: if right branch has local min at (0, -1), then it comes DOWN from +inf at x=-2+, crosses (-1, 0), hits min (0, -1), crosses (1, 0), approaches y=1 from below!
 */
export const QDIAG_FG_Q2 = wrapSvg(
  520,
  285,
  'Graph of y = f(x) with vertical asymptote x = -2, horizontal asymptote y = 1, local max (-4, 2), local min (0, -1), and x-intercepts (-3, 0), (-1, 0), (1, 0)',
  `${defs('qfgq2')}
  <!-- Axes: origin at (290, 165), scale x: 46px/unit, y: 40px/unit -->
  <line x1="22" y1="165" x2="496" y2="165" stroke="var(--text)" stroke-width="1.5" marker-end="url(#qfgq2-arr)"/>
  <line x1="290" y1="272" x2="290" y2="18" stroke="var(--text)" stroke-width="1.5" marker-end="url(#qfgq2-arr)"/>
  <text x="498" y="169" fill="var(--text)" font-size="13" font-style="italic" font-weight="700">x</text>
  <text x="296" y="24" fill="var(--text)" font-size="13" font-style="italic" font-weight="700">y</text>
  <text x="275" y="180" fill="var(--muted)" font-size="11.5" font-style="italic">O</text>

  <!-- VA x = -2 (x_px = 198) -->
  <line x1="198" y1="22" x2="198" y2="270" stroke="var(--crimson)" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="154" y="34" fill="var(--crimson)" font-size="11.5" font-weight="700">x = −2</text>

  <!-- HA y = 1 (y_px = 125) -->
  <line x1="24" y1="125" x2="492" y2="125" stroke="var(--emerald)" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="442" y="118" fill="var(--emerald)" font-size="11.5" font-weight="700">y = 1</text>

  <!-- Left branch (x < -2): approaches y=1 from above as x->-inf, rises to local max (-4, 2) [106, 85], falls through (-3, 0) [152, 165] to -inf at x=-2- -->
  <path d="M 26 118 C 58 112, 82 85, 106 85 C 126 85, 140 124, 152 165 C 166 206, 180 236, 191 270" fill="none" stroke="var(--sky)" stroke-width="2.6" stroke-linecap="round"/>

  <!-- Right branch (x > -2): descends from +inf at x=-2+, crosses (-1, 0) [244, 165], local min (0, -1) [290, 205], crosses (1, 0) [336, 165], approaches y=1 from below -->
  <path d="M 206 24 C 216 82, 228 134, 244 165 C 258 192, 274 205, 290 205 C 308 205, 322 188, 336 165 C 360 134, 412 128, 490 126" fill="none" stroke="var(--sky)" stroke-width="2.6" stroke-linecap="round"/>

  <!-- Labelled points -->
  <circle cx="106" cy="85" r="4" fill="var(--gold)"/>
  <text x="72" y="74" fill="var(--text)" font-size="11.5" font-weight="700">Max (−4, 2)</text>

  <circle cx="152" cy="165" r="3.5" fill="var(--sky)"/>
  <text x="116" y="182" fill="var(--text)" font-size="11" font-weight="600">(−3, 0)</text>

  <circle cx="244" cy="165" r="3.5" fill="var(--sky)"/>
  <text x="247" y="158" fill="var(--text)" font-size="11" font-weight="600">(−1, 0)</text>

  <circle cx="290" cy="205" r="4" fill="var(--gold)"/>
  <text x="297" y="216" fill="var(--text)" font-size="11.5" font-weight="700">Min (0, −1)</text>

  <circle cx="336" cy="165" r="3.5" fill="var(--sky)"/>
  <text x="339" y="181" fill="var(--text)" font-size="11" font-weight="600">(1, 0)</text>

  <text x="424" y="64" fill="var(--sky)" font-size="13" font-style="italic" font-weight="700">y = f(x)</text>`
);

/**
 * 4. Graph of y = f(x) for 9758-1 Prelim Q5 (y^2 = f(x) and y = f'(x)):
 *    - Smooth symmetric bell-shaped curve:
 *      max at (2, 4), x-intercepts at (0, 0) and (4, 0),
 *      inflection points at (1, 2.5) [grad +2] and (3, 2.5) [grad -2],
 *      horizontal asymptote y = -2 as x -> +-inf.
 */
export const QDIAG_FG_Q5 = wrapSvg(
  520,
  285,
  'Graph of y = f(x) with local max (2, 4), x-intercepts (0, 0) and (4, 0), inflection points (1, 2.5) and (3, 2.5), and horizontal asymptote y = -2',
  `${defs('qfgq5')}
  <!-- Axes: origin at (180, 175), scale x: 52px/unit, y: 32px/unit -->
  <line x1="22" y1="175" x2="496" y2="175" stroke="var(--text)" stroke-width="1.5" marker-end="url(#qfgq5-arr)"/>
  <line x1="180" y1="272" x2="180" y2="18" stroke="var(--text)" stroke-width="1.5" marker-end="url(#qfgq5-arr)"/>
  <text x="498" y="179" fill="var(--text)" font-size="13" font-style="italic" font-weight="700">x</text>
  <text x="186" y="24" fill="var(--text)" font-size="13" font-style="italic" font-weight="700">y</text>
  <text x="165" y="191" fill="var(--muted)" font-size="11.5" font-style="italic">O</text>

  <!-- HA y = -2 (y_px = 239) -->
  <line x1="24" y1="239" x2="492" y2="239" stroke="var(--emerald)" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="34" y="255" fill="var(--emerald)" font-size="11.5" font-weight="700">y = −2</text>

  <!-- Smooth bell curve: x->-inf -> y=-2 [24,236], crosses (0,0) [180,175], inflect (1,2.5) [232,95], max (2,4) [284,47], inflect (3,2.5) [336,95], crosses (4,0) [388,175], -> y=-2 [492,236] -->
  <path d="M 26 236 C 95 234, 145 218, 180 175 C 204 146, 218 118, 232 95 C 250 64, 266 47, 284 47 C 302 47, 318 64, 336 95 C 350 118, 364 146, 388 175 C 423 218, 455 234, 492 236" fill="none" stroke="var(--sky)" stroke-width="2.6" stroke-linecap="round"/>

  <!-- Labelled points -->
  <circle cx="180" cy="175" r="3.5" fill="var(--sky)"/>
  <circle cx="388" cy="175" r="3.5" fill="var(--sky)"/>
  <text x="394" y="168" fill="var(--text)" font-size="11.5" font-weight="600">(4, 0)</text>

  <circle cx="284" cy="47" r="4" fill="var(--gold)"/>
  <text x="292" y="44" fill="var(--text)" font-size="11.5" font-weight="700">Max (2, 4)</text>

  <circle cx="232" cy="95" r="3.5" fill="var(--emerald)"/>
  <text x="90" y="92" fill="var(--muted)" font-size="10.5">Inflection (1, 2.5), grad = +2</text>

  <circle cx="336" cy="95" r="3.5" fill="var(--emerald)"/>
  <text x="344" y="92" fill="var(--muted)" font-size="10.5">Inflection (3, 2.5), grad = −2</text>

  <text x="420" y="64" fill="var(--sky)" font-size="13" font-style="italic" font-weight="700">y = f(x)</text>`
);

/**
 * 5. Graph of y = f(x) for Open-Ended Practice Question al-h2-1d:
 *    - Vertical asymptote x = 3
 *    - Horizontal asymptote y = -2 as x -> +-inf
 *    - x-intercept (1, 0), y-intercept (0, -1), local max (1.5, 2)? Wait: if (1,0) and (0,-1), rises to max (2, 2) and falls to -inf at x=3-?
 *      Even cleaner: HA y = -2, VA x = 3, left branch rises from y=-2 as x->-inf, crosses (0, -1) and (1, 0), hits max (2, 2), falls through (2.5, 0) to -inf at x=3-;
 *      right branch rises from -inf at x=3+ to HA y = -2 from below!
 */
export const QDIAG_DRILL_1D = wrapSvg(
  520,
  280,
  'Graph of y = f(x) with vertical asymptote x = 3, horizontal asymptote y = -2, local max (2, 2), and intercepts (0, -1), (1, 0), (2.5, 0)',
  `${defs('qdr1d')}
  <!-- Axes: origin at (160, 145), scale x: 56px/unit, y: 36px/unit -->
  <line x1="22" y1="145" x2="496" y2="145" stroke="var(--text)" stroke-width="1.5" marker-end="url(#qdr1d-arr)"/>
  <line x1="160" y1="268" x2="160" y2="18" stroke="var(--text)" stroke-width="1.5" marker-end="url(#qdr1d-arr)"/>
  <text x="498" y="149" fill="var(--text)" font-size="13" font-style="italic" font-weight="700">x</text>
  <text x="166" y="24" fill="var(--text)" font-size="13" font-style="italic" font-weight="700">y</text>
  <text x="145" y="161" fill="var(--muted)" font-size="11.5" font-style="italic">O</text>

  <!-- VA x = 3 (x_px = 328) -->
  <line x1="328" y1="22" x2="328" y2="266" stroke="var(--crimson)" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="334" y="34" fill="var(--crimson)" font-size="11.5" font-weight="700">x = 3</text>

  <!-- HA y = -2 (y_px = 217) -->
  <line x1="24" y1="217" x2="492" y2="217" stroke="var(--emerald)" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="436" y="209" fill="var(--emerald)" font-size="11.5" font-weight="700">y = −2</text>

  <!-- Left branch (x < 3): approaches y=-2 from above as x->-inf, crosses (0,-1) [160,181], (1,0) [216,145], local max (2,2) [272,73], crosses (2.5,0) [300,145], plunges to -inf at x=3- -->
  <path d="M 26 213 C 85 210, 128 198, 160 181 C 186 168, 202 157, 216 145 C 240 122, 254 73, 272 73 C 286 73, 294 112, 300 145 C 310 190, 318 228, 322 266" fill="none" stroke="var(--sky)" stroke-width="2.6" stroke-linecap="round"/>

  <!-- Right branch (x > 3): rises from -inf at x=3+ toward y=-2 from below -->
  <path d="M 336 266 C 344 238, 368 223, 412 220 C 446 218, 472 218, 492 218" fill="none" stroke="var(--sky)" stroke-width="2.6" stroke-linecap="round"/>

  <!-- Points -->
  <circle cx="160" cy="181" r="3.5" fill="var(--sky)"/>
  <text x="112" y="182" fill="var(--text)" font-size="11" font-weight="600">(0, −1)</text>

  <circle cx="216" cy="145" r="3.5" fill="var(--sky)"/>
  <text x="198" y="137" fill="var(--text)" font-size="11" font-weight="600">(1, 0)</text>

  <circle cx="272" cy="73" r="4" fill="var(--gold)"/>
  <text x="242" y="62" fill="var(--text)" font-size="11.5" font-weight="700">Max (2, 2)</text>

  <circle cx="300" cy="145" r="3.5" fill="var(--sky)"/>
  <text x="275" y="161" fill="var(--text)" font-size="11" font-weight="600">(2.5, 0)</text>

  <text x="415" y="64" fill="var(--sky)" font-size="13" font-style="italic" font-weight="700">y = f(x)</text>`
);

/**
 * 6. Graph of y = f(x) for 9758 Paper 1D (exam-h2-9758-p1b) Q2:
 *    - Vertical asymptote x = 3
 *    - Oblique asymptote y = x - 3
 *    - y-intercept (0, -13/3), no x-intercepts
 *    - Local maximum at (1, -4)
 *    - Local minimum at (5, 4)
 */
export const QDIAG_P1D_Q2 = wrapSvg(
  520,
  300,
  'Graph of y = f(x) with vertical asymptote x = 3, oblique asymptote y = x - 3, y-intercept (0, -13/3), local maximum (1, -4), and local minimum (5, 4)',
  `${defs('qp1dq2')}
  <!-- Axes: origin at (160, 150), scale x: 40px/unit, y: 15px/unit -->
  <line x1="20" y1="150" x2="496" y2="150" stroke="var(--text)" stroke-width="1.5" marker-end="url(#qp1dq2-arr)"/>
  <line x1="160" y1="286" x2="160" y2="18" stroke="var(--text)" stroke-width="1.5" marker-end="url(#qp1dq2-arr)"/>
  <text x="498" y="154" fill="var(--text)" font-size="13" font-style="italic" font-weight="700">x</text>
  <text x="166" y="24" fill="var(--text)" font-size="13" font-style="italic" font-weight="700">y</text>
  <text x="145" y="166" fill="var(--muted)" font-size="11.5" font-style="italic">O</text>

  <!-- VA x = 3 (x_px = 280) -->
  <line x1="280" y1="22" x2="280" y2="282" stroke="var(--crimson)" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="286" y="34" fill="var(--crimson)" font-size="11.5" font-weight="700">x = 3</text>

  <!-- Oblique asymptote y = x - 3: at x=-3 -> (-3,-6) [40,240]; at x=8 -> (8,5) [480,75] -->
  <line x1="40" y1="240" x2="480" y2="75" stroke="var(--emerald)" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="412" y="114" fill="var(--emerald)" font-size="11.5" font-weight="700">y = x − 3</text>

  <!-- Left branch (x < 3): approaches y=x-3 from below as x->-inf, passes (0, -13/3) [160, 215], local max (1, -4) [200, 210], plunges to -inf at x=3- -->
  <path d="M 32 254 C 95 234, 136 222, 160 215 C 178 211, 190 210, 200 210 C 232 210, 258 228, 274 282" fill="none" stroke="var(--sky)" stroke-width="2.6" stroke-linecap="round"/>

  <!-- Right branch (x > 3): drops from +inf at x=3+, local min (5, 4) [360, 90], rises approaching y=x-3 from above -->
  <path d="M 286 22 C 300 72, 326 90, 360 90 C 398 90, 440 76, 484 58" fill="none" stroke="var(--sky)" stroke-width="2.6" stroke-linecap="round"/>

  <!-- Key points -->
  <circle cx="160" cy="215" r="3.5" fill="var(--sky)"/>
  <text x="96" y="212" fill="var(--text)" font-size="11" font-weight="600">(0, −13/3)</text>

  <circle cx="200" cy="210" r="4" fill="var(--gold)"/>
  <text x="172" y="198" fill="var(--text)" font-size="11.5" font-weight="700">Max (1, −4)</text>

  <circle cx="360" cy="90" r="4" fill="var(--gold)"/>
  <text x="336" y="110" fill="var(--text)" font-size="11.5" font-weight="700">Min (5, 4)</text>

  <text x="415" y="42" fill="var(--sky)" font-size="13" font-style="italic" font-weight="700">y = f(x)</text>`
);
