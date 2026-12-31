const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const router = express.Router();

module.exports = (connection, secretKey = 'test') => {

  // 회원가입 (POST /members)
  router.post('/', async (req, res) => {
    const {
      login_id, password, name, nickname, email, phone, birth_date,
      ad_email, ad_sms, ad_kakao,
      agree_location, agree_marketing_third, agree_marketing, agree_ad, agree_booking_link,
    } = req.body;

    if (!login_id || !password || !name || !email || !phone || !birth_date) {
      return res.status(400).json({ error: '필수 항목을 모두 입력해 주세요.' });
    }

    try {
      const hash = await bcrypt.hash(password, 10); // 비밀번호 암호화
      connection.query(
        `INSERT INTO members
        (login_id, password_hash, name, nickname, email, phone, birth_date,
         ad_email, ad_sms, ad_kakao,
         agree_location, agree_marketing_third, agree_marketing, agree_ad, agree_booking_link)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          login_id, hash, name, nickname || null, email, phone, birth_date,
          !!ad_email, !!ad_sms, !!ad_kakao,
          !!agree_location, !!agree_marketing_third, !!agree_marketing, !!agree_ad, !!agree_booking_link,
        ],
        (err) => {
          if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
              return res.status(409).json({ error: '이미 사용 중인 아이디입니다.' });
            }
            console.log('회원가입 오류:', err);
            return res.status(500).json({ error: '회원가입 중 오류가 발생했습니다.' });
          }
          res.json({ success: true });
        }
      );
    } catch (e) {
      res.status(500).json({ error: '암호화 오류' });
    }
  });

  // 로그인 (POST /members/login)
  router.post('/login', (req, res) => {
    const { login_id, password } = req.body;
    if (typeof login_id !== 'string' || typeof password !== 'string' || !login_id || !password) {
      return res.status(400).json({ error: '아이디와 비밀번호를 입력해 주세요.' });
    }

    connection.query(
      'SELECT member_id, login_id, password_hash, name, nickname FROM members WHERE login_id = ?',
      [login_id],
      async (err, results) => {
        if (err) return res.status(500).json({ error: 'DB 조회 오류' });
        if (results.length === 0) return res.status(401).json({ error: '등록되지 않은 계정입니다.' });

        const member = results[0];

        // bcrypt 해시는 "$2"로 시작 → 해시면 compare, 아니면(직접 INSERT한 테스트 계정) 그냥 비교
        const isHash = member.password_hash.startsWith('$2');
        const ok = isHash
          ? await bcrypt.compare(password, member.password_hash)
          : member.password_hash === password;

        if (!ok) {
          return res.status(401).json({ error: '비밀번호가 일치하지 않습니다.' });
        }
        connection.query(
          'UPDATE members SET last_login_at = NOW() WHERE member_id = ?',
          [member.member_id],
          (err) => { if (err) console.log('최종접속일 저장 오류:', err); }
        );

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