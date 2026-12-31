import React, { useState } from 'react'
// 로고, 검색창, 로그인, 회원가입, 상단 서브, PC 네비게이션)
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useNavigate } from 'react-router';
import { gnbMenu } from '..//data/menuData';
import { faMagnifyingGlass, faBars } from '@fortawesome/free-solid-svg-icons';

import Gnb from './Gnb';
import '../layout/css/Header.css'

function Header({ member, onLogout }) {
  const [isNavOpen, setIsNavOpen] = useState(false); // 모바일 nav 열림
  const [activeId, setActiveId] = useState(1); //활성화중인 탭(기본 해외여행)
  const activeMenu = gnbMenu.find((menu) => menu.id === activeId); //선택한 메뉴의 id를 찾아 활성화중인 탭으로 하고, 아래 목록 출력용
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    onLogout(); // removeItem + setMember(null)은 App에서 처리
    setIsNavOpen(false); // 모바일 메뉴 닫기
    navigate("/");
  };

  // 이동하지 않고 모바일 메뉴만 닫기 (아직 페이지가 없는 메뉴용)
  const handleCloseOnly = (e) => {
    e.preventDefault(); // 메인으로 이동하는 것 막기
    setIsNavOpen(false);
  };

  return (
    <>
      <header>
        <div className='header_pc_wrap'>
          {/* 헤더 상단 - 작은글씨 ~ 로고, 검색창 */}
          <div className="header_top">
            {/* 로그인, 회원가입... */}
            <ul className="util">
              {/* 삼항조건 연산자 */}
              {/* 조건식 ? 참인값:거짓값*/}

              {/* {utilMenu.map((item) => (
                <li key={item.id}><Link to={item.path}>{item.title}</Link></li>
              ))} */}

              {member ?
                <>
                  <li><Link to='/' onClick={handleLogout}>로그아웃</Link></li>
                  <li><Link to='/'>고객센터</Link></li>
                </> :
                <>
                  <li><Link to='/login'>로그인</Link></li>
                  <li><Link to='/join'>회원가입</Link></li>
                  <li><Link to='/'>고객센터</Link></li>
                </>}
            </ul>

            <div>
              {/* 로고 */}
              <h1 className="logo">
                <Link to="/">
                  <img src={`${process.env.PUBLIC_URL}/images/header/logo_pc.png`} alt='하나투어 메인로고' className='logo_pc'></img>
                </Link>
              </h1>

              {/* 검색창 */}
              <div className='search_box'>
                <input type="text" placeholder="어디로 떠나실건가요?"></input>
                <button type="button" aria-label="검색">
                  <FontAwesomeIcon icon={faMagnifyingGlass} />
                </button>
              </div>
            </div>

          </div>
          {/* 하단 네비 */}
          <Gnb member={member} />
        </div>

        {/* 태블릿, 모바일 - 헤더 */}
        <div className="m_top">
          <h1 className="m_logo">
            <Link to="/">
              <img src={`${process.env.PUBLIC_URL}/images/header/logo_tm.png`} alt="하나투어" />
            </Link>
          </h1>
          <button type="button" className="btn_toggle" aria-label="메뉴 열기" onClick={() => setIsNavOpen(true)}>
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>

        {/* 태블릿, 모바일 - 네비게이션 열고 닫힘 부분 */}
        <nav className={isNavOpen ? 'm_nav on' : 'm_nav'}>
          <div className="m_nav_top">
            <div className="search_box">
              <input type="text" placeholder="어디로 떠나실건가요?" />
              <button type="button" aria-label="검색"><FontAwesomeIcon icon={faMagnifyingGlass} /></button>
            </div>
            <button type="button" className="btn_close" onClick={() => setIsNavOpen(false)}>
              <span className="blind">닫기</span>
            </button>
          </div>

          <ul className='m_depth1'>
            {gnbMenu.map(function (menu) {
              return <li key={menu.id} className={menu.id === activeId ? 'active' : ''}>
                <button type='button' onClick={() => setActiveId(menu.id)}>{menu.title}</button>
              </li>
            })}
          </ul>
          <ul className='m_depth2'>
            {activeMenu.sub.map(function (item) {
              return <li key={item.id}>
                <Link to={item.path} onClick={() => setIsNavOpen(false)}>{item.title}</Link>
              </li>
            })}
          </ul>

          {/* 1번일때 배너 추가 */}
          {activeId === 1 && (
            <div className='m_nav_banner'>
              <img src={`${process.env.PUBLIC_URL}/images/header/tm_nav_banner.jpg`} alt="광고 배너" />
            </div>
          )}

          <ul className='m_nav_bottom'>
            {member ? (
              <li><Link to="/" onClick={handleLogout}>로그아웃</Link></li>
            ) : (
              <>
                <li><Link to="/login" onClick={() => setIsNavOpen(false)}>로그인</Link></li>
                <li><Link to="/join" onClick={() => setIsNavOpen(false)}>회원가입</Link></li>
              </>
            )}
            <li><Link to="/" onClick={handleCloseOnly}>고객센터</Link></li>
            <li><Link to="/" onClick={handleCloseOnly}>자주묻는 질문</Link></li>
            <li><Link to="/" onClick={handleCloseOnly}>공지사항</Link></li>
          </ul>

        </nav>
      </header>
    </>
  )
}

export default Header