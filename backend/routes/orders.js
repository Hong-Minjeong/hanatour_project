const express = require('express');
const router = express.Router();

module.exports = (connection) => {

  router.get('/', (req, res) => {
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


  //예약내역 reservations 테이블에 insert하기
  router.post('/', (req, res) => {
  const b = req.body || {};

    // 1 ~ 4 사이 정수 보정 (members 테이블의 member_id 범위)
    const rawMemberId = Number(b.memberId);
    const memberId =
      Number.isInteger(rawMemberId) && rawMemberId >= 1 && rawMemberId <= 4
        ? rawMemberId
        : Math.floor(Math.random() * 4) + 1;

    // 혹시 경로가 붙어 와도 마지막 파일명만 추출
    const thumbnail = String(b.thumbnail || '').split('/').pop() || '';

    const productId = Number(b.productId) || 1001;
    const parsedPackageId = Number(b.packageId);
    const packageId =
      b.packageId !== undefined &&
      b.packageId !== null &&
      b.packageId !== '' &&
      Number.isInteger(parsedPackageId)? parsedPackageId: null;
    const productCode = b.productCode || `PKG-${productId}`;

    const adultCount = Number.isFinite(Number(b.adultCount)) ? Number(b.adultCount) : 1;
    const childCount = Number.isFinite(Number(b.childCount)) ? Number(b.childCount) : 0;
    const infantCount = Number.isFinite(Number(b.infantCount)) ? Number(b.infantCount) : 0;

    const productPrice = Number(b.productPrice) || 0;
    const discountPrice = Number(b.discountPrice) || 0;
    const totalPrice = Number(b.totalPrice) || Math.max(productPrice - discountPrice, 0);
    const mileageEarned = Number(b.mileage) || 0;

    const sql = `
      INSERT INTO reservations (
        reservation_no,
        member_id,
        package_id,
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
        mileage_earned,
        is_canceled
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
    `;

    const values = [
      b.reservationNumber || b.bookingNumber || String(Date.now()).slice(-11),
      memberId,
      packageId,
      productId,
      productCode,
      b.title || '',
      thumbnail,
      b.period || '',
      adultCount,
      childCount,
      infantCount,
      productPrice,
      discountPrice,
      totalPrice,
      b.paymentMethod || '신용카드',
      mileageEarned,
    ];

    connection.query(sql, values, (err, result) => {
      if (err) {
        console.error('reservations insert error:', err);
        return res.status(500).json({ error: '예약 저장에 실패했습니다.' });
      }

      return res.status(201).json({
        success: true,
        reservationId: result.insertId,
      });
    });
  });

  return router;
};