import { useState } from 'react';
import DeparturePage from './DeparturePage'

// 상품 1개. 정보 따로 받음

function PackageItem({ item }) {
  // 카드마다 따로 펼침
  const [isOpen, setIsOpen] = useState(false); 
  return (
    <li>
      <img src={`${process.env.PUBLIC_URL}/images/product/${item.img}`} alt={item.title} />
      <h3>{item.title}</h3>
      <p>{item.price.toLocaleString()}원~</p>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>판매상품보기</button>
      
      {/* 펼쳤을 때 달력 + 출발일 목록 */}
      {isOpen && <DeparturePage departures={item.departures}/>} 
    </li>

    // DepartureCalendar.jsx ← 날짜별 최저가 캘린더 / DepartureItem.jsx ← 출발일별 상품 카드
  );
}

export default PackageItem