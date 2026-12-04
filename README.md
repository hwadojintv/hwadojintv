# 화도진티비 공식 홈페이지 (hwadojintv)

인천 제물포구 영상제작사 **화도진티비**의 사업자 안내 + 포트폴리오 홈페이지입니다.
GitHub Pages + 자체 도메인(`hwadojintv.co.kr`)으로 서비스됩니다.

- 라이브 주소: https://hwadojintv.co.kr/
- 정적 사이트(HTML/CSS/JS만) — 빌드 과정 없음, 서버 필요 없음

## 폴더 구조

```
/
├── index.html          홈 (서비스·진행 절차·FAQ)
├── about.html          회사소개 (사업자 정보·대표 소개·주요 이력)
├── portfolio.html      포트폴리오 (대표 작업 + 촬영 분야, 필터)
├── contact.html        문의 (연락처·준비 사항·사업자 정보)
├── 404.html            없는 주소 안내
├── assets/
│   ├── css/style.css   전체 디자인
│   ├── js/main.js      메뉴·필터·유튜브 썸네일·등장 효과
│   └── img/            로고, 파비콘, OG 이미지
├── robots.txt          검색·AI 크롤러 허용 + 사이트맵
├── sitemap.xml         페이지 목록
├── llms.txt            AI에게 보내는 요약 명함
├── llms-full.txt       AI용 전문 안내
├── CNAME               커스텀 도메인 (hwadojintv.co.kr)
├── favicon.ico         루트 파비콘 (브라우저 기본 요청 /favicon.ico)
└── .nojekyll           GitHub Pages에서 Jekyll 처리 생략
```

## 자주 하는 수정

### 1) 포트폴리오에 영상 추가하기

`portfolio.html`에서 카드 하나를 통째로 복사한 뒤 세 가지만 바꾸면 됩니다.

```html
<article class="pcard reveal" data-kind="work drone" data-youtube="유튜브영상ID">
  <div class="pmedia"><div class="ph">영상 준비 중</div></div>
  <div class="pbody">
    <div class="pmeta"><span class="ptag">드론 항공촬영</span><span class="pdate">2026. 12</span></div>
    <h3>영상 제목</h3>
    <p>한두 줄 설명.</p>
  </div>
</article>
```

- `data-youtube="영상ID"`를 넣으면 **썸네일이 자동으로 표시**됩니다(영상ID는 `https://youtu.be/` 뒤의 11자리).
- 클릭하면 유튜브로 넘어가게 하려면 `<article>` 대신 `<a class="pcard" href="https://youtu.be/영상ID" ...>`로 바꿉니다.
- 분류(`data-kind`) 값: `work`(대표 작업) `drone` `event` `promo` `local` `media` — 여러 개를 공백으로 나열할 수 있습니다.

### 2) 문의처·사업자 정보 바꾸기

전화번호 `010-4455-2001`, 이메일 `010-4455-2001k@kakao.com`이 4개 페이지의 본문·푸터에 들어 있습니다.
바꿀 때는 아래 한 줄로 전체 치환하면 빠집니다.

```bash
grep -rl "010-4455-2001" . | xargs sed -i 's/010-4455-2001/새번호/g'
```

### 2-1) 파비콘 바꾸기

파비콘은 대표님 캐리커처(흰 배경 투명 처리본)를 씁니다. 원본 이미지를 새로 받으면 아래 네 가지를 같은 이름으로 다시 만들어 넣으면 됩니다.

- `favicon.ico` (루트 + `assets/img/`) — 16·32·48px 포함
- `assets/img/favicon-32.png` — 탭 아이콘
- `assets/img/apple-touch-icon.png` — 192px, 투명 대신 잉크블랙(#0B0B0D) 배경
- `assets/img/icon-512.png` — 512px

### 3) 도메인(hwadojintv.co.kr) — 연결 완료

2026-12-04 연결을 마쳤습니다. 현재 상태:

- 호스팅케이알 DNS: `A` 레코드 `@` → `185.199.108~111.153` 4개, `CNAME` `www` → `hwadojintv.github.io`
- 저장소 루트 `CNAME` 파일: `hwadojintv.co.kr`
- GitHub Pages: Custom domain `hwadojintv.co.kr`, **Enforce HTTPS** 켜짐
- 사이트 안의 모든 절대주소는 `https://hwadojintv.co.kr` 기준

옮기거나 다시 설정할 때 순서(중요): **① DNS 레코드 → ② `CNAME` 파일 → ③ Settings에서 Custom domain·Enforce HTTPS**.
`CNAME` 파일을 DNS보다 먼저 넣으면 기존 `github.io` 주소가 죽습니다.
주소를 다시 치환할 일이 있으면 사이트 파일(`*.html`, `sitemap.xml`, `robots.txt`, `llms*.txt`) 안의 `github.io` 절대주소를 새 도메인으로 바꾸면 됩니다.

## 배포

`main` 브랜치에 push하면 1~2분 안에 자동 반영됩니다.

```bash
git add -A && git commit -m "내용 수정" && git push
```

## 주의

- 사업자등록증·신분증·통장사본 같은 서류는 이 저장소(공개)에 올리지 않습니다.
- 소재지는 "인천광역시 제물포구(동인천 일대)"까지만 표기합니다.
