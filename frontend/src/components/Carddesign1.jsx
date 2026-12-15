import React from 'react'
import { Link } from 'react-router'
import './css/Carddesign.css'

function Carddesign1({item}) {
  return (
    <>
        <div className="carddesign1">
          <Link to='/international'>
            <img src={`${process.env.PUBLIC_URL}${item.image}`} alt="타임딜 상품이미지1"/>
            <h3>{item.title}</h3>
            {/* tCost = 원가 */}
            <p className="tCost">{item.tCost}</p>
            {/* dRate = 할인율 , dCost = 할인가 */}
            <p className="dCost"><span className="dRate">{item.dRate*100}%</span>{(item.tCost*(1-item.dRate)).toLocaleString()}<span className="won">원~</span></p>
            <p className="departureDate">{item.departureDate}</p>
            <div className="TagBox">
              <span className="Tag1">{item.tag1}</span>
              <span className="Tag2">{item.tag2}</span>
            </div>
          </Link>
        </div>
    </>
  )
}

export default Carddesign1