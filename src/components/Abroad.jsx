import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import Carddesign2 from './Carddesign2'
import MainData from '../data/main.json'

function Abroad() {
  return (
    <>
      <Swiper
      modules={[Pagination, Navigation]}
      spaceBetween={0}
      slidesPervies={1}
      navigation={{clickable:true}}
      pagination={{clickable:true}}
      loop={true}
      className="abroadSection">
        <SwiperSlide className="abroadInner">
          <h2 className="abroadTitle">해외여행?내맘대로!</h2>
          <img src={`${process.env.PUBLIC_URL}/images/main/abroadThemeImg.jpg`} alt="해외여행 테마이미지1"/>
            <ul className="abroadContentList">
              {MainData.filter((item)=>item.category===2)
              .map(item=>(
                <li key={item.id} className="abroadContent">
                  <Carddesign2 item={item}/>
                </li>
              ))}
            </ul>
        </SwiperSlide>
      </Swiper>
    </>
  )
}

export default Abroad