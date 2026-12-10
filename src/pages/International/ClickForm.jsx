import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faCalendarCheck } from '@fortawesome/free-regular-svg-icons';

import DropDown from '../../components/DropDown';
import DropdownStartArea from '../../components/DropdownStartArea';

function ClickForm({ className = '' }) {
  const [startArea, setStartArea] = useState('전체');     // 확정된 출발지
  const [isStartOpen, setIsStartOpen] = useState(false);  // 열림 상태

  return (
    <article className={`clickInputForm ${className}`}>
      <div className="clickInputFormInner">
        <div className="clickInfoList">
          <div className="clickInfo where">
            <span>어디로 떠나세요?</span>
          </div>

          {/* 출발지: div를 Dropdown으로 교체 */}
          <DropDown
            label={startArea === '전체' ? '출발지 선택' : `${startArea} 출발`}
            icon={<FontAwesomeIcon icon={faLocationDot} />}
            isOpen={isStartOpen}
            setIsOpen={setIsStartOpen}
            type="attached"
            className="clickInfo start"
          >
            <DropdownStartArea
              value={startArea}
              onConfirm={(area) => {
                setStartArea(area);
                setIsStartOpen(false);
              }}
            />
          </DropDown>

          <div className="clickInfo date">
            <FontAwesomeIcon icon={faCalendarCheck} />
            <span>여행시작일 선택</span>
          </div>
          <button type="submit">검색</button>
        </div>
      </div>
    </article>
  );
}

export default ClickForm;