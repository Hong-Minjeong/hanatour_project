import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faCalendarDays, faChevronUp, faChevronDown, faXmark } from '@fortawesome/free-solid-svg-icons';
import DeparturePage from './DeparturePage'

function PackageItem({ item }) {
  const [isOpen, setIsOpen] = useState(false);

  // 태블릿/모바일: 줄을 누르면 열기 (PC는 버튼으로만)
  const handleRowClick = () => {
    if (window.matchMedia('(max-width: 1024px)').matches) setIsOpen(true);
  };

  // 모달이 열려 있는 동안 뒤 화면이 스크롤되지 않게 (선택)
  useEffect(() => {
    const isTm = window.matchMedia('(max-width: 1024px)').matches;
    document.body.style.overflow = isOpen && isTm ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <li className='packageItem'>
      <div className='packageRow' onClick={handleRowClick}>
        {/* 1칸: 이미지 */}
        <div className='packageImg' >
          <img src={`${process.env.PUBLIC_URL}/images/productlist/${item.img}`} alt={item.title} />
        </div>

        {/* 2칸: 정보 */}
        <div className='packageInfo'>
          <p className='badges'>
            <span className='badge type'>{item.type}</span>
            <span className='badge dep'>{item.departure}</span>
          </p>
          <h3>{item.title}</h3>
          <ul className='meta'>
            <li><FontAwesomeIcon icon={faLocationDot} /> {item.places}</li>
            <li><FontAwesomeIcon icon={faCalendarDays} /> 여행기간 {item.period}</li>
          </ul>
        </div>

        {/* 3칸: 가격 + 버튼 */}
        <div className='packagePrice'>
          <p className='price'>{item.price.toLocaleString()}<span>원~</span></p>
          <button type='button' className='btn_open' onClick={() => setIsOpen(!isOpen)}>
            판매상품보기
            <FontAwesomeIcon icon={isOpen ? faChevronUp : faChevronDown} />
          </button>
        </div>
      </div>

      {/* 펼침 영역 */}
      {isOpen && (
        <div className='departureModal'>
          {/* 모달 머리: 태블릿/모바일에서만 보임 */}
          <div className='modalHeader'>
            <h3>{item.title}</h3>
            <button type='button' aria-label='닫기' onClick={() => setIsOpen(false)}>
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>
          <DeparturePage departures={item.departures} pkg={item} />
        </div>
      )}

    </li>
  );
}

export default PackageItem