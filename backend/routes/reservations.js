const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

// 로그인 토큰 확인
function createVerifyUser(secretKey) {
  return (req, res, next) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : '';

    if (!token) {
      return res.status(401).json({ error: '로그인이 필요합니다.' });
    }

    try {
      const decoded = jwt.verify(token, secretKey);
      req.user = decoded;
      next();
    } catch (err) {
      return res.status(401).json({ error: '토큰이 만료되었거나 유효하지 않습니다.' });
    }
  };
}

module.exports = (connection, secretKey = 'test') => {
  const verifyUser = createVerifyUser(secretKey);

  // 1. 내 예약 등록 (POST /reservations)
  router.post('/', verifyUser, (req, res) => {
    const memberId = req.user.id;
    const {
      package_id,
      product_id,    // 출발상품 id (2001) -> 상세 페이지 링크용
      product_code,  // 상품코드 (JOP...) -> 관리자 주문내역용
      product_price,
      period_text,   // 여행 일정
      thumbnail,     // 사진 파일명
      title,
      adult_count = 1,
      child_count = 0,
      infant_count = 0,
      discount_price = 0,
      total_price = 0,
      payment_method = '신용카드',
    } = req.body;

    if (!title || !product_id) {
      return res.status(400).json({ error: '상품 정보(title, product_id)가 필요합니다.' });
    }

    const reservationNo = `HT${Date.now()}${Math.floor(Math.random() * 100)}`;

    // 컬럼 15개 = ? 15개 = values 15개 (순서도 같아야 함)
    const sql = `
      INSERT INTO reservations
        (member_id, package_id, reservation_no, product_code, title,
         adult_count, child_count, infant_count, discount_price, total_price, payment_method,
         product_id, product_price, period_text, thumbnail)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      memberId,
      package_id || null,
      reservationNo,
      product_code || null,
      title,
      Number(adult_count) || 0,
      Number(child_count) || 0,
      Number(infant_count) || 0,
      Number(discount_price) || 0,
      Number(total_price) || 0,
      payment_method,
      product_id,
      Number(product_price) || 0,
      period_text || null,
      thumbnail || null,
    ];

    connection.query(sql, values, (err, result) => {
      if (err) {
        console.error('예약 저장 오류:', err);
        return res.status(500).json({ error: '예약 저장 실패' });
      }

      res.status(201).json({
        success: true,
        reservation_id: result.insertId,
        reservation_no: reservationNo,
      });
    });
  });

  // 2. 내 예약내역 조회 (GET /reservations/my)
  router.get('/my', verifyUser, (req, res) => {
    const memberId = req.user.id;

    const sql = `
      SELECT
        reservation_id,
        member_id,
        package_id,
        reservation_no,
        product_id,
        product_code,
        title,
        thumbnail,
        period_text,
        adult_count,
        child_count,
        infant_count,
        product_price,
        discount_price,
        total_price,
        payment_method,
        created_at,
        is_canceled
      FROM reservations
      WHERE member_id = ?
      ORDER BY reservation_id DESC
    `;

    connection.query(sql, [memberId], (err, results) => {
      if (err) {
        console.error('내 예약 조회 오류:', err);
        return res.status(500).json({ error: '예약내역 조회 실패' });
      }
      res.json(results);
    });
  });

  // 3. 예약 취소 = 삭제 (DELETE /reservations/:id)
  router.delete('/:id', verifyUser, (req, res) => {
    const reservationId = req.params.id; // 주소에서 꺼낸 예약 id
    const memberId = req.user.id; // 토큰에서 꺼낸 로그인한 회원 id

    const sql = 'DELETE FROM reservations WHERE reservation_id = ? AND member_id = ?';
    connection.query(sql, [reservationId, memberId], (err, result) => {
      if (err) {
        console.error('예약 취소 오류:', err);
        return res.status(500).json({ error: '예약 취소 실패' });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: '해당 예약이 없습니다.' });
      }
      res.json({ success: true });
    });
  });

  return router;
};