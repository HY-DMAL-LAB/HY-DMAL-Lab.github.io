# Data Mining & Algorithm Laboratory 홈페이지

주소: https://hy-dmal-lab.github.io/ (저장소 이름은 `HY-DMAL-Lab.github.io`)

## 구성
| 경로 | 내용 |
|---|---|
| `index.html` | HOME |
| `members/` `research/` `projects/` `publications/` `gallery/` `courses/` `opening/` | 각 페이지의 `index.html` |
| `home/` | 예전 `/home` 주소를 첫 화면으로 연결 |
| `assets/img/` | 이미지 (`페이지이름-번호`, 여러 페이지에서 쓰면 `common-번호`) |
| `assets/css/site.css` | 디자인 |
| `assets/js/site.js` | 메뉴, 슬라이드, 검색 동작 |

## 수정
1. 해당 페이지의 `index.html`에서 문구를 찾아 고칩니다.
2. 이미지는 `assets/img/`에 넣고 `../assets/img/파일명`으로 연결합니다 (HOME은 `assets/img/파일명`).
3. `data-date="YYYY-MM-DD"`와 그 옆의 날짜가 화면에 나오는 "Page updated" 날짜입니다.
4. 메뉴와 하단 주소는 페이지마다 들어 있으므로 8개 파일을 모두 고쳐야 합니다.
5. PUBLICATIONS는 연도별로 묶여 있습니다. 새 논문은 해당 연도 제목(`id="year-2027"` 등) 아래에 넣고, 새 연도는 `lab-year` 구역을 복사해 연도를 바꿉니다.
6. PROJECTS의 기관 로고(`assets/img/logo-기관.png`)는 바깥 여백을 잘라낸 파일을 쓰면 크기가 자동으로 맞춰집니다.
7. GALLERY 사진은 가로 1200px 정도의 JPG로 줄여서 넣으면 페이지가 빨리 열립니다. 같은 크기의 틀에 맞춰 가장자리가 조금 잘려 보입니다.
8. 탭 제목과 링크 미리보기 설명은 각 페이지 위쪽의 `<title>`, `description`, `og:title`, `og:description`입니다.
9. 페이지를 새로 만들거나 없애면 `sitemap.xml`(구글 검색용 페이지 목록)에도 주소를 넣거나 뺍니다. 내용만 고칠 때는 그대로 두면 됩니다.

검색은 페이지 내용을 바로 읽으므로 따로 갱신할 필요가 없습니다.

## 미리보기
```
python3 -m http.server 8000
```
실행 후 http://localhost:8000 을 엽니다. 파일을 더블클릭해서 열면 메뉴와 검색이 동작하지 않습니다.
