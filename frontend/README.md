# Hanatour Redesign - Frontend

> 하나투어 사이트를 새롭게 디자인해 구현한 실습 프로젝트의 프론트엔드입니다.

- **버전 이력**
  - V03 2026-12-30 수정 (프로젝트 전체 구조 및 라우트·API·스크립트 정리)
  - V02 2026-12-15 작성
  - V01 2026-11-22 작성
- **작성자**: 홍민정

---

## 기술 스택

- **Core**: React 19 (`react-scripts` 5.0.1), React Router (`react-router` / `react-router-dom`)
- **HTTP**: Axios
- **Styling**: Sass (SCSS → CSS 컴파일)
- **UI / Libs**: Swiper, Font Awesome (`@fortawesome/*`), `date-fns`
- **Image Tool**: `sharp` (devDependency, WebP 변환 스크립트용)

---

## 실행 방법

`frontend` 폴더에서 실행합니다.

```bash
npm install
npm start       # 개발 서버 실행 (http://localhost:3000)
npm run build   # 프로덕션 빌드 (build/)
npm test        # 테스트 실행
```

> 기본 `Create React App` 안내 문서는 [npm.txt](./npm.txt)에 보관되어 있습니다.

### 백엔드 서버 연동

일부 사용자 기능과 관리자 페이지는 백엔드 서버(`http://localhost:9070`)와 통신합니다.

- 주요 API 엔드포인트:
  - 상품: `/packages`, `/packages/list/:city`, `/packages/:package_id`
  - 예약/주문: `/reservations`, `/orders`
  - 회원/로그인: `/members`, `/members/login`
  - 공지사항: `/notices`
  - 업로드 이미지/첨부파일: `/uploads/...`
- 백엔드 서버가 실행되어 있지 않으면 상품 목록·예약·회원·관리자 기능이 정상 동작하지 않습니다.

---

## 디렉터리 구조

```text
frontend/
├─ public/
│  ├─ images/                    # 페이지별 정적 이미지 (footer, header, international, login, main, productlist)
│  ├─ favicon.ico
│  ├─ index.html
│  ├─ manifest.json
│  └─ robots.txt
├─ src/
│  ├─ admin/                     # 관리자 페이지 영역
│  │  ├─ Admin.jsx               # 관리자 라우터
│  │  ├─ components/
│  │  │  └─ AdminLayout.jsx      # 관리자 공통 레이아웃(헤더, 사이드바, 토큰 가드)
│  │  ├─ css/                    # 관리자 전용 스타일 (scss/css/map)
│  │  └─ pages/
│  │     ├─ AdminLogin.jsx       # 관리자 로그인
│  │     ├─ ADProductList.jsx    # 상품 리스트
│  │     ├─ ADProductForm.jsx    # 상품 등록
│  │     ├─ ADProductUpdate.jsx  # 상품 수정
│  │     ├─ OrderList.jsx        # 주문내역 (조회)
│  │     ├─ MemberList.jsx       # 회원관리 (조회)
│  │     ├─ NoticeList.jsx       # 공지사항 리스트
│  │     ├─ NoticeForm.jsx       # 공지사항 등록/수정 (공용)
│  │     └─ NoticeView.jsx       # 공지사항 상세
│  ├─ components/                # 여러 페이지에서 공통으로 쓰이는 컴포넌트
│  │  ├─ css/                    # 카드, 드롭다운 등 공통 컴포넌트 스타일
│  │  ├─ Carddesign*.jsx         # 상품 카드 디자인
│  │  ├─ EventCarddesign.jsx     # 이벤트 카드 디자인
│  │  ├─ ProductCard.js          # 상품 카드
│  │  ├─ DropDown.jsx            # 드롭다운
│  │  ├─ DropdownCalander.jsx    # 날짜 선택 드롭다운
│  │  ├─ DropdownCity.jsx        # 도시 선택 드롭다운
│  │  ├─ DropdownStartArea.jsx   # 출발지 선택 드롭다운
│  │  └─ WishPopup.jsx           # 찜하기 팝업
│  ├─ data/                      # 정적 JSON / JS 목 데이터
│  │  ├─ international.json
│  │  ├─ main.json
│  │  ├─ menuData.js
│  │  ├─ products.js
│  │  └─ slideData.json
│  ├─ layout/                    # 모든 페이지 공통 레이아웃
│  │  ├─ css/                    # Reset.css, App.css, common.css 및 레이아웃 scss/css
│  │  ├─ Header.jsx
│  │  ├─ Gnb.jsx
│  │  ├─ Footer.jsx
│  │  ├─ PCQuickMenu.jsx         # PC 퀵메뉴
│  │  ├─ BottomNav.jsx           # 태블릿/모바일 하단 고정 내비게이션
│  │  └─ ScrollToTop.jsx         # 라우트 이동 시 최상단 스크롤
│  ├─ pages/                     # 사용자 페이지
│  │  ├─ css/                    # 각 페이지 스타일 (scss/css/map)
│  │  ├─ International/          # 해외여행 페이지 하위 컴포넌트 (HeroSlide, ClickForm, RegionList)
│  │  ├─ Main/                   # 메인 페이지 섹션 컴포넌트 (MainSlide, Timedeal, Abroad, Local, Magazine, AnH, TourTicket, Event, useViewportType)
│  │  ├─ ProductDetail/          # 상품 상세 하위 컴포넌트 (ProductSummary, SchedulePriceTable, ReservationBox) + css/
│  │  ├─ ProductList/            # 상품 목록 하위 컴포넌트 (FilterSide, PackageItem, DeparturePage, DepartureCalendar, DepartureItem) + css/
│  │  ├─ Main.jsx                # 메인
│  │  ├─ International.jsx       # 해외여행
│  │  ├─ ProductList.jsx         # 지역별 상품 목록
│  │  ├─ ProductDetail.jsx       # 상품 상세
│  │  ├─ ProductCompare.js       # 상품 비교
│  │  ├─ WishList.jsx            # 찜 목록 / 최근 본 상품
│  │  ├─ BookingList.jsx         # 예약 내역
│  │  ├─ BookingDone.jsx         # 예약 완료
│  │  ├─ Login.jsx               # 로그인
│  │  ├─ Join.jsx                # 회원가입
│  │  ├─ TermsAgreement.jsx      # 약관 동의
│  │  └─ MemberInfo.jsx          # 회원정보 수정/등록
│  ├─ App.js                     # 전체 라우팅 및 로그인 상태(JWT 만료 검사) 관리
│  └─ index.js
├─ convert.js                    # jpg/png → webp 일괄 변환 스크립트
├─ conver.js사용법.txt           # convert.js 사용법 메모
├─ npm.txt                       # Create React App 기본 README 내용
└─ package.json
```

---

## 라우트 구성

### 사용자 페이지

| 경로 | 컴포넌트 | 설명 |
| --- | --- | --- |
| `/` | `Main` | 메인 페이지 |
| `/international` | `International` | 해외여행 (연령별 인기/지역별 상품) |
| `/products/:city` | `ProductList` | 도시별 상품 목록 |
| `/product/:productId` | `ProductDetail` | 상품 상세 및 예약 |
| `/productcompare` | `ProductCompare` | 상품 비교 |
| `/wishlist`, `/mypage/wishlist`, `/mypage/recent` | `WishList` | 찜 목록 / 최근 본 상품 |
| `/bookinglist` | `BookingList` | 예약 내역 |
| `/bookingdone` | `BookingDone` | 예약 완료 |
| `/login` | `Login` | 로그인 |
| `/join` | `Join` | 회원가입 |
| `/join/TermsAgreement` | `TermsAgreement` | 약관 동의 |
| `/memberinfo` | `MemberInfo` | 회원정보 |
| `*` | `Main` | 정의되지 않은 경로는 메인으로 이동 |

### 관리자 페이지

접속 링크: `http://localhost:3000/admin` (로그인 화면으로 리다이렉트)

로그인 후 첫 화면(상품 리스트): `http://localhost:3000/admin/adproducts`

| 경로 | 컴포넌트 | 설명 |
| --- | --- | --- |
| `/admin` | `Navigate → login` | 관리자 진입 시 로그인으로 이동 |
| `/admin/login` | `AdminLogin` | 관리자 로그인 (헤더·사이드바 없음) |
| `/admin/adproducts` | `ADProductList` | 상품 리스트 |
| `/admin/adproducts/new` | `ADProductForm` | 상품 등록 |
| `/admin/adproducts/:package_id/edit` | `ADProductUpdate` | 상품 수정 |
| `/admin/orders` | `OrderList` | 주문내역 조회 |
| `/admin/members` | `MemberList` | 회원관리 조회 |
| `/admin/notices` | `NoticeList` | 공지사항 목록 |
| `/admin/notices/new` | `NoticeForm` | 공지사항 작성 |
| `/admin/notices/:id` | `NoticeView` | 공지사항 상세 |
| `/admin/notices/:id/edit` | `NoticeForm` | 공지사항 수정 |

---

## 작업 규칙

- **네이밍**: 카멜 케이스(`camelCase`) 우선
- **이미지**: `public/images/<페이지명>/` 폴더 구조로 관리하고, 코드에서는 `${process.env.PUBLIC_URL}/images/...` 경로로 참조
- **스타일**:
  - 공통 스타일: `src/layout/css/` (`Reset.css`, `App.css`, `common.css`)
  - 페이지/컴포넌트/관리자별 스타일은 각각의 `css/` 폴더에서 SCSS로 작성 후 CSS 컴파일
- **컴포넌트 분리**:
  - 여러 페이지에서 재사용하는 컴포넌트는 `src/components/`
  - 특정 페이지 전용 하위 컴포넌트는 `src/pages/<페이지명>/`

---

## 이미지 WebP 변환 스크립트

`frontend` 폴더에서 `convert.js`를 사용해 `jpg`/`png` 이미지를 WebP로 변환할 수 있습니다.

1. 의존성 설치 (`package.json`의 `devDependencies`에 `sharp`가 이미 포함되어 있어 `npm install`을 완료했다면 생략 가능)
   ```bash
   npm install -D sharp
   ```
2. `convert.js` 상단의 `dir` 경로를 변환할 폴더로 수정
   ```js
   const dir = './public/images/productlist';
   ```
3. 실행
   ```bash
   node convert.js
   ```

- `slideImg<번호>` 파일은 모바일용(`_m.webp`, 너비 828px) 이미지도 함께 생성합니다.
- `osaka<번호>` 파일은 목록 썸네일용(`_thumb.webp`, 높이 400px) 이미지도 함께 생성합니다.
