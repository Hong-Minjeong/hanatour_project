// 1. express 서버 설정
const express = require('express'); // express 기본 라우팅
const cors = require('cors'); // 특정 출처 주소에서 요청한 내용을 허용해주기 위함
const app = express(); // express 객체 생성
const port = 9070; // backend 기본 포트번호 설정

const bcrypt = require('bcrypt'); //해쉬암호화
const jwt = require('jsonwebtoken'); //인증시 토큰 생성을 위함
const SECRET_KEY = 'test'; //JWT 서명시 사용할 비밀 키 초기값

const multer = require('multer'); //브라우저가 보낸 파일을 서버에서 받을 수 있게
const path = require('path'); //폴더 경로를 운영체제(윈도우/맥)에 상관없이 올바르게 이어 붙이기
const fs = require('fs'); //폴더를 만들거나 파일을 지우는 등 컴퓨터의 파일을 다루기 위해

// 2. 다른 시스템과 통신을 임시 허용(교차 출처 공유)
app.use(cors());
app.use(express.json()); // JSON 요청 본문(body) 파싱

// 사진 업로드 폴더: backend/uploads (없으면 자동 생성)
const uploadDir = path.join(__dirname, 'uploads');
//__dirname : 지금 실행 중인 파일(server.js)이 들어 있는 폴더의 전체 경로
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  //{ recursive: true } : 중간에 없는 폴더도 한꺼번에 만들기
}

// 저장 위치와 파일명 설정
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); //uploads파일에 폴더 저장
  },
  filename: (req, file, cb) => {
    // 한글 파일명 깨짐 방지
    const originalName = Buffer.from(file.originalname, 'latin1').toString('utf8');
    // osaka_01.png 그대로 저장 
    cb(null, `${Date.now()}_${originalName}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB까지
  fileFilter: (req, file, cb) => {
    // 이미지 파일만 허용
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('이미지 파일만 업로드할 수 있습니다.'));
  }
});

// 업로드한 이미지를 브라우저에서 볼 수 있게 공개
// -> http://localhost:9070/uploads/osaka_01.png
app.use('/uploads', express.static(uploadDir));

// 3. mysql DB 정보 설정
const mysql = require('mysql'); // sql 변수 생성
const connection = mysql.createPool({
  connectionLimit: 10,
  host: process.env.DB_HOST || 'localhost',
  user: 'root',
  password: process.env.DB_PASSWORD || '',
  database: 'hanatour',
  dateStrings: true
});

// 4. db 접속 시 에러가 나는 경우와 접속 성공 시 메시지 띄우기
connection.query('SELECT 1', (err) => {

  if (err) {
    console.log('MYSQL 연결 실패: ', err);
    return;
  }
  console.log('MYSQL DB 연결 성공');
});

// 5. npm run dev 명령어 실행 시 콘솔모드에 내용 출력하기
app.listen(port, () => {
  console.log('Listening...'); // 백엔드 서버 동작중...
});

// localhost:9070
// 6. GET 조회하기 (SELECT ~)
app.get('/', (req, res) => {
  res.json('Excused from Backend');
});


/*==========================
  packages 상품
===========================*/
// select
app.get('/packages', (req, res) => {
  connection.query('SELECT * FROM packages', (err, results) => {
    if (err) {
      console.log('쿼리문오류 ', err);
      res.status(500).json({ err: 'DB 쿼리 오류' });
      return;
    }
    // 성공이면
    res.json(results);
  });
});

// 수정페이지에서 조회하기
app.get('/packages/:id', (req, res) => {
  const { id } = req.params;
  connection.query('SELECT * FROM packages WHERE package_id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ err: 'DB 쿼리 오류' });
    if (results.length === 0) return res.status(404).json({ err: '상품이 없습니다.' });
    res.json(results[0]);
  });
});

// insert
app.post('/packages', upload.single('thumbnail'), (req, res) => {
  const { title, region_code, type, departure, places, period_text, min_price } = req.body;

  if (!req.file) {
    return res.status(400).json({ message: '사진이 없습니다.' });
  }
  // DB에는 파일명만 저장
  const thumbnail = req.file.filename;
  connection.query(
    `INSERT INTO packages
      (title, thumbnail, region_code, type, departure, places, period_text, min_price)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [title, thumbnail, region_code, type, departure, places, period_text, Number(min_price)],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: 'DB 저장 실패' });
      }
      res.json({ success: true, package_id: result.insertId });
    }
  );
});

// delete
// packages 삭제 delete
app.delete('/packages/:id', (req, res) => {
  const { id } = req.params;

  // 1) 지울 상품의 사진 파일명 먼저 조회
  connection.query('SELECT thumbnail FROM packages WHERE package_id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ err: 'DB 쿼리 오류' });
    if (results.length === 0) return res.status(404).json({ err: '상품이 없습니다.' });

    const thumbnail = results[0].thumbnail;

    // 2) DB에서 삭제
    connection.query('DELETE FROM packages WHERE package_id = ?', [id], (err) => {
      if (err) return res.status(500).json({ err: 'DB 삭제 오류' });
      // 3) uploads 폴더의 사진도 삭제 (없으면 넘어감)
      const filePath = path.join(uploadDir, thumbnail);
      fs.unlink(filePath, () => { });

      res.json({ success: true });
    });
  });
});

// update
app.put('/packages/:id', upload.single('thumbnail'), (req, res) => {
  const { id } = req.params;
  const { title, region_code, type, departure, places, period_text, min_price } = req.body;

  // 새 사진이 있을 때만 thumbnail도 바꿈
  let sql = `UPDATE packages
    SET title=?, region_code=?, type=?, departure=?, places=?, period_text=?, min_price=?`;
  const values = [title, region_code, type, departure, places, period_text, Number(min_price)];

  if (req.file) {
    sql += ', thumbnail=?';
    values.push(req.file.filename);
  }

  sql += ' WHERE package_id=?';
  values.push(id);

  connection.query(sql, values, (err) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: 'DB 수정 실패' });
    }
    res.json({ success: true });
  });
});


// 프론트엔드 페이지 - 사용자 상품목록용 (지역별, products.js 필드명으로 맞춰서)
app.get('/packages/list/:region', (req, res) => {
  const { region } = req.params;
  const sql = `
    SELECT package_id AS id, region_code AS region, type, departure, title, places, period_text AS period, min_price AS price, thumbnail AS img
    FROM packages
    WHERE region_code = ?
    ORDER BY package_id
  `;
  connection.query(sql, [region], (err, results) => {
    if (err) return res.status(500).json({ err: 'DB 쿼리 오류' });
    res.json(results);
  });
});

/*==========================
  회원목록 조회 (members)
===========================*/
app.get('/members', (req, res) => {
  connection.query('select member_id, login_id, name, nickname, phone, email, birth_date, mileage, created_at, last_login_at from members', (err, results) => {
    if (err) {//조회 실패시
      console.log('쿼리문 오류:', err);
      res.status(500).json({ err: 'DB 쿼리 오류' });
      return;
    }
    //조회 성공시
    res.json(results);
  });
});

/*==========================
  주문내역 조회 (reservations)
===========================*/
app.get('/orders', (req, res) => {
  connection.query('select r.reservation_id, r.reservation_no, r.product_code, r.title, m.name, r.adult_count, r.child_count, r.infant_count, r.discount_price, r.total_price, r.payment_method, r.created_at, r.is_canceled from reservations r join  members m on r.member_id=m.member_id', (err, results) => {
    if (err) {//조회 실패시
      console.log('쿼리문 오류:', err);
      res.status(500).json({ err: 'DB 쿼리 오류' });
      return;
    }
    //조회 성공시
    res.json(results);
  });
});

/*==========================
  라우터 분리 (routes 폴더)
===========================*/
const noticesRouter = require('./routes/notices')(connection);
app.post('/notices/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: '파일이 없습니다.' });
  res.json({ file_path: req.file.filename });
});
app.use('/notices', noticesRouter);

const membersRouter = require('./routes/members')(connection, SECRET_KEY);
app.use('/members', membersRouter);

const reservationsRouter = require('./routes/reservations')(connection, SECRET_KEY);
app.use('/reservations', reservationsRouter);


/*==========================
  관리자페이지 로그인
===========================*/
app.post('/admin/login', async (req, res) => {
  // 프론트에서 보내는 이름(username, password)과 맞춤
  const { username, password } = req.body;

  if (typeof username !== 'string' || typeof password !== 'string' || !username || !password) {
    return res.status(400).json({ error: '아이디와 비밀번호를 입력해 주세요.' });
  }

  connection.query(
    "SELECT * FROM admins WHERE login_id=?", [username], async (err, result) => {
      if (err || result.length === 0) {
        return res.status(401).json({ error: '아이디 또는 비밀번호가 틀렸습니다.' });
      }

      const admin = result[0];
      const adminMatch = await bcrypt.compare(password, admin.password_hash);

      if (!adminMatch) {
        return res.status(401).json({ error: '아이디 또는 비밀번호가 틀렸습니다.' });
      }

      // 토큰 발급
      const token = jwt.sign(
        { id: admin.admin_id, login_id: admin.login_id, role: 'admin' },
        SECRET_KEY,
        { expiresIn: '1d' }
      );

      res.json({ token });
    }
  );
});