import React, { useState } from 'react'
// 로고, 검색창, 로그인, 회원가입, 상단 서브, PC 네비게이션)
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from 'react-router';
import { utilMenu, gnbMenu } from '..//data/menuData';
import { faMagnifyingGlass, faBars, faX } from '@fortawesome/free-solid-svg-icons';

import Gnb from './Gnb';
import '../layout/css/Header.css'

//링크 이동

// 수정 필요한거 
// 모바일 태블릿 서브페이지 상단(뒤로가기 화살표, 제목영역)

//플로트 (display none과 block으로 제어)
//PC - 최근본상품+탑
//모바일 태블릿 - 탑버튼 + 최근본상품,예약내용,찜

function Header() {
  const [isNavOpen, setIsNavOpen] = useState(false); // 모바일 nav 열림
  const [activeId, setActiveId] = useState(1); //활성화중인 탭(기본 해외여행)
  const activeMenu = gnbMenu.find((menu) => menu.id === activeId); //선택한 메뉴의 id를 찾아 활성화중인 탭으로 하고, 아래 목록 출력용

  return (
    <>
      <header>
        <div className='header_pc_wrap'>
          <div className="header_top">
            {/* 로그인, 회원가입... */}
            <ul className="util">
              {utilMenu.map((item) => (
                <li key={item.id}><Link to={item.path}>{item.title}</Link></li>
              ))}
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
                <button type="button">
                  <FontAwesomeIcon icon={faMagnifyingGlass} />
                </button>
              </div>
            </div>

          </div>
          {/* 하단 네비 */}
          <Gnb />
        </div>

        {/* 모바일 헤더 */}
        <div className="m_top">
          <h1 className="m_logo">
            <Link to="/">
              <img src={`${process.env.PUBLIC_URL}/images/header/logo_tm.png`} alt="하나투어" />
            </Link>
          </h1>
          <button type="button" className="btn_toggle" onClick={() => setIsNavOpen(true)}>
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>

        {/* 네비게이션 열렸다가 닫혔다가 부분 */}
        <nav className={isNavOpen ? 'm_nav on' : 'm_nav'}>
          <div className="m_nav_top">
            <div className="search_box">
              <input type="text" placeholder="어디로 떠나실건가요?" />
              <button type="button"><FontAwesomeIcon icon={faMagnifyingGlass} /></button>
            </div>
            <button type="button" className="btn_close" onClick={() => setIsNavOpen(false)}>
              <FontAwesomeIcon icon={faX} />
            </button>
          </div>

          <ul className='m_depth1'>
            {gnbMenu.map(function(menu){
              return <li key={menu.id} className={menu.id === activeId ? 'active':''}>
                <button type='button' onClick={()=>setActiveId(menu.id)}>{menu.title}</button>
              </li>
            })}
          </ul>
          <ul className='m_depth2'>
            {activeMenu.sub.map(function(item){
              return <li key={item.id}>
                <Link to={item.path} onClick={()=> setIsNavOpen(false)}>{item.title}</Link>
              </li>
            })}
          </ul>

            {/* 1번일때 배너 추가 */}
            {activeId === 1 &&(
              <div className='m_nav_banner'>
                <img src={`${process.env.PUBLIC_URL}/images/header/tm_nav_banner.jpg`} alt="광고 배너" />
              </div>
            )}

          <ul className='m_nav_bottom'>
            <li><Link to="/">고객센터</Link></li>
            <li><Link to="/">자주묻는 질문</Link></li>
            <li><Link to="/">공지사항</Link></li>
          </ul>

        </nav>

      </header>
    </>
  )
}

export default Header