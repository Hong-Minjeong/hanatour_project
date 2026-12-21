import React, {useState, useEffect} from 'react'
import axios from 'axios';
import '../css/Member.css'

function OrderList() {
  //1. 주문내역 db json 받을 상태변수
  const [orders, setOrders] = useState([]);

  //2. 회원목록 리스트 조회
  const loadData =()=>{
    axios
    .get('http://localhost:9070/orders')
    //요청 성공시
    .then(res => {
      setOrders(res.data);
    })
    //요청 실패시
    .catch(err => console.log(err));
  };

  //3. useEffect로 loadData 한번만 불러오기
  useEffect(() => {
    loadData();
  }, []);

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
        {orders.map((order)=>(  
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
            <th>{Number(order.is_canceled) === 0?'O':'X'}</th>
          </tr>
          </tbody>
        ))}
      </table>
    </section>
  )
}

export default OrderList