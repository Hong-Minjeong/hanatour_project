import DepartureCalendar from "./DepartureCalendar"
import DepartureItem from "./DepartureItem"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import React from 'react'

function DeparturePage({ departures,pkg  }) {
  return (
    <>
      <article className="departureArea">
        <div className="calenderArea">
          <div className="calenderTop">
            <button type="button">
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <span>2026년 12월</span>
            <button type="button">
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
          <DepartureCalendar />
        </div>

        <div className="depList">
          <span>총 {departures.length}개</span>
          <ul>
            <li>예약 상태</li>
            <li>
              <select name="" id="">
                <option value="낮은가격순">낮은가격순</option>
                <option value="출발확정순">출발확정순</option>
                <option value="출발시간 빠른순">출발시간 빠른순</option>
                <option value="출발시간 늦은순">출발시간 늦은순</option>
                <option value="높은가격순">높은가격순</option>
              </select>
            </li>
          </ul>
        </div>  
        <DepartureItem departures={departures} pkg={pkg} />
      </article>
    </>
  )
}

export default DeparturePage