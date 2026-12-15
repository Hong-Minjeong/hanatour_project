import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import "./css/Login.css";

function Login() {
  const navigate = useNavigate();

  // 1. 입력값과 체크박스 상태
  const [userId, setUserId] = useState("");
  const [userPw, setUserPw] = useState("");
  const [saveId, setSaveId] = useState(false);

  // 저장된 아이디가 있으면 처음 마운트될 때 불러오기
  useEffect(() => {
    const savedId = localStorage.getItem("savedUserId");
    if (savedId) {
      setUserId(savedId);
      setSaveId(true);
    }
  }, []);


// 원하는 테스트 계정 지정
  const VALID_ID = "admin";
  const VALID_PW = "1234";

  // 2. 로그인 폼 제출 핸들러
  const handleLogin = (e) => {
    e.preventDefault();

    const trimmedId = userId.trim();
    const trimmedPw = userPw.trim();

    if (trimmedId === "") {
      alert("아이디(이메일 계정)를 입력해 주세요.");
      return;
    }

    if (trimmedPw === "") {
      alert("비밀번호를 입력해 주세요.");
      return;
    }

    // 지정한 아이디·비밀번호와 일치하는지 확인
    if (trimmedId !== VALID_ID || trimmedPw !== VALID_PW) {
      alert("아이디 또는 비밀번호가 일치하지 않습니다.");
      return;
    }

    // 아이디 저장 체크 여부에 따라 localStorage 처리
    if (saveId) {
      localStorage.setItem("savedUserId", trimmedId);
    } else {
      localStorage.removeItem("savedUserId");
    }

    // 로그인 성공 처리
    console.log("로그인 성공:", { userId: trimmedId, saveId });
    alert(`${trimmedId}님, 로그인되었습니다!`);
    navigate("/");
  };
  return (
    <>
      <div className="loginWrap">
        <Link to="/" className="loginLogo">
          <img src={`${process.env.PUBLIC_URL}/images/header/logo_pc.png`} alt="하나투어" />
        </Link>

        <form className="loginForm" onSubmit={handleLogin}>
          <div className="inputBox">
            <input
              type="text"
              placeholder="아이디(이메일 계정)"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
            />
            <input
              type="password"
              placeholder="비밀번호"
              value={userPw}
              onChange={(e) => setUserPw(e.target.value)}
            />
          </div>

          <button type="submit" className="loginBtn">
            로그인
          </button>

          <div className="loginSubMenu">
            <label className="saveId">
              <input
                type="checkbox"
                checked={saveId}
                onChange={(e) => setSaveId(e.target.checked)}
              />
              <span>아이디 저장</span>
            </label>

            <div className="findAccount">
              <Link to="/sub/wish">아이디 찾기</Link>
              <span className="bar"> | </span>
              <Link to="/sub/wish">비밀번호 찾기</Link>
            </div>
          </div>

          <p className="snsTitle">간편하게 로그인하기</p>
          <ul className="snsList">
            <li>
              <img src={`${process.env.PUBLIC_URL}/images/login/naver.png`} alt="네이버" />
            </li>
            <li>
              <img src={`${process.env.PUBLIC_URL}/images/login/kakao.png`} alt="카카오" />
            </li>
            <li>
              <img src={`${process.env.PUBLIC_URL}/images/login/apple.png`} alt="애플" />
            </li>
          </ul>

          <p className="joinGuide">
            회원가입하고 🎉<b>회원 전용 할인/혜택</b>을 받아보세요!
          </p>

          <Link to="/join" className="joinBtn">
            통합 회원 가입하기
          </Link>
        </form>
      </div>
    </>
  );
}

export default Login;