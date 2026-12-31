import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../css/Member.css';

const ITEMS_PER_PAGE = 10;

function MemberList() {
  // 1. 회원목록 db json 받을 상태변수
  const [members, setMembers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  // 2. 회원목록 리스트 조회 (등록된 최신순 정렬)
  const loadData = () => {
    axios
      .get('http://localhost:9070/members')
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : res.data?.members || [];
        const sorted = [...list].sort(
          (a, b) => Number(b.member_id ?? 0) - Number(a.member_id ?? 0)
        );
        setMembers(sorted);
        setCurrentPage(1);
      })
      .catch((err) => console.log(err));
  };

  // 3. useEffect로 loadData 한번만 불러오기
  useEffect(() => {
    loadData();
  }, []);

  const totalPages = Math.max(1, Math.ceil(members.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
  const pagedMembers = members.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  return (
    <section className="adminMemberList">
      <h2 className="adminPageTitle">회원목록</h2>

      <table className="adminBoardTable">
        <thead>
          <tr>
            <th>No</th>
            <th>아이디</th>
            <th>이름</th>
            <th>닉네임</th>
            <th>연락처</th>
            <th>이메일</th>
            <th>생년월일</th>
            <th>보유 마일리지</th>
            <th>가입일</th>
            <th>최종접속일</th>
          </tr>
        </thead>
        <tbody>
          {pagedMembers.map((member) => (
            <tr key={member.member_id}>
              <th>{member.member_id}</th>
              <th>{member.login_id}</th>
              <th>{member.name}</th>
              <th>{member.nickname}</th>
              <th>{member.phone}</th>
              <th>{member.email}</th>
              <th>{member.birth_date}</th>
              <th>{member.mileage}</th>
              <th>{member.created_at}</th>
              <th>{member.last_login_at}</th>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="adminBoardFooter">
        <div className="adminPagination" role="navigation" aria-label="페이지네이션">
          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
            <button
              key={page}
              type="button"
              className={`pageNumBtn ${safePage === page ? 'is-active' : ''}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            className="pageNextBtn"
            aria-label="다음 페이지"
            onClick={() =>
              setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev))
            }
            disabled={safePage >= totalPages}
          >
            »
          </button>
        </div>
      </div>
    </section>
  );
}

export default MemberList;