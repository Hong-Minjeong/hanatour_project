import React, { useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft, faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { Link } from 'react-router';
import 'swiper/css';

// 슬라이드 데이터 (나중에 props나 data 파일로 분리 가능)
const defaultSlides = [
  { img: 'slideImg1.webp', path: '/products/osaka', title: '추천! 이달의 해외여행', sub: '패키지부터 자유여행까지.\n내 취향에 딱 맞는 여행상품' },
  { img: 'slideImg2.webp', path: '/products/osaka', title: '올해는 유럽으로\n유럽여행 완전정복', sub: '올해 연말은 낭만적인 유럽에서\n얼리버드 봄 여행도 할인받고 떠나요' },
  { img: 'slideImg3.webp', path: '/products/osaka', title: '온기가 머무는 곳,\n일본 겨울 여행', sub: '혜택 가득 화끈한 겨울 특가!\n미식 & 설경 & 온천까지, 일본에서 건네는 겨울의 휴식' },
  { img: 'slideImg4.webp', path: '/products/osaka', title: '동남아 겨울 특가\n따뜻한 겨울! 하나투어와 함께!', sub: '#NO쇼핑 #NO선택관광\n#연휴상품 #취향여행 #자유여행' },
  { img: 'slideImg5.webp', path: '/products/osaka', title: '자유여행 올인위크\n단 7일, 역대급 할인 혜택', sub: '최대 59% 할인 특가 + 쿠폰팩 제공\n예약자 100% 당첨이벤트 혜택까지' },
];

function HeroSlide({ className = '', slides = defaultSlides }) {
  const swiperRef = useRef(null);            // swiper 객체 저장
  const [current, setCurrent] = useState(0); // 현재 슬라이드 번호

  return (
    <article className={`heroSlide ${className}`}
      onMouseEnter={() => swiperRef.current?.autoplay.stop()}
      onMouseLeave={() => swiperRef.current?.autoplay.start()}>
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
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <Link to={slide.path} className="heroSlideLink">
              <img
                src={`${process.env.PUBLIC_URL}/images/international/${slide.img}`}
                alt={slide.title}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding={i === 0 ? 'sync' : 'async'}
                fetchPriority={i === 0 ? 'high' : undefined}
              />
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* 2) 고정 부분: 블러 박스 + 버튼 */}
      <div className="heroSlideArea">
        <div className="heroSlideText">
          <Link to={slides[current].path} className="heroSlideTextInner">
            <h2>{slides[current].title}</h2>
            <p>{slides[current].sub}</p>
          </Link>
          <div className="pagenation">
            <button type="button" aria-label="이전 슬라이드" onClick={() => swiperRef.current?.slidePrev()}>
              <FontAwesomeIcon icon={faAngleLeft} aria-hidden="true" />
            </button>
            <p className="pageNum">{current + 1}/{slides.length}</p>
            <button type="button" aria-label="다음 슬라이드" onClick={() => swiperRef.current?.slideNext()}>
              <FontAwesomeIcon icon={faAngleRight} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default HeroSlide;