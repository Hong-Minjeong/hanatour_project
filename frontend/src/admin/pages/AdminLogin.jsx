import React, { useState } from 'react';
import axios from 'axios';
import '../css/AdminLogin.css';
import { useNavigate, Navigate } from 'react-router';

function AdminLogin() {
  // 아이디/비밀번호를 form 하나로 관리 (두번째 코드 방식)
  const [form, setForm] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [autoLogin, setAutoLogin] = useState(false);

  const navigate = useNavigate();

  // 이미 토큰이 있으면 로그인 화면 대신 상품 리스트로
  const isLogin =
    localStorage.getItem('adminToken') ||
    sessionStorage.getItem('adminToken');

  if (isLogin) {
    return <Navigate to="/admin/adproducts" replace />;
  }

  // 입력할 때마다 form 갱신
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:9070/admin/login', {
        username: form.username,
        password: form.password
      });

      // 자동 로그인 체크 → localStorage(브라우저 꺼도 유지)
      // 체크 안 함 → sessionStorage(탭 닫으면 로그아웃)
      const storage = autoLogin ? localStorage : sessionStorage;
      storage.setItem('adminToken', res.data.token);
      storage.setItem('adminUsername', form.username);

      navigate('/admin/adproducts');
    } catch (err) {
      setError('로그인 실패: 아이디와 비밀번호를 다시 확인하세요.');
    }
  };

  return (
    <main className="adminLogin">
      <h1>하나투어<br />관리자 페이지 로그인</h1>

      <form name="로그인입력" onSubmit={handleSubmit}>
        <div className="loginFromWrap">
          <p>
            <label htmlFor="username" className="blind">아이디</label>
            <input
              type="text" id="username" name="username" placeholder="아이디"
              value={form.username} onChange={handleChange} required
            />
          </p>
          <p>
            <label htmlFor="password" className="blind">비밀번호</label>
            <input
              type="password" id="password" name="password" placeholder="비밀번호"
              value={form.password} onChange={handleChange} required
            />
          </p>
          <p className="auto_login">
            <input
              type="checkbox" id="auto_login_check" name="auto_login_check"
              checked={autoLogin} onChange={(e) => setAutoLogin(e.target.checked)}
            />
            <label htmlFor="auto_login_check">자동 로그인하기</label>
          </p>
          {error && <p style={{ color: 'red', paddingBottom:'10px'}}>{error}</p>}
          <p>
            <button type="submit">LOGIN</button>
          </p>
        </div>
      </form>
    </main>
  );
}

export default AdminLogin;