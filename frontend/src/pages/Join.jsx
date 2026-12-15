import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import "./css/Join.css";

const benefits = [
  {
    id:1,
    sub: "현금처럼",
    title: "마일리지 적립 & 사용",
    img: `${process.env.PUBLIC_URL}/images/login/join1.png`,
  },
  {
    id:2,
    sub: "회원전용",
    title: "할인쿠폰 & 이벤트",
    img: `${process.env.PUBLIC_URL}/images/login/join2.png`,
  },
  {
    id:3,
    sub: "특가알림",
    title: "타임세일 & 하나LIVE",
    img: `${process.env.PUBLIC_URL}/images/login/join3.png`,
  },
];

function Join() {
  return (
    <> 
    <div className="joinWrap">
      <div className="joinTop">
        <h2 className="joinTitle">반가워요!<br/>하나투어는 처음이죠?</h2>
        <p className="joinSub">하나투어 통합회원에게만 드리는<br/> 혜택을 꼭 받아보세요.</p>
      </div>

      <ul className="benefitList">
        {benefits.map((item)=>(
          <li key={item.id} className="benefitItem">
            <div className="benefitTxt">
              <span className="sub">{item.sub}</span>
              <strong className="title">{item.title}</strong>
            </div>
            <img src={item.img} alt={item.title} />
            </li>
        ))}
      </ul>

      <Link to="/join/TermsAgreement" className="joinBtn">
      통합 회원 가입하기
      </Link>

      <ul className="snsList">
        <li>
          <Link to="/join/naver">
            <img src={`${process.env.PUBLIC_URL}/images/login/naver.png`} alt="네이버"/>
          </Link>
        </li>
        <li>
          <Link to="/join/kakao">
            <img src={`${process.env.PUBLIC_URL}/images/login/kakao.png`} alt="카카오"/>
          </Link>
        </li>
        <li>
          <Link to="/join/apple">
            <img src={`${process.env.PUBLIC_URL}/images/login/apple.png`} alt="애플"/>
          </Link>
        </li>
      </ul>


      <p className="joinNotice">
        애플 계정으로 가입시 마일리지 적립과 일부 온라인 서비스 이용에 제한이 있습니다.<br/>
        통합 회원으로 전환하시면 모든 서비스를 제한 없이 이용하실 수 있습니다.
      </p>
      </div>
    </>
  )
}

export default Join