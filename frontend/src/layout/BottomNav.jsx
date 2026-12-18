import React from 'react'
import { NavLink, useLocation } from "react-router";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faClockRotateLeft, faUser, faHeart } from '@fortawesome/free-solid-svg-icons';

import './css/BottomNav.css';

function BottomNav() {
  const { pathname } = useLocation();

  const hidePaths = ['/bookingdone']; //주소 고정
  const isHidden =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/product/') ||   // 패키지 상세, 상품목록은 products라 걸리지 않음
    hidePaths.includes(pathname); //배열 안에 지금 주소(pathname)와 똑같은 값이 들어 있는지

  if (isHidden) return null;

  const menu = [
    { id: 1, title: '홈', path: '/', icon: faHouse },
    { id: 2, title: '최근본 상품', path: '/mypage/recent', icon: faClockRotateLeft },
    { id: 3, title: '마이페이지', path: '/bookinglist', icon: faUser, end: true },
    { id: 4, title: '찜', path: '/mypage/wishlist', icon: faHeart },
  ];

  return (
    <div>
      <nav className="bottom_nav">
        <ul>
          {menu.map((item) => (
            <li key={item.id}>
              <NavLink to={item.path} end={item.end}>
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