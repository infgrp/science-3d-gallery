// ───────────────────────── 글자판 그림판: 페이지와 그림 일꾼이 함께 쓴다 ─────────────────────────
// 이 글(cats.js · paint.js · art.js · facts.js)은 페이지에서 보통 스크립트로 한 번 돌고(여기의 함수 · 상수는 모듈에서도 보인다),
// 같은 글이 그림 일꾼(Web Worker)에서도 돈다. 그래서 THREE · 페이지의 요소 · 모듈의 변수를 쓰지 않는다.
// 걸으면서 새로 보이는 액자 · 명판 그림은 일꾼이 OffscreenCanvas 에 그려 그림(ImageBitmap)만 넘긴다(화면이 멈칫하지 않게).
const mkCanvas = (w, h) => (typeof document !== "undefined" ? Object.assign(document.createElement("canvas"), { width: w, height: h }) : new OffscreenCanvas(w, h));
const catOf = (id) => CATS.find((c) => c.id === id);
const EMOJI = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji"';
const KO = (px, w = 500) => `${w} ${px}px "Noto Sans KR"`;
function wrapText(ctx, text, maxW) {
  const words = text.split(" "), lines = []; let cur = "";
  for (const w of words) {
    const tryL = cur ? cur + " " + w : w;
    if (ctx.measureText(tryL).width > maxW && cur) { lines.push(cur); cur = w; } else cur = tryL;
  }
  if (cur) lines.push(cur);
  return lines;
}
function rrect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function fitFont(g, text, weight, size, maxW, min = 20, fam = '"Noto Sans KR"') {
  let fs = size; g.font = `${weight} ${fs}px ${fam}`;
  while (g.measureText(text).width > maxW && fs > min) { fs -= 2; g.font = `${weight} ${fs}px ${fam}`; }
  return fs;
}

// ───────────────────────── 문 그림(실험실마다 개념 그림) ─────────────────────────
// 원점(0,0) 중심, 반지름 약 135 안에 그린다. 주소의 저장소 이름으로 고른다.
const TAU = Math.PI * 2, INK = "#e9edff";
const slugOf = (p) => { const m = p.u.match(/github\.io\/([^/]+)/) || p.u.match(/\/\/([^.]+)\./); return m ? m[1] : ""; };
function aRng(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const gauss = (r) => (r() + r() + r() - 1.5) / 0.87;
// 빛 번짐(그림자 흐림)은 좌표 배율을 따르지 않는다: 판을 크게 그릴 때(g._k 배) 그만큼 넓혀 작게 그린 판과 같게 한다
const glowOn = (g, c, b) => { g.shadowColor = c; g.shadowBlur = b * (g._k || 1); };
const glowOff = (g) => { g.shadowBlur = 0; };
function disc(g, x, y, r, fill) { g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function ball(g, x, y, r, col) {
  const gr = g.createRadialGradient(x - r * 0.38, y - r * 0.38, r * 0.08, x, y, r);
  gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.32, col); gr.addColorStop(0.85, col); gr.addColorStop(1, "rgba(10,12,30,.9)");
  disc(g, x, y, r, gr);
}
function poly(g, pts, close = false) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); }
function arrow(g, x1, y1, x2, y2, col, lw = 4, hd = 12) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw; g.lineCap = "round";
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2 - Math.cos(a) * hd * 0.7, y2 - Math.sin(a) * hd * 0.7); g.stroke();
  poly(g, [[x2, y2], [x2 - Math.cos(a - 0.45) * hd, y2 - Math.sin(a - 0.45) * hd], [x2 - Math.cos(a + 0.45) * hd, y2 - Math.sin(a + 0.45) * hd]], true); g.fill();
}
function label(g, s, x, y, col = INK, f = "italic 600 26px 'Times New Roman', serif") {
  g.fillStyle = col; g.font = f; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y);
}
function sparkle(g, x, y, r, col) {
  glowOn(g, col, 18); g.strokeStyle = "#fff"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(x - r, y); g.lineTo(x + r, y); g.moveTo(x, y - r); g.lineTo(x, y + r); g.stroke();
  disc(g, x, y, r * 0.28, "#fff"); glowOff(g);
}
function blob(g, cx, cy, rf, n = 160) {
  g.beginPath();
  for (let i = 0; i <= n; i++) { const t = (i / n) * TAU, r = rf(t); const x = cx + r * Math.cos(t), y = cy + r * Math.sin(t); i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.closePath();
}
function drawArt(g, p) {   // ART 는 art.js
  const f = ART[slugOf(p)];
  if (!f) return false;
  g.save(); g.lineJoin = "round"; f(g); g.restore();
  return true;
}

// ───────────────────────── 수학 이야기 액자의 도구(FACTS 는 facts.js) ─────────────────────────
function mLine(g, pts, col, lw = 3, close = false) { g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = "round"; g.lineCap = "round"; poly(g, pts, close); g.stroke(); }
function mCurve(g, f, a, b, col, lw = 3, n = 200) {
  const pts = []; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; pts.push(f(t)); }
  mLine(g, pts, col, lw);
}
// 위첨자 ^{ } · 아래첨자 _{ } 가 있는 한 줄 수식
function fml(g, str, cx, y, size, col, maxW = 1e9) {
  const parts = []; const re = /([\^_])\{([^}]*)\}/g; let i = 0, m;
  while ((m = re.exec(str))) { if (m.index > i) parts.push({ t: str.slice(i, m.index), k: 0 }); parts.push({ t: m[2], k: m[1] === "^" ? 1 : -1 }); i = re.lastIndex; }
  if (i < str.length) parts.push({ t: str.slice(i), k: 0 });
  const F = (px) => `700 ${px}px "Gowun Batang", "Times New Roman", serif`;
  let wd;
  for (;;) {
    wd = 0; let prev = null;
    for (const p of parts) {
      g.font = F(p.k ? size * 0.6 : size); p.w = g.measureText(p.t).width;
      if (p.k && prev && prev.k && prev.k !== p.k) { p.x = prev.x; wd = Math.max(wd, p.x + p.w); }   // ∫ 의 위·아래 끝은 같은 자리에
      else { p.x = wd; wd += p.w; }
      prev = p;
    }
    if (wd <= maxW || size < 22) break; size -= 2;
  }
  g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = col;
  for (const p of parts) { g.font = F(p.k ? size * 0.6 : size); g.fillText(p.t, cx - wd / 2 + p.x, y - p.k * size * 0.36); }
}
const isPrime = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };

// ───────────────────────── 글자판마다 그리는 법 ─────────────────────────
// PAINT[이름](g, 캔버스 너비, 높이, 값). 판마다 정해진 바탕 크기(w × h)로 그리고 캔버스 크기에 맞춰 늘인다.
// 그래서 장면용으로 작게 그려도, 가까이서 덧그릴 때 쓰려고 크게 그려도 배치가 똑같다.
// lo: 장면용 그림의 너비(빛 번짐 크기를 그에 맞춘다)
function fitTo(g, cw, ch, w, h, lo = w) { g.scale(cw / w, ch / h); g._k = cw / lo; }
function signCell(g, x0, y0, k) {   // 돌출 명패 한 면(512 × 140)
  const p = P[k], cat = catOf(p.c), CW = 512, CH = 140;
  g.fillStyle = "#211c18"; g.fillRect(x0, y0, CW, CH);
  g.fillStyle = cat.color; g.fillRect(x0, y0 + CH - 9, CW, 9);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#f6efe2";
  fitFont(g, p.n, 700, 50, CW - 40, 24); g.fillText(p.n, x0 + CW / 2, y0 + CH / 2 - 6);
}
function numCell(g, x0, y0, n) {   // 바닥 수직선의 숫자판(128 × 80, 소수는 놋쇠)
  const CW = 128, CH = 80, pr = isPrime(n);
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = pr ? "#d4aa62" : "#bfc3c9"; g.fillRect(x0, y0, CW, CH);
  g.strokeStyle = "rgba(0,0,0,.3)"; g.lineWidth = 3; g.strokeRect(x0 + 2.5, y0 + 2.5, CW - 5, CH - 5);
  g.fillStyle = "#211d17"; g.font = `700 ${n > 99 ? 54 : 64}px "Gowun Batang", serif`; g.fillText(String(n), x0 + CW / 2, y0 + CH / 2 + 4);
}
const PAINT = {
  // 벽 액자에 넣은 인쇄물(1250 × 780 바탕, 장면용 1000 × 624): 왼쪽 그림 · 오른쪽 이름 · 식 · 설명
  fact(g, cw, ch, a) {
    const f = FACTS[a.cat][a.i], cat = catOf(a.cat), w = 1250, h = 780;
    fitTo(g, cw, ch, w, h, 1000);
    const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "rgb(17,20,40)"); bg.addColorStop(1, "rgb(9,11,24)");
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = cat.color; g.fillRect(0, 0, 14, h);
    g.fillStyle = "rgba(4,6,16,.55)"; rrect(g, 40, 30, 540, 720, 22); g.fill();   // 왼쪽: 그림(모눈종이 위)
    g.save(); rrect(g, 40, 30, 540, 720, 22); g.clip(); g.strokeStyle = "rgba(170,185,255,.06)"; g.lineWidth = 1;
    for (let x = 40; x < 580; x += 36) { g.beginPath(); g.moveTo(x, 30); g.lineTo(x, 750); g.stroke(); }
    for (let y = 30; y < 750; y += 36) { g.beginPath(); g.moveTo(40, y); g.lineTo(580, y); g.stroke(); }
    g.restore();
    g.save(); g.translate(310, 390); g.scale(1.12, 1.12); f.a(g); g.restore();
    g.shadowBlur = 0; g.globalAlpha = 1; g.setLineDash([]);
    const X = 620, RW = w - X - 44;   // 오른쪽: 이름 · 식 · 설명
    g.textBaseline = "middle"; g.textAlign = "left"; g.fillStyle = cat.color; g.font = KO(27, 500);
    g.fillText(`수학 이야기 ${String(a.no).padStart(2, "0")}`, X, 66);
    g.textAlign = "right"; g.fillStyle = "rgba(233,237,255,.45)"; g.fillText(cat.name, w - 44, 66);
    g.textAlign = "left"; g.fillStyle = "#f3f5fd"; let fs = 70; g.font = `700 ${fs}px "Gowun Batang"`;
    while (g.measureText(f.n).width > RW && fs > 36) { fs -= 2; g.font = `700 ${fs}px "Gowun Batang"`; }
    g.fillText(f.n, X, 152);
    g.fillStyle = "rgba(255,226,138,.09)"; rrect(g, X - 10, 212, RW + 20, 96, 18); g.fill();
    fml(g, f.f, X + RW / 2, 261, 44, GOLD, RW - 24);
    g.textAlign = "left"; g.fillStyle = "#c6cbe6"; g.font = KO(39, 400);
    wrapText(g, f.d, RW).slice(0, 7).forEach((ln, i) => g.fillText(ln, X, 380 + i * 59));
  },
  // 교실 문에 붙인 상아색 안내판(브론즈 테)(512 × 680 바탕, 장면용 400 × 532): 개념 그림 + 방 이름
  plate(g, cw, ch, a) {
    const p = P[a.k], cat = catOf(p.c), w = 512, h = 680;
    fitTo(g, cw, ch, w, h, 400);
    g.fillStyle = "#f3eee3"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#a88350"; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12);
    disc(g, w / 2, 244, 176, "#11152a");
    const gr = g.createRadialGradient(w / 2, 244, 20, w / 2, 244, 176);
    gr.addColorStop(0, cat.color + "38"); gr.addColorStop(1, cat.color + "00"); disc(g, w / 2, 244, 176, gr);
    g.save(); g.translate(w / 2, 244); g.scale(1.12, 1.12); g.beginPath(); g.arc(0, 0, 150, 0, Math.PI * 2); g.clip(); const drew = drawArt(g, p); g.restore();
    g.shadowBlur = 0; g.globalAlpha = 1; g.setLineDash([]);
    g.strokeStyle = "#a88350"; g.lineWidth = 6; g.beginPath(); g.arc(w / 2, 244, 176, 0, Math.PI * 2); g.stroke();
    g.textAlign = "center";
    if (!drew) { g.textBaseline = "middle"; g.font = `400 150px ${EMOJI}`; g.fillText(p.i, w / 2, 250); }
    g.textBaseline = "alphabetic"; g.fillStyle = "#1d2026"; g.font = '700 46px "Noto Sans KR"';
    let lines = wrapText(g, p.n, w - 56);
    if (lines.length > 2) { g.font = '700 37px "Noto Sans KR"'; lines = wrapText(g, p.n, w - 44).slice(0, 2); }
    lines.forEach((ln, i) => g.fillText(ln, w / 2, (lines.length > 1 ? 500 : 526) + i * 56));
    g.fillStyle = "#7a6a52"; g.font = '500 27px "Noto Sans KR"'; g.fillText(cat.name, w / 2, h - 50);
    g.fillStyle = cat.color; g.fillRect(w / 2 - 34, h - 32, 68, 6);
  },
  // 옥내 소화전 문(700 × 900)
  hydrant(g, cw, ch) {
    const w = 700, h = 900; fitTo(g, cw, ch, w, h);
    g.fillStyle = "#d9cfbd"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(40,44,50,.45)"; g.lineWidth = 5; g.strokeRect(26, 26, w - 52, h - 52);
    g.fillStyle = "#c8141c"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '700 120px "Noto Sans KR"'; g.fillText("소화전", w / 2, 300);
    g.fillStyle = "#4a4e56"; g.font = '500 42px "Noto Sans KR"'; g.fillText("화재 발생 시 문을 열고", w / 2, 470); g.fillText("호스를 꺼내 사용하세요", w / 2, 530);
    g.fillStyle = "#6d7178"; rrect(g, w - 120, 610, 44, 130, 10); g.fill();
  },
  signs(g, cw, ch, a) { a.ks.forEach((k, i) => signCell(g, (i % a.cols) * 512, Math.floor(i / a.cols) * 140, k)); },   // 돌출 명패 모음(한 장)
  sign(g, cw, ch, a) { fitTo(g, cw, ch, 512, 140); signCell(g, 0, 0, a.k); },
  // 천장에 매단 분야 광고판(1200 × 220)
  arch(g, cw, ch, a) {
    const cat = catOf(a.cat), n = P.filter((p) => p.c === cat.id).length, w = 1200, h = 220;
    fitTo(g, cw, ch, w, h);
    g.fillStyle = "#211c18"; g.fillRect(0, 0, w, h);
    g.fillStyle = cat.color; g.fillRect(0, h - 10, w, 10);
    g.textAlign = "center"; g.textBaseline = "middle"; g.font = `400 104px ${EMOJI}`; g.fillText(cat.icon, 95, h / 2 + 6);
    g.textAlign = "left"; g.fillStyle = "#f6efe2"; fitFont(g, cat.name, 700, 96, w - 470, 50); g.fillText(cat.name, 190, h / 2 + 6);
    g.textAlign = "right"; g.fillStyle = "#c2a679"; g.font = '500 40px "Noto Sans KR"'; g.fillText(`${n}개의 방`, w - 44, h / 2 + 6);
  },
  // 입구 안쪽 위의 글자판(1600 × 260)
  welcome(g, cw, ch) {
    const w = 1600, h = 260; fitTo(g, cw, ch, w, h);
    g.fillStyle = "#211c18"; g.fillRect(0, 0, w, h);
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillStyle = "#efe9de"; g.font = '700 104px "Gowun Batang"'; g.fillText(SITE.name, w / 2, 108);
    g.fillStyle = "#b9b2a6"; g.font = '400 40px "Noto Sans KR"'; g.fillText(SITE.sub, w / 2, 205);
  },
  // 복도 끝 안내판(흰 아크릴, 900 × 600)
  end(g, cw, ch) {
    const w = 900, h = 600; fitTo(g, cw, ch, w, h);
    g.fillStyle = "#f5f3ef"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#1f2126"; g.fillRect(0, 0, w, 16);
    g.textAlign = "left"; g.textBaseline = "alphabetic";
    g.fillStyle = "#1f2126"; fitFont(g, SITE.name, 700, 76, w - 110, 40, '"Gowun Batang"'); g.fillText(SITE.name, 56, 150);
    g.fillStyle = "#5c606a"; g.font = '500 38px "Noto Sans KR"'; g.fillText(`${P.length}개의 방 · 여기가 복도 끝입니다`, 56, 232);
    g.fillStyle = "#30333a"; g.font = '400 34px "Noto Sans KR"';
    g.fillText("뒤로 돌아 다른 문을 열어 보세요.", 56, 330);
    g.fillText(`숫자키 1~${CATS.length} 로 분야 앞에 바로 갈 수 있습니다.`, 56, 384);
    g.font = `400 52px ${EMOJI}`; g.fillText(CATS.map((c) => c.icon).join("  "), 56, 500);
  },
  // 녹색 비상구 표지(사람이 달려 나가는 그림, 640 × 240)
  exit(g, cw, ch, a) {
    const w = 640, h = 240; fitTo(g, cw, ch, w, h);
    g.fillStyle = "#0b8a3e"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#ffffff"; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
    const s = 150, x = 120, y = h / 2 + 6;
    g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = "#fff"; g.fillStyle = "#fff"; g.lineWidth = s * 0.12;
    g.beginPath(); g.arc(x + s * 0.2, y - s * 0.42, s * 0.1, 0, Math.PI * 2); g.fill();
    const seg = (pts) => { g.beginPath(); pts.forEach(([u, v], i) => (i ? g.lineTo(x + u * s, y + v * s) : g.moveTo(x + u * s, y + v * s))); g.stroke(); };
    seg([[0.12, -0.28], [-0.04, 0.02]]); seg([[0.1, -0.24], [0.3, -0.12], [0.42, -0.22]]); seg([[0.08, -0.22], [-0.12, -0.16], [-0.24, -0.28]]);
    seg([[-0.04, 0.02], [0.16, 0.2], [0.1, 0.42]]); seg([[-0.04, 0.02], [-0.18, 0.22], [-0.4, 0.26]]);
    g.textAlign = "left"; g.textBaseline = "middle"; g.font = '700 74px "Noto Sans KR"'; g.fillText(a.text, 250, h / 2 + 4);
  },
  // 소화기 위 표지(256 × 112)
  fire(g, cw, ch) {
    const w = 256, h = 112; fitTo(g, cw, ch, w, h);
    g.fillStyle = "#c8141c"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '700 58px "Noto Sans KR"'; g.fillText("소화기", w / 2, h / 2 + 3);
  },
  nums(g, cw, ch, a) { for (let n = 0; n <= a.nMax; n++) numCell(g, (n % a.cols) * 128, Math.floor(n / a.cols) * 80, n); },   // 숫자판 모음(한 장)
  num(g, cw, ch, a) { fitTo(g, cw, ch, 128, 80); numCell(g, 0, 0, a.n); },
  // 입구 바닥의 놋쇠 안내판(1100 × 180)
  legend(g, cw, ch) {
    const w = 1100, h = 180; fitTo(g, cw, ch, w, h);
    g.fillStyle = "#cba45e"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(0,0,0,.3)"; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = "#28221a"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = KO(60, 700);
    g.fillText("바닥은 수직선 · 놋쇠로 된 수는 소수", w / 2, h / 2 + 3);
  },
  // 방 안쪽 벽의 큰 화면(2048 × 1152)
  screen(g, cw, ch, a) {
    const p = P[a.k], cat = catOf(p.c), w = 2048, h = 1152; fitTo(g, cw, ch, w, h);
    g.fillStyle = "#070a14"; g.fillRect(0, 0, w, h);
    const gr = g.createRadialGradient(w * .3, h * .3, 50, w * .3, h * .3, w * .8);
    gr.addColorStop(0, cat.color + "30"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = cat.color; g.fillRect(130, 1060, 260, 10);
    g.textBaseline = "alphabetic";
    g.save(); g.translate(250, 250); g.scale(0.82, 0.82); g.beginPath(); g.arc(0, 0, 147, 0, Math.PI * 2); g.clip(); const drew = drawArt(g, p); g.restore();
    if (!drew) { g.font = `400 230px ${EMOJI}`; g.fillText(p.i, 120, 360); }
    g.fillStyle = cat.color; g.font = '700 52px "Noto Sans KR"'; g.fillText(`${cat.icon}  ${cat.name}`, 440, 190);
    g.fillStyle = "#e8ebf6"; fitFont(g, p.n, 900, 116, w - 560, 70); g.fillText(p.n, 440, 330);
    g.fillStyle = "#b2b9d6"; g.font = '400 62px "Noto Sans KR"';
    wrapText(g, p.d, w - 260).slice(0, 4).forEach((ln, i) => g.fillText(ln, 130, 560 + i * 94));
    g.fillStyle = "#8a92b5"; g.font = '500 46px "Noto Sans KR"'; g.fillText(p.l, 130, 1010);
    g.fillStyle = cat.color; rrect(g, w - 720, 900, 600, 130, 65); g.fill();
    g.fillStyle = "#0a0d1c"; g.font = '700 56px "Noto Sans KR"'; g.textAlign = "center"; g.fillText("▶ " + SITE.open, w - 420, 985);
  },
  // 첫 화면 아래의 한 줄(1600 × 150, 바탕 없음)
  subtitle(g, cw, ch) {
    const w = 1600, h = 150; fitTo(g, cw, ch, w, h);
    g.textAlign = "center"; g.textBaseline = "middle"; g.font = KO(62, 500); g.fillStyle = "#e9ecff"; g.fillText(SITE.line, w / 2, h / 2);
  },
};

// ───────────────────────── 그리기 · 글꼴 ─────────────────────────
// 웹 글꼴(구글 글꼴)은 글자 묶음별 조각으로 나뉘어 쓰일 때 받는다. 아직 받지 않은 조각의 글자는 다른 글꼴로 그려지므로,
// 그리면서 쓴 글자를 글꼴마다 모아 두었다가 덜 받은 조각이 있으면 받은 뒤 다시 그린다.
// cv 를 주면 그 캔버스에 다시 그린다. flip: 위아래를 뒤집어 그린다(일꾼이 넘기는 그림은 올릴 때 뒤집을 수 없다).
// 일꾼 안의 함정: 글꼴 문자열 하나를 한 번 쓰면, 그 뒤에 받은 글꼴 조각은 그 문자열로는 끝내 쓰이지 않는다(페이지와 달리 고쳐지지 않는다).
// 그래서 일꾼에서는 그릴 때마다 글꼴 목록 끝에 없는 이름(_f번호)을 붙여 처음 보는 문자열로 만든다(모양 · 너비는 그대로).
let FONT_GEN = 0;
// 일꾼은 CPU 로 그린다(willReadFrequently). 그래픽 칩으로 그리면 노트북 내장 그래픽에서 복도 그리기와 칩을 다투어 걷는 화면이 멈칫한다.
let CTX_OPT;
function paintCanvas(name, w, h, a = {}, flip = false, cv = null) {
  if (cv) cv.width = w; else cv = mkCanvas(w, h);   // 너비를 다시 정하면 그림과 상태가 지워진다
  cv.height = h;
  const g = cv.getContext("2d", CTX_OPT), use = new Map();
  if (!g._rec) {
    for (const k of ["fillText", "strokeText", "measureText"]) {
      const f = g[k].bind(g);
      g[k] = (t, ...r) => { const u = g._rec; let s = u.get(g.font); if (!s) u.set(g.font, (s = new Set())); for (const c of String(t)) s.add(c); return f(t, ...r); };
    }
    if (typeof document === "undefined") {
      const fd = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(g), "font");
      let cur = fd.get.call(g);
      Object.defineProperty(g, "font", { configurable: true, get: () => cur, set: (v) => { cur = v; fd.set.call(g, `${v}, _f${g._gen}`); } });
    }
  }
  g._rec = use; g._k = 1; g._gen = ++FONT_GEN;
  if (flip) { g.translate(0, h); g.scale(1, -1); }
  PAINT[name](g, w, h, a);
  cv.fontUse = use;
  return cv;
}
function fontGaps(fs, use) {   // 아직 받지 않은 글꼴 조각이 필요한 [글꼴, 글자들]
  const out = [];
  for (const [f, s] of use) { const t = [...s].join(""); try { if (t.trim() && !fs.check(f, t)) out.push([f, t]); } catch (e) { /* 이상한 글꼴 이름은 건너뛴다 */ } }
  return out;
}
function loadFonts(fs, gaps, ms = 4000) {
  return Promise.race([Promise.allSettled(gaps.map(([f, t]) => fs.load(f, t))), new Promise((r) => setTimeout(r, ms))]);
}

// ───────────────────────── 그림 일꾼 쪽 ─────────────────────────
// 페이지에서 받은 주소로 구글 글꼴 목록(CSS)을 읽어 글꼴 조각을 모두 등록한다(받는 것은 쓸 때). 그 뒤 주문마다 그려 그림을 넘긴다.
if (typeof document === "undefined" && typeof WorkerGlobalScope !== "undefined") {
  let fontsIn = null;
  const addFaces = (css) => {
    let n = 0;
    for (const m of css.matchAll(/@font-face\s*\{([^}]*)\}/g)) {
      const b = m[1], get = (k) => { const r = b.match(new RegExp(k + "\\s*:\\s*([^;]+)")); return r ? r[1].trim() : ""; };
      const fam = get("font-family").replace(/['"]/g, "").trim(), src = get("src");
      if (!fam || !src) continue;
      try { self.fonts.add(new FontFace(fam, src, { weight: get("font-weight") || "400", style: get("font-style") || "normal", unicodeRange: get("unicode-range") || "U+0-10FFFF" })); n++; }
      catch (e) { /* 이 조각은 건너뛴다 */ }
    }
    return n;
  };
  self.onmessage = async (e) => {
    const d = e.data;
    if (d.init) {
      let ok = false;
      CTX_OPT = d.gpu ? undefined : { willReadFrequently: true };
      try { const cv = new OffscreenCanvas(4, 4); cv.getContext("2d").fillRect(0, 0, 1, 1); ok = !!self.fonts && typeof FontFace === "function" && !!cv.transferToImageBitmap(); }
      catch (x) { ok = false; }
      if (ok && d.css) fontsIn = Promise.race([fetch(d.css).then((r) => r.text()).then(addFaces).catch(() => 0), new Promise((r) => setTimeout(r, 6000))]);
      self.postMessage({ ready: ok });
      return;
    }
    try {
      await fontsIn;
      let cv = paintCanvas(d.name, d.w, d.h, d.a, true);
      const gaps = fontGaps(self.fonts, cv.fontUse);
      if (gaps.length) { await loadFonts(self.fonts, gaps); cv = paintCanvas(d.name, d.w, d.h, d.a, true, cv); }
      const bmp = cv.transferToImageBitmap();
      self.postMessage({ id: d.id, bmp }, [bmp]);
    } catch (x) { self.postMessage({ id: d.id, err: String((x && x.message) || x) }); }
  };
}
