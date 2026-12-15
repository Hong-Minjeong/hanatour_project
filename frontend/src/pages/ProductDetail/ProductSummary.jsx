import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendar, faPlane, faGem, faBagShopping, faUserGroup,
  faPiggyBank, faChevronLeft, faChevronRight,
} from '@fortawesome/free-solid-svg-icons';

// 모든 상품에 똑같이 보이는 고정 아이콘
const infoList = [
  { icon: faCalendar, text: '2박 3일' },
  { icon: faPlane, text: 'LCC' },
  { icon: faGem, text: '선택관광없음' },
  { icon: faBagShopping, text: '쇼핑 2회' },
  { icon: faUserGroup, text: '단체여행' },
  { icon: faPiggyBank, text: <>현지 투어매니저<span className="extra"> 경비 300엔</span></> },
];
const statusList = ['출발확정', '항공예정', '일정예정', '호텔예정'];

function ProductSummary({ product, pkg }) {
  // images가 없는 상품은 패키지 사진 1장 사용
  const images = product.images || [pkg.img];
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((index - 1 + images.length) % images.length);
  const next = () => setIndex((index + 1) % images.length);

  return (
    <div className="productSummary">
      <div className="summaryPhoto">
        <div className="slideBox">
          <img
            src={`${process.env.PUBLIC_URL}/images/productlist/${images[index]}`}
            alt={product.title}
          />
          <div className='btn_wrap'>
            <button type="button" className="btn_prev" onClick={prev} aria-label="이전 사진">
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <span className="slideCount">{index + 1}/{images.length}</span>
            <button type="button" className="btn_next" onClick={next} aria-label="다음 사진">
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        </div>
        <p className="productCode">
          <span>상품코드</span> {product.productCode}
        </p>
      </div>

      <div className="summaryInfo">
        <h2>{product.title}</h2>

        <ul className="infoIcons">
          {infoList.map((info) => (
            <li key={info.icon.iconName}>
              <FontAwesomeIcon icon={info.icon} />
              <span>{info.text}</span>
            </li>
          ))}
        </ul>

        <ul className="statusList">
          {statusList.map((status) => (
            <li key={status} className={status === '출발확정' ? 'active' : ''}>
              {status}
            </li>
          ))}
        </ul>

        <div className="summaryPrice">
          <p>성인 1인</p>
          <p className="price">
            <strong>{product.price.toLocaleString()}</strong>원
          </p>
          <p>N개월 무이자 할부 예상가</p>
          <p className="monthly">월 139,980원</p>
        </div>
      </div>
    </div>
  );
}

export default ProductSummary;