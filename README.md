# 백송 김용조 공식 포털

https://kyj5705.github.io/ — 김용조(白松)의 개인 포털입니다. 정적 HTML/CSS/JS만 쓰며 빌드 과정이 없습니다.

## 구성

| 경로 | 내용 |
|---|---|
| `index.html` | 전체 페이지(소개·음악·쇼츠 사업·도서·독자 웹앱·스튜디오·명함·문의) |
| `assets/css/style.css` | 디자인 시스템(밝은/어두운 테마, 반응형) |
| `assets/js/app.js` | 테마 전환, 모바일 메뉴, 관심 분야 필터, 문의 폼 전송 |
| `assets/covers/*.jpg` | 유페이퍼 전자책 표지 12종(600×856) |
| `assets/qr-site.png` | 이 사이트 주소 QR(528×528) |
| `assets/og.png` | 공유 미리보기 이미지(1200×630) |
| `assets/favicon.svg`·`apple-touch-icon.png` | 아이콘 |

## 문의 폼

- `assets/js/app.js`의 `FS_URL`로 Firebase `sera-idioms-app` 프로젝트의 Firestore `inquiries` 컬렉션에 문서를 만듭니다(Firestore REST + 웹 API 키).
- 규칙은 저장소 `kyj5705/sera-books`의 `firestore.rules`에 있습니다. `inquiries`는 **누구나 신청서만 create**할 수 있고, read/update/delete는 관리자(`kyj5705@gmail.com`)만 가능합니다.
- 전송이 실패하면 화면에 `kyj5705@gmail.com`으로 보내는 메일 링크가 나타나 문의가 유실되지 않습니다.
- 스팸 방지: 숨김 필드(허니팟), 1분 재전송 제한, 필드 길이 제한(규칙에서도 검사).

## 독자 웹앱

책과 짝을 이루는 앱은 별도 저장소 `kyj5705/sera-books`에서 `/idioms/`·`/popsong/`·`/islands/`·`/billiards/`·`/science/`·`/social/`·`/history/`로 배포됩니다. 이 저장소는 그 앱들을 링크만 합니다.

## 갱신 방법

1. 파일을 고치고 `main`에 커밋·푸시하면 1~2분 안에 반영됩니다.
2. 책을 새로 내면 `assets/covers/{유페이퍼번호}.jpg`를 추가하고 `index.html`의 도서 카드를 한 개 더 넣습니다.
3. 표지·가격은 판매처(유페이퍼)에서 확인한 값만 적습니다.

문의: kyj5705@gmail.com
