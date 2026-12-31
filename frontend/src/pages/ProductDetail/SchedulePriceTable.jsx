// 왼쪽: 여행 주요일정 | 상품가격, 안내문, 입국·항공사 링크
import React from 'react'

function SchedulePriceTable({ product }) {
  // '... 2박 3일' 에서 뒤의 두 단어만 꺼내기
  const period = product.schedule.split(' ').slice(-2).join(' ');

  // 값이 없는 상품은 '-' 표시
  const won = (price) => (price ? price.toLocaleString() : '-');

  const [start, rest] = product.schedule.split(' → ');
  const end = rest.split(' ').slice(0, 2).join(' ');

  const priceList = [
    { type: '성인', age: '만 12세 이상', price: product.price },
    { type: '아동', age: '만 12세 미만', price: product.childPrice },
    { type: '유아', age: '만 2세 미만', price: product.infantPrice },
  ];

  return (
    <div className="schedulePrice">
      <section className="tripSchedule">
        <h3>여행 주요일정</h3>

        <div className="flightCard">
          <div>
            출발
            <strong>{start.replace('/', '.')}</strong>
            <span>{product.airline}</span>
            <span>{product.departFlight}</span>
          </div>
          <p className="nights">{period}</p>
          <div className="arrive">
            도착
            <strong>{end.replace('/', '.')}</strong>
            <span>{product.airline}</span>
            <span>{product.returnFlight}</span>
          </div>
        </div>

        <dl>
          <dt className="period">일정</dt>
          <dd className="period">
            <p>{period}</p>
            <p>
              출발 : {product.departAt || '-'} → {product.departArriveAt || '-'}
              <span className="flight">{product.departFlight}</span>
              총 01시간 50분 소요
            </p>
            <p>
              도착 : {product.returnAt || '-'} → {product.returnArriveAt || '-'}
              <span className="flight">{product.returnFlight}</span>
              총 02시간 10분 소요
            </p>
          </dd>

          <dt className="city">여행도시</dt>
          <dd className="city">{product.visitCities || '-'}</dd>

          <dt>예약현황</dt>
          <dd>
            현재 예약인원 : <span className='redHighlight'>{product.bookedSeats ?? 0}</span>명 | 최대 좌석 : <span className='bold'>{(product.bookedSeats ?? 0) + product.seats}</span>석
            (최소출발 : 성인10명)
          </dd>
        </dl>
      </section>

      <section className="priceSection">
        <h3>상품가격</h3>
        <table>
          <thead>
            <tr>
              <th>구분</th>
              {priceList.map((item) => (
                <th key={item.type}>
                  {item.type}
                  <span>{item.age}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>기본상품</th>
              {priceList.map((item) => (
                <td key={item.type}>
                  <p><strong>{won(item.price)}</strong> 원</p>
                  <span>유류할증료 12,000원 제세공과금 0원 포함</span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>

        <ul className="priceNotice">
          <li>유류할증료 및 제세공과금은 유가와 환율에 따라 변동될 수 있습니다.</li>
          <li>약관(이용운송, 숙박기관 등에 지급할 요금의 변동)에 따라 상품가격은 변동될 수 있습니다. 자세한 사항은 약관을 참조하시기 바랍니다.</li>
          <li>1인 객실 사용시 추가요금 발생됩니다.<br />1인 객실 사용료 : 400,000원</li>
        </ul>

        <div className="checkLinks">
          <div>국가 <button type="button">입국 규정 확인 &gt;</button></div>
          <div>항공사 <button type="button">항공사 유의사항 확인 &gt;</button></div>
        </div>
      </section>
    </div>
  );
}

export default SchedulePriceTable;