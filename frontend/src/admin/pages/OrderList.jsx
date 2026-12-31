import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../css/Member.css';
import '../css/OrderList.css';

const ITEMS_PER_PAGE = 10;

function OrderList() {
  const [orders, setOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const loadData = () => {
    axios
      .get('http://localhost:9070/orders')
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : res.data?.orders || [];
        const sorted = [...list].sort(
          (a, b) => Number(b.reservation_id ?? 0) - Number(a.reservation_id ?? 0)
        );
        setOrders(sorted);
        setCurrentPage(1);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadData();
  }, []);

  const totalPages = Math.max(1, Math.ceil(orders.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
  const pagedOrders = orders.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  return (
    <section className="adminOrderList">
      <h2 className="adminPageTitle">주문내역</h2>

      <table className="adminBoardTable">
        <thead>
          <tr>
            <th>NO</th>
            <th>예약번호</th>
            <th>상품코드</th>
            <th>상품명</th>
            <th>주문자</th>
            <th>인원</th>
            <th>할인</th>
            <th>결제금액</th>
            <th>결제수단</th>
            <th>예약일</th>
            <th>상태</th>
          </tr>
        </thead>
        {pagedOrders.map((order) => (
          <tbody key={order.reservation_id}>
            <tr>
              <th>{order.reservation_id}</th>
              <th>{order.reservation_no}</th>
              <th>{order.product_code}</th>
              <th>{order.title}</th>
              <th>{order.name}</th>
              <th>성인 {order.adult_count}· 아동 {order.child_count}· 유아 {order.infant_count}</th>
              <th>{Number(order.discount_price).toLocaleString()}</th>
              <th>{Number(order.total_price).toLocaleString()}</th>
              <th>{order.payment_method}</th>
              <th>{order.created_at}</th>
              <th>{Number(order.is_canceled) === 0 ? 'O' : 'X'}</th>
            </tr>
          </tbody>
        ))}
      </table>

      <div className="adminBoardFooter">
        <div className="adminPagination" role="navigation" aria-label="페이지네이션">
          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
            <button
              key={page}
              type="button"
              className={`pageNumBtn ${safePage === page ? 'is-active' : ''}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            className="pageNextBtn"
            aria-label="다음 페이지"
            onClick={() =>
              setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev))
            }
            disabled={safePage >= totalPages}
          >
            »
          </button>
        </div>
      </div>
    </section>
  );
}

export default OrderList;