# Personal Blog 사용법

이 블로그는 **Jekyll**과 **GitHub Pages**로 작동합니다.
`blog/_posts/` 폴더에 Markdown 파일을 만들고 GitHub에 push하면 새 글이
자동으로 게시됩니다.

## 블로그 구조

```text
blog/
├── _posts/              # 블로그 글을 저장하는 폴더
├── _layouts/            # 글과 목록의 HTML 레이아웃
├── assets/css/          # 블로그 디자인
├── assets/images/       # 블로그에서 사용하는 이미지
└── index.html           # 한국어 블로그 메인
```

새 글을 작성할 때는 `blog/_posts/`만 사용하면 됩니다. `index.html`이나
레이아웃 파일은 수정하지 않아도 됩니다.

## 1. 새 글 파일 만들기

`blog/_posts/` 폴더에 새 Markdown 파일을 만듭니다.

파일 이름은 다음 형식을 사용합니다.

```text
YYYY-MM-DD-short-title.md
```

예시:

```text
2026-08-02-first-cosmology-note.md
```

날짜 뒤의 제목은 영어 소문자, 숫자와 하이픈(`-`)을 사용하는 것이 안전합니다.
이 파일 이름을 바탕으로 글의 주소가 만들어집니다.

```text
https://pmj0324.github.io/blog/2026/08/02/first-cosmology-note/
```

## 2. 글 작성하기

파일 맨 위에는 아래와 같은 글 정보가 필요합니다.

```markdown
---
title: 첫 번째 우주론 노트
description: 이 글을 한 문장으로 설명합니다.
categories:
  - Cosmology
---

여기부터 실제 글을 작성합니다.

## 첫 번째 소제목

본문을 자유롭게 작성하면 됩니다.
```

작성한 글은 아래 블로그 메인에 표시됩니다.

```text
https://pmj0324.github.io/blog/
```

## 3. 폴더 선택하기

현재 사용할 수 있는 폴더 이름은 다음과 같습니다.

- `Cosmology`
- `Astrophysics`
- `Machine Learning`
- `Generative Model`
- `Python`

예를 들어 Python 폴더에 넣으려면 다음과 같이 작성합니다.

```yaml
categories:
  - Python
```

어떤 폴더에도 넣지 않으려면 `categories` 부분을 생략해도 됩니다.

### 아직 안 쓴 글 걸어 두기

제목만 먼저 정해 두고 싶으면 글 정보에 `planned: true`를 넣습니다.

```yaml
---
title: "Flow Matching 기초"
categories:
  - Generative Model
planned: true
---
```

이런 글은 블로그의 "전체 글" 트리에 회색으로 "예정"이라고만 표시되고,
"최근 글"이나 폴더의 글 개수에는 들어가지 않습니다. 글을 다 쓰면
`planned: true` 줄을 지우고, 파일 이름의 날짜를 실제로 쓴 날로 바꿉니다.

## 4. Markdown 문법

````markdown
# 가장 큰 제목
## 소제목
### 더 작은 제목

**굵은 글씨**
*기울임 글씨*

- 첫 번째 항목
- 두 번째 항목

[링크 이름](https://example.com)

`짧은 코드`

```python
print("Hello, world!")
```
````

이미지는 `blog/assets/images/` 안에 저장한 뒤 다음처럼 사용할 수 있습니다.

```markdown
![이미지 설명](/blog/assets/images/example.png)
```

### 움직이는 그래프

프리드만 방정식 글에는 밀도를 바꾸면 곡선이 바뀌는 그래프가 들어 있다. 글에는 아래
한 줄만 쓰면 된다.

```liquid
{% include friedmann_lab.html %}
```

- 모양: `blog/_includes/friedmann_lab.html`
- 계산과 그리기: `blog/assets/js/friedmann-lab.js`
- 같은 글의 성분별 밀도 그림: `blog/_includes/friedmann_density.html`. 그리는 코드는 위 스크립트에 함께 있어서, 이 그림만 따로 쓸 수는 없다.
- 슈바르츠실트 해 글의 유효 퍼텐셜 그림: `blog/_includes/schwarzschild_potential.html`과 `blog/assets/js/schwarzschild.js`
- 스타일: `blog/assets/css/style.css`의 `.lab` 부분

이 줄의 앞뒤에는 빈 줄을 하나씩 둔다.

### 수식 쓰기

글 정보에 `math: true`를 넣으면 그 글에서 LaTeX 수식을 쓸 수 있습니다.

```yaml
---
title: "프리드만 방정식: 스치기"
categories:
  - Cosmology
math: true
---
```

수식은 `$$`로 감쌉니다. 문장 안에 쓰면 글자처럼 들어가고, 위아래를 한 줄씩
비우고 따로 쓰면 가운데에 크게 나옵니다. `\tag{1}`을 붙이면 오른쪽에 식 번호가
생깁니다.

```markdown
밀도는 $$\rho \propto a^{-3}$$으로 줄어든다.

$$
H^2 = \frac{8\pi G}{3}\,\rho
\tag{1}
$$
```

주의할 점이 몇 가지 있습니다.

- `$` 하나로 감싸는 방식(`$x$`)은 되지 않습니다. 항상 `$$`를 씁니다.
- 따로 쓰는 수식은 위아래에 빈 줄이 있어야 합니다. 없으면 문장 안의 수식으로
  바뀝니다.
- 문장 안의 수식은 한 줄 안에서 끝냅니다. 중간에 줄을 바꾸면 깨질 수 있습니다.
- 수식 안에 세로 막대(`|`)를 쓰면 표로 바뀝니다. `\lvert`, `\rvert`를 씁니다.
- 여는 중괄호 두 개를 붙여 쓰면(`\frac{ {a} }{b}`에서 공백을 뺀 모양) 그
  부분이 사라집니다. 사이에 공백을 넣습니다.
- 소제목과 글의 첫 문단에는 수식을 넣지 않습니다. 목차와 블로그 메인에는
  수식이 그려지지 않고 글자 그대로 나옵니다.

## 5. GitHub에 게시하기

VS Code에서 `Terminal` → `New Terminal`을 열고 저장소의 최상위 폴더에서
다음 명령을 실행합니다.

```bash
git status
git add blog/_posts/2026-08-02-first-cosmology-note.md
git commit -m "Add first cosmology note"
git push origin main
```

`git add` 뒤의 경로는 실제로 작성한 파일 이름으로 바꿉니다.

push가 끝나면 GitHub Pages가 블로그를 자동으로 다시 만듭니다. 보통 몇 분 뒤
블로그 페이지를 새로고침하면 새 글이 나타납니다.

## 전체 과정 요약

```text
blog/_posts에 Markdown 파일 만들기
→ 글 정보와 본문 작성하기
→ 파일 저장하기
→ git add
→ git commit
→ git push
→ GitHub Pages에서 자동 게시
```

## 로컬에서 미리 보기

Ruby와 Jekyll이 설치되어 있다면 저장소의 최상위 폴더에서 실행합니다.

```bash
bundle install
bundle exec jekyll serve
```

그다음 브라우저에서 아래 주소를 엽니다.

```text
http://127.0.0.1:4000/blog/
```

미리 보기를 종료하려면 터미널에서 `Ctrl+C`를 누릅니다.

현재 macOS 기본 Ruby는 이 프로젝트의 Jekyll 버전보다 오래되었을 수 있습니다.
로컬 미리 보기가 되지 않더라도 GitHub에 push한 뒤 자동 배포하는 방식은 사용할
수 있습니다.
