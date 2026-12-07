// 상품 1개. 정보 따로 받음

function PackageItem({ item }) {
  // 카드마다 따로 펼침
  const [isOpen, setIsOpen] = useState(false); 
  return (
    <li>
      <img src={`${process.env.PUBLIC_URL}/images/product/${item.img}`} alt={item.title} />
      <h3>{item.title}</h3>
      <p>{item.price.toLocaleString()}원~</p>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>판매상품보기</button>
      
      {/* 펼쳤을 때 달력 + 출발일 목록 */}
      {isOpen && <DepartureCalendar />} 
    </li>
  );
}