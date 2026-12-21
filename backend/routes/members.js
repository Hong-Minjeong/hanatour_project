const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

module.exports = (connection, secretKey = 'test') => {
  router.post('/login', (req, res) => {
    const { login_id, password } = req.body;
    if (!login_id || !password) {
      return res.status(400).json({ error: '아이디와 비밀번호를 입력해 주세요.' });
    }

    connection.query(
      'SELECT member_id, login_id, password_hash, name, nickname FROM members WHERE login_id = ?',
      [login_id],
      (err, results) => {
        if (err) return res.status(500).json({ error: 'DB 조회 오류' });
        if (results.length === 0) return res.status(401).json({ error: '등록되지 않은 계정입니다.' });

        const member = results[0];
        if (member.password_hash !== password) {
          return res.status(401).json({ error: '비밀번호가 일치하지 않습니다.' });
        }

        const token = jwt.sign(
          { id: member.member_id, login_id: member.login_id, role: 'user' },
          secretKey,
          { expiresIn: '1d' }
        );

        res.json({
          success: true,
          token,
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