import React from 'react'
import Carddesign from './Carddesign1'

function Timedeal() {
  return (
    <>
      <section className="timedealSection">
        <article className="timedealInner">
          <h2 className="timedealTitle">타임딜</h2>
          <ul className="timedealContentList swiper">
            <li className="timedealContent swiperSlide">
              <Carddesign />
            </li>
            <li className="timedealContent swiperSlide">
              <Carddesign />
            </li>
            <li className="timedealContent swiperSlide">
              <Carddesign />
            </li>
            <li className="timedealContent swiperSlide">
              <Carddesign />
            </li>
          </ul>
        </article>
      </section>
    </>
  )
}

export default Timedeal