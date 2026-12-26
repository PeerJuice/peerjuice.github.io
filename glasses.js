// The row of glasses. They are joined by a pipe, so pushing the juice down in
// one raises it in the others. Each surface is a line of small springs.
{
  const canvas = document.getElementById("glasses");
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion:reduce)");
  const dark = matchMedia("(prefers-color-scheme:dark)");
  const COLS = 30, REST = 0.66;
  let W = 0, H = 0, gw = 0, gh = 0, top = 0, last = 0, running = false, nextStir = 0;

  const mix = (hex, other, t) => {
    const p = (h, i) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
    return `rgb(${[0, 1, 2].map((i) => Math.round(p(hex, i) * (1 - t) + p(other, i) * t))})`;
  };

  const glasses = window.PROJECTS.map((p, i) => {
    const glass = {
      p, x: 0, level: REST, y: new Float32Array(COLS), v: new Float32Array(COLS), drops: [],
      bubbles: Array.from({ length: 9 }, (_, k) => ({ x: ((k * 37 + i * 17) % 80) / 100 + 0.1, y: ((k * 53 + i * 29) % 100) / 100, r: 1.5 + ((k * 7) % 4), s: 0.05 + ((k * 13) % 7) / 90 })),
    };
    if (p.logo) {
      glass.logo = new Image();
      glass.logo.onload = () => { if (!running) draw(); };
      glass.logo.src = p.logo;
    }
    return glass;
  });
  const flow = new Float32Array(Math.max(0, glasses.length - 1));

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Match the grid of names below the canvas.
    const pad = Math.max(innerWidth * 0.02, 6), inner = Math.min(W, 1240) - pad * 2, left = (W - inner) / 2, col = inner / glasses.length;
    gw = Math.min(col * 0.72, 176);
    top = Math.max(46, gw * 0.42);
    gh = H - top - 34;
    glasses.forEach((g, i) => { g.x = left + col * (i + 0.5); });
    draw();
  }

  function press(g, at, force) {
    const i = glasses.indexOf(g);
    if (i > 0) flow[i - 1] -= force * 0.8;
    if (i < flow.length) flow[i] += force * 0.8;
    for (let c = 0; c < COLS; c++) g.v[c] += Math.exp(-(((c / (COLS - 1) - at) * 5) ** 2)) * force * 260;
    if (force > 0.4) for (let k = 0; k < 9; k++) g.drops.push({ x: (at - 0.5) * gw * 0.7, y: 0, vx: (Math.random() - 0.5) * 130, vy: -150 - Math.random() * 190, r: 2 + Math.random() * 3.5 });
  }

  function step(dt) {
    for (let i = 0; i < flow.length; i++) {
      flow[i] += (glasses[i].level - glasses[i + 1].level) * 16 * dt;
      flow[i] *= Math.exp(-1.1 * dt);
      const moved = flow[i] * dt * 0.55;
      glasses[i].level -= moved; glasses[i + 1].level += moved;
    }
    for (const g of glasses) {
      g.level = Math.min(0.86, Math.max(0.36, g.level));
      for (let c = 0; c < COLS; c++) {
        const l = g.y[Math.max(0, c - 1)], r = g.y[Math.min(COLS - 1, c + 1)];
        g.v[c] += ((l + r - 2 * g.y[c]) * 420 - g.y[c] * 26) * dt;
        g.v[c] *= Math.exp(-1.5 * dt);
      }
      let mean = 0;
      for (let c = 0; c < COLS; c++) { g.y[c] += g.v[c] * dt; mean += g.y[c] / COLS; }
      const cap = gh * 0.1;
      for (let c = 0; c < COLS; c++) g.y[c] = Math.min(cap, Math.max(-cap, g.y[c] - mean));
      for (const b of g.bubbles) { b.y += b.s * dt; if (b.y > 1) b.y = 0; }
      for (const d of g.drops) { d.vy += 720 * dt; d.x += d.vx * dt; d.y += d.vy * dt; }
      g.drops = g.drops.filter((d) => d.y < 10 || d.vy < 0);
    }
  }

  const outline = (inset) => {
    const t = gw / 2 - inset, b = gw * 0.4 - inset, r = Math.min(22, gw * 0.18) - inset * 0.5, y1 = gh - inset * 1.6;
    ctx.beginPath();
    ctx.moveTo(-t, 0); ctx.lineTo(-b, y1 - r); ctx.quadraticCurveTo(-b, y1, -b + r, y1);
    ctx.lineTo(b - r, y1); ctx.quadraticCurveTo(b, y1, b, y1 - r); ctx.lineTo(t, 0);
  };
  const disc = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = fill; ctx.fill(); };

  function garnish(p) {
    const r = gw * 0.25, c = p.color, x = gw * 0.42;
    ctx.save(); ctx.translate(x, -r * 0.15);
    if (p.fruit === "berries") {
      for (const [bx, by, s] of [[-r * 0.75, -r * 0.35, 0.58], [r * 0.4, -r * 0.2, 0.62], [-r * 0.15, -r * 0.95, 0.55]]) {
        disc(bx, by, r * s, mix(c, "#000000", 0.18)); disc(bx - r * s * 0.18, by - r * s * 0.2, r * s * 0.68, mix(c, "#ffffff", 0.22));
        ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, q = r * s * (k % 2 ? 0.14 : 0.34); ctx.lineTo(bx + Math.cos(a) * q, by + Math.sin(a) * q); } ctx.fillStyle = mix(c, "#000000", 0.45); ctx.fill();
      }
    } else if (p.fruit === "wedge") {
      ctx.rotate(0.35);
      const slice = (q, fill) => { ctx.beginPath(); ctx.arc(0, -r * 0.5, q, 0, Math.PI); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); };
      ctx.rotate(Math.PI * 0.86);
      slice(r * 1.5, "#2c8a4b"); slice(r * 1.34, "#e9f7d6"); slice(r * 1.2, mix(c, "#ffffff", 0.14));
      for (const [a, q] of [[0.5, 0.8], [1.05, 0.55], [1.57, 0.85], [2.1, 0.55], [2.65, 0.8]]) disc(Math.cos(a) * r * q, -r * 0.5 + Math.sin(a) * r * q, r * 0.075, "#3a1220");
    } else {
      ctx.rotate(0.3);
      disc(0, 0, r * 1.12, mix(c, "#000000", 0.12)); disc(0, 0, r, "#fffbe9");
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4;
        ctx.beginPath(); ctx.moveTo(Math.cos(a + 0.39) * r * 0.12, Math.sin(a + 0.39) * r * 0.12);
        ctx.arc(0, 0, r * 0.88, a + 0.07, a + 0.71); ctx.closePath(); ctx.fillStyle = mix(c, "#ffffff", 0.12); ctx.fill();
      }
    }
    ctx.restore();
  }

  function draw() {
    if (!W) return;
    ctx.clearRect(0, 0, W, H);
    const night = dark.matches, rim = night ? "#ffffff66" : "#22103b38", pipeY = top + gh - 20;

    // The pipe between neighbours.
    glasses.slice(0, -1).forEach((g, i) => {
      const n = glasses[i + 1], a = g.x + gw * 0.38, b = n.x - gw * 0.38, fill = ctx.createLinearGradient(a, 0, b, 0);
      fill.addColorStop(0, g.p.color); fill.addColorStop(1, n.p.color);
      ctx.fillStyle = rim; ctx.fillRect(a, pipeY - 8, b - a, 16);
      ctx.fillStyle = fill; ctx.fillRect(a - 4, pipeY - 5.5, b - a + 8, 11);
    });

    for (const g of glasses) {
      const c = g.p.color;
      ctx.save(); ctx.translate(g.x, top);
      ctx.beginPath(); ctx.ellipse(gw * 0.1, gh + 3, gw * 0.52, 8, 0, 0, 7); ctx.fillStyle = night ? "#00000059" : "#22103b1f"; ctx.fill();
      garnish(g.p);
      outline(0); ctx.closePath(); ctx.fillStyle = night ? "#ffffff14" : "#22103b0a"; ctx.fill();

      ctx.save(); outline(5); ctx.closePath(); ctx.clip();
      const surface = gh * (1 - g.level), sx = (k) => (k / (COLS - 1) - 0.5) * gw;
      const body = ctx.createLinearGradient(0, surface, 0, gh);
      body.addColorStop(0, mix(c, "#ffffff", 0.16)); body.addColorStop(1, mix(c, "#22103b", 0.14));
      const liquid = (off, scale, fill) => {
        ctx.beginPath(); ctx.moveTo(-gw / 2, gh);
        for (let k = 0; k < COLS; k++) ctx.lineTo(sx(k), surface + off + g.y[k] * scale);
        ctx.lineTo(gw / 2, gh); ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
      };
      liquid(-gw * 0.05, -0.7, mix(c, "#ffffff", 0.5));
      liquid(0, 1, body);
      for (const b of g.bubbles) {
        const y = gh - b.y * gh * g.level;
        ctx.beginPath(); ctx.arc((b.x - 0.5) * gw * 0.8 + Math.sin(b.y * 14 + b.x * 9) * 3, y, b.r, 0, 7); ctx.strokeStyle = "#ffffffa6"; ctx.lineWidth = 1.2; ctx.stroke();
      }
      ctx.restore();

      // The label.
      const r = gw * 0.29, ly = gh * 0.66 - (g.level - REST) * gh * 0.25;
      disc(0, ly, r, "#fff");
      if (g.logo?.complete && g.logo.naturalWidth) {
        const s = (r * (g.p.logoFill ? 2 : 1.5)) / Math.max(g.logo.naturalWidth, g.logo.naturalHeight), w = g.logo.naturalWidth * s, h = g.logo.naturalHeight * s;
        ctx.save(); ctx.beginPath(); ctx.arc(0, ly, r, 0, 7); ctx.clip();
        ctx.drawImage(g.logo, -w / 2, ly - h / 2, w, h); ctx.restore();
      } else if (!g.p.logo) {
        ctx.fillStyle = "#22103b"; ctx.font = `800 ${r}px Unbounded, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(g.p.name[0], 0, ly + r * 0.05);
      }

      // Glass edge and highlight.
      outline(0); ctx.strokeStyle = rim; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-gw * 0.4, gh * 0.08); ctx.lineTo(-gw * 0.335, gh * 0.8); ctx.strokeStyle = "#ffffff8c"; ctx.lineWidth = Math.max(3, gw * 0.045); ctx.lineCap = "round"; ctx.stroke();
      for (const d of g.drops) disc(d.x, surface + d.y, d.r, c);
      ctx.restore();
    }
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.032, (now - last) / 1000); last = now;
    if (now > nextStir) { press(glasses[Math.floor(Math.random() * glasses.length)], Math.random(), 0.3); nextStir = now + 2600; }
    step(dt / 2); step(dt / 2); draw();
    requestAnimationFrame(frame);
  }
  const update = (visible) => {
    const go = visible && !still.matches;
    if (go && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    running = go;
    if (!go) draw();
  };
  let visible = true;
  const watcher = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(visible); });
  const sizer = new ResizeObserver(resize);
  const hit = (e) => {
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, g = glasses.find((q) => Math.abs(q.x - x) < gw / 2);
    return g && { g, at: (x - g.x) / gw + 0.5 };
  };
  canvas.addEventListener("click", (e) => { const h = hit(e); if (h && running) press(h.g, h.at, 1.15); });
  canvas.addEventListener("pointermove", (e) => { const h = hit(e); if (h && running) press(h.g, h.at, Math.min(0.09, Math.abs(e.movementX) * 0.006)); });
  still.addEventListener("change", () => update(visible));
  dark.addEventListener("change", draw);
  document.fonts?.load("800 40px Unbounded").then(draw, () => {});
  sizer.observe(canvas); watcher.observe(canvas);
}
