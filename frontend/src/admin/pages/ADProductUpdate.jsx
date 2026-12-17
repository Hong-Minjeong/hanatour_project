import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router';

import '../css/ADProductFrom.css';

function ADProductUpdate() {
  // 라우터 주소의 :package_id 값 (예: /admin/adproducts/4/edit -> '4')
  const { package_id } = useParams();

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

  // [수정 페이지 추가] DB에 저장돼 있던 기존 사진 파일명
  const [oldThumb, setOldThumb] = useState('');

  // 새로 고른 사진 파일 + 미리보기 주소 (사진을 바꿀 때만 사용)
  const [file, setFile] = useState(null);

  const navigate = useNavigate();

  // [수정 페이지 추가] 처음 들어왔을 때 기존 상품 정보 불러와서 입력칸 채우기
  useEffect(() => {
    axios.get(`http://localhost:9070/packages/${package_id}`)
      .then((res) => {
        const item = res.data;
        setForm({
          title: item.title,
          region_code: item.region_code,
          type: item.type,
          departure: item.departure,
          places: item.places,
          period_text: item.period_text,
          min_price: item.min_price
        });
        setOldThumb(item.thumbnail);
      })
      .catch((err) => console.log(err));
  }, [package_id]);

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

    // [수정 페이지] 사진은 필수 아님 -> 안 고르면 기존 사진 그대로 유지

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, value);
    });
    // 새 사진을 골랐을 때만 파일 보내기
    if (file) formData.append('thumbnail', file);

    // 수정은 PUT + 주소에 상품 번호
    axios.put(`http://localhost:9070/packages/${package_id}`, formData)
      .then(() => {
        alert('상품 수정이 완료되었습니다.');
        navigate('/admin/adproducts');
      })
      .catch((err) => {
        console.log(err);
        alert('상품 수정에 실패했습니다.');
      });
  };

  return (
    <section className='adProductForm'>
      <div className='formHead'>
        <h2>상품 수정</h2>
        <button type='submit' form='productForm' className='proSubmitBtn'>상품 수정</button>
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
                {/* 새 파일을 골랐으면 새 파일명, 아니면 기존 파일명 */}
                <p className='currentFile'>
                  현재 파일: <strong>{file ? file.name : (oldThumb || '없음')}</strong>
                  {file && <span style={{ color: '#2a7de1' }}> (새로 선택됨)</span>}
                </p>
                <input type='file' name='thumbnail' accept='image/*' onChange={handleFileChange} />
                <p style={{ fontSize: '12px', color: '#888', marginTop:'5px'}}>사진을 선택하지 않으면 기존 사진이 유지됩니다.</p>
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

export default ADProductUpdate;