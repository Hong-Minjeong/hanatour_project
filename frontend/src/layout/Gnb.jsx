// PC 1뎁스 + 호버 드롭다운 및 전체 패널
// 왼쪽	전체메뉴 버튼 + 메인 메뉴
//패널 펼침과 메인메뉴는 함수 따로 (아마도)
//맨 오른쪽 아이콘 메뉴 3개

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons';
import { Link, useLocation, useNavigate } from 'react-router';
import React, { useState, useEffect } from 'react'

import '../layout/css/Header.css';
import { gnbMenu, iconMenuPC } from '../data/menuData';

function Gnb({ member }) {
  // 전체 메뉴 버튼 눌렀는지 확인
  const [isAllOpen, setIsAllOpen] = useState(false);

  const nickname = member?.nickname || member?.name;

  // 마이메뉴 호버 변경 할지 체크하는 함수, 로그인했는지 체크해서 t/f 변경
  const isLoggedIn = !!member;

  //현재 주소 정보
  const location = useLocation();

  const navigate = useNavigate();


  // 아이콘 메뉴 클릭 시 로그인 체크
  const handleIconClick = (e,item) => {
    if (!isLoggedIn) {
      e.preventDefault(); 
      alert('회원 전용 메뉴입니다. 로그인해 주세요.');
      navigate('/login', { state: { from: item.path } });
    }
    // 로그인 상태면 Link가 원래 주소로 이동
  };

  // 주소(pathname)가 바뀔 때마다 전체메뉴 닫기
  useEffect(() => {
    setIsAllOpen(false);
  }, [location.pathname]);

  return (
    <>
      <nav id='gnb_pc' className={isAllOpen ? 'gnb_pc all_open' : 'gnb_pc'}>
        <div className='header_pc'>
          <button type='button' className='btn_all' onClick={() => setIsAllOpen(!isAllOpen)} >
            <FontAwesomeIcon icon={faBars} />
            <span>전체메뉴</span>
          </button>

          {/* 1뎁스 - 해외여행 ~ 혜택 */}
          <ul className="depth1_pc">
            {gnbMenu.map((menu) => (
              <li key={menu.id}>
                <Link to={menu.path}>{menu.title}</Link>

                {/* 서브 출력(은 css로 조정) */}
                {menu.sub.length > 0 && (
                  <ul className="depth2">
                    {menu.sub.map((item) => (
                      <li key={item.id} >
                        <Link to={item.path} onClick={() => setIsAllOpen(false)}>{item.title}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* 마이페이지, 찜 */}
          <ul className="icon_menu">
            {iconMenuPC.map((menu) => (
              <li key={menu.id} className={menu.id === 1 ? 'my_menu' : ''}>
                {/* 로그인 했으면 -> 원래 페이지 / 아니면 알림 후 로그인 페이지 */}
                <Link
                  to={menu.title === "찜" ? "/wishlist" : menu.path}
                  onClick={(e) => handleIconClick(e, menu)}
                >
                  <FontAwesomeIcon icon={menu.icon} />
                  <span>{menu.title}</span>
                </Link>


                {menu.id === 1 && (
                  // 마이메뉴 호버했을때, 로그인 전, 로그인 후
                  <div className='my_hover_drop'>
                    {isLoggedIn ? (
                      // 로그인 했을때 보이는 호버 메뉴, 000님에는 추후 로그인 유저의 name값을 받아오도록 수정.
                      <>
                        <p className="drop_title">{nickname}님, 반갑습니다.</p>
                        <div className="drop_body">
                          <ul>
                            <li><Link to="/bookinglist">예약내역</Link></li>
                            <li><Link to="/wishlist">찜</Link></li>
                          </ul>
                          <ul>
                            <li><Link to="/mypage">쿠폰(0)</Link></li>
                            <li><Link to="/mypage">상품권(0)</Link></li>
                            <li><Link to="/mypage">기프트카드(0)</Link></li>
                            <li><Link to="/mypage">마일리지 0</Link></li>
                          </ul>
                          <ul>
                            <li><Link to="/bookinglist">마이페이지</Link></li>
                            <li><Link to="/mypage">참여내역</Link></li>
                            <li><Link to="/mypage">1:1문의하기</Link></li>
                            <li><Link to="/mypage">개인정보수정</Link></li>
                          </ul>
                        </div>
                      </>
                    ) : (
                      // 로그인 안했을때 보이는 호버 메뉴
                      <>
                        <p className='drop_title'>마이메뉴는 <br />회원 전용 메뉴입니다.</p>
                        <div className="drop_body">
                          <Link to="/login" className="btn_login">로그인</Link>
                          <Link to="/join" className="btn_join">회원가입</Link>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* 전체메뉴 패널 */}
        {isAllOpen && (
          <div className="all_menu">
            <div className='all_menu_wrap'>
              {gnbMenu.map((menu) => (
                <ul key={menu.id}>
                  <li>{menu.title}</li>
                  {menu.sub.map((item) => (
                    <li key={item.id}><Link to={item.path}>{item.title}</Link></li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        )}

      </nav>

    </>
  )
}

export default Gnb