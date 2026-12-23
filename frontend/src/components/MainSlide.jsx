import React, {useState} from 'react';
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay , Controller} from 'swiper/modules';

import ClickForm from '../pages/International/ClickForm'

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../pages/css/Main.css';
import SlideData from '../data/slideData.json';

function MainSlide() {

  //컨트롤 모듈 기능 구현을 위한 상태변수
  const [imgSwiper, setImgSwiper] = useState(null);
  const [textSwiper, setTextSwiper] = useState(null);

  return (
    <>
      <section className="mainSlideSection">
        <article className="mainSlide">
          {/* 이미지 슬라이드 */}
          <Swiper 
          modules={[Navigation, Pagination, Autoplay, Controller]}
          onSwiper={setImgSwiper}
          controller={{ control: textSwiper }} //textSwiper의 기능을 imgSwiper로 넘김
          spaceBetween={0} //슬라이드 이미지 간격
          slidesPerView={1} //한 페이지에 보여질 슬라이드 수
          navigation={{
            prevEl: '.paginationButtonBox .swiper-button-prev',
            nextEl: '.paginationButtonBox .swiper-button-next',
          }}
          autoplay={{delay:4000}}//자동 슬라이드 시간
          loop={true}
          pagination={{
            el: '.paginationButtonBox .pagination',
            type: 'fraction',
          }}
          className="imgSlide">
            {/* ★ 수정 1: 모바일/PC 이미지 나누기, 첫 이미지 먼저 불러오기 */}
            {SlideData.map((slide, index)=>{
              // 확장자(.jpg, .png)를 뺀 이미지 경로
              const imgPath = `${process.env.PUBLIC_URL}${slide.image.replace(/\.(jpe?g|png|webp)$/i, '')}`;

              return (
                <SwiperSlide key={slide.id} className="imgSwiperSlide">
                  <Link to={slide.path}>
                    <picture>
                      {/* 모바일용 */}
                      <source media="(max-width: 767px)" srcSet={`${imgPath}_m.webp`} />
                      {/* PC, 태블릿용 */}
                      <img
                        fetchPriority={index === 0 ? 'high' : 'auto'}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        src={`${imgPath}.webp`}
                        alt={slide.alt}
                      />
                    </picture>
                  </Link>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* 글자 슬라이드 */}
          <Swiper
          modules={[Controller]}
          onSwiper={setTextSwiper}
          controller={{control : imgSwiper}} //imgSwiper의 기능을 textSwiper로 넘김
          spaceBetween={10} //슬라이드 이미지 간격
          slidesPerView={1} //한 페이지에 보여질 슬라이드 수
          loop={true}
          className="mainSlideText">
            {/* ★ 수정 2: key 추가 */}
            {SlideData.map((slide)=>(
              <SwiperSlide key={slide.id} className="mainSlideTextInner">
                <h2>
                  <Link to={slide.path}>
                    {slide.title1}<br/>{slide.title2}
                  </Link>
                </h2>
                <p><Link to={slide.path}>{slide.txt1}</Link></p>
                <p><Link to={slide.path}>{slide.txt2}</Link></p>
              </SwiperSlide>
            ))}
            <div className="paginationButtonBox">
              <div className="swiper-button-prev"></div>
              <p className="pagination"></p>
              <div className="swiper-button-next"></div>
            </div>
          </Swiper>
        </article>

        <article className="dtInputForm">
          <div className="dtInputFormInner">
            <div className="selectDtMenu">
              <input type="radio" value="해외여행" name="dt" id="dtMenuAboard" defaultChecked/><label htmlFor="dtMenuAboard">해외여행</label>
              <input type="radio" value="국내여행" name="dt" id="dtMenuLocal"/><label htmlFor="dtMenuLocal">국내여행</label>
            </div>
            <ClickForm />
          </div>
        </article>
      </section>
    </>
  )
}

export default MainSlide