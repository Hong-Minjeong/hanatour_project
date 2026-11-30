import React from 'react'
import './css/Carddesign.css'

function Carddesign() {
  return (
    <>
      <div className="timedealCarddesign">
        <img src={`${process.env.PUBLIC_URL}/images/main/timedealImg1.jpg`} alt="타임딜 상품이미지1"/>
        <h3>[인천/부산/청주/대구] 훗카이도 4일</h3>
        <p className="tCost">949000</p>
        <p className="dCost"><span className="dRate">5%</span>899000<span className="won">원~</span></p>
        <p className="departureDate">11.03~12.22 출발</p>
        <div className="timedealTagBox">
          <span className="timedealTag1">타임세일</span>
          <span className="timedealTag2">즉시출발</span>
        </div>
      </div>
    </>
  )
}

export default Carddesign