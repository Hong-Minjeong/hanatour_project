import React, { useState } from "react";
import { Link } from "react-router";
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

const initialTermsChecked = termsData.reduce((acc, item) => {
  acc[item.id] = false;
  return acc;
}, {});

const initialChannels = {
  email: false,
  sms: false,
  kakao: false,
};

function TermsAgreement() {
  const [checkedTerms, setCheckedTerms] = useState(initialTermsChecked);
  const [channels, setChannels] = useState(initialChannels);
  const [showError, setShowError] = useState(false);

  const allTermIds = termsData.map((item) => item.id);
  const allChannelsChecked = channels.email && channels.sms && channels.kakao;
  const allChecked =
    allTermIds.every((id) => checkedTerms[id]) && allChannelsChecked;

  const requiredIds = termsData
    .filter((item) => item.required)
    .map((item) => item.id);
  const isRequiredAgreed = requiredIds.every((id) => checkedTerms[id]);

  // 전체 동의 토글
  const handleAllChange = (e) => {
    const nextChecked = e.target.checked;
    const updatedTerms = {};
    allTermIds.forEach((id) => {
      updatedTerms[id] = nextChecked;
    });
    setCheckedTerms(updatedTerms);
    setChannels({
      email: nextChecked,
      sms: nextChecked,
      kakao: nextChecked,
    });
    if (nextChecked) {
      setShowError(false);
    }
  };

  // 개별 약관 체크
  const handleTermChange = (id, isRequired) => {
    setCheckedTerms((prev) => {
      const nextValue = !prev[id];
      const nextState = { ...prev, [id]: nextValue };

      if (isRequired) {
        const nextReqAgreed = requiredIds.every((reqId) => nextState[reqId]);
        if (nextReqAgreed) {
          setShowError(false);
        }
      }

      // 광고성 정보 수신(id: 7) 해제 시 하위 채널도 함께 해제
      if (id === 7 && !nextValue) {
        setChannels(initialChannels);
      }

      return nextState;
    });
  };

  // 이메일 / 문자 / 카카오톡 채널 체크
  const handleChannelChange = (key) => {
    setChannels((prev) => {
      const nextChannels = { ...prev, [key]: !prev[key] };
      const anyChannelChecked =
        nextChannels.email || nextChannels.sms || nextChannels.kakao;

      setCheckedTerms((prevTerms) => ({
        ...prevTerms,
        7: anyChannelChecked ? true : prevTerms[7],
      }));

      return nextChannels;
    });
  };

  // 다음 링크 클릭 시 필수 약관 검사
  const handleNextClick = (e) => {
    if (!isRequiredAgreed) {
      e.preventDefault();
      setShowError(true);
      return;
    }
    setShowError(false);
  };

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
            <input
              type="checkbox"
              className="customCheck"
              checked={allChecked}
              onChange={handleAllChange}
            />
            <span className="allText">전체 동의</span>
          </label>
        </div>

        <ul className="termsList">
          {termsData.map((item) => (
            <li key={item.id} className="termsItem">
              <div className="termsRow">
                <label className="checkLabel">
                  <input
                    type="checkbox"
                    className="customCheck"
                    checked={!!checkedTerms[item.id]}
                    onChange={() => handleTermChange(item.id, item.required)}
                  />
                  <span className="termsText">
                    ({item.type}) <span className="linkText">{item.label}</span>
                    {item.tail}
                  </span>
                </label>
                <button
                  type="button"
                  className="detailBtn"
                  aria-label={`${item.label} 상세보기`}
                >
                  &gt;
                </button>
              </div>

              {item.hasChannels && (
                <div className="channelGroup">
                  <label className="checkLabel">
                    <input
                      type="checkbox"
                      className="customCheck"
                      checked={channels.email}
                      onChange={() => handleChannelChange("email")}
                    />
                    <span>이메일</span>
                  </label>
                  <label className="checkLabel">
                    <input
                      type="checkbox"
                      className="customCheck"
                      checked={channels.sms}
                      onChange={() => handleChannelChange("sms")}
                    />
                    <span>문자</span>
                  </label>
                  <label className="checkLabel">
                    <input
                      type="checkbox"
                      className="customCheck"
                      checked={channels.kakao}
                      onChange={() => handleChannelChange("kakao")}
                    />
                    <span>카카오톡</span>
                  </label>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      {showError && (
        <p className="errorMsg" role="alert">
          필수 약관에 동의해주세요.
        </p>
      )}

      <Link
        to="/memberinfo"
        state={{
          agreedTerms: checkedTerms,
          marketingChannels: channels,
        }}
        className="nextBtn"
        onClick={handleNextClick}
      >
        다음
      </Link>
    </div>
  );
}

export default TermsAgreement;