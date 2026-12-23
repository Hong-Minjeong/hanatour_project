import React, { useState } from 'react'
import { Link } from 'react-router';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

import '../pages/css/InternationalP.css';
import RegionList from './International/RegionList';
import HeroSlide from './International/HeroSlide';
import ClickForm from './International/ClickForm';
import ProductCard from '../components/ProductCard';
import internationalData from '../data/international.json'

function International() {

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
        { region: '오사카', img: '/images/international/LOsaka.webp', path: '/products/osaka' },
        { region: '후쿠오카', img: '/images/international/LFukuoka.webp', path: '/products/osaka' },
        { region: '타이베이', img: '/images/international/LTaipei.webp', path: '/products/osaka' },
        { region: '삿포로', img: '/images/international/LSapporo.webp', path: '/products/osaka' },
        { region: '다낭', img: '/images/international/LDanang.webp', path: '/products/osaka' },
      ]
    }, {
      id: '2', list: [
        { region: '후쿠오카', img: '/images/international/LFukuoka.webp', path: '/products/osaka' },
        { region: '다낭', img: '/images/international/LDanang.webp', path: '/products/osaka' },
        { region: '오사카', img: '/images/international/LOsaka.webp', path: '/products/osaka' },
        { region: '삿포로', img: '/images/international/LSapporo.webp', path: '/products/osaka' },
        { region: '괌', img: '/images/international/LGuam.webp', path: '/products/osaka' },
      ]
    }, {
      id: '3', list: [
        { region: '오사카', img: '/images/international/LOsaka.webp', path: '/products/osaka' },
        { region: '후쿠오카', img: '/images/international/LFukuoka.webp', path: '/products/osaka' },
        { region: '다낭', img: '/images/international/LDanang.webp', path: '/products/osaka' },
        { region: '타이베이', img: '/images/international/LTaipei.webp', path: '/products/osaka' },
        { region: '삿포로', img: '/images/international/LSapporo.webp', path: '/products/osaka' },
      ]
    }, {
      id: '4', list: [
        { region: '삿포로', img: '/images/international/LSapporo.webp', path: '/products/osaka' },
        { region: '후쿠오카', img: '/images/international/LFukuoka.webp', path: '/products/osaka' },
        { region: '다낭', img: '/images/international/LDanang.webp', path: '/products/osaka' },
        { region: '타이베이', img: '/images/international/LTaipei.webp', path: '/products/osaka' },
        { region: '오사카', img: '/images/international/LOsaka.webp', path: '/products/osaka' },
      ]
    }, {
      id: '5', list: [
        { region: '후쿠오카', img: '/images/international/LFukuoka.webp', path: '/products/osaka' },
        { region: '다낭', img: '/images/international/LDanang.webp', path: '/products/osaka' },
        { region: '삿포로', img: '/images/international/LSapporo.webp', path: '/products/osaka' },
        { region: '타이베이', img: '/images/international/LTaipei.webp', path: '/products/osaka' },
        { region: '나트랑', img: '/images/international/LNhaTrang.webp', path: '/products/osaka' },
      ]
    },

  ];
  // 클릭한거의 id 맞는지 확인
  const activeAge = ageTour.find((a) => a.id === ageId);

  // 미주 캐나다... 선택하는 영역에 사용될것.
  //category : international.json에서와 동일
  //title : 카테고리를 통해 선택된 regions.title의 값을 가져와 .regionTour의 h3에 들어감
  //bigSrc : 카테고리를 통해 선택된 regions.title의 값을 가져와 .regionTour의 regionTourImg > img에 들어감
  //smallSrc : .regionTourList의 버튼 배경으로 들어감
  const regions = [
    { category: '6', title: '미주/캐나다', bigSrc: '/images/international/BAmericas.webp', smallSrc: '' },
    { category: '7', title: '영국', bigSrc: '/images/international/BUK.webp', smallSrc: '' },
    { category: '3', title: '일본', bigSrc: '/images/international/BJapan.webp', smallSrc: '' },
    { category: '8', title: '홍콩', bigSrc: '/images/international/BHongkong.webp', smallSrc: '' }
  ]

  const [regionId, setRegionId] = useState('6');

  // 선택된 지역 정보 하나 (제목, 큰 이미지)
  const activeRegion = regions.find((r) => r.category === regionId);

  // 선택된 지역의 상품 3개
  const regionProducts = internationalData
    .filter((item) => item.category === regionId)
    .slice(0, 3);

  return (
    <>
      {/* 슬라이드 + 입력 폼 */}
      <section className='heroSection inter'>
        <HeroSlide className="intl" />
        <ClickForm />
      </section>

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
              <Link to={item.path}>
                {index < 3 && (
                  <img src={`${process.env.PUBLIC_URL}/images/international/L${index + 1}.webp`} alt={`${index + 1}위`} className='rank' />
                )}
                <img src={`${process.env.PUBLIC_URL}${item.img}`} alt={`${item.region} 여행지`} className='region' />
                <p>{item.region}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 미주 캐나다, 영국, 일본, 홍콩 */}
      <section className="regionTour">
        <h3>{activeRegion.title}</h3>

          {/* 뒤의 카드 이미지 */}
        <div className="regionTourImg">
          <img src={`${process.env.PUBLIC_URL}${activeRegion.bigSrc}`} alt={`${activeRegion.title} 대표 이미지`} />
        </div>
          {/* 버튼 목록 */}
        <ul className="regionTourList">
          {regions.map((r) => (
            <li key={r.category}>
              <button
                type="button"
                className={regionId === r.category ? 'active' : ''}
                style={r.smallSrc ? { backgroundImage: `url(${process.env.PUBLIC_URL}${r.smallSrc})` } : undefined}
                onClick={() => setRegionId(r.category)}
              >
                {r.title}
                <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>

        {/* 버튼 누르면 나오는 목록 (옆의 카드) */}
        <ul className="abroadContentList">
          {regionProducts.map((item) => (
            <li key={item.id}>
              <ProductCard item={item} />
            </li>
          ))}
        </ul>
      </section>

      {/* 광고 배너 2개 */}
      <section className='adBanner'>
        <Link to='/products/osaka'>
          <img src={`${process.env.PUBLIC_URL}/images/international/ad1.webp`} alt="해외여행 이벤트 배너 1" className='iBanner iBannerLeft' />
        </Link>
        
        <Link to='/products/osaka'>
          <img src={`${process.env.PUBLIC_URL}/images/international/ad2.webp`} alt="해외여행 이벤트 배너 2" className='iBanner iBannerRight' />
        </Link>
      </section>

      {/* 동남아~ 부터 괌사이판까지. 개별 카드 형식은 ProductCard.js에 디자인은 ProductsCardDesign.scss에 */}
      <RegionList />

    </>
  )
}

export default International