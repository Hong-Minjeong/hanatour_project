// 1. express 서버 설정
const express = require('express'); // express 기본 라우팅
const cors = require('cors'); // 특정 출처 주소에서 요청한 내용을 허용해주기 위함
const app = express(); // express 객체 생성
const port = 9070; // backend 기본 포트번호 설정

// 2. 다른 시스템과 통신을 임시 허용(교차 출처 공유)
app.use(cors());
app.use(express.json()); // JSON 요청 본문(body) 파싱

// 3. mysql DB 정보 설정
const mysql = require('mysql'); // sql 변수 생성
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'hanatour',
});

// 4. db 접속 시 에러가 나는 경우와 접속 성공 시 메시지 띄우기
connection.connect((err) => {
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


// 상품조회 select
app.get('/packages',(req,res)=>{
  connection.query('SELECT * FROM packages', (err,results)=>{
    if(err){
      console.log('쿼리문오류 ', err);
      res.status(500).json({err:'DB 쿼리 오류'});
      return;
    }
    // 성공이면
    res.json(results);
  });
});


/*==========================
  회원목록 조회 (members)
===========================*/
app.get('/members', (req, res)=>{
  connection.query('select * from members', (err, results)=>{
    if(err){//조회 실패시
      console.log('쿼리문 오류:', err);
      res.status(500).json({err:'DB 쿼리 오류'});
      return;
    }
    //조회 성공시
    res.json(results);
  });
});

/*==========================
  주문내역 조회 (reservations)
===========================*/
app.get('/orders', (req, res)=>{
  connection.query('select r.reservation_id, r.reservation_no, r.product_code, r.title, m.name, r.adult_count, r.child_count, r.infant_count, r.discount_price, r.total_price, r.payment_method, r.created_at, r.is_canceled from reservations r join  members m on r.member_id=m.member_id', (err, results)=>{
    if(err){//조회 실패시
      console.log('쿼리문 오류:', err);
      res.status(500).json({err:'DB 쿼리 오류'});
      return;
    }
    //조회 성공시
    res.json(results);
  });
});

const noticesRouter = require('./routes/notices')(connection);
app.use('/notices', noticesRouter);

const membersRouter = require('./routes/members')(connection);
app.use('/members', membersRouter);