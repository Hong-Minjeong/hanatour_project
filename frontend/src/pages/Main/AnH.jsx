import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import Carddesign2 from '../../components/Carddesign2'
import MainData from '../../data/main.json'

function AnH() {
  //탭매뉴 상태변수
  const [tabMenu, setTabMenu] = useState(1);
  // 767px 이하 모바일 구간에서만 Swiper를 적용하기 위한 상태변수
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const handleChange = (e) => setIsMobile(e.matches);

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  //메뉴 클릭시 값 전달 위한 함수
  const tabMenuToggle =(e)=> {
    setTabMenu(e);
  }

  const anhItems = MainData.filter((item) => item.category === 4)
    .slice((tabMenu - 1) * 4, tabMenu * 4);

  return (
    <>
      <section className="anhSection">
        <article className="anhInner">
          <h2 className="anhTitle">호텔 + 항공</h2>
          <ul className="anhTabmenuList">
            <li className={tabMenu===1?'act':''} onClick={()=>tabMenuToggle(1)}>항공</li>
            <li className={tabMenu===2?'act':''} onClick={()=>tabMenuToggle(2)}>호텔</li>
            <li className={tabMenu===3?'act':''} onClick={()=>tabMenuToggle(3)}>항공+호텔</li>
          </ul>
          {isMobile ? (
            <Swiper
              key={tabMenu}
              spaceBetween={12}
              slidesPerView={2.2}
              className="anhContentList"
            >
              {anhItems.map((item) => (
                <SwiperSlide key={item.id} className="anhContent">
                  <Carddesign2 item={item} />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <ul className="anhContentList">
              {anhItems.map((item) => (
                <li key={item.id} className="anhContent">
                  <Carddesign2 item={item} />
                </li>
              ))}
            </ul>
          )}
        </article>
      </section>
    </>
  )
}

export default AnH