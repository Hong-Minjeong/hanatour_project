import React from 'react'
import { useParams } from 'react-router';

// 상품 목록 페이지
function ProductList() {
  const { city } = useParams();
  return (
    <>
      <section>
        <h2>{city}</h2>
        {/* ~~ 출발 */}
        {/* 여행 기간 */}

        {/* FilterSide.jsx           ← 왼쪽 필터 (출발시간대, 요일, 기간, 예산, 평점)
            SortBar.jsx              ← "패키지 76개" + 추천순/예약순/낮은가격순
            PackageItem.jsx          ← 패키지 한 줄 (이미지, 가격, 판매상품보기)
            DepartureCalendar.jsx    ← 날짜별 최저가 캘린더
            DepartureItem.jsx        ← 펼쳤을 때 나오는 출발일별 상품 카드*/}

      </section>
      
    </>
  )
}

export default ProductList