import React from 'react'
import '../css/Member.css'

function OrderList() {
  const orderList = [
    {
      No: 1, code: 10001, orderNum: 3011, orderName: "홍길동", payMethod: "신용카드", customerName: "홍길동", customerID: "XXXXX", cancel: "X", discount: "사용", coupon: "OOOO쿠폰", mileage: "0000"
    },
    {
      No: 2, code: 10002, orderNum: 3022, orderName: "홍길동", payMethod: "신용카드", customerName: "홍길동", customerID: "XXXXX", cancel: "X", discount: "사용", coupon: "OOOO쿠폰", mileage: "0000"
    },
    {
      No: 3, code: 10003, orderNum: 3035, orderName: "홍길동", payMethod: "신용카드", customerName: "홍길동", customerID: "XXXXX", cancel: "X", discount: "사용", coupon: "OOOO쿠폰", mileage: "0000"
    },
  ]

  return (
    <section className="adminOrderList">
      <h2 className="adminPageTitle">주문내역</h2>

      <table className="adminBoardTable">
        <thead>
          <tr>
            <th rowspan="2">No</th>
            <th rowspan="2">상품코드</th>
            <th colspan="2">주문번호</th>
            <th>주문자</th>
            <th rowspan="2">주문취소여부</th>
            <th colspan="2">할인</th>
          </tr>
          <tr>
            <th>주문인</th>
            <th>결제수단</th>
            <th>회원ID</th>
            <th>쿠폰</th>
            <th>마일리지</th>
          </tr>
        </thead>
        {orderList.map((order)=>(  
          <tbody>
            <tr>
            <th rowspan="2">{order.No}</th>
            <th rowspan="2">{order.code}</th>
            <th colspan="2">{order.orderNum}</th>
            <th>{order.customerName}</th>
            <th rowspan="2">{order.cancel}</th>
            <th colspan="2">{order.discount}</th>
          </tr>
          <tr>
            <th>{order.orderName}</th>
            <th>{order.payMethod}</th>
            <th>{order.customerID}</th>
            <th>{order.coupon}</th>
            <th>{order.mileage}</th>
          </tr>
          </tbody>
        ))}
      </table>
    </section>
  )
}

export default OrderList