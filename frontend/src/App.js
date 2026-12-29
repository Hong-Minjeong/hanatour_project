import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router';
import "@fortawesome/fontawesome-free/css/all.min.css";
import './layout/css/Reset.css'; //초기화
import './layout/css/App.css'; //공통
import './layout/css/common.css';

import ScrollToTop from './layout/ScrollToTop'; //링크 이동시 최상단으로 이동

//헤더, 푸터 콤포넌트
import Header from './layout/Header';
import Footer from './layout/Footer';
import Main from './pages/Main';
// 태블릿, 모바일 용 하단 고정
import PCQuickMenu from './layout/PCQuickMenu.jsx';
import BottomNav from './layout/BottomNav.jsx';

// 페이지
import Join from './pages/Join';
import TermsAgreement from './pages/TermsAgreement';
import Login from './pages/Login';
import International from './pages/International';
import ProductList from './pages/ProductList';
import BookingList from './pages/BookingList';
import MemberInfo from './pages/MemberInfo';
import BookingDone from './pages/BookingDone';
import WishList from './pages/WishList';
import ProductDetail from './pages/ProductDetail';
import ProductCompare from './pages/ProductCompare';


// 관리자
import Admin from './admin/Admin';

function Layout() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  // 토큰 안의 exp(만료시간)를 꺼내서 아직 유효한지 확인
  const isTokenValid = (token) => {
    try {
      const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(atob(base64));
      return payload.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  };

  // 로그인 회원 state (새로고침해도 localStorage에서 복구)
  const [member, setMember] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("loginMember") || "null");
    const token = localStorage.getItem("token") || saved?.token;

    if (!saved || !token || !isTokenValid(token)) {
      localStorage.removeItem("loginMember");
      localStorage.removeItem("token");
      return null;           // 만료됐으면 처음부터 로그아웃 상태로
    }
    return saved;
  });

  // 로그아웃 함수
  const handleLogout = () => {
    localStorage.removeItem("loginMember");
    localStorage.removeItem("token");
    localStorage.removeItem("accessToken");
    setMember(null);
  };




  return (
    <>
      <ScrollToTop />
      {!isAdmin && <Header member={member} onLogout={handleLogout} />}
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/international" element={<International />} />
        <Route path="/products/:city" element={<ProductList />} />
        <Route path="/product/:productId" element={<ProductDetail />} />
        <Route path="/mypage/wishlist" element={<WishList />} />
        <Route path="/mypage/recent" element={<WishList />} />
        <Route path="/bookinglist" element={<BookingList />} />
        <Route path="/bookingdone" element={<BookingDone />} />
        <Route path="/login" element={<Login setMember={setMember} />} />
        <Route path="/join" element={<Join />} />
        <Route path="/join/TermsAgreement" element={<TermsAgreement />} />
        <Route path="/memberinfo" element={<MemberInfo />} />
        <Route path="/wishlist" element={<WishList />} />
        <Route path="/productcompare" element={<ProductCompare />} />

        {/* 관리자*/}
        <Route path="/admin/*" element={<Admin />} />

        <Route path="*" element={<Main />} />
      </Routes>
      {!isAdmin && <Footer />}
      {!isAdmin && <PCQuickMenu member={member} />}

      <BottomNav member={member} />
    </>
  );
}

function App() {
  return (
    <BrowserRouter basename={process.env.PUBLIC_URL}> 
      <Layout />
    </BrowserRouter>
  );
}

export default App;