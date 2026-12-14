import React from 'react'

// 오른쪽: 인원선택, 총 금액, 찜, 예약하기, 혜택
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faCircleCheck } from '@fortawesome/free-solid-svg-icons';
import WishPopup from '../../components/WishPopup';

function ReservationBox({ product, pkg }) {
  const navigate = useNavigate();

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
    (sum, p) => sum + (p.price || 0) * count[p.key], 0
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
      : [...saved, {
        id: wishId,
        title: product.title,
        price: product.price,
        image: `${process.env.PUBLIC_URL}/images/productlist/${product.img || pkg.img}`,
        travelDate: product.schedule.split(' → ')[0],
        category: 'PACKAGE',
        badge: '해외',
      }];

    localStorage.setItem('wishlist', JSON.stringify(next));
    setWishList(next);
    setShowPopup(!wished);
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
          <button type="button" className="btn_reserve" onClick={() => navigate('/bookingdone')}>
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