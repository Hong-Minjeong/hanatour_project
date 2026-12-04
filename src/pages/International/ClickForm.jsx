import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faBars } from '@fortawesome/free-solid-svg-icons';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faCalendarCheck } from '@fortawesome/free-regular-svg-icons';

function ClickForm(className='') {
  return (
    <>
      <article className="clickInputForm">
          <div className="clickInputFormInner">
            <div className="clickInfoList">
              <div className="where">
                <span>어디로 떠나세요?</span>
              </div>
              <div className="start">
                <FontAwesomeIcon icon={faLocationDot} />
                <span>출발지 선택</span>
              </div>
              <div className="date">
                <FontAwesomeIcon icon={faCalendarCheck} />
                <span>여행시작일 선택</span>
              </div>
              <button type="submit">검색</button>
            </div>
          </div>
        </article>
    </>
  )
}

export default ClickForm