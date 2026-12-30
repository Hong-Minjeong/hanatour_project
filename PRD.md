# 하나투어(HanaTour) 웹 애플리케이션 PRD (Product Requirements Document)

## 1. 프로젝트 개요
- **프로젝트명**: 하나투어 여행 패키지 예약 및 관리 플랫폼 (`hanatour_project`)
- **목적**: 사용자가 국내/해외 여행 패키지, 타임딜, 항공/호텔, 투어/티켓 상품을 탐색·비교·찜하고 간편하게 예약할 수 있는 여행 커머스 웹 애플리케이션과, 운영자가 상품·예약·회원·공지사항을 통합 관리할 수 있는 관리자(Admin) 시스템을 구축한다.
- **타겟 사용자**:
  - **일반 사용자(여행객)**: 여행 상품 탐색, 조건별 필터링, 상품 비교, 찜하기, 온라인 예약 및 예약 내역 조회
  - **관리자(운영자)**: 패키지 상품 등록/수정/삭제, 예약 현황 조회, 회원 목록 관리, 공지사항 관리

---

## 2. 기술 스택
| 구분 | 기술 및 라이브러리 |
| --- | --- |
| **Frontend** | React 19, React Router (v7/v8), Axios, Sass(SCSS), Swiper, FontAwesome, date-fns |
| **Backend** | Node.js, Express 5, MySQL (`mysql`), Multer (이미지 업로드), CORS, JWT (`jsonwebtoken`), bcrypt |
| **Database** | MySQL (`hanatour` 데이터베이스: `packages`, `members`, `reservations`, `notices` 등) |

---

## 3. 프로젝트 폴더 구조
```text
hanatour_project/
├── backend/
│   ├── server.js                  # Express 서버 설정, MySQL 연결, 정적 파일(/uploads), /packages 및 라우터 마운트
│   ├── hanatour_schema_v06.sql    # DB 스키마 정의
│   ├── uploads/                   # 상품 썸네일 등 업로드 이미지 저장소
│   └── routes/
│       ├── members.js             # 회원가입(POST /members), 로그인(POST /members/login)
│       ├── orders.js              # 예약 목록 조회(GET /orders), 예약 생성(POST /orders)
│       ├── reservations.js        # 예약 관련 라우터
│       └── notices.js             # 공지사항 CRUD 라우터
└── frontend/
    └── src/
        ├── App.js                 # 전체 라우팅 및 로그인 상태(localStorage/JWT) 관리
        ├── layout/                # Header, Gnb, Footer, PCQuickMenu, BottomNav, ScrollToTop
        ├── components/            # 메인 섹션(MainSlide, Timedeal, Abroad, Local, Magazine, AnH, TourTicket, Event) 및 공통 카드/드롭다운
        ├── data/                  # main.json, international.json, slideData.json, menuData.js, products.js
        ├── pages/                 # 사용자 페이지 (Main, International, ProductList, ProductDetail, ProductCompare, BookingList, BookingDone, WishList, Login, Join, TermsAgreement, MemberInfo)
        └── admin/                 # 관리자 페이지 (Admin, AdminLogin, ADProductList, ADProductForm, ADProductUpdate, OrderList, MemberList, NoticeList, NoticeForm, NoticeView)
```

---

## 4. 사용자(Frontend) 기능 요구사항

### 4.1 공통 레이아웃 및 네비게이션
- **헤더 & GNB** (`Header.jsx`, `Gnb.jsx`): 로고, 통합 검색, 로그인/로그아웃 상태 표시(`localStorage`의 `loginMember`, `token` 만료 검증), 카테고리별 메뉴 및 드롭다운 제공.
- **푸터** (`Footer.jsx`): 회사 정보, 고객센터 안내, 약관 링크.
- **반응형 플로팅 메뉴** (`PCQuickMenu.jsx`, `BottomNav.jsx`, `useViewportType.js`): PC 우측 퀵메뉴(최근 본 상품, Top 버튼) 및 모바일/태블릿 하단 고정 네비게이션 제공.

### 4.2 메인 페이지 (`/`)
- **메인 배너** (`MainSlide.jsx`): 프로모션 및 기획전 대형 슬라이드 배너.
- **상품/콘텐츠 큐레이션**:
  - 타임딜 특가 (`Timedeal.jsx`)
  - 해외여행 추천 (`Abroad.jsx`) / 국내여행 추천 (`Local.jsx`)
  - 여행 매거진 (`Magazine.jsx`) / 항공 & 호텔 (`AnH.jsx`)
  - 투어 & 입장권 (`TourTicket.jsx`) / 진행 중인 이벤트 (`Event.jsx`)

### 4.3 상품 탐색 및 상세
- **해외여행 홈** (`/international`, `International.jsx`): 히어로 슬라이드(`HeroSlide`), 출발지/도시/날짜 검색 폼(`ClickForm`), 지역별 상품 리스트(`RegionList`).
- **상품 목록** (`/products/:city`, `ProductList.jsx`): 지역별 패키지 목록 조회(`GET /packages/list/:region`), 사이드 필터(`FilterSide`), 출발일 캘린더(`DepartureCalendar`).
- **상품 상세** (`/product/:productId`, `ProductDetail.jsx`):
  - 상품 요약(`ProductSummary`), 일정표 및 출발일별 가격표(`SchedulePriceTable`).
  - 최근 본 상품 자동 저장(`localStorage`).
  - **예약/찜 박스** (`ReservationBox.jsx`): 성인/아동/유아 인원 선택 및 실시간 총액 계산, 찜하기 토글(`WishPopup`), 예약하기 클릭 시 DB 저장(`POST /orders`) 후 예약 완료 페이지 이동.
- **상품 비교** (`/productcompare`, `ProductCompare.js`): 선택한 상품들의 가격, 일정, 포함사항 등을 나란히 비교.

### 4.4 예약 및 마이페이지
- **예약 내역** (`/bookinglist`, `BookingList.jsx`): 사용자의 예약 목록 조회 및 취소 상태 확인.
- **예약 완료** (`/bookingdone`, `BookingDone.jsx`): 예약번호, 상품명, 인원, 결제금액 등 예약 확정 정보 출력.
- **찜한 상품 / 최근 본 상품** (`/wishlist`, `/mypage/wishlist`, `/mypage/recent`, `WishList.jsx`): `localStorage` 기반 찜 목록 및 최근 본 상품 조회, 삭제, 상세 이동.

### 4.5 회원 인증
- **로그인** (`/login`, `Login.jsx`): `POST /members/login` 호출 후 회원 정보 및 토큰을 `localStorage`에 저장.
- **회원가입** (`/join`, `/join/TermsAgreement`, `/memberinfo`):
  - 가입 안내(`Join.jsx`) 및 약관 동의(`TermsAgreement.jsx`).
  - 회원정보 입력(`MemberInfo.jsx`): 아이디/비밀번호(영문 대·소문자+숫자 조합 8자 이상), 이름, 이메일, 연락처, 생년월일(8자리) 유효성 검사 후 `POST /members`로 DB 저장.

---

## 5. 관리자(Admin) 기능 요구사항 (`/admin/*`)
- **관리자 레이아웃 & 로그인** (`Admin.jsx`, `AdminLogin.jsx`, `AdminLayout.jsx`): 사용자 레이아웃(Header/Footer)을 숨기고 관리자 전용 메뉴 제공.
- **상품 관리** (`ADProductList.jsx`, `ADProductForm.jsx`, `ADProductUpdate.jsx`): 패키지 상품 목록 조회, 신규 등록(Multer 이미지 업로드 포함), 수정 및 삭제.
- **예약 관리** (`OrderList.jsx`): `GET /orders`를 통해 예약 내역 및 회원명 조인 결과 조회.
- **회원 관리** (`MemberList.jsx`): `GET /members`를 통해 가입 회원 목록 조회.
- **공지사항 관리** (`NoticeList.jsx`, `NoticeForm.jsx`, `NoticeView.jsx`): 공지사항 목록 조회, 작성, 상세 보기.

---

## 6. 백엔드 API 명세 요약 (Port: `9070`)
| 도메인 | 메서드 & 엔드포인트 | 설명 |
| --- | --- | --- |
| **상품** | `GET /packages` | 전체 패키지 상품 목록 조회 |
| **상품** | `GET /packages/:id` | 특정 패키지 상세 조회 |
| **상품** | `GET /packages/list/:region` | 지역별 패키지 목록 조회 (프론트엔드 필드명 매핑) |
| **예약** | `GET /orders` | 예약 목록 조회 (`reservations` + `members` 조인) |
| **예약** | `POST /orders` | 신규 예약 생성 (`reservations` 테이블 INSERT) |
| **회원** | `GET /members` | 전체 회원 목록 조회 |
| **회원** | `POST /members` | 회원가입 (아이디 중복 체크 후 `members` 테이블 INSERT) |
| **회원** | `POST /members/login` | 로그인 검증 |
| **공지** | `/notices/*` | 공지사항 조회/등록/관리 |

---

## 7. 비기능 요구사항
- **파일 업로드**: `multer`를 사용하여 최대 5MB 이하의 이미지 파일만 `backend/uploads/`에 저장하고 `/uploads` 정적 경로로 서빙.
- **유효성 및 무결성**: DB 외래 키 제약조건(`reservations.member_id` → `members.member_id`, `reservations.package_id` → `packages.package_id`) 준수 및 프론트엔드 입력값 사전 검증.
- **반응형 UI**: 뷰포트 크기(`useViewportType.js`)에 따라 PC/태블릿/모바일 전용 네비게이션 및 레이아웃 제공.
