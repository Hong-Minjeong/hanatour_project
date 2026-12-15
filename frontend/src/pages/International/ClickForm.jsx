import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faCalendarCheck } from '@fortawesome/free-regular-svg-icons';

import { useNavigate } from 'react-router';

import DropDown from '../../components/DropDown';
import DropdownStartArea from '../../components/DropdownStartArea';
import DropdownCity from '../../components/DropdownCity';
import DropdownCalander from '../../components/DropdownCalander';


function ClickForm({ className = '' }) {
  const [startArea, setStartArea] = useState('전체');     // 확정된 출발지
  const [isStartOpen, setIsStartOpen] = useState(false);  // 열림 상태

  const [city, setCity] = useState(null);// 고른 도시 { id, name }
  const [isCityOpen, setIsCityOpen] = useState(false);

  const [dateText, setDateText] = useState('');
  const [isDateOpen, setIsDateOpen] = useState(false);

  const navigate = useNavigate();

  const handleSearch = () => {
    if (!city) {
      alert('여행지를 선택해 주세요.');
      return;
    }
    navigate(`/products/osaka`);
    // 나중에 다른 지역도 추가되면: /products/${city.id}
  };

  return (
    <article className={`clickInputForm ${className}`}>
      <div className="clickInputFormInner">
        <div className="clickInfoList">
          <DropDown
            title="도착 도시" label={city ? city.name : '어디로 떠나세요?'}
            isOpen={isCityOpen}
            setIsOpen={setIsCityOpen}
            type="float"
            className="clickInfo where"
          >
            <DropdownCity
              onSelect={(c) => {
                setCity(c);           // 1. 도시 확정
                setIsCityOpen(false); // 2. 바로 닫기
              }}
            />
          </DropDown>

          {/* 출발지: div를 Dropdown으로 교체 */}
          <DropDown
            title="출발 도시"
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

          <DropDown
            title="날짜 선택"
            label={dateText || '여행시작일 선택'}
            icon={<FontAwesomeIcon icon={faCalendarCheck} />}
            isOpen={isDateOpen}
            setIsOpen={setIsDateOpen}
            type="float"
            className="clickInfo date"
          >
            <DropdownCalander
              onConfirm={(text) => {
                setDateText(text);
                setIsDateOpen(false);
              }}
            />
          </DropDown>

          <button type="button" onClick={handleSearch}>검색</button>
        </div>
      </div>
    </article>
  );
}

export default ClickForm;