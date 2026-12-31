# 3D 과학 실험실

Babylon.js·three.js로 만든 과학 시뮬레이션 22개를 **가상 전시관 복도**로 묶은 페이지입니다.
분야(천문·우주 8, 물리 6, 화학 2, 생물·복잡계 3, 공학·기계 2)마다 천장에 표지가 걸려 있고, 양쪽 벽의 교실 미닫이문을 누르면
문 앞으로 걸어가 문이 열리고 방 안으로 들어갑니다. 방 안쪽 화면과 아래 패널의 "실험실 열기"로 프로젝트를 엽니다.

- 주소: https://infgrp.github.io/science-3d-gallery/
- 정적 파일(`index.html` 과 재질 사진 `tex/`), three.js 0.160.0 (jsDelivr CDN), 백엔드 없음.
- 조작: 드래그로 둘러보기, W/S·화살표로 걷기(Shift 빠르게), 휴대폰은 화면의 ▲▼. Esc 로 방에서 나오기.
- "☰ 목록"은 전체 목록(바로 열기 링크 포함)이며, WebGL 을 쓸 수 없는 기기에서는 목록만 보여 준다.
- 방 바로 가기: 주소 뒤에 `#저장소이름` (예: `#jet-engine-3d`).
- 점검용 주소 매개변수: `?snap`(애니메이션 없이 끝 상태), `?fast`(짧은 애니메이션), `?dbg`(상태를 제목에).
- 프로젝트를 더하려면 `_build/cats.js` 의 `P` 배열에 한 줄을 넣는다 (`c` 분야, `i` 아이콘, `n` 이름, `l` 라이브러리, `u` 주소, `d` 설명, `isNew`). 문과 방은 자동으로 생긴다.

## 조립

`index.html` 은 직접 고치지 않고 조립한다.

```
python _build/build.py
```

| 파일 | 내용 |
|---|---|
| `_build/shell.html` | 페이지 틀: 화면 글자 · 버튼 · 목록, 걷기와 문 열기, 시작 순서 |
| `_build/cats.js` | 사이트 설정(`SITE`), 분야(`CATS`), 실험실 목록(`P`). 방을 더하려면 `P` 에 한 줄을 넣는다 |
| `_build/art.js` | 문 안내판과 방 화면의 개념 그림(`ART`). 키는 주소의 저장소 이름 |
| `_build/facts.js` | 복도 게시판의 개념 포스터(`POSTERS`)와 쪽지 |
| `_build/hall.js`, `_build/paint.js` | 학교 복도 자체와 글자판 그림. **수학 체험센터(math-3d-center)와 똑같은 파일**이므로 한쪽을 고치면 다른 쪽에도 복사한다 |
| `_build/corridor.js` | 이 사이트만의 꾸밈: 게시판 배치, 교실 책상, 나가기 막대 |
| `_build/intro.js`, `_build/glyphs.js` | 첫 화면(3D 글자). 글자 윤곽선은 `_build/gen_glyphs.py` 로 고운바탕 Bold(OFL)에서 뽑는다 |
| `tex/` | 벽과 나무 재질 사진: [ambientCG](https://ambientcg.com) `Travertine009`, [Poly Haven](https://polyhaven.com) `walnut_veneer`, `painted_plaster_wall`, `oak_veneer_01` (CC0) |

- 첫 화면은 "건너뛰기" 버튼이나 아무 키로 넘긴다. 점검용 주소: `?nointro`(끔), `?introT=초`(그 순간에서 멈춤), `?cam=x,z,방향(도)`(그 자리에서 보기).
- 복도의 구조와 다른 점검용 주소는 수학 체험센터 README 의 "실제 학교 복도처럼 보이게 한 것"에 있다.
