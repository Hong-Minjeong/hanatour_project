import { useEffect, useState } from 'react';
import './css/PCQuickMenu.css'
import {Link} from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons';

function PCQuickMenu() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    window.addEventListener('scroll', onScroll); // 스크롤할때마다 onScroll실행
    return () => window.removeEventListener('scroll', onScroll); //안 지우면 컴포넌트가 없어진 뒤에도 스크롤 감지가 계속 남아 있어서 화면에서 사라질때 등록한 이벤트를 지움
  }, []);


  const onScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  return (
    <aside className={`quickMenu ${show ? 'on' : ''}`}>
      <button type='button' className='btn_top ' onClick={onScrollTop}> 
        <FontAwesomeIcon icon={faArrowUp} /> 
        <span>TOP</span>
      </button>
      <div><Link to="/mypage/wishlist" className="btn_recent">최근 본 상품</Link></div>
    </aside>
  )
}

export default PCQuickMenu