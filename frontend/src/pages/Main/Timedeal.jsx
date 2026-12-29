import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import Carddesign1 from '../../components/Carddesign1'
import MainData from '../../data/main.json'
import useViewportType from './useViewportType'

const SWIPER_CONFIG = {
  pc: {
    slidesPerView: 4,
    spaceBetween: 15,
    centeredSlides: false,
    slidesOffsetBefore: 0,
  },
  tablet: {
    slidesPerView: 2.6,
    spaceBetween: 20,
    centeredSlides: false,
    slidesOffsetBefore: 110,
  },
  mobile: {
    slidesPerView: 1.55,
    spaceBetween: 16,
    centeredSlides: true,
    slidesOffsetBefore: 0,
  },
}

function Timedeal() {
  const viewportType = useViewportType()
  const swiperConfig = SWIPER_CONFIG[viewportType]

  return (
    <>
      <section className="timedealSection">
        <article className="timedealInner">
          <div className="timedealInnerBox">
            <h2 className="timedealTitle">타임딜</h2>
            <Swiper
              key={viewportType}
              modules={[Navigation, Pagination]}
              spaceBetween={swiperConfig.spaceBetween} //슬라이드 이미지 간격
              slidesPerView={swiperConfig.slidesPerView} //한 페이지 슬라이드 수
              centeredSlides={swiperConfig.centeredSlides}
              slidesOffsetBefore={swiperConfig.slidesOffsetBefore}
              navigation={{
                prevEl: '.timedealSection .timedealButtonPrev',
                nextEl: '.timedealSection .timedealButtonNext',
              }}
              pagination={{
                el: '.timedealSection .timedealPagination',
                type: 'fraction',
              }}
              loop={true}
              className="timedealContentList"
            >
              {MainData.filter((item) => item.category === 1)
              .map(item=>(
                <SwiperSlide key={item.id} className="timedealContent">
                  <Carddesign1 item={item}/>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <button type="button" className="timedealButtonPrev">
            <img src={`${process.env.PUBLIC_URL}/images/main/swiperSlideButton.webp`} alt="슬라이드 왼쪽 이동 버튼" />
          </button>
          <div className="timedealPagination"></div>
          <button type="button" className="timedealButtonNext">
            <img src={`${process.env.PUBLIC_URL}/images/main/swiperSlideButton.webp`} alt="슬라이드 오른쪽 이동 버튼" />
          </button>
        </article>
      </section>
    </>
  )
}

export default Timedeal
