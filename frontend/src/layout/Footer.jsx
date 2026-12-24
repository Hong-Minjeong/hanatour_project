import React, { useState } from 'react';
import { Link } from 'react-router';
import './css/Footer.css';

function Footer() {
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);

  return (
    <footer className='footer'>
      <div className='footerQuickBar'>
        <Link to='/sub/wish' className='quickItem'>공지사항</Link>
        <Link to='/sub/wish' className='quickItem'>고객센터</Link>
      </div>

      <div className='footerInner'>
        <div className='footerTop'>
          <nav className='footerNav'>
            <ul>
              <li><Link to="/sub/wish">회사소개</Link><span className='bar'>|</span></li>
              <li><Link to="/sub/wish">이용약관</Link><span className='bar'>|</span></li>
              <li><Link to="/sub/wish"><b>개인정보처리방침</b></Link><span className='bar'>|</span></li>
              <li><Link to="/sub/wish">여행약관</Link><span className='bar'>|</span></li>
              <li><Link to="/sub/wish">해외여행자보험</Link><span className='bar'>|</span></li>
              <li><Link to="/sub/wish">마케팅제휴</Link><span className='bar'>|</span></li>
              <li><Link to="/sub/wish">공식인증예약센터 검색</Link></li>
            </ul>
          </nav>

          <div className='footerSns'>
            <Link to="/sub/wish"><img src={`${process.env.PUBLIC_URL}/images/footer/sns1.webp`} alt='페이스북' /></Link>
            <Link to="/sub/wish"><img src={`${process.env.PUBLIC_URL}/images/footer/sns2.webp`} alt='카카오톡' /></Link>
            <Link to="/sub/wish"><img src={`${process.env.PUBLIC_URL}/images/footer/sns3.webp`} alt='유튜브' /></Link>
            <Link to="/sub/wish"><img src={`${process.env.PUBLIC_URL}/images/footer/sns4.webp`} alt='인스타그램' /></Link>
          </div>
        </div>

        <div className='footerMiddle'>
          <div className='footerLeft'>
            <div className='footerCompany'>
              <p
                className='companyToggle'
                onClick={() => setIsCompanyOpen((prev) => !prev)}
              >
                <b>(주)하나투어</b>
                <span className='toggleArrow'>
                  <i
                    className={`fa-solid ${isCompanyOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`}
                    aria-hidden='true'
                  />
                </span>
              </p>

              <div className={`companyDetails ${isCompanyOpen ? 'isOpen' : ''}`}>
                <p>
                  대표집행임원 :000<span className='bar'>|</span>주소 : (00000) 서울특별시 종로구 00동 0길 00 <span className='bar'>|</span>사업자등록번호 : 000-00-00000<span className='bar'>|</span><Link to="/sub/wish"><b>사업자정보확인</b></Link>
                </p>
                <p>
                  통신판매업신고번호 : 0000-0000호<span className='bar'>|</span> 관광사업자 등록번호 : 제0000-000000호 <span className='bar'>|</span>호스팅 사업자 : 하나투어, 000000<span className='bar'>|</span>등록관청 : 서울특별시 종로구청
                </p>
                <p>
                  개인정보 보호책임자 : 000<span className='bar'>|</span>영업보증공제 15억 1천만원 가입<span className='bar'>|</span>기획여행보증공제 7억원 가입<span className='bar'>|</span>FAX : 00-000-0000<span className='bar'>|</span>이메일 : 00000@0000.000
                </p>
              </div>
            </div>

            <div className={`footerContact ${isCompanyOpen ? 'isOpen' : ''}`}>
              <p className='contactItem'>
                <i className='fa-solid fa-phone-volume' aria-hidden='true'></i>
                <span><b>고객센터   0000-0000</b></span>
              </p>

              <p className='contactItem'>
                <i className='fa-solid fa-phone-volume' aria-hidden='true'></i>
                <span><b>해외항공권문의   0000-0000</b></span>
              </p>
            </div>

            <div className='footerNotice'>
              <p>※ 부득이한 사정에 의해 여행일정이 변경되는 경우 사전 동의를 받습니다.</p>
              <p>※ 하나투어는 개별 항공권 및 일부 여행상품에 대하여 통신판매중개자의 지위를 가지며, 해당 상품의 정보 및 거래 등에 관한 책임은 판매자에게 있습니다.</p>
              <p>※ 예금주 하나투어가 아닌 계좌(개인, 대리점 등)로 입금하실 경우 당사에 대한 유효한 지급이 아니며, 당사는 책임지지 않습니다.</p>
              <p className='indentLine'>하나투어 가상 계좌가 아닌 다른 계좌(개인, 대리점 등)에 대한 입금 유도가 있는 경우, 반드시 입금 전에 하나투어 고객센터로 문의/신고 하여 주시기 바랍니다.</p>
            </div>

            <p className='footerCopyright'>COPYRIGHT© HANATOUR SERVICE INC. ALL RIGHTS RESERVED</p>

            {/* 태블릿/모바일용 SNS 영역 */}
            <div className='footerSns footerSnsTablet'>
            <Link to="/sub/wish"><img src={`${process.env.PUBLIC_URL}/images/footer/sns1.webp`} alt='페이스북' /></Link>
            <Link to="/sub/wish"><img src={`${process.env.PUBLIC_URL}/images/footer/sns2.webp`} alt='카카오톡' /></Link>
            <Link to="/sub/wish"><img src={`${process.env.PUBLIC_URL}/images/footer/sns3.webp`} alt='유튜브' /></Link>
            <Link to="/sub/wish"><img src={`${process.env.PUBLIC_URL}/images/footer/sns4.webp`} alt='인스타그램' /></Link>
          </div>

          </div>

          <div className='footerEscrow'>
            <p>하나은행 구매안전 서비스</p>
            <p>고객님은 안전거래를 위해 현금으로 <br />결제시 (주)하나투어에서 가입한<br />  하나은행으로 구매안전 서비스를<br /> 이용하실 수 있습니다.</p>
            <p><Link to='/sub/wish'>서비스 가입사실 확인</Link></p>
          </div>
        </div>

        <div className='footerAwards'>
          <div className='footerAwardsLeft'>
            <div className='awardItem'>
              <img src={`${process.env.PUBLIC_URL}/images/footer/f_L_1.webp`} alt='...' />
              <p>소비자중심경영(CCM)
                <br />
                7회 연속 사업자 지정(2012~2026) 및
                <br />
                2025년 &apos;명예의 전당&apos; 포상
              </p>
            </div>

            <div className='awardItem'>
              <img src={`${process.env.PUBLIC_URL}/images/footer/f_L_2.webp`} alt='...' />
              <p>
                KMAC 선정
                <br />
                15년 연속(2009~2026)
                <br />
                한국산업의 고객만족도 여행사부문 1위
              </p>
            </div>

            <div className='awardItem'>
              <img src={`${process.env.PUBLIC_URL}/images/footer/f_L_3.webp`} alt='...' />
              <p>
                한국표준협회 선정
                <br />
                5년 연속(2019~2026)
                <br />
                한국서비스품질지수 여행사 부문 1위
              </p>
            </div>
          </div>

          <div className='footerAwardsRight'>
            <img src={`${process.env.PUBLIC_URL}/images/footer/f_R_1.webp`} alt='인증마크1' />
            <img src={`${process.env.PUBLIC_URL}/images/footer/f_R_2.webp`} alt='인증마크2' />
            <img src={`${process.env.PUBLIC_URL}/images/footer/f_R_3.webp`} alt='인증마크3' />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;