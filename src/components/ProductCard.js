import React from 'react'
import { Link } from 'react-router';
import './css/ProductsCardDesign.css'

// 카드 2번과 비슷한 형식인데 이건 데이터 받아서
function ProductCard({ item }) {
  return (
    <Link to={item.path} className='cardDesign'>
      <img src={`${process.env.PUBLIC_URL}${item.img}`} alt={item.title} />
      <div className='cardDesignText'>
        <p className='title'>{item.title}</p>
        <p className='subText'>{item.txt}</p>
        <p className="cost">{item.price.toLocaleString()}<span className='won'>원~</span></p>
      </div>
    </Link>
  )
}

export default ProductCard