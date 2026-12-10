import React, { useEffect, useRef } from 'react';
import './css/Dropdown.css'

// 출발 지역, 어디로 떠나세요, 여행시작일 공통 열고 닫기 서식
function DropDown({ label, icon, isOpen, setIsOpen, type = 'float', className = '', children }) {
  const ref = useRef(null);

  // 바깥 클릭하면 닫기
  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [setIsOpen]);

  return (
    <div className={`dropdown ${type} ${isOpen ? 'open' : ''} ${className}`} ref={ref}>
      <button
        type="button"
        className="dropdownBtn"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        {icon}
        {label}
      </button>
      {isOpen && <div className="dropdownPopup">{children}</div>}
    </div>
  );
}

export default DropDown;