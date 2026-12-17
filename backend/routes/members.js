const express = require('express');
const router = express.Router();

module.exports = (connection) => {
  // 회원가입 저장 (POST /members)
  router.post('/', (req, res) => {
    const {
      login_id,
      password,
      name,
      nickname,
      email,
      phone,
      birth_date,
    } = req.body;

    if (!login_id || !password || !name || !email || !phone || !birth_date) {
      return res.status(400).json({ error: '필수 입력 항목이 누락되었습니다.' });
    }

    connection.query(
      'SELECT member_id FROM members WHERE login_id = ?',
      [login_id],
      (checkErr, existing) => {
        if (checkErr) {
          console.log('아이디 중복 확인 오류:', checkErr);
          return res.status(500).json({ error: 'DB 조회 오류' });
        }

        if (existing.length > 0) {
          return res.status(409).json({ error: '이미 사용 중인 아이디입니다.' });
        }

        connection.query(
          `INSERT INTO members
            (login_id, password_hash, name, nickname, email, phone, birth_date)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            login_id,
            password,
            name,
            nickname || null,
            email,
            phone,
            birth_date,
          ],
          (insertErr, result) => {
            if (insertErr) {
              console.log('회원가입 저장 오류:', insertErr);
              return res.status(500).json({ error: '회원가입 저장 실패' });
            }

            res.status(201).json({
              success: true,
              member_id: result.insertId,
            });
          }
        );
      }
    );
  });

  return router;
};