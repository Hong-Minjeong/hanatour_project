import React, { useState } from 'react';
import '../css/AdminLogin.css';
import { useNavigate,Navigate  } from 'react-router';

function AdminLogin() {
  const navigate = useNavigate();

  const [id, setId] = useState('');
  const [pw, setPw] = useState('');
  const [autoLogin, setAutoLogin] = useState(false);

  // 이미 로그인된 상태면 로그인 화면 대신 상품 리스트로
  const isLogin =
    localStorage.getItem('adminLogin') === 'true' ||
    sessionStorage.getItem('adminLogin') === 'true';

  if (isLogin) {
    return <Navigate to="/admin/adproducts" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id === 'admin' && pw === '1234') {
      // 자동 로그인 체크 여부에 따라 저장 위치를 다르게
      if (autoLogin) {
        localStorage.setItem('adminLogin', 'true');
      } else {
        // 세션은 탭닫으면 로그아웃되기 때문에 체크 안했을 시 이쪽에 저장
        sessionStorage.setItem('adminLogin', 'true');
      }
      console.log('autoLogin 값:', autoLogin);
      navigate('/admin/adproducts');
    } else {
      alert('아이디 또는 비밀번호가 올바르지 않습니다.');
    }
  };

  return (
    <main className="adminLogin">
      <h1>하나투어<br />관리자 페이지 로그인</h1>

      <form name='로그인입력' onSubmit={handleSubmit}>
        <div className='loginFromWrap'>
          <p>
            <label htmlFor="id_txt" className="blind">아이디</label>
            <input type="text" id="id_txt" name="id_txt" placeholder="아이디" value={id} onChange={(e) => setId(e.target.value)}/>
          </p>
          <p>
            <label htmlFor="pw_txt" className="blind">비밀번호</label>
            <input type="password" id="pw_txt" name="pw_txt" placeholder="비밀번호" value={pw} onChange={(e) => setPw(e.target.value)}/>
          </p>
          <p className="auto_login">
            <input type="checkbox" id="auto_login_check" name="auto_login_check" checked={autoLogin} onChange={(e) => setAutoLogin(e.target.checked)}/>
            <label htmlFor="auto_login_check">자동 로그인하기</label>
          </p>
          <p>
            <button type="submit">LOGIN</button>
          </p>
        </div>

      </form>
    </main>
  );
}

export default AdminLogin;