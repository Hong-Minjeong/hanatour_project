import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';

import '../css/ADProductFrom.css';

function ADProductForm() {

  // 텍스트 입력값 (이미지는 아래 file 상태로 따로 관리)
  const [form, setForm] = useState({
    title: '',
    region_code: '',
    type: '',
    departure: '',
    places: '',
    period_text: '',
    min_price: 0
  });

  // 이미지 파일 - DB에는 파일명만 저장되고, 실제 파일은 서버(backend/uploads)에 저장됨
  const [file, setFile] = useState(null);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'min_price' ? Number(value) : value
    }));
  };

  // 파일 선택 시
  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    setFile(selected);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // thumbnail 컬럼이 NOT NULL이라 사진은 필수
    if (!file) {
      alert('사진을 선택해 주세요.');
      return;
    }

    // 파일을 보내야 하므로 JSON 대신 FormData 사용
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, value);
    });
    formData.append('thumbnail', file); 
    // 서버 upload.single('thumbnail')과 이름이 같아야 함

    axios.post('http://localhost:9070/packages', formData) // Content-Type은 axios가 자동 설정
      .then(() => {
        alert('상품 등록이 완료되었습니다.');
        navigate('/admin/adproducts');
      })
      .catch((err) => {
        console.log(err);
        alert('상품 등록에 실패했습니다.');
      });
  };

  return (
    <section className='adProductForm'>
      <div className='formHead'>
        <h2>상품 등록</h2>
        <button type='submit' form='productForm' className='proSubmitBtn'>상품 등록</button>
      </div>

      <form id='productForm' onSubmit={handleSubmit}>
        <table>
          <tbody>
            <tr>
              <th>상품 제목</th>
              <td><input type='text' name='title' className='full' value={form.title} onChange={handleChange} /></td>
            </tr>

            <tr>
              <th>사진(1장)
                <span> 400*400 권장</span>
              </th>
              <td>
                <input type='file' name='thumbnail' accept='image/*' onChange={handleFileChange}/>
              </td>
            </tr>

            <tr>
              <th>지역</th>
              <td>
                <select name='region_code' value={form.region_code} onChange={handleChange}>
                  <option value=''>선택</option>
                  <option value='osaka'>오사카</option>
                  <option value='tokyo'>도쿄</option>
                </select>
              </td>
            </tr>

            <tr>
              <th>상품 유형</th>
              <td>
                <select name='type' value={form.type} onChange={handleChange}>
                  <option value=''>선택</option>
                  <option value='패키지'>패키지</option>
                  <option value='자유여행'>자유여행</option>
                </select>
              </td>
            </tr>

            <tr>
              <th>출발지</th>
              <td>
                <select name='departure' value={form.departure} onChange={handleChange}>
                  <option value=''>선택</option>
                  <option value='인천/김포출발'>인천/김포출발</option>
                  <option value='부산'>부산</option>
                  <option value='대구'>대구</option>
                  <option value='청주'>청주</option>
                  <option value='제주'>제주</option>
                  <option value='양양'>양양</option>
                </select>
              </td>
            </tr>

            <tr>
              <th>방문도시</th>
              <td><input type='text' name='places' className='full' placeholder='오사카, 고베, 교토' value={form.places} onChange={handleChange} /></td>
            </tr>

            <tr>
              <th>기간</th>
              <td><input type='text' name='period_text' placeholder='3/4일' value={form.period_text} onChange={handleChange} /></td>
            </tr>

            <tr>
              <th>최저가</th>
              <td>
                <input type='number' name='min_price' value={form.min_price} onChange={handleChange} />
                <span className='unit'>원</span>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
    </section>
  );
}

export default ADProductForm;