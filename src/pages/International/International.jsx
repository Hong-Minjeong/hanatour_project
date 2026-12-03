import React, { useState } from 'react'

import '../css/InternationalP.css';
import RegionList from './RegionList';
import ProductCard from '../../components/ProductCard';
import internationalData from '../../data/international.json'

function International() {
  // 연령대별.. 클릭 시 아이디를 가져오도록 onClick에 함수를 넣어 setAge에 e.target의 id를넣는다.. 그러면 그 id에 맞춰 아래의 ul을 정보 갱신? (정보 갱신 할 내용을 아래의 ageTour처럼 만들어서?)
  const [ageTourList, setAgeTourList] = useState();

  const [ageId, setAgeId] = useState('1');   // 기본: 20대

  // 20대.. 30대...
  const ageTabs = [
    { id: '1', label: '20대' },
    { id: '2', label: '30대' },
    { id: '3', label: '40대' },
    { id: '4', label: '50대' },
    { id: '5', label: '60대 이상' },
  ];
  // 1: 20대. 1부터 5까지 인기랭킹
  const ageTour = [
    {
      id: '1', list: [
        { region: '오사카', img: '/images/international/LOsaka.jpg' },
        { region: '후쿠오카', img: '/images/international/LFukuoka.jpg' },
        { region: '타이베이', img: '/images/international/LTaipei.jpg' },
        { region: '삿포로', img: '/images/international/LSapporo.jpg' },
        { region: '다낭', img: '/images/international/LDanang.jpg' },
      ]
    }, {
      id: '2', list: [
        { region: '후쿠오카', img: '/images/international/LFukuoka.jpg' },
        { region: '다낭', img: '/images/international/LDanang.jpg' },
        { region: '오사카', img: '/images/international/LOsaka.jpg' },
        { region: '삿포로', img: '/images/international/LSapporo.jpg' },
        { region: '괌', img: '/images/international/LGuam.jpg' },
      ]
    }, {
      id: '3', list: [
        { region: '오사카', img: '/images/international/LOsaka.jpg' },
        { region: '후쿠오카', img: '/images/international/LFukuoka.jpg' },
        { region: '다낭', img: '/images/international/LDanang.jpg' },
        { region: '타이베이', img: '/images/international/LTaipei.jpg' },
        { region: '삿포로', img: '/images/international/LSapporo.jpg' },
      ]
    }, {
      id: '4', list: [
        { region: '삿포로', img: '/images/international/LSapporo.jpg' },
        { region: '후쿠오카', img: '/images/international/LFukuoka.jpg' },
        { region: '다낭', img: '/images/international/LDanang.jpg' },
        { region: '타이베이', img: '/images/international/LTaipei.jpg' },
        { region: '오사카', img: '/images/international/LOsaka.jpg' },
      ]
    }, {
      id: '5', list: [
        { region: '후쿠오카', img: '/images/international/LFukuoka.jpg' },
        { region: '다낭', img: '/images/international/LDanang.jpg' },
        { region: '삿포로', img: '/images/international/LSapporo.jpg' },
        { region: '타이베이', img: '/images/international/LTaipei.jpg' },
        { region: '나트랑', img: '/images/international/LNhaTrang.jpg' },
      ]
    },

  ];
  // 클릭한거의 id 맞는지 확인
  const activeAge = ageTour.find((a) => a.id === ageId);

  // 미주 캐나다... 선택하는 영역에 사용될것.
  const regions = [
    { category: '6', title: '미주/캐나다' },
    { category: '7', title: '영국' },
    { category: '3', title: '일본' },
    { category: '8', title: '홍콩' }
  ]

  return (
    <>
      {/* 슬라이드 + 입력 폼 */}

      {/* 연령대별 인기 여행지 */}
      <section className='ageTour'>
        <h3>연령대별 인기 여행지</h3>
        <p>가장 주목받는 여행지를 소개합니다.</p>

        <ul className="topTabBtn">
          {ageTabs.map((tab) => (
            <li key={tab.id} className={tab.id === ageId ? 'active' : 'nonactive'}>
              <button type="button" onClick={() => setAgeId(tab.id)}>{tab.label}</button>
            </li>
          ))}
        </ul>

        <ul className="ageList">
          {activeAge.list.map((item, index) => (
            <li key={item.region}>
              {index < 3 && (
                <img src={`${process.env.PUBLIC_URL}/images/international/L${index + 1}.png`} alt={`${item.index + 1}`} className='rank' />
              )}
              <img src={`${process.env.PUBLIC_URL}${item.img}`} alt={item.region} className='region' />
              <p>{item.region}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 미주 캐나다, 영국, 일본, 홍콩 */}
      <section className="regionTour">
        <h3 className="">미주/캐나다</h3>
        <img src={`${process.env.PUBLIC_URL}/images/main/abroadThemeImg.jpg`} alt="" />
        <ul className=''>
          <li>
            <button value='미주/캐나다'>미주/캐나다</button>
          </li>
          <li>
            <button value='영국'>영국</button>
          </li>
          <li>
            <button value='일본'>일본</button>
          </li>
          <li>
            <button value='홍콩'>홍콩</button>
          </li>
        </ul>
        <ul className="abroadContentList">
          <li></li>
        </ul>
      </section>


      {/* 광고 배너 2개 */}
      <section className='adBanner'>
        <img src={`${process.env.PUBLIC_URL}/images/international/ad1.png`} alt="" className='iBanner iBannerLeft' />
        <img src={`${process.env.PUBLIC_URL}/images/international/ad2.png`} alt="" className='iBanner iBannerRight' />
      </section>


      {/* 동남아~ 부터 괌사이판까지. 개별 카드 형식은 ProductCard.js에 디자인은 ProductsCardDesign.scss에 */}
      <RegionList />

    </>
  )
}

export default International