import React, {useState, useRef, useEffect} from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Navigation } from 'swiper/modules'
import { Link } from 'react-router'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import Carddesign2 from '../../components/Carddesign2'
import MainData from '../../data/main.json'
import useViewportType from './useViewportType'

function Local() {
  const viewportType = useViewportType();
  const imageSuffix = viewportType === 'tablet' ? 'Tablet' : viewportType === 'mobile' ? 'Mobile' : '';

  //네비게이션 swiper 바깥 태그로 연결하기 위한 Ref
  const prevLocal = useRef(null);
  const nextLocal = useRef(null);

  //Swiper의 instance를 저장할 변수
  const [swiperInstance, setSwiperInstance] = useState(null);

  //swiperInstance가 준비된 뒤 버튼과 Swiper를 연결하는 작업
  useEffect(() => {
    // Swiper 본체나 좌/우 버튼 중 하나라도 아직 없으면 아무것도 안 하고 멈춤
    if (!swiperInstance || !prevLocal.current || !nextLocal.current) return;

    // Swiper 내비게이션 대상에 실제 버튼 DOM 연결
    swiperInstance.params.navigation.prevEl = prevLocal.current;
    swiperInstance.params.navigation.nextEl = nextLocal.current;

    // 기존에 잘못 초기화되었을 수 있는 내비게이션을 다시 세팅
    swiperInstance.navigation.destroy();
    swiperInstance.navigation.init();
    swiperInstance.navigation.update();
  }, [swiperInstance]); // swiperInstance 값이 바뀔 때마다 위 코드 실행
  
  //테마여행 데이터 배열객체 변수
  const localTheme = [
    {category:3, title1:'국내여행?', title2:'내맘대로!', image:`/images/main/localThemeImg${imageSuffix}1.webp`, alt:'국내여행 테마이미지1'},
    {category:3, title1:'겨울하면?', title2:'아름다운 설경!', image:`/images/main/localThemeImg${imageSuffix}2.webp`, alt:'국내여행 테마이미지2'}
  ]

  //현재 테마 인덱스 관리를 위한 상태변수
  const [activeLocal, setActiveLocal] = useState(0);
  const currentThemeLocal = localTheme[activeLocal];
  return (
    <>
      <section className="localSection">
        <Swiper
          modules={[Pagination, Navigation]}
          spaceBetween={10}
          slidesPerView={1}
          navigation={{
            prevEl: prevLocal.current,
            nextEl: nextLocal.current,
          }}
          // Swiper가 생성되면 setSwiperInstance를 통해 state에 저장
          onSwiper={setSwiperInstance}
          onSlideChange={(swiper) => {
            setActiveLocal(swiper.realIndex)
          }}
          pagination={{clickable:true}}
          className="localWrap"
        >
          {localTheme.map((theme, index) =>{
            const themeItemsLocal = MainData
              .filter((item) => item.category === theme.category)
              .slice(index * 3, (index + 1) *3)
            return (
              <SwiperSlide key={index}>
                <div className="localInner">
                  <h2 className="localTitle">
                    {theme.title1}
                    <br/>
                    {theme.title2}
                  </h2>
                  <Link to='/international'>
                    <img 
                      src={`${process.env.PUBLIC_URL}${theme.image}`} alt={theme.alt}
                    />
                  </Link>
                    <ul className="localContentList">
                      {themeItemsLocal.map(item=>(
                        <li key={item.id} className="localContent">
                          <Carddesign2 item={item}/>
                        </li>
                      ))}
                    </ul>
                </div>
              </SwiperSlide>
          )
          })}
        </Swiper>
        <button ref={prevLocal} className="localButtonPrev">
        <img src={`${process.env.PUBLIC_URL}/images/main/swiperSlideButton.webp`} alt="슬라이드 왼쪽 이동 버튼" />
        </button>
        <button ref={nextLocal} className="localButtonNext">
          <img src={`${process.env.PUBLIC_URL}/images/main/swiperSlideButton.webp`} alt="슬라이드 오른쪽 이동 버튼" />
        </button>
      </section>
    </>
  )
}

export default Local