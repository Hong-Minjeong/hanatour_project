import React from 'react';
import { createPortal } from 'react-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleCheck, faXmark } from '@fortawesome/free-solid-svg-icons';

// 찜 버튼 클릭했을때 뜨는 팝업


function WishPopup({ onClose }) {
  return createPortal(
    <div className="wishPopup" role="status">
      <FontAwesomeIcon icon={faCircleCheck} className="checkIcon" />
      <p>찜한 상품을<br />비교해 드려요!</p>

      <button type="button" className="closeBtn" aria-label="닫기" onClick={onClose}>
        <FontAwesomeIcon icon={faXmark} />
      </button>
      {/* 찜 페이지 완성되면 Link로 교체 */}
      <button type="button" className="goBtn">바로가기</button>
    </div>,
    document.body
  );
}

export default WishPopup