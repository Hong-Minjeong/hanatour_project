const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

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

  // 내 예약 등록 (POST /reservations)
  router.post('/', verifyUser, (req, res) => {
    const memberId = req.user.id;
    const {
      package_id,
      product_code,
      title,
      adult_count = 1,
      child_count = 0,
      infant_count = 0,
      discount_price = 0,
      total_price = 0,
      payment_method = 'card',
    } = req.body;

    if (!title) {
      return res.status(400).json({ error: '상품명이 필요합니다.' });
    }

    const reservationNo = `HT${Date.now()}${Math.floor(Math.random() * 100)}`;

    const sql = `
      INSERT INTO reservations
        (member_id, package_id, reservation_no, product_code, title,
         adult_count, child_count, infant_count, discount_price, total_price, payment_method)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      memberId,
      package_id || null,
      reservationNo,
      product_code || '1001',
      title,
      Number(adult_count) || 0,
      Number(child_count) || 0,
      Number(infant_count) || 0,
      Number(discount_price) || 0,
      Number(total_price) || 0,
      payment_method || 'card',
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

  // 내 예약내역 조회 (GET /reservations/my)
  router.get('/my', verifyUser, (req, res) => {
    const memberId = req.user.id;

    const sql = `
      SELECT
        r.reservation_id,
        r.member_id,
        r.package_id,
        r.reservation_no,
        r.product_code,
        r.title,
        r.adult_count,
        r.child_count,
        r.infant_count,
        r.discount_price,
        r.total_price,
        r.payment_method,
        r.created_at,
        r.is_canceled,
        p.thumbnail
      FROM reservations r
      LEFT JOIN packages p ON r.package_id = p.package_id
      WHERE r.member_id = ?
      ORDER BY r.reservation_id DESC
    `;

    connection.query(sql, [memberId], (err, results) => {
      if (err) {
        console.error('내 예약 조회 오류:', err);
        return res.status(500).json({ error: '예약내역 조회 실패' });
      }
      res.json(results);
    });
  });

  return router;
};