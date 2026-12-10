import React from 'react'
import './css/Carddesign.css'

function Carddesign2({item}) {
  return (
    <>
      <div className="carddesign2">
        <img src={`${process.env.PUBLIC_URL}${item.image}`} alt="타임딜 상품이미지1"/>
        <div className="carddesign2Text">
          <h3>{item.title}</h3>
          <p className="txt">{item.txt}</p>
          <p className="Cost">{item.tCost.toLocaleString()}<span className="won">원~</span></p>
        </div>
      </div>
    </>
  )
}

export default Carddesign2