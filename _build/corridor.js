// ───────────────────────── 과학 실험실 복도 꾸밈 ─────────────────────────
// 복도 창과 다음 교실 문 사이의 벽마다 게시판(개념 포스터 · 쪽지). 그림은 facts.js(PAINT.board)에 있다(그림 일꾼과 함께 쓴다).
function addDeco() {
  const BW = 1.8, BH = BW * 580 / 1024, BY = 1.72, FW = 0.016, FD = 0.03;
  const ovl = new THREE.PlaneGeometry(BW, BH, 12, 8);   // 덧그릴 때 빛을 꼭짓점마다 계산하므로 잘게
  const cork = hallMat({ color: 0x8b867b, roughness: 0.95 }, { wuv: null });   // 멀리서는 빈 게시판만
  for (const a of arches) {
    let n = 0;
    for (const rz of [...new Set(slots.filter((s) => s.cat === a.cat).map((s) => s.z))]) for (const side of [-1, 1]) {
      const zc = rz - NOTICE_Z, xw = side * W / 2, xf = xw - side * FD / 2, ry = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      for (const k of [-1, 1]) { box(FD, BH + 2 * FW, FW, M.trim, xf, BY, zc + k * (BW + FW) / 2); box(FD, FW, BW, M.trim, xf, BY + k * (BH + FW) / 2, zc); }
      addStatic(new THREE.PlaneGeometry(BW, BH), cork, xw - side * 0.01, BY, zc, ry);
      const fa = { cat: a.cat.id, v: n++ % 4 };
      const m = noRefl(signPlane(BW, BH, PLACE, xw - side * 0.02, BY, zc, ry));
      lazyMap(m.material, zc, ["board", 1024, 580, fa]);
      m.material.roughness = 0.9;
      DETAIL.push({ o: m, z: zc, mat: m.material });
      ovlAdd(m, { geo: ovl, c: new THREE.Vector3(xw, BY, zc), hi: ["board", 1800, 1020, fa], dens: 1024 / BW, half: BW / 2 });
    }
  }
}
function decoTick() {}
// 방 안: 화면 양옆의 학생 책상과 의자
function roomDeco(add, s, farX, z) {
  for (const k of [-1, 1]) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
    const x = farX - s * (1.7 + i * 1.35), pz = z + k * (2.05 + j * 1.0);
    if (i === 2 && j === 0) continue;   // 들어서는 길은 비운다
    add(new THREE.BoxGeometry(0.45, 0.03, 0.65), RM.floor, x, 0.73, pz);
    add(new THREE.BoxGeometry(0.38, 0.1, 0.56), RM.white, x, 0.665, pz);
    for (const e of [-1, 1]) { add(new THREE.BoxGeometry(0.4, 0.03, 0.03), RM.white, x, 0.02, pz + e * 0.28); add(new THREE.BoxGeometry(0.03, 0.62, 0.03), RM.white, x, 0.33, pz + e * 0.28); }
    const cx = x - s * 0.48;
    add(new THREE.BoxGeometry(0.38, 0.025, 0.38), RM.floor, cx, 0.43, pz);
    add(new THREE.BoxGeometry(0.02, 0.2, 0.36), RM.floor, cx - s * 0.19, 0.76, pz);
    for (const e of [-1, 1]) { add(new THREE.BoxGeometry(0.025, 0.86, 0.025), RM.white, cx - s * 0.18, 0.43, pz + e * 0.16); add(new THREE.BoxGeometry(0.025, 0.42, 0.025), RM.white, cx + s * 0.16, 0.21, pz + e * 0.16); }
  }
  return [];
}

// '복도로 나가기' 막대: 끌어서 옮길 수 있고 자리는 이 기기에 기억한다(손잡이를 두 번 누르면 제자리)
const placeLabBar = (() => {
  const bar = document.getElementById("labBar"), KEY = SITE.key + ".backPos";
  let pos = null, st = null, moved = false;
  try { pos = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* 무시 */ }
  const cl = (v, a, b) => Math.min(Math.max(v, a), Math.max(a, b));
  const put = () => {
    if (!pos || typeof pos.x !== "number") { bar.style.left = bar.style.top = bar.style.transform = ""; return; }
    const w = bar.offsetWidth || 300, h = bar.offsetHeight || 44;
    bar.style.left = cl(pos.x * innerWidth, w / 2 + 6, innerWidth - w / 2 - 6) + "px";
    bar.style.top = cl(pos.y * innerHeight, h / 2 + 6, innerHeight - h / 2 - 6) + "px";
    bar.style.transform = "translate(-50%,-50%)";
  };
  bar.querySelectorAll("a,button").forEach((el) => { el.draggable = false; });
  bar.addEventListener("pointerdown", (e) => {
    if (e.button) return; const r = bar.getBoundingClientRect();
    st = { x: e.clientX, y: e.clientY, cx: r.left + r.width / 2, cy: r.top + r.height / 2, id: e.pointerId }; moved = false;
  });
  bar.addEventListener("pointermove", (e) => {
    if (!st || e.pointerId !== st.id) return;
    const dx = e.clientX - st.x, dy = e.clientY - st.y;
    if (!moved) { if (Math.hypot(dx, dy) < 8) return; moved = true; try { bar.setPointerCapture(st.id); } catch (x) { /* 무시 */ } bar.classList.add("drag"); }
    pos = { x: (st.cx + dx) / innerWidth, y: (st.cy + dy) / innerHeight }; put();
  });
  const end = () => {
    if (!st) return; st = null; bar.classList.remove("drag");
    if (moved) { try { localStorage.setItem(KEY, JSON.stringify(pos)); } catch (x) { /* 무시 */ } setTimeout(() => { moved = false; }, 0); }
  };
  bar.addEventListener("pointerup", end); bar.addEventListener("pointercancel", end);
  bar.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  document.getElementById("labGrip").addEventListener("dblclick", () => { pos = null; try { localStorage.removeItem(KEY); } catch (x) { /* 무시 */ } put(); });
  addEventListener("resize", put);
  return put;
})();

