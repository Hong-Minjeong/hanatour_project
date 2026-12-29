import { useParams } from "react-router";

import ProductSummary from "./ProductDetail/ProductSummary";
import SchedulePriceTable from "./ProductDetail/SchedulePriceTable";
import ReservationBox from "./ProductDetail/ReservationBox";

import { packageList } from "../data/products";

import '../pages/css/ProductDetail.css'

function ProductDetail() {
  const { productId } = useParams();
  const id = Number(productId);

  // 이 상품이 들어 있는 패키지를 찾고, 그 안에서 상품을 찾기
  const pkg = packageList.find((p) => p.departures.some((d) => d.id === id));
  const product = pkg?.departures.find((d) => d.id === id);

  if (!product) return <p>상품을 찾을 수 없습니다.</p>;

  return (
    <section className="productDetail">
      <ProductSummary product={product} pkg={pkg} />
      <div className="campaign">
        <img src={`${process.env.PUBLIC_URL}/images/productlist/camp1.webp`} alt="안심결제 캠페인"/>
        <img src={`${process.env.PUBLIC_URL}/images/productlist/camp2.webp`}alt="소비자 중심 경영 실천"/>
      </div>

      <div className="detailBody">
        <SchedulePriceTable product={product} />
        <ReservationBox product={product} pkg={pkg} />
      </div>
    </section>
  );
}

export default ProductDetail