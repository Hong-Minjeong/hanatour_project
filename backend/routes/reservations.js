const express = require('express');
const jwt = require('jsonwebtoken');

module.exports = (connection, secretKey) => {
  const router = express.Router();

  const verifyUser = (req, res, next) => {
    const auth = req.headers.authorization || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
    if (!token) return res.status(401).json({ error: '로그인이 필요합니다.' });

    try {
      req.user = jwt.verify(token, secretKey);
      next();
    } catch {
      return res.status(401).json({ error: '토큰이 유효하지 않습니다.' });
    }
  };

  // 예약 등록
  router.post('/', verifyUser, (req, res) => {
    const {
      package_id, product_code, title,
      adult_count = 1, child_count = 0, infant_count = 0,
      discount_price = 0, total_price, payment_method = 'card'
    } = req.body;

    if (!title || total_price == null) {
      return res.status(400).json({ error: '필수 항목 누락' });
    }

    const reservationNo = `HT${Date.now()}`;
    const sql = `
      INSERT INTO reservations
        (reservation_no, member_id, package_id, product_code, title,
         adult_count, child_count, infant_count, discount_price, total_price, payment_method, is_canceled)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
    `;

    connection.query(
      sql,
      [reservationNo, req.user.id, package_id || null, product_code || null, title,
       Number(adult_count), Number(child_count), Number(infant_count),
       Number(discount_price), Number(total_price), payment_method],
      (err, result) => {
        if (err) return res.status(500).json({ error: '예약 저장 실패' });
        res.status(201).json({ success: true, reservation_id: result.insertId, reservation_no: reservationNo });
      }
    );
  });

  // 내 예약내역 조회
  router.get('/my', verifyUser, (req, res) => {
    connection.query(
      `SELECT reservation_id, reservation_no, package_id, product_code, title,
              adult_count, child_count, infant_count, discount_price, total_price,
              payment_method, created_at, is_canceled
       FROM reservations
       WHERE member_id = ?
       ORDER BY created_at DESC`,
      [req.user.id],
      (err, results) => {
        if (err) return res.status(500).json({ error: '예약내역 조회 실패' });
        res.json(results);
      }
    );
  });

  return router;
};