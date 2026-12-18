import React from 'react';
import { NavLink, Outlet, useNavigate, Link, Navigate } from 'react-router';
import '../css/AdminLayout.css';

function AdminLayout() {
  const navigate = useNavigate();

  // 로컬에 저장되어있거나, 아니면 세션에 저장되어있으면 지금 화면, 아니면 로그아웃 화면으로 돌려보내기
  const isLogin =
  localStorage.getItem('adminToken') ||
  sessionStorage.getItem('adminToken');

  if (!isLogin) {
    return <Navigate to="/admin/login" replace />;
  }

  // 로그아웃 버튼을 눌렀을때 두 저장소에서 로그인 정보를 지우고 로그인 화면으로 전환
  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUsername');
    sessionStorage.removeItem('adminToken');
    sessionStorage.removeItem('adminUsername');
    navigate('/admin/login');
  };

  return (
    <div className="admin_wrap">
      <header className="admin_header">
        <h1><Link to='/admin/adproducts'>ADMINISTRATOR</Link></h1>
        <button type="button" onClick={handleLogout}>로그아웃</button>
      </header>

      <div className="admin_body">
        <aside>
          <nav className="admin_nav">
            <NavLink to="/admin/adproducts">상품 리스트</NavLink>
            <NavLink to="/admin/orders">주문내역</NavLink>
            <NavLink to="/admin/members">회원관리</NavLink>
            <NavLink to="/admin/notices">공지사항</NavLink>
          </nav>
        </aside>


        <main className="admin_content">
          <Outlet />   {/* 여기에 상품 리스트, 주문내역 등이 들어감 */}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;