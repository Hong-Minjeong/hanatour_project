import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import "./css/TermsAgreement.css";

const termsData = [
  { id: 1, type: "필수", label: "하나투어 이용약관", tail: " 동의", required: true },
  { id: 2, type: "필수", label: "개인정보 수집 및 이용", tail: " 동의", required: true },
  { id: 3, type: "필수", label: "개인정보 제3자 제공", tail: " 동의", required: true },
  { id: 4, type: "선택", label: "위치기반서비스 이용약관", tail: " 동의", required: false },
  { id: 5, type: "선택", label: "마케팅목적 제3자 제공", tail: "에 대한 동의", required: false },
  { id: 6, type: "선택", label: "마케팅 활용", tail: " 동의", required: false },
  {
    id: 7,
    type: "선택",
    label: "광고성 정보 수신",
    tail: " 동의",
    required: false,
    hasChannels: true,
  },
  { id: 8, type: "선택", label: "기존 예약내역 연계서비스 이용", tail: " 동의", required: false },
];

function TermsAgreement() {
  return (
    <div className="termsWrap">
      <h2 className="termsTitle">
        약관 내용에 먼저
        <br />
        동의해 주세요.
      </h2>

      <div className="termsBox">
        <div className="allAgree">
          <label className="checkLabel">
            <input type="checkbox" />
            <span className="allText">전체 동의</span>
          </label>
        </div>

        <ul className="termsList">
          {termsData.map((item) => (
            <li key={item.id} className="termsItem">
              <div className="termsRow">
                <label className="checkLabel">
                  <input type="checkbox" />
                  <span className="termsText">
                    ({item.type}) <span className="linkText">{item.label}</span>
                    {item.tail}
                  </span>
                </label>
                <button type="button" className="detailBtn" aria-label={`${item.label} 상세보기`}>
                  &gt;
                </button>
              </div>

              {item.hasChannels && (
                <div className="channelGroup">
                  <label className="checkLabel">
                    <input type="checkbox" />
                    <span>이메일</span>
                  </label>
                  <label className="checkLabel">
                    <input type="checkbox" />
                    <span>문자</span>
                  </label>
                  <label className="checkLabel">
                    <input type="checkbox" />
                    <span>카카오톡</span>
                  </label>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      <p className="errorMsg">필수 약관에 동의해주세요.</p>

      <button type="button" className="nextBtn">
        다음
      </button>
    </div>
  );
}

export default TermsAgreement;