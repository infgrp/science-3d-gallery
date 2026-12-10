# 3D 과학 실험실 index.html 을 조립한다: _build/src.html(복도 본체) + 첫 화면(glyphs.js · intro.js)
#   py -3.12 _build/build.py
# 복도·방 목록은 src.html 을 고치고 이 스크립트를 다시 돌린다. (수학 체험센터도 src.html 을 틀로 쓴다)
import io, os

here = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: io.open(p, encoding="utf-8").read()
NL = "\n"
s = rd(os.path.join(here, "src.html")).replace(chr(13) + NL, NL)
def sub(x, y, cnt=1):
    global s
    assert s.count(x) == cnt, (s.count(x), x)
    s = s.replace(x, y)
BAR = "// " + "─" * 25 + " 매 프레임 " + "─" * 25
# 입구 뒤 벽과 그 장식(징두리·손잡이 띠·걸레받이·환영 표지)은 첫 화면 동안 숨긴다
sub("wallBox(0, H / 2, Z_START + 1, W + 0.5, H, T_W, creamMat); // 입구 뒤", "const backStuff = [wallBox(0, H / 2, Z_START + 1, W + 0.5, H, T_W, creamMat)]; // 입구 뒤")
for part in ["wallBox(0, WH / 2, zz + dz * (T_W / 2 + 0.01), W, WH, 0.02, wainMat);", "wallBox(0, WH, zz + dz * (T_W / 2 + 0.02), W, 0.05, 0.05, railMat);", "wallBox(0, 0.06, zz + dz * (T_W / 2 + 0.02), W, 0.12, 0.04, baseMat);"]:
    sub("  " + part, "  { const m = " + part[:-1] + "; if (dz < 0) backStuff.push(m); }")
sub("  signPlane(4.8, 0.9, welcomeTex(), 0, H - 0.75, Z_START + 0.85, Math.PI);", "  backStuff.push(signPlane(4.8, 0.9, welcomeTex(), 0, H - 0.75, Z_START + 0.85, Math.PI));")
sub(BAR, rd(os.path.join(here, "glyphs.js")) + rd(os.path.join(here, "intro.js")) + BAR)
sub("  camera.rotation.set(pitch, yaw, 0);" + NL + "  if (room) room.deco", '  if (mode === "intro") intro.tick(dt); else camera.rotation.set(pitch, yaw, 0);' + NL + "  if (room) room.deco")
sub('  setMode("walk");' + NL + '  const ld = document.getElementById("load");', '  setMode("walk");' + NL + "  if (intro) intro.start();" + NL + '  const ld = document.getElementById("load");')
sub("setTimeout(() => enterRoom(k), 600)", "(intro ? intro.after : (f) => setTimeout(f, 600))(() => enterRoom(k))")
sub("#load { position: fixed;", "#brand, #tools, #zones, #hint, #pad { transition: opacity .9s; }" + NL
    + "body.intro #brand, body.intro #tools, body.intro #zones, body.intro #hint, body.intro #pad, body.intro #tip { opacity: 0 !important; pointer-events: none; }" + NL
    + "#introSkip { position: fixed; right: 18px; bottom: 18px; z-index: 8; padding: 9px 16px; border-radius: 999px; font-size: 14px; color: var(--ink); cursor: pointer; opacity: .9; }" + NL
    + "#load { position: fixed;")
# 로딩 글자 화면은 쓰지 않는다
sub('<div id="load"><div><b>3D 과학 실험실</b>교실 불을 켜는 중…</div></div>', '<div id="load"></div>')
sub("ld.style.opacity = 0; setTimeout(() => ld.remove(), 700);", "ld.remove();")
io.open(os.path.join(here, "..", "index.html"), "w", encoding="utf-8", newline="").write(s)
print("science gallery built;", len(s), "bytes")
