/**
 * Additional responsive, theme-aware inline SVG diagrams for H2 Mathematics (9758),
 * H2 Further Mathematics (9649), Olympiad Geometry, NUS QF2104, and H2 Physics (9478).
 *
 * All diagrams use CSS custom properties (--text, --muted, --sky, --emerald,
 * --gold, --crimson, --violet, --border-strong) so they render cleanly in
 * both Dark Mode and Light Mode. All SVG element IDs are prefixed with `ex-`
 * to guarantee global uniqueness alongside `svg-diagrams.js`.
 */

const SVG_FONT = "var(--font-sans, 'Inter', system-ui, -apple-system, sans-serif)";
const SVG_MONO = "var(--font-mono, 'JetBrains Mono', ui-monospace, monospace)";

function svgWrap(w, h, ariaLabel, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${ariaLabel}" style="display:block;max-width:100%;height:auto;font-family:${SVG_FONT};">${body}</svg>`;
}

function arrowMarker(id, color, size = 7) {
  return `<marker id="${id}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="${size}" markerHeight="${size}" orient="auto-start-reverse"><path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="${color}"/></marker>`;
}

function samplePath(fn, tMin, tMax, steps = 80, close = false) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = tMin + (tMax - tMin) * (i / steps);
    const p = fn(t);
    if (!p || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) continue;
    pts.push(`${pts.length === 0 ? 'M' : 'L'}${p[0].toFixed(2)},${p[1].toFixed(2)}`);
  }
  if (close && pts.length > 2) pts.push('Z');
  return pts.join(' ');
}

function normalCdf(x) {
  // Abramowitz & Stegun 7.1.26 approximation for erf
  const sign = x < 0 ? -1 : 1;
  const z = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * z);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-z * z);
  return 0.5 * (1 + sign * y);
}

/* ============================================================================
 * EXTRA MATH DIAGRAMS (10 DIAGRAMS)
 * ========================================================================== */

function buildMathFuncRational() {
  const ox = 250;
  const oy = 148;
  const sx = 34;
  const sy = 14;
  const toX = (x) => ox + x * sx;
  const toY = (y) => oy - y * sy;

  const posBranch = samplePath((x) => [toX(x), toY(x + 4 / x)], 0.56, 6.2, 90);
  const negBranch = samplePath((x) => [toX(x), toY(x + 4 / x)], -6.2, -0.56, 90);

  const minX = toX(2);
  const minY = toY(4);
  const maxX = toX(-2);
  const maxY = toY(-4);
  const bandTop = toY(4);
  const bandBot = toY(-4);
  const lineK = toY(1.6);

  const body = `
    <defs>
      ${arrowMarker('ex-m01a-axis', 'var(--muted)', 6)}
      <clipPath id="ex-m01a-clip">
        <rect x="34" y="28" width="432" height="236"/>
      </clipPath>
    </defs>

    <text x="250" y="20" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Rational Function: y = x + 4/x</text>

    <!-- No-roots band -4 < k < 4 -->
    <rect x="36" y="${bandTop.toFixed(1)}" width="428" height="${(bandBot - bandTop).toFixed(1)}" fill="var(--gold)" fill-opacity="0.09"/>
    <line x1="36" y1="${bandTop.toFixed(1)}" x2="464" y2="${bandTop.toFixed(1)}" stroke="var(--gold)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>
    <line x1="36" y1="${bandBot.toFixed(1)}" x2="464" y2="${bandBot.toFixed(1)}" stroke="var(--gold)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>

    <!-- Horizontal line y = k inside no-roots band -->
    <line x1="36" y1="${lineK.toFixed(1)}" x2="464" y2="${lineK.toFixed(1)}" stroke="var(--gold)" stroke-width="1.8" stroke-dasharray="6 4"/>
    <text x="468" y="${(lineK + 4).toFixed(1)}" fill="var(--gold)" font-size="11" font-weight="700">y = k</text>

    <!-- Axes -->
    <line x1="34" y1="${oy}" x2="466" y2="${oy}" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m01a-axis)"/>
    <line x1="${ox}" y1="264" x2="${ox}" y2="30" stroke="var(--crimson)" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#ex-m01a-axis)"/>
    <text x="458" y="${oy + 15}" fill="var(--muted)" font-size="11" font-style="italic">x</text>
    <text x="${ox + 8}" y="38" fill="var(--muted)" font-size="11" font-style="italic">y</text>
    <text x="${ox + 6}" y="53" fill="var(--crimson)" font-size="10.5" font-weight="700">VA: x = 0</text>

    <g clip-path="url(#ex-m01a-clip)">
      <!-- Oblique asymptote y = x -->
      <line x1="${toX(-6.5).toFixed(1)}" y1="${toY(-6.5).toFixed(1)}" x2="${toX(6.5).toFixed(1)}" y2="${toY(6.5).toFixed(1)}" stroke="var(--violet)" stroke-width="1.6" stroke-dasharray="6 4"/>
      <!-- Curve branches -->
      <path d="${posBranch}" fill="none" stroke="var(--sky)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="${negBranch}" fill="none" stroke="var(--sky)" stroke-width="2.6" stroke-linecap="round"/>
    </g>

    <text x="${toX(4.4).toFixed(1)}" y="${(toY(4.4) + 18).toFixed(1)}" fill="var(--violet)" font-size="11" font-weight="700">OA: y = x</text>

    <!-- Turning points -->
    <circle cx="${minX.toFixed(1)}" cy="${minY.toFixed(1)}" r="4.5" fill="var(--emerald)"/>
    <text x="${(minX + 8).toFixed(1)}" y="${(minY - 8).toFixed(1)}" fill="var(--emerald)" font-size="11" font-weight="700">Min (2, 4)</text>

    <circle cx="${maxX.toFixed(1)}" cy="${maxY.toFixed(1)}" r="4.5" fill="var(--emerald)"/>
    <text x="${(maxX - 88).toFixed(1)}" y="${(maxY + 15).toFixed(1)}" fill="var(--emerald)" font-size="11" font-weight="700">Max (−2, −4)</text>

    <!-- Tick labels -->
    <text x="${ox - 18}" y="${(bandTop + 4).toFixed(1)}" fill="var(--muted)" font-size="10">4</text>
    <text x="${ox + 6}" y="${(bandBot + 4).toFixed(1)}" fill="var(--muted)" font-size="10">−4</text>

    <!-- Right-side summary card -->
    <rect x="480" y="42" width="148" height="202" rx="8" fill="var(--sky)" fill-opacity="0.06" stroke="var(--border-strong)" stroke-width="1"/>
    <text x="554" y="64" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">Roots of x + 4/x = k</text>
    <line x1="494" y1="74" x2="614" y2="74" stroke="var(--border-strong)" stroke-width="1"/>
    <text x="492" y="96" fill="var(--gold)" font-size="11" font-weight="700">−4 &lt; k &lt; 4</text>
    <text x="492" y="112" fill="var(--muted)" font-size="10.5">No real roots</text>
    <text x="492" y="140" fill="var(--emerald)" font-size="11" font-weight="700">k = ±4</text>
    <text x="492" y="156" fill="var(--muted)" font-size="10.5">1 repeated root</text>
    <text x="492" y="184" fill="var(--sky)" font-size="11" font-weight="700">|k| &gt; 4</text>
    <text x="492" y="200" fill="var(--muted)" font-size="10.5">2 distinct real roots</text>
    <text x="492" y="230" fill="var(--violet)" font-size="10" font-family="${SVG_MONO}">y → x as |x| → ∞</text>
  `;

  return {
    title: 'Curve Sketching: Rational Function, Oblique Asymptote & Turning Points',
    caption: 'Graph of y = x + 4/x showing vertical asymptote x = 0, oblique asymptote y = x, local minimum (2, 4), local maximum (−2, −4), and the forbidden range −4 < k < 4 where y = k has no real roots.',
    matchHint: 'asymptote rational sketching stationary oblique turning',
    svg: svgWrap(640, 280, 'Curve sketch of y = x + 4/x showing vertical and oblique asymptotes, turning points, and horizontal line y = k', body),
  };
}

function buildMathDerivedGraphs() {
  // Left panel: y = f(x) vs y = 1/f(x), f(x) = 1.6 - 0.5 x^2
  const lOx = 158;
  const lOy = 152;
  const lSx = 42;
  const lSy = 28;
  const lx = (x) => lOx + x * lSx;
  const ly = (y) => lOy - y * lSy;

  const fL = (x) => 1.6 - 0.5 * x * x;
  const rootL = Math.sqrt(3.2); // ~1.789

  const fLPath = samplePath((x) => [lx(x), ly(fL(x))], -2.9, 2.9, 80);
  const recMid = samplePath((x) => [lx(x), ly(1 / fL(x))], -rootL + 0.14, rootL - 0.14, 70);
  const recRight = samplePath((x) => [lx(x), ly(1 / fL(x))], rootL + 0.14, 3.1, 50);
  const recLeft = samplePath((x) => [lx(x), ly(1 / fL(x))], -3.1, -rootL - 0.14, 50);

  // Right panel: y = |f(x)| vs y = f(|x|), f(x) = 0.55(x - 0.9)^2 - 1.0
  const rOx = 482;
  const rOy = 166;
  const rSx = 40;
  const rSy = 34;
  const rx = (x) => rOx + x * rSx;
  const ry = (y) => rOy - y * rSy;

  const fR = (x) => 0.55 * (x - 0.9) * (x - 0.9) - 1.0;
  const origR = samplePath((x) => [rx(x), ry(fR(x))], -1.6, 3.1, 80);
  const absY = samplePath((x) => [rx(x), ry(Math.abs(fR(x)))], -1.6, 3.1, 120);
  const absX = samplePath((x) => [rx(x), ry(fR(Math.abs(x)))], -3.0, 3.0, 120);

  const cusp1 = 0.9 - Math.sqrt(1 / 0.55); // -0.448
  const cusp2 = 0.9 + Math.sqrt(1 / 0.55); // 2.248

  const body = `
    <defs>
      ${arrowMarker('ex-m01b-axis', 'var(--muted)', 6)}
      <clipPath id="ex-m01b-clip-l">
        <rect x="24" y="34" width="272" height="206"/>
      </clipPath>
      <clipPath id="ex-m01b-clip-r">
        <rect x="344" y="34" width="276" height="206"/>
      </clipPath>
    </defs>

    <!-- Panel titles & divider -->
    <text x="160" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Reciprocal: y = 1 / f(x)</text>
    <text x="482" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Modulus: |f(x)| vs f(|x|)</text>
    <line x1="320" y1="14" x2="320" y2="268" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- LEFT PANEL -->
    <line x1="24" y1="${lOy}" x2="294" y2="${lOy}" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#ex-m01b-axis)"/>
    <line x1="${lOx}" y1="240" x2="${lOx}" y2="36" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#ex-m01b-axis)"/>

    <g clip-path="url(#ex-m01b-clip-l)">
      <!-- Vertical asymptotes at x-intercepts of f(x) -->
      <line x1="${lx(-rootL).toFixed(1)}" y1="34" x2="${lx(-rootL).toFixed(1)}" y2="240" stroke="var(--crimson)" stroke-width="1.4" stroke-dasharray="4 3"/>
      <line x1="${lx(rootL).toFixed(1)}" y1="34" x2="${lx(rootL).toFixed(1)}" y2="240" stroke="var(--crimson)" stroke-width="1.4" stroke-dasharray="4 3"/>
      <!-- Base curve y = f(x) -->
      <path d="${fLPath}" fill="none" stroke="var(--sky)" stroke-width="2" stroke-dasharray="5 3"/>
      <!-- Reciprocal y = 1/f(x) -->
      <path d="${recMid}" fill="none" stroke="var(--emerald)" stroke-width="2.4"/>
      <path d="${recRight}" fill="none" stroke="var(--emerald)" stroke-width="2.4"/>
      <path d="${recLeft}" fill="none" stroke="var(--emerald)" stroke-width="2.4"/>
    </g>

    <!-- Key point markers -->
    <circle cx="${lx(0).toFixed(1)}" cy="${ly(1.6).toFixed(1)}" r="3.8" fill="var(--sky)"/>
    <circle cx="${lx(0).toFixed(1)}" cy="${ly(1 / 1.6).toFixed(1)}" r="3.8" fill="var(--emerald)"/>
    <circle cx="${lx(rootL).toFixed(1)}" cy="${ly(0).toFixed(1)}" r="3.5" fill="var(--crimson)"/>
    <circle cx="${lx(-rootL).toFixed(1)}" cy="${ly(0).toFixed(1)}" r="3.5" fill="var(--crimson)"/>

    <text x="${lx(0) + 7}" y="${ly(1.6) - 4}" fill="var(--sky)" font-size="10" font-weight="700">Max</text>
    <text x="${lx(0) + 7}" y="${ly(1 / 1.6) + 12}" fill="var(--emerald)" font-size="10" font-weight="700">Min</text>
    <text x="${lx(rootL) + 5}" y="52" fill="var(--crimson)" font-size="10" font-weight="700">VA</text>
    <text x="160" y="256" text-anchor="middle" fill="var(--muted)" font-size="10">x-intercept ↔ VA  |  Max ↔ Min  |  y = ±1 invariant</text>
    <text x="160" y="271" text-anchor="middle" fill="var(--emerald)" font-size="10" font-weight="600">Solid: y = 1/f(x)   ·   Dashed: y = f(x)</text>

    <!-- RIGHT PANEL -->
    <line x1="344" y1="${rOy}" x2="618" y2="${rOy}" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#ex-m01b-axis)"/>
    <line x1="${rOx}" y1="240" x2="${rOx}" y2="36" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#ex-m01b-axis)"/>

    <g clip-path="url(#ex-m01b-clip-r)">
      <!-- Original f(x) dashed muted -->
      <path d="${origR}" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7"/>
      <!-- y = f(|x|) mirrored across y-axis -->
      <path d="${absX}" fill="none" stroke="var(--violet)" stroke-width="2.2"/>
      <!-- y = |f(x)| reflected above x-axis -->
      <path d="${absY}" fill="none" stroke="var(--crimson)" stroke-width="2.4"/>
    </g>

    <!-- Sharp cusps on |f(x)| -->
    <circle cx="${rx(cusp1).toFixed(1)}" cy="${ry(0).toFixed(1)}" r="3.5" fill="var(--crimson)"/>
    <circle cx="${rx(cusp2).toFixed(1)}" cy="${ry(0).toFixed(1)}" r="3.5" fill="var(--crimson)"/>
    <text x="${(rx(0.9)).toFixed(1)}" y="${(ry(1.0) - 8).toFixed(1)}" text-anchor="middle" fill="var(--crimson)" font-size="10" font-weight="700">y = |f(x)| (cusps)</text>
    <text x="${(rx(-1.05)).toFixed(1)}" y="${(ry(-1.0) + 15).toFixed(1)}" text-anchor="middle" fill="var(--violet)" font-size="10" font-weight="700">y = f(|x|)</text>

    <text x="482" y="256" text-anchor="middle" fill="var(--muted)" font-size="10">y = |f(x)| reflects y &lt; 0 up  |  y = f(|x|) mirrors x &gt; 0</text>
    <text x="482" y="271" text-anchor="middle" fill="var(--crimson)" font-size="10" font-weight="600">Crimson: |f(x)|   ·   Violet: f(|x|)   ·   Dashed: f(x)</text>
  `;

  return {
    title: 'Derived Graphs: y = 1/f(x) and Modulus Transformations',
    caption: 'Left: reciprocal transformation y = 1/f(x) maps x-intercepts to vertical asymptotes and swaps maxima with minima. Right: y = |f(x)| reflects negative portions above the x-axis with sharp cusps, while y = f(|x|) discards x < 0 and mirrors x > 0 across the y-axis.',
    matchHint: 'transformation reciprocal derived modulus reflect',
    svg: svgWrap(640, 280, 'Two-panel diagram comparing y = 1/f(x) reciprocal graph and modulus transformations y = |f(x)| and y = f(|x|)', body),
  };
}

function buildMathVectorsPlane() {
  // Plane pi parallelogram
  const px = 290;
  const fy = 148;
  const py = 50;
  const ppy = 246;
  const ox = 82;
  const oy = 236;

  const body = `
    <defs>
      ${arrowMarker('ex-m02-violet', 'var(--violet)', 7)}
      ${arrowMarker('ex-m02-gold', 'var(--gold)', 6)}
      ${arrowMarker('ex-m02-muted', 'var(--muted)', 6)}
      ${arrowMarker('ex-m02-sky', 'var(--sky)', 6)}
    </defs>

    <text x="270" y="22" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Foot of Perpendicular &amp; Reflection in Plane π</text>

    <!-- Plane pi -->
    <polygon points="108,176 392,176 472,118 188,118" fill="var(--sky)" fill-opacity="0.11" stroke="var(--sky)" stroke-width="1.6"/>
    <text x="444" y="135" fill="var(--sky)" font-size="13" font-weight="700" font-style="italic">π</text>

    <!-- Position vectors from Origin O -->
    <circle cx="${ox}" cy="${oy}" r="4" fill="var(--text)"/>
    <text x="${ox - 16}" y="${oy + 4}" fill="var(--text)" font-size="12" font-weight="700">O</text>
    <line x1="${ox}" y1="${oy}" x2="${px - 5}" y2="${py + 5}" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#ex-m02-muted)"/>
    <line x1="${ox}" y1="${oy}" x2="${px - 6}" y2="${fy + 2}" stroke="var(--sky)" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#ex-m02-sky)"/>
    <line x1="${ox}" y1="${oy}" x2="${px - 6}" y2="${ppy}" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#ex-m02-muted)"/>

    <!-- Perpendicular segment P -> F -> P' -->
    <line x1="${px}" y1="${py}" x2="${px}" y2="${fy}" stroke="var(--crimson)" stroke-width="2.3"/>
    <line x1="${px}" y1="${fy}" x2="${px}" y2="${ppy}" stroke="var(--emerald)" stroke-width="2.1" stroke-dasharray="5 4"/>

    <!-- Right angle marker at F -->
    <line x1="${px}" y1="${fy}" x2="${px + 54}" y2="${fy}" stroke="var(--border-strong)" stroke-width="1.1" stroke-dasharray="3 3"/>
    <polyline points="${px},${fy - 12} ${px + 12},${fy - 12} ${px + 12},${fy}" fill="none" stroke="var(--text)" stroke-width="1.4"/>

    <!-- Equal-length ticks on PF and FP' -->
    <line x1="${px - 6}" y1="${(py + fy) / 2}" x2="${px + 6}" y2="${(py + fy) / 2}" stroke="var(--crimson)" stroke-width="1.8"/>
    <line x1="${px - 6}" y1="${(fy + ppy) / 2}" x2="${px + 6}" y2="${(fy + ppy) / 2}" stroke="var(--emerald)" stroke-width="1.8"/>

    <!-- Distance d double-arrow -->
    <line x1="${px - 26}" y1="${py + 4}" x2="${px - 26}" y2="${fy - 4}" stroke="var(--gold)" stroke-width="1.6" marker-start="url(#ex-m02-gold)" marker-end="url(#ex-m02-gold)"/>
    <text x="${px - 42}" y="${(py + fy) / 2 + 4}" fill="var(--gold)" font-size="12" font-weight="700" font-style="italic">d</text>

    <!-- Normal vector n -->
    <line x1="398" y1="146" x2="398" y2="76" stroke="var(--violet)" stroke-width="2.5" marker-end="url(#ex-m02-violet)"/>
    <text x="408" y="92" fill="var(--violet)" font-size="13" font-weight="700">n</text>

    <!-- Points P, F, P' -->
    <circle cx="${px}" cy="${py}" r="4.8" fill="var(--crimson)"/>
    <text x="${px + 10}" y="${py + 4}" fill="var(--crimson)" font-size="12.5" font-weight="700">P</text>

    <circle cx="${px}" cy="${fy}" r="4.5" fill="var(--sky)"/>
    <text x="${px + 16}" y="${fy + 16}" fill="var(--sky)" font-size="12" font-weight="700">F (Foot)</text>

    <circle cx="${px}" cy="${ppy}" r="4.8" fill="var(--emerald)"/>
    <text x="${px + 10}" y="${ppy + 5}" fill="var(--emerald)" font-size="12.5" font-weight="700">P′ (Image)</text>

    <!-- Formula card -->
    <rect x="466" y="42" width="162" height="202" rx="8" fill="var(--violet)" fill-opacity="0.06" stroke="var(--border-strong)" stroke-width="1"/>
    <text x="547" y="64" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">Key Vector Relations</text>
    <line x1="478" y1="74" x2="616" y2="74" stroke="var(--border-strong)" stroke-width="1"/>

    <text x="478" y="96" fill="var(--sky)" font-size="10.5" font-weight="700">Foot of ⊥ (F on π):</text>
    <text x="478" y="112" fill="var(--muted)" font-size="10" font-family="${SVG_MONO}">OF = OP + λ n</text>

    <text x="478" y="138" fill="var(--emerald)" font-size="10.5" font-weight="700">Midpoint / Reflection:</text>
    <text x="478" y="154" fill="var(--text)" font-size="10.5" font-family="${SVG_MONO}">OF = ½(OP + OP′)</text>
    <text x="478" y="170" fill="var(--muted)" font-size="10" font-family="${SVG_MONO}">OP′ = 2 OF − OP</text>

    <text x="478" y="198" fill="var(--gold)" font-size="10.5" font-weight="700">Shortest Distance d:</text>
    <text x="478" y="216" fill="var(--text)" font-size="10.5" font-family="${SVG_MONO}">d = |PF| = |(p−a)·n̂|</text>
  `;

  return {
    title: '3D Vectors: Foot of Perpendicular & Reflection in a Plane',
    caption: 'Point P projects orthogonally along normal n onto foot F in plane π at shortest distance d = |PF|; its reflection P′ satisfies the midpoint identity OF = ½(OP + OP′).',
    matchHint: 'plane perpendicular foot reflection distance normal',
    svg: svgWrap(640, 280, '3D vector diagram showing plane pi, normal vector n, point P, foot of perpendicular F, shortest distance d, and reflected point P prime', body),
  };
}

function buildMathComplexArgand() {
  // Left panel: Conjugate symmetry z = a + bi and z* = a - bi
  const lOx = 76;
  const lOy = 148;
  const zx = lOx + 148;
  const zy = lOy - 78;
  const zcy = lOy + 78;

  // Right panel: Parallelogram addition z1 + z2
  const rOx = 368;
  const rOy = 212;
  const z1x = rOx + 132;
  const z1y = rOy - 38;
  const z2x = rOx + 64;
  const z2y = rOy - 102;
  const sumX = rOx + 196;
  const sumY = rOy - 140;

  const body = `
    <defs>
      ${arrowMarker('ex-m03-axis', 'var(--muted)', 6)}
      ${arrowMarker('ex-m03-sky', 'var(--sky)', 7)}
      ${arrowMarker('ex-m03-crimson', 'var(--crimson)', 7)}
      ${arrowMarker('ex-m03-emerald', 'var(--emerald)', 7)}
      ${arrowMarker('ex-m03-gold', 'var(--gold)', 7)}
    </defs>

    <text x="160" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Conjugate Symmetry &amp; Modulus</text>
    <text x="480" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Parallelogram Vector Addition</text>
    <line x1="320" y1="14" x2="320" y2="268" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- LEFT PANEL: Axes -->
    <line x1="36" y1="${lOy}" x2="294" y2="${lOy}" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m03-axis)"/>
    <line x1="${lOx}" y1="252" x2="${lOx}" y2="40" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m03-axis)"/>
    <text x="284" y="${lOy - 8}" fill="var(--muted)" font-size="11" font-weight="700">Re</text>
    <text x="${lOx + 8}" y="48" fill="var(--muted)" font-size="11" font-weight="700">Im</text>

    <!-- Right triangle & mirror symmetry -->
    <line x1="${zx}" y1="${zy}" x2="${zx}" y2="${zcy}" stroke="var(--border-strong)" stroke-width="1.4" stroke-dasharray="4 3"/>
    <polyline points="${zx - 10},${lOy} ${zx - 10},${lOy - 10} ${zx},${lOy - 10}" fill="none" stroke="var(--muted)" stroke-width="1.2"/>
    <line x1="${zx - 5}" y1="${(lOy + zy) / 2}" x2="${zx + 5}" y2="${(lOy + zy) / 2}" stroke="var(--gold)" stroke-width="1.6"/>
    <line x1="${zx - 5}" y1="${(lOy + zcy) / 2}" x2="${zx + 5}" y2="${(lOy + zcy) / 2}" stroke="var(--gold)" stroke-width="1.6"/>

    <!-- Vectors z and z* -->
    <line x1="${lOx}" y1="${lOy}" x2="${zx}" y2="${zy}" stroke="var(--sky)" stroke-width="2.5" marker-end="url(#ex-m03-sky)"/>
    <line x1="${lOx}" y1="${lOy}" x2="${zx}" y2="${zcy}" stroke="var(--crimson)" stroke-width="2.5" marker-end="url(#ex-m03-crimson)"/>

    <text x="${zx + 6}" y="${zy - 4}" fill="var(--sky)" font-size="11.5" font-weight="700">z = a + bi</text>
    <text x="${zx + 6}" y="${zcy + 12}" fill="var(--crimson)" font-size="11.5" font-weight="700">z* = a − bi</text>
    <text x="${(lOx + zx) / 2 - 4}" y="${lOy + 15}" fill="var(--muted)" font-size="11" font-style="italic">a</text>
    <text x="${zx + 8}" y="${(lOy + zy) / 2 + 4}" fill="var(--muted)" font-size="11" font-style="italic">b</text>
    <text x="${zx + 8}" y="${(lOy + zcy) / 2 + 4}" fill="var(--muted)" font-size="11" font-style="italic">−b</text>
    <text x="${(lOx + zx) / 2 - 46}" y="${(lOy + zy) / 2 - 14}" fill="var(--sky)" font-size="10.5" font-weight="700">|z| = √(a²+b²)</text>
    <text x="160" y="268" text-anchor="middle" fill="var(--muted)" font-size="10">Reflection in Re axis: |z*| = |z|,  z·z* = a² + b²</text>

    <!-- RIGHT PANEL: Axes -->
    <line x1="340" y1="${rOy}" x2="616" y2="${rOy}" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m03-axis)"/>
    <line x1="${rOx}" y1="244" x2="${rOx}" y2="42" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m03-axis)"/>
    <text x="606" y="${rOy - 8}" fill="var(--muted)" font-size="11" font-weight="700">Re</text>
    <text x="${rOx + 8}" y="50" fill="var(--muted)" font-size="11" font-weight="700">Im</text>

    <!-- Parallelogram dashed edges -->
    <polygon points="${rOx},${rOy} ${z1x},${z1y} ${sumX},${sumY} ${z2x},${z2y}" fill="var(--gold)" fill-opacity="0.08"/>
    <line x1="${z1x}" y1="${z1y}" x2="${sumX}" y2="${sumY}" stroke="var(--emerald)" stroke-width="1.5" stroke-dasharray="4 3"/>
    <line x1="${z2x}" y1="${z2y}" x2="${sumX}" y2="${sumY}" stroke="var(--sky)" stroke-width="1.5" stroke-dasharray="4 3"/>

    <!-- Vectors z1, z2, z1 + z2 -->
    <line x1="${rOx}" y1="${rOy}" x2="${z1x}" y2="${z1y}" stroke="var(--sky)" stroke-width="2.4" marker-end="url(#ex-m03-sky)"/>
    <line x1="${rOx}" y1="${rOy}" x2="${z2x}" y2="${z2y}" stroke="var(--emerald)" stroke-width="2.4" marker-end="url(#ex-m03-emerald)"/>
    <line x1="${rOx}" y1="${rOy}" x2="${sumX}" y2="${sumY}" stroke="var(--gold)" stroke-width="2.6" marker-end="url(#ex-m03-gold)"/>

    <text x="${z1x + 8}" y="${z1y + 4}" fill="var(--sky)" font-size="11.5" font-weight="700">z₁</text>
    <text x="${z2x - 18}" y="${z2y - 4}" fill="var(--emerald)" font-size="11.5" font-weight="700">z₂</text>
    <text x="${sumX + 6}" y="${sumY - 4}" fill="var(--gold)" font-size="11.5" font-weight="700">z₁ + z₂</text>
    <text x="480" y="268" text-anchor="middle" fill="var(--muted)" font-size="10">Componentwise sum: (a₁ + a₂) + (b₁ + b₂)i</text>
  `;

  return {
    title: 'Argand Diagram: Conjugate Symmetry & Vector Addition',
    caption: 'In the Cartesian Argand plane, z = a + bi and its conjugate z* = a − bi are mirror images across the real axis with equal modulus |z| = √(a² + b²), while complex addition z₁ + z₂ follows the parallelogram law.',
    matchHint: 'argand conjugate modulus cartesian imaginary real',
    svg: svgWrap(640, 280, 'Argand diagram showing complex conjugate symmetry across the real axis and parallelogram vector addition', body),
  };
}

function buildMathCalculus() {
  // Left panel: 3 stationary point mini-curves
  const minCurve = samplePath((t) => [72 + t * 38, 168 - t * t * 48], -1.0, 1.0, 40);
  const maxCurve = samplePath((t) => [170 + t * 38, 118 + t * t * 48], -1.0, 1.0, 40);
  const infCurve = samplePath((t) => [268 + t * 36, 144 - t * t * t * 46], -1.0, 1.0, 40);

  // Right panel: Volume of revolution y = f(x) about x-axis
  const rOy = 150;
  const xA = 382;
  const xB = 584;
  const fVol = (u) => 34 + 18 * Math.sin(u * 2.4) + 14 * u; // u in [0, 1]
  const topCurve = samplePath((u) => [xA + u * (xB - xA), rOy - fVol(u)], 0, 1, 60);
  const botCurve = samplePath((u) => [xA + u * (xB - xA), rOy + fVol(u)], 0, 1, 60);

  const uDisc = 0.56;
  const discX = xA + uDisc * (xB - xA);
  const discR = fVol(uDisc);
  const dxPx = 14;
  const rA = fVol(0);
  const rB = fVol(1);

  const body = `
    <defs>
      ${arrowMarker('ex-m04-axis', 'var(--muted)', 6)}
      ${arrowMarker('ex-m04-emerald', 'var(--emerald)', 6)}
      ${arrowMarker('ex-m04-violet', 'var(--violet)', 6)}
    </defs>

    <text x="166" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Stationary Points (f′(x) = 0)</text>
    <text x="484" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Volume of Revolution (Disc Method)</text>
    <line x1="326" y1="14" x2="326" y2="268" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- LEFT PANEL: Local Min -->
    <rect x="24" y="42" width="96" height="196" rx="7" fill="var(--emerald)" fill-opacity="0.05" stroke="var(--border-strong)" stroke-width="1"/>
    <text x="72" y="64" text-anchor="middle" fill="var(--emerald)" font-size="11" font-weight="700">Local Min</text>
    <path d="${minCurve}" fill="none" stroke="var(--emerald)" stroke-width="2.4"/>
    <line x1="42" y1="168" x2="102" y2="168" stroke="var(--gold)" stroke-width="1.5" stroke-dasharray="4 3"/>
    <circle cx="72" cy="168" r="4" fill="var(--emerald)"/>
    <text x="72" y="198" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">f″(x) &gt; 0</text>
    <text x="72" y="216" text-anchor="middle" fill="var(--muted)" font-size="10">slope: − → 0 → +</text>

    <!-- Local Max -->
    <rect x="122" y="42" width="96" height="196" rx="7" fill="var(--crimson)" fill-opacity="0.05" stroke="var(--border-strong)" stroke-width="1"/>
    <text x="170" y="64" text-anchor="middle" fill="var(--crimson)" font-size="11" font-weight="700">Local Max</text>
    <path d="${maxCurve}" fill="none" stroke="var(--crimson)" stroke-width="2.4"/>
    <line x1="140" y1="118" x2="200" y2="118" stroke="var(--gold)" stroke-width="1.5" stroke-dasharray="4 3"/>
    <circle cx="170" cy="118" r="4" fill="var(--crimson)"/>
    <text x="170" y="198" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">f″(x) &lt; 0</text>
    <text x="170" y="216" text-anchor="middle" fill="var(--muted)" font-size="10">slope: + → 0 → −</text>

    <!-- Inflection y = x^3 -->
    <rect x="220" y="42" width="96" height="196" rx="7" fill="var(--violet)" fill-opacity="0.05" stroke="var(--border-strong)" stroke-width="1"/>
    <text x="268" y="64" text-anchor="middle" fill="var(--violet)" font-size="11" font-weight="700">Inflection</text>
    <path d="${infCurve}" fill="none" stroke="var(--violet)" stroke-width="2.4"/>
    <line x1="238" y1="144" x2="298" y2="144" stroke="var(--gold)" stroke-width="1.5" stroke-dasharray="4 3"/>
    <circle cx="268" cy="144" r="4" fill="var(--violet)"/>
    <text x="268" y="198" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">f″(x) = 0</text>
    <text x="268" y="216" text-anchor="middle" fill="var(--muted)" font-size="10">y = x³ (+ → 0 → +)</text>

    <text x="166" y="264" text-anchor="middle" fill="var(--muted)" font-size="10">Horizontal tangent (dashed) at every stationary point</text>

    <!-- RIGHT PANEL: Volume of Revolution -->
    <line x1="342" y1="${rOy}" x2="624" y2="${rOy}" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m04-axis)"/>
    <line x1="358" y1="244" x2="358" y2="42" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m04-axis)"/>
    <text x="616" y="${rOy - 8}" fill="var(--muted)" font-size="11" font-style="italic">x</text>
    <text x="366" y="50" fill="var(--muted)" font-size="11" font-style="italic">y</text>

    <!-- Solid silhouette & end ellipses -->
    <ellipse cx="${xA}" cy="${rOy}" rx="9" ry="${rA.toFixed(1)}" fill="var(--sky)" fill-opacity="0.12" stroke="var(--sky)" stroke-width="1.4"/>
    <ellipse cx="${xB}" cy="${rOy}" rx="12" ry="${rB.toFixed(1)}" fill="var(--sky)" fill-opacity="0.12" stroke="var(--sky)" stroke-width="1.4"/>
    <path d="${topCurve}" fill="none" stroke="var(--sky)" stroke-width="2.4"/>
    <path d="${botCurve}" fill="none" stroke="var(--sky)" stroke-width="1.6" stroke-dasharray="4 3"/>

    <!-- Representative disc slice -->
    <rect x="${(discX - dxPx / 2).toFixed(1)}" y="${(rOy - discR).toFixed(1)}" width="${dxPx}" height="${(2 * discR).toFixed(1)}" fill="var(--emerald)" fill-opacity="0.22"/>
    <ellipse cx="${(discX - dxPx / 2).toFixed(1)}" cy="${rOy}" rx="8" ry="${discR.toFixed(1)}" fill="var(--emerald)" fill-opacity="0.24" stroke="var(--emerald)" stroke-width="1.8"/>
    <ellipse cx="${(discX + dxPx / 2).toFixed(1)}" cy="${rOy}" rx="8" ry="${discR.toFixed(1)}" fill="none" stroke="var(--emerald)" stroke-width="1.6"/>

    <!-- Radius y and thickness dx -->
    <line x1="${(discX - dxPx / 2).toFixed(1)}" y1="${rOy}" x2="${(discX - dxPx / 2).toFixed(1)}" y2="${(rOy - discR + 4).toFixed(1)}" stroke="var(--gold)" stroke-width="2" marker-end="url(#ex-m04-emerald)"/>
    <text x="${(discX - dxPx / 2 - 14).toFixed(1)}" y="${(rOy - discR / 2 + 4).toFixed(1)}" fill="var(--gold)" font-size="11.5" font-weight="700" font-style="italic">y</text>
    <text x="${discX.toFixed(1)}" y="${(rOy - discR - 8).toFixed(1)}" text-anchor="middle" fill="var(--emerald)" font-size="10.5" font-weight="700">dx</text>

    <!-- 2pi rotation arrow -->
    <path d="M 604,${rOy - 16} A 8 18 0 1 1 604,${rOy + 16}" fill="none" stroke="var(--violet)" stroke-width="1.8" marker-end="url(#ex-m04-violet)"/>
    <text x="615" y="${rOy + 28}" fill="var(--violet)" font-size="10.5" font-weight="700">2π</text>

    <!-- Limits a, b and formula -->
    <text x="${xA}" y="${(rOy + rA + 16).toFixed(1)}" text-anchor="middle" fill="var(--muted)" font-size="11" font-style="italic">a</text>
    <text x="${xB}" y="${(rOy + rB + 16).toFixed(1)}" text-anchor="middle" fill="var(--muted)" font-size="11" font-style="italic">b</text>
    <text x="484" y="264" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">V = π ∫ₐᵇ y² dx   (disc dV = πy² dx)</text>
  `;

  return {
    title: 'Stationary Points & Volume of Revolution',
    caption: 'Left: second-derivative classification of stationary points (local minimum, local maximum, and horizontal point of inflection). Right: rotating y = f(x) by 2π about the x-axis sums thin discs of volume πy² dx.',
    matchHint: 'stationary inflection volume revolution disc integration',
    svg: svgWrap(640, 280, 'Two-panel calculus diagram comparing stationary point types and the disc method for volume of revolution', body),
  };
}

function buildMathRegression() {
  // Left panel: linear scatter + residuals
  const lOx = 46;
  const lOy = 228;
  const pts = [
    [1.0, 1.4], [1.6, 1.3], [2.2, 2.5], [2.8, 2.2], [3.5, 3.4],
    [4.2, 3.1], [4.9, 4.5], [5.5, 4.2], [6.2, 5.2], [6.8, 5.8],
  ];
  const lSx = 34;
  const lSy = 26;
  const lx = (x) => lOx + x * lSx;
  const ly = (y) => lOy - y * lSy;
  // Best-fit line approx y = 0.55 + 0.75x
  const yHat = (x) => 0.55 + 0.75 * x;

  const residuals = pts
    .map(([x, y]) => `<line x1="${lx(x).toFixed(1)}" y1="${ly(y).toFixed(1)}" x2="${lx(x).toFixed(1)}" y2="${ly(yHat(x)).toFixed(1)}" stroke="var(--crimson)" stroke-width="1.8"/>`)
    .join('');
  const dotsL = pts
    .map(([x, y]) => `<circle cx="${lx(x).toFixed(1)}" cy="${ly(y).toFixed(1)}" r="3.8" fill="var(--sky)"/>`)
    .join('');

  // Right panel: symmetric parabola y = x^2 with r = 0
  const rOx = 480;
  const rOy = 222;
  const rSx = 34;
  const rSy = 17;
  const rx = (x) => rOx + x * rSx;
  const ry = (y) => rOy - y * rSy;
  const paraPath = samplePath((x) => [rx(x), ry(x * x)], -3.1, 3.1, 70);
  const paraPts = [-3, -2, -1, 0, 1, 2, 3]
    .map((x) => `<circle cx="${rx(x).toFixed(1)}" cy="${ry(x * x).toFixed(1)}" r="4.2" fill="var(--violet)"/>`)
    .join('');
  const meanY = (9 + 4 + 1 + 0 + 1 + 4 + 9) / 7; // 4.0

  const body = `
    <defs>
      ${arrowMarker('ex-m05-axis', 'var(--muted)', 6)}
    </defs>

    <text x="160" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Linear Fit &amp; Vertical Residuals</text>
    <text x="480" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Non-Linearity Trap (r = 0)</text>
    <line x1="320" y1="14" x2="320" y2="268" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- LEFT PANEL -->
    <line x1="34" y1="${lOy}" x2="298" y2="${lOy}" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m05-axis)"/>
    <line x1="${lOx}" y1="242" x2="${lOx}" y2="38" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m05-axis)"/>
    <text x="292" y="${lOy + 15}" fill="var(--muted)" font-size="11" font-style="italic">x</text>
    <text x="${lOx - 14}" y="48" fill="var(--muted)" font-size="11" font-style="italic">y</text>

    <!-- Regression line -->
    <line x1="${lx(0.4).toFixed(1)}" y1="${ly(yHat(0.4)).toFixed(1)}" x2="${lx(7.2).toFixed(1)}" y2="${ly(yHat(7.2)).toFixed(1)}" stroke="var(--emerald)" stroke-width="2.4"/>
    ${residuals}
    ${dotsL}

    <text x="64" y="64" fill="var(--emerald)" font-size="11" font-weight="700">ŷ = a + bx  (r ≈ +0.96)</text>
    <text x="64" y="80" fill="var(--crimson)" font-size="10.5" font-weight="700">eᵢ = yᵢ − ŷᵢ  (minimise Σeᵢ²)</text>
    <text x="160" y="264" text-anchor="middle" fill="var(--muted)" font-size="10">Least-squares minimises sum of squared vertical residuals</text>

    <!-- RIGHT PANEL -->
    <line x1="348" y1="${rOy}" x2="616" y2="${rOy}" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m05-axis)"/>
    <line x1="${rOx}" y1="240" x2="${rOx}" y2="38" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m05-axis)"/>
    <text x="608" y="${rOy + 15}" fill="var(--muted)" font-size="11" font-style="italic">x</text>
    <text x="${rOx + 8}" y="48" fill="var(--muted)" font-size="11" font-style="italic">y</text>

    <!-- Flat linear regression line y = mean -->
    <line x1="364" y1="${ry(meanY).toFixed(1)}" x2="598" y2="${ry(meanY).toFixed(1)}" stroke="var(--gold)" stroke-width="2" stroke-dasharray="6 4"/>
    <text x="546" y="${(ry(meanY) - 8).toFixed(1)}" fill="var(--gold)" font-size="10.5" font-weight="700">ŷ = ȳ (slope 0)</text>

    <!-- Perfect parabola y = x^2 -->
    <path d="${paraPath}" fill="none" stroke="var(--violet)" stroke-width="2" stroke-dasharray="4 3" opacity="0.75"/>
    ${paraPts}

    <rect x="444" y="68" width="72" height="26" rx="6" fill="var(--crimson)" fill-opacity="0.14" stroke="var(--crimson)" stroke-width="1.3"/>
    <text x="480" y="85" text-anchor="middle" fill="var(--crimson)" font-size="12" font-weight="700">r = 0</text>
    <text x="480" y="264" text-anchor="middle" fill="var(--muted)" font-size="10">Perfect y = x² relation, yet linear correlation r = 0!</text>
  `;

  return {
    title: 'Correlation r vs Non-Linearity & Least-Squares Residuals',
    caption: 'Left: least-squares regression line y = a + bx minimises Σeᵢ² of vertical residuals. Right: a symmetric y = x² dataset has r = 0 because Pearson r measures only linear association.',
    matchHint: 'correlation regression scatter residual linear',
    svg: svgWrap(640, 280, 'Two-panel statistics diagram comparing linear regression residuals and a symmetric parabola with zero linear correlation', body),
  };
}

function buildMathNumMethods() {
  // Left panel: Newton-Raphson on f(x) = 0.28 x^2 - 0.55, root alpha = sqrt(0.55/0.28) ~ 1.4015
  const lOx = 46;
  const lOy = 210;
  const lSx = 66;
  const lSy = 54;
  const lx = (x) => lOx + x * lSx;
  const ly = (y) => lOy - y * lSy;
  const f = (x) => 0.28 * x * x - 0.55;
  const fp = (x) => 0.56 * x;
  const alphaL = Math.sqrt(0.55 / 0.28);

  const x0 = 3.25;
  const y0 = f(x0);
  const x1 = x0 - y0 / fp(x0);
  const y1 = f(x1);
  const x2 = x1 - y1 / fp(x1);

  const nrCurve = samplePath((x) => [lx(x), ly(f(x))], 0.2, 3.55, 70);

  // Right panel: Fixed-point cobweb on F(x) = 2.5 - 0.16 x^2, fixed point ~ 1.912, |F'| ~ 0.61 < 1
  const rOx = 360;
  const rOy = 228;
  const rSx = 74;
  const rSy = 58;
  const rx = (x) => rOx + x * rSx;
  const ry = (y) => rOy - y * rSy;
  const F = (x) => 2.5 - 0.16 * x * x;

  const fpCurve = samplePath((x) => [rx(x), ry(F(x))], 0.0, 3.2, 60);
  // Build cobweb steps from u0 = 0.55
  const webPts = [];
  let u = 0.55;
  webPts.push(`M${rx(u).toFixed(1)},${rOy.toFixed(1)}`);
  for (let i = 0; i < 6; i++) {
    const v = F(u);
    webPts.push(`L${rx(u).toFixed(1)},${ry(v).toFixed(1)}`);
    webPts.push(`L${rx(v).toFixed(1)},${ry(v).toFixed(1)}`);
    u = v;
  }
  const alphaR = (-1 + Math.sqrt(1 + 4 * 0.16 * 2.5)) / (2 * 0.16);

  const body = `
    <defs>
      ${arrowMarker('ex-m06-axis', 'var(--muted)', 6)}
      ${arrowMarker('ex-m06-crimson', 'var(--crimson)', 6)}
      ${arrowMarker('ex-m06-emerald', 'var(--emerald)', 6)}
    </defs>

    <text x="160" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Newton–Raphson Tangents</text>
    <text x="480" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Fixed-Point Cobweb (|F′(α)| &lt; 1)</text>
    <line x1="320" y1="14" x2="320" y2="268" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- LEFT PANEL -->
    <line x1="32" y1="${lOy}" x2="300" y2="${lOy}" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m06-axis)"/>
    <line x1="${lOx}" y1="244" x2="${lOx}" y2="38" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m06-axis)"/>

    <path d="${nrCurve}" fill="none" stroke="var(--sky)" stroke-width="2.5"/>

    <!-- Step 0 -> 1 -->
    <line x1="${lx(x0).toFixed(1)}" y1="${lOy}" x2="${lx(x0).toFixed(1)}" y2="${ly(y0).toFixed(1)}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>
    <line x1="${lx(x0).toFixed(1)}" y1="${ly(y0).toFixed(1)}" x2="${lx(x1).toFixed(1)}" y2="${lOy}" stroke="var(--crimson)" stroke-width="2" marker-end="url(#ex-m06-crimson)"/>
    <circle cx="${lx(x0).toFixed(1)}" cy="${ly(y0).toFixed(1)}" r="3.5" fill="var(--crimson)"/>

    <!-- Step 1 -> 2 -->
    <line x1="${lx(x1).toFixed(1)}" y1="${lOy}" x2="${lx(x1).toFixed(1)}" y2="${ly(y1).toFixed(1)}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>
    <line x1="${lx(x1).toFixed(1)}" y1="${ly(y1).toFixed(1)}" x2="${lx(x2).toFixed(1)}" y2="${lOy}" stroke="var(--emerald)" stroke-width="2" marker-end="url(#ex-m06-emerald)"/>
    <circle cx="${lx(x1).toFixed(1)}" cy="${ly(y1).toFixed(1)}" r="3.5" fill="var(--emerald)"/>

    <!-- Root alpha -->
    <circle cx="${lx(alphaL).toFixed(1)}" cy="${lOy}" r="4.2" fill="var(--gold)"/>
    <text x="${lx(alphaL) - 14}" y="${lOy + 16}" fill="var(--gold)" font-size="11" font-weight="700">α</text>
    <text x="${lx(x2) + 4}" y="${lOy + 16}" fill="var(--emerald)" font-size="10.5" font-weight="700">x₂</text>
    <text x="${lx(x1) - 4}" y="${lOy + 16}" fill="var(--crimson)" font-size="10.5" font-weight="700">x₁</text>
    <text x="${lx(x0) - 4}" y="${lOy + 16}" fill="var(--text)" font-size="10.5" font-weight="700">x₀</text>

    <text x="160" y="264" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-family="${SVG_MONO}">xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ)</text>

    <!-- RIGHT PANEL -->
    <line x1="344" y1="${rOy}" x2="616" y2="${rOy}" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m06-axis)"/>
    <line x1="${rOx}" y1="244" x2="${rOx}" y2="38" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-m06-axis)"/>

    <!-- Line y = x -->
    <line x1="${rx(0).toFixed(1)}" y1="${ry(0).toFixed(1)}" x2="${rx(3.0).toFixed(1)}" y2="${ry(3.0).toFixed(1)}" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 4"/>
    <text x="${rx(2.65).toFixed(1)}" y="${(ry(2.65) - 10).toFixed(1)}" fill="var(--muted)" font-size="10.5" font-weight="700">y = x</text>

    <!-- Curve y = F(x) -->
    <path d="${fpCurve}" fill="none" stroke="var(--sky)" stroke-width="2.4"/>
    <text x="${rx(0.18).toFixed(1)}" y="${(ry(2.5) - 6).toFixed(1)}" fill="var(--sky)" font-size="10.5" font-weight="700">y = F(x)</text>

    <!-- Cobweb path -->
    <path d="${webPts.join(' ')}" fill="none" stroke="var(--emerald)" stroke-width="1.7"/>
    <circle cx="${rx(alphaR).toFixed(1)}" cy="${ry(alphaR).toFixed(1)}" r="4.2" fill="var(--gold)"/>
    <text x="${(rx(alphaR) + 8).toFixed(1)}" y="${(ry(alphaR) - 6).toFixed(1)}" fill="var(--gold)" font-size="11" font-weight="700">α</text>
    <text x="${(rx(0.55) - 6).toFixed(1)}" y="${rOy + 15}" fill="var(--emerald)" font-size="10.5" font-weight="700">x₀</text>

    <text x="480" y="264" text-anchor="middle" fill="var(--muted)" font-size="10.5">Converging spiral: xₙ₊₁ = F(xₙ) → α</text>
  `;

  return {
    title: 'Newton–Raphson Tangent Steps vs Fixed-Point Cobweb',
    caption: 'Left: Newton–Raphson follows successive tangent lines from x₀ → x₁ → x₂ rapidly toward root α. Right: fixed-point iteration xₙ₊₁ = F(xₙ) spirals into α whenever |F′(α)| < 1.',
    matchHint: 'newton raphson fixed point iteration convergence numerical',
    svg: svgWrap(640, 280, 'Two-panel numerical methods diagram comparing Newton-Raphson tangent iterations and fixed-point cobweb convergence', body),
  };
}

function buildMathEigenAction() {
  const lCx = 148;
  const lCy = 148;
  const rCx = 478;
  const rCy = 148;
  const r = 56;
  const ang = (24 * Math.PI) / 180; // 24 deg CCW
  const c = Math.cos(ang);
  const s = Math.sin(ang);

  const lam1 = 1.85;
  const lam2 = 0.62;

  // Unit eigenvectors (v1 along +ang, v2 along +ang + 90 deg)
  const v1x = r * c;
  const v1y = -r * s;
  const v2x = -r * s;
  const v2y = -r * c;

  const body = `
    <defs>
      ${arrowMarker('ex-m07-axis', 'var(--muted)', 6)}
      ${arrowMarker('ex-m07-emerald', 'var(--emerald)', 7)}
      ${arrowMarker('ex-m07-crimson', 'var(--crimson)', 7)}
      ${arrowMarker('ex-m07-gold', 'var(--gold)', 8)}
    </defs>

    <text x="${lCx}" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Unit Circle (Input x)</text>
    <text x="${rCx}" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Image Ellipse (Output Ax)</text>

    <!-- LEFT PANEL -->
    <line x1="56" y1="${lCy}" x2="246" y2="${lCy}" stroke="var(--border-strong)" stroke-width="1.2" marker-end="url(#ex-m07-axis)"/>
    <line x1="${lCx}" y1="242" x2="${lCx}" y2="48" stroke="var(--border-strong)" stroke-width="1.2" marker-end="url(#ex-m07-axis)"/>

    <circle cx="${lCx}" cy="${lCy}" r="${r}" fill="var(--sky)" fill-opacity="0.10" stroke="var(--sky)" stroke-width="2.2"/>

    <!-- Eigenvectors v1, v2 -->
    <line x1="${lCx}" y1="${lCy}" x2="${(lCx + v1x).toFixed(1)}" y2="${(lCy + v1y).toFixed(1)}" stroke="var(--emerald)" stroke-width="2.5" marker-end="url(#ex-m07-emerald)"/>
    <line x1="${lCx}" y1="${lCy}" x2="${(lCx + v2x).toFixed(1)}" y2="${(lCy + v2y).toFixed(1)}" stroke="var(--crimson)" stroke-width="2.5" marker-end="url(#ex-m07-crimson)"/>

    <text x="${(lCx + v1x + 8).toFixed(1)}" y="${(lCy + v1y - 4).toFixed(1)}" fill="var(--emerald)" font-size="12" font-weight="700">v₁</text>
    <text x="${(lCx + v2x - 16).toFixed(1)}" y="${(lCy + v2y - 4).toFixed(1)}" fill="var(--crimson)" font-size="12" font-weight="700">v₂</text>
    <text x="${lCx}" y="264" text-anchor="middle" fill="var(--muted)" font-size="10.5">‖x‖ = 1  (unit eigenvectors v₁, v₂)</text>

    <!-- MIDDLE TRANSFORMATION ARROW -->
    <line x1="266" y1="148" x2="334" y2="148" stroke="var(--gold)" stroke-width="2.8" marker-end="url(#ex-m07-gold)"/>
    <text x="300" y="136" text-anchor="middle" fill="var(--gold)" font-size="13" font-weight="700">A</text>
    <text x="300" y="168" text-anchor="middle" fill="var(--muted)" font-size="10.5">x ↦ Ax</text>

    <!-- RIGHT PANEL -->
    <line x1="360" y1="${rCy}" x2="606" y2="${rCy}" stroke="var(--border-strong)" stroke-width="1.2" marker-end="url(#ex-m07-axis)"/>
    <line x1="${rCx}" y1="242" x2="${rCx}" y2="48" stroke="var(--border-strong)" stroke-width="1.2" marker-end="url(#ex-m07-axis)"/>

    <!-- Reference unit circle dashed -->
    <circle cx="${rCx}" cy="${rCy}" r="${r}" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.6"/>

    <!-- Transformed ellipse rotated -24 deg -->
    <g transform="rotate(-24 ${rCx} ${rCy})">
      <ellipse cx="${rCx}" cy="${rCy}" rx="${(r * lam1).toFixed(1)}" ry="${(r * lam2).toFixed(1)}" fill="var(--violet)" fill-opacity="0.11" stroke="var(--violet)" stroke-width="2.4"/>
    </g>

    <!-- Scaled eigenvectors -->
    <line x1="${rCx}" y1="${rCy}" x2="${(rCx + lam1 * v1x).toFixed(1)}" y2="${(rCy + lam1 * v1y).toFixed(1)}" stroke="var(--emerald)" stroke-width="2.6" marker-end="url(#ex-m07-emerald)"/>
    <line x1="${rCx}" y1="${rCy}" x2="${(rCx + lam2 * v2x).toFixed(1)}" y2="${(rCy + lam2 * v2y).toFixed(1)}" stroke="var(--crimson)" stroke-width="2.6" marker-end="url(#ex-m07-crimson)"/>

    <text x="${(rCx + lam1 * v1x - 16).toFixed(1)}" y="${(rCy + lam1 * v1y - 12).toFixed(1)}" fill="var(--emerald)" font-size="11.5" font-weight="700">λ₁v₁ (stretch)</text>
    <text x="${(rCx + lam2 * v2x - 42).toFixed(1)}" y="${(rCy + lam2 * v2y - 8).toFixed(1)}" fill="var(--crimson)" font-size="11.5" font-weight="700">λ₂v₂</text>
    <text x="${rCx}" y="264" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="600">Av = λv: eigenvectors keep direction, scale by λ</text>
  `;

  return {
    title: 'Eigenvalues & Eigenvectors: Action of Matrix A on the Unit Circle',
    caption: 'A linear transformation A maps the unit circle to an ellipse whose principal semi-axes align with eigenvectors v₁, v₂ scaled by eigenvalues λ₁, λ₂.',
    matchHint: 'eigenvalue eigenvector matrix diagonalisation linear transformation',
    svg: svgWrap(640, 280, 'Diagram showing matrix A transforming the unit circle into an ellipse with eigenvectors scaled by eigenvalues', body),
  };
}

function buildMathOlyGeo() {
  // Left panel: Cyclic quadrilateral
  const lCx = 152;
  const lCy = 142;
  const lR = 84;
  const ptOn = (cx, cy, r, deg) => {
    const a = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const A = ptOn(lCx, lCy, lR, -142);
  const B = ptOn(lCx, lCy, lR, -38);
  const C = ptOn(lCx, lCy, lR, 32);
  const D = ptOn(lCx, lCy, lR, 146);

  // Right panel: Power of a Point from external P
  const rCx = 514;
  const rCy = 142;
  const rR = 72;
  const Px = 344;
  const Py = 142;
  const dist = rCx - Px; // 170

  // Exact tangent point T (upper): cos(phi) = rR / dist
  const phi = Math.acos(rR / dist);
  const Tx = rCx - rR * Math.cos(phi);
  const Ty = rCy - rR * Math.sin(phi);

  // Exact secant intersections for angle theta from horizontal
  function secantPts(thetaDeg) {
    const th = (thetaDeg * Math.PI) / 180;
    const dx = Math.cos(th);
    const dy = Math.sin(th);
    // Solve (Px + t dx - rCx)^2 + (Py + t dy - rCy)^2 = rR^2
    // With Py = rCy, let u = Px - rCx = -dist:
    // t^2 + 2 u dx t + (u^2 - rR^2) = 0
    const b = -2 * dist * dx;
    const disc = b * b - 4 * (dist * dist - rR * rR);
    const sq = Math.sqrt(disc);
    const t1 = (-b - sq) / 2;
    const t2 = (-b + sq) / 2;
    return [
      [Px + t1 * dx, Py + t1 * dy],
      [Px + t2 * dx, Py + t2 * dy],
    ];
  }
  const [sA, sB] = secantPts(-8);
  const [sC, sD] = secantPts(14);

  const body = `
    <text x="152" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Cyclic Quadrilateral</text>
    <text x="476" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Power of a Point</text>
    <line x1="310" y1="14" x2="310" y2="268" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- LEFT PANEL: Circle & Cyclic Quad -->
    <circle cx="${lCx}" cy="${lCy}" r="${lR}" fill="var(--sky)" fill-opacity="0.06" stroke="var(--sky)" stroke-width="2"/>
    <polygon points="${A[0].toFixed(1)},${A[1].toFixed(1)} ${B[0].toFixed(1)},${B[1].toFixed(1)} ${C[0].toFixed(1)},${C[1].toFixed(1)} ${D[0].toFixed(1)},${D[1].toFixed(1)}" fill="var(--violet)" fill-opacity="0.09" stroke="var(--text)" stroke-width="1.8"/>

    <!-- Angle highlights at A (alpha) and C (beta) -->
    <circle cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="4" fill="var(--emerald)"/>
    <circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="3.5" fill="var(--text)"/>
    <circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="4" fill="var(--crimson)"/>
    <circle cx="${D[0].toFixed(1)}" cy="${D[1].toFixed(1)}" r="3.5" fill="var(--text)"/>

    <text x="${(A[0] - 16).toFixed(1)}" y="${(A[1] - 6).toFixed(1)}" fill="var(--emerald)" font-size="12" font-weight="700">A</text>
    <text x="${(A[0] + 10).toFixed(1)}" y="${(A[1] + 22).toFixed(1)}" fill="var(--emerald)" font-size="12" font-weight="700" font-style="italic">α</text>

    <text x="${(B[0] + 8).toFixed(1)}" y="${(B[1] - 6).toFixed(1)}" fill="var(--text)" font-size="12" font-weight="700">B</text>

    <text x="${(C[0] + 9).toFixed(1)}" y="${(C[1] + 8).toFixed(1)}" fill="var(--crimson)" font-size="12" font-weight="700">C</text>
    <text x="${(C[0] - 22).toFixed(1)}" y="${(C[1] - 6).toFixed(1)}" fill="var(--crimson)" font-size="12" font-weight="700" font-style="italic">β</text>

    <text x="${(D[0] - 18).toFixed(1)}" y="${(D[1] + 10).toFixed(1)}" fill="var(--text)" font-size="12" font-weight="700">D</text>

    <text x="152" y="256" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">α + β = 180°</text>
    <text x="152" y="271" text-anchor="middle" fill="var(--muted)" font-size="10">Opposite angles of a cyclic quad are supplementary</text>

    <!-- RIGHT PANEL: Power of a Point -->
    <circle cx="${rCx}" cy="${rCy}" r="${rR}" fill="var(--sky)" fill-opacity="0.06" stroke="var(--sky)" stroke-width="2"/>
    <circle cx="${rCx}" cy="${rCy}" r="3" fill="var(--muted)"/>
    <text x="${rCx + 6}" y="${rCy + 12}" fill="var(--muted)" font-size="10.5">O</text>

    <!-- Radius OT (dashed) -->
    <line x1="${rCx}" y1="${rCy}" x2="${Tx.toFixed(1)}" y2="${Ty.toFixed(1)}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>

    <!-- Tangent PT -->
    <line x1="${Px}" y1="${Py}" x2="${Tx.toFixed(1)}" y2="${Ty.toFixed(1)}" stroke="var(--gold)" stroke-width="2.3"/>
    <!-- Secants PAB and PCD -->
    <line x1="${Px}" y1="${Py}" x2="${sB[0].toFixed(1)}" y2="${sB[1].toFixed(1)}" stroke="var(--sky)" stroke-width="2"/>
    <line x1="${Px}" y1="${Py}" x2="${sD[0].toFixed(1)}" y2="${sD[1].toFixed(1)}" stroke="var(--emerald)" stroke-width="2"/>

    <!-- Points P, T, A, B, C, D -->
    <circle cx="${Px}" cy="${Py}" r="4.2" fill="var(--crimson)"/>
    <text x="${Px - 14}" y="${Py + 4}" fill="var(--crimson)" font-size="12" font-weight="700">P</text>

    <circle cx="${Tx.toFixed(1)}" cy="${Ty.toFixed(1)}" r="3.8" fill="var(--gold)"/>
    <text x="${(Tx - 6).toFixed(1)}" y="${(Ty - 9).toFixed(1)}" fill="var(--gold)" font-size="11.5" font-weight="700">T</text>

    <circle cx="${sA[0].toFixed(1)}" cy="${sA[1].toFixed(1)}" r="3.5" fill="var(--sky)"/>
    <text x="${(sA[0] - 12).toFixed(1)}" y="${(sA[1] - 7).toFixed(1)}" fill="var(--sky)" font-size="11" font-weight="700">A</text>
    <circle cx="${sB[0].toFixed(1)}" cy="${sB[1].toFixed(1)}" r="3.5" fill="var(--sky)"/>
    <text x="${(sB[0] + 6).toFixed(1)}" y="${(sB[1] + 2).toFixed(1)}" fill="var(--sky)" font-size="11" font-weight="700">B</text>

    <circle cx="${sC[0].toFixed(1)}" cy="${sC[1].toFixed(1)}" r="3.5" fill="var(--emerald)"/>
    <text x="${(sC[0] - 12).toFixed(1)}" y="${(sC[1] + 14).toFixed(1)}" fill="var(--emerald)" font-size="11" font-weight="700">C</text>
    <circle cx="${sD[0].toFixed(1)}" cy="${sD[1].toFixed(1)}" r="3.5" fill="var(--emerald)"/>
    <text x="${(sD[0] + 6).toFixed(1)}" y="${(sD[1] + 10).toFixed(1)}" fill="var(--emerald)" font-size="11" font-weight="700">D</text>

    <text x="476" y="256" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">PA · PB = PC · PD = PT²</text>
    <text x="476" y="271" text-anchor="middle" fill="var(--muted)" font-size="10">Secant–secant &amp; secant–tangent Power of a Point</text>
  `;

  return {
    title: 'Cyclic Quadrilateral & Power of a Point',
    caption: 'Left: opposite angles of a cyclic quadrilateral sum to 180° (α + β = 180°). Right: for any external point P, the product of secant segments equals the square of the tangent length: PA · PB = PC · PD = PT².',
    matchHint: 'cyclic circle power point chord tangent angle',
    svg: svgWrap(640, 280, 'Two-panel Olympiad geometry diagram showing cyclic quadrilateral opposite angles and Power of a Point secants and tangent', body),
  };
}

function buildMathBlackScholes() {
  // European Call Option: K = 100, r = 0.05, sigma = 0.35, T = 1.0
  const K = 100;
  const r = 0.05;
  const sig = 0.35;
  const T = 1.0;

  function bsCall(S) {
    if (S <= 0.001) return 0;
    const d1 = (Math.log(S / K) + (r + 0.5 * sig * sig) * T) / (sig * Math.sqrt(T));
    const d2 = d1 - sig * Math.sqrt(T);
    return S * normalCdf(d1) - K * Math.exp(-r * T) * normalCdf(d2);
  }

  // Map S in [20, 180] -> x in [72, 584]; Value in [0, 90] -> y in [230, 44]
  const toX = (S) => 72 + ((S - 20) / 160) * 512;
  const toY = (v) => 230 - (v / 90) * 186;

  const bsPath = samplePath((S) => [toX(S), toY(bsCall(S))], 20, 180, 90);
  // Shaded time-value polygon between BS curve and hockey-stick payoff
  const shadeTop = [];
  for (let i = 0; i <= 60; i++) {
    const S = 20 + (160 * i) / 60;
    shadeTop.push(`${i === 0 ? 'M' : 'L'}${toX(S).toFixed(1)},${toY(bsCall(S)).toFixed(1)}`);
  }
  const shadePath = `${shadeTop.join(' ')} L${toX(180).toFixed(1)},${toY(80).toFixed(1)} L${toX(K).toFixed(1)},${toY(0).toFixed(1)} L${toX(20).toFixed(1)},${toY(0).toFixed(1)} Z`;

  // Highlight at S = 115
  const sMark = 115;
  const cMark = bsCall(sMark);
  const pMark = sMark - K;
  const xM = toX(sMark);

  const body = `
    <defs>
      ${arrowMarker('ex-m09-axis', 'var(--muted)', 6)}
      ${arrowMarker('ex-m09-emerald', 'var(--emerald)', 6)}
      ${arrowMarker('ex-m09-gold', 'var(--gold)', 6)}
    </defs>

    <text x="320" y="22" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">European Call Option: Black–Scholes C(S, t) vs Expiry Payoff</text>

    <!-- Axes -->
    <line x1="60" y1="230" x2="604" y2="230" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ex-m09-axis)"/>
    <line x1="72" y1="242" x2="72" y2="36" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ex-m09-axis)"/>
    <text x="596" y="248" fill="var(--muted)" font-size="11" font-weight="700">Spot Price S</text>
    <text x="80" y="46" fill="var(--muted)" font-size="11" font-weight="700">Option Value</text>

    <!-- Strike K reference line -->
    <line x1="${toX(K).toFixed(1)}" y1="46" x2="${toX(K).toFixed(1)}" y2="230" stroke="var(--border-strong)" stroke-width="1.3" stroke-dasharray="4 3"/>
    <text x="${toX(K).toFixed(1)}" y="246" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">K (Strike)</text>
    <text x="${toX(60).toFixed(1)}" y="246" text-anchor="middle" fill="var(--muted)" font-size="10">OTM (S &lt; K)</text>
    <text x="${toX(148).toFixed(1)}" y="246" text-anchor="middle" fill="var(--muted)" font-size="10">ITM (S &gt; K)</text>

    <!-- Shaded time value region -->
    <path d="${shadePath}" fill="var(--emerald)" fill-opacity="0.12"/>

    <!-- Hockey-stick payoff max(S - K, 0) -->
    <polyline points="${toX(20).toFixed(1)},${toY(0).toFixed(1)} ${toX(K).toFixed(1)},${toY(0).toFixed(1)} ${toX(180).toFixed(1)},${toY(80).toFixed(1)}" fill="none" stroke="var(--crimson)" stroke-width="2.2" stroke-dasharray="6 4"/>

    <!-- Smooth convex Black-Scholes curve -->
    <path d="${bsPath}" fill="none" stroke="var(--sky)" stroke-width="2.8" stroke-linecap="round"/>

    <!-- Vertical decomposition at S = 115 -->
    <line x1="${xM.toFixed(1)}" y1="${toY(cMark).toFixed(1)}" x2="${xM.toFixed(1)}" y2="${toY(pMark).toFixed(1)}" stroke="var(--emerald)" stroke-width="2.2" marker-start="url(#ex-m09-emerald)" marker-end="url(#ex-m09-emerald)"/>
    <line x1="${xM.toFixed(1)}" y1="${toY(pMark).toFixed(1)}" x2="${xM.toFixed(1)}" y2="${toY(0).toFixed(1)}" stroke="var(--gold)" stroke-width="2.2" marker-start="url(#ex-m09-gold)" marker-end="url(#ex-m09-gold)"/>
    <circle cx="${xM.toFixed(1)}" cy="${toY(cMark).toFixed(1)}" r="4" fill="var(--sky)"/>
    <circle cx="${xM.toFixed(1)}" cy="${toY(pMark).toFixed(1)}" r="3.5" fill="var(--crimson)"/>

    <text x="${(xM + 8).toFixed(1)}" y="${((toY(cMark) + toY(pMark)) / 2 + 4).toFixed(1)}" fill="var(--emerald)" font-size="10.5" font-weight="700">Time Value</text>
    <text x="${(xM + 8).toFixed(1)}" y="${((toY(pMark) + toY(0)) / 2 + 4).toFixed(1)}" fill="var(--gold)" font-size="10.5" font-weight="700">Intrinsic (S − K)</text>

    <!-- Curve labels & legend -->
    <text x="108" y="88" fill="var(--sky)" font-size="11.5" font-weight="700">Black–Scholes C(S, t)</text>
    <text x="108" y="106" fill="var(--crimson)" font-size="11" font-weight="700">Expiry Payoff max(S_T − K, 0)</text>
    <text x="108" y="124" fill="var(--muted)" font-size="10">Convexity (Γ &gt; 0): C(S, t) &gt; max(S − K, 0) for t &lt; T</text>
  `;

  return {
    title: 'European Call Option: Black–Scholes Price vs Payoff at Expiry',
    caption: 'Before expiry, the smooth convex Black–Scholes call price C(S, t) sits strictly above the dashed hockey-stick payoff max(S_T − K, 0) by its positive time value.',
    matchHint: 'call option payoff black scholes intrinsic time value',
    svg: svgWrap(640, 280, 'Chart comparing the convex Black-Scholes European call option price curve against the dashed hockey-stick payoff at expiry', body),
  };
}

/* ============================================================================
 * EXTRA H2 PHYSICS (9478) DIAGRAMS (5 DIAGRAMS)
 * ========================================================================== */

function buildPhys03Kinematics() {
  // Three side-by-side graphs for constant acceleration a > 0 from rest
  // Panel 1: s-t (parabola)
  const p1Ox = 42;
  const p1Oy = 204;
  const sCurve = samplePath((u) => [p1Ox + u * 136, p1Oy - u * u * 124], 0, 1, 50);
  // Tangent at u = 0.62
  const uT = 0.62;
  const tx = p1Ox + uT * 136;
  const ty = p1Oy - uT * uT * 124;
  // slope dy/dx in px = -(2*uT*124)/136
  const mPx = -(2 * uT * 124) / 136;

  // Panel 2: v-t (linear rising)
  const p2Ox = 250;
  const p2Oy = 204;
  const p2X1 = p2Ox + 136;
  const p2Y1 = p2Oy - 122;

  // Panel 3: a-t (constant horizontal)
  const p3Ox = 458;
  const p3Oy = 204;
  const p3X1 = p3Ox + 136;
  const p3Ya = p3Oy - 76;

  const body = `
    <defs>
      ${arrowMarker('ex-p03-axis', 'var(--muted)', 6)}
      ${arrowMarker('ex-p03-gold', 'var(--gold)', 6)}
    </defs>

    <!-- Top gradient relationship arrows -->
    <text x="110" y="22" text-anchor="middle" fill="var(--sky)" font-size="12.5" font-weight="700">s–t Graph</text>
    <text x="318" y="22" text-anchor="middle" fill="var(--emerald)" font-size="12.5" font-weight="700">v–t Graph</text>
    <text x="526" y="22" text-anchor="middle" fill="var(--crimson)" font-size="12.5" font-weight="700">a–t Graph</text>

    <line x1="164" y1="36" x2="254" y2="36" stroke="var(--gold)" stroke-width="1.6" marker-end="url(#ex-p03-gold)"/>
    <text x="209" y="32" text-anchor="middle" fill="var(--gold)" font-size="9.5" font-weight="700">gradient = v</text>

    <line x1="372" y1="36" x2="462" y2="36" stroke="var(--gold)" stroke-width="1.6" marker-end="url(#ex-p03-gold)"/>
    <text x="417" y="32" text-anchor="middle" fill="var(--gold)" font-size="9.5" font-weight="700">gradient = a</text>

    <!-- PANEL 1: s-t -->
    <line x1="32" y1="${p1Oy}" x2="194" y2="${p1Oy}" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-p03-axis)"/>
    <line x1="${p1Ox}" y1="216" x2="${p1Ox}" y2="62" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-p03-axis)"/>
    <text x="188" y="${p1Oy + 15}" fill="var(--muted)" font-size="10.5" font-style="italic">t</text>
    <text x="${p1Ox - 14}" y="72" fill="var(--sky)" font-size="11" font-weight="700" font-style="italic">s</text>

    <path d="${sCurve}" fill="none" stroke="var(--sky)" stroke-width="2.6"/>
    <!-- Tangent line -->
    <line x1="${(tx - 34).toFixed(1)}" y1="${(ty - 34 * mPx).toFixed(1)}" x2="${(tx + 34).toFixed(1)}" y2="${(ty + 34 * mPx).toFixed(1)}" stroke="var(--gold)" stroke-width="1.8" stroke-dasharray="4 3"/>
    <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="3.6" fill="var(--gold)"/>
    <text x="108" y="102" fill="var(--gold)" font-size="10" font-weight="700">ds/dt = v</text>
    <text x="110" y="232" text-anchor="middle" fill="var(--muted)" font-size="10">s = ½at² (parabola)</text>

    <!-- PANEL 2: v-t -->
    <line x1="240" y1="${p2Oy}" x2="402" y2="${p2Oy}" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-p03-axis)"/>
    <line x1="${p2Ox}" y1="216" x2="${p2Ox}" y2="62" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-p03-axis)"/>
    <text x="396" y="${p2Oy + 15}" fill="var(--muted)" font-size="10.5" font-style="italic">t</text>
    <text x="${p2Ox - 14}" y="72" fill="var(--emerald)" font-size="11" font-weight="700" font-style="italic">v</text>

    <!-- Shaded area = delta s -->
    <polygon points="${p2Ox},${p2Oy} ${p2X1},${p2Oy} ${p2X1},${p2Y1}" fill="var(--emerald)" fill-opacity="0.16"/>
    <line x1="${p2Ox}" y1="${p2Oy}" x2="${p2X1}" y2="${p2Y1}" stroke="var(--emerald)" stroke-width="2.6"/>
    <text x="344" y="182" text-anchor="middle" fill="var(--emerald)" font-size="10.5" font-weight="700">Area = Δs</text>
    <!-- Slope triangle -->
    <polyline points="282,175 322,175 322,139" fill="none" stroke="var(--gold)" stroke-width="1.4" stroke-dasharray="3 2"/>
    <text x="294" y="128" fill="var(--gold)" font-size="10" font-weight="700">dv/dt = a</text>
    <text x="318" y="232" text-anchor="middle" fill="var(--muted)" font-size="10">v = at (constant slope)</text>

    <!-- PANEL 3: a-t -->
    <line x1="448" y1="${p3Oy}" x2="610" y2="${p3Oy}" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-p03-axis)"/>
    <line x1="${p3Ox}" y1="216" x2="${p3Ox}" y2="62" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ex-p03-axis)"/>
    <text x="604" y="${p3Oy + 15}" fill="var(--muted)" font-size="10.5" font-style="italic">t</text>
    <text x="${p3Ox - 14}" y="72" fill="var(--crimson)" font-size="11" font-weight="700" font-style="italic">a</text>

    <!-- Shaded area = delta v -->
    <rect x="${p3Ox}" y="${p3Ya}" width="136" height="${p3Oy - p3Ya}" fill="var(--crimson)" fill-opacity="0.14"/>
    <line x1="${p3Ox}" y1="${p3Ya}" x2="${p3X1}" y2="${p3Ya}" stroke="var(--crimson)" stroke-width="2.6"/>
    <text x="526" y="172" text-anchor="middle" fill="var(--crimson)" font-size="10.5" font-weight="700">Area = Δv</text>
    <text x="526" y="232" text-anchor="middle" fill="var(--muted)" font-size="10">a = constant</text>

    <!-- Bottom area relationship arrows -->
    <line x1="462" y1="258" x2="372" y2="258" stroke="var(--violet)" stroke-width="1.6" marker-end="url(#ex-p03-gold)"/>
    <text x="417" y="272" text-anchor="middle" fill="var(--violet)" font-size="9.5" font-weight="700">area = Δv</text>
    <line x1="254" y1="258" x2="164" y2="258" stroke="var(--violet)" stroke-width="1.6" marker-end="url(#ex-p03-gold)"/>
    <text x="209" y="272" text-anchor="middle" fill="var(--violet)" font-size="9.5" font-weight="700">area = Δs</text>
  `;

  return {
    title: 'Kinematics Graphs: s–t, v–t, and a–t Relationships',
    caption: 'For uniform acceleration from rest, differentiating moves right (gradient of s–t gives v; gradient of v–t gives a) while integrating moves left (area under a–t gives Δv; area under v–t gives Δs).',
    matchHint: 'kinematics graph velocity acceleration displacement gradient area',
    svg: svgWrap(640, 280, 'Side-by-side kinematics graphs for displacement, velocity, and acceleration showing gradient and area relationships', body),
  };
}

function buildPhys07Circular() {
  // Left panel: Conical pendulum
  const pivX = 142;
  const pivY = 44;
  const L = 148;
  const th = (28 * Math.PI) / 180;
  const bobX = pivX + L * Math.sin(th);
  const bobY = pivY + L * Math.cos(th);
  const orbR = bobX - pivX;

  // Force arrows on bob
  const tLen = 84;
  const tEndX = bobX - tLen * Math.sin(th);
  const tEndY = bobY - tLen * Math.cos(th);

  // Right panel: Vertical circle
  const cX = 482;
  const cY = 136;
  const cR = 68;

  const body = `
    <defs>
      ${arrowMarker('ex-p07-sky', 'var(--sky)', 7)}
      ${arrowMarker('ex-p07-crimson', 'var(--crimson)', 7)}
      ${arrowMarker('ex-p07-emerald', 'var(--emerald)', 6)}
      ${arrowMarker('ex-p07-gold', 'var(--gold)', 6)}
    </defs>

    <text x="156" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Conical Pendulum</text>
    <text x="482" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Vertical Circular Motion</text>
    <line x1="320" y1="14" x2="320" y2="268" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- LEFT PANEL: Ceiling & vertical axis -->
    <line x1="100" y1="${pivY}" x2="184" y2="${pivY}" stroke="var(--muted)" stroke-width="2.4"/>
    <line x1="${pivX}" y1="${pivY}" x2="${pivX}" y2="${bobY + 12}" stroke="var(--border-strong)" stroke-width="1.3" stroke-dasharray="4 3"/>

    <!-- Horizontal circular orbit -->
    <ellipse cx="${pivX}" cy="${bobY.toFixed(1)}" rx="${orbR.toFixed(1)}" ry="18" fill="var(--sky)" fill-opacity="0.08" stroke="var(--sky)" stroke-width="1.5" stroke-dasharray="4 3"/>
    <line x1="${pivX}" y1="${bobY.toFixed(1)}" x2="${bobX.toFixed(1)}" y2="${bobY.toFixed(1)}" stroke="var(--muted)" stroke-width="1.2"/>
    <text x="${((pivX + bobX) / 2).toFixed(1)}" y="${(bobY + 13).toFixed(1)}" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-style="italic">r</text>

    <!-- String & angle theta -->
    <line x1="${pivX}" y1="${pivY}" x2="${bobX.toFixed(1)}" y2="${bobY.toFixed(1)}" stroke="var(--text)" stroke-width="1.8"/>
    <path d="M ${pivX},${pivY + 34} A 34 34 0 0 0 ${(pivX + 34 * Math.sin(th)).toFixed(1)},${(pivY + 34 * Math.cos(th)).toFixed(1)}" fill="none" stroke="var(--gold)" stroke-width="1.5"/>
    <text x="${pivX + 8}" y="${pivY + 48}" fill="var(--gold)" font-size="11" font-weight="700" font-style="italic">θ</text>

    <!-- Force components on bob -->
    <line x1="${bobX.toFixed(1)}" y1="${bobY.toFixed(1)}" x2="${tEndX.toFixed(1)}" y2="${tEndY.toFixed(1)}" stroke="var(--sky)" stroke-width="2.5" marker-end="url(#ex-p07-sky)"/>
    <line x1="${bobX.toFixed(1)}" y1="${bobY.toFixed(1)}" x2="${bobX.toFixed(1)}" y2="${tEndY.toFixed(1)}" stroke="var(--emerald)" stroke-width="1.7" stroke-dasharray="4 3" marker-end="url(#ex-p07-emerald)"/>
    <line x1="${bobX.toFixed(1)}" y1="${bobY.toFixed(1)}" x2="${tEndX.toFixed(1)}" y2="${bobY.toFixed(1)}" stroke="var(--gold)" stroke-width="1.9" stroke-dasharray="4 3" marker-end="url(#ex-p07-gold)"/>
    <line x1="${bobX.toFixed(1)}" y1="${bobY.toFixed(1)}" x2="${bobX.toFixed(1)}" y2="${(bobY + 56).toFixed(1)}" stroke="var(--crimson)" stroke-width="2.4" marker-end="url(#ex-p07-crimson)"/>
    <circle cx="${bobX.toFixed(1)}" cy="${bobY.toFixed(1)}" r="6" fill="var(--text)"/>

    <text x="${(tEndX - 16).toFixed(1)}" y="${(tEndY + 6).toFixed(1)}" fill="var(--sky)" font-size="11.5" font-weight="700">T</text>
    <text x="${(bobX + 7).toFixed(1)}" y="${(tEndY + 26).toFixed(1)}" fill="var(--emerald)" font-size="10.5" font-weight="700">T cos θ</text>
    <text x="${(tEndX - 24).toFixed(1)}" y="${(bobY - 6).toFixed(1)}" fill="var(--gold)" font-size="10.5" font-weight="700">T sin θ</text>
    <text x="${(bobX + 8).toFixed(1)}" y="${(bobY + 46).toFixed(1)}" fill="var(--crimson)" font-size="11" font-weight="700">mg</text>

    <text x="156" y="256" text-anchor="middle" fill="var(--emerald)" font-size="10.5" font-weight="700">T cos θ = mg</text>
    <text x="156" y="271" text-anchor="middle" fill="var(--gold)" font-size="10.5" font-weight="700">T sin θ = mv² / r  (⇒ tan θ = v² / rg)</text>

    <!-- RIGHT PANEL: Vertical Circle -->
    <circle cx="${cX}" cy="${cY}" r="${cR}" fill="none" stroke="var(--border-strong)" stroke-width="1.8" stroke-dasharray="5 4"/>
    <circle cx="${cX}" cy="${cY}" r="3.5" fill="var(--muted)"/>
    <text x="${cX + 8}" y="${cY + 4}" fill="var(--muted)" font-size="10.5">O</text>

    <!-- Top bob & forces (both down) -->
    <line x1="${cX - 5}" y1="${cY - cR}" x2="${cX - 5}" y2="${cY - cR + 36}" stroke="var(--sky)" stroke-width="2.3" marker-end="url(#ex-p07-sky)"/>
    <line x1="${cX + 5}" y1="${cY - cR}" x2="${cX + 5}" y2="${cY - cR + 34}" stroke="var(--crimson)" stroke-width="2.3" marker-end="url(#ex-p07-crimson)"/>
    <circle cx="${cX}" cy="${cY - cR}" r="6" fill="var(--text)"/>
    <text x="${cX - 24}" y="${cY - cR + 28}" fill="var(--sky)" font-size="10.5" font-weight="700">T</text>
    <text x="${cX + 12}" y="${cY - cR + 28}" fill="var(--crimson)" font-size="10.5" font-weight="700">mg</text>
    <text x="${cX}" y="${cY - cR - 12}" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">Top: T + mg = mv²/r</text>

    <!-- Bottom bob & forces (T up > mg down) -->
    <line x1="${cX}" y1="${cY + cR}" x2="${cX}" y2="${cY + cR - 50}" stroke="var(--sky)" stroke-width="2.5" marker-end="url(#ex-p07-sky)"/>
    <line x1="${cX}" y1="${cY + cR}" x2="${cX}" y2="${cY + cR + 34}" stroke="var(--crimson)" stroke-width="2.3" marker-end="url(#ex-p07-crimson)"/>
    <circle cx="${cX}" cy="${cY + cR}" r="6" fill="var(--text)"/>
    <text x="${cX - 18}" y="${cY + cR - 24}" fill="var(--sky)" font-size="10.5" font-weight="700">T</text>
    <text x="${cX + 10}" y="${cY + cR + 28}" fill="var(--crimson)" font-size="10.5" font-weight="700">mg</text>

    <text x="482" y="256" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">Bottom: T − mg = mv²/r</text>
    <text x="482" y="271" text-anchor="middle" fill="var(--muted)" font-size="10">Max tension at bottom; min speed at top v_min = √(rg)</text>
  `;

  return {
    title: 'Conical Pendulum & Vertical Circular Motion',
    caption: 'Left: in a conical pendulum, vertical tension T cos θ balances weight mg while horizontal T sin θ provides centripetal force mv²/r. Right: in vertical circular motion, weight assists tension at the top (T + mg = mv²/r) and opposes it at the bottom (T − mg = mv²/r).',
    matchHint: 'centripetal circular conical pendulum vertical tension',
    svg: svgWrap(640, 280, 'Two-panel physics diagram comparing forces in a conical pendulum and vertical circular motion', body),
  };
}

function buildPhys10Waves() {
  // Left panel: y-x (top) and y-t (bottom)
  const w1 = samplePath((u) => [42 + u * 232, 86 - 28 * Math.sin(u * 4 * Math.PI)], 0, 1, 90);
  const w2 = samplePath((u) => [42 + u * 232, 194 - 28 * Math.sin(u * 4 * Math.PI)], 0, 1, 90);

  // Crest positions for 2 cycles over 232px => lambda/T = 116px, crests at u = 0.125 and 0.625
  const c1 = 42 + 0.125 * 232;
  const c2 = 42 + 0.625 * 232;

  const body = `
    <defs>
      ${arrowMarker('ex-p10-axis', 'var(--muted)', 6)}
      ${arrowMarker('ex-p10-gold', 'var(--gold)', 6)}
      ${arrowMarker('ex-p10-sky', 'var(--sky)', 5)}
      ${arrowMarker('ex-p10-emerald', 'var(--emerald)', 5)}
      ${arrowMarker('ex-p10-violet', 'var(--violet)', 5)}
    </defs>

    <text x="156" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Wave Profiles: y–x vs y–t</text>
    <text x="480" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Polarisation &amp; Malus’s Law</text>
    <line x1="316" y1="14" x2="316" y2="268" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- LEFT TOP: y vs x -->
    <line x1="34" y1="86" x2="292" y2="86" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#ex-p10-axis)"/>
    <line x1="42" y1="126" x2="42" y2="44" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#ex-p10-axis)"/>
    <text x="286" y="100" fill="var(--muted)" font-size="10.5" font-style="italic">x</text>
    <text x="28" y="54" fill="var(--sky)" font-size="10.5" font-weight="700" font-style="italic">y</text>

    <path d="${w1}" fill="none" stroke="var(--sky)" stroke-width="2.4"/>
    <line x1="${c1.toFixed(1)}" y1="48" x2="${c2.toFixed(1)}" y2="48" stroke="var(--gold)" stroke-width="1.6" marker-start="url(#ex-p10-gold)" marker-end="url(#ex-p10-gold)"/>
    <text x="${((c1 + c2) / 2).toFixed(1)}" y="43" text-anchor="middle" fill="var(--gold)" font-size="11" font-weight="700">λ (wavelength)</text>
    <text x="156" y="136" text-anchor="middle" fill="var(--muted)" font-size="9.5">Snapshot in space (fixed t)</text>

    <!-- LEFT BOTTOM: y vs t -->
    <line x1="34" y1="194" x2="292" y2="194" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#ex-p10-axis)"/>
    <line x1="42" y1="234" x2="42" y2="152" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#ex-p10-axis)"/>
    <text x="286" y="208" fill="var(--muted)" font-size="10.5" font-style="italic">t</text>
    <text x="28" y="162" fill="var(--emerald)" font-size="10.5" font-weight="700" font-style="italic">y</text>

    <path d="${w2}" fill="none" stroke="var(--emerald)" stroke-width="2.4"/>
    <line x1="${c1.toFixed(1)}" y1="156" x2="${c2.toFixed(1)}" y2="156" stroke="var(--gold)" stroke-width="1.6" marker-start="url(#ex-p10-gold)" marker-end="url(#ex-p10-gold)"/>
    <text x="${((c1 + c2) / 2).toFixed(1)}" y="151" text-anchor="middle" fill="var(--gold)" font-size="11" font-weight="700">T (period)</text>
    <text x="156" y="254" text-anchor="middle" fill="var(--muted)" font-size="10">Single particle over time  ·  v = fλ = λ/T</text>

    <!-- RIGHT PANEL: Polarisation & Malus's Law -->
    <!-- Propagation axis -->
    <line x1="334" y1="142" x2="622" y2="142" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#ex-p10-axis)"/>

    <!-- Unpolarised light (multi-axis oscillations) -->
    <g stroke="var(--sky)" stroke-width="1.8">
      <line x1="364" y1="114" x2="364" y2="170" marker-start="url(#ex-p10-sky)" marker-end="url(#ex-p10-sky)"/>
      <line x1="344" y1="122" x2="384" y2="162" marker-start="url(#ex-p10-sky)" marker-end="url(#ex-p10-sky)"/>
      <line x1="384" y1="122" x2="344" y2="162" marker-start="url(#ex-p10-sky)" marker-end="url(#ex-p10-sky)"/>
    </g>
    <text x="364" y="192" text-anchor="middle" fill="var(--sky)" font-size="10" font-weight="700">Unpolarised</text>
    <text x="364" y="206" text-anchor="middle" fill="var(--muted)" font-size="10">I₀</text>

    <!-- Polariser plate (vertical transmission axis) -->
    <polygon points="416,86 436,76 436,198 416,208" fill="var(--emerald)" fill-opacity="0.14" stroke="var(--emerald)" stroke-width="1.8"/>
    <line x1="426" y1="92" x2="426" y2="192" stroke="var(--emerald)" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="426" y="66" text-anchor="middle" fill="var(--emerald)" font-size="10.5" font-weight="700">Polariser</text>

    <!-- Plane-polarised light (vertical) -->
    <line x1="474" y1="112" x2="474" y2="172" stroke="var(--emerald)" stroke-width="2.2" marker-start="url(#ex-p10-emerald)" marker-end="url(#ex-p10-emerald)"/>
    <text x="474" y="194" text-anchor="middle" fill="var(--emerald)" font-size="10.5" font-weight="700">I₁ = ½I₀</text>

    <!-- Analyser plate (tilted axis by theta) -->
    <polygon points="514,86 534,76 534,198 514,208" fill="var(--violet)" fill-opacity="0.14" stroke="var(--violet)" stroke-width="1.8"/>
    <line x1="524" y1="98" x2="524" y2="186" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="510" y1="106" x2="538" y2="178" stroke="var(--violet)" stroke-width="2"/>
    <text x="524" y="66" text-anchor="middle" fill="var(--violet)" font-size="10.5" font-weight="700">Analyser (θ)</text>

    <!-- Transmitted light (tilted, reduced amplitude) -->
    <line x1="572" y1="122" x2="588" y2="162" stroke="var(--violet)" stroke-width="2.2" marker-start="url(#ex-p10-violet)" marker-end="url(#ex-p10-violet)"/>
    <text x="582" y="194" text-anchor="middle" fill="var(--violet)" font-size="10.5" font-weight="700">I = I₁ cos²θ</text>

    <text x="480" y="254" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">Malus’s Law: I = I₁ cos²θ  (only transverse waves)</text>
  `;

  return {
    title: 'Wave Profiles (y–x vs y–t) & Polarisation (Malus’s Law)',
    caption: 'Left: a y–x snapshot gives wavelength λ while a y–t oscillation graph gives period T. Right: unpolarised transverse light halves in intensity through a polariser (½I₀), then attenuates by cos²θ through an analyser at angle θ.',
    matchHint: 'wavelength period transverse polarisation malus intensity',
    svg: svgWrap(640, 280, 'Two-panel wave physics diagram comparing y-x and y-t wave profiles and Malus law of polarisation', body),
  };
}

function buildPhys14ElectricField() {
  const pLeft = 148;
  const pRight = 468;
  const topY = 56;
  const botY = 212;
  const dPx = botY - topY; // 156

  // Field lines x positions
  const fieldXs = [184, 248, 312, 376, 440];
  const fieldLines = fieldXs
    .map((x) => `<line x1="${x}" y1="${topY + 8}" x2="${x}" y2="${botY - 12}" stroke="var(--sky)" stroke-width="1.5" opacity="0.7" marker-end="url(#ex-p14-sky)"/>`)
    .join('');

  // Horizontal dashed equipotentials at 3/4, 1/2, 1/4
  const eqYs = [
    { y: topY + dPx * 0.25, label: '¾V' },
    { y: topY + dPx * 0.5, label: '½V' },
    { y: topY + dPx * 0.75, label: '¼V' },
  ];
  const equipotentials = eqYs
    .map(
      (e) =>
        `<line x1="${pLeft + 4}" y1="${e.y.toFixed(1)}" x2="${pRight - 4}" y2="${e.y.toFixed(1)}" stroke="var(--violet)" stroke-width="1.3" stroke-dasharray="5 4" opacity="0.8"/>` +
        `<text x="${pRight + 8}" y="${(e.y + 4).toFixed(1)}" fill="var(--violet)" font-size="10" font-weight="700">${e.label}</text>`
    )
    .join('');

  // Parabolic trajectory for +q entering at y = 104, deflecting down by 84px across plates
  const yEntry = 104;
  const kPar = 84 / ((pRight - pLeft) * (pRight - pLeft));
  const paraPath = samplePath((x) => [x, yEntry + kPar * (x - pLeft) * (x - pLeft)], pLeft, pRight, 60);
  const yExit = yEntry + 84;
  const slopeExit = 2 * kPar * (pRight - pLeft); // dy/dx at exit
  const xOut = 576;
  const yOut = yExit + slopeExit * (xOut - pRight);

  // Particle position mid-flight
  const xm = 312;
  const ym = yEntry + kPar * (xm - pLeft) * (xm - pLeft);

  const body = `
    <defs>
      ${arrowMarker('ex-p14-sky', 'var(--sky)', 6)}
      ${arrowMarker('ex-p14-gold', 'var(--gold)', 7)}
      ${arrowMarker('ex-p14-crimson', 'var(--crimson)', 6)}
      ${arrowMarker('ex-p14-muted', 'var(--muted)', 6)}
    </defs>

    <text x="320" y="22" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Uniform Electric Field, Equipotentials &amp; Parabolic Deflection</text>

    <!-- Parallel plates -->
    <rect x="${pLeft}" y="${topY - 8}" width="${pRight - pLeft}" height="10" rx="3" fill="var(--crimson)" fill-opacity="0.25" stroke="var(--crimson)" stroke-width="1.6"/>
    <text x="${pRight + 8}" y="${topY}" fill="var(--crimson)" font-size="11.5" font-weight="700">+V</text>

    <rect x="${pLeft}" y="${botY}" width="${pRight - pLeft}" height="10" rx="3" fill="var(--sky)" fill-opacity="0.25" stroke="var(--sky)" stroke-width="1.6"/>
    <text x="${pRight + 8}" y="${botY + 9}" fill="var(--sky)" font-size="11.5" font-weight="700">0 V</text>

    <!-- Plate separation d -->
    <line x1="122" y1="${topY + 4}" x2="122" y2="${botY - 4}" stroke="var(--muted)" stroke-width="1.4" marker-start="url(#ex-p14-muted)" marker-end="url(#ex-p14-muted)"/>
    <text x="108" y="${(topY + botY) / 2 + 4}" fill="var(--muted)" font-size="11.5" font-weight="700" font-style="italic">d</text>

    <!-- Uniform E field lines & perpendicular equipotentials -->
    ${fieldLines}
    ${equipotentials}

    <!-- Right-angle symbol showing Equipotentials perp E -->
    <polyline points="248,${(topY + dPx * 0.25 - 9).toFixed(1)} 257,${(topY + dPx * 0.25 - 9).toFixed(1)} 257,${(topY + dPx * 0.25).toFixed(1)}" fill="none" stroke="var(--text)" stroke-width="1.2"/>

    <!-- Charged particle path: straight entry -> parabolic inside -> tangent exit -->
    <line x1="48" y1="${yEntry}" x2="${pLeft}" y2="${yEntry}" stroke="var(--gold)" stroke-width="2.4" marker-end="url(#ex-p14-gold)"/>
    <path d="${paraPath}" fill="none" stroke="var(--gold)" stroke-width="2.6"/>
    <line x1="${pRight}" y1="${yExit.toFixed(1)}" x2="${xOut}" y2="${yOut.toFixed(1)}" stroke="var(--gold)" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#ex-p14-gold)"/>

    <text x="72" y="${yEntry - 10}" fill="var(--gold)" font-size="11" font-weight="700">+q, v₀</text>
    <text x="530" y="${(yExit + 8).toFixed(1)}" fill="var(--gold)" font-size="10.5" font-weight="700">Tangent exit</text>

    <!-- Particle dot & constant downward force F = qE -->
    <circle cx="${xm}" cy="${ym.toFixed(1)}" r="6" fill="var(--gold)" stroke="var(--text)" stroke-width="1.2"/>
    <text x="${xm}" y="${(ym + 3.5).toFixed(1)}" text-anchor="middle" fill="var(--text)" font-size="9.5" font-weight="700">+</text>
    <line x1="${xm}" y1="${(ym + 7).toFixed(1)}" x2="${xm}" y2="${(ym + 44).toFixed(1)}" stroke="var(--crimson)" stroke-width="2.2" marker-end="url(#ex-p14-crimson)"/>
    <text x="${xm + 9}" y="${(ym + 38).toFixed(1)}" fill="var(--crimson)" font-size="10.5" font-weight="700">F = qE</text>

    <!-- Bottom summary equations -->
    <text x="320" y="250" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">E = ΔV / d  (uniform)   ·   Equipotentials ⊥ E   ·   a_y = qE / m</text>
    <text x="320" y="266" text-anchor="middle" fill="var(--muted)" font-size="10">Horizontal speed v_x = v₀ stays constant; vertical motion has constant acceleration (parabola)</text>
  `;

  return {
    title: 'Uniform Electric Field, Equipotentials & Parabolic Deflection',
    caption: 'Between parallel plates (+V and 0 V), uniform field lines E = ΔV/d run perpendicular to evenly spaced horizontal equipotentials, deflecting an entering charge +q along a parabolic path.',
    matchHint: 'uniform parallel plate equipotential deflection charged particle',
    svg: svgWrap(640, 280, 'Diagram of parallel plates with uniform electric field lines, horizontal equipotentials, and parabolic deflection of a positive charge', body),
  };
}

function buildPhys18Induction() {
  // Left panel: Motional emf E = Blv on U-rails in B into page (x)
  const bMarks = [];
  for (let gx = 88; gx <= 272; gx += 46) {
    for (let gy = 68; gy <= 198; gy += 42) {
      bMarks.push(`<text x="${gx}" y="${gy}" text-anchor="middle" fill="var(--muted)" font-size="13" opacity="0.55">⊗</text>`);
    }
  }

  // Right panel: Transformer coils (primary 4 loops, secondary 7 loops)
  const pCoils = [86, 108, 130, 152]
    .map((y) => `<path d="M 380,${y} C 404,${y - 8} 404,${y + 14} 380,${y + 16}" fill="none" stroke="var(--sky)" stroke-width="2.2"/>`)
    .join('');
  const sCoils = [78, 94, 110, 126, 142, 158, 174]
    .map((y) => `<path d="M 554,${y} C 530,${y - 6} 530,${y + 10} 554,${y + 12}" fill="none" stroke="var(--emerald)" stroke-width="2.2"/>`)
    .join('');

  const body = `
    <defs>
      ${arrowMarker('ex-p18-emerald', 'var(--emerald)', 7)}
      ${arrowMarker('ex-p18-crimson', 'var(--crimson)', 7)}
      ${arrowMarker('ex-p18-gold', 'var(--gold)', 6)}
      ${arrowMarker('ex-p18-violet', 'var(--violet)', 6)}
    </defs>

    <text x="158" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Motional e.m.f. (E = Blv)</text>
    <text x="480" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Ideal Iron-Core Transformer</text>
    <line x1="316" y1="14" x2="316" y2="268" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- LEFT PANEL: Uniform B-field into page -->
    ${bMarks.join('')}
    <text x="272" y="48" fill="var(--muted)" font-size="10.5" font-weight="700">B (into page)</text>

    <!-- U-shaped rails + Resistor R -->
    <polyline points="274,76 62,76 62,108" fill="none" stroke="var(--text)" stroke-width="2"/>
    <rect x="53" y="108" width="18" height="48" rx="3" fill="var(--sky)" fill-opacity="0.16" stroke="var(--sky)" stroke-width="1.8"/>
    <text x="38" y="136" fill="var(--sky)" font-size="11.5" font-weight="700">R</text>
    <polyline points="62,156 62,190 274,190" fill="none" stroke="var(--text)" stroke-width="2"/>

    <!-- Sliding conducting rod of length l -->
    <rect x="206" y="68" width="10" height="130" rx="3" fill="var(--gold)" fill-opacity="0.28" stroke="var(--gold)" stroke-width="2"/>
    <text x="223" y="176" fill="var(--gold)" font-size="11" font-weight="700" font-style="italic">l</text>

    <!-- Velocity v (right) & opposing magnetic force F_B (left) -->
    <line x1="220" y1="133" x2="278" y2="133" stroke="var(--emerald)" stroke-width="2.5" marker-end="url(#ex-p18-emerald)"/>
    <text x="266" y="124" fill="var(--emerald)" font-size="12" font-weight="700" font-style="italic">v</text>

    <line x1="204" y1="133" x2="148" y2="133" stroke="var(--crimson)" stroke-width="2.5" marker-end="url(#ex-p18-crimson)"/>
    <text x="150" y="122" fill="var(--crimson)" font-size="10.5" font-weight="700">F_B = BIl</text>

    <!-- Induced current I (CCW by Lenz's Law) -->
    <line x1="154" y1="76" x2="112" y2="76" stroke="var(--gold)" stroke-width="2.2" marker-end="url(#ex-p18-gold)"/>
    <line x1="112" y1="190" x2="154" y2="190" stroke="var(--gold)" stroke-width="2.2" marker-end="url(#ex-p18-gold)"/>
    <text x="134" y="66" text-anchor="middle" fill="var(--gold)" font-size="10.5" font-weight="700">I (induced)</text>

    <text x="158" y="246" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">E = Blv   (Lenz: F_B opposes v)</text>
    <text x="158" y="263" text-anchor="middle" fill="var(--muted)" font-size="10">Increasing ⊗ flux induces CCW current</text>

    <!-- RIGHT PANEL: Soft-iron laminated core -->
    <rect x="386" y="56" width="162" height="148" rx="8" fill="var(--muted)" fill-opacity="0.16" stroke="var(--border-strong)" stroke-width="2"/>
    <rect x="420" y="88" width="94" height="84" rx="4" fill="var(--bg, transparent)" stroke="var(--border-strong)" stroke-width="1.6"/>
    <text x="467" y="126" text-anchor="middle" fill="var(--muted)" font-size="10" font-weight="700">Soft-iron</text>
    <text x="467" y="140" text-anchor="middle" fill="var(--muted)" font-size="10" font-weight="700">core</text>

    <!-- Circulating magnetic flux Phi -->
    <rect x="403" y="72" width="128" height="116" rx="6" fill="none" stroke="var(--violet)" stroke-width="1.5" stroke-dasharray="5 4"/>
    <line x1="454" y1="72" x2="482" y2="72" stroke="var(--violet)" stroke-width="1.8" marker-end="url(#ex-p18-violet)"/>
    <text x="467" y="65" text-anchor="middle" fill="var(--violet)" font-size="10.5" font-weight="700">Flux Φ</text>

    <!-- Primary coil (left) -->
    ${pCoils}
    <line x1="342" y1="86" x2="380" y2="86" stroke="var(--sky)" stroke-width="1.8"/>
    <line x1="342" y1="168" x2="380" y2="168" stroke="var(--sky)" stroke-width="1.8"/>
    <text x="352" y="126" text-anchor="middle" fill="var(--sky)" font-size="11" font-weight="700">Vₚ</text>
    <text x="352" y="142" text-anchor="middle" fill="var(--sky)" font-size="10">Nₚ, Iₚ</text>

    <!-- Secondary coil (right) -->
    ${sCoils}
    <line x1="554" y1="78" x2="594" y2="78" stroke="var(--emerald)" stroke-width="1.8"/>
    <line x1="554" y1="186" x2="594" y2="186" stroke="var(--emerald)" stroke-width="1.8"/>
    <text x="586" y="126" text-anchor="middle" fill="var(--emerald)" font-size="11" font-weight="700">Vₛ</text>
    <text x="586" y="142" text-anchor="middle" fill="var(--emerald)" font-size="10">Nₛ, Iₛ</text>

    <text x="480" y="246" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">Nₛ / Nₚ = Vₛ / Vₚ = Iₚ / Iₛ</text>
    <text x="480" y="263" text-anchor="middle" fill="var(--muted)" font-size="10">Ideal transformer: VₚIₚ = VₛIₛ (100% flux linkage)</text>
  `;

  return {
    title: 'Motional e.m.f. (E = Blv) & Ideal Iron-Core Transformer',
    caption: 'Left: a rod moving at speed v across uniform B-field induces e.m.f. E = Blv and current I whose magnetic force F_B = BIl opposes motion (Lenz’s law). Right: a laminated soft-iron core links alternating flux Φ between Nₚ and Nₛ turns.',
    matchHint: 'faraday lenz motional transformer flux primary secondary',
    svg: svgWrap(640, 280, 'Two-panel electromagnetic induction diagram showing motional emf on conducting rails and an ideal iron-core transformer', body),
  };
}

/* ============================================================================
 * PUBLIC EXPORTS
 * ========================================================================== */

export const EXTRA_MATH_DIAGRAMS = {
  'h2-9758-func-graphs': [buildMathFuncRational(), buildMathDerivedGraphs()],
  'h2-9758-vectors': [buildMathVectorsPlane()],
  'h2-9758-complex': [buildMathComplexArgand()],
  'h2-9758-calculus': [buildMathCalculus()],
  'h2-9758-6-6-regression': [buildMathRegression()],
  'fm-9649-calc-num': [buildMathNumMethods()],
  'fm-9649-linalg-rec-de': [buildMathEigenAction()],
  'oly-geo': [buildMathOlyGeo()],
  'nus-qf2104': [buildMathBlackScholes()],
};

export const EXTRA_PHYSICS_DIAGRAMS = {
  'phys-9478-03': [buildPhys03Kinematics()],
  'phys-9478-07': [buildPhys07Circular()],
  'phys-9478-10': [buildPhys10Waves()],
  'phys-9478-14': [buildPhys14ElectricField()],
  'phys-9478-18': [buildPhys18Induction()],
};
