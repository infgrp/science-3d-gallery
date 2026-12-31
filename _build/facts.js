// ───────────────────────── 게시판: 분야마다 개념 포스터와 쪽지 ─────────────────────────
const NOTES = [["복도에서는", "천천히 걸어요"], ["실험 전에", "안전 수칙 확인!"], ["궁금한 건", "언제든 질문!"], ["과학의 날", "탐구 발표회"], ["보안경을", "꼭 써요"]];
const kr = (s) => /[가-힣]/.test(s);
function fitF(g, s, maxW, size, fam, weight = "700") { let f = size; do { g.font = `${weight} ${f}px ${fam}`; f -= 2; } while (g.measureText(s).width > maxW && f > 12); }
function pinAt(g, x, y, col) { disc(g, x + 2, y + 3, 9, "rgba(0,0,0,.3)"); disc(g, x, y, 9, col); disc(g, x - 3, y - 3, 3, "rgba(255,255,255,.7)"); }
const SERIF = '"Times New Roman", serif';
function gear(g, cx, cy, r, n, col) {
  g.fillStyle = col; g.beginPath();
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU, rr = i % 2 ? r : r + 9; const a1 = a - TAU / (n * 4) * 0.6, a2 = a + TAU / (n * 4) * 0.6; g.lineTo(cx + rr * Math.cos(a1), cy + rr * Math.sin(a1)); g.lineTo(cx + rr * Math.cos(a2), cy + rr * Math.sin(a2)); }
  g.closePath(); g.fill(); g.strokeStyle = "rgba(40,40,50,.5)"; g.lineWidth = 2; g.stroke(); disc(g, cx, cy, r * 0.25, "#4a4f5a");
}
function txt(g, s, x, y, col, f) { g.fillStyle = col; g.font = f; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); }
const POSTERS = {
  astro: [
    { t: "케플러 제3법칙", f: "T² ∝ a³", c: "공전 주기의 제곱은 긴반지름의 세제곱에 비례", d: (g, ink, acc) => {
      g.strokeStyle = ink; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, 140, 80, 0, 0, TAU); g.stroke();
      disc(g, -55, 0, 16, "#f2b233"); disc(g, 75.6, -67.3, 10, acc);
      g.setLineDash([7, 6]); g.beginPath(); g.moveTo(0, 0); g.lineTo(140, 0); g.stroke(); g.setLineDash([]);
      txt(g, "a", 70, -16, ink, `italic 700 30px ${SERIF}`); } },
    { t: "태양계의 행성", c: "수성 · 금성 · 지구 · 화성 · 목성 · 토성 · 천왕성 · 해왕성", d: (g) => {
      disc(g, -215, 0, 80, "#f2b233");
      const R = [5, 8, 8, 6, 24, 20, 13, 13], C = ["#9c8f80", "#d9b26b", "#4f8fd8", "#c8643c", "#d8a878", "#e3c98a", "#7fc6d0", "#4a6fd8"];
      let x = -118; R.forEach((r, i) => { x += r + 8; if (i === 5) { g.strokeStyle = "#b89f6a"; g.lineWidth = 3; g.beginPath(); g.ellipse(x, 0, r + 12, 5, -0.3, 0, TAU); g.stroke(); } disc(g, x, 0, r, C[i]); x += r + 4; }); } },
    { t: "달의 위상", c: "삭 → 상현 → 망(보름) → 하현", d: (g, ink) => {
      [["삭", 0], ["상현", 1], ["망", 2], ["하현", 3]].forEach(([n, k], i) => {
        const x = -120 + i * 80; disc(g, x, -10, 30, "#3a3f4a"); g.fillStyle = "#f1e7c4";
        if (k === 2) disc(g, x, -10, 30, "#f1e7c4"); else if (k) { g.beginPath(); g.arc(x, -10, 30, k === 1 ? -Math.PI / 2 : Math.PI / 2, k === 1 ? Math.PI / 2 : Math.PI * 1.5); g.fill(); }
        g.strokeStyle = "rgba(0,0,0,.3)"; g.lineWidth = 2; g.beginPath(); g.arc(x, -10, 30, 0, TAU); g.stroke();
        txt(g, n, x, 50, ink, '500 22px "Noto Sans KR"'); }); } },
    { t: "빛의 속력", f: "c ≈ 3.0 × 10⁸ m/s", c: "햇빛이 지구에 닿는 데 약 8분 20초", d: (g, ink, acc) => {
      disc(g, -125, 0, 40, "#f2b233"); g.strokeStyle = acc; g.lineWidth = 4; g.beginPath();
      for (let x = -78; x <= 112; x += 3) { const y = -18 * Math.sin((x + 78) / 14); x === -78 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
      disc(g, 140, 0, 17, "#4f8fd8"); disc(g, 136, -4, 6, "#7cc46a"); } },
  ],
  earth: [
    { t: "지구 내부 구조", c: "지각 · 맨틀 · 외핵(액체) · 내핵(고체)", d: (g, ink, acc) => {
      const R = 100; g.save(); g.beginPath(); g.moveTo(0, 95); g.arc(0, 95, 190, Math.PI * 1.2, Math.PI * 1.8); g.closePath(); g.clip();
      [[190, "#7a5a3c"], [184, "#c8643c"], [104, "#f2b233"], [36, "#fbe7a0"]].forEach(([r, c]) => disc(g, 0, 95, r, c)); g.restore();
      txt(g, "맨틀", 0, -55, "#fff", '700 22px "Noto Sans KR"'); txt(g, "외핵", 0, 25, ink, '700 22px "Noto Sans KR"'); txt(g, "내핵", 0, 78, ink, '700 20px "Noto Sans KR"'); } },
    { t: "전향력", f: "f = 2Ω sin φ", c: "북반구에서는 오른쪽, 남반구에서는 왼쪽으로 휜다", d: (g, ink, acc) => {
      disc(g, 0, 0, 92, "#cfe3f2"); g.strokeStyle = ink; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 92, 0, TAU); g.stroke();
      g.setLineDash([7, 6]); g.beginPath(); g.moveTo(-92, 0); g.lineTo(92, 0); g.stroke(); g.setLineDash([]);
      g.strokeStyle = acc; g.lineWidth = 5; g.beginPath(); g.moveTo(-10, -10); g.quadraticCurveTo(-8, -50, 34, -66); g.stroke(); arrow(g, 24, -62, 40, -68, acc, 5, 14);
      g.beginPath(); g.moveTo(-10, 10); g.quadraticCurveTo(-8, 50, 34, 66); g.stroke(); arrow(g, 24, 62, 40, 68, acc, 5, 14);
      txt(g, "적도", -128, 0, ink, '500 20px "Noto Sans KR"'); } },
    { t: "판의 경계", c: "발산형(해령) · 수렴형(해구, 습곡 산맥) · 보존형(변환 단층)", d: (g, ink, acc) => {
      [[-120, "발산형", 0], [0, "수렴형", 1], [120, "보존형", 2]].forEach(([x, n, k]) => {
        g.fillStyle = "#d8c7a8"; g.strokeStyle = ink; g.lineWidth = 2.5;
        for (const s of [-1, 1]) { g.fillRect(x + (s < 0 ? -46 : 4), -30, 42, 60); g.strokeRect(x + (s < 0 ? -46 : 4), -30, 42, 60); }
        if (k === 0) { arrow(g, x - 8, 0, x - 40, 0, acc, 5, 12); arrow(g, x + 8, 0, x + 40, 0, acc, 5, 12); }
        if (k === 1) { arrow(g, x - 42, 0, x - 10, 0, acc, 5, 12); arrow(g, x + 42, 0, x + 10, 0, acc, 5, 12); }
        if (k === 2) { arrow(g, x - 25, 22, x - 25, -22, acc, 5, 12); arrow(g, x + 25, -22, x + 25, 22, acc, 5, 12); }
        txt(g, n, x, 62, ink, '500 21px "Noto Sans KR"'); }); } },
    { t: "엘니뇨", c: "무역풍이 약해지면 동태평양 수온이 오르고 수온 약층이 깊어진다", d: (g, ink, acc) => {
      g.fillStyle = "#2f6fc8"; g.fillRect(-160, -10, 320, 90);
      g.fillStyle = "#e8754a"; g.beginPath(); g.moveTo(-160, -10); g.lineTo(160, -10); g.lineTo(160, 22); g.lineTo(-160, 40); g.closePath(); g.fill();
      g.strokeStyle = "#fff"; g.lineWidth = 3; g.setLineDash([8, 6]); g.beginPath(); g.moveTo(-160, 40); g.lineTo(160, 22); g.stroke(); g.setLineDash([]);
      g.strokeStyle = ink; g.lineWidth = 2.5; g.strokeRect(-160, -10, 320, 90);
      arrow(g, 90, -50, -20, -50, acc, 4, 12); txt(g, "약한 무역풍", 40, -76, ink, '500 20px "Noto Sans KR"');
      txt(g, "서", -140, -34, ink, '700 20px "Noto Sans KR"'); txt(g, "동", 140, -34, ink, '700 20px "Noto Sans KR"'); } },
  ],
  phys: [
    { t: "뉴턴 운동 제2법칙", f: "F = ma", c: "알짜힘이 클수록, 질량이 작을수록 가속도가 크다", d: (g, ink, acc) => {
      g.strokeStyle = ink; g.lineWidth = 3; g.beginPath(); g.moveTo(-170, 62); g.lineTo(170, 62); g.stroke();
      g.fillStyle = "#d8c7a8"; g.fillRect(-80, -8, 100, 70); g.strokeRect(-80, -8, 100, 70);
      txt(g, "m", -30, 27, ink, `italic 700 38px ${SERIF}`);
      arrow(g, 22, 27, 150, 27, acc, 7, 20); txt(g, "F", 100, 0, acc, `italic 700 32px ${SERIF}`);
      arrow(g, -60, -40, 10, -40, ink, 3, 12); txt(g, "a", -25, -62, ink, `italic 700 28px ${SERIF}`); } },
    { t: "파동", f: "v = fλ", c: "파장 λ, 진동수 f, 파동의 속력 v", d: (g, ink, acc) => {
      g.strokeStyle = "rgba(0,0,0,.25)"; g.lineWidth = 2; g.beginPath(); g.moveTo(-170, 10); g.lineTo(170, 10); g.stroke();
      g.strokeStyle = acc; g.lineWidth = 4; g.beginPath(); for (let x = -170; x <= 170; x += 3) { const y = 10 - 50 * Math.sin((TAU * x) / 120); x === -170 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
      arrow(g, 90, -62, 150, -62, ink, 2, 10); arrow(g, 90, -62, 30, -62, ink, 2, 10); txt(g, "λ", 90, -84, ink, `italic 700 30px ${SERIF}`); } },
    { t: "옴의 법칙", f: "V = IR", c: "전압이 같으면 저항이 클수록 전류가 작다", d: (g, ink, acc) => {
      g.strokeStyle = ink; g.lineWidth = 3; g.strokeRect(-130, -70, 260, 140);
      g.fillStyle = "#fbf9f3"; g.fillRect(-50, -76, 100, 12); g.fillRect(-136, -14, 12, 28);
      g.beginPath(); g.moveTo(-50, -70); for (let i = 0; i < 8; i++) g.lineTo(-50 + 12.5 * (i + 0.5), -70 + (i % 2 ? 12 : -12)); g.lineTo(50, -70); g.stroke();
      g.lineWidth = 4; g.beginPath(); g.moveTo(-152, -10); g.lineTo(-108, -10); g.moveTo(-142, 10); g.lineTo(-118, 10); g.stroke();
      txt(g, "V", -165, 40, ink, `italic 700 28px ${SERIF}`); txt(g, "R", 0, -100, ink, `italic 700 28px ${SERIF}`);
      arrow(g, 130, -30, 130, 40, acc, 4, 16); txt(g, "I", 150, 5, acc, `italic 700 28px ${SERIF}`); } },
    { t: "역학적 에너지 보존", f: "Eₖ + Eₚ = 일정", c: "마찰이 없으면 두 에너지의 합은 변하지 않는다", d: (g, ink, acc) => {
      g.strokeStyle = ink; g.lineWidth = 4; g.beginPath(); g.moveTo(-60, -95); g.lineTo(60, -95); g.stroke();
      g.setLineDash([5, 6]); g.lineWidth = 2; g.beginPath(); g.arc(0, -95, 160, Math.PI / 2 - 0.62, Math.PI / 2 + 0.62); g.stroke(); g.setLineDash([]);
      for (const [x, y, a] of [[-92, 36, 1], [0, 65, 0.35], [92, 36, 0.35]]) { g.globalAlpha = a; g.strokeStyle = ink; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -95); g.lineTo(x, y); g.stroke(); disc(g, x, y, 15, acc); g.globalAlpha = 1; }
      txt(g, "Eₚ 최대", -112, 72, ink, '500 19px "Noto Sans KR"'); txt(g, "Eₖ 최대", 0, 100, ink, '500 19px "Noto Sans KR"'); } },
  ],
  chem: [
    { t: "주기율표", c: "같은 족 원소는 화학적 성질이 비슷하다", d: (g) => {
      const rows = [["H", "He"], ["Li", "Be", "B", "C", "N", "O", "F", "Ne"], ["Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"], ["K", "Ca", "Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn", "Ga", "Ge", "As", "Se", "Br", "Kr"]];
      const colOf = (r, i) => r === 0 ? (i ? 17 : 0) : r < 3 ? (i < 2 ? i : i + 10) : i;
      const fill = (c, r) => r === 0 && c === 0 ? "#dddddd" : c === 0 ? "#e8907a" : c === 1 ? "#f2c47a" : c < 12 ? "#9fc1e0" : c < 16 ? "#a8d8a8" : c === 16 ? "#d8b8e8" : "#c8c8ea";
      rows.forEach((row, r) => row.forEach((s, i) => { const c = colOf(r, i), x = -162 + c * 18, y = -60 + r * 30;
        g.fillStyle = fill(c, r); g.fillRect(x, y, 17, 28); txt(g, s, x + 8.5, y + 14, "#2a2f38", '700 10px "Noto Sans KR"'); })); } },
    { t: "이상 기체 상태 방정식", f: "PV = nRT", c: "압력 · 부피 · 몰수 · 온도의 관계", d: (g, ink, acc) => {
      g.strokeStyle = ink; g.lineWidth = 3; g.beginPath(); g.moveTo(-90, -80); g.lineTo(-90, 80); g.lineTo(90, 80); g.lineTo(90, -80); g.stroke();
      g.fillStyle = "#9aa0aa"; g.fillRect(-88, -52, 176, 16); g.fillRect(-6, -100, 12, 50);
      const r = aRng(5); for (let i = 0; i < 22; i++) { const x = -75 + r() * 150, y = -24 + r() * 96, a = r() * TAU; g.strokeStyle = acc; g.globalAlpha = 0.4; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14 * Math.cos(a), y - 14 * Math.sin(a)); g.stroke(); g.globalAlpha = 1; disc(g, x, y, 6, acc); } } },
    { t: "물 분자", f: "H₂O", c: "굽은 형 · 결합각 약 104.5°", d: (g, ink) => {
      g.strokeStyle = "#8a8f99"; g.lineWidth = 12; g.beginPath(); g.moveTo(-70, 45); g.lineTo(0, -10); g.lineTo(70, 45); g.stroke();
      g.strokeStyle = ink; g.lineWidth = 2; g.beginPath(); g.arc(0, -10, 58, Math.atan2(55, 70), Math.atan2(55, -70)); g.stroke();
      ball(g, 0, -10, 40, "#d8504a"); ball(g, -70, 45, 26, "#e6e8ee"); ball(g, 70, 45, 26, "#e6e8ee");
      txt(g, "O", 0, -10, "#fff", '700 26px "Noto Sans KR"'); txt(g, "104.5°", 0, 78, ink, '500 20px "Noto Sans KR"'); } },
    { t: "수소 이온 농도", f: "pH = −log[H⁺]", c: "7보다 작으면 산성, 크면 염기성", d: (g, ink) => {
      const gr = g.createLinearGradient(-160, 0, 160, 0); ["#d8383a", "#f08a2c", "#f2d43a", "#6cc04a", "#3aa0c8", "#4a5ad0", "#7a3ab0"].forEach((c, i) => gr.addColorStop(i / 6, c));
      g.fillStyle = gr; g.fillRect(-160, -30, 320, 40);
      [0, 7, 14].forEach((v) => txt(g, String(v), -160 + (v / 14) * 320, 32, ink, '700 20px "Noto Sans KR"'));
      txt(g, "산성", -110, 70, "#b0302e", '700 22px "Noto Sans KR"'); txt(g, "중성", 0, 70, "#3d8a2e", '700 22px "Noto Sans KR"'); txt(g, "염기성", 110, 70, "#3a4aa8", '700 22px "Noto Sans KR"'); } },
  ],
  bio: [
    { t: "DNA 이중 나선", f: "A–T · G–C", c: "두 가닥이 짝이 맞는 염기쌍으로 이어진다", d: (g, ink, acc) => {
      const C = ["#e57373", "#64b5f6", "#ffd54f", "#81c784"];
      for (let x = -160, i = 0; x <= 160; x += 16, i++) { const y = 55 * Math.sin(x / 40); g.strokeStyle = C[i % 4]; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x, -y); g.stroke(); }
      for (const [s, col] of [[1, acc], [-1, "#5a6fd0"]]) { g.strokeStyle = col; g.lineWidth = 6; g.beginPath(); for (let x = -165; x <= 165; x += 3) { const y = s * 55 * Math.sin(x / 40); x === -165 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); } } },
    { t: "세포의 구조", c: "핵 · 미토콘드리아 · 엽록체 · 세포막", d: (g) => {
      g.fillStyle = "#e6f1d8"; g.strokeStyle = "#6a9a58"; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 0, 155, 92, 0, 0, TAU); g.fill(); g.stroke();
      disc(g, -35, -5, 36, "#b49ad8"); disc(g, -28, -12, 11, "#7d5fb0");
      g.fillStyle = "#e89a7a"; g.beginPath(); g.ellipse(75, 35, 32, 15, 0.3, 0, TAU); g.fill();
      g.strokeStyle = "#a8583a"; g.lineWidth = 2; g.beginPath(); for (let x = -24; x <= 24; x += 4) g.lineTo(75 + x, 35 + (x / 4 % 2 ? 6 : -6) + x * 0.3); g.stroke();
      g.fillStyle = "#7cc46a"; g.beginPath(); g.ellipse(65, -42, 28, 14, -0.2, 0, TAU); g.fill(); g.fillStyle = "#4f9a40"; for (const dx of [-12, 0, 12]) g.fillRect(65 + dx - 2, -50, 4, 16); } },
    { t: "멘델의 유전", f: "Aa × Aa → 1 : 2 : 1", c: "유전자형 AA : Aa : aa 의 비", d: (g, ink) => {
      const F = `italic 700 26px ${SERIF}`, cells = [["AA", "#cfe8c4"], ["Aa", "#e6f2df"], ["Aa", "#e6f2df"], ["aa", "#f6e3c9"]];
      cells.forEach(([s, c], i) => { const x = -60 + (i % 2) * 60, y = -50 + ((i / 2) | 0) * 60; g.fillStyle = c; g.fillRect(x, y, 60, 60); g.strokeStyle = ink; g.lineWidth = 2; g.strokeRect(x, y, 60, 60); txt(g, s, x + 30, y + 30, ink, F); });
      txt(g, "A", -30, -72, ink, F); txt(g, "a", 30, -72, ink, F); txt(g, "A", -84, -20, ink, F); txt(g, "a", -84, 40, ink, F); } },
    { t: "광합성", f: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂", c: "빛에너지를 화학 에너지로 바꾼다", d: (g) => {
      g.strokeStyle = "#f2b233"; g.lineWidth = 4; for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; g.beginPath(); g.moveTo(-120 + 38 * Math.cos(a), -50 + 38 * Math.sin(a)); g.lineTo(-120 + 52 * Math.cos(a), -50 + 52 * Math.sin(a)); g.stroke(); }
      disc(g, -120, -50, 30, "#f2b233");
      g.fillStyle = "#6bb35a"; g.beginPath(); g.ellipse(50, 25, 95, 45, -0.4, 0, TAU); g.fill();
      g.strokeStyle = "#3f7a32"; g.lineWidth = 3; g.beginPath(); g.moveTo(-35, 65); g.lineTo(135, -15); g.stroke();
      arrow(g, -85, -25, -30, 5, "#e0a020", 3, 12); } },
  ],
  eng: [
    { t: "톱니바퀴와 기어비", f: "ω₁r₁ = ω₂r₂", c: "작은 기어가 큰 기어보다 빨리 돈다", d: (g) => { gear(g, -50, 0, 70, 16, "#9aa3b0"); gear(g, 74, 0, 42, 10, "#c9a24a"); } },
    { t: "지레의 원리", f: "F₁d₁ = F₂d₂", c: "받침점에서 멀리 누를수록 작은 힘으로 든다", d: (g, ink, acc) => {
      g.fillStyle = "#8a8f99"; poly(g, [[-80, 34], [-104, 76], [-56, 76]], true); g.fill();
      g.strokeStyle = "#8a5a33"; g.lineWidth = 9; g.beginPath(); g.moveTo(-165, 30); g.lineTo(165, 30); g.stroke();
      g.fillStyle = "#b0b6c0"; g.fillRect(-160, -18, 44, 44); g.strokeStyle = ink; g.lineWidth = 2; g.strokeRect(-160, -18, 44, 44);
      arrow(g, 150, -60, 150, 18, acc, 5, 16);
      txt(g, "F₂", -138, -40, ink, `italic 700 24px ${SERIF}`); txt(g, "F₁", 128, -48, acc, `italic 700 24px ${SERIF}`);
      g.strokeStyle = ink; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-138, 92); g.lineTo(-80, 92); g.moveTo(-80, 92); g.lineTo(150, 92); g.stroke();
      txt(g, "d₂", -109, 108, ink, `italic 700 20px ${SERIF}`); txt(g, "d₁", 35, 108, ink, `italic 700 20px ${SERIF}`); } },
    { t: "열기관의 효율", f: "η = W / Q₁", c: "받은 열 가운데 일로 바뀐 비율", d: (g, ink, acc) => {
      g.fillStyle = "#e88a6a"; g.fillRect(-70, -105, 140, 40); g.fillStyle = "#7aa8d8"; g.fillRect(-70, 65, 140, 40);
      txt(g, "고열원", 0, -85, "#fff", '700 20px "Noto Sans KR"'); txt(g, "저열원", 0, 85, "#fff", '700 20px "Noto Sans KR"');
      g.strokeStyle = ink; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 28, 0, TAU); g.stroke();
      arrow(g, 0, -63, 0, -32, "#d0603a", 5, 14); arrow(g, 0, 30, 0, 62, "#4a7ab8", 5, 14); arrow(g, 30, 0, 140, 0, acc, 5, 16);
      txt(g, "Q₁", 30, -48, ink, `italic 700 22px ${SERIF}`); txt(g, "W", 100, -20, acc, `italic 700 24px ${SERIF}`); } },
    { t: "4행정 기관", f: "흡입 → 압축 → 폭발 → 배기", c: "피스톤이 두 번 오르내리는 동안 크랭크축은 두 바퀴", d: (g, ink) => {
      [["#9fd0f0", 30], ["#c7d8f0", -40], ["#f0a060", 30], ["#b8b0a8", -40]].forEach(([c, py], i) => { const x = -120 + i * 80;
        g.fillStyle = c; g.fillRect(x - 26, -70, 52, py + 70); g.strokeStyle = ink; g.lineWidth = 3; g.strokeRect(x - 28, -72, 56, 130);
        g.fillStyle = "#8a8f99"; g.fillRect(x - 26, py, 52, 18); txt(g, String(i + 1), x, 80, ink, '700 22px "Noto Sans KR"'); }); } },
  ],
};
const deep = (cat) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(cat.color.slice(i, i + 2), 16) * 0.6).toString(16).padStart(2, "0")).join("");
function drawPoster(g, ps, pw, ph, cat) {
  const ink = "#2a2f38", acc = deep(cat);
  g.fillStyle = ink; g.textAlign = "center"; g.textBaseline = "middle";
  fitF(g, ps.t, pw - 40, 34, '"Noto Sans KR"'); g.fillText(ps.t, pw / 2, 52);
  g.save(); g.beginPath(); g.rect(0, 80, pw, 220); g.clip(); g.translate(pw / 2, 190); ps.d(g, ink, acc); g.restore();
  g.textAlign = "center"; g.textBaseline = "middle";
  if (ps.f) { g.fillStyle = acc; if (kr(ps.f)) fitF(g, ps.f, pw - 36, 30, '"Noto Sans KR"'); else fitF(g, ps.f, pw - 36, 46, SERIF, "italic 700"); g.fillText(ps.f, pw / 2, ps.c ? 330 : 350); }
  if (ps.c) { g.fillStyle = "#6a6f7a"; fitF(g, ps.c, pw - 30, 20, '"Noto Sans KR"', "400"); g.fillText(ps.c, pw / 2, ps.f ? 382 : 340); }
}
// 복도 게시판(1024 × 580 바탕): 짠 천을 씌운 게시판에 놋쇠 핀으로 꽂은 개념 포스터 둘과 쪽지. PAINT 는 paint.js
PAINT.board = (g, cw, ch, a) => {
    const cat = catOf(a.cat), v = a.v, w = 1024, h = 580, sr = aRng(9 + v);
    fitTo(g, cw, ch, w, h);
    g.fillStyle = "#8f8a7f"; g.fillRect(0, 0, w, h);
    { const C = ["rgba(60,56,50,.22)", "rgba(215,208,194,.20)", "rgba(40,36,32,.16)"];
      for (let i = 0; i < 7000; i++) { g.fillStyle = C[(sr() * 3) | 0]; const l = 4 + sr() * 9, v = sr() < 0.5; g.fillRect(sr() * w, sr() * h, v ? 1.4 : l, v ? l : 1.4); } }
    const L = POSTERS[cat.id], pair = [[0, 1], [2, 3], [1, 2], [3, 0]][v], rnd = aRng(cat.id.length * 31 + v * 7);
    pair.forEach((pi, j) => {
      const x = 36 + j * 396, y = 78, pw = 360, ph = 420;
      g.save(); g.translate(x + pw / 2, y + ph / 2); g.rotate((rnd() - 0.5) * 0.05); g.translate(-pw / 2, -ph / 2);
      g.fillStyle = "rgba(0,0,0,.22)"; g.fillRect(6, 8, pw, ph);
      g.fillStyle = "#fbf9f3"; g.fillRect(0, 0, pw, ph); g.fillStyle = deep(cat); g.fillRect(0, 0, pw, 10);
      drawPoster(g, L[pi], pw, ph, cat); pinAt(g, pw / 2, 22, "#b08a58"); g.restore();
    });
    const note = NOTES[(v * 2 + cat.id.length) % NOTES.length];
    g.save(); g.translate(900, 290); g.rotate((rnd() - 0.5) * 0.14);
    g.fillStyle = "rgba(0,0,0,.2)"; g.fillRect(-82, -94, 172, 180); g.fillStyle = "#efe3c4"; g.fillRect(-86, -98, 172, 180);
    note.forEach((ln, i) => txt(g, ln, 0, -22 + i * 40, "#4a4126", '500 27px "Noto Sans KR"'));
    pinAt(g, 0, -80, "#b08a58"); g.restore();
};
