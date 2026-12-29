import React, { useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft, faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { Link } from 'react-router';

import ClickForm from '../../pages/International/ClickForm';

import 'swiper/css';
import '../../pages/css/Main.css';
import SlideData from '../../data/slideData.json';

function MainSlide() {
  const swiperRef = useRef(null);            // swiper 객체 저장
  const [current, setCurrent] = useState(0); // 현재 슬라이드 번호
  const slide = SlideData[current];          // 지금 보이는 슬라이드의 글자

  return (
    <section className="mainSlideSection">
      {/* heroSection: 해외여행 페이지 HeroSlide의 서식을 그대로 사용 */}
      <div className="heroSection">
        <article
          className="heroSlide"
          onMouseEnter={() => swiperRef.current?.autoplay.stop()}
          onMouseLeave={() => swiperRef.current?.autoplay.start()}
        >
          {/* 1) 바뀌는 부분: 이미지만 */}
          <Swiper
            modules={[Autoplay]}
            speed={800}
            loop={true}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setCurrent(swiper.realIndex)}
            className="heroSwiper"
          >
            {SlideData.map((item, i) => {
              // 확장자(.jpg, .png)를 뺀 이미지 경로
              const imgPath = `${process.env.PUBLIC_URL}${item.image.replace(/\.(jpe?g|png|webp)$/i, '')}`;

              return (
                <SwiperSlide key={item.id}>
                  <Link to={item.path} className="heroSlideLink">
                    <picture>
                      {/* 모바일용 */}
                      <source media="(max-width: 767px)" srcSet={`${imgPath}_m.webp`} />
                      {/* PC, 태블릿용 */}
                      <img
                        src={`${imgPath}.webp`}
                        alt={item.alt}
                        loading={i === 0 ? 'eager' : 'lazy'}
                        decoding={i === 0 ? 'sync' : 'async'}
                        fetchPriority={i === 0 ? 'high' : undefined}
                      />
                    </picture>
                  </Link>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* 2) 고정 부분: 블러 박스 + 버튼 */}
          <div className="heroSlideArea">
            <div className="heroSlideText">
              <Link to={slide.path} className="heroSlideTextInner">
                <h2>{slide.title1}<br />{slide.title2}</h2>
                <p>{slide.txt1}<br />{slide.txt2}</p>
              </Link>
              <div className="pagenation">
                <button type="button" aria-label="이전 슬라이드" onClick={() => swiperRef.current?.slidePrev()}>
                  <FontAwesomeIcon icon={faAngleLeft} aria-hidden="true" />
                </button>
                <p className="pageNum">{current + 1}/{SlideData.length}</p>
                <button type="button" aria-label="다음 슬라이드" onClick={() => swiperRef.current?.slideNext()}>
                  <FontAwesomeIcon icon={faAngleRight} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* 여행정보 입력폼 (기존 그대로) */}
      <article className="dtInputForm">
        <div className="dtInputFormInner">
          <div className="selectDtMenu">
            <input type="radio" value="해외여행" name="dt" id="dtMenuAboard" defaultChecked /><label htmlFor="dtMenuAboard">해외여행</label>
            <input type="radio" value="국내여행" name="dt" id="dtMenuLocal" /><label htmlFor="dtMenuLocal">국내여행</label>
          </div>
          <ClickForm />
        </div>
      </article>
    </section>
  );
}

export default MainSlide;