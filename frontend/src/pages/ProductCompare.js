import React, { Fragment, useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import { packageList } from "../data/products";
import "./css/ProductCompare.scss";

// products.js에서 id로 출발상품을 찾아 비교표에 맞는 이름으로 바꾸기
function findRealInfo(productId) {
  const found = packageList
    .flatMap((pkg) => pkg.departures)
    .find((d) => d.id === Number(productId));
  if (!found) return {};

  // '호텔 3.5성급, 쇼핑 1회, 현지 투어매니저 있음' → 3조각으로 나누기
  const [, shopping, guide] = found.hotel.split(", ");

  return {
    code: found.productCode,
    reservationStatus: `잔여 ${found.seats}석`,
    departureDate: found.departAt.split(" ")[0],
    period: found.schedule.split(" ").slice(-2).join(" "),
    cities: found.visitCities,
    airline: found.airline,
    departureInfo: `${found.departAt} → ${found.departArriveAt} · ${found.departFlight}`,
    arrivalInfo: `${found.returnAt} → ${found.returnArriveAt} · ${found.returnFlight}`,
    shoppingCount: shopping.replace("쇼핑 ", ""),
    localGuide: guide,
  };
}

const list = (lines) => (
  <ul className="compareBulletList">
    {lines.map((line, i) => (
      <li key={i}>{line}</li>
    ))}
  </ul>
);

const twoLines = (first, second) => (
  <>
    <div>{first}</div>
    <div className="subInfoText">{second}</div>
  </>
);

// filters: 이 카테고리가 체크되면 보이는 행
const COMPARE_SECTIONS = [
  {
    title: "기본정보",
    rows: [
      { label: "예약현황", filters: ["예약현황"], render: (item) => item.reservationStatus },
      { label: "POINT", filters: ["POINT"], render: (item) => item.point },
    ],
  },
  {
    title: "일정",
    rows: [
      { label: "출발일", filters: ["출발일"], render: (item) => item.departureDate },
      { label: "여행기간", filters: ["여행기간"], render: (item) => item.period },
      { label: "방문도시", filters: ["방문도시"], render: (item) => item.cities },
      { label: "이용항공", filters: ["이용항공"], render: (item) => item.airline },
      { label: "출발 / 도착", filters: ["출발", "도착"], render: (item) => twoLines(item.departureInfo, item.arrivalInfo) },
    ],
  },
  {
    title: "선택관광/쇼핑",
    rows: [
      { label: "선택관광", filters: ["선택관광"], render: (item) => list(item.optionalTours) },
      { label: "쇼핑횟수", filters: ["쇼핑횟수"], render: (item) => item.shoppingCount },
      { label: "자유일정", filters: ["자유일정"], render: (item) => item.freeSchedule },
      { label: "인솔 / 현지", filters: ["인솔 투어매니저", "현지투어매니저"], render: (item) => twoLines(item.escortGuide, item.localGuide) },
    ],
  },
  {
    title: "포함/불포함/선택경비",
    rows: [
      { label: "포함내역", filters: ["포함내역"], render: (item) => list(item.included) },
      { label: "불포함내역", filters: ["불포함내역"], render: (item) => list(item.excluded) },
      { label: "선택경비", filters: ["불포함내역"], render: (item) => list(item.optionalExpense) },
    ],
  },
];

const FILTER_CATEGORIES = [
  "쇼핑횟수",
  "예약현황",
  "출발일",
  "인솔 투어매니저",
  "불포함내역",
  "선택관광",
  "출발",
  "여행기간",
  "자유일정",
  "이용항공",
  "POINT",
  "현지투어매니저",
  "포함내역",
  "도착",
  "방문도시",
];

const DEFAULT_COMPARE_PRODUCTS = [
  {
    id: "CMP-01",
    productId: "1001",
    title:
      "[출발확정] 오사카/교토/고베 3일 #일본야타이(포장마차)즐기기 #교토산책 #낭만항구고베 #오사카시내호텔숙박",
    code: "JOP1312612017C9",
    priceLabel: "성인 1인",
    price: 699900,
    image: `${process.env.PUBLIC_URL}/images/productlist/osaka_01.webp`,
    reservationStatus: "출발확정 / 잔여 10석",
    point: "선착순할인",
    departureDate: "2026.12.01(화)",
    period: "2박 3일",
    cities: "오사카(1)-교토-오사카(1)-고베",
    airline: "저비용항공사",
    departureInfo: "2026.12.01(화) 08:40 - ZE0601 · 총 2시간 15분 소요",
    arrivalInfo: "2026.12.04(금) 14:45 - ZE0602 · 총 2시간 55분 소요",
    optionalTours: ["동방명주 전망대 + 역사 전시관", "마사지 서비스(A석)"],
    shoppingCount: "1회",
    freeSchedule: "자유일정 없음",
    escortGuide: "인솔 투어매니저 동행",
    localGuide: "현지 투어매니저 안내",
    included: [
      "[교통] 왕복항공권, 전용 차량비",
      "[제세금] 국내공항세, 현지공항세, 관광진흥개발기금, 여행자보험",
      "[숙박] 호텔 숙박비",
      "[식사] 일정표 표기 식사",
    ],
    excluded: [
      "[현지 투어매니저/기사 경비] 1인당 전일정 경비 별도 지불",
      "[개인 경비] 물값, 자유시간 시 개인 비용 등",
    ],
    optionalExpense: [
      "[교통] 항공좌석변경(불가)",
      "[숙박] 객실 1인 사용료 별도 문의",
    ],
  },
  {
    id: "CMP-02",
    productId: "1001",
    title:
      "[출발확정] 오사카/교토/나라 3일 #단풍특선 #쇼핑천국 오사카 #역사와문화 교토 #사슴동네 나라 #시내숙박",
    code: "JOP1312612017CL",
    priceLabel: "성인 1인",
    price: 649900,
    image: `${process.env.PUBLIC_URL}/images/productlist/osaka_02.webp`,
    reservationStatus: "예약가능 / 잔여 20석",
    point: "여행페스타, 선착순할인",
    departureDate: "2026.12.01(화)",
    period: "2박 3일",
    cities: "오사카(1)-교토-나라-오사카(1)",
    airline: "저비용항공사",
    departureInfo: "2026.12.01(화) 08:40 - ZE0601 · 총 2시간 15분 소요",
    arrivalInfo: "2026.12.04(금) 14:45 - ZE0602 · 총 2시간 55분 소요",
    optionalTours: ["발 마사지", "상해 마사지 서비스", "역사 전시관"],
    shoppingCount: "0회",
    freeSchedule: "자유일정 있음",
    escortGuide: "인솔 투어매니저 동행",
    localGuide: "현지 투어매니저 안내",
    included: [
      "[교통] 왕복항공권, 전용 차량비",
      "[제세금] 국내공항세, 현지공항세, 관광진흥개발기금, 여행자보험",
      "[숙박] 호텔 숙박비",
      "[식사] 일정표 표기 식사",
    ],
    excluded: [
      "[현지 투어매니저/기사 경비] 1인당 전일정 경비 별도 지불",
      "[개인 경비] 물값, 자유시간 시 개인 비용 등",
    ],
    optionalExpense: [
      "[교통] 항공좌석변경(불가)",
      "[숙박] 객실 1인 사용료 별도 문의",
    ],
  },
];

function normalizeCompareItem(raw, idx) {
  if (!raw || typeof raw !== "object") return DEFAULT_COMPARE_PRODUCTS[idx % 2];
  const base = DEFAULT_COMPARE_PRODUCTS[idx % DEFAULT_COMPARE_PRODUCTS.length];
  const rawPrice = Number(String(raw.price ?? base.price).replace(/[^0-9]/g, ""));

  const productId = raw.productId || String(raw.id).split("-").pop();
  const real = findRealInfo(productId);

  return {
    ...base,
    ...raw,
    ...real,
    id: raw.id || `CMP-${idx + 1}`,
    productId,
    title: raw.title || raw.name || base.title,
    code: real.code || raw.code || base.code,
    price: Number.isNaN(rawPrice) ? base.price : rawPrice,
    image: raw.image || raw.img || base.image,
    optionalTours: Array.isArray(raw.optionalTours)
      ? raw.optionalTours
      : base.optionalTours,
    included: Array.isArray(raw.included) ? raw.included : base.included,
    excluded: Array.isArray(raw.excluded) ? raw.excluded : base.excluded,
    optionalExpense: Array.isArray(raw.optionalExpense)
      ? raw.optionalExpense
      : base.optionalExpense,
  };
}

export default function ProductCompare() {
  const location = useLocation();

  const compareList = useMemo(() => {
    const passed = location.state?.products || location.state?.items;
    if (Array.isArray(passed) && passed.length > 0) {
      return passed.slice(0, 2).map(normalizeCompareItem);
    }
    return DEFAULT_COMPARE_PRODUCTS;
  }, [location.state]);

  const [isFilterOpen, setIsFilterOpen] = useState(true);
  const [isMobileModalOpen, setIsMobileModalOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);

  // 체크한 것이 없으면 전체, 있으면 체크한 행만. 행이 하나도 없는 구역은 제목도 숨김
  const visibleSections = COMPARE_SECTIONS.map((section) => ({
    ...section,
    rows: section.rows.filter(
      (row) =>
        selectedFilters.length === 0 ||
        row.filters.some((name) => selectedFilters.includes(name))
    ),
  })).filter((section) => section.rows.length > 0);
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    if (!isMobileModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMobileModalOpen]);

  const toggleFilterItem = (category) => {
    setSelectedFilters((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  const handleResetFilters = () => {
    setSelectedFilters([]);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setShareMessage("비교 페이지 링크가 복사되었습니다.");
      } else {
        setShareMessage(shareUrl);
      }
    } catch (err) {
      setShareMessage("링크 복사에 실패했습니다.");
    }
    setTimeout(() => setShareMessage(""), 2200);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="productComparePage">
      <div className="compareInner">
        <div className="compareHeader">
          <h1 className="compareTitle">상품비교</h1>
          <div className="compareHeaderActions">
            <button
              type="button"
              className="compareActionBtn is-primary"
              onClick={handleShare}
            >
              공유하기
            </button>
            <button
              type="button"
              className="compareActionBtn is-outline"
              onClick={handlePrint}
            >
              인쇄하기
            </button>
          </div>
        </div>

        {shareMessage && (
          <div className="shareToastNotice" role="status">
            {shareMessage}
          </div>
        )}

        {/* 비교 대상 상품 2열 카드 */}
        <div className="compareProductsRow">
          <div className="compareLabelSpacer" aria-hidden="true" />
          <div className="compareProductCards">
            {compareList.map((item) => (
              <article key={item.id} className="compareProductCard">
                <div className="compareThumbWrap">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="compareThumb"
                  />
                </div>
                <h2 className="compareProductTitle">{item.title}</h2>
                <p className="compareProductCode">상품코드 : {item.code}</p>
                <div className="comparePriceBox">
                  <span className="priceUnit">{item.priceLabel}</span>
                  <strong className="priceValue">
                    {item.price.toLocaleString()}원
                  </strong>
                </div>
                <Link
                  to={`/product/${item.productId || "1001"}`}
                  className="compareDetailBtn"
                >
                  상세일정보기
                </Link>
              </article>
            ))}
          </div>
        </div>

        {/* PC 필터 토글 및 카테고리 체크 영역 */}
        <div className="compareFilterSection is-desktop">
          <div className="filterBarTop">
            <button
              type="button"
              className="filterToggleBtn"
              onClick={() => setIsFilterOpen((prev) => !prev)}
              aria-expanded={isFilterOpen}
            >
              <span>카테고리</span>
              <span className="filterToggleIcon">
                {isFilterOpen ? "⌃" : "⌄"}
              </span>
            </button>

            <button
              type="button"
              className="filterResetBtn"
              onClick={handleResetFilters}
            >
              전체취소
            </button>
          </div>

          {isFilterOpen && (
            <div className="filterOptionGrid">
              {FILTER_CATEGORIES.map((category) => {
                const checked = selectedFilters.includes(category);
                return (
                  <label
                    key={category}
                    className={`filterCheckItem ${checked ? "is-checked" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleFilterItem(category)}
                    />
                    <span className="customCheckbox" aria-hidden="true" />
                    <span className="filterCheckLabel">{category}</span>
                  </label>
                );
              })}
            </div>
          )}
        </div>

        {/* 태블릿/모바일 카테고리 트리거 바 */}
        <div className="mobileCategoryTriggerBar">
          <button
            type="button"
            className="mobileCategoryOpenBtn"
            onClick={() => setIsMobileModalOpen(true)}
            aria-expanded={isMobileModalOpen}
          >
            <span>카테고리</span>
            <span className="categoryFilterIcon" aria-hidden="true">
              ⇄
            </span>
          </button>
        </div>

        {/* PC 비교 테이블 */}
        <div className="compareDesktopTableWrap">
          <table className="compareTable">
            <tbody>
              {visibleSections.map((section) => (
                <Fragment key={section.title}>
                  <tr className="sectionGroupRow">
                    <td colSpan={3}>{section.title}</td>
                  </tr>
                  {section.rows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      {compareList.map((item) => (
                        <td key={item.id}>{row.render(item)}</td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* 태블릿/모바일 2열 비교 리스트 (PC와 동일한 섹션/항목/톤 통일) */}
        <div className="compareMobileSpecList">
          {visibleSections.map((section) => (
            <Fragment key={section.title}>
              <div className="mobileSectionBanner">{section.title}</div>
              <div className="mobileSpecGroup">
                {section.rows.map((row) => (
                  <div className="mobileSpecRow" key={row.label}>
                    {compareList.map((item) => (
                      <div className="mobileSpecCell" key={item.id}>
                        <span className="specLabel">{row.label}</span>
                        <div className={`specValue ${row.label === "예약현황" ? "is-accent" : ""}`}>{row.render(item)}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </Fragment>
          ))}
        </div>
      </div>

      {/* 태블릿/모바일 아래에서 위로 올라오는 카테고리 바텀 시트 모달 */}
      <div
        className={`mobileCategoryBackdrop ${isMobileModalOpen ? "is-open" : ""}`}
        onClick={() => setIsMobileModalOpen(false)}
        aria-hidden={!isMobileModalOpen}
      >
        <div
          className={`mobileCategorySheet ${isMobileModalOpen ? "is-open" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label="카테고리 선택"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sheetHandleBar" aria-hidden="true">
            <span />
          </div>

          <div className="sheetHeader">
            <h2 className="sheetTitle">카테고리</h2>
            <button
              type="button"
              className="sheetCloseBtn"
              onClick={() => setIsMobileModalOpen(false)}
              aria-label="닫기"
            >
              ✕
            </button>
          </div>

          <div className="sheetOptionList">
            {FILTER_CATEGORIES.map((category) => {
              const checked = selectedFilters.includes(category);
              return (
                <label
                  key={category}
                  className={`filterCheckItem ${checked ? "is-checked" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleFilterItem(category)}
                  />
                  <span className="customCheckbox" aria-hidden="true" />
                  <span className="filterCheckLabel">{category}</span>
                </label>
              );
            })}
          </div>

          <div className="sheetFooter">
            <button
              type="button"
              className="sheetResetBtn"
              onClick={handleResetFilters}
            >
              전체취소
            </button>
            <button
              type="button"
              className="sheetConfirmBtn"
              onClick={() => setIsMobileModalOpen(false)}
            >
              확인
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}