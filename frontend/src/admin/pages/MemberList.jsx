import React, {useState, useEffect} from 'react';
import axios from 'axios';
import '../css/Member.css';

function MemberList() {
  //1. 회원목록 db json 받을 상태변수
  const [members, setMembers] = useState([]);

  //2. 회원목록 리스트 조회
  const loadData =()=>{
    axios
    .get('http://localhost:9070/members')
    //요청 성공시
    .then(res => {
      setMembers(res.data);
    })
    //요청 실패시
    .catch(err => console.log(err))
  }
  //3. useEffect로 loadData 한번만 불러오기
  useEffect(()=>{
    loadData();
  },[])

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
          {members.map((member) => (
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
    </section>
  )
}

export default MemberList