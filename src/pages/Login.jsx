import React, {useState} from 'react'
import {Link} from "react-router";
import "./css/Login.css";

function Login() {
  //1. 입력값과 체크박스 상태를 저장하는 공간 만들기
  const [userId, setUserId] = useState("");
  const [userPw, setUserPw] = useState("");
  const [saveId, setSaveId] = useState(false);

  //2. 로그인 폼을 제출했을 때 실행될 함수 (지금은 뼈대만!)
  const handleLogin =(e)=>{
    e.preventDefault(); // 새로고침 방지

    //아이디가 비어 있는지 확인(trim()은 앞뒤 공백 제거)
    if(userId.trim() === ''){
      alert("아이디(이메일 계정)를 입력해 주세요.");
      return; //여기서 함수 종료!
    }

    //비밀번호가 비어 있는지 확인
    if(userPw.trim() === ''){
      alert("비밀번호를 입력해 주세요.");
      return;
    }

    //둘다 입력했을 때
    console.log("로그인 통과! 입력된 정보:", {userId, userPw, saveId});
  };
  
  return (
    <> 
      <div className='loginWrap'>  
        <Link to="/" className='loginLogo'>
          <img src='../images/header/logo_pc.png' alt='하나투어' />
        </Link>

      <form className='loginForm' onSubmit={handleLogin}>
        <div className='inputBox'>
          <input type='text' placeholder='아이디(이메일 계정)' value={userId} onChange={(e)=>setUserId(e.target.value)} />
          <input type='password' placeholder='비밀번호' value={userPw} onChange={(e)=>setUserPw(e.target.value)}/>
        </div>

        <button type='submit' className='loginBtn'>
          로그인
        </button> 
        
        <div className='loginSubMenu'>
          <label className='saveId'>
            <input
            type='checkbox'
            checked={saveId}
            onChange={(e)=>setSaveId(e.target.checked)}
              />
            <span>아이디 저장</span>
          </label>

          <div className='findAccount'>
            <Link to='/sub/wish'>아이디 찾기</Link>
            <span className='bar'> | </span>
            <Link to='/sub/wish'>비밀번호 찾기</Link>
          </div>
        </div>
      </form>

        <p className='snsTitle'>간편하게 로그인하기</p>
        <ul className='snsList'>
          <li><img src='../images/login/naver.png' alt='네이버'/></li>
          <li><img src='../images/login/kakao.png' alt='카카오'/></li>
          <li><img src='../images/login/apple.png' alt='애플'/></li>
        </ul>

        <p className='joinGuide'>
          회원가입하고 🎉<b>회원 전용 할인/혜택</b>을 받아보세요!
        </p>

        <Link to="/join" className='joinBtn'>
          통합 회원 가입하기
        </Link>
      </div>
    </>
  )
}

export default Login