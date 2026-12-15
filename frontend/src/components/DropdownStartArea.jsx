import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';

// 출발 지역
const startAreas = ['전체', '인천/김포', '부산', '대구', '청주', '제주', '양양'];

function DropdownStartArea({ value, onConfirm }) {
  const [temp, setTemp] = useState(value); // 고르는 중인 값 (아직 확정 전)

  return (
    <div className="startArea">
      <fieldset>
        <legend className="blind">출발지 선택</legend>
        <ul>
          {startAreas.map((area) => (
            <li key={area} className={temp === area ? 'selected' : ''}>
              <label>
                <input
                  type="radio"
                  name="startArea"
                  value={area}
                  checked={temp === area}
                  onChange={() => setTemp(area)}
                />
                <span>{area}</span>
                {temp === area && <FontAwesomeIcon icon={faCheck} className="checkIcon" />}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <button type="button" className="confirmBtn" onClick={() => onConfirm(temp)}>
        선택완료
      </button>
    </div>
  );
}

export default DropdownStartArea;