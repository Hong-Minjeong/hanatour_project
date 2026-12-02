import React from 'react'
import internationalData from '../../data/international.json'
import ProductCard from '../../components/ProductCard';
import '../css/RegionList.css';

// 해외 페이지 상품 (나중에 국내 하면 국내는 또 따로...?)
function ProductList() {
  const regions = [
    { category: '1', title: '🏝️ 동남아', txt: '따뜻한 힐링 여행' },
    { category: '2', title: '🏰 유럽', txt: '낭만 가득한 그림같은 풍경들' },
    { category: '3', title: '⚓ 일본', txt: '노팁&노옵션&노쇼핑으로 떠나는 품격 있는 여행' },
    { category: '4', title: '⛱️ 중앙아시아', txt: '청정 자연 속으로 떠나는 여행' },
    { category: '5', title: '⭐ 괌/사이판/호주', txt: '해변에서 보내는 낭만적인 여행' },
  ]
  return (
    <section className='regionList'>
      {regions.map((region) => (
        <div key={region.category} className='regionListTop'>
          <h3>{region.title}</h3>
          <p>{region.txt}</p>

          <ul>
            {internationalData
              .filter((item) => item.category === region.category)
              .map((item) => (
                <li key={item.id}  >
                  <ProductCard item={item} />
                </li>
              ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

export default ProductList