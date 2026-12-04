import React from 'react'
import './css/Carddesign.css'

function Carddesign2() {
  return (
    <>
      <div className="carddesign2">
        <img src={`${process.env.PUBLIC_URL}/images/main/timedealImg1.jpg`} alt="타임딜 상품이미지1"/>
        <div className="carddesign2Text">
          <h3>[인천/부산/청주/대구] 훗카이도 4일</h3>
          <p className="subText">#즉시확정</p>
          <p className="Cost">899000<span className="won">원~</span></p>
        </div>
      </div>
    </>
  )
}

export default Carddesign2