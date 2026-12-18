const express = require('express');
const router = express.Router();

module.exports = (connection) => {
  // 회원가입 저장 (POST /members)
  router.post('/', (req, res) => {
    console.log('POST /members 들어옴:', req.body);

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

  // 로그인 확인 (POST /members/login)
  router.post('/login', (req, res) => {
    const { login_id, password } = req.body;

    if (!login_id || !password) {
      return res.status(400).json({ error: '아이디와 비밀번호를 입력해 주세요.' });
    }

    connection.query(
      'SELECT member_id, login_id, password_hash, name, nickname FROM members WHERE login_id = ?',
      [login_id],
      (err, results) => {
        if (err) {
          console.log('로그인 조회 오류:', err);
          return res.status(500).json({ error: 'DB 조회 오류' });
        }

        if (results.length === 0) {
          return res.status(401).json({ error: '등록되지 않은 계정입니다.' });
        }

        const member = results[0];

        // 현재 회원가입에서 password를 그대로 저장하고 있으므로 우선 일치 여부 확인
        if (member.password_hash !== password) {
          return res.status(401).json({ error: '비밀번호가 일치하지 않습니다.' });
        }

        res.json({
          success: true,
          member: {
            member_id: member.member_id,
            login_id: member.login_id,
            name: member.name,
            nickname: member.nickname,
          },
        });
      }
    );
  });

  return router;
};