import React, { useState } from 'react';

const arrivalRegions = [
  {
    region: '일본',
    cities: [
      { id: 'osaka', name: '오사카', hot: true },
      { id: 'tokyo', name: '도쿄' },
      { id: 'fukuoka', name: '후쿠오카' },
      { id: 'okinawa', name: '오키나와' },
      { id: 'sapporo', name: '삿포로' },
      { id: 'matsuyama', name: '마츠야마' },
      { id: 'nagoya', name: '나고야' },
      { id: 'kumamoto', name: '구마모토' },
      { id: 'takamatsu', name: '다카마쓰' },
      { id: 'hiroshima', name: '히로시마' },
      { id: 'kitakyushu', name: '기타큐슈' },
      { id: 'oita', name: '오이타' },
      { id: 'miyakojima', name: '미야코지마' },
      { id: 'kagoshima', name: '가고시마' },
      { id: 'shizuoka', name: '시즈오카' },
      { id: 'miyazaki', name: '미야자키' },
      { id: 'aomori', name: '아오모리' },
      { id: 'saga', name: '사가' },
    ],
  },
  {
    region: '동남아',
    cities: [
      { id: 'danang', name: '다낭' },
      { id: 'vietnam', name: '베트남' },
      { id: 'thailand', name: '태국' },
      { id: 'malaysia', name: '말레이시아' },
      { id: 'singapore', name: '싱가포르' },
      { id: 'philippines', name: '필리핀' },
      { id: 'laos', name: '라오스' },
      { id: 'indonesia', name: '인도네시아' },
      { id: 'brunei', name: '브루나이' },
      { id: 'cambodia', name: '캄보디아' },
    ],
  },
  {
    region: '괌 / 사이판 / 호주 / 뉴질랜드',
    cities: [
      { id: 'guam', name: '괌' },
      { id: 'saipan', name: '사이판' },
      { id: 'australia', name: '호주' },
      { id: 'newzealand', name: '뉴질랜드' },
    ]
  },
  {
    region: '미주 / 하와이 / 칸쿤 / 캐나다',
    cities: [
      { id: 'usa', name: '미주 ' },
      { id: 'hawaii', name: '하와이' },
      { id: 'mexico', name: '멕시코' },
      { id: 'canada', name: '캐나다' },
    ]
  },
  {
    region: '유럽',
    cities: [
      { id: 'spain', name: '스페인' },
      { id: 'portugal', name: '포르투갈' },
      { id: 'turkiye', name: '튀르키예' },
      { id: 'italy', name: '이탈리아' },
      { id: 'switzerland', name: '스위스' },
      { id: 'croatia', name: '크로아티아' },
      { id: 'czech', name: '체코' },
      { id: 'hungary', name: '헝가리' },
      { id: 'austria', name: '오스트리아' },
      { id: 'norway', name: '노르웨이' },
      { id: 'sweden', name: '스웨덴' },
      { id: 'georgia', name: '조지아' },
      { id: 'iceland', name: '아이슬란드' },
      { id: 'france', name: '프랑스' },
      { id: 'germany', name: '독일' },
      { id: 'uk', name: '영국' },
      { id: 'greece', name: '그리스' },
      { id: 'sicily', name: '시칠리아' },
      { id: 'belgium', name: '벨기에' },
      { id: 'finland', name: '핀란드' },
      { id: 'lithuania', name: '리투아니아' },
      { id: 'latvia', name: '라트비아' },
      { id: 'estonia', name: '에스토니아' },
    ]
  },
  {
    region: '대만 / 홍콩 / 마카오 / 중국',
    cities: [
      { id: 'china', name: '중국' },
      { id: 'hongkong', name: '홍콩' },
      { id: 'macau', name: '마카오' },
    ]
  },
];

function DropdownCity({ onSelect }) {
  const [activeIdx, setActiveIdx] = useState(0); // 왼쪽에서 고른 지역 번호
  const activeRegion = arrivalRegions[activeIdx];

  return (
    <div className="cityArea">
      <h3>도착도시</h3>

      <div className="cityBox">
        {/* 왼쪽: 지역 탭 */}
        <ul className="regionTab">
          {arrivalRegions.map((r, i) => (
            <li key={r.region} className={i === activeIdx ? 'active' : ''}>
              <button type="button" onClick={() => setActiveIdx(i)}>
                {r.region}
              </button>
            </li>
          ))}
        </ul>

        {/* 오른쪽: 도시 목록 */}
        <ul className="cityList">
          {activeRegion.cities.map((city) => (
            <li key={city.id}>
              <button type="button" onClick={() => onSelect(city)}>
                {city.name}
                {city.hot && <span className="hot">HOT</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default DropdownCity;