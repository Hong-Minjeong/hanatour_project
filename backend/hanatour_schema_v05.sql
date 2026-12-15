-- 하나투어 실습 프로젝트 테이블 구조 v05 (XAMPP용, 관리자 페이지 전용 최소 구조)

CREATE DATABASE IF NOT EXISTS hanatour DEFAULT CHARACTER SET utf8mb4;
USE hanatour;

-- 1. 관리자 (관리자 로그인 화면)
CREATE TABLE admins (
  admin_id      INT AUTO_INCREMENT PRIMARY KEY,
  login_id      VARCHAR(50)  NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. 회원 (회원관리 화면: 목록 조회용. 프론트 가입은 없으므로 직접 INSERT)
CREATE TABLE members (
  member_id     INT AUTO_INCREMENT PRIMARY KEY,
  login_id      VARCHAR(50)  NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  name          VARCHAR(50)  NOT NULL,
  nickname      VARCHAR(50),
  email         VARCHAR(100) NOT NULL,
  phone         VARCHAR(20)  NOT NULL,
  birth_date    DATE         NOT NULL,
  mileage       INT NOT NULL DEFAULT 0,           -- 보유 마일리지
  last_login_at DATETIME,                         -- 최종접속일
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP  -- 가입일
);

-- 3. 상품 (상품 리스트 / 등록 / 수정)
--    product_id는 1001부터 시작 (src/data/products.js의 id 형식과 맞춤)
--    박/일수는 입력칸이 없으므로 컬럼 없음 -> 필요하면 depart_at, return_at 날짜 차이로 계산
CREATE TABLE products (
  product_id       INT AUTO_INCREMENT PRIMARY KEY,
  title            VARCHAR(300) NOT NULL,                       -- 상품 제목
  type             VARCHAR(20)  NOT NULL DEFAULT '해외 패키지',  -- 해외 패키지, 국내 패키지 (등록 화면 입력 없음, 추후 대비)
  departure_city   VARCHAR(20)  NOT NULL,                       -- 출발지: 인천/김포, 부산 (선택지는 코드에 고정)
  airline          VARCHAR(50)  NOT NULL,                       -- 항공사 (선택지는 코드에 고정)
  depart_at        DATETIME     NOT NULL,                       -- 가는 편 출발 일시
  depart_arrive_at DATETIME     NOT NULL,                       -- 가는 편 도착 일시
  depart_flight    VARCHAR(10)  NOT NULL,                       -- 가는 편 편명 (7C1393)
  return_at        DATETIME     NOT NULL,                       -- 오는 편 출발 일시
  return_arrive_at DATETIME     NOT NULL,                       -- 오는 편 도착 일시
  return_flight    VARCHAR(10)  NOT NULL,                       -- 오는 편 편명 (7C1394)
  visit_cities     VARCHAR(200) NOT NULL,                       -- 여행도시: 오사카(1)-교토-오사카(1)-고베
  total_seats      INT NOT NULL,                                -- 총좌석
  adult_price      INT NOT NULL DEFAULT 0,                      -- 성인
  child_price      INT NOT NULL DEFAULT 0,                      -- 아동
  infant_price     INT NOT NULL DEFAULT 0,                      -- 유아
  description      TEXT,                                        -- 상품설명
  created_at       DATETIME DEFAULT CURRENT_TIMESTAMP
) AUTO_INCREMENT = 1001;

-- 4. 상품 사진 (최대 5개 -> 개수 제한은 서버/화면에서 처리, sort_order 0이 대표 사진)
CREATE TABLE product_images (
  image_id   INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  image_url  VARCHAR(255) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- 5. 공지사항 (목록 / 상세 / 글쓰기). 글쓴이는 항상 '관리자'라 컬럼 없음
CREATE TABLE notices (
  notice_id  INT AUTO_INCREMENT PRIMARY KEY,
  title      VARCHAR(200) NOT NULL,
  content    TEXT NOT NULL,
  link_url   VARCHAR(255),                        -- 링크 칸
  file_path  VARCHAR(255),                        -- 첨부파일
  view_count INT NOT NULL DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 6. 주문내역 (주문내역 화면: 쿠폰은 별도 테이블 없이 컬럼으로 처리)
--    상품이 삭제돼도 주문 기록은 남도록 product_id는 NULL 허용(ON DELETE SET NULL)
CREATE TABLE orders (
  order_id       INT AUTO_INCREMENT PRIMARY KEY,
  order_no       VARCHAR(20)  NOT NULL UNIQUE,    -- 주문번호 000-00-00000
  product_id     INT,                             -- 상품코드로 표시
  member_id      INT,                             -- 주문자 회원ID
  orderer_name   VARCHAR(50)  NOT NULL,           -- 주문인
  payment_method VARCHAR(20)  NOT NULL,           -- 결제수단 (카카오 등)
  is_canceled    BOOLEAN NOT NULL DEFAULT FALSE,  -- 주문취소여부
  coupon_used    BOOLEAN NOT NULL DEFAULT FALSE,  -- 할인: 사용/미사용
  coupon_name    VARCHAR(100),                    -- 쿠폰명
  mileage_used   INT NOT NULL DEFAULT 0,          -- 사용 마일리지
  created_at     DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE SET NULL,
  FOREIGN KEY (member_id)  REFERENCES members(member_id)   ON DELETE SET NULL
);

-- ===== 초기 데이터 (관리자 시안 기준, 연습용) =====

-- 관리자: 아이디 admin / 비밀번호 admin1234 (연습용 SHA-256. 백엔드에서 bcrypt로 바꿀 땐 이 값도 교체)
INSERT INTO admins (login_id, password_hash) VALUES ('admin', SHA2('admin1234', 256));

-- 상품 (상품 리스트 시안의 2개 = v03의 2001, 2002번 상품)
INSERT INTO products (title, departure_city, airline, depart_at, depart_arrive_at, depart_flight, return_at, return_arrive_at, return_flight, visit_cities, total_seats, adult_price, child_price, infant_price, description) VALUES
 ('[출발확정] 오사카/교토/고베 3일 #일본야타이(포장마차)즐기기', '인천/김포', '제주항공',
  '2026-12-01 14:10:00', '2026-12-01 16:00:00', '7C1393', '2026-12-03 17:00:00', '2026-12-03 19:10:00', '7C1394',
  '오사카(1)-교토-오사카(1)-고베', 20, 649000, 649000, 55490, '출발 확정'),
 ('[출발확정] 오사카/교토/고베 3일 #단풍특선 #쇼핑천국 오사카', '인천/김포', '트리니티항공',
  '2026-12-01 07:55:00', '2026-12-01 09:55:00', 'TW0301', '2026-12-03 19:10:00', '2026-12-03 21:05:00', 'TW0306',
  '나라-교토-오사카(2)-고베', 33, 849900, 849900, 79990, '출발 확정');
INSERT INTO product_images (product_id, image_url, sort_order) VALUES
 (1001, 'osaka_01.png', 0),
 (1002, 'osaka_02.png', 0);

-- 회원 (회원관리 시안: 목록 확인용 더미)
INSERT INTO members (login_id, password_hash, name, nickname, email, phone, birth_date, mileage, last_login_at) VALUES
 ('user01', 'dummy_hash', '홍길동', 'txtxtxt', 'user01@example.com', '010-0000-0001', '1990-01-01', 0,    '2026-12-10 09:00:00'),
 ('user02', 'dummy_hash', '홍길동', 'txtxtxt', 'user02@example.com', '010-0000-0002', '1991-02-02', 1000, '2026-12-11 10:30:00'),
 ('user03', 'dummy_hash', '홍길동', 'txtxtxt', 'user03@example.com', '010-0000-0003', '1992-03-03', 500,  '2026-12-12 14:20:00'),
 ('user04', 'dummy_hash', '홍길동', 'txtxtxt', 'user04@example.com', '010-0000-0004', '1993-04-04', 0,    NULL),
 ('user05', 'dummy_hash', '홍길동', 'txtxtxt', 'user05@example.com', '010-0000-0005', '1994-05-05', 2000, '2026-12-13 18:45:00');

-- 주문 (주문내역 시안: 고정 내용)
INSERT INTO orders (order_no, product_id, member_id, orderer_name, payment_method, is_canceled, coupon_used, coupon_name, mileage_used) VALUES
 ('000-00-00001', 1001, 1, '홍길동', '카카오', FALSE, TRUE,  '00000쿠폰', 1000),
 ('000-00-00002', 1002, 2, '홍길동', '카카오', FALSE, FALSE, NULL,        0),
 ('000-00-00003', 1001, 3, '홍길동', '카카오', FALSE, TRUE,  '00000쿠폰', 500),
 ('000-00-00004', 1002, 5, '홍길동', '카카오', TRUE,  FALSE, NULL,        0);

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

-- ===== 확장 가이드: 나중에 프론트까지 연결할 때 (지금은 실행하지 않음) =====
-- 1) 상품코드/잔여석/출발확정 등이 필요해지면 products에 컬럼을 추가 (기존 데이터가 있으니 NULL 허용 또는 DEFAULT 필수)
--    ALTER TABLE products
--      ADD COLUMN product_code VARCHAR(30) UNIQUE,
--      ADD COLUMN booked_seats INT NOT NULL DEFAULT 0,
--      ADD COLUMN is_confirmed BOOLEAN NOT NULL DEFAULT FALSE;
-- 2) 지역/패키지 구조가 필요해지면 regions, packages를 v03 정의대로 만들고 products에 package_id를 NULL 허용으로 추가
--    ALTER TABLE products ADD COLUMN package_id INT, ADD FOREIGN KEY (package_id) REFERENCES packages(package_id);
-- 3) 출발지/항공사를 DB에서 관리하고 싶어지면 departure_cities, airlines 테이블을 만들고 products의 문자열 값과 연결
-- 4) 찜(wishlists), 비교(product_details), 약관(terms, member_terms)은 v03의 CREATE문을 그대로 실행하면 됩니다.
--    (products(product_id), members(member_id)를 참조하므로 v05 위에서 바로 동작)