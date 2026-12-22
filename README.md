# 백송 김용조 공식 홈페이지

https://kyj5705.github.io/ — 김용조(白松)의 출판·교육·미디어 홈페이지입니다. 정적 HTML/CSS/JS만 쓰며 빌드 과정이 없습니다.

## 구성 (상단 5개 대메뉴 + 서브 메뉴 · 해시 라우팅)

상단 GNB는 **소개 · 주요 활동 · 도서와 웹앱 · 미디어 · 문의하기** 5개입니다. 데스크톱에서는 대메뉴를 클릭(또는 마우스를 올리면) 서브 메뉴 패널이 열리고, 모바일 햄버거 메뉴에서는 대메뉴를 누르면 아코디언으로 펼쳐집니다.

| 대메뉴 | 서브 메뉴(주소) | 대표 화면 |
|---|---|---|
| 소개 | 대표 소개·비전 `#/about` · 45년 연혁 `#/about/timeline` · AI 스튜디오·강의 `#/about/studio` | `#/about` |
| 주요 활동 | 프랜차이즈 쇼츠 제작 `#/business/shorts` · 출판·브릿지 에듀 `#/business/edu` · 1인 1계정 웹앱 시스템 `#/business/webapp` | `#/business` |
| 도서와 웹앱 | 도서 카탈로그 `#/books/catalog` · 세라북스 전자책 `#/books/ebooks` · 종이책(교보문고 퍼플·부크크) `#/books/paper` · 브릿지 에듀 교재 6과목 `#/books/edu` · 독자 웹앱 12종 `#/books/apps` | `#/books` |
| 미디어 | 유튜브 4채널 `#/media/youtube` · Dalkongi 음원 `#/media/music` · 섬노래 큐레이션 `#/media/curation` · 블로그 `#/media/blog` | `#/media` |
| 문의하기 | 강연·쇼츠·출판 문의 `#/contact/form` · 디지털 명함·QR `#/contact/card` | `#/contact` |

### 블로그 5곳 (`#/media/blog`)

| 플랫폼 | 이름 | 주소 |
|---|---|---|
| 네이버 블로그 | 오늘의 생성형 AI 추천 | https://blog.naver.com/pch5705 |
| 구글 Blogger | 세라야 | https://magictalktalk.blogspot.com |
| 티스토리 | 시니어와 초보자를 위한 AI | https://seraai.tistory.com |
| 티스토리 | 마음을 울리는 감성 음악 추천 | https://magictalktalk.tistory.com |
| 티스토리 | 시니어의 건강한 삶 | https://helth-life.tistory.com |

- 홈(`#/home`)은 히어로 → 5대 메뉴 바로가기 카드 → 유튜브 추천 채널 두 카드(달콩이·섬노래) → 대표 웹앱 피처 카드(대한민국 섬 여행 지도) → 4대 지표 바로 이어집니다.
- 예전 주소는 새 주소로 자동 연결됩니다: `#/business/apps`→`#/business/webapp`, `#/about/capability`→`#/about/studio`, `#/media/channels`→`#/media/youtube`, `#/media/playlist`→`#/media/curation`. 예전 앵커(`#books`, `#apps`, `#music`, `#shorts`, `#studio`, `#card`, `#about`, `#contact`)도 그대로 동작합니다.

## 파일

| 경로 | 내용 |
|---|---|
| `index.html` | 5개 대메뉴와 6개 화면(뷰) 전체 |
| `assets/css/style.css` | 디자인 시스템(밝은/어두운 테마, 반응형) |
| `assets/js/app.js` | 해시 라우팅, GNB 드롭다운·모바일 아코디언, 테마, 카탈로그 필터, 문의 폼 전송 |
| `assets/covers/*.jpg` | 유페이퍼 전자책 표지(600×856)와 부크크 238쪽 증보판 『그림과 QR로 끝내는 3쿠션 시스템』 새 표지 `3cushion_238.jpg` |
| `assets/yt/*.jpg` | 추천 유튜브 채널 대표 영상 썸네일(1280×720): `dalkongi_pickle_main.jpg`(@Dalkongi-ai 피클 본편)·`island_ep116.jpg`(@섬노래 팔미도 편) |
| `assets/island-map-feature.jpg` | 홈 '대표 웹앱' 피처 카드용 16:9 대표 이미지(1280×720): 대한민국 섬 여행 지도 |
| `assets/qr-homepage.png`·`assets/qr-homepage.svg` | 홈페이지 공유 QR(`https://kyj5705.github.io/`, 1184×1184 PNG · 벡터 SVG) |
| `assets/qr-site.png` | 예전 QR 이미지(528×528, 호환용으로 남겨 둠) |
| `assets/og.png` | 공유 미리보기 이미지(1200×630) |
| `assets/favicon.svg`·`apple-touch-icon.png` | 아이콘 |

## 문의 폼

- `assets/js/app.js`의 `FS_URL`로 Firebase `sera-idioms-app` 프로젝트의 Firestore `inquiries` 컬렉션에 문서를 만듭니다(Firestore REST + 웹 API 키).
- 규칙은 저장소 `kyj5705/sera-books`의 `firestore.rules`에 있습니다. `inquiries`는 **누구나 신청서만 create**할 수 있고, read/update/delete는 관리자(`kyj5705@gmail.com`)만 가능합니다.
- 전송이 실패하면 화면에 `kyj5705@gmail.com`으로 보내는 메일 링크가 나타나 문의가 유실되지 않습니다.
- 스팸 방지: 숨김 필드(허니팟), 1분 재전송 제한, 필드 길이 제한(규칙에서도 검사).

## 독자 웹앱

책과 짝을 이루는 앱은 별도 저장소 `kyj5705/sera-books`에서 `/idioms/`·`/popsong/`·`/islands/`·`/billiards/`·`/science/`·`/social/`·`/history/`·`/korean/`·`/english/`·`/math/`·`/prompt/` 11종으로 배포됩니다. 이 저장소는 그 앱들을 링크만 합니다.

여기에 더해, 120개 섬을 지도 위에서 찾아보는 **대한민국 섬 여행 지도** 앱(`https://korean-island-1350.ai.studio`, Google AI Studio 제작)을 12번째 카드로 링크합니다. 『대한민국 아름다운 섬 120』 상·하권과 @섬노래 120편의 섬을 지도·권역별 탭·이름 검색으로 다루며, 로그인 없이 무료입니다.

## 갱신 방법

1. 파일을 고치고 `main`에 커밋·푸시하면 1~2분 안에 반영됩니다.
2. 책을 새로 내면 `assets/covers/{유페이퍼번호}.jpg`를 추가하고 `index.html`의 `#ebook-grid`(전자책) 또는 `#books-paper`(종이책 — 교보문고 퍼플 POD·부크크 POD)에 카드를 넣습니다. 종이책은 판매처별 판형·쪽수·특징·가격·구매 링크를 따로 적고, 심사 중인 책은 `출간 심사 중`으로 표기합니다.
3. 표지·가격은 판매처(유페이퍼)에서 확인한 값만 적습니다.
4. 새 화면을 늘리려면 `index.html`에 `data-view="이름"` 블록을 넣고 `assets/js/app.js`의 `VIEWS`·`TITLES`·`SUBS`에 등록합니다.

## 고지 문구

푸터와 독자 웹앱 안내, 문의 폼 아래에 **“인터넷/서버 장애 시 서비스가 제한될 수 있습니다.”** 문구가 들어 있습니다. 문구를 지우지 마세요.

문의: kyj5705@gmail.com
