import React, { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import Carddesign1 from './Carddesign1'
import MainData from '../data/main.json'

function Timedeal() {
  // ref 대신 state로 버튼 DOM 요소를 보관하면 연결 시점에 맞춰 Swiper가 갱신됩니다.
  const [prevEl, setPrevEl] = useState(null)
  const [nextEl, setNextEl] = useState(null)

  return (
    <>
      <section className="timedealSection">
        <article className="timedealInner">
          <div className="timedealInnerBox">
            <h2 className="timedealTitle">타임딜</h2>
            <Swiper
            modules={[Navigation]}
            spaceBetween={15} //슬라이드 이미지 간격
            slidesPerView={4} //한 페이지 슬라이드 수
            navigation={{
              prevEl: prevEl,
              nextEl: nextEl
            }}
            onBeforeInit={(swiper) => {
              if (swiper.params.navigation && typeof swiper.params.navigation !== 'boolean') {
                swiper.params.navigation.prevEl = prevEl
                swiper.params.navigation.nextEl = nextEl
              }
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
          <button type="button" ref={setPrevEl} className="timedealButtonPrev">
            <img src={`${process.env.PUBLIC_URL}/images/main/swiperSlideButton.png`} alt="슬라이드 왼쪽 이동 버튼" />
          </button>
          <button type="button" ref={setNextEl} className="timedealButtonNext">
            <img src={`${process.env.PUBLIC_URL}/images/main/swiperSlideButton.png`} alt="슬라이드 오른쪽 이동 버튼" />
          </button>
        </article>
      </section>
    </>
  )
}

export default Timedeal
