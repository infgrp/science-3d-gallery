// 문 안내판과 방 화면에 그리는 개념 그림. 키는 주소의 저장소 이름이다. 원점(0,0) 중심, 반지름 약 135 안에 그린다.
const ART = {
  // ── 지구과학 ──
  "coriolis-turntable-3d"(g) {
    const dg = g.createRadialGradient(-30, -30, 10, 0, 0, 122); dg.addColorStop(0, "#f4f1e6"); dg.addColorStop(1, "#b9b3a0");
    disc(g, 0, 0, 120, dg); g.strokeStyle = "#6d6858"; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 120, 0, TAU); g.stroke();
    g.strokeStyle = "rgba(90,86,70,.35)"; g.lineWidth = 1.5; for (const r of [40, 80]) { g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); }
    g.setLineDash([9, 8]); g.strokeStyle = "rgba(40,40,60,.55)"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -112); g.stroke(); g.setLineDash([]);
    g.strokeStyle = "#1f49c7"; g.lineWidth = 6; g.lineCap = "round"; g.beginPath();
    for (let i = 0; i <= 60; i++) { const s = i / 60, r = 108 * s, a = -Math.PI / 2 + 1.25 * s; i ? g.lineTo(r * Math.cos(a), r * Math.sin(a)) : g.moveTo(0, 0); }
    g.stroke(); ball(g, 108 * Math.cos(-Math.PI / 2 + 1.25), 108 * Math.sin(-Math.PI / 2 + 1.25), 11, "#3d6bff");
    disc(g, 0, 0, 6, "#444");
    g.strokeStyle = "#ff8a3d"; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 134, Math.PI * 0.62, Math.PI * 0.98); g.stroke();
    arrow(g, 134 * Math.cos(Math.PI * 0.66), 134 * Math.sin(Math.PI * 0.66), 134 * Math.cos(Math.PI * 0.6), 134 * Math.sin(Math.PI * 0.6), "#ff8a3d", 5, 14);
  },
  "rossby-tank-3d"(g) {
    const og = g.createRadialGradient(0, 0, 30, 0, 0, 128); og.addColorStop(0, "#2f6fe0"); og.addColorStop(0.5, "#7fb7d8"); og.addColorStop(1, "#e2603a");
    disc(g, 0, 0, 126, og);
    const jet = (r0, amp, ph) => { g.beginPath(); for (let i = 0; i <= 200; i++) { const t = (i / 200) * TAU, r = r0 + amp * Math.cos(5 * t + ph); i ? g.lineTo(r * Math.cos(t), r * Math.sin(t)) : g.moveTo(r * Math.cos(t), r * Math.sin(t)); } g.closePath(); };
    g.save(); jet(80, 20, 0); g.clip(); disc(g, 0, 0, 128, "rgba(60,120,235,.75)"); g.restore();
    glowOn(g, "#fff", 12); g.strokeStyle = "#ffffff"; g.lineWidth = 5; jet(80, 20, 0); g.stroke(); glowOff(g);
    g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 2; jet(100, 12, 0.3); g.stroke(); jet(60, 12, -0.3); g.stroke();
    const ig = g.createRadialGradient(-8, -8, 2, 0, 0, 34); ig.addColorStop(0, "#ffffff"); ig.addColorStop(1, "#a9d4ff");
    disc(g, 0, 0, 32, ig); g.strokeStyle = "#dfe6f5"; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 32, 0, TAU); g.stroke();
    g.strokeStyle = "#e8ecf8"; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 127, 0, TAU); g.stroke();
  },
  "seismic-waves-3d"(g) {
    const R = 124;
    disc(g, 0, 0, R, "#b8552e"); disc(g, 0, 0, R * 0.546, "#f0a43a"); disc(g, 0, 0, R * 0.19, "#fff0c0");
    g.strokeStyle = "#3c6fd6"; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke();
    const ray = (deg, col, lw) => { const a0 = -Math.PI / 2, a1 = a0 + (deg * Math.PI) / 180, d = Math.abs(deg) / 180;
      const x0 = R * Math.cos(a0), y0 = R * Math.sin(a0), x1 = R * Math.cos(a1), y1 = R * Math.sin(a1), am = (a0 + a1) / 2, rm = R * (1 - 0.95 * d);
      g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(rm * Math.cos(am) * (1 - d * 0.5), rm * Math.sin(am) * (1 - d * 0.5), x1, y1); g.stroke(); };
    for (const d of [35, 65, 98]) { ray(d, "#ffe98a", 3); ray(-d, "#8fe3ff", 3); }
    g.strokeStyle = "#ffe98a"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -R); g.quadraticCurveTo(18, -40, 22, 0); g.quadraticCurveTo(26, 60, 46, R * 0.89); g.stroke();
    g.strokeStyle = "rgba(10,12,30,.85)"; g.lineWidth = 12;
    for (const s of [1, -1]) { g.beginPath(); const a = Math.PI / 2 - s * (103 * Math.PI) / 180 + Math.PI, b = Math.PI / 2 - s * (142 * Math.PI) / 180 + Math.PI; g.arc(0, 0, R + 2, Math.min(a, b), Math.max(a, b)); g.stroke(); }
    sparkle(g, 0, -R, 13, "#ff5a4a");
  },
  "enso-3d"(g) {
    g.save(); g.beginPath(); g.rect(-128, -10, 256, 112); g.clip();
    const sg = g.createLinearGradient(0, -10, 0, 100); sg.addColorStop(0, "#2a66c8"); sg.addColorStop(1, "#0d2350"); g.fillStyle = sg; g.fillRect(-128, -10, 256, 112);
    const wg = g.createLinearGradient(-128, 0, 128, 0); wg.addColorStop(0, "#ff5a3a"); wg.addColorStop(0.55, "#ffb347"); wg.addColorStop(1, "#6fd0ff");
    g.fillStyle = wg; poly(g, [[-128, -10], [128, -10], [128, 6], [40, 26], [-40, 52], [-128, 66]], true); g.fill();
    g.strokeStyle = "#fff"; g.lineWidth = 3; g.setLineDash([8, 6]); poly(g, [[-128, 66], [-40, 52], [40, 26], [128, 6]]); g.stroke(); g.setLineDash([]);
    g.restore();
    arrow(g, 104, 90, 104, 22, "#9fe3ff", 5, 13);
    g.strokeStyle = "#e9edff"; g.lineWidth = 4; g.beginPath(); g.ellipse(0, -66, 100, 36, 0, Math.PI * 0.1, Math.PI * 1.9); g.stroke();
    arrow(g, 60, -32, -70, -32, "#e9edff", 5, 14);
    arrow(g, -98, -40, -98, -86, "#ff9a6a", 5, 13); arrow(g, 98, -86, 98, -40, "#8fc8ff", 5, 13);
    for (const [x, y, r] of [[-108, -112, 15], [-90, -120, 19], [-70, -112, 15]]) disc(g, x, y, r, "#f3f6ff");
    g.strokeStyle = "#8fc8ff"; g.lineWidth = 2.5; for (const x of [-106, -92, -78]) { g.beginPath(); g.moveTo(x, -94); g.lineTo(x - 5, -80); g.stroke(); }
    poly(g, [[-128, -10], [-128, 102], [128, 102], [128, -10]]); g.strokeStyle = "rgba(233,237,255,.5)"; g.lineWidth = 2; g.stroke();
  },
  "exoplanet-detection-3d"(g) {
    glowOn(g, "#ffb347", 36);
    const sg = g.createRadialGradient(-10, -52, 4, 0, -42, 62); sg.addColorStop(0, "#fffbe0"); sg.addColorStop(0.55, "#ffd76a"); sg.addColorStop(1, "#f0801e");
    disc(g, 0, -42, 60, sg); glowOff(g);
    g.strokeStyle = "rgba(233,237,255,.35)"; g.lineWidth = 2; g.beginPath(); g.ellipse(0, -36, 128, 20, 0, 0, TAU); g.stroke();
    disc(g, -18, -24, 13, "#0a0d1c");
    g.strokeStyle = "rgba(233,237,255,.5)"; g.lineWidth = 2; poly(g, [[-122, 40], [-122, 122], [124, 122]]); g.stroke();
    glowOn(g, "#7fe7ff", 12); g.strokeStyle = "#7fe7ff"; g.lineWidth = 5; g.lineJoin = "round";
    poly(g, [[-116, 62], [-44, 62], [-30, 100], [22, 100], [36, 62], [118, 62]]); g.stroke(); glowOff(g);
    g.setLineDash([5, 6]); g.strokeStyle = "rgba(233,237,255,.4)"; g.lineWidth = 2; poly(g, [[-18, -8], [-18, 96]]); g.stroke(); g.setLineDash([]);
  },
  "plate-tectonics-3d"(g) {
    g.save(); g.beginPath(); g.rect(-128, -40, 256, 150); g.clip();
    g.fillStyle = "#c2501f"; g.fillRect(-128, -40, 256, 150);
    const mg = g.createLinearGradient(0, 20, 0, 110); mg.addColorStop(0, "#e0762a"); mg.addColorStop(1, "#8f2c12"); g.fillStyle = mg; g.fillRect(-128, 14, 256, 96);
    g.fillStyle = "#39465e"; poly(g, [[-128, -6], [-6, -6], [70, 96], [48, 110], [-22, 12], [-128, 12]], true); g.fill();
    g.fillStyle = "#2f7fd6"; poly(g, [[-128, -22], [-2, -22], [-6, -6], [-128, -6]], true); g.fill();
    g.fillStyle = "#8a7a62"; poly(g, [[-2, -6], [20, -30], [44, -44], [62, -74], [78, -44], [128, -36], [128, 30], [22, 30]], true); g.fill();
    g.fillStyle = "#5f8f4a"; poly(g, [[20, -30], [44, -44], [62, -74], [78, -44], [128, -36], [128, -26], [78, -34], [62, -60], [46, -34], [24, -22]], true); g.fill();
    g.restore();
    glowOn(g, "#ff7a2a", 16); g.strokeStyle = "#ffb347"; g.lineWidth = 5; poly(g, [[40, 62], [56, 10], [62, -70]]); g.stroke();
    for (const [x, y] of [[54, -92], [66, -98], [72, -86]]) disc(g, x, y, 5, "#ff8a3d"); glowOff(g);
    arrow(g, -110, 30, -56, 30, "#fff", 5, 13); arrow(g, 16, 46, 44, 84, "#fff", 5, 13); arrow(g, 120, 54, 84, 54, "#fff", 5, 13);
    for (const [x, y] of [[4, 26], [24, 52], [44, 78]]) sparkle(g, x, y, 6, "#ffe98a");
  },
  // ── 천문 ──
  "solar-system-3d"(g) {
    const tilt = -0.22, k = 0.42;
    const at = (r, t) => { const x = r * Math.cos(t), y = r * k * Math.sin(t); return [x * Math.cos(tilt) - y * Math.sin(tilt), x * Math.sin(tilt) + y * Math.cos(tilt)]; };
    const orb = [[46, "#bdb6aa", 5, 2.3], [72, "#e6c483", 8, 0.55], [100, "#4f93ee", 9, 4.3], [130, "#e0b070", 11, 1.25]];
    g.lineWidth = 2; g.strokeStyle = "rgba(210,220,255,.38)";
    for (const [r] of orb) { g.beginPath(); g.ellipse(0, 0, r, r * k, tilt, 0, TAU); g.stroke(); }
    glowOn(g, "#ffb347", 46);
    const sg = g.createRadialGradient(-6, -6, 2, 0, 0, 27); sg.addColorStop(0, "#fffbe0"); sg.addColorStop(0.45, "#ffd76a"); sg.addColorStop(1, "#ff8a1e");
    disc(g, 0, 0, 27, sg); glowOff(g);
    for (const [r, c, s, t] of orb) {
      const [x, y] = at(r, t); ball(g, x, y, s, c);
      if (r === 130) { g.strokeStyle = "#f2d9a6"; g.lineWidth = 2.4; g.beginPath(); g.ellipse(x, y, s * 2, s * 0.55, -0.35, 0, TAU); g.stroke(); }
    }
    disc(g, ...at(100, 4.3).map((v, i) => v + (i ? -15 : 13)), 2.6, "#cfd3dc");
  },
  "kepler-laws-3d"(g) {
    // 타원 궤도, 초점의 태양, 같은 시간 부채꼴 두 개
    const a = 118, e = 0.6, b = a * Math.sqrt(1 - e * e), cx = -a * e + 18, sun = [cx + a * e, 0];
    const pos = (E) => [cx + a * Math.cos(E), -b * Math.sin(E)];
    const sec = (E0, E1, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(...sun); for (let E = E0; E <= E1 + 1e-6; E += 0.02) g.lineTo(...pos(E)); g.closePath(); g.fill(); };
    sec(-0.55, 0.55, "rgba(62,224,143,.55)");
    sec(2.995, 3.288, "rgba(79,163,255,.5)");   // 근일점 쪽과 같은 시간(평균 근점 이각 차 0.47)
    g.strokeStyle = "#e6e0ff"; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, 0, a, b, 0, 0, TAU); g.stroke();
    g.setLineDash([6, 6]); g.strokeStyle = "rgba(185,140,255,.7)"; g.lineWidth = 2; poly(g, [[cx - a, 0], [cx + a, 0]]); g.stroke(); g.setLineDash([]);
    disc(g, cx - a * e, 0, 5, "#b98cff");
    glowOn(g, "#ffb347", 22); disc(g, ...sun, 15, "#ffcf7a"); glowOff(g);
    const pl = pos(1.6); disc(g, ...pl, 9, "#5fa8ff"); arrow(g, ...pl, pl[0] - 54, pl[1] + 6, "#4fa3ff", 3.5, 12);
    label(g, "T² ∝ a³", 0, 96, "#ffd98a", "italic 700 26px serif");
  },
  "accretion-disk-3d"(g) {
    const dg = g.createLinearGradient(-130, 0, 130, 0); dg.addColorStop(0, "#fff3cf"); dg.addColorStop(0.45, "#ffb052"); dg.addColorStop(1, "#b8361a");
    const half = (a0, a1, lw) => { g.strokeStyle = dg; glowOn(g, "#ff8a30", 26);
      for (const [rx, ry, w] of [[124, 30, lw], [98, 23, lw * 0.6]]) { g.lineWidth = w; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, a0, a1); g.stroke(); } };
    half(Math.PI, TAU, 18);
    g.strokeStyle = dg; g.lineWidth = 13; g.beginPath(); g.arc(0, 0, 64, Math.PI * 1.04, Math.PI * 1.96); g.stroke();
    g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 57, Math.PI * 0.06, Math.PI * 0.94); g.stroke();
    glowOff(g); disc(g, 0, 0, 45, "#000");
    g.strokeStyle = "#ffe6b0"; g.lineWidth = 2; glowOn(g, "#ffd080", 10); g.beginPath(); g.arc(0, 0, 47, 0, TAU); g.stroke();
    half(0, Math.PI, 18); glowOff(g);
  },
  "tde-sim"(g) {
    const hx = -28, hy = 22, sx = 84, sy = -78;
    const r0 = Math.hypot(sx - hx, sy - hy), t0 = Math.atan2(sy - hy, sx - hx);
    glowOn(g, "#ff9a40", 14);
    for (let i = 0; i < 260; i++) {
      const s = i / 260, th = t0 + s * 5.4, r = r0 * Math.pow(1 - s, 1.15) + 26 * s + 2;
      const x = hx + r * Math.cos(th), y = hy + r * Math.sin(th) * 0.8;
      g.fillStyle = `hsl(${48 - s * 38}, 100%, ${78 - s * 22}%)`; g.globalAlpha = 0.9 - s * 0.35;
      g.beginPath(); g.arc(x, y, 7.5 * (1 - s) + 2.2, 0, TAU); g.fill();
    }
    g.globalAlpha = 1;
    g.strokeStyle = "#ffb060"; g.lineWidth = 6; g.beginPath(); g.ellipse(hx, hy, 34, 12, -0.25, 0, TAU); g.stroke();
    glowOff(g); disc(g, hx, hy, 19, "#000"); g.strokeStyle = "#ffe0a0"; g.lineWidth = 1.6; g.beginPath(); g.arc(hx, hy, 20, 0, TAU); g.stroke();
    glowOn(g, "#fff0a0", 34);
    const sgr = g.createRadialGradient(sx, sy, 2, sx, sy, 24); sgr.addColorStop(0, "#ffffff"); sgr.addColorStop(0.5, "#fff2a8"); sgr.addColorStop(1, "#ffb84a");
    g.fillStyle = sgr; g.beginPath(); g.ellipse(sx, sy, 26, 17, t0 + 0.3, 0, TAU); g.fill(); glowOff(g);
  },
  "solar-flare"(g) {
    glowOn(g, "#ff8a2a", 40);
    const sg = g.createRadialGradient(0, 90, 20, 0, 250, 210); sg.addColorStop(0, "#fff6c0"); sg.addColorStop(0.35, "#ffb340"); sg.addColorStop(1, "#c33a0c");
    disc(g, 0, 250, 205, sg); glowOff(g);
    const r = aRng(7); g.fillStyle = "rgba(160,50,0,.25)";
    for (let i = 0; i < 70; i++) { const a = -Math.PI / 2 + gauss(r) * 0.6, d = 205 - r() * 80; disc(g, Math.cos(a) * d, 250 + Math.sin(a) * d, 2 + r() * 3, "rgba(170,60,0,.25)"); }
    glowOn(g, "#ffd27a", 16); g.lineCap = "round";
    for (const [cx, rx, ry, lw, a] of [[-30, 70, 120, 3, 0.9], [-30, 56, 98, 3.5, 0.95], [-30, 42, 76, 4, 1], [55, 34, 60, 3, 0.7], [-95, 22, 40, 2.5, 0.6]]) {
      g.strokeStyle = `rgba(255,${200 + lw * 10},140,${a})`; g.lineWidth = lw;
      g.beginPath(); g.ellipse(cx, 66, rx, ry, 0, Math.PI, TAU); g.stroke();
    }
    glowOff(g); sparkle(g, -30, -52, 26, "#ffffff");
    const fg = g.createRadialGradient(-30, -52, 1, -30, -52, 42); fg.addColorStop(0, "rgba(255,255,255,.9)"); fg.addColorStop(1, "rgba(255,220,150,0)"); disc(g, -30, -52, 42, fg);
  },
  "magnetosphere-3d"(g) {
    const ex = -30, R = 24;
    g.setLineDash([7, 6]); g.strokeStyle = "rgba(255,200,120,.75)"; g.lineWidth = 3;
    g.beginPath(); for (let y = -135; y <= 135; y += 5) { const x = ex - 92 + (y * y) / 230; y === -135 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); g.setLineDash([]);
    for (const y of [-80, -30, 20, 70]) arrow(g, -140, y + 12, -112, y + 12, "#ffc94a", 3, 10);
    glowOn(g, "#7cc4ff", 10); g.lineWidth = 2.4;
    for (const L of [1.7, 2.4, 3.3, 4.4]) {
      for (const side of [-1, 1]) {
        g.strokeStyle = `rgba(124,196,255,${0.95 - L * 0.1})`; g.beginPath();
        for (let i = 0; i <= 80; i++) {
          const lam = -Math.PI / 2 + (i / 80) * Math.PI, rr = L * R * Math.cos(lam) ** 2;
          let x = rr * Math.cos(lam), y = -rr * Math.sin(lam);
          x *= side < 0 ? 0.78 : 1 + 0.18 * L;
          i ? g.lineTo(ex + side * x, y) : g.moveTo(ex + side * x, y);
        }
        g.stroke();
      }
    }
    glowOff(g);
    g.save(); g.beginPath(); g.arc(ex, 0, R, 0, TAU); g.clip();
    const eg = g.createRadialGradient(ex - 8, -8, 3, ex, 0, R); eg.addColorStop(0, "#9fd6ff"); eg.addColorStop(1, "#1d4fa0"); g.fillStyle = eg; g.fillRect(ex - R, -R, 2 * R, 2 * R);
    g.fillStyle = "#53b86a"; g.beginPath(); g.ellipse(ex - 6, -6, 9, 13, 0.4, 0, TAU); g.fill(); g.beginPath(); g.ellipse(ex + 10, 9, 7, 6, 0, 0, TAU); g.fill();
    g.restore();
    glowOn(g, "#66e09a", 12); g.strokeStyle = "#66e09a"; g.lineWidth = 3;
    for (const s of [-1, 1]) { g.beginPath(); g.ellipse(ex, s * (R + 2), 13, 4, 0, 0, TAU); g.stroke(); }
    glowOff(g);
  },
  "stellar-fusion"(g) {
    const bg = g.createRadialGradient(0, 0, 4, 0, 0, 80); bg.addColorStop(0, "rgba(255,255,230,.95)"); bg.addColorStop(0.35, "rgba(255,200,90,.55)"); bg.addColorStop(1, "rgba(255,120,40,0)");
    disc(g, 0, 0, 80, bg);
    for (const a of [0.8, 2.35, 3.9, 5.5]) {
      const x = Math.cos(a), y = Math.sin(a);
      const tg = g.createLinearGradient(x * 140, y * 140, x * 100, y * 100); tg.addColorStop(0, "rgba(255,110,110,0)"); tg.addColorStop(1, "rgba(255,130,130,.8)");
      g.strokeStyle = tg; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(x * 140, y * 140); g.lineTo(x * 102, y * 102); g.stroke();
      ball(g, x * 96, y * 96, 12, "#ff5a5a");
    }
    for (const [x, y, c] of [[-12, -9, "#ff5a5a"], [12, -9, "#9aa6c8"], [-12, 12, "#9aa6c8"], [12, 12, "#ff5a5a"]]) ball(g, x, y, 15, c);
    glowOn(g, "#7cc4ff", 10); g.strokeStyle = "#9fd6ff"; g.lineWidth = 3; g.beginPath();
    for (let x = 34; x <= 130; x += 2) { const y = 8 * Math.sin((x - 34) * 0.32); x === 34 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); glowOff(g);
    label(g, "γ", 118, -22, "#9fd6ff"); label(g, "He", 0, 46, INK, "700 22px 'Noto Sans KR'");
  },
  "supernova-gravitational-lensing"(g) {
    const r = aRng(3); for (let i = 0; i < 40; i++) disc(g, (r() - 0.5) * 270, (r() - 0.5) * 270, r() * 1.4 + 0.4, "rgba(220,230,255,.6)");
    glowOn(g, "#7cc4ff", 30); g.strokeStyle = "rgba(150,200,255,.85)"; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 80, 0, TAU); g.stroke();
    g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 1.6; g.stroke(); glowOff(g);
    const gg = g.createRadialGradient(0, 0, 2, 0, 0, 34); gg.addColorStop(0, "#fff3c8"); gg.addColorStop(0.5, "rgba(255,200,110,.6)"); gg.addColorStop(1, "rgba(255,170,80,0)");
    g.fillStyle = gg; g.beginPath(); g.ellipse(0, 0, 36, 22, -0.4, 0, TAU); g.fill();
    [[0.5, 15], [2.1, 11], [3.65, 13], [5.2, 9]].forEach(([a, s]) => sparkle(g, 80 * Math.cos(a), 80 * Math.sin(a), s, "#bfe3ff"));
  },
  "milky-way-simulation"(g) {
    const r = aRng(11);
    const cg = g.createRadialGradient(0, 0, 2, 0, 0, 52); cg.addColorStop(0, "rgba(255,246,210,1)"); cg.addColorStop(0.4, "rgba(255,215,150,.6)"); cg.addColorStop(1, "rgba(255,190,120,0)");
    g.fillStyle = cg; g.beginPath(); g.ellipse(0, 0, 52, 34, -0.3, 0, TAU); g.fill();
    for (let arm = 0; arm < 2; arm++) for (let i = 0; i < 900; i++) {
      const t = r() * 3.4, rad = 16 * Math.exp(0.6 * t) + gauss(r) * (5 + t * 3), th = t + arm * Math.PI + gauss(r) * 0.14;
      let x = rad * Math.cos(th), y = rad * Math.sin(th) * 0.66; const c = Math.cos(-0.3), s = Math.sin(-0.3); [x, y] = [x * c - y * s, x * s + y * c];
      const q = r(); g.fillStyle = q < 0.06 ? "rgba(255,140,190,.85)" : q < 0.5 ? "rgba(170,210,255,.7)" : "rgba(240,240,255,.55)";
      g.fillRect(x, y, 1 + r() * 1.6, 1 + r() * 1.6);
    }
  },
  "caustics-ot"(g) {
    const heart = (t) => [2.4 * 16 * Math.sin(t) ** 3, 92 - 0.5 * 2.4 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))];
    g.fillStyle = "rgba(30,36,70,.9)"; g.beginPath(); g.ellipse(0, 96, 132, 30, 0, 0, TAU); g.fill();
    g.lineWidth = 1.4;
    for (let i = 0; i < 14; i++) {
      const x = -104 + i * 16, [tx, ty] = heart((i / 14) * TAU + 0.2);
      g.strokeStyle = "rgba(255,230,150,.45)"; g.beginPath(); g.moveTo(x, -140); g.lineTo(x, -58); g.lineTo(tx, ty); g.stroke();
    }
    g.fillStyle = "rgba(160,210,255,.22)"; g.strokeStyle = "rgba(210,235,255,.85)"; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(-118, -50);
    for (let x = -118; x <= 118; x += 4) g.lineTo(x, -66 + 6 * Math.sin(x * 0.07) + 3 * Math.sin(x * 0.19));
    g.lineTo(118, -50); g.closePath(); g.fill(); g.stroke();
    glowOn(g, "#ffe9a0", 22); g.strokeStyle = "#fff4c8"; g.lineWidth = 4; g.beginPath();
    for (let i = 0; i <= 120; i++) { const [x, y] = heart((i / 120) * TAU); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); glowOff(g);
  },
  // ── 물리 ──
  "physics-lab"(g) {
    const A = [-125, 92], B = [125, 92], C = [125, -40];
    const pg = g.createLinearGradient(0, -40, 0, 92); pg.addColorStop(0, "#2b3770"); pg.addColorStop(1, "#141a3a");
    g.fillStyle = pg; g.strokeStyle = INK; g.lineWidth = 3; poly(g, [A, B, C], true); g.fill(); g.stroke();
    const th = Math.atan2(C[1] - A[1], C[0] - A[0]), u = [Math.cos(th), Math.sin(th)], n = [Math.sin(th), -Math.cos(th)];
    const c = [n[0] * 24 - 6, 26 + n[1] * 24];
    g.save(); g.translate(c[0], c[1]); g.rotate(th);
    g.fillStyle = "#6fc3ff"; g.strokeStyle = "#e6f4ff"; g.lineWidth = 2; g.fillRect(-26, -22, 52, 44); g.strokeRect(-26, -22, 52, 44); g.restore();
    arrow(g, c[0], c[1], c[0], c[1] + 82, "#ff6b6b", 4.5); label(g, "mg", c[0] + 22, c[1] + 74, "#ff6b6b");
    arrow(g, c[0], c[1], c[0] + n[0] * 74, c[1] + n[1] * 74, "#66e09a", 4.5); label(g, "N", c[0] + n[0] * 74 - 16, c[1] + n[1] * 74 - 6, "#66e09a");
    arrow(g, c[0], c[1], c[0] + u[0] * 62, c[1] + u[1] * 62, "#ffc94a", 4.5); label(g, "f", c[0] + u[0] * 62 + 6, c[1] + u[1] * 62 - 18, "#ffc94a");
    g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.arc(A[0], A[1], 44, th, 0); g.stroke(); label(g, "θ", A[0] + 58, A[1] - 11);
  },
  "lens-optics-3d"(g) {
    g.setLineDash([6, 6]); g.strokeStyle = "rgba(220,230,255,.4)"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-140, 0); g.lineTo(140, 0); g.stroke(); g.setLineDash([]);
    glowOn(g, "#ffd76a", 10); g.strokeStyle = "#ffd76a"; g.lineWidth = 2.6;
    for (const y0 of [-84, -42, 0, 42, 84]) { const ye = y0 + (0 - y0) * (140 / 85); g.beginPath(); g.moveTo(-140, y0); g.lineTo(0, y0); g.lineTo(140, ye); g.stroke(); }
    glowOff(g);
    g.fillStyle = "rgba(150,210,255,.28)"; g.strokeStyle = "rgba(210,238,255,.9)"; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(0, -112); g.quadraticCurveTo(32, 0, 0, 112); g.quadraticCurveTo(-32, 0, 0, -112); g.fill(); g.stroke();
    sparkle(g, 85, 0, 12, "#fff3b0"); disc(g, -85, 0, 4, INK);
    label(g, "F", 85, 26); label(g, "F′", -85, 24);
  },
  "power-plant-3d"(g) {
    g.strokeStyle = "rgba(220,230,255,.4)"; g.lineWidth = 2; g.beginPath(); g.moveTo(-130, 128); g.lineTo(130, 128); g.stroke();
    const tg = g.createLinearGradient(-10, 0, 10, 0); tg.addColorStop(0, "#8a93b8"); tg.addColorStop(0.5, "#f4f6ff"); tg.addColorStop(1, "#8a93b8");
    g.fillStyle = tg; poly(g, [[-4, -36], [4, -36], [10, 128], [-10, 128]], true); g.fill();
    g.fillStyle = "#dfe4f6"; g.fillRect(-12, -48, 30, 16);
    for (let k = 0; k < 3; k++) {
      const a = -Math.PI / 2 + 0.35 + (k * TAU) / 3;
      g.save(); g.translate(-12, -40); g.rotate(a);
      const bg = g.createLinearGradient(0, -8, 0, 8); bg.addColorStop(0, "#ffffff"); bg.addColorStop(1, "#a9b3d6");
      g.fillStyle = bg; poly(g, [[6, -6], [36, -10], [104, -3], [106, 1], [6, 7]], true); g.fill(); g.restore();
    }
    ball(g, -12, -40, 9, "#dfe4f6");
    glowOn(g, "#ffe066", 24); g.fillStyle = "#ffe066";
    poly(g, [[92, 20], [64, 70], [84, 70], [70, 112], [112, 52], [90, 52], [104, 20]], true); g.fill(); glowOff(g);
  },
  "sonoluminescence"(g) {
    disc(g, 0, 0, 146, "rgba(40,110,220,.14)");
    for (const [r, a] of [[42, 0.75], [68, 0.55], [96, 0.38], [124, 0.24]]) { g.strokeStyle = `rgba(150,210,255,${a})`; g.lineWidth = 3.4 - r / 60; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); }
    const fg = g.createRadialGradient(0, 0, 1, 0, 0, 62); fg.addColorStop(0, "#ffffff"); fg.addColorStop(0.25, "rgba(190,225,255,.9)"); fg.addColorStop(1, "rgba(120,170,255,0)"); disc(g, 0, 0, 62, fg);
    glowOn(g, "#bfe3ff", 20); g.strokeStyle = "#fff"; g.lineCap = "round";
    for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4, L = k % 2 ? 40 : 78; g.lineWidth = k % 2 ? 1.5 : 2.5; g.beginPath(); g.moveTo(Math.cos(a) * 10, Math.sin(a) * 10); g.lineTo(Math.cos(a) * L, Math.sin(a) * L); g.stroke(); }
    glowOff(g);
    const r = aRng(5); g.strokeStyle = "rgba(210,235,255,.55)"; g.lineWidth = 1.4;
    for (let i = 0; i < 9; i++) { const a = r() * TAU, d = 70 + r() * 60; g.beginPath(); g.arc(Math.cos(a) * d, Math.sin(a) * d, 2 + r() * 4, 0, TAU); g.stroke(); }
  },
  "double-pendulum-chaos"(g) {
    // 실제로 적분한 이중 진자 끝점 자취
    let a1 = 2.2, a2 = 2.6, w1 = 0, w2 = 0; const L = 62, dt = 0.012, G = 9.8;
    const acc = (a1, a2, w1, w2) => {
      const d = a1 - a2, den = 3 - Math.cos(2 * d);
      const b1 = (-G * 3 * Math.sin(a1) - G * Math.sin(a1 - 2 * a2) - 2 * Math.sin(d) * (w2 * w2 + w1 * w1 * Math.cos(d))) / den;
      const b2 = (2 * Math.sin(d) * (w1 * w1 * 2 + G * 2 * Math.cos(a1) + w2 * w2 * Math.cos(d))) / den;
      return [b1, b2];
    };
    const py = -86; let prev = null;
    for (let i = 0; i < 2600; i++) {
      const [b1, b2] = acc(a1, a2, w1, w2); w1 += b1 * dt; w2 += b2 * dt; a1 += w1 * dt; a2 += w2 * dt;
      const x = L * Math.sin(a1) + L * Math.sin(a2), y = py + L * Math.cos(a1) + L * Math.cos(a2);
      if (prev) { g.strokeStyle = `hsla(${300 - (i / 2600) * 120}, 90%, 70%, ${0.15 + (i / 2600) * 0.5})`; g.lineWidth = 1.4; g.beginPath(); g.moveTo(prev[0], prev[1]); g.lineTo(x, y); g.stroke(); }
      prev = [x, y];
    }
    const x1 = L * Math.sin(a1), y1 = py + L * Math.cos(a1), x2 = x1 + L * Math.sin(a2), y2 = y1 + L * Math.cos(a2);
    g.strokeStyle = INK; g.lineWidth = 4; g.lineCap = "round"; poly(g, [[0, py], [x1, y1], [x2, y2]]); g.stroke();
    g.fillStyle = "#9aa6c8"; g.fillRect(-26, py - 8, 52, 6); disc(g, 0, py, 5, INK);
    ball(g, x1, y1, 12, "#ff70b0"); ball(g, x2, y2, 12, "#7cc4ff");
  },
  "pendulum-wave"(g) {
    const top = -104;
    g.strokeStyle = INK; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(-102, top); g.lineTo(102, top); g.stroke();
    const pts = [];
    for (let i = 0; i < 13; i++) {
      const x0 = -90 + i * 15, x = x0 + 4 * Math.cos(i * 0.62), y = 40 + 30 * Math.sin(i * 0.62);
      pts.push([x, y, i]);
      g.strokeStyle = "rgba(220,230,255,.5)"; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x0, top); g.lineTo(x, y); g.stroke();
    }
    g.strokeStyle = "rgba(255,201,74,.45)"; g.lineWidth = 2; g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
    for (const [x, y, i] of pts) ball(g, x, y, 7.5, `hsl(${190 + i * 12}, 90%, 65%)`);
  },
  "brachistochrone-3d"(g) {
    const Ax = -116, Ay = -48, a = 50.4, T = 4.0;
    const at = (t) => [Ax + a * (t - Math.sin(t)), Ay + a * (1 - Math.cos(t))];
    const [Bx, By] = at(T);
    g.setLineDash([7, 7]); g.strokeStyle = "rgba(220,230,255,.5)"; g.lineWidth = 2.4; g.beginPath(); g.moveTo(Ax, Ay); g.lineTo(Bx, By); g.stroke(); g.setLineDash([]);
    const tc = 2.3, cx = Ax + a * tc, cy = Ay + a;
    g.strokeStyle = "rgba(124,196,255,.45)"; g.lineWidth = 1.6; g.beginPath(); g.arc(cx, cy, a, 0, TAU); g.stroke();
    const [px, py] = at(tc); g.beginPath(); g.moveTo(cx, cy); g.lineTo(px, py); g.stroke(); disc(g, cx, cy, 3, "#7cc4ff");
    glowOn(g, "#ffc94a", 14); g.strokeStyle = "#ffc94a"; g.lineWidth = 5; g.beginPath();
    for (let i = 0; i <= 100; i++) { const [x, y] = at((i / 100) * T); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); glowOff(g);
    disc(g, px, py, 4, "#7cc4ff");
    const [bx, by] = at(1.25); ball(g, bx - 6, by - 9, 10, "#ff70b0");
    disc(g, Ax, Ay, 5, INK); disc(g, Bx, By, 5, INK); label(g, "A", Ax - 6, Ay - 22); label(g, "B", Bx - 4, By - 22);
  },
  "atom-model-history-3d"(g) {
    // 왼쪽 위: 금박에 쏜 α 입자(하나는 되튐) / 가운데: 전자 구름 위의 보어 궤도 / 오른쪽 위: 궤도를 옮기며 나온 빛알
    const r = aRng(11);
    g.fillStyle = "#e8b84a"; g.fillRect(-76, -152, 7, 90);
    g.strokeStyle = "rgba(255,210,74,.8)"; g.lineWidth = 2.4;
    for (const y of [-142, -126, -90, -74]) { g.beginPath(); g.moveTo(-140, y); g.lineTo(-24, y + (y + 108) * 0.06); g.stroke(); }
    arrow(g, -140, -108, -82, -108, "#ffd24a", 2.6, 9); arrow(g, -82, -108, -130, -132, "#ff9a4a", 2.6, 9);
    for (let i = 0; i < 1100; i++) { const x = 20 + gauss(r) * 44, y = 34 + gauss(r) * 44; disc(g, x, y, 1.3, r() < 0.5 ? "rgba(95,184,255,.55)" : "rgba(255,173,90,.55)"); }
    g.strokeStyle = "rgba(127,231,255,.75)"; g.lineWidth = 2; for (const R of [16, 40, 72]) { g.beginPath(); g.arc(20, 34, R, 0, TAU); g.stroke(); }
    glowOn(g, "#ff6a4a", 14); ball(g, 20, 34, 9, "#ff6a4a"); glowOff(g);
    glowOn(g, "#7fe7ff", 12); disc(g, 20 + 40 * Math.cos(-0.8), 34 + 40 * Math.sin(-0.8), 6, "#bff4ff"); glowOff(g);
    glowOn(g, "#ff3b3b", 12); g.strokeStyle = "#ff5050"; g.lineWidth = 3; g.beginPath();
    for (let i = 0; i <= 60; i++) { const u = i / 60, x = 72 + u * 62, y = -20 - u * 62, s = Math.sin(u * TAU * 4) * 9; i ? g.lineTo(x + s * 0.7, y + s * 0.7) : g.moveTo(x, y); }
    g.stroke(); glowOff(g);
    label(g, "1911 → 1926", 0, 140, "#a9c4e8", "600 18px sans-serif");
  },
  "photoelectric-effect-3d"(g) {
    // 왼쪽 위에서 보라 빛알이 금속판에 닿고, 오른쪽으로 광전자가 튀어나온다 / 아래: 빨간 빛알은 튕겨 나간다
    g.fillStyle = "#9aa8bc"; g.fillRect(-120, 20, 150, 26); g.fillStyle = "rgba(255,255,255,.25)"; g.fillRect(-120, 20, 150, 5);
    const wave = (x0, y0, x1, y1, col, n) => { glowOn(g, col, 12); g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), px = -dy / L, py = dx / L;
      for (let i = 0; i <= 80; i++) { const u = i / 80, s = Math.sin(u * TAU * n) * 8 * Math.sin(Math.PI * u); const x = x0 + dx * u + px * s, y = y0 + dy * u + py * s; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); glowOff(g); };
    wave(-150, -130, -60, 14, "#b98cff", 7); wave(-110, -140, -30, 14, "#9d7bff", 7);
    wave(-10, -120, 20, 14, "#ff4a3a", 4);
    for (const [x, y, vx, vy] of [[-58, 14, 70, -70], [-30, 14, 95, -40], [-44, 14, 60, -105]]) { arrow(g, x, y, x + vx, y + vy, "#7fe7ff", 2.4, 9); glowOn(g, "#7fe7ff", 12); disc(g, x + vx, y + vy, 6, "#bff4ff"); glowOff(g); }
    label(g, "E = hf", 72, -112, "#ffd24a", "700 22px sans-serif");
    label(g, "1887 → 1905", 0, 140, "#a9c4e8", "600 18px sans-serif");
  },
  "laser-principle-3d"(g) {
    // 두 거울 사이의 루비 막대, 안에서 오가는 빛, 오른쪽 부분 반사 거울로 나가는 레이저 빛 / 위: 유도 방출 쌍둥이 빛알
    const r = aRng(7);
    g.fillStyle = "#c8d4e6"; g.fillRect(-132, -20, 8, 76); g.fillStyle = "rgba(170,220,255,.6)"; g.fillRect(56, -20, 6, 76);
    const rg = g.createLinearGradient(0, -2, 0, 40); rg.addColorStop(0, "rgba(255,120,150,.75)"); rg.addColorStop(1, "rgba(150,20,50,.75)");
    g.fillStyle = rg; g.beginPath(); g.roundRect(-112, -2, 158, 40, 8); g.fill();
    for (let i = 0; i < 46; i++) disc(g, -106 + r() * 146, 2 + r() * 32, 2.2, r() < 0.7 ? "#ffb347" : "#7fa8d8");
    glowOn(g, "#ff3030", 14); g.strokeStyle = "#ff4040"; g.lineWidth = 3; g.beginPath(); g.moveTo(-124, 18); g.lineTo(56, 18); g.stroke();
    g.lineWidth = 7; g.beginPath(); g.moveTo(62, 18); g.lineTo(136, 18); g.stroke(); glowOff(g);
    g.strokeStyle = "rgba(230,236,250,.8)"; g.lineWidth = 2.4; g.beginPath();
    for (let i = 0; i <= 200; i++) { const u = i / 200, x = -116 + u * 166, a = u * TAU * 7; const y = 18 + Math.sin(a) * 34, z = Math.cos(a); if (z > 0 || i === 0) { i ? g.lineTo(x, y) : g.moveTo(x, y); } else g.moveTo(x, y); } g.stroke();
    const tw = (y0) => { glowOn(g, "#ff3b3b", 10); g.strokeStyle = "#ff5050"; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60, x = -40 + u * 120, y = y0 + Math.sin(u * TAU * 4) * 8; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); glowOff(g); };
    tw(-112); tw(-84);
    label(g, "×2", 104, -98, "#ffd24a", "700 22px sans-serif");
    label(g, "1917 → 1960", 0, 140, "#a9c4e8", "600 18px sans-serif");
  },
  "standard-model-3d"(g) {
    // 가운데: 양성자 속 세 쿼크(빨강·초록·파랑)와 글루온 용수철 / 위: 기본 입자 4×4 표 + 힉스
    const P = [[-36, 26, "#ff5a5a", "u"], [36, 26, "#4aa8ff", "u"], [0, 80, "#4fe08a", "d"]];
    const pg = g.createRadialGradient(0, 44, 10, 0, 44, 72); pg.addColorStop(0, "rgba(255,170,150,.28)"); pg.addColorStop(1, "rgba(255,120,120,.05)");
    g.fillStyle = pg; g.beginPath(); g.arc(0, 44, 72, 0, TAU); g.fill(); g.strokeStyle = "rgba(255,190,170,.45)"; g.lineWidth = 2; g.stroke();
    glowOn(g, "#fff2b0", 10); g.strokeStyle = "#fff2c0"; g.lineWidth = 2.6;
    for (let k = 0; k < 3; k++) { const [x0, y0] = P[k], [x1, y1] = P[(k + 1) % 3], dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L; g.beginPath();
      for (let i = 0; i <= 80; i++) { const u = i / 80, s = Math.sin(u * TAU * 6) * 6; const x = x0 + dx * u + nx * s, y = y0 + dy * u + ny * s; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    glowOff(g);
    for (const [x, y, c, t] of P) { glowOn(g, c, 16); ball(g, x, y, 15, c); glowOff(g); label(g, t, x, y + 1, "#ffffff", "italic 700 17px serif"); }
    const C = ["#c39bff", "#c39bff", "#c39bff", "#ffb347", "#7be3a4", "#7be3a4", "#7be3a4", "#ff8a5a"];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const x = -76 + c * 36, y = -120 + r * 34, col = r ? C[4 + c] : C[c];
      g.fillStyle = col + "55"; g.strokeStyle = col; g.lineWidth = 1.6; g.beginPath(); g.roundRect(x, y, 30, 28, 5); g.fill(); g.stroke(); }
    glowOn(g, "#ffd24a", 14); ball(g, 90, -73, 13, "#ffd24a"); glowOff(g); label(g, "H", 90, -72, "#3a2a00", "800 14px sans-serif");
    label(g, "1964 → 2012", 0, 138, "#a9c4e8", "600 18px sans-serif");
  },
  "lorentz-force-3d"(g) {
    // 화면 안쪽 자기장(⊗) 격자 위에서 원을 그리는 전자, 속도(초록)와 힘(노랑)
    g.strokeStyle = "rgba(111,141,255,.5)"; g.lineWidth = 1.4;
    for (let r = -3; r <= 3; r++) for (let c = -3; c <= 3; c++) { const x = c * 36, y = r * 36 - 4; if (x * x + y * y > 120 * 120) continue;
      g.beginPath(); g.arc(x, y, 6, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(x - 4, y - 4); g.lineTo(x + 4, y + 4); g.moveTo(x + 4, y - 4); g.lineTo(x - 4, y + 4); g.stroke(); }
    glowOn(g, "#4fd8ff", 16); g.strokeStyle = "#7fe6ff"; g.lineWidth = 3.2; g.beginPath(); g.arc(0, -4, 78, 0.35, TAU - 0.15); g.stroke(); glowOff(g);
    const ex = 78 * Math.cos(-0.15), ey = -4 + 78 * Math.sin(-0.15);
    const arrow = (x0, y0, x1, y1, c) => { const a = Math.atan2(y1 - y0, x1 - x0); glowOn(g, c, 10); g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - 10 * Math.cos(a), y1 - 10 * Math.sin(a)); g.stroke();
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - 16 * Math.cos(a - 0.4), y1 - 16 * Math.sin(a - 0.4)); g.lineTo(x1 - 16 * Math.cos(a + 0.4), y1 - 16 * Math.sin(a + 0.4)); g.closePath(); g.fill(); glowOff(g); };
    arrow(ex, ey, ex + 14, ey + 58, "#5dff9a"); arrow(ex, ey, ex - 56, ey + 6, "#ffd24a");
    glowOn(g, "#bff4ff", 18); ball(g, ex, ey, 10, "#bff4ff"); glowOff(g);
    label(g, "v", ex + 30, ey + 58, "#5dff9a", "italic 700 20px serif"); label(g, "F", ex - 54, ey - 12, "#ffd24a", "italic 700 20px serif");
    label(g, "F = qv × B", 0, 138, "#a9c4e8", "italic 600 19px serif");
  },
  "particle-accelerator-3d"(g) {
    // 원형 가속기 고리, 마주 도는 두 다발, 앞쪽 검출기에서 터져 나오는 색색의 비적
    glowOn(g, "#58c8ff", 16); g.strokeStyle = "#58c8ff"; g.lineWidth = 7; g.beginPath(); g.ellipse(0, -40, 122, 50, 0, 0, TAU); g.stroke(); glowOff(g);
    g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 1.5; g.beginPath(); g.ellipse(0, -40, 122, 50, 0, 0, TAU); g.stroke();
    for (const [an, c] of [[-2.2, "#ffa24a"], [-0.9, "#4aa8ff"]]) { const x = 122 * Math.cos(an), y = -40 + 50 * Math.sin(an); glowOn(g, c, 18); ball(g, x, y, 9, c); glowOff(g); }
    const cx = 0, cy = 10;
    g.fillStyle = "rgba(20,28,48,.85)"; g.strokeStyle = "#9aa6c8"; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, 34, 0, TAU); g.fill(); g.stroke();
    g.strokeStyle = "rgba(154,166,200,.5)"; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, 22, 0, TAU); g.stroke();
    const trk = [["#46f59a", 0.3, 1], ["#ff5c70", 1.9, -1], ["#5cb6ff", 2.8, 1], ["#ffb347", 4.0, -1], ["#c792ff", 5.1, 1], ["#5cb6ff", 0.9, -1], ["#46f59a", 3.4, -1]];
    g.lineWidth = 2.6; g.lineCap = "round";
    for (const [c, a, sg] of trk) { glowOn(g, c, 10); g.strokeStyle = c; g.beginPath(); g.moveTo(cx, cy);
      const L = 96, ex = cx + L * Math.cos(a), ey = cy + L * 0.8 * Math.sin(a), mx = cx + L * 0.5 * Math.cos(a + 0.35 * sg), my = cy + L * 0.4 * Math.sin(a + 0.35 * sg);
      g.quadraticCurveTo(mx, my, ex, ey); g.stroke(); glowOff(g); }
    glowOn(g, "#fff6d8", 22); ball(g, cx, cy, 7, "#fff6d8"); glowOff(g);
    label(g, "√s = 1960 GeV", 0, 132, "#a9c4e8", "600 18px 'Noto Sans KR'");
  },
  // ── 화학 ──
  "periodic-table-3d"(g) {
    const s = 12, st = 14, x0 = -126, y0 = -36;
    const col = (c) => (c < 2 ? "255,138,138" : c < 12 ? "124,196,255" : c < 17 ? "123,227,164" : "195,164,255");
    const cell = (x, y, rgb, a = 0.55) => { g.fillStyle = `rgba(${rgb},${a})`; g.strokeStyle = `rgba(${rgb},.95)`; g.lineWidth = 1; g.beginPath(); g.rect(x, y, s, s); g.fill(); g.stroke(); };
    for (let r = 0; r < 7; r++) for (let c = 0; c < 18; c++) {
      if (r === 0 && c > 0 && c < 17) continue;
      if ((r === 1 || r === 2) && c > 1 && c < 12) continue;
      cell(x0 + c * st, y0 + r * st, col(c));
    }
    for (let r = 0; r < 2; r++) for (let c = 0; c < 14; c++) cell(x0 + (c + 3) * st, y0 + 7 * st + 6 + r * st, "255,201,74");
    const cx = x0 + 13 * st, cy = y0 + 1 * st;
    glowOn(g, "#7be3a4", 18); g.fillStyle = "#ffffff"; g.fillRect(cx, cy, s, s); glowOff(g);
    g.strokeStyle = "rgba(123,227,164,.8)"; g.lineWidth = 1.6; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(cx + s / 2, cy); g.lineTo(28, -78); g.stroke(); g.setLineDash([]);
    const tg = g.createLinearGradient(-34, -134, 34, -70); tg.addColorStop(0, "rgba(123,227,164,.45)"); tg.addColorStop(1, "rgba(30,60,60,.6)");
    g.fillStyle = tg; g.strokeStyle = "#7be3a4"; g.lineWidth = 3; g.beginPath(); g.roundRect(-34, -134, 68, 64, 8); g.fill(); g.stroke();
    label(g, "6", -22, -122, INK, "600 14px 'Noto Sans KR'"); label(g, "C", 0, -99, "#ffffff", "800 38px 'Noto Sans KR'");
    // 원자 모형(전자 궤도)
    g.strokeStyle = "rgba(124,196,255,.75)"; g.lineWidth = 1.6;
    for (const [rr, n, ph] of [[54, 2, 0.4], [76, 4, 1.1]]) { g.beginPath(); g.ellipse(-82, -96, rr * 0.55, rr * 0.35, -0.5, 0, TAU); g.stroke(); }
    ball(g, -82, -96, 7, "#ff8a8a"); disc(g, -82 + 29.7 * 0.88, -96 - 29.7 * 0.48 + 6, 3.5, "#7cc4ff"); disc(g, -82 - 30, -96 + 12, 3.5, "#7cc4ff");
  },
  "reaction-lab-3d"(g) {
    const stick = (x1, y1, x2, y2, w = 7) => { g.strokeStyle = "#8f98bd"; g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
    stick(-98, -84, -64, -84); ball(g, -98, -84, 13, "#f2f4ff"); ball(g, -64, -84, 13, "#f2f4ff");
    label(g, "+", -22, -86, INK, "700 34px 'Noto Sans KR'");
    stick(26, -90, 74, -90, 5); stick(26, -78, 74, -78, 5); ball(g, 26, -84, 18, "#ff5c5c"); ball(g, 74, -84, 18, "#ff5c5c");
    glowOn(g, "#ffc94a", 14); arrow(g, 0, -52, 0, -6, "#ffc94a", 5, 16); glowOff(g);
    const ox = 0, oy = 52, d = 54, ang = (104.5 / 2) * (Math.PI / 180);
    const h1 = [ox - d * Math.sin(ang), oy + d * Math.cos(ang)], h2 = [ox + d * Math.sin(ang), oy + d * Math.cos(ang)];
    stick(ox, oy, ...h1, 9); stick(ox, oy, ...h2, 9);
    ball(g, ox, oy, 31, "#ff5c5c"); ball(g, ...h1, 18, "#f2f4ff"); ball(g, ...h2, 18, "#f2f4ff");
    label(g, "104.5°", 0, 118, "rgba(233,237,255,.75)", "500 16px 'Noto Sans KR'");
  },
  "molecular-geometry-3d"(g) {
    // 물 분자: 굽은 결합, 보라 비공유 전자쌍 두 개, 금빛 쌍극자 화살표
    const ox = 0, oy = -6, d = 70, an = (104.5 / 2) * (Math.PI / 180);
    const h1 = [ox - d * Math.sin(an), oy + d * Math.cos(an)], h2 = [ox + d * Math.sin(an), oy + d * Math.cos(an)];
    for (const sx of [-1, 1]) { const gr = g.createRadialGradient(ox + sx * 30, oy - 52, 4, ox + sx * 30, oy - 52, 44); gr.addColorStop(0, "rgba(199,125,255,.75)"); gr.addColorStop(1, "rgba(199,125,255,0)");
      g.fillStyle = gr; g.beginPath(); g.ellipse(ox + sx * 30, oy - 52, 26, 42, sx * 0.55, 0, TAU); g.fill(); }
    g.strokeStyle = "#9aa3c7"; g.lineWidth = 10; g.lineCap = "round"; for (const h of [h1, h2]) { g.beginPath(); g.moveTo(ox, oy); g.lineTo(...h); g.stroke(); }
    ball(g, ox, oy, 34, "#ff5c5c"); ball(g, ...h1, 20, "#f2f4ff"); ball(g, ...h2, 20, "#f2f4ff");
    label(g, "δ−", ox, oy - 2, "#ffffff", "700 20px sans-serif"); label(g, "δ+", h1[0], h1[1] + 34, "#7fc8ff", "700 18px sans-serif"); label(g, "δ+", h2[0], h2[1] + 34, "#7fc8ff", "700 18px sans-serif");
    glowOn(g, "#ffc94a", 14); arrow(g, 0, 112, 0, 48, "#ffc94a", 5, 16); glowOff(g);
    label(g, "104.5°", 96, -40, "#ffd24a", "700 20px sans-serif");
  },
  "orbital-hybrid-3d"(g) {
    // 가운데 s 구름 + 세 방향 p 아령(두 위상 색) / 위: sp³ 혼성 오비탈 네 갈래
    const r = aRng(5);
    for (let i = 0; i < 700; i++) { const a = r() * TAU, rr = Math.abs(gauss(r)) * 22; disc(g, Math.cos(a) * rr, 30 + Math.sin(a) * rr, 1.2, "rgba(127,231,255,.6)"); }
    const lobe = (x, y, ang, L, W, col) => { g.save(); g.translate(x, y); const gr = g.createRadialGradient(L * 0.55, 0, 2, L * 0.5, 0, L * 0.6); gr.addColorStop(0, col.replace(",.0)", ",.9)")); gr.addColorStop(1, col.replace(",.0)", ",.15)"));
      g.rotate(ang); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(L * 0.3, -W, L, -W, L, 0); g.bezierCurveTo(L, W, L * 0.3, W, 0, 0); g.fill(); g.restore(); };
    lobe(0, 30, 0, 110, 30, "rgba(255,110,110,.0)"); lobe(0, 30, Math.PI, 110, 30, "rgba(90,150,255,.0)");
    lobe(0, 30, 0.6, 80, 22, "rgba(255,110,110,.0)"); lobe(0, 30, 0.6 + Math.PI, 80, 22, "rgba(90,150,255,.0)");
    for (const a of [-Math.PI / 2, -Math.PI / 2 + 1.91, -Math.PI / 2 - 1.91]) lobe(0, -78, a, 54, 18, "rgba(123,227,164,.0)");
    lobe(0, -78, Math.PI / 2 + 0.4, 26, 12, "rgba(123,227,164,.0)");
    disc(g, 0, -78, 5, INK); disc(g, 0, 30, 5, INK);
    label(g, "sp³", 78, -100, "#7be3a4", "700 22px sans-serif");
    label(g, "s · p · d", 0, 130, "#a9c4e8", "600 18px sans-serif");
  },
  "crystal-lattice-3d"(g) {
    // 면심 입방 단위 세포(정육면체 투시) — 꼭짓점과 면 중심의 원자
    const s = 74, k = 0.42, P = (x, y, z) => [(x - z * k) * s * 0.0 + (x - 0.5) * s * 1.6 + z * s * 0.62 - 20, (0.5 - y) * s * 1.6 - z * s * 0.5 + 24];
    const V = []; for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) V.push([x, y, z]);
    g.strokeStyle = "rgba(127,231,255,.75)"; g.lineWidth = 2.4;
    for (const a of V) for (const b of V) { const df = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]); if (df === 1 && a < b) { g.beginPath(); g.moveTo(...P(...a)); g.lineTo(...P(...b)); g.stroke(); } }
    const F = [[0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5]];
    const all = [...V.map((v) => [v, "#7cc4ff", 15]), ...F.map((v) => [v, "#c77dff", 17])].sort((A, B) => B[0][2] - A[0][2]);
    for (const [v, c, r] of all) { glowOn(g, c, 8); ball(g, ...P(...v), r, c); glowOff(g); }
    label(g, "FCC · 74%", 0, 140, "#a9c4e8", "600 18px sans-serif");
  },
  "alkali-metal-3d"(g) {
    // 수조 속 물 위에서 보라색 불꽃을 내며 타는 칼륨 조각, 분홍빛 페놀프탈레인, 수소 거품
    const r = aRng(7);
    const wg = g.createLinearGradient(0, 10, 0, 120); wg.addColorStop(0, "rgba(120,190,255,.35)"); wg.addColorStop(1, "rgba(255,110,190,.45)");
    g.fillStyle = wg; g.fillRect(-118, 14, 236, 104);
    const pk = g.createRadialGradient(0, 30, 4, 0, 40, 90); pk.addColorStop(0, "rgba(255,90,190,.65)"); pk.addColorStop(1, "rgba(255,90,190,0)");
    g.fillStyle = pk; g.fillRect(-118, 14, 236, 104);
    g.strokeStyle = "rgba(200,225,255,.8)"; g.lineWidth = 3; poly(g, [[-120, -40], [-120, 120], [120, 120], [120, -40]]); g.stroke();
    g.strokeStyle = "rgba(160,210,255,.9)"; g.lineWidth = 2; g.beginPath(); g.moveTo(-118, 14); g.lineTo(118, 14); g.stroke();
    for (let i = 0; i < 14; i++) { const x = gauss(r) * 26, y = 20 + r() * 90; g.strokeStyle = "rgba(230,245,255,.7)"; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 2 + r() * 3, 0, TAU); g.stroke(); }
    glowOn(g, "#c77dff", 30);
    for (const [w, h, c] of [[46, 110, "rgba(170,110,255,.55)"], [30, 82, "rgba(205,150,255,.8)"], [14, 50, "rgba(245,225,255,.95)"]]) {
      g.fillStyle = c; g.beginPath(); g.moveTo(-w, 10); g.quadraticCurveTo(-w * 0.9, 10 - h * 0.5, 0, 10 - h); g.quadraticCurveTo(w * 0.9, 10 - h * 0.5, w, 10); g.closePath(); g.fill();
    }
    glowOff(g);
    ball(g, 0, 10, 11, "#d9dde6");
    glowOn(g, "#ffd24a", 10);
    for (let i = 0; i < 12; i++) { const a = -Math.PI * (0.1 + 0.8 * r()), d = 40 + r() * 60; disc(g, Math.cos(a) * d, 8 + Math.sin(a) * d, 2.2, "#ffe08a"); }
    glowOff(g);
    label(g, "K", 0, -118, "#e3c9ff", "600 22px sans-serif");
  },
  "electrochem-cell-3d"(g) {
    // 다니엘 전지 — 두 비커, 아연판·구리판, 염다리, 도선 위 전자
    const bk = (x, col) => { g.fillStyle = col; g.fillRect(x - 46, 20, 92, 86); g.strokeStyle = "rgba(200,225,255,.85)"; g.lineWidth = 3; poly(g, [[x - 48, -6], [x - 48, 108], [x + 48, 108], [x + 48, -6]]); g.stroke(); };
    bk(-64, "rgba(200,210,225,.28)"); bk(64, "rgba(70,140,255,.45)");
    g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(-40, 60); g.lineTo(-40, 0); g.lineTo(40, 0); g.lineTo(40, 60); g.stroke();
    g.strokeStyle = "rgba(245,240,215,.9)"; g.lineWidth = 8; g.stroke(); g.lineCap = "butt";
    g.fillStyle = "#9aa3ad"; g.fillRect(-86, -40, 14, 120); g.fillStyle = "#d9864a"; g.fillRect(72, -40, 18, 120);
    g.strokeStyle = "#ffd24a"; g.lineWidth = 3; g.beginPath(); g.moveTo(-79, -40); g.lineTo(-79, -100); g.lineTo(81, -100); g.lineTo(81, -40); g.stroke();
    g.fillStyle = "#14203a"; g.strokeStyle = "#ffd24a"; g.beginPath(); g.arc(0, -100, 22, 0, TAU); g.fill(); g.stroke();
    label(g, "V", 0, -99, "#ffd24a", "700 20px sans-serif");
    glowOn(g, "#7cf0ff", 12); for (const x of [-60, -40, 40, 60]) disc(g, x, -100, 5, "#7cf0ff"); glowOff(g);
    arrow(g, -58, -118, -30, -118, "#7cf0ff", 3, 9); arrow(g, 30, -118, 58, -118, "#7cf0ff", 3, 9);
    label(g, "Zn", -79, 130, "#c9d2dc", "600 18px sans-serif"); label(g, "Cu", 81, 130, "#f0a774", "600 18px sans-serif");
  },
  "battery-chemistry-3d"(g) {
    // 리튬 이온 전지 단면 — 흑연 층(−)과 CoO₂ 층(+) 사이를 오가는 Li⁺
    const L = -118, Rr = 118;
    g.fillStyle = "#d58a4a"; g.fillRect(L, -100, 10, 200); g.fillStyle = "#c9d2dc"; g.fillRect(Rr - 10, -100, 10, 200);
    for (let i = 0; i < 6; i++) { const y = -84 + i * 33; g.strokeStyle = "rgba(160,170,190,.9)"; g.lineWidth = 5; g.beginPath(); g.moveTo(L + 16, y); g.lineTo(-36, y); g.stroke(); }
    for (let i = 0; i < 6; i++) { const y = -84 + i * 33; g.strokeStyle = "#4f7cff"; g.lineWidth = 6; g.beginPath(); g.moveTo(36, y); g.lineTo(Rr - 16, y); g.stroke(); for (let x = 44; x < Rr - 16; x += 14) disc(g, x, y, 3.2, "#ff5a5a"); }
    g.fillStyle = "rgba(220,230,255,.14)"; g.fillRect(-8, -100, 16, 200); g.strokeStyle = "rgba(220,230,255,.6)"; g.lineWidth = 1.5; g.strokeRect(-8, -100, 16, 200);
    glowOn(g, "#c77dff", 12);
    for (const [x, y] of [[-90, -68], [-60, -35], [-80, -2], [-52, 31], [-96, 64], [70, -67], [92, -34], [60, 32], [84, 65]]) ball(g, x, y, 7, "#c77dff");
    glowOff(g);
    arrow(g, -30, 14, 28, 14, "#e3c9ff", 4, 11);
    label(g, "Li⁺", 0, -112, "#e3c9ff", "600 20px sans-serif");
    label(g, "−", L + 5, 122, "#f0a774", "700 22px sans-serif"); label(g, "+", Rr - 5, 122, "#c9d2dc", "700 22px sans-serif");
  },
  "gas-laws-3d"(g) {
    // 피스톤 실린더 — 추, 분자, 압력계
    const r = aRng(5);
    g.strokeStyle = "rgba(200,225,255,.85)"; g.lineWidth = 3; poly(g, [[-80, -70], [-80, 120], [80, 120], [80, -70]]); g.stroke();
    g.fillStyle = "rgba(124,196,255,.10)"; g.fillRect(-78, -30, 156, 148);
    const pg = g.createLinearGradient(0, -46, 0, -30); pg.addColorStop(0, "#c9d2dc"); pg.addColorStop(1, "#6d7784");
    g.fillStyle = pg; g.fillRect(-78, -46, 156, 16);
    g.fillStyle = "#5c6573"; g.fillRect(-36, -86, 72, 40); g.fillStyle = "#7d8796"; g.fillRect(-26, -120, 52, 34);
    label(g, "추", 0, -66, "#e9edff", "600 16px sans-serif");
    const cols = ["#4fa3ff", "#7cf0ff", "#ffd24a", "#ff8a5c"];
    for (let i = 0; i < 26; i++) {
      const x = -66 + r() * 132, y = -16 + r() * 124, c = cols[(r() * 4) | 0];
      glowOn(g, c, 8); ball(g, x, y, 6, c); glowOff(g);
      const a = r() * TAU; g.strokeStyle = c; g.globalAlpha = 0.45; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - Math.cos(a) * 16, y - Math.sin(a) * 16); g.stroke(); g.globalAlpha = 1;
    }
    g.fillStyle = "#14203a"; g.strokeStyle = "#e9edff"; g.lineWidth = 3; g.beginPath(); g.arc(108, -6, 24, 0, TAU); g.fill(); g.stroke();
    g.strokeStyle = "#ff6b6b"; g.beginPath(); g.moveTo(108, -6); g.lineTo(122, -20); g.stroke();
    g.strokeStyle = "#e9edff"; g.beginPath(); g.moveTo(84, -6); g.lineTo(80, -6); g.stroke();
    label(g, "PV = nRT", -10, 142, "#a9c4e8");
  },

  // ── 생물 ──
  "dna-rna-3d"(g) {
    const A = 56, k = TAU / 132, ph = Math.PI * 0.78;
    const pairs = [["#ff6b6b", "#ffc94a"], ["#66e09a", "#7cc4ff"], ["#ffc94a", "#ff6b6b"], ["#7cc4ff", "#66e09a"]];
    const strand = (y, p) => [A * Math.sin(k * y + p), Math.cos(k * y + p)];
    const segs = (front) => {
      for (const [p, c] of [[0, "124,196,255"], [ph, "255,112,176"]]) for (let y = -136; y < 136; y += 3) {
        const [x1, z1] = strand(y, p), [x2] = strand(y + 3, p);
        if (front !== z1 >= 0) continue;
        g.strokeStyle = `rgba(${c},${front ? 1 : 0.42})`; g.lineWidth = front ? 8 : 6; g.lineCap = "round";
        g.beginPath(); g.moveTo(x1, y); g.lineTo(x2, y + 3); g.stroke();
      }
    };
    segs(false);
    let j = 0;
    for (let y = -130; y <= 130; y += 11, j++) {
      const [x1, z1] = strand(y, 0), [x2, z2] = strand(y, ph), m = (x1 + x2) / 2, [c1, c2] = pairs[j % 4], a = 0.55 + 0.35 * ((z1 + z2) / 2 + 1) / 2;
      g.globalAlpha = a; g.lineWidth = 4; g.lineCap = "butt";
      g.strokeStyle = c1; g.beginPath(); g.moveTo(x1, y); g.lineTo(m, y); g.stroke();
      g.strokeStyle = c2; g.beginPath(); g.moveTo(m, y); g.lineTo(x2, y); g.stroke();
    }
    g.globalAlpha = 1; segs(true);
  },
  "cell-3d"(g) {
    const r = aRng(21);
    glowOn(g, "#f58ac4", 18);
    const mg = g.createRadialGradient(-20, -20, 20, 0, 0, 130); mg.addColorStop(0, "rgba(245,138,196,.10)"); mg.addColorStop(1, "rgba(245,138,196,.30)");
    blob(g, 0, 0, (t) => 120 + 7 * Math.sin(3 * t + 0.5) + 5 * Math.sin(5 * t + 1.2)); g.fillStyle = mg; g.fill(); g.strokeStyle = "#f58ac4"; g.lineWidth = 4; g.stroke(); glowOff(g);
    g.strokeStyle = "rgba(190,170,255,.55)"; g.lineWidth = 2.2;
    for (let i = 0; i < 4; i++) { g.beginPath(); for (let t = 0; t <= 1; t += 0.02) { const a = 2.0 + t * 2.0, rr = 56 + i * 8 + 4 * Math.sin(t * 18 + i); const x = -15 + rr * Math.cos(a), y = -8 + rr * Math.sin(a); t ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    const ng = g.createRadialGradient(-24, -16, 6, -15, -8, 44); ng.addColorStop(0, "#9f92ff"); ng.addColorStop(1, "#3d3299");
    disc(g, -15, -8, 44, ng); g.strokeStyle = "#c9c1ff"; g.lineWidth = 2.5; g.beginPath(); g.arc(-15, -8, 44, 0, TAU); g.stroke();
    disc(g, -8, -2, 14, "#251c66");
    for (const [x, y, a] of [[62, -50, 0.6], [74, 34, -0.9], [-60, 72, 0.2], [20, 86, 1.3]]) {
      g.save(); g.translate(x, y); g.rotate(a);
      g.fillStyle = "#ff9a5a"; g.strokeStyle = "#ffd0a8"; g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, 22, 11, 0, 0, TAU); g.fill(); g.stroke();
      g.strokeStyle = "#a84a1a"; g.lineWidth = 1.6; g.beginPath(); for (let i = 0; i <= 8; i++) g.lineTo(-17 + i * 4.2, i % 2 ? 6 : -6); g.stroke(); g.restore();
    }
    g.strokeStyle = "#ffc94a"; g.lineWidth = 3.5; g.lineCap = "round";
    for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(46, 82 - i * 7, 26 - i * 2, -2.6, -0.6); g.stroke(); }
    for (let i = 0; i < 60; i++) { const a = r() * TAU, d = 50 + r() * 62; disc(g, -10 + Math.cos(a) * d, Math.sin(a) * d, 1.8, "rgba(255,230,250,.8)"); }
  },
  "cell-division-3d"(g) {
    const o = 50, R = 72, cut = 0.62;
    g.beginPath(); g.arc(-o, 0, R, cut, TAU - cut); g.arc(o, 0, R, Math.PI + cut, Math.PI - cut + TAU); g.closePath();
    const mg = g.createLinearGradient(-120, 0, 120, 0); mg.addColorStop(0, "rgba(245,138,196,.28)"); mg.addColorStop(0.5, "rgba(245,138,196,.1)"); mg.addColorStop(1, "rgba(245,138,196,.28)");
    g.fillStyle = mg; g.fill(); glowOn(g, "#f58ac4", 16); g.strokeStyle = "#f58ac4"; g.lineWidth = 4; g.stroke(); glowOff(g);
    g.strokeStyle = "rgba(210,225,255,.45)"; g.lineWidth = 1.3;
    for (const s of [-1, 1]) {
      for (const y of [-30, -10, 10, 30]) { g.beginPath(); g.moveTo(s * 96, 0); g.lineTo(s * 60, y); g.stroke(); }
      for (const a of [-1.1, -0.6, 0.6, 1.1]) { g.beginPath(); g.moveTo(s * 96, 0); g.lineTo(s * 96 - s * 22 * Math.cos(a) * -1, 22 * Math.sin(a)); g.stroke(); }
    }
    for (const y of [-14, 0, 14]) { g.beginPath(); g.moveTo(-40, y * 1.3); g.lineTo(40, y * 1.3); g.stroke(); }
    for (const s of [-1, 1]) { glowOn(g, "#ffe08a", 10); disc(g, s * 96, 0, 5, "#ffe08a"); glowOff(g); }
    const cols = ["#ff70b0", "#7cc4ff", "#ffc94a", "#66e09a"];
    g.lineCap = "round"; g.lineWidth = 7;
    for (const s of [-1, 1]) [-30, -10, 10, 30].forEach((y, i) => {
      g.strokeStyle = cols[i]; g.beginPath(); g.moveTo(s * 38, y - 10); g.lineTo(s * 60, y); g.lineTo(s * 38, y + 10); g.stroke();
    });
  },
  "boids-3d"(g) {
    const r = aRng(9);
    for (let i = 0; i < 46; i++) {
      const t = r(), a = -2.5 + t * 3.6, rad = 78 + gauss(r) * 20, x = rad * Math.cos(a) + 8, y = rad * Math.sin(a) * 0.82 + 10;
      const h = a + Math.PI / 2 + gauss(r) * 0.18, s = 6 + r() * 5;
      g.save(); g.translate(x, y); g.rotate(h); g.globalAlpha = 0.65 + r() * 0.35;
      g.fillStyle = r() < 0.2 ? "#ffffff" : r() < 0.5 ? "#9fe0ff" : "#7cc4ff";
      g.beginPath(); g.ellipse(0, 0, s * 1.4, s * 0.55, 0, 0, TAU); g.fill();
      poly(g, [[-s * 1.2, 0], [-s * 2.1, -s * 0.6], [-s * 2.1, s * 0.6]], true); g.fill(); g.restore();
    }
    g.globalAlpha = 1;
    g.strokeStyle = "rgba(255,201,74,.5)"; g.lineWidth = 1.5; g.setLineDash([4, 6]); g.beginPath(); g.arc(8, 10, 32, 0, TAU); g.stroke(); g.setLineDash([]);
  },
  "murmuration-ergodic"(g) {
    const sky = g.createLinearGradient(0, -146, 0, 146); sky.addColorStop(0, "rgba(60,40,110,0)"); sky.addColorStop(0.6, "rgba(255,120,110,.22)"); sky.addColorStop(1, "rgba(255,170,90,.45)");
    g.fillStyle = sky; g.fillRect(-150, -150, 300, 300);
    const r = aRng(13);
    for (let i = 0; i < 1400; i++) {
      const u = r(), cx = -118 + 236 * u, cy = 34 * Math.sin(TAU * u * 1.1 + 0.6) - 18 + 14 * Math.sin(TAU * u * 2.7);
      const w = 40 * Math.pow(Math.sin(Math.PI * u), 0.8) * (1 + 0.45 * Math.sin(7 * u));
      const x = cx + gauss(r) * 6, y = cy + gauss(r) * w * 0.55;
      g.fillStyle = `rgba(255,238,248,${0.35 + r() * 0.5})`; g.fillRect(x, y, 1.3 + r() * 1.2, 1.1 + r());
    }
    g.strokeStyle = "rgba(255,238,248,.85)"; g.lineWidth = 2; g.lineCap = "round";
    for (const [x, y, s] of [[86, -92, 9], [104, -78, 7], [-96, 88, 8]]) { g.beginPath(); g.moveTo(x - s, y - s * 0.4); g.quadraticCurveTo(x - s * 0.4, y - s * 0.6, x, y); g.quadraticCurveTo(x + s * 0.4, y - s * 0.6, x + s, y - s * 0.4); g.stroke(); }
  },
  "differential-growth-3d"(g) {
    for (let k = 0; k < 3; k++) {
      blob(g, 0, 6, (t) => 104 - k * 30 + (15 - 4 * k) * Math.sin(9 * t + k) + (7 - k) * Math.sin(21 * t + 2 * k) + 3 * Math.sin(37 * t + k), 600);
      const fg = g.createRadialGradient(0, 0, 10, 0, 6, 120 - k * 30); fg.addColorStop(0, `rgba(255,${190 - k * 20},${200 - k * 20},.95)`); fg.addColorStop(1, `rgba(${210 - k * 20},${60 + k * 20},${110 + k * 10},.9)`);
      g.fillStyle = fg; g.fill(); glowOn(g, "#ff8fb8", 10); g.strokeStyle = "rgba(255,220,235,.9)"; g.lineWidth = 2; g.stroke(); glowOff(g);
    }
  },
  "neuron-3d"(g) {
    const r = aRng(17);
    const branch = (x, y, a, len, w, d) => {
      const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
      g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x2) / 2 + gauss(r) * 6, (y + y2) / 2 + gauss(r) * 6, x2, y2); g.stroke();
      if (d > 0) for (const s of [-1, 1]) branch(x2, y2, a + s * (0.35 + r() * 0.3), len * 0.68, w * 0.62, d - 1);
    };
    const sx = -66, sy = -26;
    g.strokeStyle = "#f58ac4"; g.lineCap = "round"; glowOn(g, "#f58ac4", 8);
    for (const a of [-2.7, -2.05, -1.45, 2.85, 2.25, 1.75]) branch(sx + Math.cos(a) * 18, sy + Math.sin(a) * 18, a, 30, 6, 2);
    const P = [[sx + 20, sy + 10], [10, 0], [40, 70], [112, 74]];
    const bz = (t) => { const u = 1 - t; return [0, 1].map((i) => u ** 3 * P[0][i] + 3 * u * u * t * P[1][i] + 3 * u * t * t * P[2][i] + t ** 3 * P[3][i]); };
    g.lineWidth = 4; g.beginPath(); for (let i = 0; i <= 60; i++) { const [x, y] = bz(i / 60); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); glowOff(g);
    const [ex, ey] = bz(1); g.lineWidth = 3;
    for (const a of [-0.6, 0, 0.6]) { const x2 = ex + Math.cos(a) * 18, y2 = ey + Math.sin(a) * 18; g.beginPath(); g.moveTo(ex, ey); g.lineTo(x2, y2); g.stroke(); disc(g, x2, y2, 5, "#ffc94a"); }
    const segs = 5;
    for (let i = 0; i < segs; i++) {
      const t0 = 0.1 + i * 0.165, t1 = t0 + 0.13;
      g.strokeStyle = i === 2 ? "#ffe9b8" : "#ffe2a8"; g.lineWidth = 15; g.lineCap = "round"; g.beginPath();
      for (let j = 0; j <= 12; j++) { const [x, y] = bz(t0 + ((t1 - t0) * j) / 12); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    }
    const [nx, ny] = bz(0.1 + 2 * 0.165 - 0.0175);
    const ag = g.createRadialGradient(nx, ny, 1, nx, ny, 30); ag.addColorStop(0, "rgba(255,255,255,1)"); ag.addColorStop(0.3, "rgba(124,230,255,.8)"); ag.addColorStop(1, "rgba(124,196,255,0)"); disc(g, nx, ny, 30, ag);
    glowOn(g, "#f58ac4", 20);
    const sg = g.createRadialGradient(sx - 6, sy - 6, 3, sx, sy, 24); sg.addColorStop(0, "#ffd0ea"); sg.addColorStop(1, "#c0478a");
    blob(g, sx, sy, (t) => 23 + 3 * Math.sin(3 * t + 1)); g.fillStyle = sg; g.fill(); glowOff(g);
    disc(g, sx, sy, 8, "#6a2a5a");
  },
  "muscle-3d"(g) {
    // 위: 가로무늬 근육 원섬유 띠 / 아래: 근절 안의 액틴·마이오신 필라멘트
    const Zx = [-118, 0, 118], bandY = -92;
    for (let k = 0; k < 2; k++) {
      const x0 = Zx[k], x1 = Zx[k + 1], m = (x0 + x1) / 2;
      g.fillStyle = "#f4c3cb"; g.fillRect(x0, bandY - 20, x1 - x0, 40);
      g.fillStyle = "#b8344a"; g.fillRect(m - 34, bandY - 20, 68, 40);
      g.fillStyle = "#d9687c"; g.fillRect(m - 12, bandY - 20, 24, 40);
    }
    g.fillStyle = "#6a3ab8"; for (const x of Zx) g.fillRect(x - 3, bandY - 24, 6, 48);
    g.strokeStyle = "rgba(233,237,255,.5)"; g.lineWidth = 1.5; g.setLineDash([4, 5]);
    for (const x of [-56, 56]) { g.beginPath(); g.moveTo(x - 2, bandY + 24); g.lineTo(x * 1.9, -38); g.stroke(); }
    g.setLineDash([]);
    const top = -20, gap = 26;
    glowOn(g, "#ff8fb8", 6);
    for (let i = 0; i < 5; i++) {   // 액틴(가는) — Z선에서 가운데로
      const y = top + i * gap + gap / 2; if (i === 4) continue;
      g.strokeStyle = "#ffb3c6"; g.lineWidth = 4;
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 122, y); g.lineTo(s * 30, y); g.stroke(); }
    }
    glowOff(g);
    for (let i = 0; i < 4; i++) {   // 마이오신(굵은) + 머리
      const y = top + i * gap;
      g.strokeStyle = "#c0304e"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(-80, y + gap); g.lineTo(80, y + gap); g.stroke();
      g.strokeStyle = "#ff7a96"; g.lineWidth = 3;
      for (let x = -74; x <= 74; x += 12) { if (Math.abs(x) < 12) continue; const s = x < 0 ? -1 : 1, d = i % 2 ? 1 : -1;
        g.beginPath(); g.moveTo(x, y + gap + d * 4); g.lineTo(x + s * 6, y + gap + d * 11); g.stroke(); }
    }
    g.fillStyle = "#6a3ab8"; for (const s of [-1, 1]) g.fillRect(s * 124 - 4, top - 6, 8, gap * 5 + 6);
    g.fillStyle = "#ffd27a"; g.fillRect(-1.5, top + 6, 3, gap * 4);
    arrow(g, -112, 124, -60, 124, "#7fe7ff", 3, 10); arrow(g, 112, 124, 60, 124, "#7fe7ff", 3, 10);
  },
  "immune-3d"(g) {
    // 왼쪽: 세균을 감싸는 대식세포 / 오른쪽: 항체(Y)가 붙은 세균
    const Y = (x, y, a, sz, col) => {
      g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = col; g.lineWidth = sz * 0.28; g.lineCap = "round";
      g.beginPath(); g.moveTo(0, sz); g.lineTo(0, 0); g.lineTo(-sz * 0.62, -sz * 0.75); g.moveTo(0, 0); g.lineTo(sz * 0.62, -sz * 0.75); g.stroke(); g.restore();
    };
    const rod = (x, y, a, L, w) => {
      g.save(); g.translate(x, y); g.rotate(a); const rg = g.createLinearGradient(0, -w, 0, w); rg.addColorStop(0, "#a8f07a"); rg.addColorStop(1, "#3f9a3a");
      g.fillStyle = rg; g.beginPath(); g.moveTo(-L / 2 + w, -w); g.lineTo(L / 2 - w, -w); g.arc(L / 2 - w, 0, w, -Math.PI / 2, Math.PI / 2); g.lineTo(-L / 2 + w, w); g.arc(-L / 2 + w, 0, w, Math.PI / 2, Math.PI * 1.5); g.fill(); g.restore();
    };
    glowOn(g, "#ffb07a", 14);
    const mg = g.createRadialGradient(-70, -10, 8, -62, 0, 78); mg.addColorStop(0, "#ffe0c2"); mg.addColorStop(1, "#d9784a");
    blob(g, -62, 0, (t) => 58 + 7 * Math.sin(3 * t + 0.4) + 4 * Math.sin(5 * t + 1.3) + 22 * (Math.exp(-8 * (t - 0.75) ** 2) + Math.exp(-8 * (t - TAU + 0.75) ** 2)), 400);
    g.fillStyle = mg; g.fill(); glowOff(g);
    disc(g, -84, 6, 16, "#8a3e5a");
    rod(-44, -20, 0.6, 34, 8); disc(g, -64, 30, 11, "rgba(190,120,255,.85)");
    const cx = 70, cy = 0;
    const bugs = [[cx - 14, cy - 14, 0.4], [cx + 18, cy + 4, -0.5], [cx - 4, cy + 28, 1.3]];
    for (const [x, y, a] of bugs) rod(x, y, a, 44, 10);
    glowOn(g, "#7cc4ff", 8);
    for (const [x, y, a] of [[cx - 30, cy - 42, -0.5], [cx + 14, cy - 34, 0.4], [cx + 48, cy - 10, 1.4], [cx + 30, cy + 40, 2.5], [cx - 32, cy + 46, -2.6], [cx - 46, cy + 8, -1.4], [cx + 2, cy + 2, 0.1]])
      Y(x, y, a + Math.PI, 13, "#9fd8ff");
    glowOff(g);
    for (const [x, y] of [[96, -86], [120, -60], [40, -98]]) Y(x, y, 0.3, 10, "rgba(159,216,255,.6)");
    arrow(g, -118, 98, -20, 98, "#ffc94a", 3, 10); arrow(g, 20, 98, 118, 98, "#ffc94a", 3, 10);
  },
  "photo-respiration-3d"(g) {
    // 왼쪽: 엽록체(그라나) / 오른쪽: 미토콘드리아(크리스타) / 사이: 물질 순환, 위: 빛
    for (let k = 0; k < 4; k++) { g.strokeStyle = "rgba(255,226,122,.75)"; g.lineWidth = 3; g.beginPath(); g.moveTo(-128 + k * 14, -132); g.lineTo(-92 + k * 14, -64); g.stroke(); }
    disc(g, -128, -128, 16, "#ffe27a");
    glowOn(g, "#7be38a", 12);
    g.fillStyle = "rgba(120,220,140,.35)"; g.strokeStyle = "#8fe39a"; g.lineWidth = 3; g.beginPath(); g.ellipse(-62, -10, 58, 34, -0.15, 0, TAU); g.fill(); g.stroke(); glowOff(g);
    for (const [x, y] of [[-96, -6], [-76, -14], [-56, -8], [-36, -16], [-20, -8]]) for (let k = 0; k < 4; k++) { g.fillStyle = k % 2 ? "#2fbf5a" : "#1f9e4a"; g.fillRect(x - 8, y - 10 + k * 6, 16, 4.5); }
    glowOn(g, "#ff9a72", 12);
    g.fillStyle = "rgba(255,150,110,.3)"; g.strokeStyle = "#ff8a62"; g.lineWidth = 3; g.beginPath(); g.ellipse(70, 34, 56, 30, 0.12, 0, TAU); g.fill(); g.stroke(); glowOff(g);
    g.strokeStyle = "#ffc08a"; g.lineWidth = 2.4; g.beginPath();
    for (let i = 0; i <= 120; i++) { const t = (i / 120) * TAU, w = 1 - 0.32 * Math.max(0, Math.cos(7 * t)) ** 8; const x = 70 + Math.cos(t) * 48 * w, y = 34 + Math.sin(t) * 23 * w; i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.closePath(); g.stroke();
    arrow(g, -10, -40, 34, -6, "#fff0a0", 3, 10); arrow(g, 28, 70, -24, 34, "#7fe7ff", 3, 10);
    label(g, "C₆H₁₂O₆ · O₂", 14, -50, "#fff0a0", "600 15px sans-serif"); label(g, "CO₂ · H₂O", -8, 82, "#7fe7ff", "600 15px sans-serif");
    for (let k = 0; k < 3; k++) { const x = 92 + k * 6, y = 98 - k * 4; disc(g, x - 14, y, 6, "#5f8bff"); for (let j = 0; j < 3; j++) disc(g, x + j * 9, y + 2, 4, "#ffb02e"); }
  },
  "heart-circulation-3d"(g) {
    // 가운데: 심장 단면(왼쪽 파랑, 오른쪽 빨강), 위: 대동맥궁·폐동맥, 아래: 심전도
    g.lineCap = "round";
    g.strokeStyle = "#5b7cff"; g.lineWidth = 16; g.beginPath(); g.moveTo(-40, -150); g.lineTo(-40, -40); g.stroke();
    g.strokeStyle = "#6f8cff"; g.lineWidth = 15; g.beginPath(); g.moveTo(-6, -46); g.quadraticCurveTo(-14, -96, -70, -104); g.lineTo(-118, -100); g.moveTo(-14, -90); g.quadraticCurveTo(40, -104, 108, -92); g.stroke();
    g.strokeStyle = "#ff4a5a"; g.lineWidth = 18; g.beginPath(); g.moveTo(14, -40); g.bezierCurveTo(10, -150, 90, -150, 84, -60); g.lineTo(84, 40); g.stroke();
    glowOn(g, "#ff6a7a", 16);
    const hp = () => { g.beginPath(); g.moveTo(-6, -58); g.bezierCurveTo(-60, -84, -112, -40, -96, 14); g.bezierCurveTo(-84, 56, -30, 92, 22, 118); g.bezierCurveTo(70, 84, 106, 34, 100, -10); g.bezierCurveTo(94, -60, 40, -84, -6, -58); g.closePath(); };
    hp(); const hg = g.createRadialGradient(-10, -10, 10, 0, 10, 130); hg.addColorStop(0, "#ff9aa4"); hg.addColorStop(1, "#b8283c"); g.fillStyle = hg; g.fill(); glowOff(g);
    g.save(); hp(); g.clip();
    g.fillStyle = "rgba(70,96,220,.9)"; g.beginPath(); g.ellipse(-56, -24, 26, 22, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-40, 30, 28, 36, -0.4, 0, TAU); g.fill();
    g.fillStyle = "rgba(150,20,40,.92)"; g.beginPath(); g.ellipse(50, -24, 26, 22, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(34, 36, 28, 46, 0.35, 0, TAU); g.fill();
    g.fillStyle = "#ffd0d6"; g.fillRect(-4, 0, 9, 96);
    g.strokeStyle = "#ffffff"; g.lineWidth = 3.5; for (const [x, y, a] of [[-48, 4, 0.5], [44, 6, -0.5]]) { g.beginPath(); g.moveTo(x - 14, y - 8 * a); g.lineTo(x, y + 6); g.lineTo(x + 14, y + 8 * a); g.stroke(); }
    g.restore();
    for (const [x, y, c] of [[-56, -26, "#9fb4ff"], [-42, 30, "#9fb4ff"], [-34, 44, "#9fb4ff"], [48, -26, "#ff8a96"], [38, 40, "#ff8a96"], [30, 22, "#ff8a96"]]) disc(g, x, y, 5, c);
    glowOn(g, "#7fe7ff", 10); g.strokeStyle = "#a8f0ff"; g.lineWidth = 3; g.beginPath();
    const ek = [[-130, 140], [-62, 140], [-52, 132], [-42, 140], [-20, 140], [-14, 146], [-6, 92], [2, 154], [10, 140], [40, 140], [54, 128], [70, 140], [130, 140]];
    ek.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); glowOff(g);
  },
  // ── 공학 ──
  "car-engine-3d"(g) {
    const wall = g.createLinearGradient(-56, 0, 56, 0); wall.addColorStop(0, "#5c6690"); wall.addColorStop(0.5, "#b8c0de"); wall.addColorStop(1, "#5c6690");
    g.fillStyle = "#151a38"; g.fillRect(-44, -112, 88, 140);
    const fire = g.createRadialGradient(0, -92, 3, 0, -84, 44); fire.addColorStop(0, "rgba(255,255,220,.95)"); fire.addColorStop(0.4, "rgba(255,160,60,.75)"); fire.addColorStop(1, "rgba(255,90,30,0)");
    g.fillStyle = fire; g.fillRect(-44, -112, 88, 66);
    g.fillStyle = wall; g.fillRect(-56, -126, 12, 154); g.fillRect(44, -126, 12, 154); g.fillRect(-56, -134, 112, 12);
    g.fillStyle = "#e9edff"; g.fillRect(-5, -146, 10, 22); sparkle(g, 0, -108, 10, "#fff3b0");
    g.strokeStyle = "#cfd6f0"; g.lineWidth = 4;
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 26, -134); g.lineTo(s * 26, -116); g.stroke(); g.beginPath(); g.moveTo(s * 26 - 9, -114); g.lineTo(s * 26 + 9, -114); g.stroke(); }
    const pin = [19, 62];
    g.strokeStyle = "#c3a4ff"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(0, -20); g.lineTo(...pin); g.stroke();
    const pg = g.createLinearGradient(-42, 0, 42, 0); pg.addColorStop(0, "#7d86ad"); pg.addColorStop(0.5, "#f0f3ff"); pg.addColorStop(1, "#7d86ad");
    g.fillStyle = pg; g.beginPath(); g.roundRect(-42, -46, 84, 36, 4); g.fill();
    g.strokeStyle = "#5c6690"; g.lineWidth = 2; for (const y of [-40, -34]) { g.beginPath(); g.moveTo(-42, y); g.lineTo(42, y); g.stroke(); }
    disc(g, 0, -22, 5, "#3a4170");
    g.fillStyle = "rgba(160,170,210,.55)"; g.beginPath(); g.arc(0, 86, 34, Math.atan2(62 - 86, 19) + Math.PI * 0.5, Math.atan2(62 - 86, 19) + Math.PI * 1.5); g.fill();
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(0, 86, 30, 0, TAU); g.stroke();
    disc(g, 0, 86, 7, INK); disc(g, ...pin, 6, "#ffc94a");
    arrow(g, 40, 120, 62, 96, "rgba(195,164,255,.9)", 3, 10);
  },
  "excavator-sim"(g) {
    // 굴삭기 옆모습 — 무한궤도, 선회체, 붐·암·버킷과 퍼 올린 흙
    g.fillStyle = "#5a4330"; poly(g, [[-140, 112], [-60, 98], [40, 104], [140, 96], [140, 140], [-140, 140]], true); g.fill();
    g.fillStyle = "#2b2f3d"; g.beginPath(); g.roundRect(-118, 70, 150, 34, 17); g.fill();
    g.strokeStyle = "#6b7183"; g.lineWidth = 3; g.beginPath(); g.roundRect(-118, 70, 150, 34, 17); g.stroke();
    for (let x = -100; x <= 14; x += 19) disc(g, x, 87, 8, "#8d93a6");
    g.fillStyle = "#3a3f50"; g.fillRect(-60, 58, 40, 14);
    const body = g.createLinearGradient(0, 8, 0, 60); body.addColorStop(0, "#ffd24a"); body.addColorStop(1, "#d99a1e");
    g.fillStyle = body; g.beginPath(); g.roundRect(-124, 14, 128, 46, 6); g.fill();
    g.fillStyle = "#3a3f50"; g.fillRect(-124, 30, 16, 26);
    g.fillStyle = body; g.beginPath(); g.roundRect(-30, -38, 44, 54, 6); g.fill();
    g.fillStyle = "rgba(150,210,255,.75)"; g.beginPath(); g.roundRect(-22, -30, 30, 30, 3); g.fill();
    const P0 = [8, 26], P1 = [62, -66], P2 = [118, 4];
    g.lineCap = "round";
    g.strokeStyle = "#e3aa2a"; g.lineWidth = 20; g.beginPath(); g.moveTo(...P0); g.quadraticCurveTo(36, -60, ...P1); g.stroke();
    g.strokeStyle = "#f2bd36"; g.lineWidth = 14; g.beginPath(); g.moveTo(...P1); g.lineTo(...P2); g.stroke();
    g.strokeStyle = "#c9cfdc"; g.lineWidth = 6; g.beginPath(); g.moveTo(20, 8); g.lineTo(42, -40); g.stroke(); g.beginPath(); g.moveTo(54, -74); g.lineTo(98, -40); g.stroke();
    g.fillStyle = "#4a4f60"; poly(g, [[110, -2], [138, 14], [134, 46], [104, 48], [98, 22]], true); g.fill();
    g.fillStyle = "#c9cfdc"; for (const x of [108, 117, 126]) { poly(g, [[x, 47], [x + 5, 47], [x + 2, 56]], true); g.fill(); }
    g.fillStyle = "#8a6a46"; g.beginPath(); g.ellipse(119, 2, 20, 9, 0.3, 0, TAU); g.fill();
    for (const [x, y] of [[100, 64], [112, 74], [126, 66], [92, 80]]) disc(g, x, y, 4, "#8a6a46");
    for (const q of [P0, P1, P2]) disc(g, ...q, 5, "#2b2f3d");
  },
  "jet-engine-3d"(g) {
    const bg = g.createRadialGradient(0, 0, 20, 0, 0, 126); bg.addColorStop(0, "#232a55"); bg.addColorStop(1, "#090c1e"); disc(g, 0, 0, 126, bg);
    for (let k = 0; k < 22; k++) {
      const a0 = (k / 22) * TAU, pts = [];
      for (let i = 0; i <= 12; i++) { const rr = 30 + (i / 12) * 90; pts.push([rr, a0 + 0.55 * (i / 12) ** 0.8]); }
      for (let i = 12; i >= 0; i--) { const rr = 30 + (i / 12) * 90; pts.push([rr, a0 + 0.55 * (i / 12) ** 0.8 + 0.16 + 0.06 * (i / 12)]); }
      const bgd = g.createLinearGradient(Math.cos(a0) * 30, Math.sin(a0) * 30, Math.cos(a0 + 0.5) * 120, Math.sin(a0 + 0.5) * 120);
      bgd.addColorStop(0, "#7b84ad"); bgd.addColorStop(1, "#e8ecff");
      g.fillStyle = bgd; poly(g, pts.map(([rr, a]) => [rr * Math.cos(a), rr * Math.sin(a)]), true); g.fill();
      g.strokeStyle = "rgba(20,24,50,.6)"; g.lineWidth = 1; g.stroke();
    }
    g.strokeStyle = "#aab4d6"; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 128, 0, TAU); g.stroke();
    g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 134, 0, TAU); g.stroke();
    const sp = g.createRadialGradient(-9, -9, 2, 0, 0, 30); sp.addColorStop(0, "#ffffff"); sp.addColorStop(0.5, "#b8c0de"); sp.addColorStop(1, "#4a5280"); disc(g, 0, 0, 30, sp);
    g.strokeStyle = "rgba(20,24,50,.85)"; g.lineWidth = 3; g.beginPath(); for (let t = 0; t <= 1; t += 0.02) { const rr = 26 * t, a = t * 7; t ? g.lineTo(rr * Math.cos(a), rr * Math.sin(a)) : g.moveTo(0, 0); } g.stroke();
  },
};
