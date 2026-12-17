const express = require('express');
const router = express.Router();

module.exports = (connection) => {
  // 1. 공지사항 목록 조회 (최신순: notice_id 내림차순)
  router.get('/', (req, res) => {
    connection.query(
      'SELECT * FROM notices ORDER BY notice_id DESC',
      (err, results) => {
        if (err) {
          console.log('공지사항 목록 조회 오류:', err);
          res.status(500).json({ err: 'DB 쿼리 오류' });
          return;
        }
        res.json(results);
      }
    );
  });

  // 2. 공지사항 상세 조회 (조회수 +1 후 단건 조회)
  router.get('/:notice_id', (req, res) => {
    const notice_id = req.params.notice_id;

    connection.query(
      'UPDATE notices SET view_count = view_count + 1 WHERE notice_id = ?',
      [notice_id],
      (updateErr) => {
        if (updateErr) {
          console.log('조회수 증가 오류:', updateErr);
          res.status(500).json({ err: '조회수 업데이트 오류' });
          return;
        }

        connection.query(
          'SELECT * FROM notices WHERE notice_id = ?',
          [notice_id],
          (selectErr, results) => {
            if (selectErr) {
              console.log('공지사항 상세 조회 오류:', selectErr);
              res.status(500).json({ err: '상세 조회 오류' });
              return;
            }
            if (results.length === 0) {
              res.status(404).json({ error: '해당 공지사항이 존재하지 않습니다.' });
              return;
            }
            res.json(results[0]);
          }
        );
      }
    );
  });

  // 3. 공지사항 글쓰기
  router.post('/', (req, res) => {
    const { title, content, link_url, file_path } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: '제목과 내용은 필수 입력 항목입니다.' });
    }

    connection.query(
      'INSERT INTO notices (title, content, link_url, file_path) VALUES (?, ?, ?, ?)',
      [title, content, link_url || null, file_path || null],
      (err, result) => {
        if (err) {
          console.log('공지사항 등록 오류:', err);
          res.status(500).json({ err: '공지사항 등록 실패' });
          return;
        }
        res.json({ success: true, insertId: result.insertId });
      }
    );
  });

  // 4. 공지사항 수정
  router.put('/:notice_id', (req, res) => {
    const notice_id = req.params.notice_id;
    const { title, content, link_url, file_path } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: '제목과 내용은 필수 입력 항목입니다.' });
    }

    connection.query(
      'UPDATE notices SET title = ?, content = ?, link_url = ?, file_path = ? WHERE notice_id = ?',
      [title, content, link_url || null, file_path || null, notice_id],
      (err, result) => {
        if (err) {
          console.log('공지사항 수정 오류:', err);
          res.status(500).json({ err: '공지사항 수정 실패' });
          return;
        }
        res.json({ success: true });
      }
    );
  });

  // 5. 공지사항 삭제
  router.delete('/:notice_id', (req, res) => {
    const notice_id = req.params.notice_id;

    connection.query(
      'DELETE FROM notices WHERE notice_id = ?',
      [notice_id],
      (err, result) => {
        if (err) {
          console.log('공지사항 삭제 오류:', err);
          res.status(500).json({ err: '공지사항 삭제 실패' });
          return;
        }
        if (result.affectedRows === 0) {
          res.status(404).json({ error: '해당 공지사항이 존재하지 않습니다.' });
          return;
        }
        res.json({ success: true, deletedId: notice_id });
      }
    );
  });

  return router;
};