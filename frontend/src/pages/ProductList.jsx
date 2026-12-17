import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router';
import FilterSide from '../pages/ProductList/FilterSide'

import PackageItem from './ProductList/PackageItem'
import '../pages/css/ProductList.css'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faCalendarCheck } from '@fortawesome/free-regular-svg-icons';

import DropDown from '../components/DropDown';
import DropdownStartArea from '../components/DropdownStartArea';
import DropdownCalander from '../components/DropdownCalander';

import { packageList } from "../data/products";
import axios from 'axios';

// 파라미터로 받아온 도시 이름 한글 변환용
const cityNames = {
  osaka: '오사카',
  tokyo: '도쿄',
  fukuoka: '후쿠오카',
  bangkok: '방콕',
};

// LIST -> ITEM -> DEPARTURE_PAGE -> DEPARTURE_ITEM, DEPARTURE_CALENDER 순으로 들어갑니다. 최상위 페이지가 현재 LIST.jsx 파일입니다.

// 상품 목록 페이지
function ProductList() {

  // 출발지·날짜 (이 페이지 전용 state)
  const [startArea, setStartArea] = useState('전체');
  const [isStartOpen, setIsStartOpen] = useState(false);

  const [dateText, setDateText] = useState('');
  const [isDateOpen, setIsDateOpen] = useState(false);
  const shortDate = dateText.replace(/20(\d{2})\./g, '$1.');

  const { city } = useParams();
  const [list, setList] = useState([]); //이쪽으로 DB에서 상품 불러옴
  const cityName = cityNames[city] || city; // '오사카'

  const sortOptions = ['추천순', '예약순', '평점순', '높은가격순', '낮은가격순'];
  const [activeSort, setActiveSort] = useState('추천순'); //기본 추천순

  useEffect(() => {
    axios.get(`http://localhost:9070/packages/list/${city}`)
      .then((res) => {
        // DB 데이터 + products.js의 출발상품을 id로 합치기
        const merged = res.data.map((pkg) => {
          const found = packageList.find((p) => p.id === pkg.id);
          return { ...pkg, departures: found ? found.departures : [] };
        });
        setList(merged);
      })
      .catch((err) => console.log(err));
  }, [city]);

  return (
    <>
      <section className="productList">
        <div className="productListTop">
          <h2>{cityName}</h2>

          <div className="listSelect">
            <DropDown
              title="출발 도시"
              label={startArea === '전체' ? '출발지 전체' : `${startArea} 출발`}
              icon={<FontAwesomeIcon icon={faLocationDot} />}
              isOpen={isStartOpen}
              setIsOpen={setIsStartOpen}
              type="attached"
              className="listInfo start"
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
              label={dateText ? (
                <>
                  <span className="pcText">{dateText}</span>
                  <span className="moText">{shortDate}</span>
                </>
              ) : '여행시작일 선택'
              }
              icon={<FontAwesomeIcon icon={faCalendarCheck} />}
              isOpen={isDateOpen}
              setIsOpen={setIsDateOpen}
              type="float"
              className="listInfo date"
            >
              <DropdownCalander
                onConfirm={(text) => {
                  setDateText(text);
                  setIsDateOpen(false);
                }}
              />
            </DropDown>
          </div>
        </div>

        {/* 왼쪽 필터 (출발시간대, 요일, 기간, 예산, 평점) */}
        <div className="productListBody">
          <FilterSide />

          {/* 오른쪽 칸: 안에 있는 걸 전부 묶음 */}
          <div className="productListMain">
            <article className='entryRequire'>
              <p><span>일본</span> : 여행 전 입국 규정을 확인해 주세요</p>
            </article>

            {/* 패키지 개수 + 추천순/예약순/평점순/높은가격순/낮은가격순 */}
            <article>
              <div className='sortBar'>
                <span>패키지<strong>{list.length}</strong>개</span>
                <ul className='sort'>
                  {sortOptions.map((option) => (
                    <li key={option}>
                      <button
                        type='button'
                        className={activeSort === option ? 'active' : ''}
                        onClick={() => setActiveSort(option)}>
                        {option}
                      </button>
                    </li>
                  ))}
                </ul>

                {/* 모바일용 정렬 버튼 (모양만) */}
                <button type="button" className="sortMo">
                  {activeSort}
                  <span aria-hidden="true">↓↑</span>
                </button>
              </div>
              <ul className="packageList">
                {list.map((item) => (
                  <PackageItem key={item.id} item={item} />
                ))}
              </ul>

            </article>
          </div>
        </div>
        {/*
            PackageItem.jsx          ← 패키지 한 줄 (이미지, 가격, 판매상품보기)
            DeparturePage.jsx        ← 아래 캘린더와 상품 카드 담는 영역
            DepartureCalendar.jsx    ← 날짜별 최저가 캘린더
            DepartureItem.jsx        ← 출발일별 상품 카드
        */}

      </section>

    </>
  )
}

export default ProductList