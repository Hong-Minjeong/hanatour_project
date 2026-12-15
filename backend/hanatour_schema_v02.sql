-- 하나투어 실습 프로젝트 테이블 구조 v03 (XAMPP용, 해외여행만, 초기 상품 데이터 포함)
-- v02에서 변경: products.hotel_info 추가, src/data/products.js 내용을 INSERT로 추가

CREATE DATABASE IF NOT EXISTS hanatour DEFAULT CHARACTER SET utf8mb4;
USE hanatour;

-- 1. 회원 (회원정보 입력 화면)
CREATE TABLE members (
  member_id     INT AUTO_INCREMENT PRIMARY KEY,
  login_id      VARCHAR(50)  NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  name          VARCHAR(50)  NOT NULL,
  nickname      VARCHAR(50),
  email         VARCHAR(100) NOT NULL,
  phone         VARCHAR(20)  NOT NULL,
  birth_date    DATE         NOT NULL,
  ad_email      BOOLEAN NOT NULL DEFAULT FALSE,   -- 광고 수신: 이메일
  ad_sms        BOOLEAN NOT NULL DEFAULT FALSE,   -- 광고 수신: 문자
  ad_kakao      BOOLEAN NOT NULL DEFAULT FALSE,   -- 광고 수신: 카카오톡
  mileage       INT NOT NULL DEFAULT 0,           -- 보유 마일리지
  last_login_at DATETIME,                         -- 최종접속일
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. 약관 / 약관동의
CREATE TABLE terms (
  term_id     INT AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(100) NOT NULL,
  is_required BOOLEAN      NOT NULL
);
CREATE TABLE member_terms (
  member_id INT NOT NULL,
  term_id   INT NOT NULL,
  agreed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (member_id, term_id),
  FOREIGN KEY (member_id) REFERENCES members(member_id),
  FOREIGN KEY (term_id)   REFERENCES terms(term_id)
);
INSERT INTO terms (title, is_required) VALUES
 ('하나투어 이용약관', TRUE),
 ('개인정보 수집 및 이용', TRUE),
 ('개인정보 제3자 제공', TRUE),
 ('위치기반서비스 이용약관', FALSE),
 ('마케팅목적 제3자 제공', FALSE),
 ('마케팅 활용', FALSE),
 ('광고성 정보 수신', FALSE),
 ('기존 예약내역 연계서비스 이용', FALSE);

-- 3. 지역 (코드는 /products/:city 의 값과 동일하게: osaka, tokyo)
CREATE TABLE regions (
  region_code VARCHAR(20) PRIMARY KEY,
  parent_code VARCHAR(20),
  name        VARCHAR(50) NOT NULL,
  FOREIGN KEY (parent_code) REFERENCES regions(region_code)
);
INSERT INTO regions VALUES ('japan', NULL, '일본'), ('osaka', 'japan', '오사카'), ('tokyo', 'japan', '도쿄');

-- 4. 패키지 (상품목록의 접힌 한 줄)
CREATE TABLE packages (
  package_id      INT AUTO_INCREMENT PRIMARY KEY,
  region_code     VARCHAR(20)  NOT NULL,
  type            VARCHAR(20)  NOT NULL,          -- 패키지, 에어텔
  title           VARCHAR(200) NOT NULL,
  places          VARCHAR(200),                   -- 오사카, 고베, 교토
  period_text     VARCHAR(20),                    -- 3/4일
  thumbnail_url   VARCHAR(255),
  FOREIGN KEY (region_code) REFERENCES regions(region_code)
);

-- 5. 판매상품 (출발일 하나 = 한 줄, 상세/비교/찜의 기준)
CREATE TABLE products (
  product_id      INT AUTO_INCREMENT PRIMARY KEY,
  package_id      INT NOT NULL,
  product_code    VARCHAR(30)  NOT NULL UNIQUE,   -- JOP1312612017C9
  title           VARCHAR(300) NOT NULL,
  departure_city  VARCHAR(20)  NOT NULL,          -- 인천/김포, 부산
  airline         VARCHAR(50)  NOT NULL,
  depart_at       DATETIME     NOT NULL,          -- 가는 편 출발
  depart_arrive_at DATETIME,                      -- 가는 편 도착
  depart_flight   VARCHAR(10),                    -- 7C1393
  return_at       DATETIME,                       -- 오는 편 출발
  return_arrive_at DATETIME,                      -- 오는 편 도착
  return_flight   VARCHAR(10),
  nights          INT NOT NULL,
  days            INT NOT NULL,
  visit_cities    VARCHAR(200),                   -- 오사카(1)-교토-오사카(1)-고베
  adult_price     INT NOT NULL,
  child_price     INT NOT NULL,
  infant_price    INT NOT NULL,
  total_seats     INT NOT NULL,
  booked_seats    INT NOT NULL DEFAULT 0,         -- 잔여 = total - booked
  min_people      INT NOT NULL DEFAULT 10,        -- 최소출발 인원
  is_confirmed    BOOLEAN NOT NULL DEFAULT FALSE, -- 출발확정
  has_escort      BOOLEAN NOT NULL DEFAULT FALSE, -- 인솔 투어매니저
  has_free_time   BOOLEAN NOT NULL DEFAULT FALSE, -- 자유일정
  point_text      VARCHAR(100),                   -- 선착순할인
  hotel_info      VARCHAR(100) NOT NULL DEFAULT '호텔 3.5성급, 쇼핑 1회, 현지 투어매니저 있음', -- 목록 카드 문구(입력 안 받음)
  description     TEXT,                           -- 관리자 '상품설명'
  FOREIGN KEY (package_id) REFERENCES packages(package_id)
);

CREATE TABLE product_images (
  image_id   INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  image_url  VARCHAR(255) NOT NULL,
  sort_order INT DEFAULT 0,
  FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- 비교 화면의 포함/불포함/선택경비/선택관광
CREATE TABLE product_details (
  detail_id  INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  category   VARCHAR(20) NOT NULL,                -- INCLUDE, EXCLUDE, EXTRA, OPTION
  title      VARCHAR(100),                        -- 교통, 숙박
  content    TEXT NOT NULL,
  sort_order INT DEFAULT 0,
  FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- 6. 찜
CREATE TABLE wishlists (
  member_id  INT NOT NULL,
  product_id INT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (member_id, product_id),
  FOREIGN KEY (member_id)  REFERENCES members(member_id),
  FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- 7. 공지사항 (관리자 페이지에서만 사용)
CREATE TABLE notices (
  notice_id  INT AUTO_INCREMENT PRIMARY KEY,
  title      VARCHAR(200) NOT NULL,
  content    TEXT NOT NULL,
  link_url   VARCHAR(255),                        -- 링크 칸
  file_path  VARCHAR(255),                        -- 첨부파일
  view_count INT NOT NULL DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ===== 초기 데이터 (src/data/products.js 기준) =====
INSERT INTO packages (package_id, region_code, type, title, places, period_text, thumbnail_url) VALUES
 (1, 'osaka', '패키지', '[100%출발확정] 오사카 3-4일 패키지', '오사카, 고베, 교토, 나라', '3/4일', 'osaka_01.png');
INSERT INTO products (product_id, package_id, product_code, title, departure_city, airline, depart_at, depart_arrive_at, depart_flight, return_at, return_arrive_at, return_flight, nights, days, visit_cities, adult_price, child_price, infant_price, total_seats, booked_seats, min_people, is_confirmed, hotel_info) VALUES
 (1001, 1, 'JOP1312612317C0', '[출발확정] [김포] 오사카/교토/나라/고베 3일#오사카시내호텔 #꽉찬일정 #핵심관광 #오하라', '인천/김포', '제주항공', '2026-12-01 13:00:00', '2026-12-01 15:40:00', '7C1393', '2026-12-03 16:00:00', '2026-12-03 20:10:00', '7C1394', 2, 3, '오사카-교토-나라-고베', 699000, 699000, 158330, 12, 10, 10, 1, '호텔 4.5성급, 쇼핑 없음, 현지 투어매니저 있음');
INSERT INTO product_images (product_id, image_url, sort_order) VALUES (1001, 'osaka_01.png', 0);
INSERT INTO packages (package_id, region_code, type, title, places, period_text, thumbnail_url) VALUES
 (2, 'osaka', '패키지', '[100%출발확정] 오사카 3-4일 패키지', '오사카, 고베, 교토', '3/4일', 'osaka_02.png');
INSERT INTO products (product_id, package_id, product_code, title, departure_city, airline, depart_at, depart_arrive_at, depart_flight, return_at, return_arrive_at, return_flight, nights, days, visit_cities, adult_price, child_price, infant_price, total_seats, booked_seats, min_people, is_confirmed, hotel_info) VALUES
 (2001, 2, 'JOP1312612017C1', '[출발확정] 오사카/교토/고베 3일 #일본야타이(포장마차)즐기기', '인천/김포', '제주항공', '2026-12-01 14:10:00', '2026-12-01 16:00:00', '7C1393', '2026-12-03 17:00:00', '2026-12-03 19:10:00', '7C1394', 2, 3, '오사카(1)-교토-오사카(1)-고베', 649000, 649000, 55490, 20, 10, 10, 1, '호텔 3.5성급, 쇼핑 1회, 현지 투어매니저 있음');
INSERT INTO product_images (product_id, image_url, sort_order) VALUES (2001, 'osaka_02.png', 0);
INSERT INTO products (product_id, package_id, product_code, title, departure_city, airline, depart_at, depart_arrive_at, depart_flight, return_at, return_arrive_at, return_flight, nights, days, visit_cities, adult_price, child_price, infant_price, total_seats, booked_seats, min_people, is_confirmed, hotel_info) VALUES
 (2002, 2, 'JOP1312612017C2', '[출발확정] 오사카/교토/고베 3일 #단풍특선 #쇼핑천국 오사카', '인천/김포', '트리니티항공(구)티웨이항공', '2026-12-01 07:55:00', '2026-12-01 09:55:00', 'TW0301', '2026-12-03 19:10:00', '2026-12-03 21:05:00', 'TW0306', 2, 3, '나라-교토-오사카(2)-고베', 849900, 849900, 79990, 33, 16, 10, 1, '호텔 3.5성급, 쇼핑 1회, 현지 투어매니저 있음');
INSERT INTO product_images (product_id, image_url, sort_order) VALUES (2002, 'osaka_02.png', 0);
INSERT INTO products (product_id, package_id, product_code, title, departure_city, airline, depart_at, depart_arrive_at, depart_flight, return_at, return_arrive_at, return_flight, nights, days, visit_cities, adult_price, child_price, infant_price, total_seats, booked_seats, min_people, is_confirmed, hotel_info) VALUES
 (2003, 2, 'JOP1312612017C3', '[출발확정] [4명이상 출발확정] 고베/오사카/교토 4일 #고베공항 #4대특식', '인천/김포', '진에어', '2026-12-01 12:50:00', '2026-12-01 14:30:00', 'LJ0281', '2026-12-04 16:00:00', '2026-12-04 18:35:00', 'LJ0282', 3, 4, '고베-오사카(1)-교토-오사카(1)-고베(1)', 849900, 849900, 55490, 20, 0, 10, 1, '호텔 3.5성급, 쇼핑 1회, 현지 투어매니저 있음');
INSERT INTO product_images (product_id, image_url, sort_order) VALUES (2003, 'osaka_02.png', 0);
INSERT INTO packages (package_id, region_code, type, title, places, period_text, thumbnail_url) VALUES
 (3, 'osaka', '패키지', '오사카 자유여행 2인 #항공+호텔 #시내 3~4성급 호텔', '오사카', '3/4일', 'osaka_03.png');
INSERT INTO products (product_id, package_id, product_code, title, departure_city, airline, depart_at, depart_arrive_at, depart_flight, return_at, return_arrive_at, return_flight, nights, days, visit_cities, adult_price, child_price, infant_price, total_seats, booked_seats, min_people, is_confirmed, hotel_info) VALUES
 (3001, 3, 'JOP1312612017C4', '오사카 자유여행 4일 #브래킷츠호텔 #혼마치역 #도보2분 #더블룸 #비즈니스호텔 #시내중심숙박', '인천/김포', '트리니티항공(구)티웨이항공', '2026-12-01 07:55:00', '2026-12-01 09:55:00', '7C1393', '2026-12-04 11:15:00', '2026-12-04 13:25:00', '7C1394', 3, 4, '오사카(3)', 419900, 419900, 45490, 4, 0, 1, 0, '호텔 3성급, 쇼핑 없음, 현지 투어매니저 없음');
INSERT INTO product_images (product_id, image_url, sort_order) VALUES (3001, 'osaka_03.png', 0);
INSERT INTO products (product_id, package_id, product_code, title, departure_city, airline, depart_at, depart_arrive_at, depart_flight, return_at, return_arrive_at, return_flight, nights, days, visit_cities, adult_price, child_price, infant_price, total_seats, booked_seats, min_people, is_confirmed, hotel_info) VALUES
 (3002, 3, 'JOP1312612017C5', '오사카 자유여행 3일 #몬토레 르프레르 호텔 #더블룸 #비즈니스호텔 #우메다역 #도보10분', '인천/김포', '이스타항공', '2026-12-01 15:05:00', '2026-12-01 17:00:00', 'ZE0613', '2026-12-03 18:00:00', '2026-12-03 19:50:00', 'ZE0614', 2, 3, '오사카(2)', 579900, 579900, 50490, 4, 0, 1, 0, '호텔 4성급, 쇼핑 없음, 현지 투어매니저 없음');
INSERT INTO product_images (product_id, image_url, sort_order) VALUES (3002, 'osaka_03.png', 0);