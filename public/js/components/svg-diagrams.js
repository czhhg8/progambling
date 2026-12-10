/**
 * Responsive, theme-aware inline SVG diagrams for H2 Physics (9478),
 * H2 Mathematics (9758), and H2 Further Mathematics (9649).
 *
 * All diagrams use CSS custom properties (--text, --muted, --sky, --emerald,
 * --gold, --crimson, --violet, --border-strong) so they render cleanly in
 * both Dark Mode and Light Mode.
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

function normalPdf(z) {
  return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
}

/* ============================================================================
 * H2 PHYSICS (9478) DIAGRAMS — 10 DIAGRAMS
 * ========================================================================== */

function buildPhys02InclinedPlane() {
  // Slope angle theta = 28 deg
  const th = (28 * Math.PI) / 180;
  const cosT = Math.cos(th);
  const sinT = Math.sin(th);

  // Ramp triangle on left panel
  const rx0 = 55;
  const ry0 = 250;
  const baseLen = 290;
  const rx1 = rx0 + baseLen;
  const ry1 = ry0 - baseLen * Math.tan(th);

  // Block center on slope (fraction 0.54 up the ramp)
  const sDist = 175;
  const bxBase = rx0 + sDist * cosT;
  const byBase = ry0 - sDist * sinT;
  const bW = 58;
  const bH = 38;
  // Center of block offset perpendicular to slope by bH/2
  const cx = bxBase - (bH / 2) * sinT;
  const cy = byBase - (bH / 2) * cosT;

  // Force vector lengths (W = 92)
  const wLen = 92;
  const nLen = wLen * cosT;
  const fLen = wLen * sinT;

  // Endpoints from CoM
  const wx = cx;
  const wy = cy + wLen;
  const nx = cx - nLen * sinT;
  const ny = cy - nLen * cosT;
  const fx = cx + fLen * cosT;
  const fy = cy - fLen * sinT;

  // Weight components (dashed)
  const wPerpX = cx + nLen * sinT;
  const wPerpY = cy + nLen * cosT;
  const wParX = cx - fLen * cosT;
  const wParY = cy + fLen * sinT;

  // Vector triangle on right panel (head-to-tail: W down, f up-right, N up-left)
  const tScale = 1.48;
  const tW = wLen * tScale;
  const tN = nLen * tScale;
  const tF = fLen * tScale;
  const tx0 = 492;
  const ty0 = 64;
  const tx1 = tx0;
  const ty1 = ty0 + tW; // end of W
  const tx2 = tx1 + tF * cosT;
  const ty2 = ty1 - tF * sinT; // end of f (and start of N, which ends back at tx0, ty0)

  // Right-angle square at (tx2, ty2) between f and N
  const sq = 11;
  // Unit vector along -f (down-left) is (-cosT, sinT); along N (up-left) is (-sinT, -cosT)
  const ra1x = tx2 - sq * cosT;
  const ra1y = ty2 + sq * sinT;
  const ra2x = ra1x - sq * sinT;
  const ra2y = ra1y - sq * cosT;
  const ra3x = tx2 - sq * sinT;
  const ra3y = ty2 - sq * cosT;

  const body = `
    <defs>
      ${arrowMarker('p02-crimson', 'var(--crimson)')}
      ${arrowMarker('p02-sky', 'var(--sky)')}
      ${arrowMarker('p02-emerald', 'var(--emerald)')}
      ${arrowMarker('p02-muted', 'var(--muted)', 6)}
    </defs>

    <!-- Panel dividers & titles -->
    <text x="195" y="24" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Free-Body Diagram (Inclined Plane)</text>
    <text x="545" y="24" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Closed Vector Triangle</text>
    <line x1="398" y1="16" x2="398" y2="284" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- Inclined plane -->
    <polygon points="${rx0},${ry0} ${rx1},${ry0} ${rx1},${ry1.toFixed(1)}" fill="var(--sky)" fill-opacity="0.08" stroke="var(--border-strong)" stroke-width="1.6"/>
    <line x1="35" y1="${ry0}" x2="370" y2="${ry0}" stroke="var(--muted)" stroke-width="1.5"/>

    <!-- Angle theta arc at ramp base -->
    <path d="M ${rx0 + 46},${ry0} A 46 46 0 0 0 ${(rx0 + 46 * cosT).toFixed(1)},${(ry0 - 46 * sinT).toFixed(1)}" fill="none" stroke="var(--gold)" stroke-width="1.6"/>
    <text x="${rx0 + 57}" y="${ry0 - 11}" fill="var(--gold)" font-size="12.5" font-weight="700" font-style="italic">θ</text>

    <!-- Block rotated along slope -->
    <g transform="translate(${bxBase.toFixed(1)},${byBase.toFixed(1)}) rotate(-28)">
      <rect x="${-bW / 2}" y="${-bH}" width="${bW}" height="${bH}" rx="4" fill="var(--violet)" fill-opacity="0.16" stroke="var(--text)" stroke-width="1.8"/>
    </g>

    <!-- Dashed weight decomposition -->
    <line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${wPerpX.toFixed(1)}" y2="${wPerpY.toFixed(1)}" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#p02-muted)"/>
    <line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${wParX.toFixed(1)}" y2="${wParY.toFixed(1)}" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#p02-muted)"/>
    <line x1="${wPerpX.toFixed(1)}" y1="${wPerpY.toFixed(1)}" x2="${wx.toFixed(1)}" y2="${wy.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="2 3"/>
    <line x1="${wParX.toFixed(1)}" y1="${wParY.toFixed(1)}" x2="${wx.toFixed(1)}" y2="${wy.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="2 3"/>

    <!-- Angle theta between W and W cos theta -->
    <path d="M ${cx.toFixed(1)},${(cy + 34).toFixed(1)} A 34 34 0 0 0 ${(cx + 34 * sinT).toFixed(1)},${(cy + 34 * cosT).toFixed(1)}" fill="none" stroke="var(--gold)" stroke-width="1.4"/>
    <text x="${(cx + 8).toFixed(1)}" y="${(cy + 46).toFixed(1)}" fill="var(--gold)" font-size="11" font-weight="700" font-style="italic">θ</text>

    <!-- Main force vectors -->
    <line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${wx.toFixed(1)}" y2="${wy.toFixed(1)}" stroke="var(--crimson)" stroke-width="2.5" marker-end="url(#p02-crimson)"/>
    <line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="var(--sky)" stroke-width="2.5" marker-end="url(#p02-sky)"/>
    <line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${fx.toFixed(1)}" y2="${fy.toFixed(1)}" stroke="var(--emerald)" stroke-width="2.5" marker-end="url(#p02-emerald)"/>
    <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.5" fill="var(--text)"/>

    <!-- Force labels -->
    <text x="${(nx - 14).toFixed(1)}" y="${(ny + 2).toFixed(1)}" fill="var(--sky)" font-size="13" font-weight="700">N</text>
    <text x="${(fx + 8).toFixed(1)}" y="${(fy - 4).toFixed(1)}" fill="var(--emerald)" font-size="13" font-weight="700">f</text>
    <text x="${(wx - 16).toFixed(1)}" y="${(wy + 12).toFixed(1)}" fill="var(--crimson)" font-size="13" font-weight="700">W</text>
    <text x="${(wPerpX + 6).toFixed(1)}" y="${(wPerpY + 8).toFixed(1)}" fill="var(--muted)" font-size="10.5">W cos θ</text>
    <text x="${(wParX - 44).toFixed(1)}" y="${(wParY + 8).toFixed(1)}" fill="var(--muted)" font-size="10.5">W sin θ</text>

    <!-- Right panel: Closed Vector Triangle -->
    <polygon points="${tx0},${ty0} ${tx1},${ty1.toFixed(1)} ${tx2.toFixed(1)},${ty2.toFixed(1)}" fill="var(--gold)" fill-opacity="0.06"/>
    <!-- Right-angle mark -->
    <polyline points="${ra1x.toFixed(1)},${ra1y.toFixed(1)} ${ra2x.toFixed(1)},${ra2y.toFixed(1)} ${ra3x.toFixed(1)},${ra3y.toFixed(1)}" fill="none" stroke="var(--muted)" stroke-width="1.3"/>
    <!-- Angle theta at top vertex (between W and N) -->
    <path d="M ${tx0},${ty0 + 34} A 34 34 0 0 0 ${(tx0 + 34 * sinT).toFixed(1)},${(ty0 + 34 * cosT).toFixed(1)}" fill="none" stroke="var(--gold)" stroke-width="1.5"/>
    <text x="${tx0 + 9}" y="${ty0 + 49}" fill="var(--gold)" font-size="12" font-weight="700" font-style="italic">θ</text>

    <!-- Triangle edges as head-to-tail vectors -->
    <line x1="${tx0}" y1="${ty0}" x2="${tx1}" y2="${(ty1 - 4).toFixed(1)}" stroke="var(--crimson)" stroke-width="2.5" marker-end="url(#p02-crimson)"/>
    <line x1="${tx1}" y1="${ty1.toFixed(1)}" x2="${(tx2 - 3 * cosT).toFixed(1)}" y2="${(ty2 + 3 * sinT).toFixed(1)}" stroke="var(--emerald)" stroke-width="2.5" marker-end="url(#p02-emerald)"/>
    <line x1="${tx2.toFixed(1)}" y1="${ty2.toFixed(1)}" x2="${(tx0 + 3 * sinT).toFixed(1)}" y2="${(ty0 + 3 * cosT).toFixed(1)}" stroke="var(--sky)" stroke-width="2.5" marker-end="url(#p02-sky)"/>

    <!-- Triangle edge labels -->
    <text x="${tx0 - 22}" y="${((ty0 + ty1) / 2 + 4).toFixed(1)}" fill="var(--crimson)" font-size="13" font-weight="700">W</text>
    <text x="${((tx1 + tx2) / 2 + 12).toFixed(1)}" y="${((ty1 + ty2) / 2 + 14).toFixed(1)}" fill="var(--emerald)" font-size="13" font-weight="700">f</text>
    <text x="${((tx2 + tx0) / 2 + 14).toFixed(1)}" y="${((ty2 + ty0) / 2 - 4).toFixed(1)}" fill="var(--sky)" font-size="13" font-weight="700">N</text>

    <!-- Equilibrium equations box -->
    <rect x="434" y="226" width="218" height="54" rx="8" fill="var(--emerald)" fill-opacity="0.07" stroke="var(--border-strong)" stroke-width="1"/>
    <text x="543" y="247" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">ΣF = 0 (Closed Triangle)</text>
    <text x="543" y="267" text-anchor="middle" fill="var(--muted)" font-size="11" font-family="${SVG_MONO}">f = W sin θ  ·  N = W cos θ</text>
  `;

  return {
    title: 'Inclined Plane Free-Body Diagram & Vector Triangle',
    caption: 'Weight W, normal contact force N, and friction f are in static equilibrium: their head-to-tail sum forms a closed right-angled vector triangle with f = W sin θ and N = W cos θ.',
    svg: svgWrap(680, 300, 'Free-body diagram of a block on an inclined plane and closed vector triangle of forces', body),
  };
}

function buildPhys05Projectile() {
  // Coordinate system: origin at (62, 250), xScale = 1 unit -> 1 px, yScale = 1 unit -> 1 px
  const ox = 62;
  const oy = 250;
  const g = 9.81;
  const u = 74;
  const theta = (48 * Math.PI) / 180;
  const vx0 = u * Math.cos(theta);
  const vy0 = u * Math.sin(theta);

  // Ideal parabola
  const tFlightIdeal = (2 * vy0) / g;
  const rangeIdeal = vx0 * tFlightIdeal;
  const hIdeal = (vy0 * vy0) / (2 * g);
  const sx = 540 / rangeIdeal;
  const sy = 185 / hIdeal;

  const idealPath = samplePath((t) => {
    const x = vx0 * t;
    const y = vy0 * t - 0.5 * g * t * t;
    return [ox + x * sx, oy - y * sy];
  }, 0, tFlightIdeal, 80);

  // Air resistance trajectory (RK2 with quadratic drag a_drag = -k |v| v)
  const k = 0.0046;
  const dragPts = [[ox, oy]];
  let x = 0;
  let y = 0;
  let vx = vx0;
  let vy = vy0;
  const dt = 0.04;
  let hDrag = 0;
  let xPeakDrag = 0;
  for (let i = 0; i < 600; i++) {
    const sp = Math.hypot(vx, vy);
    const ax1 = -k * sp * vx;
    const ay1 = -g - k * sp * vy;
    const vxMid = vx + 0.5 * ax1 * dt;
    const vyMid = vy + 0.5 * ay1 * dt;
    const spMid = Math.hypot(vxMid, vyMid);
    const ax2 = -k * spMid * vxMid;
    const ay2 = -g - k * spMid * vyMid;
    const xNext = x + vxMid * dt;
    const yNext = y + vyMid * dt;
    vx += ax2 * dt;
    vy += ay2 * dt;
    if (yNext < 0) {
      const frac = y / (y - yNext);
      x += (xNext - x) * frac;
      y = 0;
      dragPts.push([ox + x * sx, oy]);
      break;
    }
    x = xNext;
    y = yNext;
    if (y > hDrag) {
      hDrag = y;
      xPeakDrag = x;
    }
    dragPts.push([ox + x * sx, oy - y * sy]);
  }
  const rangeDrag = x;
  const dragPath = dragPts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(' ');

  const peakIdealX = ox + (rangeIdeal / 2) * sx;
  const peakIdealY = oy - hIdeal * sy;
  const peakDragX = ox + xPeakDrag * sx;
  const peakDragY = oy - hDrag * sy;
  const landIdealX = ox + rangeIdeal * sx;
  const landDragX = ox + rangeDrag * sx;

  // Initial velocity arrow
  const uLen = 68;
  const uEndX = ox + uLen * Math.cos(theta);
  const uEndY = oy - uLen * Math.sin(theta);

  const body = `
    <defs>
      ${arrowMarker('p05-axis', 'var(--muted)', 6)}
      ${arrowMarker('p05-gold', 'var(--gold)')}
    </defs>

    <!-- Axes -->
    <line x1="${ox}" y1="265" x2="${ox}" y2="28" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#p05-axis)"/>
    <line x1="44" y1="${oy}" x2="640" y2="${oy}" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#p05-axis)"/>
    <text x="${ox - 12}" y="38" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">Height y</text>
    <text x="636" y="${oy + 22}" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">Horizontal Distance x</text>

    <!-- Ideal trajectory (dashed sky) -->
    <path d="${idealPath}" fill="none" stroke="var(--sky)" stroke-width="2.4" stroke-dasharray="7 5"/>
    <!-- Drag trajectory (solid crimson) -->
    <path d="${dragPath}" fill="none" stroke="var(--crimson)" stroke-width="2.6"/>

    <!-- Peak markers -->
    <line x1="${peakIdealX.toFixed(1)}" y1="${peakIdealY.toFixed(1)}" x2="${peakIdealX.toFixed(1)}" y2="${oy}" stroke="var(--sky)" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"/>
    <circle cx="${peakIdealX.toFixed(1)}" cy="${peakIdealY.toFixed(1)}" r="4" fill="var(--sky)"/>
    <text x="${peakIdealX.toFixed(1)}" y="${(peakIdealY - 10).toFixed(1)}" text-anchor="middle" fill="var(--sky)" font-size="11.5" font-weight="700">Max height (ideal)</text>

    <line x1="${peakDragX.toFixed(1)}" y1="${peakDragY.toFixed(1)}" x2="${peakDragX.toFixed(1)}" y2="${oy}" stroke="var(--crimson)" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"/>
    <circle cx="${peakDragX.toFixed(1)}" cy="${peakDragY.toFixed(1)}" r="4" fill="var(--crimson)"/>
    <text x="${(peakDragX - 6).toFixed(1)}" y="${(peakDragY - 10).toFixed(1)}" text-anchor="middle" fill="var(--crimson)" font-size="11.5" font-weight="700">Lower peak (drag)</text>

    <!-- Launch velocity vector -->
    <line x1="${ox}" y1="${oy}" x2="${uEndX.toFixed(1)}" y2="${uEndY.toFixed(1)}" stroke="var(--gold)" stroke-width="2.4" marker-end="url(#p05-gold)"/>
    <path d="M ${ox + 32},${oy} A 32 32 0 0 0 ${(ox + 32 * Math.cos(theta)).toFixed(1)},${(oy - 32 * Math.sin(theta)).toFixed(1)}" fill="none" stroke="var(--gold)" stroke-width="1.4"/>
    <text x="${ox + 37}" y="${oy - 10}" fill="var(--gold)" font-size="11.5" font-weight="700" font-style="italic">θ</text>
    <text x="${(uEndX - 14).toFixed(1)}" y="${(uEndY - 5).toFixed(1)}" fill="var(--gold)" font-size="12.5" font-weight="700" font-style="italic">u</text>

    <!-- Range & asymmetry annotations -->
    <circle cx="${landDragX.toFixed(1)}" cy="${oy}" r="4" fill="var(--crimson)"/>
    <text x="${landDragX.toFixed(1)}" y="${oy + 18}" text-anchor="middle" fill="var(--crimson)" font-size="11" font-weight="700">R_drag</text>
    <text x="${(landDragX + 12).toFixed(1)}" y="${oy - 34}" fill="var(--crimson)" font-size="10.5">Steeper descent</text>
    <text x="${(landDragX + 12).toFixed(1)}" y="${oy - 20}" fill="var(--muted)" font-size="10">(asymmetric path)</text>

    <circle cx="${landIdealX.toFixed(1)}" cy="${oy}" r="4" fill="var(--sky)"/>
    <text x="${landIdealX.toFixed(1)}" y="${oy + 18}" text-anchor="middle" fill="var(--sky)" font-size="11" font-weight="700">R_ideal</text>

    <!-- Legend -->
    <rect x="444" y="26" width="212" height="58" rx="8" fill="var(--surface-2, rgba(148,163,184,0.08))" stroke="var(--border-strong)" stroke-width="1"/>
    <line x1="458" y1="46" x2="490" y2="46" stroke="var(--sky)" stroke-width="2.4" stroke-dasharray="6 4"/>
    <text x="498" y="50" fill="var(--text)" font-size="11.5">No air resistance (parabola)</text>
    <line x1="458" y1="68" x2="490" y2="68" stroke="var(--crimson)" stroke-width="2.6"/>
    <text x="498" y="72" fill="var(--text)" font-size="11.5">With air resistance</text>
  `;

  return {
    title: 'Projectile Trajectory: Vacuum vs Air Resistance',
    caption: 'Without air drag the path is a symmetric parabola (dashed). Air resistance opposes velocity continuously, reducing peak height and range while making the descent steeper than the launch angle.',
    svg: svgWrap(680, 300, 'Comparison of ideal parabolic projectile trajectory and asymmetric trajectory with air resistance', body),
  };
}

function buildPhys08GravFields() {
  // Left panel: g vs r (r in [0, 3.6R])
  const lOx = 58;
  const lOy = 248;
  const lW = 248;
  const lH = 188;
  const rUnitL = lW / 3.6;

  const gExtPath = samplePath((r) => {
    const gVal = 1 / (r * r);
    return [lOx + r * rUnitL, lOy - gVal * (lH - 22)];
  }, 1.0, 3.5, 65);

  const gR_x = lOx + rUnitL;
  const gR_y = lOy - (lH - 22);
  const g2R_x = lOx + 2 * rUnitL;
  const g2R_y = lOy - 0.25 * (lH - 22);

  // Right panel: phi vs r (phi <= 0, horizontal axis near top)
  const rOx = 398;
  const rOy = 68;
  const rW = 248;
  const rH = 185;
  const rUnitR = rW / 3.6;
  const phiScale = 112; // |phi(R)| = 112px; |phi(0)| = 1.5 * 112 = 168px

  const phiExtPath = samplePath((r) => {
    const phi = -1 / r; // negative
    return [rOx + r * rUnitR, rOy - phi * phiScale];
  }, 1.0, 3.5, 65);

  // Uniform sphere interior potential: phi(r) = -(GM/2R)(3 - r^2/R^2)
  const phiIntPath = samplePath((r) => {
    const phi = -0.5 * (3 - r * r);
    return [rOx + r * rUnitR, rOy - phi * phiScale];
  }, 0, 1.0, 30);

  const pR_x = rOx + rUnitR;
  const pR_y = rOy + phiScale;
  const p2R_x = rOx + 2 * rUnitR;
  const p2R_y = rOy + 0.5 * phiScale;

  const body = `
    <defs>
      ${arrowMarker('p08-axis', 'var(--muted)', 6)}
    </defs>

    <!-- Panel titles & divider -->
    <text x="180" y="24" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Field Strength g(r)</text>
    <text x="520" y="24" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Gravitational Potential φ(r)</text>
    <line x1="342" y1="16" x2="342" y2="284" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- LEFT PANEL: g vs r -->
    <rect x="${lOx}" y="48" width="${rUnitL.toFixed(1)}" height="${lOy - 48}" fill="var(--sky)" fill-opacity="0.06"/>
    <line x1="${lOx}" y1="${lOy + 12}" x2="${lOx}" y2="42" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#p08-axis)"/>
    <line x1="${lOx - 12}" y1="${lOy}" x2="${lOx + lW + 14}" y2="${lOy}" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#p08-axis)"/>
    <text x="${lOx - 8}" y="52" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">g</text>
    <text x="${lOx + lW + 14}" y="${lOy + 18}" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">r</text>

    <!-- Vertical line at r = R -->
    <line x1="${gR_x.toFixed(1)}" y1="48" x2="${gR_x.toFixed(1)}" y2="${lOy}" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1.2"/>
    <line x1="${g2R_x.toFixed(1)}" y1="${g2R_y.toFixed(1)}" x2="${g2R_x.toFixed(1)}" y2="${lOy}" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>
    <line x1="${lOx}" y1="${g2R_y.toFixed(1)}" x2="${g2R_x.toFixed(1)}" y2="${g2R_y.toFixed(1)}" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>

    <!-- Curves -->
    <line x1="${lOx}" y1="${lOy}" x2="${gR_x.toFixed(1)}" y2="${gR_y.toFixed(1)}" stroke="var(--sky)" stroke-width="2" stroke-dasharray="5 4"/>
    <path d="${gExtPath}" fill="none" stroke="var(--sky)" stroke-width="2.6"/>
    <circle cx="${gR_x.toFixed(1)}" cy="${gR_y.toFixed(1)}" r="4" fill="var(--sky)"/>
    <circle cx="${g2R_x.toFixed(1)}" cy="${g2R_y.toFixed(1)}" r="3.5" fill="var(--sky)"/>

    <!-- Labels left -->
    <text x="${lOx - 6}" y="${(gR_y + 4).toFixed(1)}" text-anchor="end" fill="var(--sky)" font-size="11" font-weight="700">g₀</text>
    <text x="${lOx - 6}" y="${(g2R_y + 4).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="10.5">g₀/4</text>
    <text x="${gR_x.toFixed(1)}" y="${lOy + 17}" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">R</text>
    <text x="${g2R_x.toFixed(1)}" y="${lOy + 17}" text-anchor="middle" fill="var(--muted)" font-size="11">2R</text>
    <text x="${(lOx + 3 * rUnitL).toFixed(1)}" y="${lOy + 17}" text-anchor="middle" fill="var(--muted)" font-size="11">3R</text>
    <text x="${(lOx + 2.15 * rUnitL).toFixed(1)}" y="${(gR_y + 38).toFixed(1)}" fill="var(--sky)" font-size="12" font-weight="700">g = GM / r²</text>
    <text x="${(lOx + 2.15 * rUnitL).toFixed(1)}" y="${(gR_y + 54).toFixed(1)}" fill="var(--muted)" font-size="10.5">(g ∝ 1/r² for r ≥ R)</text>
    <text x="${(lOx + 0.5 * rUnitL).toFixed(1)}" y="${lOy - 10}" text-anchor="middle" fill="var(--muted)" font-size="9.5">Inside</text>

    <!-- RIGHT PANEL: phi vs r -->
    <rect x="${rOx}" y="${rOy}" width="${rUnitR.toFixed(1)}" height="${rH}" fill="var(--violet)" fill-opacity="0.06"/>
    <line x1="${rOx}" y1="${rOy + rH + 8}" x2="${rOx}" y2="42" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#p08-axis)"/>
    <line x1="${rOx - 12}" y1="${rOy}" x2="${rOx + rW + 14}" y2="${rOy}" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#p08-axis)"/>
    <text x="${rOx - 8}" y="52" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">φ</text>
    <text x="${rOx - 8}" y="${rOy + 4}" text-anchor="end" fill="var(--muted)" font-size="11">0</text>
    <text x="${rOx + rW + 14}" y="${rOy - 8}" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">r</text>

    <!-- Reference dashed lines -->
    <line x1="${pR_x.toFixed(1)}" y1="${rOy}" x2="${pR_x.toFixed(1)}" y2="${rOy + rH}" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1.2"/>
    <line x1="${rOx}" y1="${pR_y.toFixed(1)}" x2="${pR_x.toFixed(1)}" y2="${pR_y.toFixed(1)}" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>
    <line x1="${p2R_x.toFixed(1)}" y1="${rOy}" x2="${p2R_x.toFixed(1)}" y2="${p2R_y.toFixed(1)}" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>
    <line x1="${rOx}" y1="${p2R_y.toFixed(1)}" x2="${p2R_x.toFixed(1)}" y2="${p2R_y.toFixed(1)}" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>

    <!-- Potential curves -->
    <path d="${phiIntPath}" fill="none" stroke="var(--violet)" stroke-width="2" stroke-dasharray="5 4"/>
    <path d="${phiExtPath}" fill="none" stroke="var(--violet)" stroke-width="2.6"/>
    <circle cx="${pR_x.toFixed(1)}" cy="${pR_y.toFixed(1)}" r="4" fill="var(--violet)"/>
    <circle cx="${p2R_x.toFixed(1)}" cy="${p2R_y.toFixed(1)}" r="3.5" fill="var(--violet)"/>

    <!-- Labels right -->
    <text x="${rOx - 6}" y="${(pR_y + 4).toFixed(1)}" text-anchor="end" fill="var(--violet)" font-size="10.5" font-weight="700">−GM/R</text>
    <text x="${rOx - 6}" y="${(p2R_y + 4).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="10">−GM/2R</text>
    <text x="${pR_x.toFixed(1)}" y="${rOy - 8}" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">R</text>
    <text x="${p2R_x.toFixed(1)}" y="${rOy - 8}" text-anchor="middle" fill="var(--muted)" font-size="11">2R</text>
    <text x="${(rOx + 3 * rUnitR).toFixed(1)}" y="${rOy - 8}" text-anchor="middle" fill="var(--muted)" font-size="11">3R</text>
    <text x="${(rOx + 1.85 * rUnitR).toFixed(1)}" y="${(pR_y + 30).toFixed(1)}" fill="var(--violet)" font-size="12" font-weight="700">φ = −GM / r</text>
    <text x="${(rOx + 1.85 * rUnitR).toFixed(1)}" y="${(pR_y + 47).toFixed(1)}" fill="var(--muted)" font-size="10.5">g = −dφ/dr (gradient)</text>
  `;

  return {
    title: 'Gravitational Field Strength g(r) & Potential φ(r)',
    caption: 'Outside a sphere of radius R, g falls as 1/r² while potential φ = −GM/r is always negative and approaches zero asymptotically as r → ∞.',
    svg: svgWrap(680, 300, 'Two-panel graph of gravitational field strength g proportional to 1/r squared and gravitational potential phi equals minus GM over r', body),
  };
}

function buildPhys09Resonance() {
  const ox = 70;
  const oy = 250;
  const plotW = 550;
  const plotH = 200;
  const fMax = 2.2; // f / f0
  const aMax = 4.9;

  const toX = (r) => ox + (r / fMax) * plotW;
  const toY = (a) => oy - (a / aMax) * plotH;

  const resp = (r, zeta) => 1 / Math.sqrt((1 - r * r) ** 2 + (2 * zeta * r) ** 2);

  const curves = [
    { zeta: 0.115, color: 'var(--sky)', label: 'Light damping' },
    { zeta: 0.27, color: 'var(--gold)', label: 'Moderate damping' },
    { zeta: 0.58, color: 'var(--crimson)', label: 'Heavy damping' },
  ];

  const paths = curves.map((c) => {
    const d = samplePath((r) => [toX(r), toY(resp(r, c.zeta))], 0, fMax, 110);
    const rPeak = Math.sqrt(Math.max(0, 1 - 2 * c.zeta * c.zeta));
    const aPeak = resp(rPeak, c.zeta);
    return { ...c, d, px: toX(rPeak), py: toY(aPeak), rPeak };
  });

  const f0x = toX(1.0);
  const a0y = toY(1.0);

  const body = `
    <defs>
      ${arrowMarker('p09-axis', 'var(--muted)', 6)}
      ${arrowMarker('p09-gold', 'var(--gold)', 6)}
    </defs>

    <!-- Axes -->
    <line x1="${ox}" y1="${oy + 12}" x2="${ox}" y2="28" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#p09-axis)"/>
    <line x1="${ox - 12}" y1="${oy}" x2="${ox + plotW + 18}" y2="${oy}" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#p09-axis)"/>
    <text x="${ox - 10}" y="38" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">Amplitude A</text>
    <text x="${ox + plotW + 18}" y="${oy + 24}" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">Driving Frequency f</text>

    <!-- Natural frequency vertical line -->
    <line x1="${f0x.toFixed(1)}" y1="36" x2="${f0x.toFixed(1)}" y2="${oy}" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="5 4"/>
    <text x="${f0x.toFixed(1)}" y="${oy + 19}" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">f₀</text>
    <text x="${f0x.toFixed(1)}" y="31" text-anchor="middle" fill="var(--muted)" font-size="10.5">Natural frequency</text>

    <!-- Static amplitude A0 tick -->
    <line x1="${ox - 5}" y1="${a0y.toFixed(1)}" x2="${ox + 5}" y2="${a0y.toFixed(1)}" stroke="var(--muted)" stroke-width="1.4"/>
    <text x="${ox - 10}" y="${(a0y + 4).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="11">A₀</text>

    <!-- Resonance curves -->
    ${paths.map((p) => `<path d="${p.d}" fill="none" stroke="${p.color}" stroke-width="2.6"/>`).join('\n    ')}

    <!-- Peak dots & peak-shift dashed locus -->
    <path d="M ${paths[0].px.toFixed(1)},${paths[0].py.toFixed(1)} Q ${(paths[1].px + 12).toFixed(1)},${(paths[1].py - 10).toFixed(1)} ${paths[2].px.toFixed(1)},${paths[2].py.toFixed(1)}" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="3 3" marker-end="url(#p09-axis)"/>
    ${paths.map((p) => `<circle cx="${p.px.toFixed(1)}" cy="${p.py.toFixed(1)}" r="4" fill="${p.color}"/>`).join('\n    ')}

    <!-- Peak shift callout -->
    <text x="${(paths[1].px - 105).toFixed(1)}" y="${(paths[1].py - 28).toFixed(1)}" fill="var(--muted)" font-size="10.5">Peak shifts left</text>
    <text x="${(paths[1].px - 105).toFixed(1)}" y="${(paths[1].py - 14).toFixed(1)}" fill="var(--muted)" font-size="10.5">(f_peak &lt; f₀)</text>

    <!-- Legend -->
    <rect x="442" y="42" width="196" height="82" rx="8" fill="var(--surface-2, rgba(148,163,184,0.08))" stroke="var(--border-strong)" stroke-width="1"/>
    ${paths.map((p, i) => `
      <line x1="456" y1="${62 + i * 22}" x2="486" y2="${62 + i * 22}" stroke="${p.color}" stroke-width="2.6"/>
      <text x="494" y="${66 + i * 22}" fill="var(--text)" font-size="11.5">${p.label}</text>
    `).join('')}
  `;

  return {
    title: 'Forced Oscillations & Damped Resonance Curves',
    caption: 'Heavier damping lowers the maximum amplitude, flattens the resonance peak, and shifts the resonant frequency slightly below the undamped natural frequency f₀.',
    svg: svgWrap(680, 300, 'Forced oscillation resonance curves comparing light, moderate, and heavy damping', body),
  };
}

function buildPhys11Superposition() {
  // Left panel: Standing waves (String n=1,2,3 & Closed-Open pipe 1st, 3rd, 5th)
  const sx0 = 46;
  const sLen = 115;
  const amp = 14;

  function stringWave(yMid, n, label) {
    const p1 = samplePath((t) => [sx0 + t * sLen, yMid - amp * Math.sin(n * Math.PI * t)], 0, 1, 50);
    const p2 = samplePath((t) => [sx0 + t * sLen, yMid + amp * Math.sin(n * Math.PI * t)], 0, 1, 50);
    let markers = '';
    for (let k = 0; k <= n; k++) {
      const nx = sx0 + (k / n) * sLen;
      markers += `<circle cx="${nx.toFixed(1)}" cy="${yMid}" r="2.6" fill="var(--crimson)"/>`;
      if (k === 0 || k === n || n <= 2) {
        markers += `<text x="${nx.toFixed(1)}" y="${yMid + 13}" text-anchor="middle" fill="var(--crimson)" font-size="9" font-weight="700">N</text>`;
      }
    }
    for (let k = 0; k < n; k++) {
      const ax = sx0 + ((k + 0.5) / n) * sLen;
      markers += `<text x="${ax.toFixed(1)}" y="${yMid - amp - 3}" text-anchor="middle" fill="var(--emerald)" font-size="9" font-weight="700">A</text>`;
    }
    return `
      <line x1="${sx0}" y1="${yMid}" x2="${sx0 + sLen}" y2="${yMid}" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="${sx0}" y1="${yMid - 15}" x2="${sx0}" y2="${yMid + 15}" stroke="var(--muted)" stroke-width="2"/>
      <line x1="${sx0 + sLen}" y1="${yMid - 15}" x2="${sx0 + sLen}" y2="${yMid + 15}" stroke="var(--muted)" stroke-width="2"/>
      <path d="${p1}" fill="none" stroke="var(--sky)" stroke-width="2"/>
      <path d="${p2}" fill="none" stroke="var(--sky)" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7"/>
      ${markers}
      <text x="${sx0 - 8}" y="${yMid + 4}" text-anchor="end" fill="var(--text)" font-size="10.5" font-weight="700">${label}</text>
    `;
  }

  const px0 = 205;
  function pipeWave(yMid, oddN, label) {
    const p1 = samplePath((t) => [px0 + t * sLen, yMid - amp * Math.sin((oddN * Math.PI * t) / 2)], 0, 1, 60);
    const p2 = samplePath((t) => [px0 + t * sLen, yMid + amp * Math.sin((oddN * Math.PI * t) / 2)], 0, 1, 60);
    return `
      <polyline points="${px0 + sLen},${yMid - 16} ${px0},${yMid - 16} ${px0},${yMid + 16} ${px0 + sLen},${yMid + 16}" fill="var(--violet)" fill-opacity="0.06" stroke="var(--muted)" stroke-width="1.6"/>
      <path d="${p1}" fill="none" stroke="var(--violet)" stroke-width="2"/>
      <path d="${p2}" fill="none" stroke="var(--violet)" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7"/>
      <circle cx="${px0}" cy="${yMid}" r="2.6" fill="var(--crimson)"/>
      <text x="${px0 + 7}" y="${yMid + 4}" fill="var(--crimson)" font-size="9" font-weight="700">N</text>
      <text x="${px0 + sLen + 6}" y="${yMid + 4}" fill="var(--emerald)" font-size="9" font-weight="700">A</text>
      <text x="${px0 - 6}" y="${yMid + 4}" text-anchor="end" fill="var(--text)" font-size="10.5" font-weight="700">${label}</text>
    `;
  }

  // Right panel: Double-slit fringes modulated by single-slit diffraction envelope
  const rx = 384;
  const rW = 270;
  const rBase = 258;
  const rAmp = 175;
  const uMax = 2.4; // in units of pi for beta (first diffraction min at u = 1, second at u = 2)
  const ratio = 4.0; // slit separation d / slit width b = 4 -> 4th interference max missing!

  const sinc2 = (u) => {
    if (Math.abs(u) < 1e-4) return 1;
    const s = Math.sin(Math.PI * u) / (Math.PI * u);
    return s * s;
  };
  const doubleSlit = (u) => sinc2(u) * Math.cos(Math.PI * ratio * u) ** 2;

  const envPath = samplePath((u) => [rx + ((u + uMax) / (2 * uMax)) * rW, rBase - sinc2(u) * rAmp], -uMax, uMax, 140);
  const fringePath = samplePath((u) => [rx + ((u + uMax) / (2 * uMax)) * rW, rBase - doubleSlit(u) * rAmp], -uMax, uMax, 240);
  const fringeFill = `${fringePath} L${(rx + rW).toFixed(2)},${rBase} L${rx.toFixed(2)},${rBase} Z`;

  const midX = rx + rW / 2;
  const missX = rx + ((1 + uMax) / (2 * uMax)) * rW;

  const body = `
    <defs>
      ${arrowMarker('p11-axis', 'var(--muted)', 6)}
    </defs>

    <!-- Titles & divider -->
    <text x="102" y="22" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Fixed String</text>
    <text x="262" y="22" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Closed-Open Pipe</text>
    <text x="518" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Double-Slit + Diffraction Envelope</text>
    <line x1="358" y1="14" x2="358" y2="304" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- Standing waves -->
    ${stringWave(74, 1, 'f₁')}
    ${stringWave(152, 2, '2f₁')}
    ${stringWave(230, 3, '3f₁')}

    ${pipeWave(74, 1, 'f₀')}
    ${pipeWave(152, 3, '3f₀')}
    ${pipeWave(230, 5, '5f₀')}

    <text x="180" y="284" text-anchor="middle" fill="var(--muted)" font-size="10.5">
      <tspan fill="var(--crimson)" font-weight="700">N</tspan> = Node · <tspan fill="var(--emerald)" font-weight="700">A</tspan> = Antinode · Closed pipe: odd harmonics only
    </text>

    <!-- Right panel: Diffraction + Interference -->
    <line x1="${midX.toFixed(1)}" y1="${rBase + 10}" x2="${midX.toFixed(1)}" y2="48" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#p11-axis)"/>
    <line x1="${rx - 6}" y1="${rBase}" x2="${rx + rW + 10}" y2="${rBase}" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#p11-axis)"/>
    <text x="${(midX + 8).toFixed(1)}" y="56" fill="var(--text)" font-size="11.5" font-weight="700">Intensity I</text>
    <text x="${rx + rW + 8}" y="${rBase + 18}" text-anchor="end" fill="var(--text)" font-size="11.5" font-weight="700">Position / Angle θ</text>

    <path d="${fringeFill}" fill="var(--sky)" fill-opacity="0.22"/>
    <path d="${fringePath}" fill="none" stroke="var(--sky)" stroke-width="1.9"/>
    <path d="${envPath}" fill="none" stroke="var(--gold)" stroke-width="2" stroke-dasharray="6 4"/>

    <!-- Missing order callout -->
    <circle cx="${missX.toFixed(1)}" cy="${rBase}" r="3.5" fill="var(--crimson)"/>
    <text x="${(missX + 4).toFixed(1)}" y="${rBase - 36}" text-anchor="middle" fill="var(--crimson)" font-size="10" font-weight="700">Missing order</text>
    <line x1="${(missX + 4).toFixed(1)}" y1="${rBase - 30}" x2="${missX.toFixed(1)}" y2="${rBase - 5}" stroke="var(--crimson)" stroke-width="1.1"/>

    <!-- Legend right -->
    <line x1="538" y1="68" x2="564" y2="68" stroke="var(--gold)" stroke-width="2" stroke-dasharray="5 3"/>
    <text x="570" y="72" fill="var(--gold)" font-size="10.5">Single-slit env.</text>
    <line x1="538" y1="86" x2="564" y2="86" stroke="var(--sky)" stroke-width="2"/>
    <text x="570" y="90" fill="var(--sky)" font-size="10.5">Double-slit</text>
  `;

  return {
    title: 'Standing Wave Harmonics & Modulated Interference Pattern',
    caption: 'Left: First three modes on a string (all harmonics) vs a closed-open pipe (odd harmonics only) with Nodes (N) and Antinodes (A). Right: Double-slit fringes bounded by the single-slit diffraction envelope.',
    svg: svgWrap(680, 310, 'Standing wave harmonics in a string and closed-open pipe alongside a double-slit interference pattern modulated by a single-slit diffraction envelope', body),
  };
}

function buildPhys13Thermo() {
  // Exact closed clockwise cycle:
  // State 1: (V=1.0, p=4.0)
  // 1->2 Isobaric expansion to (V=2.2, p=4.0)
  // 2->3 Adiabatic expansion (gamma=5/3) to (V=4.0, p=4*(2.2/4)^(5/3) = 1.477)
  // 3->4 Isochoric cooling to (V=4.0, p=1.0)
  // 4->1 Isothermal compression (pV = 4.0) back to (V=1.0, p=4.0)
  const ox = 66;
  const oy = 252;
  const vMax = 4.7;
  const pMax = 4.8;
  const plotW = 365;
  const plotH = 205;

  const toX = (v) => ox + (v / vMax) * plotW;
  const toY = (p) => oy - (p / pMax) * plotH;

  const v1 = 1.0, p1 = 4.0;
  const v2 = 2.2, p2 = 4.0;
  const v3 = 4.0, p3 = p2 * (v2 / v3) ** (5 / 3);
  const v4 = 4.0, p4 = 1.0;

  // Individual leg paths
  const leg12 = `M${toX(v1).toFixed(2)},${toY(p1).toFixed(2)} L${toX(v2).toFixed(2)},${toY(p2).toFixed(2)}`;
  const leg23 = samplePath((v) => [toX(v), toY(p2 * (v2 / v) ** (5 / 3))], v2, v3, 45);
  const leg34 = `M${toX(v3).toFixed(2)},${toY(p3).toFixed(2)} L${toX(v4).toFixed(2)},${toY(p4).toFixed(2)}`;
  const leg41 = samplePath((v) => [toX(v), toY(4.0 / v)], v4, v1, 55);

  // Closed shaded region path
  const adiabPts = [];
  for (let i = 0; i <= 40; i++) {
    const v = v2 + (v3 - v2) * (i / 40);
    adiabPts.push(`L${toX(v).toFixed(2)},${toY(p2 * (v2 / v) ** (5 / 3)).toFixed(2)}`);
  }
  const isoPts = [];
  for (let i = 0; i <= 45; i++) {
    const v = v4 + (v1 - v4) * (i / 45);
    isoPts.push(`L${toX(v).toFixed(2)},${toY(4.0 / v).toFixed(2)}`);
  }
  const shadedCycle = `M${toX(v1).toFixed(2)},${toY(p1).toFixed(2)} L${toX(v2).toFixed(2)},${toY(p2).toFixed(2)} ${adiabPts.join(' ')} L${toX(v4).toFixed(2)},${toY(p4).toFixed(2)} ${isoPts.join(' ')} Z`;

  // Midpoint arrows along each curve
  const vm23 = 3.0;
  const pm23 = p2 * (v2 / vm23) ** (5 / 3);
  const vm41 = 2.1;
  const pm41 = 4.0 / vm41;

  const body = `
    <defs>
      ${arrowMarker('p13-axis', 'var(--muted)', 6)}
      ${arrowMarker('p13-emerald', 'var(--emerald)', 6)}
      ${arrowMarker('p13-gold', 'var(--gold)', 6)}
      ${arrowMarker('p13-sky', 'var(--sky)', 6)}
      ${arrowMarker('p13-violet', 'var(--violet)', 6)}
    </defs>

    <!-- Axes -->
    <line x1="${ox}" y1="${oy + 12}" x2="${ox}" y2="28" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#p13-axis)"/>
    <line x1="${ox - 12}" y1="${oy}" x2="${ox + plotW + 18}" y2="${oy}" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#p13-axis)"/>
    <text x="${ox - 10}" y="38" text-anchor="end" fill="var(--text)" font-size="12.5" font-weight="700">p</text>
    <text x="${ox + plotW + 16}" y="${oy + 20}" text-anchor="end" fill="var(--text)" font-size="12.5" font-weight="700">Volume V</text>

    <!-- Dashed reference lines to axes -->
    <line x1="${toX(v1).toFixed(1)}" y1="${toY(p1).toFixed(1)}" x2="${toX(v1).toFixed(1)}" y2="${oy}" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>
    <line x1="${toX(v3).toFixed(1)}" y1="${toY(p4).toFixed(1)}" x2="${toX(v3).toFixed(1)}" y2="${oy}" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>
    <text x="${toX(v1).toFixed(1)}" y="${oy + 16}" text-anchor="middle" fill="var(--muted)" font-size="11">V₁</text>
    <text x="${toX(v3).toFixed(1)}" y="${oy + 16}" text-anchor="middle" fill="var(--muted)" font-size="11">V₃</text>

    <!-- Shaded net work area -->
    <path d="${shadedCycle}" fill="var(--emerald)" fill-opacity="0.16"/>
    <text x="${toX(2.45).toFixed(1)}" y="${toY(2.45).toFixed(1)}" text-anchor="middle" fill="var(--emerald)" font-size="12" font-weight="700">Net Work Done</text>
    <text x="${toX(2.45).toFixed(1)}" y="${(toY(2.45) + 16).toFixed(1)}" text-anchor="middle" fill="var(--text)" font-size="11" font-family="${SVG_MONO}">W_net = ∮ p dV &gt; 0</text>

    <!-- Cycle legs -->
    <path d="${leg12}" fill="none" stroke="var(--emerald)" stroke-width="2.8"/>
    <line x1="${toX(1.45).toFixed(1)}" y1="${toY(p1).toFixed(1)}" x2="${toX(1.75).toFixed(1)}" y2="${toY(p1).toFixed(1)}" stroke="var(--emerald)" stroke-width="2.8" marker-end="url(#p13-emerald)"/>

    <path d="${leg23}" fill="none" stroke="var(--gold)" stroke-width="2.8"/>
    <line x1="${toX(vm23 - 0.1).toFixed(1)}" y1="${toY(p2 * (v2 / (vm23 - 0.1)) ** (5 / 3)).toFixed(1)}" x2="${toX(vm23 + 0.08).toFixed(1)}" y2="${toY(p2 * (v2 / (vm23 + 0.08)) ** (5 / 3)).toFixed(1)}" stroke="var(--gold)" stroke-width="2.6" marker-end="url(#p13-gold)"/>

    <path d="${leg34}" fill="none" stroke="var(--sky)" stroke-width="2.8"/>
    <line x1="${toX(v3).toFixed(1)}" y1="${toY(1.32).toFixed(1)}" x2="${toX(v3).toFixed(1)}" y2="${toY(1.16).toFixed(1)}" stroke="var(--sky)" stroke-width="2.6" marker-end="url(#p13-sky)"/>

    <path d="${leg41}" fill="none" stroke="var(--violet)" stroke-width="2.8"/>
    <line x1="${toX(vm41 + 0.12).toFixed(1)}" y1="${toY(4.0 / (vm41 + 0.12)).toFixed(1)}" x2="${toX(vm41 - 0.12).toFixed(1)}" y2="${toY(4.0 / (vm41 - 0.12)).toFixed(1)}" stroke="var(--violet)" stroke-width="2.6" marker-end="url(#p13-violet)"/>

    <!-- State vertices -->
    ${[
      [v1, p1, '1', -12, -8],
      [v2, p2, '2', 8, -8],
      [v3, p3, '3', 12, 4],
      [v4, p4, '4', 12, 12],
    ].map(([v, p, lbl, dx, dy]) => `
      <circle cx="${toX(v).toFixed(1)}" cy="${toY(p).toFixed(1)}" r="4.5" fill="var(--text)"/>
      <text x="${(toX(v) + dx).toFixed(1)}" y="${(toY(p) + dy).toFixed(1)}" fill="var(--text)" font-size="12" font-weight="700">${lbl}</text>
    `).join('')}

    <!-- Process summary legend on right -->
    <rect x="466" y="42" width="198" height="202" rx="10" fill="var(--surface-2, rgba(148,163,184,0.07))" stroke="var(--border-strong)" stroke-width="1"/>
    <text x="565" y="66" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Clockwise Cycle Stages</text>

    <line x1="480" y1="90" x2="504" y2="90" stroke="var(--emerald)" stroke-width="2.8"/>
    <text x="512" y="94" fill="var(--text)" font-size="11.5" font-weight="700">1 → 2 Isobaric</text>
    <text x="512" y="108" fill="var(--muted)" font-size="10">const p · W = pΔV &gt; 0</text>

    <line x1="480" y1="130" x2="504" y2="130" stroke="var(--gold)" stroke-width="2.8"/>
    <text x="512" y="134" fill="var(--text)" font-size="11.5" font-weight="700">2 → 3 Adiabatic</text>
    <text x="512" y="148" fill="var(--muted)" font-size="10">Q = 0 · steeper than T</text>

    <line x1="480" y1="170" x2="504" y2="170" stroke="var(--sky)" stroke-width="2.8"/>
    <text x="512" y="174" fill="var(--text)" font-size="11.5" font-weight="700">3 → 4 Isochoric</text>
    <text x="512" y="188" fill="var(--muted)" font-size="10">const V · W = 0 (cooling)</text>

    <line x1="480" y1="210" x2="504" y2="210" stroke="var(--violet)" stroke-width="2.8"/>
    <text x="512" y="214" fill="var(--text)" font-size="11.5" font-weight="700">4 → 1 Isothermal</text>
    <text x="512" y="228" fill="var(--muted)" font-size="10">ΔU = 0 · compression</text>
  `;

  return {
    title: 'Thermodynamic Cyclic p–V Diagram',
    caption: 'A clockwise cycle combining isobaric expansion, adiabatic expansion, isochoric cooling, and isothermal compression. The enclosed shaded area equals net work done W_net = ∮ p dV.',
    svg: svgWrap(680, 300, 'Cyclic pressure versus volume diagram showing isobaric, adiabatic, isochoric, and isothermal stages with shaded net work area', body),
  };
}

function buildPhys16Circuits() {
  // Left panel: I-V curves centered at (165, 168)
  const cx = 165;
  const cy = 168;
  const rx = 115;
  const ry = 105;

  const ohmicPath = `M${cx - 88},${cy + 80} L${cx + 88},${cy - 80}`;
  const lampPath = samplePath((v) => {
    const i = Math.sign(v) * Math.pow(Math.abs(v), 0.52);
    return [cx + v * 96, cy - i * 74];
  }, -1, 1, 70);
  const ntcPath = samplePath((v) => {
    const i = Math.sign(v) * Math.pow(Math.abs(v), 1.85);
    return [cx + v * 86, cy - i * 94];
  }, -1, 1, 70);
  const diodePath = samplePath((v) => {
    const i = v < 0.28 ? 0.015 * Math.min(v, 0) : Math.min(1.05, 0.03 * (Math.exp(6.2 * (v - 0.28)) - 1));
    return [cx + v * 96, cy - i * 95];
  }, -0.95, 0.86, 80);

  // Right panel: RC charging & discharging
  const ox = 398;
  const oy = 250;
  const w = 250;
  const h = 186;
  const tMax = 4.4; // in units of tau
  const toX = (t) => ox + (t / tMax) * w;
  const toY = (frac) => oy - frac * h;

  const chgPath = samplePath((t) => [toX(t), toY(1 - Math.exp(-t))], 0, tMax, 80);
  const disPath = samplePath((t) => [toX(t), toY(Math.exp(-t))], 0, tMax, 80);

  const tauX = toX(1);
  const y63 = toY(1 - Math.exp(-1));
  const y37 = toY(Math.exp(-1));
  const yV0 = toY(1);

  const body = `
    <defs>
      ${arrowMarker('p16-axis', 'var(--muted)', 6)}
    </defs>

    <!-- Panel titles & divider -->
    <text x="172" y="22" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">I–V Characteristics</text>
    <text x="520" y="22" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">RC Capacitor Charge / Discharge</text>
    <line x1="344" y1="14" x2="344" y2="286" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- LEFT PANEL: I-V Axes -->
    <line x1="${cx}" y1="${cy + ry + 6}" x2="${cx}" y2="${cy - ry - 14}" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#p16-axis)"/>
    <line x1="${cx - rx}" y1="${cy}" x2="${cx + rx + 10}" y2="${cy}" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#p16-axis)"/>
    <text x="${cx + 8}" y="${cy - ry - 4}" fill="var(--text)" font-size="12" font-weight="700">I</text>
    <text x="${cx + rx + 10}" y="${cy + 16}" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">V</text>

    <!-- I-V Curves -->
    <path d="${ohmicPath}" fill="none" stroke="var(--sky)" stroke-width="2.2"/>
    <path d="${lampPath}" fill="none" stroke="var(--gold)" stroke-width="2.2"/>
    <path d="${ntcPath}" fill="none" stroke="var(--emerald)" stroke-width="2.2"/>
    <path d="${diodePath}" fill="none" stroke="var(--crimson)" stroke-width="2.4"/>

    <!-- Left panel legend -->
    <rect x="26" y="34" width="122" height="84" rx="7" fill="var(--surface-2, rgba(148,163,184,0.08))" stroke="var(--border-strong)" stroke-width="1"/>
    <line x1="34" y1="50" x2="54" y2="50" stroke="var(--sky)" stroke-width="2.2"/>
    <text x="60" y="54" fill="var(--text)" font-size="10.5">Ohmic resistor</text>
    <line x1="34" y1="68" x2="54" y2="68" stroke="var(--gold)" stroke-width="2.2"/>
    <text x="60" y="72" fill="var(--text)" font-size="10.5">Filament lamp</text>
    <line x1="34" y1="86" x2="54" y2="86" stroke="var(--emerald)" stroke-width="2.2"/>
    <text x="60" y="90" fill="var(--text)" font-size="10.5">NTC thermistor</text>
    <line x1="34" y1="104" x2="54" y2="104" stroke="var(--crimson)" stroke-width="2.4"/>
    <text x="60" y="108" fill="var(--text)" font-size="10.5">Diode (0.7 V)</text>

    <!-- RIGHT PANEL: RC Curves -->
    <line x1="${ox}" y1="${oy + 10}" x2="${ox}" y2="42" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#p16-axis)"/>
    <line x1="${ox - 10}" y1="${oy}" x2="${ox + w + 14}" y2="${oy}" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#p16-axis)"/>
    <text x="${ox - 8}" y="52" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">V_C</text>
    <text x="${ox + w + 14}" y="${oy + 18}" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">t</text>

    <!-- V0 asymptote and tau guides -->
    <line x1="${ox}" y1="${yV0.toFixed(1)}" x2="${ox + w}" y2="${yV0.toFixed(1)}" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1.2"/>
    <text x="${ox - 6}" y="${(yV0 + 4).toFixed(1)}" text-anchor="end" fill="var(--text)" font-size="11" font-weight="700">V₀</text>

    <line x1="${tauX.toFixed(1)}" y1="${yV0.toFixed(1)}" x2="${tauX.toFixed(1)}" y2="${oy}" stroke="var(--gold)" stroke-dasharray="4 3" stroke-width="1.3"/>
    <line x1="${ox}" y1="${y63.toFixed(1)}" x2="${tauX.toFixed(1)}" y2="${y63.toFixed(1)}" stroke="var(--emerald)" stroke-dasharray="3 3" stroke-width="1.1"/>
    <line x1="${ox}" y1="${y37.toFixed(1)}" x2="${tauX.toFixed(1)}" y2="${y37.toFixed(1)}" stroke="var(--crimson)" stroke-dasharray="3 3" stroke-width="1.1"/>

    <!-- Curves -->
    <path d="${chgPath}" fill="none" stroke="var(--emerald)" stroke-width="2.5"/>
    <path d="${disPath}" fill="none" stroke="var(--crimson)" stroke-width="2.5"/>

    <!-- Dots at t = tau -->
    <circle cx="${tauX.toFixed(1)}" cy="${y63.toFixed(1)}" r="4" fill="var(--emerald)"/>
    <circle cx="${tauX.toFixed(1)}" cy="${y37.toFixed(1)}" r="4" fill="var(--crimson)"/>

    <!-- Labels right -->
    <text x="${ox - 6}" y="${(y63 + 4).toFixed(1)}" text-anchor="end" fill="var(--emerald)" font-size="10.5" font-weight="700">63%</text>
    <text x="${ox - 6}" y="${(y37 + 4).toFixed(1)}" text-anchor="end" fill="var(--crimson)" font-size="10.5" font-weight="700">37%</text>
    <text x="${tauX.toFixed(1)}" y="${oy + 17}" text-anchor="middle" fill="var(--gold)" font-size="11.5" font-weight="700">τ = RC</text>
    <text x="${toX(2).toFixed(1)}" y="${oy + 17}" text-anchor="middle" fill="var(--muted)" font-size="10.5">2τ</text>
    <text x="${toX(3).toFixed(1)}" y="${oy + 17}" text-anchor="middle" fill="var(--muted)" font-size="10.5">3τ</text>

    <text x="${toX(2.15).toFixed(1)}" y="${(toY(0.89) - 8).toFixed(1)}" fill="var(--emerald)" font-size="10.5" font-weight="700">V₀(1 − e^(−t/τ))</text>
    <text x="${toX(2.05).toFixed(1)}" y="${(toY(0.16) - 10).toFixed(1)}" fill="var(--crimson)" font-size="10.5" font-weight="700">V₀ e^(−t/τ)</text>
  `;

  return {
    title: 'I–V Curves & RC Capacitor Charging / Discharging',
    caption: 'Left: Non-ohmic vs ohmic I–V characteristics. Right: Exponential RC charging and discharging curves reaching 63% and 37% of V₀ respectively at one time constant τ = RC.',
    svg: svgWrap(680, 300, 'Two-panel diagram of I-V characteristic curves and RC capacitor charging and discharging curves', body),
  };
}

function buildPhys17VelocitySelector() {
  // Helper for B-field "into page" symbol (circle with X)
  const bCross = (x, y) => `
    <g stroke="var(--violet)" stroke-width="1.2" opacity="0.55">
      <circle cx="${x}" cy="${y}" r="6.5" fill="none"/>
      <line x1="${x - 3.8}" y1="${y - 3.8}" x2="${x + 3.8}" y2="${y + 3.8}"/>
      <line x1="${x + 3.8}" y1="${y - 3.8}" x2="${x - 3.8}" y2="${y + 3.8}"/>
    </g>`;

  let crosses = '';
  for (const x of [118, 174, 230, 286]) {
    for (const y of [100, 148, 196]) {
      crosses += bCross(x, y);
    }
  }
  for (const x of [404, 466, 528, 590]) {
    for (const y of [74, 134, 194, 248]) {
      crosses += bCross(x, y);
    }
  }

  // Circular deflection arc in right region:
  // Beam enters slit at (358, 178) moving right; B into page -> F_B = q(v x B) points UP!
  // Circle center at (358, 86), radius R = 92
  const slitX = 358;
  const beamY = 178;
  const R = 92;
  const cX = slitX;
  const cY = beamY - R; // 86
  // Arc from angle +90 deg (358, 178) counterclockwise to -10 deg
  const endAng = (-12 * Math.PI) / 180;
  const arcEndX = cX + R * Math.cos(endAng);
  const arcEndY = cY + R * Math.sin(endAng);
  // Point on arc at +38 deg for centripetal force vector
  const midAng = (38 * Math.PI) / 180;
  const mX = cX + R * Math.cos(midAng);
  const mY = cY + R * Math.sin(midAng);
  const fInX = mX - 36 * Math.cos(midAng);
  const fInY = mY - 36 * Math.sin(midAng);

  const body = `
    <defs>
      ${arrowMarker('p17-sky', 'var(--sky)')}
      ${arrowMarker('p17-gold', 'var(--gold)')}
      ${arrowMarker('p17-violet', 'var(--violet)')}
      ${arrowMarker('p17-emerald', 'var(--emerald)')}
    </defs>

    <!-- Region titles -->
    <text x="200" y="24" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Velocity Selector (Crossed E &amp; B)</text>
    <text x="515" y="24" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">B-Field Deflection Chamber</text>

    <!-- B-field regions -->
    <rect x="86" y="66" width="246" height="196" rx="8" fill="var(--violet)" fill-opacity="0.05" stroke="var(--border-strong)" stroke-dasharray="4 3"/>
    <rect x="364" y="42" width="272" height="236" rx="8" fill="var(--violet)" fill-opacity="0.06" stroke="var(--border-strong)" stroke-dasharray="4 3"/>
    ${crosses}

    <!-- Parallel plates (+ top, - bottom) -->
    <rect x="92" y="54" width="234" height="12" rx="3" fill="var(--crimson)" fill-opacity="0.25" stroke="var(--crimson)" stroke-width="1.6"/>
    <text x="209" y="47" text-anchor="middle" fill="var(--crimson)" font-size="11.5" font-weight="700">+ + + + +  (Top Plate +V)</text>

    <rect x="92" y="236" width="234" height="12" rx="3" fill="var(--sky)" fill-opacity="0.25" stroke="var(--sky)" stroke-width="1.6"/>
    <text x="209" y="264" text-anchor="middle" fill="var(--sky)" font-size="11.5" font-weight="700">− − − − −  (Bottom Plate 0 V)</text>

    <!-- Downward E-field arrows -->
    ${[144, 258].map((x) => `<line x1="${x}" y1="74" x2="${x}" y2="224" stroke="var(--gold)" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.6" marker-end="url(#p17-gold)"/>`).join('')}
    <text x="150" y="88" fill="var(--gold)" font-size="11.5" font-weight="700">E</text>
    <text x="316" y="88" text-anchor="end" fill="var(--violet)" font-size="11.5" font-weight="700">B ⊗</text>

    <!-- Exit slit barrier -->
    <rect x="352" y="42" width="9" height="122" fill="var(--muted)" rx="2"/>
    <rect x="352" y="192" width="9" height="86" fill="var(--muted)" rx="2"/>

    <!-- Undeflected beam & charge +q -->
    <line x1="28" y1="${beamY}" x2="356" y2="${beamY}" stroke="var(--emerald)" stroke-width="2.6" marker-end="url(#p17-emerald)"/>
    <text x="36" y="${beamY - 10}" fill="var(--emerald)" font-size="11.5" font-weight="700">v = E / B</text>

    <!-- Deflected faint trajectories (v > E/B curves up, v < E/B curves down) -->
    <path d="M 105,${beamY} Q 225,${beamY - 6} 348,${beamY - 46}" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>
    <path d="M 105,${beamY} Q 225,${beamY + 6} 348,${beamY + 46}" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>
    <text x="342" y="${beamY - 50}" text-anchor="end" fill="var(--muted)" font-size="9.5">v &gt; E/B</text>
    <text x="342" y="${beamY + 56}" text-anchor="end" fill="var(--muted)" font-size="9.5">v &lt; E/B</text>

    <!-- Positive charge +q in selector with balanced forces -->
    <line x1="202" y1="${beamY}" x2="202" y2="${beamY - 54}" stroke="var(--violet)" stroke-width="2.4" marker-end="url(#p17-violet)"/>
    <line x1="202" y1="${beamY}" x2="202" y2="${beamY + 54}" stroke="var(--gold)" stroke-width="2.4" marker-end="url(#p17-gold)"/>
    <circle cx="202" cy="${beamY}" r="9" fill="var(--emerald)" stroke="var(--text)" stroke-width="1.4"/>
    <text x="202" y="${beamY + 3.5}" text-anchor="middle" fill="#090d14" font-size="10.5" font-weight="800">+q</text>
    <text x="212" y="${beamY - 42}" fill="var(--violet)" font-size="11" font-weight="700">F_B = Bqv</text>
    <text x="212" y="${beamY + 48}" fill="var(--gold)" font-size="11" font-weight="700">F_E = qE</text>

    <!-- Circular deflection arc in B-only chamber -->
    <path d="M ${slitX},${beamY} A ${R} ${R} 0 0 0 ${arcEndX.toFixed(1)},${arcEndY.toFixed(1)}" fill="none" stroke="var(--emerald)" stroke-width="2.8" marker-end="url(#p17-emerald)"/>
    <!-- Radius dashed line & center -->
    <circle cx="${cX}" cy="${cY}" r="3" fill="var(--muted)"/>
    <line x1="${cX}" y1="${cY}" x2="${mX.toFixed(1)}" y2="${mY.toFixed(1)}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/>
    <line x1="${mX.toFixed(1)}" y1="${mY.toFixed(1)}" x2="${fInX.toFixed(1)}" y2="${fInY.toFixed(1)}" stroke="var(--violet)" stroke-width="2.2" marker-end="url(#p17-violet)"/>
    <circle cx="${mX.toFixed(1)}" cy="${mY.toFixed(1)}" r="5" fill="var(--emerald)"/>
    <text x="${(fInX + 6).toFixed(1)}" y="${(fInY + 14).toFixed(1)}" fill="var(--violet)" font-size="11" font-weight="700">F_B</text>
    <text x="${(cX + 26).toFixed(1)}" y="${(cY + 18).toFixed(1)}" fill="var(--text)" font-size="11" font-weight="700">r = mv / qB</text>

    <!-- Bottom formula bar -->
    <text x="202" y="286" text-anchor="middle" fill="var(--text)" font-size="11.5" font-family="${SVG_MONO}">qE = Bqv  ⇒  v = E/B</text>
    <text x="515" y="266" text-anchor="middle" fill="var(--muted)" font-size="11" font-family="${SVG_MONO}">Bqv = mv² / r</text>
  `;

  return {
    title: 'Crossed E–B Velocity Selector & Magnetic Deflection',
    caption: 'In crossed fields (E downward, B into page ⊗), only charges with v = E/B pass undeflected through the slit. In the B-only chamber, the magnetic force acts centripetally, producing a circular arc of radius r = mv/(qB).',
    svg: svgWrap(680, 300, 'Crossed electric and magnetic field velocity selector and circular magnetic deflection chamber', body),
  };
}

function buildPhys19QuantumWell() {
  // Well boundaries: x = 0 at wx0 = 108, x = L at wx1 = 368 (width = 260)
  const wx0 = 108;
  const wx1 = 368;
  const wL = wx1 - wx0;
  const topY = 34;
  const botY = 264;

  // 3 energy levels spaced proportionally with E1, 4E1, 9E1 (slightly compressed visually so all lobes fit cleanly)
  const levels = [
    { n: 1, y: 234, label: 'E₁', color: 'var(--sky)', amp: 24 },
    { n: 2, y: 162, label: 'E₂ = 4E₁', color: 'var(--emerald)', amp: 24 },
    { n: 3, y: 78, label: 'E₃ = 9E₁', color: 'var(--violet)', amp: 24 },
  ];

  // Right panel: |psi_n(x)|^2 probability densities aligned to same energy levels
  const px0 = 420;
  const px1 = 640;
  const pL = px1 - px0;

  const psiBlocks = levels.map((lv) => {
    const psiPath = samplePath((u) => [wx0 + u * wL, lv.y - lv.amp * Math.sin(lv.n * Math.PI * u)], 0, 1, 90);
    const probPath = samplePath((u) => {
      const s = Math.sin(lv.n * Math.PI * u);
      return [px0 + u * pL, lv.y - lv.amp * 1.15 * s * s];
    }, 0, 1, 90);
    const probFill = `${probPath} L${px1},${lv.y} L${px0},${lv.y} Z`;
    return `
      <!-- Energy baseline left & right -->
      <line x1="${wx0}" y1="${lv.y}" x2="${wx1}" y2="${lv.y}" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1.2"/>
      <line x1="${px0}" y1="${lv.y}" x2="${px1}" y2="${lv.y}" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1.2"/>
      <text x="${wx0 - 12}" y="${lv.y + 4}" text-anchor="end" fill="${lv.color}" font-size="12" font-weight="700">${lv.label}</text>
      <text x="${wx0 - 12}" y="${lv.y + 18}" text-anchor="end" fill="var(--muted)" font-size="10">n = ${lv.n}</text>

      <!-- Wavefunction psi_n -->
      <path d="${psiPath}" fill="none" stroke="${lv.color}" stroke-width="2.5"/>
      <text x="${wx1 + 8}" y="${lv.y + 4}" fill="${lv.color}" font-size="11.5" font-weight="700">ψ_${lv.n}</text>

      <!-- Probability density |psi_n|^2 -->
      <path d="${probFill}" fill="${lv.color}" fill-opacity="0.24"/>
      <path d="${probPath}" fill="none" stroke="${lv.color}" stroke-width="2.2"/>
      <text x="${px1 + 8}" y="${lv.y + 4}" fill="${lv.color}" font-size="11" font-weight="700">|ψ_${lv.n}|²</text>
    `;
  }).join('\n');

  const body = `
    <defs>
      <pattern id="p19-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" stroke="var(--border-strong)" stroke-width="1.5"/>
      </pattern>
    </defs>

    <!-- Panel headers -->
    <text x="238" y="22" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Wavefunctions ψₙ(x) in Infinite Well</text>
    <text x="530" y="22" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Probability Density |ψₙ(x)|²</text>

    <!-- Infinite potential walls -->
    <rect x="${wx0 - 18}" y="${topY}" width="18" height="${botY - topY}" fill="url(#p19-hatch)" opacity="0.6"/>
    <rect x="${wx1}" y="${topY}" width="18" height="${botY - topY}" fill="url(#p19-hatch)" opacity="0.6"/>
    <polyline points="${wx0},${topY} ${wx0},${botY} ${wx1},${botY} ${wx1},${topY}" fill="none" stroke="var(--text)" stroke-width="2.2"/>

    <!-- Right well walls -->
    <polyline points="${px0},${topY} ${px0},${botY} ${px1},${botY} ${px1},${topY}" fill="none" stroke="var(--muted)" stroke-width="1.6"/>

    <!-- Labels for x=0, x=L, V=infinity -->
    <text x="${wx0}" y="${botY + 18}" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">x = 0</text>
    <text x="${wx1}" y="${botY + 18}" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">x = L</text>
    <text x="${px0}" y="${botY + 18}" text-anchor="middle" fill="var(--muted)" font-size="11">0</text>
    <text x="${px1}" y="${botY + 18}" text-anchor="middle" fill="var(--muted)" font-size="11">L</text>
    <text x="${wx0 - 26}" y="52" text-anchor="end" fill="var(--muted)" font-size="10.5">V = ∞</text>
    <text x="${(wx0 + wx1) / 2}" y="${botY - 8}" text-anchor="middle" fill="var(--muted)" font-size="10.5">V(x) = 0</text>

    ${psiBlocks}

    <!-- Bottom formula -->
    <text x="340" y="300" text-anchor="middle" fill="var(--muted)" font-size="11" font-family="${SVG_MONO}">Eₙ = n²h² / (8mL²)  ·  λₙ = 2L / n  ·  nodes = n − 1</text>
  `;

  return {
    title: '1D Infinite Square Well: Energy Levels, ψₙ & |ψₙ|²',
    caption: 'Quantized standing-wave states in a 1D box of width L have energies Eₙ = n²E₁ (E₁, 4E₁, 9E₁), n antinodes in |ψₙ(x)|², and n − 1 interior nodes.',
    svg: svgWrap(680, 310, '1D infinite square well showing energy levels E1, 4E1, 9E1 with wavefunctions and probability density lobes', body),
  };
}

function buildPhys20NuclearBinding() {
  const ox = 66;
  const oy = 250;
  const plotW = 568;
  const plotH = 205;
  const aMax = 250;
  const beMax = 10;

  const toX = (a) => ox + (a / aMax) * plotW;
  const toY = (be) => oy - (be / beMax) * plotH;

  // Real experimental binding energy per nucleon (MeV)
  const data = [
    [2, 1.11],
    [3, 2.83],
    [4, 7.07],   // He-4 spike
    [6, 5.33],   // Li-6 dip
    [7, 5.61],
    [9, 6.46],
    [12, 7.68],  // C-12
    [14, 7.48],
    [16, 7.98],  // O-16
    [20, 8.03],
    [28, 8.45],
    [40, 8.55],
    [56, 8.79],  // Fe-56 peak
    [62, 8.79],
    [84, 8.72],
    [110, 8.58],
    [140, 8.37],
    [175, 8.08],
    [208, 7.87],
    [235, 7.59], // U-235
    [238, 7.57],
  ];

  const curvePath = data
    .map(([a, be], i) => `${i === 0 ? 'M' : 'L'}${toX(a).toFixed(2)},${toY(be).toFixed(2)}`)
    .join(' ');

  const feX = toX(56);
  const feY = toY(8.79);
  const heX = toX(4);
  const heY = toY(7.07);
  const uX = toX(235);
  const uY = toY(7.59);

  const body = `
    <defs>
      ${arrowMarker('p20-axis', 'var(--muted)', 6)}
      ${arrowMarker('p20-emerald', 'var(--emerald)')}
      ${arrowMarker('p20-gold', 'var(--gold)')}
    </defs>

    <!-- Fusion & Fission shaded regions -->
    <rect x="${ox}" y="42" width="${(feX - ox).toFixed(1)}" height="${oy - 42}" fill="var(--emerald)" fill-opacity="0.07"/>
    <rect x="${feX.toFixed(1)}" y="42" width="${(ox + plotW - feX).toFixed(1)}" height="${oy - 42}" fill="var(--gold)" fill-opacity="0.06"/>

    <!-- Region labels & directional arrows toward Fe-56 -->
    <text x="${((ox + feX) / 2 + 12).toFixed(1)}" y="218" text-anchor="middle" fill="var(--emerald)" font-size="12" font-weight="700">FUSION</text>
    <text x="${((ox + feX) / 2 + 12).toFixed(1)}" y="232" text-anchor="middle" fill="var(--muted)" font-size="9.5">light nuclei combine</text>
    <path d="M ${toX(14).toFixed(1)},${toY(3.3).toFixed(1)} Q ${toX(28).toFixed(1)},${toY(6.2).toFixed(1)} ${toX(48).toFixed(1)},${toY(7.6).toFixed(1)}" fill="none" stroke="var(--emerald)" stroke-width="2" marker-end="url(#p20-emerald)"/>

    <text x="${toX(155).toFixed(1)}" y="152" text-anchor="middle" fill="var(--gold)" font-size="12.5" font-weight="700">FISSION</text>
    <text x="${toX(155).toFixed(1)}" y="167" text-anchor="middle" fill="var(--muted)" font-size="10">heavy nuclei split → higher BE/A</text>
    <path d="M ${toX(220).toFixed(1)},${toY(6.6).toFixed(1)} Q ${toX(150).toFixed(1)},${toY(7.6).toFixed(1)} ${toX(84).toFixed(1)},${toY(8.1).toFixed(1)}" fill="none" stroke="var(--gold)" stroke-width="2" marker-end="url(#p20-gold)"/>

    <!-- Grid ticks -->
    ${[2, 4, 6, 8].map((be) => `
      <line x1="${ox}" y1="${toY(be).toFixed(1)}" x2="${ox + plotW}" y2="${toY(be).toFixed(1)}" stroke="var(--border-strong)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.5"/>
      <text x="${ox - 8}" y="${(toY(be) + 4).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="10.5">${be}</text>
    `).join('')}
    ${[50, 100, 150, 200, 250].map((a) => `
      <text x="${toX(a).toFixed(1)}" y="${oy + 17}" text-anchor="middle" fill="var(--muted)" font-size="10.5">${a}</text>
    `).join('')}

    <!-- Axes -->
    <line x1="${ox}" y1="${oy + 10}" x2="${ox}" y2="28" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#p20-axis)"/>
    <line x1="${ox - 10}" y1="${oy}" x2="${ox + plotW + 16}" y2="${oy}" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#p20-axis)"/>
    <text x="${ox + 8}" y="36" fill="var(--text)" font-size="11.5" font-weight="700">Binding Energy per Nucleon (MeV)</text>
    <text x="${ox + plotW + 14}" y="${oy + 34}" text-anchor="end" fill="var(--text)" font-size="11.5" font-weight="700">Nucleon Number A</text>

    <!-- Vertical dashed line at Fe-56 -->
    <line x1="${feX.toFixed(1)}" y1="${feY.toFixed(1)}" x2="${feX.toFixed(1)}" y2="${oy}" stroke="var(--crimson)" stroke-dasharray="4 3" stroke-width="1.3"/>

    <!-- Binding energy curve -->
    <path d="${curvePath}" fill="none" stroke="var(--sky)" stroke-width="2.6" stroke-linejoin="round"/>

    <!-- Highlighted nuclides -->
    <circle cx="${heX.toFixed(1)}" cy="${heY.toFixed(1)}" r="4.2" fill="var(--emerald)"/>
    <text x="${(heX + 12).toFixed(1)}" y="${(heY - 8).toFixed(1)}" fill="var(--emerald)" font-size="11.5" font-weight="700">⁴He spike (7.1 MeV)</text>

    <circle cx="${feX.toFixed(1)}" cy="${feY.toFixed(1)}" r="4.8" fill="var(--crimson)"/>
    <text x="${(feX + 10).toFixed(1)}" y="${(feY - 12).toFixed(1)}" fill="var(--crimson)" font-size="12" font-weight="700">⁵⁶Fe Peak (≈ 8.8 MeV)</text>

    <circle cx="${uX.toFixed(1)}" cy="${uY.toFixed(1)}" r="4.2" fill="var(--gold)"/>
    <text x="${(uX - 4).toFixed(1)}" y="${(uY - 12).toFixed(1)}" text-anchor="middle" fill="var(--gold)" font-size="11.5" font-weight="700">²³⁵U (7.6)</text>
  `;

  return {
    title: 'Binding Energy per Nucleon vs Nucleon Number A',
    caption: 'Nuclear stability peaks at ⁵⁶Fe (~8.8 MeV/nucleon), with a sharp local spike at ⁴He. Both fusion of light nuclei and fission of heavy nuclei move products toward higher binding energy per nucleon, releasing energy.',
    svg: svgWrap(680, 300, 'Binding energy per nucleon versus nucleon number A curve showing He-4 spike, Fe-56 peak, fusion region, and fission region', body),
  };
}

/* ============================================================================
 * H2 MATH (9758) & FURTHER MATH (9649) DIAGRAMS — 5 DIAGRAMS
 * ========================================================================== */

function buildMathFuncGraphs() {
  // Left panel: Strictly increasing f(x) = 0.5 x^2 (x >= 0) and f^-1(x) = sqrt(2x)
  // Intersections ONLY on y = x at (0,0) and (2,2)
  const lOx = 68;
  const lOy = 244;
  const lScale = 76; // 1 unit = 76px, range [0, 2.7]
  const lX = (x) => lOx + x * lScale;
  const lY = (y) => lOy - y * lScale;

  const incF = samplePath((x) => [lX(x), lY(0.5 * x * x)], 0, 2.35, 60);
  const incInv = samplePath((x) => [lX(x), lY(Math.sqrt(2 * x))], 0, 2.6, 60);

  // Right panel: Strictly decreasing f(x) = 1 - x^3 and f^-1(x) = cbrt(1 - x)
  // Intersections at (0.6823, 0.6823) on y = x AND (0, 1), (1, 0) OFF y = x!
  const rOx = 468;
  const rOy = 178;
  const rScale = 78; // range x, y in [-0.7, 1.7]
  const rX = (x) => rOx + x * rScale;
  const rY = (y) => rOy - y * rScale;

  const decF = samplePath((x) => [rX(x), rY(1 - x * x * x)], -0.78, 1.19, 80);
  const decInv = samplePath((x) => {
    const d = 1 - x;
    return [rX(x), rY(Math.sign(d) * Math.cbrt(Math.abs(d)))];
  }, -0.7, 1.48, 80);

  const pFix = 0.6823;

  const body = `
    <defs>
      ${arrowMarker('m01-axis', 'var(--muted)', 6)}
    </defs>

    <!-- Panel headers & divider -->
    <text x="170" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Strictly Increasing: Only on y = x</text>
    <text x="515" y="22" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Strictly Decreasing: f(x) = 1 − x³</text>
    <line x1="340" y1="14" x2="340" y2="286" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- LEFT PANEL -->
    <line x1="${lOx}" y1="${lOy + 14}" x2="${lOx}" y2="42" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#m01-axis)"/>
    <line x1="${lOx - 14}" y1="${lOy}" x2="${lOx + 225}" y2="${lOy}" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#m01-axis)"/>
    <text x="${lOx - 8}" y="50" text-anchor="end" fill="var(--text)" font-size="11.5" font-weight="700">y</text>
    <text x="${lOx + 225}" y="${lOy + 16}" text-anchor="end" fill="var(--text)" font-size="11.5" font-weight="700">x</text>

    <!-- y = x line -->
    <line x1="${lX(0)}" y1="${lY(0)}" x2="${lX(2.55).toFixed(1)}" y2="${lY(2.55).toFixed(1)}" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="5 4"/>
    <text x="${lX(2.52).toFixed(1)}" y="${(lY(2.55) - 4).toFixed(1)}" fill="var(--muted)" font-size="10.5" font-style="italic">y = x</text>

    <!-- f and f^-1 -->
    <path d="${incF}" fill="none" stroke="var(--sky)" stroke-width="2.5"/>
    <path d="${incInv}" fill="none" stroke="var(--emerald)" stroke-width="2.5"/>

    <!-- Intersections on y = x -->
    <circle cx="${lX(0)}" cy="${lY(0)}" r="4.5" fill="var(--gold)"/>
    <circle cx="${lX(2)}" cy="${lY(2)}" r="4.5" fill="var(--gold)"/>
    <text x="${lX(2) + 8}" y="${lY(2) + 14}" fill="var(--gold)" font-size="11" font-weight="700">(2, 2)</text>
    <text x="${lX(1.35).toFixed(1)}" y="${(lY(0.55)).toFixed(1)}" fill="var(--sky)" font-size="11.5" font-weight="700">y = f(x)</text>
    <text x="${lX(0.52).toFixed(1)}" y="${(lY(1.65)).toFixed(1)}" fill="var(--emerald)" font-size="11.5" font-weight="700">y = f⁻¹(x)</text>
    <text x="170" y="284" text-anchor="middle" fill="var(--muted)" font-size="10.5">f(x) = f⁻¹(x) ⇔ f(x) = x</text>

    <!-- RIGHT PANEL -->
    <line x1="${rOx}" y1="262" x2="${rOx}" y2="42" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#m01-axis)"/>
    <line x1="372" y1="${rOy}" x2="646" y2="${rOy}" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#m01-axis)"/>
    <text x="${rOx - 8}" y="50" text-anchor="end" fill="var(--text)" font-size="11.5" font-weight="700">y</text>
    <text x="646" y="${rOy + 16}" text-anchor="end" fill="var(--text)" font-size="11.5" font-weight="700">x</text>

    <!-- y = x line -->
    <line x1="${rX(-0.9).toFixed(1)}" y1="${rY(-0.9).toFixed(1)}" x2="${rX(1.6).toFixed(1)}" y2="${rY(1.6).toFixed(1)}" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="5 4"/>
    <text x="${rX(1.52).toFixed(1)}" y="${(rY(1.55) - 6).toFixed(1)}" fill="var(--muted)" font-size="10.5" font-style="italic">y = x</text>

    <!-- f and f^-1 -->
    <path d="${decF}" fill="none" stroke="var(--sky)" stroke-width="2.5"/>
    <path d="${decInv}" fill="none" stroke="var(--emerald)" stroke-width="2.5"/>

    <!-- Intersections: 1 on y=x (gold), 2 OFF y=x (crimson) -->
    <circle cx="${rX(pFix).toFixed(1)}" cy="${rY(pFix).toFixed(1)}" r="4.5" fill="var(--gold)"/>
    <circle cx="${rX(0)}" cy="${rY(1)}" r="5" fill="var(--crimson)"/>
    <circle cx="${rX(1)}" cy="${rY(0)}" r="5" fill="var(--crimson)"/>

    <text x="${rX(0) - 38}" y="${rY(1) - 6}" fill="var(--crimson)" font-size="11.5" font-weight="700">(0, 1)</text>
    <text x="${rX(1) + 6}" y="${rY(0) + 18}" fill="var(--crimson)" font-size="11.5" font-weight="700">(1, 0)</text>
    <text x="${(rX(pFix) + 8).toFixed(1)}" y="${(rY(pFix) - 6).toFixed(1)}" fill="var(--gold)" font-size="10.5" font-weight="700">on y = x</text>

    <text x="${rX(-0.72).toFixed(1)}" y="${rY(1.32).toFixed(1)}" fill="var(--sky)" font-size="11" font-weight="700">f(x)</text>
    <text x="${rX(1.26).toFixed(1)}" y="${rY(-0.56).toFixed(1)}" fill="var(--emerald)" font-size="11" font-weight="700">f⁻¹(x)</text>
    <text x="515" y="284" text-anchor="middle" fill="var(--crimson)" font-size="10.5" font-weight="700">Off-diagonal solutions exist when f decreases!</text>
  `;

  return {
    title: 'Intersections of f(x) = f⁻¹(x): Increasing vs Decreasing',
    caption: 'A strictly increasing function intersects its inverse only along y = x. A strictly decreasing function such as f(x) = 1 − x³ can also intersect off y = x at symmetric pairs like (0, 1) and (1, 0).',
    svg: svgWrap(680, 300, 'Side-by-side comparison of f(x) equals f inverse of x for strictly increasing versus strictly decreasing functions', body),
  };
}

function buildMathNormalRule() {
  const ox = 340;
  const base = 216;
  const zScale = 82; // 1 sigma = 82px
  const yScale = 405; // peak height ~ 161px

  const toX = (z) => ox + z * zScale;
  const toY = (z) => base - normalPdf(z) * yScale;

  const bandPath = (z1, z2) => {
    const p = samplePath((z) => [toX(z), toY(z)], z1, z2, 48);
    return `${p} L${toX(z2).toFixed(2)},${base} L${toX(z1).toFixed(2)},${base} Z`;
  };

  const fullCurve = samplePath((z) => [toX(z), toY(z)], -3.55, 3.55, 130);

  const ticks = [
    [-3, 'μ−3σ'],
    [-2, 'μ−2σ'],
    [-1, 'μ−σ'],
    [0, 'μ'],
    [1, 'μ+σ'],
    [2, 'μ+2σ'],
    [3, 'μ+3σ'],
  ];

  const body = `
    <defs>
      ${arrowMarker('m02-sky', 'var(--sky)', 6)}
      ${arrowMarker('m02-emerald', 'var(--emerald)', 6)}
      ${arrowMarker('m02-violet', 'var(--violet)', 6)}
    </defs>

    <!-- Shaded empirical bands -->
    <path d="${bandPath(-3, -2)}" fill="var(--violet)" fill-opacity="0.24"/>
    <path d="${bandPath(2, 3)}" fill="var(--violet)" fill-opacity="0.24"/>
    <path d="${bandPath(-2, -1)}" fill="var(--emerald)" fill-opacity="0.24"/>
    <path d="${bandPath(1, 2)}" fill="var(--emerald)" fill-opacity="0.24"/>
    <path d="${bandPath(-1, 1)}" fill="var(--sky)" fill-opacity="0.26"/>

    <!-- Vertical sigma guides -->
    ${[-3, -2, -1, 0, 1, 2, 3].map((z) => `
      <line x1="${toX(z).toFixed(1)}" y1="${toY(z).toFixed(1)}" x2="${toX(z).toFixed(1)}" y2="${base}" stroke="${z === 0 ? 'var(--text)' : 'var(--border-strong)'}" stroke-width="${z === 0 ? 1.5 : 1.1}" stroke-dasharray="${z === 0 ? '4 3' : '3 3'}"/>
    `).join('')}

    <!-- Bell curve & axis -->
    <path d="${fullCurve}" fill="none" stroke="var(--text)" stroke-width="2.5"/>
    <line x1="42" y1="${base}" x2="638" y2="${base}" stroke="var(--muted)" stroke-width="1.6"/>

    <!-- Axis tick labels -->
    ${ticks.map(([z, lbl]) => `
      <text x="${toX(z).toFixed(1)}" y="${base + 16}" text-anchor="middle" fill="${z === 0 ? 'var(--text)' : 'var(--muted)'}" font-size="11" font-weight="${z === 0 ? '700' : '600'}">${lbl}</text>
    `).join('')}

    <!-- Sub-band percentages -->
    <text x="${toX(-0.5).toFixed(1)}" y="${base - 52}" text-anchor="middle" fill="var(--sky)" font-size="11.5" font-weight="700">34.1%</text>
    <text x="${toX(0.5).toFixed(1)}" y="${base - 52}" text-anchor="middle" fill="var(--sky)" font-size="11.5" font-weight="700">34.1%</text>
    <text x="${toX(-1.45).toFixed(1)}" y="${base - 18}" text-anchor="middle" fill="var(--emerald)" font-size="10.5" font-weight="700">13.6%</text>
    <text x="${toX(1.45).toFixed(1)}" y="${base - 18}" text-anchor="middle" fill="var(--emerald)" font-size="10.5" font-weight="700">13.6%</text>
    <text x="${toX(-2.4).toFixed(1)}" y="${base - 10}" text-anchor="middle" fill="var(--violet)" font-size="9.5" font-weight="700">2.1%</text>
    <text x="${toX(2.4).toFixed(1)}" y="${base - 10}" text-anchor="middle" fill="var(--violet)" font-size="9.5" font-weight="700">2.1%</text>

    <!-- 68% / 95% / 99.7% interval brackets below -->
    <line x1="${toX(-1) + 4}" y1="248" x2="${toX(1) - 4}" y2="248" stroke="var(--sky)" stroke-width="2" marker-start="url(#m02-sky)" marker-end="url(#m02-sky)"/>
    <rect x="298" y="239" width="84" height="17" rx="4" fill="var(--bg, #090d14)"/>
    <text x="340" y="251" text-anchor="middle" fill="var(--sky)" font-size="11.5" font-weight="700">68% (±σ)</text>

    <line x1="${toX(-2) + 4}" y1="270" x2="${toX(2) - 4}" y2="270" stroke="var(--emerald)" stroke-width="2" marker-start="url(#m02-emerald)" marker-end="url(#m02-emerald)"/>
    <rect x="294" y="261" width="92" height="17" rx="4" fill="var(--bg, #090d14)"/>
    <text x="340" y="273" text-anchor="middle" fill="var(--emerald)" font-size="11.5" font-weight="700">95% (±2σ)</text>

    <line x1="${toX(-3) + 4}" y1="291" x2="${toX(3) - 4}" y2="291" stroke="var(--violet)" stroke-width="2" marker-start="url(#m02-violet)" marker-end="url(#m02-violet)"/>
    <rect x="288" y="282" width="104" height="17" rx="4" fill="var(--bg, #090d14)"/>
    <text x="340" y="294" text-anchor="middle" fill="var(--violet)" font-size="11.5" font-weight="700">99.7% (±3σ)</text>

    <!-- Title inside top -->
    <text x="340" y="28" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Normal Distribution N(μ, σ²) — 68–95–99.7 Rule</text>
  `;

  return {
    title: 'Standard Normal Distribution & 68–95–99.7 Rule',
    caption: 'For X ~ N(μ, σ²), 68% of observations lie within μ ± σ, 95% within μ ± 2σ, and 99.7% within μ ± 3σ.',
    svg: svgWrap(680, 304, 'Normal distribution bell curve showing 68 percent, 95 percent, and 99.7 percent intervals', body),
  };
}

function buildMathHypTest() {
  const base = 228;
  const yScale = 375;
  const zScale = 44;

  function panel(cx, isTwoTail) {
    const toX = (z) => cx + z * zScale;
    const toY = (z) => base - normalPdf(z) * yScale;
    const curve = samplePath((z) => [toX(z), toY(z)], -3.3, 3.3, 100);
    const tail = (z1, z2) => {
      const p = samplePath((z) => [toX(z), toY(z)], z1, z2, 40);
      return `${p} L${toX(z2).toFixed(2)},${base} L${toX(z1).toFixed(2)},${base} Z`;
    };

    if (isTwoTail) {
      const zc = 1.96;
      return `
        <text x="${cx}" y="24" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Two-Tail Test (H₁: μ ≠ μ₀)</text>
        <path d="${tail(-3.3, -zc)}" fill="var(--crimson)" fill-opacity="0.34"/>
        <path d="${tail(zc, 3.3)}" fill="var(--crimson)" fill-opacity="0.34"/>
        <path d="${tail(-zc, zc)}" fill="var(--sky)" fill-opacity="0.10"/>
        <line x1="${toX(-zc).toFixed(1)}" y1="${toY(-zc).toFixed(1)}" x2="${toX(-zc).toFixed(1)}" y2="${base}" stroke="var(--crimson)" stroke-width="1.6"/>
        <line x1="${toX(zc).toFixed(1)}" y1="${toY(zc).toFixed(1)}" x2="${toX(zc).toFixed(1)}" y2="${base}" stroke="var(--crimson)" stroke-width="1.6"/>
        <line x1="${cx}" y1="${toY(0).toFixed(1)}" x2="${cx}" y2="${base}" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1.1"/>
        <path d="${curve}" fill="none" stroke="var(--text)" stroke-width="2.3"/>
        <line x1="${cx - 150}" y1="${base}" x2="${cx + 150}" y2="${base}" stroke="var(--muted)" stroke-width="1.5"/>

        <text x="${cx}" y="${base - 52}" text-anchor="middle" fill="var(--sky)" font-size="11.5" font-weight="700">Do not reject H₀</text>
        <text x="${cx}" y="${base - 36}" text-anchor="middle" fill="var(--muted)" font-size="10.5">Area = 1 − α</text>

        <text x="${toX(-2.55).toFixed(1)}" y="${base - 36}" text-anchor="middle" fill="var(--crimson)" font-size="11" font-weight="700">α/2</text>
        <line x1="${toX(-2.55).toFixed(1)}" y1="${base - 30}" x2="${toX(-2.3).toFixed(1)}" y2="${base - 6}" stroke="var(--crimson)" stroke-width="1.1"/>
        <text x="${toX(2.55).toFixed(1)}" y="${base - 36}" text-anchor="middle" fill="var(--crimson)" font-size="11" font-weight="700">α/2</text>
        <line x1="${toX(2.55).toFixed(1)}" y1="${base - 30}" x2="${toX(2.3).toFixed(1)}" y2="${base - 6}" stroke="var(--crimson)" stroke-width="1.1"/>

        <text x="${toX(-zc).toFixed(1)}" y="${base + 18}" text-anchor="middle" fill="var(--crimson)" font-size="11" font-weight="700">−z_{α/2}</text>
        <text x="${cx}" y="${base + 18}" text-anchor="middle" fill="var(--muted)" font-size="11">0</text>
        <text x="${toX(zc).toFixed(1)}" y="${base + 18}" text-anchor="middle" fill="var(--crimson)" font-size="11" font-weight="700">+z_{α/2}</text>
        <text x="${cx}" y="276" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-family="${SVG_MONO}">Reject H₀ if |z| &gt; z_{α/2} (e.g. 1.96 at 5%)</text>
      `;
    }

    const zc = 1.645;
    return `
      <text x="${cx}" y="24" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">One-Tail Test (H₁: μ &gt; μ₀)</text>
      <path d="${tail(zc, 3.3)}" fill="var(--crimson)" fill-opacity="0.34"/>
      <path d="${tail(-3.3, zc)}" fill="var(--emerald)" fill-opacity="0.10"/>
      <line x1="${toX(zc).toFixed(1)}" y1="${toY(zc).toFixed(1)}" x2="${toX(zc).toFixed(1)}" y2="${base}" stroke="var(--crimson)" stroke-width="1.6"/>
      <line x1="${cx}" y1="${toY(0).toFixed(1)}" x2="${cx}" y2="${base}" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1.1"/>
      <path d="${curve}" fill="none" stroke="var(--text)" stroke-width="2.3"/>
      <line x1="${cx - 150}" y1="${base}" x2="${cx + 150}" y2="${base}" stroke="var(--muted)" stroke-width="1.5"/>

      <text x="${cx - 14}" y="${base - 52}" text-anchor="middle" fill="var(--emerald)" font-size="11.5" font-weight="700">Do not reject H₀</text>
      <text x="${cx - 14}" y="${base - 36}" text-anchor="middle" fill="var(--muted)" font-size="10.5">Area = 1 − α</text>

      <text x="${toX(2.45).toFixed(1)}" y="${base - 46}" text-anchor="middle" fill="var(--crimson)" font-size="11.5" font-weight="700">Reject H₀ (α)</text>
      <line x1="${toX(2.38).toFixed(1)}" y1="${base - 39}" x2="${toX(2.12).toFixed(1)}" y2="${base - 9}" stroke="var(--crimson)" stroke-width="1.1"/>

      <text x="${cx}" y="${base + 18}" text-anchor="middle" fill="var(--muted)" font-size="11">0</text>
      <text x="${toX(zc).toFixed(1)}" y="${base + 18}" text-anchor="middle" fill="var(--crimson)" font-size="11" font-weight="700">+z_α</text>
      <text x="${cx}" y="276" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-family="${SVG_MONO}">Reject H₀ if z &gt; z_α (e.g. 1.645 at 5%)</text>
    `;
  }

  const body = `
    <line x1="340" y1="14" x2="340" y2="286" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>
    ${panel(170, true)}
    ${panel(510, false)}
  `;

  return {
    title: 'Hypothesis Testing: Two-Tail vs One-Tail Critical Regions',
    caption: 'A two-tail test splits the significance level α equally into α/2 in each tail, whereas a one-tail test places the entire rejection area α in a single tail.',
    svg: svgWrap(680, 300, 'Comparison of two-tail and one-tail z-test critical rejection regions', body),
  };
}

function buildMathPolarCurves() {
  // Left panel: Cardioid r = a(1 + cos theta), pole at (128, 162), a = 62 -> max r = 124
  const cOx = 128;
  const cOy = 162;
  const aCard = 64;
  const cardPath = samplePath((th) => {
    const r = aCard * (1 + Math.cos(th));
    return [cOx + r * Math.cos(th), cOy - r * Math.sin(th)];
  }, 0, 2 * Math.PI, 140, true);

  // Right panel: Lemniscate r^2 = a^2 cos(2 theta), pole at (510, 162), a = 112
  const lOx = 510;
  const lOy = 162;
  const aLem = 112;
  const lemRight = samplePath((th) => {
    const c = Math.cos(2 * th);
    const r = c > 0 ? aLem * Math.sqrt(c) : 0;
    return [lOx + r * Math.cos(th), lOy - r * Math.sin(th)];
  }, -Math.PI / 4, Math.PI / 4, 80, true);
  const lemLeft = samplePath((th) => {
    const c = Math.cos(2 * th);
    const r = c > 0 ? aLem * Math.sqrt(c) : 0;
    return [lOx + r * Math.cos(th), lOy - r * Math.sin(th)];
  }, (3 * Math.PI) / 4, (5 * Math.PI) / 4, 80, true);

  function polarGrid(ox, oy, radii) {
    const circles = radii
      .map((r) => `<circle cx="${ox}" cy="${oy}" r="${r}" fill="none" stroke="var(--border-strong)" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.7"/>`)
      .join('');
    const maxR = Math.max(...radii) + 12;
    return `
      ${circles}
      <line x1="${ox - maxR * 0.65}" y1="${oy}" x2="${ox + maxR}" y2="${oy}" stroke="var(--muted)" stroke-width="1.3"/>
      <line x1="${ox}" y1="${oy - maxR * 0.85}" x2="${ox}" y2="${oy + maxR * 0.85}" stroke="var(--muted)" stroke-width="1.3"/>
      <text x="${ox + maxR + 4}" y="${oy + 4}" fill="var(--muted)" font-size="10">θ = 0</text>
      <text x="${ox + 5}" y="${oy - maxR * 0.85 + 6}" fill="var(--muted)" font-size="10">π/2</text>
    `;
  }

  const body = `
    <line x1="340" y1="14" x2="340" y2="286" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- LEFT: Cardioid -->
    <text x="170" y="24" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Cardioid: r = a(1 + cos θ)</text>
    ${polarGrid(cOx, cOy, [aCard, 2 * aCard])}
    <path d="${cardPath}" fill="var(--sky)" fill-opacity="0.16" stroke="var(--sky)" stroke-width="2.6"/>

    <circle cx="${cOx}" cy="${cOy}" r="4" fill="var(--crimson)"/>
    <text x="${cOx - 10}" y="${cOy - 10}" text-anchor="end" fill="var(--crimson)" font-size="10.5" font-weight="700">Cusp (0, π)</text>

    <circle cx="${cOx + 2 * aCard}" cy="${cOy}" r="4" fill="var(--sky)"/>
    <text x="${cOx + 2 * aCard + 4}" y="${cOy - 10}" fill="var(--sky)" font-size="10.5" font-weight="700">(2a, 0)</text>

    <circle cx="${cOx}" cy="${cOy - aCard}" r="3.5" fill="var(--sky)"/>
    <text x="${cOx + 8}" y="${cOy - aCard - 4}" fill="var(--text)" font-size="10.5">(a, π/2)</text>

    <!-- RIGHT: Lemniscate -->
    <text x="510" y="24" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Lemniscate: r² = a² cos 2θ</text>
    <circle cx="${lOx}" cy="${lOy}" r="${aLem}" fill="none" stroke="var(--border-strong)" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.7"/>
    <circle cx="${lOx}" cy="${lOy}" r="${aLem / 2}" fill="none" stroke="var(--border-strong)" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.7"/>
    <line x1="${lOx - aLem - 16}" y1="${lOy}" x2="${lOx + aLem + 16}" y2="${lOy}" stroke="var(--muted)" stroke-width="1.3"/>
    <line x1="${lOx}" y1="${lOy - aLem + 10}" x2="${lOx}" y2="${lOy + aLem - 10}" stroke="var(--muted)" stroke-width="1.3"/>

    <!-- Tangent lines at +/- pi/4 -->
    <line x1="${lOx - 86}" y1="${lOy - 86}" x2="${lOx + 86}" y2="${lOy + 86}" stroke="var(--gold)" stroke-width="1.3" stroke-dasharray="4 3"/>
    <line x1="${lOx - 86}" y1="${lOy + 86}" x2="${lOx + 86}" y2="${lOy - 86}" stroke="var(--gold)" stroke-width="1.3" stroke-dasharray="4 3"/>
    <text x="${lOx + 88}" y="${lOy - 82}" fill="var(--gold)" font-size="10">θ = π/4</text>
    <text x="${lOx + 88}" y="${lOy + 90}" fill="var(--gold)" font-size="10">θ = −π/4</text>

    <path d="${lemRight}" fill="var(--violet)" fill-opacity="0.20" stroke="var(--violet)" stroke-width="2.6"/>
    <path d="${lemLeft}" fill="var(--violet)" fill-opacity="0.20" stroke="var(--violet)" stroke-width="2.6"/>

    <circle cx="${lOx + aLem}" cy="${lOy}" r="4" fill="var(--violet)"/>
    <circle cx="${lOx - aLem}" cy="${lOy}" r="4" fill="var(--violet)"/>
    <text x="${lOx + aLem}" y="${lOy - 10}" text-anchor="middle" fill="var(--violet)" font-size="10.5" font-weight="700">(a, 0)</text>
    <text x="${lOx - aLem}" y="${lOy - 10}" text-anchor="middle" fill="var(--violet)" font-size="10.5" font-weight="700">(a, π)</text>
    <text x="${lOx}" y="286" text-anchor="middle" fill="var(--muted)" font-size="10.5">Defined only where cos 2θ ≥ 0</text>
  `;

  return {
    title: 'Polar Curves: Cardioid & Lemniscate of Bernoulli',
    caption: 'Left: Cardioid r = a(1 + cos θ) with cusp at the pole and max distance 2a at θ = 0. Right: Lemniscate r² = a² cos 2θ with pole tangents θ = ±π/4.',
    svg: svgWrap(680, 300, 'Polar plots of a cardioid and a lemniscate of Bernoulli', body),
  };
}

function buildMathMvcContours() {
  // Left panel: Local Minimum (concentric ellipses) centered at (170, 158)
  const lCx = 170;
  const lCy = 158;
  const ellipses = [
    { rx: 24, ry: 17, op: 0.95, lbl: 'c₁' },
    { rx: 48, ry: 34, op: 0.78, lbl: 'c₂' },
    { rx: 74, ry: 52, op: 0.62, lbl: 'c₃' },
    { rx: 100, ry: 70, op: 0.48, lbl: 'c₄' },
  ];

  // Right panel: Saddle point f(x, y) = x^2 - y^2 centered at (510, 158)
  const rCx = 510;
  const rCy = 158;
  const sLim = 92;

  // Generate hyperbolic branches clipped nicely within [-sLim, sLim]
  function hypBranch(c, isHorizontal, sign) {
    // If horizontal: x = sign * sqrt(y^2 + c), y in [-yMax, yMax]
    // If vertical: y = sign * sqrt(x^2 + c), x in [-xMax, xMax]
    const maxParam = Math.sqrt(Math.max(0, sLim * sLim - c));
    return samplePath((t) => {
      if (isHorizontal) {
        const x = sign * Math.sqrt(t * t + c);
        return [rCx + x, rCy - t];
      }
      const y = sign * Math.sqrt(t * t + c);
      return [rCx + t, rCy - y];
    }, -maxParam, maxParam, 50);
  }

  const levelsC = [550, 1600, 3200];
  const posContours = levelsC
    .map((c) => `
      <path d="${hypBranch(c, true, 1)}" fill="none" stroke="var(--emerald)" stroke-width="1.9" opacity="0.85"/>
      <path d="${hypBranch(c, true, -1)}" fill="none" stroke="var(--emerald)" stroke-width="1.9" opacity="0.85"/>
    `)
    .join('');
  const negContours = levelsC
    .map((c) => `
      <path d="${hypBranch(c, false, 1)}" fill="none" stroke="var(--crimson)" stroke-width="1.9" opacity="0.85"/>
      <path d="${hypBranch(c, false, -1)}" fill="none" stroke="var(--crimson)" stroke-width="1.9" opacity="0.85"/>
    `)
    .join('');

  const body = `
    <defs>
      ${arrowMarker('m05-emerald', 'var(--emerald)', 6)}
      ${arrowMarker('m05-crimson', 'var(--crimson)', 6)}
      ${arrowMarker('m05-sky', 'var(--sky)', 6)}
      <clipPath id="m05-saddle-clip">
        <rect x="${rCx - sLim}" y="${rCy - sLim}" width="${2 * sLim}" height="${2 * sLim}" rx="6"/>
      </clipPath>
    </defs>

    <line x1="340" y1="14" x2="340" y2="286" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1"/>

    <!-- LEFT PANEL: Local Minimum -->
    <text x="${lCx}" y="24" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Local Minimum (det H &gt; 0, f_xx &gt; 0)</text>
    <rect x="${lCx - 115}" y="${lCy - 92}" width="230" height="184" rx="8" fill="var(--sky)" fill-opacity="0.04" stroke="var(--border-strong)" stroke-width="1"/>

    <!-- Axes -->
    <line x1="${lCx - 112}" y1="${lCy}" x2="${lCx + 112}" y2="${lCy}" stroke="var(--border-strong)" stroke-width="1"/>
    <line x1="${lCx}" y1="${lCy - 88}" x2="${lCx}" y2="${lCy + 88}" stroke="var(--border-strong)" stroke-width="1"/>

    <!-- Concentric ellipses (slightly rotated for generality) -->
    <g transform="rotate(-16 ${lCx} ${lCy})">
      ${ellipses.map((e) => `<ellipse cx="${lCx}" cy="${lCy}" rx="${e.rx}" ry="${e.ry}" fill="none" stroke="var(--sky)" stroke-width="2" opacity="${e.op}"/>`).join('')}
    </g>

    <!-- Gradient ∇f outward arrows -->
    <line x1="${lCx + 28}" y1="${lCy - 12}" x2="${lCx + 68}" y2="${lCy - 28}" stroke="var(--emerald)" stroke-width="2.2" marker-end="url(#m05-emerald)"/>
    <line x1="${lCx - 28}" y1="${lCy + 12}" x2="${lCx - 68}" y2="${lCy + 28}" stroke="var(--emerald)" stroke-width="2.2" marker-end="url(#m05-emerald)"/>
    <text x="${lCx + 72}" y="${lCy - 30}" fill="var(--emerald)" font-size="11" font-weight="700">∇f</text>

    <circle cx="${lCx}" cy="${lCy}" r="4.5" fill="var(--gold)"/>
    <text x="${lCx + 8}" y="${lCy + 16}" fill="var(--gold)" font-size="11" font-weight="700">Min</text>
    <text x="${lCx}" y="276" text-anchor="middle" fill="var(--muted)" font-size="10.5">Closed elliptical contours (c₁ &lt; c₂ &lt; c₃ &lt; c₄)</text>

    <!-- RIGHT PANEL: Saddle Point -->
    <text x="${rCx}" y="24" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Saddle Point (det H &lt; 0)</text>
    <rect x="${rCx - sLim}" y="${rCy - sLim}" width="${2 * sLim}" height="${2 * sLim}" rx="8" fill="var(--violet)" fill-opacity="0.04" stroke="var(--border-strong)" stroke-width="1"/>

    <g clip-path="url(#m05-saddle-clip)">
      <!-- Level c = 0 asymptotes y = +/- x -->
      <line x1="${rCx - sLim}" y1="${rCy - sLim}" x2="${rCx + sLim}" y2="${rCy + sLim}" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3"/>
      <line x1="${rCx - sLim}" y1="${rCy + sLim}" x2="${rCx + sLim}" y2="${rCy - sLim}" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3"/>
      ${posContours}
      ${negContours}
    </g>

    <!-- Steepest ascent (emerald, +/- x) and descent (crimson, +/- y) arrows -->
    <line x1="${rCx + 14}" y1="${rCy}" x2="${rCx + 64}" y2="${rCy}" stroke="var(--emerald)" stroke-width="2.4" marker-end="url(#m05-emerald)"/>
    <line x1="${rCx - 14}" y1="${rCy}" x2="${rCx - 64}" y2="${rCy}" stroke="var(--emerald)" stroke-width="2.4" marker-end="url(#m05-emerald)"/>
    <line x1="${rCx}" y1="${rCy - 14}" x2="${rCx}" y2="${rCy - 64}" stroke="var(--crimson)" stroke-width="2.4" marker-end="url(#m05-crimson)"/>
    <line x1="${rCx}" y1="${rCy + 14}" x2="${rCx}" y2="${rCy + 64}" stroke="var(--crimson)" stroke-width="2.4" marker-end="url(#m05-crimson)"/>

    <circle cx="${rCx}" cy="${rCy}" r="4.5" fill="var(--gold)"/>
    <text x="${rCx + 70}" y="${rCy - 8}" fill="var(--emerald)" font-size="10.5" font-weight="700">+Ascent</text>
    <text x="${rCx + 8}" y="${rCy - 68}" fill="var(--crimson)" font-size="10.5" font-weight="700">−Descent</text>
    <text x="${rCx}" y="276" text-anchor="middle" fill="var(--muted)" font-size="10.5">Hyperbolic contours: f(x, y) = x² − y²</text>
  `;

  return {
    title: '2D Contour Plots: Local Minimum vs Saddle Point',
    caption: 'A local minimum (det H > 0, f_xx > 0) produces concentric elliptical contours with gradient ∇f pointing outward; a saddle point (det H < 0) produces hyperbolic contours with orthogonal ascent and descent directions.',
    svg: svgWrap(680, 300, '2D contour plots comparing a local minimum with concentric ellipses and a saddle point with hyperbolic contours', body),
  };
}

/* ============================================================================
 * PUBLIC EXPORTS
 * ========================================================================== */

const PHYSICS_BUILDERS = {
  'phys-9478-02': buildPhys02InclinedPlane,
  'phys-9478-05': buildPhys05Projectile,
  'phys-9478-08': buildPhys08GravFields,
  'phys-9478-09': buildPhys09Resonance,
  'phys-9478-11': buildPhys11Superposition,
  'phys-9478-13': buildPhys13Thermo,
  'phys-9478-16': buildPhys16Circuits,
  'phys-9478-17': buildPhys17VelocitySelector,
  'phys-9478-19': buildPhys19QuantumWell,
  'phys-9478-20': buildPhys20NuclearBinding,
};

const MATH_BUILDERS = {
  'h2-9758-func-graphs': buildMathFuncGraphs,
  'h2-9758-6-3-normal': buildMathNormalRule,
  'h2-9758-6-5-hyptest': buildMathHypTest,
  'fm-9649-complex-polar': buildMathPolarCurves,
  'fm-9649-mvc': buildMathMvcContours,
};

import { EXTRA_MATH_DIAGRAMS, EXTRA_PHYSICS_DIAGRAMS } from './svg-diagrams-extra.js';

export function getPhysicsDiagramSvg(topicId) {
  const fn = PHYSICS_BUILDERS[topicId];
  return fn ? fn() : null;
}

export function getMathDiagramSvg(moduleId) {
  const fn = MATH_BUILDERS[moduleId];
  return fn ? fn() : null;
}

export function getPhysicsDiagramsForTopic(topicId) {
  const out = [];
  const base = getPhysicsDiagramSvg(topicId);
  if (base) out.push(base);
  const extra = EXTRA_PHYSICS_DIAGRAMS[topicId];
  if (Array.isArray(extra)) out.push(...extra);
  return out;
}

export function getMathDiagramsForModule(moduleId) {
  const out = [];
  const base = getMathDiagramSvg(moduleId);
  if (base) out.push(base);
  const extra = EXTRA_MATH_DIAGRAMS[moduleId];
  if (Array.isArray(extra)) out.push(...extra);
  return out;
}
