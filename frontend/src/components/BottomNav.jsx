import React from 'react'
import { Link } from "react-router";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faClockRotateLeft,faUser,faHeart } from '@fortawesome/free-solid-svg-icons';

function BottomNav() {

    const menu = [
    { id: 1, title: '홈', path: '/', icon: 'faHouse' },
    { id: 2, title: '최근본 상품', path: '/recent', icon: 'faClockRotateLeft' },
    { id: 3, title: '마이페이지', path: '/mypage', icon: 'faUser' },
    { id: 4, title: '찜', path: '/wishlist', icon: 'faHeart' },
  ];

  return (
    <div>
      <nav className="bottom_nav">
        <ul>
          
        </ul>
      </nav>
    </div>
  )
}

export default BottomNav