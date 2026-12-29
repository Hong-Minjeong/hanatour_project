import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlane, faCalendarDays, faFileLines, faHeart } from '@fortawesome/free-solid-svg-icons';
import WishPopup from '../../components/WishPopup';

function DepartureItem({ departures, pkg }) {
  const navigate = useNavigate();
  const isLogin = localStorage.getItem('loginMember') && localStorage.getItem('token');

  const [wishList, setWishList] = useState(
    () => JSON.parse(localStorage.getItem('wishlist')) || []
  );
  const [showPopup, setShowPopup] = useState(false);

  // 패키지 id + 출발상품 id (예: "2-1")
  const getWishId = (item) => `${pkg.id}-${item.id}`;
  const isWished = (item) => !!isLogin && wishList.some((v) => v.id === getWishId(item));

  const handleWish = (item) => {
    if (!localStorage.getItem('loginMember') || !localStorage.getItem('token')) {
      alert('로그인 후 찜할 수 있습니다.');
      return;
    }

    // 다른 패키지에서 찜한 것이 덮어써지지 않게, 누를 때 새로 읽기
    const saved = JSON.parse(localStorage.getItem('wishlist')) || [];
    const id = getWishId(item);
    const wished = saved.some((v) => v.id === id);

    const next = wished
      ? saved.filter((v) => v.id !== id)
      : [...saved, {
        id,
        title: item.title,
        price: item.price,
        image: `http://localhost:9070/uploads/${pkg.img}`, // PackageItem의 이미지 경로와 똑같이
        // image: `${process.env.PUBLIC_URL}/images/productlist/${item.img || pkg.img}`, // PackageItem의 이미지 경로와 똑같이
        travelDate: item.schedule.split(' → ')[0],
        category: 'PACKAGE',
        badge: '해외',
      }];

    localStorage.setItem('wishlist', JSON.stringify(next));
    setWishList(next);
    setShowPopup(!wished);
  };

  // 태블릿/모바일에서 카드를 누르면 상세 페이지로
  const handleCardClick = (item) => {
    if (window.matchMedia('(max-width: 1024px)').matches) {
      navigate(`/product/${item.id}`);
    }
  };

  return (
    <article className='depPackageList'>
      <ul>
        {departures.map((item) => (
          <li key={item.id} className='depItem' onClick={() => handleCardClick(item)}>
            <div className='depHead'>
              <h4>{item.title}</h4>
              <p className='price'>{item.price.toLocaleString()} <span>원</span></p>
            </div>

            <div className='depBody'>
              <ul className='depInfo'>
                <li><span className='airIcon'><FontAwesomeIcon icon={faPlane} /></span>{item.airline}, 잔여 {item.seats}석</li>
                <li><FontAwesomeIcon icon={faCalendarDays} />{item.schedule}</li>
                <li><FontAwesomeIcon icon={faFileLines} />{item.hotel}</li>
              </ul>
              {/* e.stopPropagation() : 찜하기 눌러도 모달이 안나오게 */}
              <div className='depActions'>
                <button
                  type="button"
                  className={`btn_wish ${isWished(item) ? 'active' : ''}`}
                  aria-pressed={isWished(item)} //눌린상태인지 아닌지 전달
                  onClick={(e) => {
                    e.preventDefault();    // 링크의 기본 동작(페이지 이동) 막기
                    e.stopPropagation();   // 클릭이 부모(링크, 카드)로 전달되는 것 막기
                    handleWish(item);
                  }}
                >
                  <span className='wishTag'>찜하기</span>
                  <FontAwesomeIcon icon={faHeart} />
                </button>
                <Link to={`/product/${item.id}`} className='btn_detail' onClick={(e) => e.stopPropagation()} >상세일정보기</Link>
              </div>
            </div>

            <p className='price_bar'>1인 <strong>{item.price.toLocaleString()}</strong> 원~</p>

          </li>
        ))}
      </ul>
      {showPopup && <WishPopup onClose={() => setShowPopup(false)} />}
    </article>
  );

}

export default DepartureItem