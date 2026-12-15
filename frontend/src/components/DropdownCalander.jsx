import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft, faAngleRight } from '@fortawesome/free-solid-svg-icons';

// 여행 시작일 선택
const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

// 달력 데이터: 한 줄 = 한 주, null = 빈칸
const calendars = [
  {
    year: 2026,
    month: 12,
    weeks: [
      [null, null, 1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10, 11, 12],
      [13, 14, 15, 16, 17, 18, 19],
      [20, 21, 22, 23, 24, 25, 26],
      [27, 28, 29, 30, 31, null, null],
    ],
  },
  {
    year: 2027,
    month: 1,
    weeks: [
      [null, null, null, null, null, 1, 2],
      [3, 4, 5, 6, 7, 8, 9],
      [10, 11, 12, 13, 14, 15, 16],
      [17, 18, 19, 20, 21, 22, 23],
      [24, 25, 26, 27, 28, 29, 30],
      [31, null, null, null, null, null, null],
    ],
  },
];

// 날짜를 '2026.12.01(화)' 글자로 만들기
const toText = (year, month, day, dayIdx) =>
  `${year}.${String(month).padStart(2, '0')}.${String(day).padStart(2, '0')}(${dayNames[dayIdx]})`;

function DropdownCalander({ onConfirm }) {
  const [start, setStart] = useState(null); // 시작일
  const [end, setEnd] = useState(null);     // 종료일

  // 처음 누르면 시작일, 다음에 누르면 종료일
  const handleClick = (text) => {
    if (!start || end) {
      setStart(text);
      setEnd(null);
    } else if (text < start) {
      setStart(text);
    } else {
      setEnd(text);
    }
  };

  // 칸에 붙일 클래스
  const getClass = (text) => {
    if (text === start || text === end) return 'selected';
    if (start && end && text > start && text < end) return 'inRange';
    return '';
  };

  const resultText = start ? `${start} - ${end || start}` : '';

  return (
    <div className="dateArea">
      <div className="calendarWrap">
        {calendars.map((cal, idx) => (
          <div className="calendarMonth" key={cal.month}>
            <div className="monthHead">
              {idx === 0 && (
                <button type="button" className="arrow prev" aria-label="이전 달" disabled>
                  <FontAwesomeIcon icon={faAngleLeft} />
                </button>
              )}
              <h3>{cal.year}년 {cal.month}월</h3>
              <button type="button" className="monthAll">월전체</button>
              {idx === calendars.length - 1 && (
                <button type="button" className="arrow next" aria-label="다음 달" disabled>
                  <FontAwesomeIcon icon={faAngleRight} />
                </button>
              )}
            </div>

            <table>
              <thead>
                <tr>
                  {dayNames.map((d) => (
                    <th key={d}>{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cal.weeks.map((week, wIdx) => (
                  <tr key={wIdx}>
                    {week.map((day, dayIdx) => {
                      if (!day) return <td key={dayIdx}></td>; // 빈칸

                      const text = toText(cal.year, cal.month, day, dayIdx);
                      return (
                        <td key={dayIdx} className={getClass(text)}>
                          <button type="button" onClick={() => handleClick(text)}>
                            {day}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      <div className="calendarFoot">
        <dl>
          <dt>여행 시작일</dt>
          <dd>{resultText || '날짜를 선택하세요'}</dd>
        </dl>
        <button
          type="button"
          className="confirmBtn"
          disabled={!start}
          onClick={() => onConfirm(resultText)}
        >
          선택완료
        </button>
      </div>
    </div>
  );
}

export default DropdownCalander;