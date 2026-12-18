import React from 'react'
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faSliders } from '@fortawesome/free-solid-svg-icons';

// 필터 내용
const filterList = [
  { id: 1, title: '출발 시간대', options: ['07~11시', '11~14시', '14~16시', '16~20시'] },
  { id: 2, title: '출발요일', options: ['월', '화', '수', '목', '금', '토', '일'] },
  { id: 3, title: '여행기간', options: ['1일 이내', '3일', '4일', '7일'] },
  { id: 4, title: '여행예산', options: ['11~127만원', '127~207만원', '207~292만원', '292~1020만원'] },
  { id: 5, title: '상품평점', options: ['4.5+ 최고', '4.0+ 최고', '3.5+ 좋음', '3.0+ 보통', '3.0 미만'] },
];

// 지금 버튼 누르면 다 눌리게 설정했음 (수정시 나중에 수정)

function FilterSide() {
  const [openIds, setOpenIds] = useState([1, 2, 3, 4, 5]);
  const [selected, setSelected] = useState({});

  const selectOption = (id, option) => {
    const current = selected[id] || [];
    setSelected({
      ...selected,
      [id]: current.includes(option)
        ? current.filter((v) => v !== option)
        : [...current, option],
    })
  }
  const toggle = (id) => {
    setOpenIds(
      openIds.includes(id) //지금 열려있는지
        ? openIds.filter((v) => v !== id) // 열려 있으면 위 목록에서 빼기
        : [...openIds, id] // 닫혀 있으면 넣어서 열기
    );
  };

  return (
    <>
      {/* 필터 목록 */}
      <section className='productFilter'>
        <h3>필터</h3>

        {/* 태블릿·모바일 전용 필터 버튼 */}
        <button type="button" className="filterChip">
          <FontAwesomeIcon icon={faSliders} />
          필터
        </button>
        <ul>
          {filterList.map((group) => {
            const isOpen = openIds.includes(group.id); // 지금 이 그룹의 id가 열린 openIds 목록에 있는지 확인
            return (
              <li key={group.id} className={isOpen ? 'on' : ''}>
                <button type="button" className="group_title" onClick={() => toggle(group.id)}>
                  {group.title}
                  <FontAwesomeIcon icon={faChevronDown} className="arrow" />
                </button>

                {/* 제목 버튼을 눌러 열면 ul을 추가. 이 ul에는 내부에 세부항목 버튼들이 있음 */}
                {isOpen && (
                  <ul className="option_list">
                    {group.options.map((option) => {

                      const isActive = (selected[group.id] || []).includes(option);
                      return (
                        <li key={option}>
                          <button
                            type="button"
                            className={isActive ? 'active' : ''}
                            onClick={() => selectOption(group.id, option)}>
                            {option}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  )
}

export default FilterSide