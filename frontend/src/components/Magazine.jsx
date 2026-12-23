import React from 'react'
import { Link } from 'react-router'

function Magazine() {
  return (
    <>
      <section className="magazineSection">
        <article className="magazineInner">
          <Link to='/international'>
            <div className="magazineLeft">
              <img src={`${process.env.PUBLIC_URL}/images/main/magazineMainImg.webp`} alt='메거진 섹션 메인 이미지'/>
              <img src={`${process.env.PUBLIC_URL}/images/main/characterImg1.webp`} alt='마스코트 이미지'/>
              <p>내가 기다린 여행, 호주/뉴질랜드 &#62;</p>
            </div>
          </Link>
          <div className="magazineRight">
            <Link to='/international'>
              <div className="magazineRightText">
                <p>2026-11 : 월간 여행지</p>
                <h2>시드니 이야기</h2>
                <p>오페라 하우스부터 감각적인 카페와 아름다운 해변까지 시원한 여름, <br/>따뜻한 겨울을 만날 수 있는 시드니로 떠나보세요.</p>
              </div>
            </Link>
            <Link to='/international'>
              <div className="magazineRightCarddesign">
                <img src={`${process.env.PUBLIC_URL}/images/main/magazineCarddesignImg1.webp`} alt=""/>
                <div className="magazineRightCarddesignText">
                  <h3>#가성비 베스트셀러 #포트스티븐스</h3>
                  <p>#포트스티븐스 돌핀 크루즈 #블루마운틴 트래킹 #전 일정 4성급 호텔 #4대 특식 제공</p>
                  <p>1,299,000<span>원~</span></p>
                </div>
              </div>
            </Link>
            <Link to='/international'>
              <div className="magazineRightCarddesign">
                <img src={`${process.env.PUBLIC_URL}/images/main/magazineCarddesignImg2.webp`} alt=""/>
                <div className="magazineRightCarddesignText">
                  <h3>#업그레이드 올인원 #블루마운틴</h3>
                  <p>#전 일정 4성급 호텔 #6대 특식 제공 #시닉월드 4종+선셋+별빛투어</p>
                  <p>1,599,000<span>원~</span></p>
                </div>
              </div>
            </Link>
          </div>
        </article>
      </section>
    </>
  )
}

export default Magazine