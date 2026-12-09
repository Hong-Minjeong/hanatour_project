import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlane, faCalendarDays, faFileLines, faHeart } from '@fortawesome/free-solid-svg-icons';

function DepartureItem({ departures }) {
  const navigate = useNavigate();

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

              <div className='depActions'>
                <button type='button' className='btn_wish' onClick={(e) => e.stopPropagation()}>
                  {/* e.stopPropagation() : 찜하기 눌러도 모달이 안나오게 */}
                  <span className='wishTag'>찜하기</span>
                  <FontAwesomeIcon icon={faHeart} />
                </button>
                <Link to='/package' className='btn_detail'>상세일정보기</Link>
              </div>
            </div>

            <p className='price_bar'>1인 <strong>{item.price.toLocaleString()}</strong> 원~</p>
          </li>
        ))}
      </ul>
    </article>
  );

}

export default DepartureItem