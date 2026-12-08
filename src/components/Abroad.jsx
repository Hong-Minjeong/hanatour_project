import React from 'react'
import Carddesign2 from './Carddesign2'
import MainData from '../data/main.json'

function Abroad() {
  return (
    <>
      <section className="abroadSection">
        <article className="abroadInner swiper">
          <h2 className="abroadTitle">해외여행?내맘대로!</h2>
          <img src={`${process.env.PUBLIC_URL}/images/main/abroadThemeImg.jpg`} alt="해외여행 테마이미지1" className="swiperSlide"/>
            <ul className="abroadContentList swiperSlide">
              {MainData.filter((item)=>item.category===2)
              .map(item=>(
                <li key={item.id} className="abroadContent">
                  <Carddesign2 item={item}/>
                </li>
              ))}
            </ul>
          <div className="controlButton">
            <ul className="controlButtonList">
              <li className="controlButtonBullet checkedBullet">&nbsp;</li>
              <li className="controlButtonBullet">&nbsp;</li>
              <li className="controlButtonBullet">&nbsp;</li>
            </ul>
          </div>
        </article>
      </section>
    </>
  )
}

export default Abroad