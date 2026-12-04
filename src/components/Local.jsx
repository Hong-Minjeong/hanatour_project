import React from 'react'
import Carddesign2 from './Carddesign2'

function Local() {
  return (
    <>
      <section className="localSection">
        <article className="localInner swiper">
          <h2 className="localTitle">국내여행?내맘대로!</h2>
          <img src={`${process.env.PUBLIC_URL}/images/main/localThemeImg.jpg`} alt="국내여행 테마이미지1" className="swiperSlide"/>
            <ul className="localContentList swiperSlide">
              <li className="localContent">
                <Carddesign2 />
              </li>
              <li className="localContent">
                <Carddesign2 />
              </li>
              <li className="localContent">
                <Carddesign2 />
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