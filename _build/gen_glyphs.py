# 첫 화면 3D 제목에 쓸 글자 윤곽선을 글꼴에서 뽑아 _build/glyphs.js 로 적는다 (고운바탕 Bold, OFL)
import io, sys
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen

font = TTFont(sys.argv[1]); out = sys.argv[2]
TEXT = "3D과학실험실"
gs, cmap, upm = font.getGlyphSet(), font.getBestCmap(), font["head"].unitsPerEm
f = lambda v: ("%.3f" % (v / upm)).rstrip("0").rstrip(".") or "0"
rows = []
for ch in dict.fromkeys(TEXT):
    name = cmap[ord(ch)]; pen = DecomposingRecordingPen(gs); gs[name].draw(pen); d = []; cur = None
    for op, pts in pen.value:
        if op == "moveTo": d.append("M%s %s" % (f(pts[0][0]), f(pts[0][1]))); cur = pts[0]
        elif op == "lineTo": d.append("L%s %s" % (f(pts[0][0]), f(pts[0][1]))); cur = pts[0]
        elif op == "qCurveTo":
            offs, end = list(pts[:-1]), pts[-1]
            if end is None: raise SystemExit("닫힌 qCurve 는 다루지 않음: " + ch)
            for i, c in enumerate(offs):
                to = end if i == len(offs) - 1 else ((c[0] + offs[i + 1][0]) / 2, (c[1] + offs[i + 1][1]) / 2)
                d.append("Q%s %s %s %s" % (f(c[0]), f(c[1]), f(to[0]), f(to[1])))
            if not offs: d.append("L%s %s" % (f(end[0]), f(end[1])))
            cur = end
        elif op == "curveTo":
            a, b, c = pts; d.append("C%s %s %s %s %s %s" % (f(a[0]), f(a[1]), f(b[0]), f(b[1]), f(c[0]), f(c[1]))); cur = c
        elif op in ("closePath", "endPath"): d.append("Z")
    rows.append('  "%s": { w: %s, d: "%s" },' % (ch, f(gs[name].width), " ".join(d)))
    print(ch, name, gs[name].width, len(d))
io.open(out, "w", encoding="utf-8", newline="\n").write("// 첫 화면 3D 제목 글자의 윤곽선 (고운바탕 Bold · SIL OFL). gen_glyphs.py 로 만든다. 좌표는 em 단위, y 는 위쪽.\nconst GLYPHS = {\n" + "\n".join(rows) + "\n};\n")
