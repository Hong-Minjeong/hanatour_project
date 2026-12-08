import { useState } from 'react';
import { Link } from 'react-router';

function DepartureItem({ departures }) {
  const [openId, setOpenId] = useState(null);        // 모달로 열린 상품 id (null이면 닫힘)

  const handleCardClick = (id) => {
    // 태블릿/모바일 폭일 때만 모달을 열기. 클릭하는 순간에만 확인하니 resize 감지가 필요 없어요.
    if (window.matchMedia('(max-width: 1024px)').matches) setOpenId(id);
  };

  const selected = departures.find((d) => d.id === openId);

  return (
    <>
      <article className='depPackageList'>
        <ul>
          {departures.map((item) => (
            <li key={item.id} onClick={() => handleCardClick(item.id)}>
              <p><span>{item.status}</span></p>
              <h4>{item.title}</h4>

              {/* 가격: PC는 우측 상단, 태블릿은 하단 회색 바 */}
              <p className='price pc_only'>{item.price.toLocaleString()} 원</p>
              <p className='price_bar tm_only'>1인 <strong>{item.price.toLocaleString()}</strong> 원~</p>

              <p>{item.airline}, 잔여 {item.seats}석</p>
              <p>{item.schedule}</p>
              <p>{item.hotel}</p>

              <button type="button" onClick={(e) => e.stopPropagation()}>  {/* 찜 눌러도 모달이 안 열리게 */}
                <span>찜하기</span>
              </button>
              <Link to="/package" className='btn_detail pc_only'>상세일정보기</Link>
            </li>
          ))}
        </ul>
      </article>

      {/* 모달은 목록 바깥에 하나만 두고, 선택된 상품 정보를 보여줘요 */}
      <div className={`depModal ${selected ? 'open' : ''}`}>
        {selected && (
          <>
            <h4>{selected.title}</h4>
            <p>{selected.schedule}</p>
            <Link to="/package">상세일정보기</Link>
          </>
        )}
      </div>
    </>
  );
}

export default DepartureItem