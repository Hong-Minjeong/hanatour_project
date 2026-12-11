import { useEffect } from 'react';
import { useLocation } from 'react-router';

// 링크 이동시 최상단 이동

function ScrollToTop() {
    // 현재 주소 (예: /products/osaka)
  const { pathname } = useLocation(); 

  useEffect(() => {
    window.scrollTo(0, 0); 
  }, [pathname]);

  return null; 
  // 화면에는 아무것도 안 그림
}

export default ScrollToTop;