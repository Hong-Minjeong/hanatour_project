import React, { useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import './css/Dropdown.css'

// 출발 지역, 어디로 떠나세요, 여행시작일 공통 열고 닫기 서식
function DropDown({ label, icon, title, isOpen, setIsOpen, type = 'float', className = '', children }) {
  const ref = useRef(null);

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
        <span className="dropdownLabel">{label}</span>
      </button>

      {isOpen && (
        <>
          <div className="dropdownDim" onClick={() => setIsOpen(false)} />
          <div className="dropdownPopup">
            {title && (
              <div className="popupHead">
                <h3>{title}</h3>
                <button type="button" className="closeBtn" aria-label="닫기" onClick={() => setIsOpen(false)}>
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            )}
            <div className="popupBody">{children}</div>
          </div>
        </>
      )}
    </div>
  );
}

export default DropDown;