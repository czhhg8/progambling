// Interactive Quantitative Labs embedded directly inside Curriculum lessons

function randn() {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

function normPdf(x) {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

function normCdf(x) {
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x) / Math.sqrt(2.0);
  const t = 1.0 / (1.0 + p * ax);
  const y = 1.0 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
  return 0.5 * (1.0 + sign * y);
}

export function blackScholes(S, K, T, r, sigma) {
  const safeS = Math.max(Number.isFinite(Number(S)) ? Number(S) : 100, 1e-6);
  const safeK = Math.max(Number.isFinite(Number(K)) ? Number(K) : 100, 1e-6);
  const safeT = Math.max(Number.isFinite(Number(T)) ? Number(T) : 1e-6, 1e-6);
  const safeSig = Math.max(Number.isFinite(Number(sigma)) ? Number(sigma) : 1e-6, 1e-6);
  const safeR = Number.isFinite(Number(r)) ? Number(r) : 0;
  const sqrtT = Math.sqrt(safeT);
  const d1 = (Math.log(safeS / safeK) + (safeR + 0.5 * safeSig * safeSig) * safeT) / (safeSig * sqrtT);
  const d2 = d1 - safeSig * sqrtT;
  const call = safeS * normCdf(d1) - safeK * Math.exp(-safeR * safeT) * normCdf(d2);
  const put = safeK * Math.exp(-safeR * safeT) * normCdf(-d2) - safeS * normCdf(-d1);
  const deltaCall = normCdf(d1);
  const deltaPut = deltaCall - 1;
  const gamma = normPdf(d1) / (safeS * safeSig * sqrtT);
  const vega = (safeS * normPdf(d1) * sqrtT) / 100; // per 1% vol change
  const thetaCall = (-(safeS * normPdf(d1) * safeSig) / (2 * sqrtT) - safeR * safeK * Math.exp(-safeR * safeT) * normCdf(d2)) / 365;
  return { call, put, deltaCall, deltaPut, gamma, vega, thetaCall, d1, d2 };
}

function setupCanvas(canvas) {
  if (!canvas || !canvas.isConnected) return null;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(rect.width || 620, 320);
  const h = Math.max(rect.height || 240, 200);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

let activeLabCleanup = null;

export function unmountMathLab() {
  if (typeof activeLabCleanup === 'function') {
    activeLabCleanup();
    activeLabCleanup = null;
  }
}

function attachLabLifecycle(canvas, redrawOnly) {
  let ro = null;
  let rafId = null;
  const schedule = () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = null;
      if (!canvas.isConnected) return;
      redrawOnly();
    });
  };
  if (typeof ResizeObserver === 'function') {
    ro = new ResizeObserver(() => {
      if (!canvas.isConnected) {
        ro.disconnect();
        return;
      }
      schedule();
    });
    ro.observe(canvas);
  }
  schedule();
  activeLabCleanup = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (ro) {
      ro.disconnect();
      ro = null;
    }
  };
}

export function mountMathLab(container, labId) {
  unmountMathLab();
  if (!container) return;
  if (labId === 'sde-lab') renderSdeLab(container);
  else if (labId === 'kelly-lab') renderKellyLab(container);
  else if (labId === 'bs-lab') renderBsLab(container);
  else if (labId === 'mc-lab') renderMcLab(container);
}

function renderSdeLab(container) {
  container.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <div>
          <span class="lab-badge">INTERACTIVE LAB</span>
          <h4>Stochastic Path Lab: GBM vs Ornstein-Uhlenbeck</h4>
        </div>
        <button class="btn btn-sm btn-primary" id="labSdeRerun">Simulate New Paths</button>
      </div>
      <div class="lab-controls">
        <label>Process
          <select id="labSdeType">
            <option value="gbm">Geometric Brownian Motion (GBM)</option>
            <option value="ou">Ornstein-Uhlenbeck (Mean-Reverting)</option>
          </select>
        </label>
        <label id="labSdeMuWrap">Drift μ / Mean: <strong id="labSdeMuVal">0.10</strong>
          <input type="range" id="labSdeMu" min="-0.30" max="0.40" step="0.02" value="0.10" />
        </label>
        <label>Volatility σ: <strong id="labSdeSigVal">0.30</strong>
          <input type="range" id="labSdeSig" min="0.05" max="0.90" step="0.05" value="0.30" />
        </label>
        <label id="labSdeThetaWrap">OU Speed θ: <strong id="labSdeThetaVal">3.0</strong>
          <input type="range" id="labSdeTheta" min="0.5" max="10" step="0.5" value="3.0" />
        </label>
      </div>
      <canvas class="lab-canvas" id="labSdeCanvas" height="240"></canvas>
      <div class="lab-readout" id="labSdeReadout"></div>
    </div>
  `;

  const typeEl = container.querySelector('#labSdeType');
  const muEl = container.querySelector('#labSdeMu');
  const sigEl = container.querySelector('#labSdeSig');
  const thetaEl = container.querySelector('#labSdeTheta');
  const canvas = container.querySelector('#labSdeCanvas');
  const readout = container.querySelector('#labSdeReadout');

  let cachedSde = null;

  const simulate = () => {
    const mode = typeEl.value;
    const rawMu = parseFloat(muEl.value);
    const mu = Number.isFinite(rawMu) ? rawMu : 0.1;
    const rawSig = parseFloat(sigEl.value);
    const sig = Math.max(Number.isFinite(rawSig) ? rawSig : 0.3, 0.001);
    const rawTheta = parseFloat(thetaEl.value);
    const theta = Math.max(Number.isFinite(rawTheta) ? rawTheta : 3.0, 0.01);
    const isOu = mode === 'ou';
    muEl.disabled = isOu;
    thetaEl.disabled = !isOu;
    const muWrap = container.querySelector('#labSdeMuWrap');
    const thetaWrap = container.querySelector('#labSdeThetaWrap');
    if (muWrap) muWrap.style.opacity = isOu ? '0.45' : '1';
    if (thetaWrap) thetaWrap.style.opacity = !isOu ? '0.45' : '1';
    container.querySelector('#labSdeMuVal').textContent = mode === 'gbm' ? `${(mu * 100).toFixed(0)}%` : `100 (fixed)`;
    container.querySelector('#labSdeSigVal').textContent = `${(sig * 100).toFixed(0)}%`;
    container.querySelector('#labSdeThetaVal').textContent = isOu ? theta.toFixed(1) : 'N/A';

    const steps = 252;
    const dt = 1 / 252;
    const nPaths = 12;
    const paths = [];
    let minY = Infinity, maxY = -Infinity;

    for (let p = 0; p < nPaths; p++) {
      const arr = [mode === 'gbm' ? 100 : 120];
      for (let i = 1; i <= steps; i++) {
        const prev = arr[i - 1];
        let next;
        if (mode === 'gbm') {
          next = prev * Math.exp((mu - 0.5 * sig * sig) * dt + sig * Math.sqrt(dt) * randn());
        } else {
          const target = 100;
          next = prev + theta * (target - prev) * dt + sig * 25 * Math.sqrt(dt) * randn();
        }
        arr.push(next);
        if (next < minY) minY = next;
        if (next > maxY) maxY = next;
      }
      paths.push(arr);
    }
    cachedSde = { mode, mu, sig, theta, steps, paths, minY, maxY };
    paint();
  };

  const paint = () => {
    if (!cachedSde) {
      simulate();
      return;
    }
    const surface = setupCanvas(canvas);
    if (!surface) return;
    const { ctx, w, h } = surface;
    const { mode, mu, sig, theta, steps, paths, minY, maxY } = cachedSde;
    ctx.clearRect(0, 0, w, h);

    const pad = { l: 48, r: 16, t: 16, b: 26 };
    const spanY = Math.max(maxY - minY, 1);
    const xMap = (i) => pad.l + (i / steps) * (w - pad.l - pad.r);
    const yMap = (v) => pad.t + (1 - (v - minY) / spanY) * (h - pad.t - pad.b);

    // Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    ctx.fillStyle = '#8b98a9';
    ctx.font = '11px JetBrains Mono, monospace';
    for (let g = 0; g <= 4; g++) {
      const val = minY + (g / 4) * spanY;
      const y = yMap(val);
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(w - pad.r, y);
      ctx.stroke();
      ctx.fillText(val.toFixed(1), 6, y + 4);
    }

    // Baseline 100
    if (100 >= minY && 100 <= maxY) {
      ctx.strokeStyle = 'rgba(245, 197, 66, 0.45)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(pad.l, yMap(100));
      ctx.lineTo(w - pad.r, yMap(100));
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const colors = ['#10b981', '#38bdf8', '#f59e0b', '#a78bfa', '#f43f5e', '#2dd4bf'];
    const finals = [];
    paths.forEach((arr, idx) => {
      finals.push(arr[arr.length - 1]);
      ctx.strokeStyle = colors[idx % colors.length];
      ctx.globalAlpha = idx === 0 ? 1 : 0.48;
      ctx.lineWidth = idx === 0 ? 2 : 1.25;
      ctx.beginPath();
      arr.forEach((v, i) => {
        if (i === 0) ctx.moveTo(xMap(i), yMap(v));
        else ctx.lineTo(xMap(i), yMap(v));
      });
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    const avgFinal = finals.reduce((a, b) => a + b, 0) / finals.length;
    if (mode === 'gbm') {
      const medianDrift = (mu - 0.5 * sig * sig) * 100;
      readout.innerHTML = `<span>Itô Volatility Drag: <strong>−${(0.5 * sig * sig * 100).toFixed(2)}%/yr</strong></span>
        <span>Median Log-Growth: <strong>${medianDrift >= 0 ? '+' : ''}${medianDrift.toFixed(2)}%/yr</strong></span>
        <span>Sample Mean Terminal <i>S</i><sub>1</sub>: <strong>${avgFinal.toFixed(2)}</strong></span>`;
    } else {
      const halfLifeDays = (Math.log(2) / theta) * 252;
      readout.innerHTML = `<span>Equilibrium Mean: <strong>100.0</strong> (Start: 120.0)</span>
        <span>Half-Life <i>t</i><sub>1/2</sub>: <strong>${halfLifeDays.toFixed(1)} trading days</strong></span>
        <span>Sample Terminal Mean: <strong>${avgFinal.toFixed(2)}</strong></span>`;
    }
  };

  [typeEl, muEl, sigEl, thetaEl].forEach((el) => el.addEventListener('input', simulate));
  container.querySelector('#labSdeRerun').addEventListener('click', simulate);
  attachLabLifecycle(canvas, paint);
}

function renderKellyLab(container) {
  container.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <div>
          <span class="lab-badge">INTERACTIVE LAB</span>
          <h4>Kelly Criterion Growth Rate vs Over-Betting Ruin</h4>
        </div>
      </div>
      <div class="lab-controls">
        <label>Excess Return (μ − r): <strong id="labKelMuVal">12%</strong>
          <input type="range" id="labKelMu" min="2" max="30" step="1" value="12" />
        </label>
        <label>Annual Volatility σ: <strong id="labKelSigVal">20%</strong>
          <input type="range" id="labKelSig" min="8" max="60" step="2" value="20" />
        </label>
      </div>
      <canvas class="lab-canvas" id="labKelCanvas" height="230"></canvas>
      <div class="lab-readout" id="labKelReadout"></div>
    </div>
  `;

  const muEl = container.querySelector('#labKelMu');
  const sigEl = container.querySelector('#labKelSig');
  const canvas = container.querySelector('#labKelCanvas');
  const readout = container.querySelector('#labKelReadout');

  const draw = () => {
    const rawMu = parseFloat(muEl.value);
    const rawSig = parseFloat(sigEl.value);
    const mu = Math.max(Number.isFinite(rawMu) ? rawMu / 100 : 0.12, 1e-4);
    const sig = Math.max(Number.isFinite(rawSig) ? rawSig / 100 : 0.2, 0.01);
    container.querySelector('#labKelMuVal').textContent = `${(mu * 100).toFixed(0)}%`;
    container.querySelector('#labKelSigVal').textContent = `${(sig * 100).toFixed(0)}%`;

    const fStar = mu / (sig * sig);
    const maxF = Math.max(fStar * 2.4, 0.05);
    const g = (f) => f * mu - 0.5 * f * f * sig * sig;
    const gMax = g(fStar);
    const gMin = g(maxF);

    const surface = setupCanvas(canvas);
    if (!surface) return;
    const { ctx, w, h } = surface;
    ctx.clearRect(0, 0, w, h);
    ctx.font = '11px JetBrains Mono, monospace';
    const gMaxLabel = `${(gMax * 100).toFixed(gMax < 0.01 ? 2 : 1)}%`;
    const pad = { l: Math.max(54, Math.ceil(ctx.measureText(gMaxLabel).width) + 14), r: 20, t: 22, b: 30 };
    const yLo = Math.min(gMin, -Math.max(gMax, 1e-5) * 0.45);
    const yHi = Math.max(gMax * 1.28, yLo + 1e-5);
    const ySpan = Math.max(yHi - yLo, 1e-6);
    const xMap = (f) => pad.l + (f / maxF) * (w - pad.l - pad.r);
    const yMap = (val) => pad.t + (1 - (val - yLo) / ySpan) * (h - pad.t - pad.b);

    // Zero line
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.beginPath();
    ctx.moveTo(pad.l, yMap(0));
    ctx.lineTo(w - pad.r, yMap(0));
    ctx.stroke();

    // Curve
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const f = (i / 120) * maxF;
      const x = xMap(f);
      const y = yMap(g(f));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Markers: Half Kelly, Full Kelly, 2x Kelly (Zero growth)
    const marks = [
      { f: fStar * 0.5, label: `½ Kelly (${(fStar * 0.5).toFixed(2)}x)`, color: '#38bdf8' },
      { f: fStar, label: `Full Kelly (${fStar.toFixed(2)}x)`, color: '#f59e0b' },
      { f: fStar * 2, label: `2× Kelly (0% growth)`, color: '#f43f5e' }
    ];
    const compactX = xMap(fStar * 2) - xMap(fStar * 0.5) < 240;
    marks.forEach((m, idx) => {
      const x = xMap(m.f);
      const y = yMap(g(m.f));
      ctx.fillStyle = m.color;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
      const labelW = ctx.measureText(m.label).width;
      const labelX = Math.max(pad.l + 4, Math.min(x - labelW / 2, w - labelW - 8));
      const yOffset = compactX ? (idx === 0 ? 16 : idx === 1 ? -10 : 18) : -10;
      ctx.fillText(m.label, labelX, Math.max(pad.t + 10, Math.min(h - pad.b - 4, y + yOffset)));
    });

    ctx.fillStyle = '#8b98a9';
    const yZero = yMap(0);
    const yPeak = yMap(gMax);
    ctx.fillText('0%', 8, yZero + 4);
    if (Math.abs(yZero - yPeak) >= 14) {
      ctx.fillText(gMaxLabel, 8, yPeak + 4);
    } else {
      ctx.fillText(gMaxLabel, 8, Math.max(12, yPeak - 8));
    }
    ctx.fillText('Leverage / Bet Fraction f →', Math.max(pad.l, w / 2 - 75), h - 8);

    readout.innerHTML = `<span>Full Kelly <i>f</i>*: <strong>${fStar.toFixed(2)}×</strong> (Growth: +${(gMax * 100).toFixed(2)}%)</span>
      <span>Half-Kelly: <strong>${(fStar * 0.5).toFixed(2)}×</strong> (Growth: +${(g(fStar * 0.5) * 100).toFixed(2)}%, 75% of max, ¼ var)</span>
      <span>Overbet Threshold (2<i>f</i>*): <strong>${(fStar * 2).toFixed(2)}×</strong></span>`;
  };

  [muEl, sigEl].forEach((el) => el.addEventListener('input', draw));
  attachLabLifecycle(canvas, draw);
}

function renderBsLab(container) {
  container.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <div>
          <span class="lab-badge">INTERACTIVE LAB</span>
          <h4>Black-Scholes-Merton Pricer & Greeks Visualizer</h4>
        </div>
      </div>
      <div class="lab-controls">
        <label>Spot S: <strong id="labBsSVal">100</strong>
          <input type="range" id="labBsS" min="60" max="150" step="1" value="100" />
        </label>
        <label>Strike K: <strong id="labBsKVal">100</strong>
          <input type="range" id="labBsK" min="70" max="140" step="1" value="100" />
        </label>
        <label>Implied Vol σ: <strong id="labBsSigVal">25%</strong>
          <input type="range" id="labBsSig" min="5" max="90" step="1" value="25" />
        </label>
        <label>Expiry T (yrs): <strong id="labBsTVal">0.50</strong>
          <input type="range" id="labBsT" min="0.05" max="2.0" step="0.05" value="0.50" />
        </label>
      </div>
      <canvas class="lab-canvas" id="labBsCanvas" height="220"></canvas>
      <div class="lab-readout" id="labBsReadout"></div>
    </div>
  `;

  const sEl = container.querySelector('#labBsS');
  const kEl = container.querySelector('#labBsK');
  const sigEl = container.querySelector('#labBsSig');
  const tEl = container.querySelector('#labBsT');
  const canvas = container.querySelector('#labBsCanvas');
  const readout = container.querySelector('#labBsReadout');

  const draw = () => {
    const S = parseFloat(sEl.value);
    const K = parseFloat(kEl.value);
    const sig = parseFloat(sigEl.value) / 100;
    const T = parseFloat(tEl.value);
    const r = 0.04;

    container.querySelector('#labBsSVal').textContent = `$${S}`;
    container.querySelector('#labBsKVal').textContent = `$${K}`;
    container.querySelector('#labBsSigVal').textContent = `${(sig * 100).toFixed(0)}%`;
    container.querySelector('#labBsTVal').textContent = `${T.toFixed(2)}y`;

    const res = blackScholes(S, K, T, r, sig);
    const surface = setupCanvas(canvas);
    if (!surface) return;
    const { ctx, w, h } = surface;
    ctx.clearRect(0, 0, w, h);
    const pad = { l: 48, r: 16, t: 16, b: 26 };

    const sMin = K * 0.55;
    const sMax = K * 1.45;
    const maxPay = blackScholes(sMax, K, T, r, sig).call * 1.08;
    const xMap = (x) => pad.l + ((x - sMin) / (sMax - sMin)) * (w - pad.l - pad.r);
    const yMap = (v) => pad.t + (1 - v / Math.max(maxPay, 1)) * (h - pad.t - pad.b);

    // Intrinsic payoff dashed
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const px = sMin + (i / 100) * (sMax - sMin);
      const val = Math.max(0, px - K);
      if (i === 0) ctx.moveTo(xMap(px), yMap(val));
      else ctx.lineTo(xMap(px), yMap(val));
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // BS Call value curve
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const px = sMin + (i / 100) * (sMax - sMin);
      const val = blackScholes(px, K, T, r, sig).call;
      if (i === 0) ctx.moveTo(xMap(px), yMap(val));
      else ctx.lineTo(xMap(px), yMap(val));
    }
    ctx.stroke();

    // Spot dot
    const sx = xMap(Math.min(Math.max(S, sMin), sMax));
    const sy = yMap(res.call);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#8b98a9';
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText(`K=${K}`, xMap(K) - 14, h - 8);
    ctx.fillText('Blue: BS Call Value | Dashed: Expiry Intrinsic Payoff', pad.l + 6, pad.t + 12);

    readout.innerHTML = `<span>Call: <strong>$${res.call.toFixed(2)}</strong> | Put: <strong>$${res.put.toFixed(2)}</strong></span>
      <span>Δ: <strong>${res.deltaCall.toFixed(3)}</strong> | Γ: <strong>${res.gamma.toFixed(4)}</strong></span>
      <span>Vega (1%): <strong>$${res.vega.toFixed(2)}</strong> | Θ/day: <strong>$${res.thetaCall.toFixed(3)}</strong></span>`;
  };

  [sEl, kEl, sigEl, tEl].forEach((el) => el.addEventListener('input', draw));
  attachLabLifecycle(canvas, draw);
}

function renderMcLab(container) {
  container.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <div>
          <span class="lab-badge">INTERACTIVE LAB</span>
          <h4>Monte Carlo vs Antithetic Variates Convergence ($O(N^{-1/2})$)</h4>
        </div>
        <button class="btn btn-sm btn-primary" id="labMcRun">Run 10,000 Paths</button>
      </div>
      <canvas class="lab-canvas" id="labMcCanvas" height="220"></canvas>
      <div class="lab-readout" id="labMcReadout"></div>
    </div>
  `;

  const canvas = container.querySelector('#labMcCanvas');
  const readout = container.querySelector('#labMcReadout');

  let cachedMc = null;

  const simulate = () => {
    const S0 = 100, K = 100, r = 0.04, sig = 0.25, T = 1.0;
    const exact = blackScholes(S0, K, T, r, sig).call;
    const N = 10000;
    const disc = Math.exp(-r * T);
    const drift = (r - 0.5 * sig * sig) * T;
    const vol = sig * Math.sqrt(T);

    const stdCurve = [];
    const antiCurve = [];
    let sumStd = 0;
    let sumAnti = 0;
    const checkpoints = 100;
    const stride = N / checkpoints;

    for (let i = 1; i <= N; i++) {
      const z = randn();
      const sPlus = S0 * Math.exp(drift + vol * z);
      const sMinus = S0 * Math.exp(drift - vol * z);
      const pPlus = disc * Math.max(0, sPlus - K);
      const pMinus = disc * Math.max(0, sMinus - K);
      sumStd += pPlus;
      sumAnti += 0.5 * (pPlus + pMinus);
      if (i % stride === 0) {
        stdCurve.push(sumStd / i);
        antiCurve.push(sumAnti / i);
      }
    }
    cachedMc = { exact, stdCurve, antiCurve, checkpoints };
    paint();
  };

  const paint = () => {
    if (!cachedMc) {
      simulate();
      return;
    }
    const surface = setupCanvas(canvas);
    if (!surface) return;
    const { ctx, w, h } = surface;
    const { exact, stdCurve, antiCurve, checkpoints } = cachedMc;
    ctx.clearRect(0, 0, w, h);
    const pad = { l: 50, r: 16, t: 18, b: 26 };
    const all = [...stdCurve, ...antiCurve, exact];
    const minY = Math.min(...all) - 0.3;
    const maxY = Math.max(...all) + 0.3;
    const ySpan = Math.max(maxY - minY, 1e-6);
    const xMap = (idx) => pad.l + (idx / (checkpoints - 1)) * (w - pad.l - pad.r);
    const yMap = (v) => pad.t + (1 - (v - minY) / ySpan) * (h - pad.t - pad.b);

    // Exact line
    ctx.strokeStyle = '#f59e0b';
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.l, yMap(exact));
    ctx.lineTo(w - pad.r, yMap(exact));
    ctx.stroke();
    ctx.setLineDash([]);

    // Standard MC
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    stdCurve.forEach((v, i) => (i === 0 ? ctx.moveTo(xMap(i), yMap(v)) : ctx.lineTo(xMap(i), yMap(v))));
    ctx.stroke();

    // Antithetic MC
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    antiCurve.forEach((v, i) => (i === 0 ? ctx.moveTo(xMap(i), yMap(v)) : ctx.lineTo(xMap(i), yMap(v))));
    ctx.stroke();

    ctx.fillStyle = '#8b98a9';
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText('Gold Dashed: Exact BS | Red: Naive MC | Emerald: Antithetic Variates', pad.l + 6, pad.t + 10);

    const lastStd = stdCurve[stdCurve.length - 1];
    const lastAnti = antiCurve[antiCurve.length - 1];
    readout.innerHTML = `<span>Exact BS Call: <strong>$${exact.toFixed(4)}</strong></span>
      <span>Naive MC (10k): <strong>$${lastStd.toFixed(4)}</strong> (Err: ${Math.abs(lastStd - exact).toFixed(4)})</span>
      <span>Antithetic MC: <strong>$${lastAnti.toFixed(4)}</strong> (Err: ${Math.abs(lastAnti - exact).toFixed(4)})</span>`;
  };

  container.querySelector('#labMcRun').addEventListener('click', simulate);
  attachLabLifecycle(canvas, paint);
}
