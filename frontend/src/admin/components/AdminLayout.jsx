import React from 'react';
import { NavLink, Outlet, useNavigate,Link } from 'react-router';
import '../css/AdminLayout.css';

function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 로그인 정보를 지우는 코드는 나중에 추가
    navigate('/admin/login');
  };

  return (
    <div className="admin_wrap">
      <header className="admin_header">
        <h1><Link to='/admin/products'>ADMINISTRATOR</Link></h1>
        <button type="button" onClick={handleLogout}>로그아웃</button>
      </header>

      <div className="admin_body">
        <aside>
          <nav className="admin_nav">
            <NavLink to="/admin/products">상품 리스트</NavLink>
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