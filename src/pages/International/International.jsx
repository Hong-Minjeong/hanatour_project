import React from 'react'

import '../css/RegionList.css';
import internationalData from '../../data/international.json'
import RegionList from './RegionList'
import ProductCard from '../../components/ProductCard';

function International() {
  const regions = [
    { category: '1', title: '동남아' },
    { category: '2', title: '유럽' },
    { category: '3', title: ' 일본' },
    { category: '4', title: '중앙아시아' }

  ]
  return (
    <>
      {/* 슬라이드 + 입력 폼 */}

      {/* 연령대별 인기 여행지 */}

      {/* 미주 캐나다, 영국, 일본, 홍콩 */}
      <section className="abroadSection">

        <article className="abroadInner">
          <h2 className="abroadTitle"></h2>
          <img src={`${process.env.PUBLIC_URL}/images/main/abroadThemeImg.jpg`} alt="" />
          <ul className="abroadContentList">
            {regions.map((region) => (
              internationalData
                .filter((item) => item.category === region.category)
                  .map((item) => (
                    <li key={item.id}  >
                      <ProductCard item={item} />
                    </li>
                  ))
              
            ))}
          </ul>
        </article>
      </section>


      {/* 광고 배너 2개 */}
      <section className='adBanner'>
        <img src="" alt="" className='iBanner iBannerLeft' />
        <img src="" alt="" className='iBanner iBannerRight' />
      </section>


      {/* 동남아~ 부터 괌사이판까지. 개별 카드 형식은 ProductCard.js에 디자인은 ProductsCardDesign.scss에 */}
      <RegionList />

    </>
  )
}

export default International