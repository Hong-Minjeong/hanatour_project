import React from 'react'
import { NavLink, useLocation, useNavigate } from "react-router";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faClockRotateLeft, faUser, faHeart } from '@fortawesome/free-solid-svg-icons';

import './css/BottomNav.css';

function BottomNav({ member }) {
  const { pathname } = useLocation();
  const navigate = useNavigate(); // if (isHidden) return null 보다 위에 있어야 함

  const hidePaths = ['/bookingdone']; //주소 고정
  const isHidden =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/product/') ||   // 패키지 상세, 상품목록은 products라 걸리지 않음
    hidePaths.includes(pathname); //배열 안에 지금 주소(pathname)와 똑같은 값이 들어 있는지

  if (isHidden) return null;

  // needLogin: true -> 로그인해야 들어갈 수 있는 메뉴
  const menu = [
    { id: 1, title: '홈', path: '/', icon: faHouse },
    { id: 2, title: '최근본 상품', path: '/mypage/recent', icon: faClockRotateLeft, needLogin: true },
    { id: 3, title: '마이페이지', path: '/bookinglist', icon: faUser, end: true, needLogin: true },
    { id: 4, title: '찜', path: '/mypage/wishlist', icon: faHeart, needLogin: true },
  ];

  // 로그인이 필요한 메뉴인데 로그인 안 했으면 -> 알림 후 로그인 페이지
  const handleClick = (e, item) => {
    if (item.needLogin && !member) {
      e.preventDefault(); // 원래 이동 막기
      alert('회원 전용 메뉴입니다. 로그인해 주세요.');
      navigate('/login', { state: { from: item.path } }); // 로그인 후 누른 메뉴로 이동
    }
  };

  return (
    <div>
      <nav className="bottom_nav">
        <ul>
          {menu.map((item) => (
            <li key={item.id}>
              <NavLink to={item.path} end={item.end} onClick={(e) => handleClick(e, item)}>
                <FontAwesomeIcon icon={item.icon}></FontAwesomeIcon>
                <span>{item.title}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export default BottomNav