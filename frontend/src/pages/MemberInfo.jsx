import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import axios from "axios";
import "./css/MemberInfo.scss";

const EMAIL_DOMAINS = [
  "직접 입력",
  "naver.com",
  "gmail.com",
  "daum.net",
  "hanmail.net",
  "kakao.com",
];

// 영문 대/소문자 + 숫자 조합 8자 이상
const ID_PW_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;

function MemberInfo() {
  const navigate = useNavigate();
  const location = useLocation();
  const terms = location.state?.agreedTerms || {};
  const channels = location.state?.marketingChannels || {};

  const [formData, setFormData] = useState({
    userId: "",
    password: "",
    name: "",
    nickname: "",
    emailId: "",
    emailDomain: "",
    phone1: "",
    phone2: "",
    phone3: "",
    birth: "",
  });

  const [selectedDomain, setSelectedDomain] = useState("직접 입력");

  // 일반 텍스트 및 숫자 전용 필드 변경 핸들러
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (["phone1", "phone2", "phone3", "birth"].includes(name)) {
      const onlyNums = value.replace(/[^0-9]/g, "");
      setFormData((prev) => ({ ...prev, [name]: onlyNums }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 이메일 도메인 셀렉트 변경 핸들러
  const handleDomainChange = (e) => {
    const value = e.target.value;
    setSelectedDomain(value);

    if (value === "직접 입력") {
      setFormData((prev) => ({ ...prev, emailDomain: "" }));
    } else {
      setFormData((prev) => ({ ...prev, emailDomain: value }));
    }
  };

  // 회원가입 제출 및 유효성 검사
  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalDomain =
      selectedDomain === "직접 입력" ? formData.emailDomain.trim() : selectedDomain;

    if (!ID_PW_REGEX.test(formData.userId)) {
      alert("아이디는 영어 대/소문자, 숫자를 조합하여 8글자 이상 입력해주세요.");
      return;
    }

    if (!ID_PW_REGEX.test(formData.password)) {
      alert("비밀번호는 영어 대/소문자, 숫자를 조합하여 8글자 이상 입력해주세요.");
      return;
    }

    if (!formData.name.trim()) {
      alert("이름을 입력해주세요.");
      return;
    }

    if (!formData.emailId.trim() || !finalDomain) {
      alert("이메일을 정확히 입력해주세요.");
      return;
    }

    if (
      formData.phone1.length < 2 ||
      formData.phone2.length < 3 ||
      formData.phone3.length < 4
    ) {
      alert("연락처를 정확히 입력해주세요.");
      return;
    }

    if (formData.birth.length !== 8) {
      alert("생년월일 8자리를 입력해주세요. (예: 19001022)");
      return;
    }

    // 실제로 있는 날짜인지 확인
    const year = Number(formData.birth.slice(0, 4));
    const month = Number(formData.birth.slice(4, 6));
    const day = Number(formData.birth.slice(6, 8));
    const birthDate = new Date(year, month - 1, day);

    const isRealDate =
      birthDate.getFullYear() === year &&
      birthDate.getMonth() === month - 1 &&
      birthDate.getDate() === day;

    if (!isRealDate || year < 1900 || birthDate > new Date()) {
      alert("생년월일을 정확히 입력해주세요. (예: 19001022)");
      return;
    }

    const formattedBirth = `${formData.birth.slice(0, 4)}-${formData.birth.slice(4, 6)}-${formData.birth.slice(6, 8)}`;

    const payload = {
      login_id: formData.userId.trim(),
      password: formData.password,
      name: formData.name.trim(),
      nickname: formData.nickname.trim(),
      email: `${formData.emailId.trim()}@${finalDomain}`,
      phone: `${formData.phone1}-${formData.phone2}-${formData.phone3}`,
      birth_date: formattedBirth,
      // 광고 수신 방법
      ad_email: !!channels.email,
      ad_sms: !!channels.sms,
      ad_kakao: !!channels.kakao,
      // 선택 약관 (숫자는 TermsAgreement.jsx의 termsData id)
      agree_location: !!terms[4],
      agree_marketing_third: !!terms[5],
      agree_marketing: !!terms[6],
      agree_ad: !!terms[7],
      agree_booking_link: !!terms[8],
    };

    try {
      await axios.post("https://port-0-hanatour-back-my70aku36714af30.sel3.cloudtype.app/members", payload);
      alert("회원가입이 완료되었습니다!");
      navigate("/login");
    } catch (err) {
      const msg = err.response?.data?.error || "회원가입 중 오류가 발생했습니다.";
      alert(msg);
    }
  };

  return (
    <div className="memberInfoWrap">
      <header className="memberHeader">
        <button
          type="button"
          className="backBtn"
          aria-label="뒤로가기"
          onClick={() => navigate(-1)}
        >
          ←
        </button>
        <h2 className="memberTitle">회원정보 입력</h2>
      </header>

      <form className="memberForm" onSubmit={handleSubmit}>
        {/* 1. 아이디 */}
        <div className="fieldGroup">
          <label className="fieldLabel" htmlFor="userId">
            <span>아이디</span>
            <span className="requiredBadge">필수</span>
          </label>
          <input
            id="userId"
            name="userId"
            type="text"
            className="textInput"
            value={formData.userId}
            onChange={handleChange}
            placeholder="영어 대/소문자, 숫자를 조합하여 8글자 이상"
          />
        </div>

        {/* 2. 비밀번호 */}
        <div className="fieldGroup">
          <label className="fieldLabel" htmlFor="password">
            <span>비밀번호</span>
            <span className="requiredBadge">필수</span>
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className="textInput"
            value={formData.password}
            onChange={handleChange}
            placeholder="영어 대/소문자, 숫자를 조합하여 8글자 이상"
          />
        </div>

        {/* 3. 이름 */}
        <div className="fieldGroup">
          <label className="fieldLabel" htmlFor="name">
            <span>이름</span>
            <span className="requiredBadge">필수</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="textInput"
            value={formData.name}
            onChange={handleChange}
            placeholder="이름을 입력해주세요"
          />
        </div>

        {/* 4. 닉네임 */}
        <div className="fieldGroup">
          <label className="fieldLabel" htmlFor="nickname">
            <span>닉네임</span>
          </label>
          <input
            id="nickname"
            name="nickname"
            type="text"
            className="textInput"
            value={formData.nickname}
            onChange={handleChange}
            placeholder="사용할 별명이 있다면 입력해주세요."
          />
        </div>

        {/* 5. 이메일 */}
        <div className="fieldGroup">
          <label className="fieldLabel" htmlFor="emailId">
            <span>이메일</span>
            <span className="requiredBadge">필수</span>
          </label>
          <div className="emailRow">
            <input
              id="emailId"
              name="emailId"
              type="text"
              className="textInput"
              value={formData.emailId}
              onChange={handleChange}
              aria-label="이메일 아이디"
            />
            <select
              className="domainSelect"
              value={selectedDomain}
              onChange={handleDomainChange}
              aria-label="이메일 도메인 선택"
            >
              {EMAIL_DOMAINS.map((domain) => (
                <option key={domain} value={domain}>
                  {domain}
                </option>
              ))}
            </select>
          </div>
          {selectedDomain === "직접 입력" && (
            <input
              name="emailDomain"
              type="text"
              className="textInput directDomainInput"
              value={formData.emailDomain}
              onChange={handleChange}
              placeholder="도메인 직접 입력 (예: naver.com)"
              aria-label="이메일 도메인 직접 입력"
            />
          )}
        </div>

        {/* 6. 연락처 */}
        <div className="fieldGroup">
          <label className="fieldLabel" htmlFor="phone1">
            <span>연락처</span>
            <span className="requiredBadge">필수</span>
          </label>
          <div className="phoneRow">
            <input
              id="phone1"
              name="phone1"
              type="tel"
              maxLength={3}
              className="textInput phoneInput"
              value={formData.phone1}
              onChange={handleChange}
              aria-label="연락처 첫째 자리"
            />
            <span className="dash">-</span>
            <input
              name="phone2"
              type="tel"
              maxLength={4}
              className="textInput phoneInput"
              value={formData.phone2}
              onChange={handleChange}
              aria-label="연락처 둘째 자리"
            />
            <span className="dash">-</span>
            <input
              name="phone3"
              type="tel"
              maxLength={4}
              className="textInput phoneInput"
              value={formData.phone3}
              onChange={handleChange}
              aria-label="연락처 셋째 자리"
            />
          </div>
        </div>

        {/* 7. 생년월일 */}
        <div className="fieldGroup">
          <label className="fieldLabel" htmlFor="birth">
            <span>생년월일</span>
            <span className="requiredBadge">필수</span>
          </label>
          <input
            id="birth"
            name="birth"
            type="text"
            inputMode="numeric"
            maxLength={8}
            className="textInput"
            value={formData.birth}
            onChange={handleChange}
            placeholder="예시) 19001022"
          />
        </div>

        <button type="submit" className="submitBtn">
          회원가입
        </button>
      </form>
    </div>
  );
}

export default MemberInfo;