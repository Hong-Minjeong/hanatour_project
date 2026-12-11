import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlane, faCalendarDays, faFileLines, faHeart } from '@fortawesome/free-solid-svg-icons';
import WishPopup from '../../components/WishPopup';

function DepartureItem({ departures }) {
  const navigate = useNavigate();

  // 찜을 위한 변수들
  const [isWished, setIsWished] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleWish = () => {
    const next = !isWished;
    setIsWished(next);
    setShowPopup(next);   // 찜하면 알림 띄우고, 취소하면 알림도 닫기
  };

  // 태블릿/모바일에서 카드를 누르면 상세 페이지로
  const handleCardClick = () => {
    if (window.matchMedia('(max-width: 1024px)').matches) navigate('/package');
  };

  return (
    <article className='depPackageList'>
      <ul>
        {departures.map((item) => (
          <li key={item.id} className='depItem' onClick={handleCardClick}>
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
                  className={`btn_wish ${isWished ? 'active' : ''}`}
                  aria-pressed={isWished} //눌린상태인지 아닌지 전달
                  onClick={(e) => {
                    e.preventDefault();    // 링크의 기본 동작(페이지 이동) 막기
                    e.stopPropagation();   // 클릭이 부모(링크, 카드)로 전달되는 것 막기
                    handleWish();
                  }}
                >
                  <span className='wishTag'>찜하기</span>
                  <FontAwesomeIcon icon={faHeart} />
                </button>
                <Link to='/package' className='btn_detail'>상세일정보기</Link>
              </div>
            </div>

            <p className='price_bar'>1인 <strong>{item.price.toLocaleString()}</strong> 원~</p>

            {showPopup && <WishPopup onClose={() => setShowPopup(false)} />}
          </li>
        ))}
      </ul>
    </article>
  );

}

export default DepartureItem