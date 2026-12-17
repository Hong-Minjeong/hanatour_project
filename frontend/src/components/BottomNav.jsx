import React from 'react'
import { NavLink } from "react-router";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faClockRotateLeft,faUser,faHeart } from '@fortawesome/free-solid-svg-icons';

import './css/BottomNav.css';

//수정해야할 부분 - 패키지 화면 및 예약 완료, 예약내역, 찜 화면에서 안보이게하기

function BottomNav() {

    const menu = [
    { id: 1, title: '홈', path: '/', icon: faHouse },
    { id: 2, title: '최근본 상품', path: '/mypage/recent', icon: faClockRotateLeft },
    { id: 3, title: '마이페이지', path: '/mypage', icon: faUser, end: true },
    { id: 4, title: '찜', path: '/mypage/wishlist', icon: faHeart },
  ];

  return (
    <div>
      <nav className="bottom_nav">
        <ul>
          {menu.map((item)=>(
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