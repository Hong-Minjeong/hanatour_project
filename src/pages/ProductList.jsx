import React from 'react'
import { useParams } from 'react-router';
import FilterSide from '../pages/ProductList/FilterSide'

import PackageItem from './ProductList/PackageItem'
import '../pages/css/ProductList.css'

export const packageList = [
  {
    // ── 접힌 한 줄(PackageItem)에 쓰는 정보 ──
    id: 1,
    type: '패키지',
    departure: '인천/김포출발',
    title: '[100%출발확정] 오사카 3-4일 패키지',
    places: '오사카, 고베, 교토, 나라',
    period: '3/4일',
    rating: 4.4,
    reviews: 1519,
    tags: ['출발확정', '오사카', '교토'],
    price: 699900,
    img: 'osaka_01.jpg',

    departures: [
      {
        id: 1,
        status: '출발확정',
        title: '[출발확정] 오사카/교토/고베 3일 #일본야타이(포장마차)즐기기',
        airline: '제주항공',
        seats: 10,
        schedule: '12/01(화) 14:10 → 12/03(목) 19:10 2박 3일',
        hotel: '호텔 3.5성급, 쇼핑 1회, 현지 투어매니저 있음',
        price: 699000,
      },
      {
        id: 2,
        status: '출발확정',
        title: '[출발확정] 오사카/교토/고베 3일 #일본야타이(포장마차)즐기기',
        airline: '제주항공',
        seats: 10,
        schedule: '12/01(화) 14:10 → 12/03(목) 19:10 2박 3일',
        hotel: '호텔 3.5성급, 쇼핑 1회, 현지 투어매니저 있음',
        price: 699000,
      },
    ],
  },
];

// 상품 목록 페이지
function ProductList() {
  const { city } = useParams();
  return (
    <>
      <section className="productList">
        <div className="productList_top">
          <h2>{city}</h2>
          {/* 출발지, 여행기간 선택 */}
        </div>

        {/* 왼쪽 필터 (출발시간대, 요일, 기간, 예산, 평점) */}
        <div className="productList_body">
        <FilterSide />
        
          {/* 오른쪽 칸: 안에 있는 걸 전부 묶음 */}
          <div className="productListMain"> 
            <article className='entryRequire'>
              <p><span>일본</span> : 여행 전 입국 규정을 확인해 주세요</p>
            </article>

            {/* 패키지 개수 + 추천순/예약순/평점순/높은가격순/낮은가격순 */}
            <section>
              <article>
                <span>패키지 {packageList.length}개</span>
                <ul>
                  <li>추천순</li>
                  <li>예약순</li>
                  <li>평점순</li>
                  <li>높은가격순</li>
                  <li>낮은가격순</li>
                </ul>
              </article>
              <ul className="packageList">
                {packageList.map((item) => (
                  <PackageItem key={item.id} item={item} />
                ))}
              </ul>
              
            </section>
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