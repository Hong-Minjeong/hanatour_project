import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faCircleCheck } from '@fortawesome/free-solid-svg-icons';
import WishPopup from '../../components/WishPopup';
import axios from 'axios';

// 오른쪽: 인원선택, 총 금액, 찜, 예약하기, 혜택
function ReservationBox({ product, pkg }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [count, setCount] = useState({ adult: 1, child: 0, infant: 0 });
  const [wishList, setWishList] = useState(
    () => JSON.parse(localStorage.getItem('wishlist')) || []
  );
  const [showPopup, setShowPopup] = useState(false);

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
  const isWished = wishList.some((v) => v.id === wishId);

  const handleWish = () => {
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
    // 1. 로그인하여 localStorage에 저장된 회원 정보 불러오기
    let loginMember = null;
    try {
      loginMember = JSON.parse(localStorage.getItem('loginMember') || 'null');
    } catch (e) {
      loginMember = null;
    }

    // 2. 로그인 안 했으면 로그인 페이지로 (로그인 후 이 상품으로 돌아오도록 주소 전달)
    if (!loginMember) {
      alert('로그인이 필요한 서비스입니다.');
      navigate('/login', { state: { from: location.pathname } });
      return;
    }

    // 3. 여기부터 예약 정보 만들기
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

    try {
      const saved = JSON.parse(localStorage.getItem('bookings')) || [];
      const nextList = Array.isArray(saved) ? [newBooking, ...saved] : [newBooking];
      localStorage.setItem('bookings', JSON.stringify(nextList));
    } catch (e) {
      // 저장소 접근 실패 시 무시
    }

    try {
      await axios.post('http://localhost:9070/orders', newBooking);
    } catch (err) {
      console.error('DB 예약 저장 실패:', err);
      // 필요하면 여기서 사용자에게 안내 메시지나 alert를 띄우세요.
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
              {p.label}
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
          <button type="button" className="btn_reserve" onClick={handleReserve}>
            예약하기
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