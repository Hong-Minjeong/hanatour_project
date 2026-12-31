import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faCircleCheck } from '@fortawesome/free-solid-svg-icons';
import WishPopup from '../../components/WishPopup';
import axios from 'axios';

// 오른쪽: 인원선택, 총 금액, 찜, 예약하기, 혜택
function ReservationBox({ product, pkg }) {
  const navigate = useNavigate();
  const isLogin = localStorage.getItem('loginMember') && localStorage.getItem('token');
  const location = useLocation();

  const [count, setCount] = useState({ adult: 1, child: 0, infant: 0 });
  const [wishList, setWishList] = useState(
    () => JSON.parse(localStorage.getItem('wishlist')) || []
  );
  const [showPopup, setShowPopup] = useState(false);
  const [isSaving, setIsSaving] = useState(false); // 예약 저장 중인지

  const peopleList = [
    { key: 'adult', label: '성인', price: product.price },
    { key: 'child', label: '아동', price: product.childPrice },
    { key: 'infant', label: '유아', price: product.infantPrice },
  ];

  // 총 금액 = (가격 × 인원)을 모두 더하기
  const total = peopleList.reduce(
    (sum, p) => sum + (p.price || 0) * count[p.key],
    0
  );

  const changeCount = (key, step) => {
    setCount({ ...count, [key]: count[key] + step });
  };

  // DepartureItem과 같은 형식의 찜 id
  const wishId = `${pkg.id}-${product.id}`;
  const isWished = !!isLogin && wishList.some((v) => v.id === wishId);

  const handleWish = () => {
    // 로그인 확인: 회원 정보나 토큰이 하나라도 없으면 막기
    if (!localStorage.getItem('loginMember') || !localStorage.getItem('token')) {
      alert('로그인 후 찜할 수 있습니다.');
      return;
    }
    const saved = JSON.parse(localStorage.getItem('wishlist')) || [];
    const wished = saved.some((v) => v.id === wishId);

    const next = wished
      ? saved.filter((v) => v.id !== wishId)
      : [
        ...saved,
        {
          id: wishId,
          title: product.title,
          price: product.price,
          image: `${process.env.PUBLIC_URL}/images/productlist/${product.img || pkg.img}`,
          travelDate: product.schedule.split(' → ')[0],
          category: 'PACKAGE',
          badge: '해외',
        },
      ];

    localStorage.setItem('wishlist', JSON.stringify(next));
    setWishList(next);
    setShowPopup(!wished);
  };

  const handleReserve = async () => {
    if (isSaving) return; // ★ 저장 중이면 두 번째 클릭 무시

    // 1. 로그인하여 localStorage에 저장된 회원 정보 및 JWT 토큰 불러오기
    let loginMember = null;
    try {
      loginMember = JSON.parse(localStorage.getItem('loginMember') || 'null');
    } catch (e) {
      loginMember = null;
    }

    const token =
      localStorage.getItem('token') ||
      localStorage.getItem('accessToken') ||
      loginMember?.token ||
      '';

    // 2. 로그인 안 했거나 토큰이 없으면 로그인 페이지로
    if (!loginMember || !token) {
      alert('로그인이 필요한 서비스입니다.');
      navigate('/login', { state: { from: location.pathname } });
      return;
    }

    // 3. 예약 정보 만들기
    const memberId = loginMember.member_id ?? null;
    const packageId = pkg?.id ?? null;

    const peopleParts = [
      count.adult > 0 ? `성인 ${count.adult}명` : null,
      count.child > 0 ? `아동 ${count.child}명` : null,
      count.infant > 0 ? `유아 ${count.infant}명` : null,
    ].filter(Boolean);

    const thumbSrc = `${process.env.PUBLIC_URL}/images/productlist/${product.img || pkg.img}`;
    const bookingId = `BK-${Date.now()}`;
    const reservationNum = `${String(Date.now()).slice(-11)}`;

    const newBooking = {
      id: bookingId,
      member_id: memberId,
      package_id: packageId,
      productId: product.id || pkg.id || '1001',
      title: product.title || pkg.title,
      badge: product.badge || pkg.badge || '해외',
      image: thumbSrc,
      thumbnail: thumbSrc,
      period: product.schedule || pkg.period || '',
      duration: product.duration || pkg.duration || '',
      route: peopleParts.length > 0 ? peopleParts.join(' · ') : '성인 1명',
      routeAndPeople: peopleParts.length > 0 ? peopleParts.join(' ') : '성인 1명',
      adultCount: count.adult,
      childCount: count.child,
      infantCount: count.infant,
      bookingNumber: reservationNum,
      reservationNumber: reservationNum,
      isOpen: true,
      itinerary: Array.isArray(pkg?.itinerary) ? pkg.itinerary : undefined,
      productPrice: total,
      discountPrice: 0,
      totalPrice: total,
      paymentMethod: '신용카드',
      mileage: '0',
    };

    setIsSaving(true); // 저장 시작 -> 버튼 잠금

    // 4. 백엔드 DB에 예약 저장 (POST /reservations + Bearer 토큰)
    let savedReservationNo = reservationNum;
    try {
      const res = await axios.post(
        'https://port-0-hanatour-back-my70aku36714af30.sel3.cloudtype.app/reservations',
        {
          package_id: packageId,
          product_id: product.id,             // 추가: 2001 (상세 페이지 링크용)
          product_code: product.productCode,  // 변경: JOP... (관리자 주문내역용)
          product_price: total,               // 추가: 상품 금액
          period_text: product.schedule,      // 추가: 여행 일정
          thumbnail: product.img || pkg.img,  // 추가: 사진 파일명
          title: product.title || pkg.title,
          adult_count: count.adult,
          child_count: count.child,
          infant_count: count.infant,
          discount_price: 0,
          total_price: total,
          payment_method: '신용카드',
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (res.data?.reservation_no) {
        savedReservationNo = res.data.reservation_no;
        newBooking.bookingNumber = savedReservationNo;
        newBooking.reservationNumber = savedReservationNo;
      }
    } catch (err) {
      console.error('DB 예약 저장 실패:', err.response?.status, err.response?.data);

      // 로그인이 만료된 경우 -> 로그인 페이지로
      if (err.response?.status === 401) {
        localStorage.removeItem('loginMember');
        localStorage.removeItem('token');
        localStorage.removeItem('accessToken');
        alert('로그인이 만료되었습니다. 다시 로그인해 주세요.');
        navigate('/login', { state: { from: location.pathname } });
        return;
      }

      alert(err.response?.data?.error || '예약 저장 중 오류가 발생했습니다.');
      return;
    } finally {
      setIsSaving(false); // ★ 성공하든 실패하든 버튼 잠금 해제
    }

    // 5. 완료 화면 폴백용 localStorage 저장
    try {
      const saved = JSON.parse(localStorage.getItem('bookings')) || [];
      const nextList = Array.isArray(saved) ? [newBooking, ...saved] : [newBooking];
      localStorage.setItem('bookings', JSON.stringify(nextList));
    } catch (e) {
      // 저장소 접근 실패 시 무시
    }

    navigate('/bookingdone', { state: { booking: newBooking } });
  };

  return (
    <aside className="reservationBox">
      <h3>인원선택</h3>
      <ul className="peopleList">
        {peopleList.map((p) => (
          <li key={p.key}>
            <p>
              <span>{p.label}</span>
              <strong>{p.price ? `${p.price.toLocaleString()}원` : '-'}</strong>
            </p>
            <div className="counter">
              <button
                type="button"
                aria-label={`${p.label} 줄이기`}
                onClick={() => changeCount(p.key, -1)}
                disabled={count[p.key] <= (p.key === 'adult' ? 1 : 0)}
              >
                -
              </button>
              <span>{count[p.key]}</span>
              <button
                type="button"
                aria-label={`${p.label} 늘리기`}
                onClick={() => changeCount(p.key, 1)}
                disabled={
                  !p.price ||
                  (p.key !== 'infant' && count.adult + count.child >= product.seats)
                }
              >
                +
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="totalPrice">
        <span>총 금액</span>
        <p><strong>{total.toLocaleString()}</strong>원</p>
      </div>
      <p className="mileage">하나투어 마일리지 적립 불가 상품입니다.</p>
      <div className="bottomBar">
        <div className="bottomTotal">
          <span>총 금액</span>
          <p><strong>{total.toLocaleString()}</strong>원</p>
        </div>
        <div className="reserveActions">
          <button
            type="button"
            className={`btn_wish ${isWished ? 'active' : ''}`}
            aria-pressed={isWished}
            aria-label="찜하기"
            onClick={handleWish}
          >
            <FontAwesomeIcon icon={faHeart} />
          </button>
          <button
            type="button" className="btn_reserve" onClick={handleReserve}
            disabled={isSaving}
          >
            {isSaving ? '예약 중...' : '예약하기'}
          </button>
        </div>
      </div>

      <div className="benefit">
        <h4><FontAwesomeIcon icon={faCircleCheck} /> 혜택</h4>
        <button type="button">추가 적립/할인 &gt;</button>
        <button type="button">이달의 카드할인 혜택 &gt;</button>
      </div>

      {showPopup && <WishPopup onClose={() => setShowPopup(false)} />}
    </aside>
  );
}

export default ReservationBox;