import React from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';


const calanderCost = [
  { id: 1, week: '화', day: 1, price: '최저가 69만원' },
  { id: 2, week: '수', day: 2, price: '80만원' },
  { id: 3, week: '목', day: 3, price: '89만원' },
  { id: 4, week: '금', day: 4, price: '89만원' },
  { id: 5, week: '토', day: 5, price: '99만원' },
  { id: 6, week: '일', day: 6, price: '99만원' },
  { id: 7, week: '월', day: 7, price: '84만원' },
  { id: 8, week: '화', day: 8, price: '89만원' },
  { id: 9, week: '수', day: 9, price: '85만원' },
  { id: 10, week: '목', day: 10, price: '89만원' },
  { id: 11, week: '금', day: 11, price: '101만원' },
  { id: 12, week: '토', day: 12, price: '99만원' },
  { id: 13, week: '일', day: 13, price: '80만원' },
  { id: 14, week: '월', day: 14, price: '80만원' },
]

function DepartureCalendar() {
  return (
    <>
      <div className='calenderBottom'>
        <button type="button" aria-label="이전">
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>

        <ul>
          {calanderCost.map((day) => {
            const isWeekend = day.week === '토' || day.week === '일';
            return (
              <li
                key={day.id}
                className={`${isWeekend ? 'weekend' : ''} ${day.day === 1 ? 'active' : ''} ${day.price.includes('최저가') ? 'lowest' : ''}`}
              >
                <p className='week'>{day.week}</p>
                <p className='day'><span>{day.day}</span></p>
                <p className='price'>{day.price}</p>
              </li>
            );
          })}
        </ul>

        <button type="button" aria-label="다음">
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>
      {/* 고정 달력 */}


    </>
  )
}

export default DepartureCalendar