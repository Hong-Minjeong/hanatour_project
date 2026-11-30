import React from 'react'
import Carddesign from './Carddesign'

function Local() {
  return (
    <>
      <section className="localSection">
        <article className="localContentBox swiper">
          <h2 className="localTitle">해외여행?내맘대로!</h2>
          <img src={`${process.env.PUBLIC_URL}/images/main/abroadThemeImg.jpg`} alt="해외여행 테마이미지1" className="swiperSlide"/>
            <ul className="localContentList swiperSlide">
              <li className="localContent">
                <Carddesign />
              </li>
              <li className="localContent">
                <Carddesign />
              </li>
              <li className="localContent">
                <Carddesign />
              </li>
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

export default Local