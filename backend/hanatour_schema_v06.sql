-- 하나투어 실습 프로젝트 테이블 구조 v07 (XAMPP용, 프론트 + 관리자 연동 최종 범위)
-- v06에서 변경:
--   * terms, member_terms 삭제 -> 선택 약관 동의 5개를 members의 true/false 컬럼으로 저장
--       (필수 약관 3개는 체크해야만 가입되므로 저장하지 않음, 동의 시각은 created_at으로 대신)
--   * 테이블 5개: admins, members, packages, notices, reservations
-- v05 -> v06에서 바뀐 점(유지):
--   * packages: 상품목록의 접힌 한 줄(배지, 제목, 방문지, 여행기간, 최저가, 사진 1장)만 저장
--       - 펼쳤을 때의 출발상품(id 1001, 2001 ...)은 DB에 넣지 않고 src/data/products.js 고정 데이터 사용
--       - 기존 패키지 1, 2, 3은 같은 ID로 미리 입력 -> 관리자가 새로 등록하는 패키지는 4번부터
--   * reservations: 예약확인/예약내역/관리자 주문내역 공용, 예약 시점의 출발상품 정보를 같이 저장
--   * 찜(wishlists)은 DB 없이 지금처럼 localStorage 사용

CREATE DATABASE IF NOT EXISTS hanatour DEFAULT CHARACTER SET utf8mb4;
USE hanatour;

-- 1. 관리자 (관리자 로그인)
CREATE TABLE admins (
  admin_id      INT AUTO_INCREMENT PRIMARY KEY,
  login_id      VARCHAR(50)  NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. 회원 (프론트 회원가입/로그인 + 관리자 회원관리. 필수 약관 3개는 저장하지 않고 선택 약관 5개만 컬럼으로 저장)
CREATE TABLE members (
  member_id     INT AUTO_INCREMENT PRIMARY KEY,
  login_id      VARCHAR(50)  NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,            -- 백엔드에서 bcrypt로 해시해서 저장
  name          VARCHAR(50)  NOT NULL,
  nickname      VARCHAR(50),
  email         VARCHAR(100) NOT NULL,
  phone         VARCHAR(20)  NOT NULL,
  birth_date    DATE         NOT NULL,
  ad_email      BOOLEAN NOT NULL DEFAULT FALSE,   -- 광고 수신: 이메일
  ad_sms        BOOLEAN NOT NULL DEFAULT FALSE,   -- 광고 수신: 문자
  ad_kakao      BOOLEAN NOT NULL DEFAULT FALSE,   -- 광고 수신: 카카오톡
  agree_location       BOOLEAN NOT NULL DEFAULT FALSE,  -- 선택 약관: 위치기반서비스 이용약관
  agree_marketing_third BOOLEAN NOT NULL DEFAULT FALSE, -- 선택 약관: 마케팅목적 제3자 제공
  agree_marketing      BOOLEAN NOT NULL DEFAULT FALSE,  -- 선택 약관: 마케팅 활용
  agree_ad             BOOLEAN NOT NULL DEFAULT FALSE,  -- 선택 약관: 광고성 정보 수신
  agree_booking_link   BOOLEAN NOT NULL DEFAULT FALSE,  -- 선택 약관: 기존 예약내역 연계서비스 이용
  mileage       INT NOT NULL DEFAULT 0,           -- 보유 마일리지
  last_login_at DATETIME,                         -- 최종접속일 (로그인 성공 시 갱신)
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP -- 가입일
);

-- 3. 패키지 (상품목록의 접힌 한 줄 = 관리자 상품 리스트/등록/수정)
--    API에서 products.js 필드명으로 맞춰 내보내면 PackageItem을 거의 안 고쳐도 됨:
--    package_id AS id, region_code AS region, type, departure, title, places, period_text AS period, min_price AS price, thumbnail AS img
CREATE TABLE packages (
  package_id  INT AUTO_INCREMENT PRIMARY KEY,
  region_code VARCHAR(20)  NOT NULL,              -- /products/:city 값과 동일: osaka, tokyo (선택지는 코드에 고정)
  type        VARCHAR(20)  NOT NULL DEFAULT '패키지',        -- 목록 배지: 패키지
  departure   VARCHAR(30)  NOT NULL,              -- 목록 배지: 인천/김포출발 (선택지는 코드에 고정)
  title       VARCHAR(200) NOT NULL,              -- [100%출발확정] 오사카 3-4일 패키지
  places      VARCHAR(200) NOT NULL,              -- 오사카, 고베, 교토, 나라
  period_text VARCHAR(20)  NOT NULL,              -- 3/4일
  min_price   INT NOT NULL,                       -- 최저가 (699900 -> "699,900원~")
  thumbnail   VARCHAR(255) NOT NULL,              -- 사진 1장. 기본 데이터는 파일명(osaka_01.png), 관리자 업로드는 'uploads/파일명'으로 저장해 구분
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 4. 공지사항 (목록 / 상세 / 글쓰기 / 수정). 글쓴이는 항상 '관리자'라 컬럼 없음
CREATE TABLE notices (
  notice_id  INT AUTO_INCREMENT PRIMARY KEY,
  title      VARCHAR(200) NOT NULL,
  content    TEXT NOT NULL,
  link_url   VARCHAR(255),                        -- 링크 칸
  file_path  VARCHAR(255),                        -- 첨부파일
  view_count INT NOT NULL DEFAULT 0,              -- 상세 조회 시 +1
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 5. 예약 (예약하기 -> 예약확인 -> 예약내역 + 관리자 주문내역)
--    출발상품(1001, 2001 ...)은 DB에 없는 고정 데이터라서, 예약 시점의 값을 그대로 같이 저장한다.
CREATE TABLE reservations (
  reservation_id INT AUTO_INCREMENT PRIMARY KEY,
  reservation_no VARCHAR(20)  NOT NULL UNIQUE,    -- 예약번호 (서버에서 생성)
  member_id      INT NOT NULL,                    -- 로그인한 회원만 예약 가능
  package_id     INT,                             -- 어느 패키지에서 예약했는지 (패키지가 삭제돼도 예약은 남김)
  product_id     INT NOT NULL,                    -- 출발상품 id (1001 ...). products.js 고정 데이터라 FK 없음 -> /product/:productId 링크용
  product_code   VARCHAR(30),                     -- 상품코드 (JOP1312612317C0). 관리자 주문내역의 상품코드
  title          VARCHAR(300) NOT NULL,           -- 예약 당시 상품명
  thumbnail      VARCHAR(255),                    -- 사진 파일명
  period_text    VARCHAR(100),                    -- 12/01(화) 14:10 → 12/03(목) 19:10 2박 3일
  adult_count    INT NOT NULL DEFAULT 1,
  child_count    INT NOT NULL DEFAULT 0,
  infant_count   INT NOT NULL DEFAULT 0,
  product_price  INT NOT NULL,                    -- 상품 금액
  discount_price INT NOT NULL DEFAULT 0,          -- 할인 금액
  total_price    INT NOT NULL,                    -- 총 결제 금액
  payment_method VARCHAR(20)  NOT NULL DEFAULT '신용카드',
  mileage_earned INT NOT NULL DEFAULT 0,          -- 적립 마일리지
  is_canceled    BOOLEAN NOT NULL DEFAULT FALSE,  -- 예약취소 버튼 -> TRUE (삭제하지 않음)
  created_at     DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (member_id)  REFERENCES members(member_id)   ON DELETE CASCADE,
  FOREIGN KEY (package_id) REFERENCES packages(package_id) ON DELETE SET NULL
);

-- ===== 초기 데이터 (연습용) =====

-- 관리자: 아이디 admin / 비밀번호 admin1234 (연습용 SHA-256. 백엔드에서 bcrypt로 바꿀 땐 이 값도 교체)
INSERT INTO admins (login_id, password_hash) VALUES ('admin', SHA2('admin1234', 256));
-- 관리자: 아이디 admin / 비밀번호 admin1234 (bcrypt 해시. 백엔드 로그인에서 bcryptjs의 bcrypt.compare로 비교, 로그인 편하게 하려면 이쪽으로 해주세요!)
INSERT INTO admins (login_id, password_hash) VALUES ('admin', '$2b$10$fr3Ao2ruH6/EcICB.h//2eBWy7X.7eZ7/4pJNTPgBAANkG2OKM6G6');


-- 기존 프론트 패키지 1, 2, 3을 같은 ID로 입력 (이후 자동 번호는 4부터)
INSERT INTO packages (package_id, region_code, type, departure, title, places, period_text, min_price, thumbnail) VALUES
 (1, 'osaka', '패키지', '인천/김포출발', '[100%출발확정] 오사카 3-4일 패키지', '오사카, 고베, 교토, 나라', '3/4일', 699900, 'osaka_01.png'),
 (2, 'osaka', '패키지', '인천/김포출발', '[100%출발확정] 오사카 3-4일 패키지', '오사카, 고베, 교토', '3/4일', 649900, 'osaka_02.png'),
 (3, 'osaka', '패키지', '인천/김포출발', '오사카 자유여행 2인 #항공+호텔 #시내 3~4성급 호텔', '오사카', '3/4일', 419900, 'osaka_03.png');


-- 회원: 관리자 회원관리/주문내역 확인용 더미 (비밀번호가 가짜라 로그인은 안 됨. 실제 회원은 회원가입으로 생성)
INSERT INTO members (login_id, password_hash, name, nickname, email, phone, birth_date, mileage, last_login_at) VALUES
 ('user01', 'dummy1', '홍길동', 'txtxtxt', 'user01@example.com', '010-0000-0001', '1990-01-01', 0,    '2026-12-10 09:00:00'),
 ('user02', 'dummy2', '김하나', 'hana2', 'user02@example.com', '010-0000-0002', '1991-02-02', 1000, '2026-12-11 10:30:00'),
 ('user03', 'dummy3', '이투어', 'tour3', 'user03@example.com', '010-0000-0003', '1992-03-03', 500,  NULL);

-- 예약: 관리자 주문내역/예약내역 확인용 더미 (출발상품 정보는 products.js 값)
INSERT INTO reservations (reservation_no, member_id, package_id, product_id, product_code, title, thumbnail, period_text, adult_count, child_count, infant_count, product_price, discount_price, total_price, payment_method, mileage_earned, is_canceled) VALUES
 ('000-00-00001', 1, 1, 1001, 'JOP1312612317C0', '[출발확정] [김포] 오사카/교토/나라/고베 3일#오사카시내호텔 #꽉찬일정 #핵심관광 #오하라', 'osaka_01.png', '12/01(화) 13:00 → 12/03(목) 20:10 2박 3일', 1, 0, 0, 699000, 0,     699000,  '신용카드', 0, FALSE),
 ('000-00-00002', 2, 2, 2001, 'JOP1312612017C1', '[출발확정] 오사카/교토/고베 3일 #일본야타이(포장마차)즐기기', 'osaka_02.png', '12/01(화) 14:10 → 12/03(목) 19:10 2박 3일', 2, 0, 0, 1298000, 10000, 1288000, '신용카드', 0, FALSE),
 ('000-00-00003', 3, 2, 2002, 'JOP1312612017C2', '[출발확정] 오사카/교토/고베 3일 #단풍특선 #쇼핑천국 오사카', 'osaka_02.png', '12/01(화) 07:55 → 12/03(목) 21:05 2박 3일', 1, 1, 0, 1699800, 0,     1699800, '신용카드', 0, TRUE);

-- 공지사항 (목록 시안의 13개, 페이지네이션 확인용)
INSERT INTO notices (title, content) VALUES
 ('공지사항 1', '임시테스트입니다.'),
 ('공지사항 2', '임시테스트입니다.'),
 ('Lorem ipsum dolor sit amet consectetur.', '임시테스트입니다.'),
 ('Pizza ipsum dolor meat lovers buffalo.', '임시테스트입니다.'),
 ('Pirate ipsum arrgh bounty warp jack.', '임시테스트입니다.'),
 ('Potter ipsum wand elf parchment wingardium.', '임시테스트입니다.'),
 ('Crypto ipsum bitcoin ethereum dogecoin litecoin.', '임시테스트입니다.'),
 ('Hipster ipsum tattooed brunch I''m baby.', '임시테스트입니다.'),
 ('Church-key', '임시테스트입니다.'),
 ('Viral', '임시테스트입니다.'),
 ('Intelligentsia', '임시테스트입니다.'),
 ('Hipster farm-to-table', '임시테스트입니다.'),
 ('공지사항 13', '임시테스트입니다.');