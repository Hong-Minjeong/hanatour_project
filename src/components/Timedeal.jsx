import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import Carddesign1 from './Carddesign1'
import MainData from '../data/main.json'

function Timedeal() {
  return (
    <>
      <section className="timedealSection">
        <article className="timedealInner">
          <div className="timedealInnerBox">
            <h2 className="timedealTitle">타임딜</h2>
            <Swiper
            modules={[Navigation]}
            spaceBetween={0} //슬라이드 이미지 간격
            slidesPerView={4} //한 페이지 슬라이드 수
            navigation={{
              prevEl: '.swiper-button-prev',
              nextEl: '.swiper-button-next'
            }}
            loop={true}
            className="timedealContentList">  
              {MainData.filter((item) => item.category === 1)
              .map(item=>(
                <SwiperSlide key={item.id} className="timedealContent">
                  <Carddesign1 item={item}/>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className="swiper-button-prev">
            <div className="buttonBackground"/>
          </div>
          <div className="swiper-button-next">
            <div className="buttonBackground"/>
          </div>
        </article>
      </section>
    </>
  )
}

export default Timedeal
