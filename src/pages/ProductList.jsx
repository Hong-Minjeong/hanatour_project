import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router';
import FilterSide from '../pages/ProductList/FilterSide'

import PackageItem from './ProductList/PackageItem'
import '../pages/css/ProductList.css'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faCalendarCheck } from '@fortawesome/free-regular-svg-icons';

import DropDown from '../components/DropDown';
import DropdownStartArea from '../components/DropdownStartArea';
import DropdownCalander from '../components/DropdownCalander';

// 해당 페이지 정보
export const packageList = [
  {
    // ── 접힌 한 줄(PackageItem)에 쓰는 정보 ──
    id: 1,
    type: '패키지',
    departure: '인천/김포출발',
    title: '[100%출발확정] 오사카 3-4일 패키지',
    places: '오사카, 고베, 교토, 나라',
    period: '3/4일',
    price: 699900,
    img: 'osaka_01.png',

    departures: [
      {
        id: 1,
        title: '[출발확정] [김포] 오사카/교토/나라/고베 3일#오사카시내호텔 #꽉찬일정 #핵심관광 #오하라',
        airline: '제주항공',
        seats: 2,
        schedule: '12/13(일) 08:00 → 12/15(화) 18:20 2박 3일',
        hotel: '호텔 4.5성급, 쇼핑 없음, 현지 투어매니저 있음',
        price: 699000,
      }
    ],
  },
  {
    // ── 접힌 한 줄(PackageItem)에 쓰는 정보 ──
    id: 2,
    type: '패키지',
    departure: '인천/김포출발',
    title: '[100%출발확정] 오사카 3-4일 패키지',
    places: '오사카, 고베, 교토',
    period: '3/4일',
    price: 649900,
    img: 'osaka_02.png',

    departures: [
      {
        id: 1,
        title: '[출발확정] 오사카/교토/고베 3일 #일본야타이(포장마차)즐기기',
        airline: '제주항공',
        seats: 10,
        schedule: '12/01(화) 14:10 → 12/03(목) 19:10 2박 3일',
        hotel: '호텔 3.5성급, 쇼핑 1회, 현지 투어매니저 있음',
        price: 699000,
      },
      {
        id: 2,
        title: '[출발확정] 오사카/교토/고베 3일 #단풍특선 #쇼핑천국 오사카',
        airline: '이스타항공',
        seats: 17,
        schedule: '12/01(화) 15:05 → 12/03(목) 19:50 2박 3일',
        hotel: '호텔 3.5성급, 쇼핑 1회, 현지 투어매니저 있음',
        price: 849900,
      },
      {
        id: 3,
        title: '[출발확정] [4명이상 출발확정] 고베/오사카/교토 4일 #고베공항 #4대특식',
        airline: '진에어',
        seats: 12,
        schedule: '12/01(화) 15:05 → 12/03(목) 19:50 2박 3일',
        hotel: '호텔 3.5성급, 쇼핑 1회, 현지 투어매니저 있음',
        price: 849900,
      },
    ],
  },
  {
    id: 3,
    type: '패키지',
    departure: '인천/김포출발',
    title: '오사카 자유여행 2인 #항공+호텔 #시내 3~4성급 호텔',
    places: '오사카',
    period: '3/4일',
    price: 419900,
    img: 'osaka_03.png',

    departures: [
      {
        id: 1,
        title: '오사카 자유여행 4일 #브래킷츠호텔 #혼마치역 #도보2분 #더블룸 #비즈니스호텔 #시내중심숙박',
        airline: '트리니티항공(구)티웨이항공',
        seats: 4,
        schedule: '12/01(화) 17:00 → 12/04(금) 21:05 3박 4일',
        hotel: '호텔 3성급, 쇼핑 없음, 현지 투어매니저 없음',
        price: 539900,
      },
      {
        id: 2,
        title: '오사카 자유여행 3일 #몬토레 르프레르 호텔 #더블룸 #비즈니스호텔 #우메다역 #도보10분',
        airline: ' 이스타항공',
        seats: 4,
        schedule: '12/01(화) 17:00 → 12/03(목) 21:05 2박 3일',
        hotel: '호텔 4성급, 쇼핑 없음, 현지 투어매니저 없음',
        price: 579900,
      },
    ],
  }
];

// 파라미터로 받아온 도시 이름 한글 변환용
const cityNames = {
  osaka: '오사카',
  tokyo: '도쿄',
  fukuoka: '후쿠오카',
  bangkok: '방콕',
};

// LIST -> ITEM -> DEPARTURE_PAGE -> DEPARTURE_ITEM, DEPARTURE_CALENDER 순으로 들어갑니다. 최상위 페이지가 현재 LIST.jsx 파일입니다.

// 추가해야할거 : 찜버튼 눌렀을때 찜 모달... 필터(태블릿, 모바일)

// 상품 목록 페이지
function ProductList() {

  // 출발지·날짜 (이 페이지 전용 state)
  const [startArea, setStartArea] = useState('전체');
  const [isStartOpen, setIsStartOpen] = useState(false);

  const [dateText, setDateText] = useState('');
  const [isDateOpen, setIsDateOpen] = useState(false);
  const shortDate = dateText.replace(/20(\d{2})\./g, '$1.');

  const { city } = useParams();
  const cityName = cityNames[city] || city; // '오사카'

  const sortOptions = ['추천순', '예약순', '평점순', '높은가격순', '낮은가격순'];
  const [activeSort, setActiveSort] = useState('추천순'); //기본 추천순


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
                <span>패키지<strong>{packageList.length}</strong>개</span>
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
                {packageList.map((item) => (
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