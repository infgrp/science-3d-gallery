# 3D 과학 실험실 index.html 을 조립한다.
#   python _build/build.py
# 틀은 _build/shell.html 이다. 그 안의 "//@include 파일이름" 줄을 _build 폴더의 그 파일 내용으로 바꾼다.
#   cats.js     사이트 설정(SITE)과 전시 목록(CATS · P)
#   paint.js    글자판 그림(문 안내판 · 표지판 · 방 화면). 수학 체험센터와 같은 파일
#   facts.js    복도 게시판의 개념 포스터(POSTERS, PAINT.board)
#   hall.js     실제 학교 같은 복도(렌더러 · 조명 · 재질 · 벽 · 창 · 문 · 방). 수학 체험센터와 같은 파일
#   corridor.js 복도 꾸밈: 게시판 · 교실 책상 · 나가기 막대
#   art.js      문 명판 · 방 화면에 그리는 개념 그림
#   glyphs.js   첫 화면 3D 제목 글자 윤곽(gen_glyphs.py 로 만든다)
#   intro.js    첫 화면: 글자가 날아와 제목을 만들고 복도로 들어간다
import io, os, re

here = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: io.open(p, encoding="utf-8").read()
s = rd(os.path.join(here, "shell.html"))

used = []
def inc(m):
    name = m.group(1)
    used.append(name)
    body = rd(os.path.join(here, name)).replace("\r\n", "\n")
    return body if body.endswith("\n") else body + "\n"

s = re.sub(r"^//@include ([\w.]+)\n", inc, s, flags=re.M)
assert "//@include" not in s, "include line left"
io.open(os.path.join(here, "..", "index.html"), "w", encoding="utf-8", newline="\n").write(s)
print("included", ", ".join(used), "->", len(s.encode("utf-8")), "bytes")
