// ───────────────────────── 첫 화면: 3D 글자가 날아와 제목을 만들고 복도로 들어간다 ─────────────────────────
// 건너뛰기: 버튼 · 아무 키.  점검용: ?nointro (끔) · ?introT=초 (그 순간에서 멈춤)
const intro = (() => {
  const q = new URLSearchParams(location.search);
  // 방에서 "복도로 나가기"로 돌아온 때(같은 탭에서 이미 한 번 본 뒤 #방이름 으로 들어온 때)만 건너뛴다
  let seen = false; try { seen = sessionStorage.getItem("sg.intro") === "1"; } catch (e) { /* 무시 */ }
  if (q.has("nointro") || q.has("cam") || q.has("facts") || q.has("snap") || (location.hash.length > 1 && seen && !q.has("introT"))) return null;
  const freeze = q.has("introT") ? +q.get("introT") : null;
  const G = new THREE.Group(); scene.add(G);
  const portrait = innerWidth / innerHeight < 0.9;
  const lines = portrait ? ["3D", "과학", "실험실"] : ["3D 과학 실험실"];
  const EM = portrait ? 1.9 : 2.1, LH = EM * 1.22, TZ = Z_START + 16, TY = portrait ? 3.4 : 2.9, C = new THREE.Vector3(0, TY, TZ);
  const T_LAND = 2.7, T_PUSH = 3.1, T_FLY = 4.6, T_END = 7.3, bloom0 = bloom.strength, fov0 = camera.fov;
  const rnd = (a, b) => a + Math.random() * (b - a), outCubic = (u) => 1 - Math.pow(1 - u, 3), sstep = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };

  // 글자
  const geoOf = {};
  function glyphGeo(ch) {
    if (geoOf[ch]) return geoOf[ch];
    const sp = new THREE.ShapePath(), re = /([MLQCZ])([^MLQCZ]*)/g; let m;
    while ((m = re.exec(GLYPHS[ch].d))) { const v = m[2].trim().split(" ").map(Number);
      if (m[1] === "M") sp.moveTo(v[0], v[1]); else if (m[1] === "L") sp.lineTo(v[0], v[1]); else if (m[1] === "Q") sp.quadraticCurveTo(v[0], v[1], v[2], v[3]); else if (m[1] === "C") sp.bezierCurveTo(v[0], v[1], v[2], v[3], v[4], v[5]); }
    const g = new THREE.ExtrudeGeometry(sp.toShapes(false), { depth: 0.2, bevelEnabled: true, bevelThickness: 0.028, bevelSize: 0.016, bevelSegments: 2, curveSegments: 6 });
    g.translate(-GLYPHS[ch].w / 2, -0.37, -0.1); return (geoOf[ch] = g);
  }
  const letters = []; let maxW = 0;
  lines.forEach((ln, li) => {
    const adv = [...ln].map((ch) => (ch === " " ? 0.4 : GLYPHS[ch].w + 0.03)), wd = adv.reduce((a, b) => a + b, 0) * EM; maxW = Math.max(maxW, wd);
    let x = -wd / 2; const y = TY + ((lines.length - 1) / 2 - li) * LH;
    [...ln].forEach((ch, k) => {
      const a = adv[k] * EM; if (ch !== " ") {
        const mat = new THREE.MeshStandardMaterial({ color: 0xa9c4ee, metalness: 0.85, roughness: 0.32, emissive: 0x10305a, emissiveIntensity: 0.06, envMapIntensity: 2.4 });
        const mesh = new THREE.Mesh(glyphGeo(ch), mat); mesh.scale.setScalar(EM); G.add(mesh);
        const home = new THREE.Vector3(x + a / 2, y, TZ), dir = new THREE.Vector3(rnd(0.15, 1), rnd(-0.15, 1), rnd(-0.3, 0.45)).normalize();   // 카메라가 도는 쪽(왼쪽)을 피해 오른쪽·위에서 날아온다
        const from = home.clone().addScaledVector(dir, rnd(30, 46)), ctrl = home.clone().lerp(from, 0.45).add(new THREE.Vector3(rnd(-10, 10), rnd(-6, 9), rnd(-8, 8)));
        const i = letters.length;
        letters.push({ mesh, mat, home, from, ctrl, t0: 0.1 + i * 0.125, dur: 1.5, axis: new THREE.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize(), turns: rnd(1.5, 3.2) * (Math.random() < 0.5 ? -1 : 1),
          out: new THREE.Vector3(home.x + rnd(-0.6, 0.6), (home.y - 1.3) * 1.2 + rnd(0, 0.8), rnd(-0.3, 0.5)).normalize(), ph: rnd(0, 6.28) });
      }
      x += a;
    });
  });

  let grid;
  // 무대: 별 · 바닥 모눈 · 떠도는 정다면체 · 빛 · 충격 고리 · 입구 문틀
  {
    const n = 900, p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const v = new THREE.Vector3(rnd(-1, 1), rnd(-0.15, 1), rnd(-1, 1)).normalize().multiplyScalar(rnd(34, 80)); p[i * 3] = v.x; p[i * 3 + 1] = v.y; p[i * 3 + 2] = v.z + TZ; }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    G.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xcfd8ff, size: 0.16, sizeAttenuation: true, transparent: true, opacity: 0.85, fog: false })));
    grid = new THREE.GridHelper(120, 60, 0x3a5a9a, 0x1c2444); grid.position.set(0, 0.01, TZ + 20); grid.material.transparent = true; grid.material.opacity = 0.55; G.add(grid);
  }
  const solids = [new THREE.IcosahedronGeometry(1, 1), new THREE.TorusGeometry(1, 0.03, 4, 48), new THREE.OctahedronGeometry(1), new THREE.SphereGeometry(0.9, 10, 7), new THREE.TorusGeometry(1.1, 0.03, 4, 48), new THREE.TorusKnotGeometry(0.7, 0.22, 60, 8)].map((g, i) => {
    const m = new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: [0x8fd0ff, 0xff8fb8, 0x8be8b0, 0xc9b0ff, 0xffd98a, 0x8fd0ff][i], transparent: true, opacity: 0.75 }));
    m.userData = { a: (i / 6) * Math.PI * 2, r: maxW / 2 + rnd(2.5, 5.5), y: TY + rnd(-1.6, 3.2), s: rnd(0.2, 0.42) }; m.scale.setScalar(rnd(0.8, 1.5)); G.add(m); return m;
  });
  const lamps = [0x6fc3ff, 0xb48cff, 0x7dffd0].map((c) => { const l = new THREE.PointLight(c, 0, 60, 1.5); G.add(l); return l; });
  const key = new THREE.SpotLight(0xe6efff, 0, 80, 0.55, 0.6, 1.2); key.position.set(0, TY + 9, TZ + 14); key.target.position.copy(C); G.add(key, key.target);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 128), new THREE.MeshBasicMaterial({ color: 0xa8d4ff, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }));
  ring.position.copy(C); G.add(ring);
  {
    const fm = new THREE.MeshBasicMaterial({ color: 0x8fb8ff, toneMapped: false }), z = Z_START + 1.2, t = 0.14;
    for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(t, H + t, t), fm); b.position.set(sx * (W / 2 + t / 2), (H + t) / 2, z); G.add(b); }
    const top = new THREE.Mesh(new THREE.BoxGeometry(W + 2 * t, t, t), fm); top.position.set(0, H + t / 2, z); G.add(top);
    const mask = new THREE.MeshBasicMaterial({ color: 0x070a16 });   // 문틀 둘레의 어두운 벽: 복도 바깥이 비쳐 보이지 않게
    for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), mask); b.position.set(sx * (W / 2 + t + 30), 20, z - 0.1); G.add(b); }
    const up = new THREE.Mesh(new THREE.PlaneGeometry(W + 2 * t, 40), mask); up.position.set(0, H + t + 20, z - 0.1); G.add(up);
  }
  // 문을 가리는 어두운 막: 글자가 다 모인 뒤에 걷혀 복도가 드러난다
  const cover = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ color: 0x060914, transparent: true, fog: false })); cover.position.set(0, H / 2, Z_START + 1.15); G.add(cover);
  let sub = null;
  // 밝은 복도와 달리 첫 화면은 어두운 무대: 배경·안개를 어둡게 두었다가 복도로 들어가며 원래 색으로 돌린다
  const bg0 = scene.background.clone(), fog0 = scene.fog.color.clone(), fogD0 = scene.fog.density, DARK = new THREE.Color(0x060914);
  const setBack = (v) => { for (const m of backStuff) m.visible = v; };

  // 카메라 길
  const tanH = Math.tan((camera.fov * Math.PI) / 360), D = Math.max(9, 1.14 * Math.max((maxW / 2 + 0.8) / (tanH * camera.aspect), ((lines.length * LH) / 2 + 0.9) / tanH));
  const END = new THREE.Vector3(0, EYE, Z_START - 0.5), pB = C.clone().add(new THREE.Vector3(0, -0.55, D * 0.88)), pos = new THREE.Vector3(), look = new THREE.Vector3(), far = new THREE.Vector3(0, EYE, Z_START - 40);
  const Q = new THREE.Quaternion(), V = new THREE.Vector3();
  let T = 0, on = false, done = false, skipBtn = null, pend = null;

  function place(T) {
    // 글자
    for (const L of letters) {
      const u = Math.min(1, Math.max(0, (T - L.t0) / L.dur)), e = outCubic(u), k = 1 - e, land = T - (L.t0 + L.dur);
      V.copy(L.from).multiplyScalar(k * k).addScaledVector(L.ctrl, 2 * k * e).addScaledVector(L.home, e * e); L.mesh.position.copy(V);
      L.mesh.quaternion.setFromAxisAngle(L.axis, k * L.turns * Math.PI * 2);
      let sc = EM * (0.35 + 0.65 * e);
      if (land > 0) { sc = EM * (1 + 0.22 * Math.exp(-land * 7) * Math.cos(land * 16)); L.mesh.position.y += Math.sin(T * 1.4 + L.ph) * 0.035; L.mesh.rotation.y = Math.sin(T * 0.9 + L.ph) * 0.06; }
      L.mesh.scale.setScalar(sc); L.mesh.visible = T >= L.t0;
    }
    const F = T > T_LAND ? Math.exp(-(T - T_LAND) * 2.6) : 0, rise = sstep(T / 1.2);
    for (const L of letters) L.mat.emissiveIntensity = 0.06 + 0.22 * F + (T > L.t0 + L.dur ? 0.18 * Math.exp(-(T - L.t0 - L.dur) * 5) : 0);
    // 빛
    lamps.forEach((l, i) => { const a = T * (0.9 + i * 0.35) + i * 2.1; l.position.set(Math.cos(a) * (maxW / 2 + 1.5), TY + Math.sin(a * 1.3) * 3, TZ + 3.5 + Math.sin(a) * 4); l.intensity = rise * (8 + 26 * F); });
    key.intensity = rise * (28 + 60 * F); key.angle = 0.4 + 0.25 * Math.sin(T * 0.8);
    bloom.strength = 0.14 + 0.2 * F;
    const rt = T - T_LAND; ring.visible = rt > 0 && rt < 1.3; if (ring.visible) { ring.scale.setScalar(0.5 + rt * (maxW * 0.9)); ring.material.opacity = Math.max(0, 0.5 * (1 - rt / 1.3)); }
    for (const m of solids) { const d = m.userData, a = d.a + T * d.s; m.position.set(Math.cos(a) * d.r, d.y + Math.sin(T * 0.7 + d.a) * 0.5, TZ - 1 + Math.sin(a) * 4); m.rotation.set(T * 0.6 + d.a, T * 0.45, 0); }
    cover.material.opacity = 1 - sstep((T - (T_FLY - 0.7)) / 1.0); cover.visible = cover.material.opacity > 0.01;
    grid.material.opacity = 0.55 * cover.material.opacity; grid.visible = cover.visible;
    if (sub) sub.material.opacity = sstep((T - T_LAND - 0.2) / 0.6) * (1 - sstep((T - T_FLY) / 0.5));
    // 카메라
    let roll = 0, fov = fov0;
    if (T < T_PUSH) {
      const e = outCubic(T / T_PUSH), ph = -1.3 * (1 - e), r = D * (1.75 - 0.75 * e), h = 5.2 * (1 - e) + 0.35 * e;
      pos.set(C.x + Math.sin(ph) * r, TY + h, TZ + Math.cos(ph) * r); look.copy(C); roll = 0.3 * (1 - e);
    } else if (T < T_FLY) {
      const u = (T - T_PUSH) / (T_FLY - T_PUSH), e = sstep(u), ph = 0.1 * Math.sin(u * Math.PI);
      pos.set(Math.sin(ph) * D, TY + 0.35 - 0.9 * e, TZ + D * (1 - 0.12 * e)); look.copy(C); roll = -0.04 * Math.sin(u * Math.PI);
    } else {
      const u = Math.min(1, (T - T_FLY) / (T_END - T_FLY)), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      pos.lerpVectors(pB, END, e); look.lerpVectors(C, far, sstep(e * 1.7)); fov = fov0 + 16 * Math.sin(Math.PI * Math.min(1, u * 1.15)); roll = 0.05 * Math.sin(u * Math.PI * 2);
      const b = sstep((TZ + 8 - pos.z) / 8);   // 카메라가 다가오면 글자가 양옆으로 갈라진다
      if (b > 0) for (const L of letters) { L.mesh.position.addScaledVector(L.out, b * 11); L.mesh.quaternion.multiply(Q.setFromAxisAngle(L.axis, b * 4)); }
      bloom.strength = bloom0 + (0.14 - bloom0) * (1 - u) + 0.12 * Math.sin(Math.PI * u) * (1 - u);
    }
    camera.position.copy(pos); camera.lookAt(look); camera.rotateZ(roll);
    if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
    setBack(pos.z < Z_START + 0.75);
    { const k = sstep((Z_START + 2.6 - pos.z) / 2.6); scene.background.copy(DARK).lerp(bg0, k); scene.fog.color.copy(DARK).lerp(fog0, k); scene.fog.density = fogD0 * (0.25 + 0.75 * k); }
  }
  function finish() {
    if (done) return; done = true; on = false;
    scene.remove(G); G.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
    setBack(true); scene.background.copy(bg0); scene.fog.color.copy(fog0); scene.fog.density = fogD0; bloom.strength = bloom0; camera.fov = fovFor(camera.aspect); camera.updateProjectionMatrix();
    camera.position.copy(END); yaw = 0; pitch = -0.02; setMode("walk");
    document.body.classList.remove("intro"); if (skipBtn) skipBtn.remove(); removeEventListener("keydown", onKey, true);
    if (pend) { const f = pend; pend = null; setTimeout(f, 400); }
  }
  function onKey(e) { if (on) { e.stopPropagation(); finish(); } }
  document.body.classList.add("intro");
  return {
    start() {
      mode = "intro"; on = true; T = 0; setBack(false); try { sessionStorage.setItem("sg.intro", "1"); } catch (e) { /* 무시 */ }
      const tex = canvasTex(1600, 150, (g, w, h) => { g.textAlign = "center"; g.textBaseline = "middle"; g.font = '500 62px "Noto Sans KR"'; g.fillStyle = "#e9ecff"; g.fillText("복도를 걸으며 문을 열면, 과학이 펼쳐집니다", w / 2, h / 2); });
      const sw = Math.min(maxW * 0.95, portrait ? 7.2 : 11); sub = new THREE.Mesh(new THREE.PlaneGeometry(sw, (sw * 150) / 1600), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, toneMapped: false, depthWrite: false, fog: false }));
      sub.position.set(0, TY - (lines.length * LH) / 2 - 0.55, TZ + 0.2); G.add(sub);
      skipBtn = document.createElement("button"); skipBtn.id = "introSkip"; skipBtn.className = "glass"; skipBtn.textContent = "건너뛰기 ▸"; skipBtn.onclick = finish; document.body.appendChild(skipBtn);
      addEventListener("keydown", onKey, true);
      place(freeze ?? 0);
    },
    after(f) { if (done) setTimeout(f, 600); else pend = f; },   // 첫 화면이 끝난 뒤에 할 일(주소의 #방이름 으로 들어가기)
    tick(dt) { if (!on) return; if (freeze !== null) { place(freeze); return; } T += dt; if (T >= T_END) finish(); else place(T); },
  };
})();

