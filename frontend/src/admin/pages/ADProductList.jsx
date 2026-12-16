import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router';

import '../css/ADProductList.css'

//DB 사용 : packages

function ADProductList() {
  const [data, setData] = useState([]);
  const navigate = useNavigate(); //url 주소를 가져오기 위함

  // 1. 상품 리스트 조회하기(출력)
  const loadData = () => {
    axios.get('http://localhost:9070/packages')
      .then(res => {
        setData(res.data);
        console.log(res.data);
      })
      .catch(err => console.log(err));
  }

  // 데이터 가져오기 (1번만)
  useEffect(() => {
    loadData();
  }, []);

  const deleteData = (package_id) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      axios.delete(`http://localhost:9070/packages/${package_id}`)
        .then(() => {
          alert('데이터가 성공적으로 삭제되었습니다.');
          loadData(); //데이터 삭제가 이루어지면 목록을 다시 갱신
        })
        .catch(err => console.log(err))
    }
  }

  return (
    <section className='adProductList'>
      <div className='listHead'>
        <h2>상품 리스트</h2>
        <button className='addBtn' onClick={() => navigate('/admin/adproducts/new')}>상품 등록</button>
      </div>
      <table>
      <thead>
        <tr>
          <th>NO</th>
          <th>사진</th>
          <th>지역</th>
          <th>유형</th>
          <th>출발지</th>
          <th>제목</th>
          <th>방문도시</th>
          <th>기간</th>
          <th>최저가</th>
          <th>등록일</th>
          <th>관리</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.package_id}>
            <td>{item.package_id}</td>
            <td className='thumb'>
              <img src={`${process.env.PUBLIC_URL}/images/productlist/${item.thumbnail}`} alt={item.title} />
            </td>
            <td>{item.region_code}</td>
            <td>{item.type}</td>
            <td>{item.departure}</td>
            <td className='title'>{item.title}</td>
            <td>{item.places}</td>
            <td>{item.period_text}</td>
            <td className='price'>{Number(item.min_price).toLocaleString()}원~</td>
            <td>{item.created_at?.slice(0, 10)}</td>
            <td className='manage'>
              <button className='btn updateBtn'
                onClick={() => navigate(`/adproducts/${item.package_id}/edit`)}>수정</button>
              <button className='btn deleteBtn'
                onClick={() => deleteData(item.package_id)}>삭제</button>
            </td>
          </tr>
        ))}

      </tbody>
    </table>

    </section >
  )
}

export default ADProductList