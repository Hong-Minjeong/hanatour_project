import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from '@fortawesome/free-solid-svg-icons';


// 슬라이드 이미지(최상단. className을 받아서 main화면에서는 main 클래스를, 해외화면에서는 intl 클래스를. 그 외의 사이트에서는 그 외의 클래스를 따로 정한다.)
//슬라이드 내용(이미지, 제목, 서브 타이틀) 같은건 나중에 변수로 classNAme 옆에 추가
function HeroSlide({ className = '' }) {
  return (
    <>
      <article className={`heroSlide ${className}`}>
        <div className="heroSlideText swiperSlide">
          <div className="heroSlideTextInner">
            <h2>추천! 이달의 해외여행</h2>
            <p>패키지부터 자유여행까지~</p>
          </div>
          <div className='pagenation'>
            <button type='button'>
              <FontAwesomeIcon icon={faAngleLeft} />
            </button>
            <p className="pageNum">1/4</p>
            <button type='button'>
              <FontAwesomeIcon icon={faAngleRight} />
            </button>
          </div>
        </div>
        <img src={`${process.env.PUBLIC_URL}/images/main/slideImg1.jpg`} alt="" />
      </article>
    </>
  )
}

export default HeroSlide