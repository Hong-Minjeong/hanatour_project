import React, { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import "./css/BookingList.scss";

const SIDEBAR_MENUS = [
  { key: "bookings", label: "예약내역", active: true },
  { key: "cart", label: "찜" },
  { key: "mileage", label: "마일리지" },
  { key: "voucher", label: "상품권" },
  { key: "giftcard", label: "기프트카드" },
  { key: "coupon", label: "쿠폰함" },
  { key: "travelers", label: "MY 여행자 관리" },
  { key: "qna", label: "1:1문의" },
  { key: "faq", label: "자주 찾는 질문" },
  { key: "reviews", label: "MY 여행후기" },
  { key: "events", label: "이벤트 참여내역" },
  { key: "contact", label: "견적문의내역" },
  { key: "profile", label: "개인정보" },
];

const DEFAULT_BOOKINGS = [
  {
    id: "BK-20261201-01",
    title:
      "[출발확정] 오사카/교토/고베 3일 #일본야타이(포장마차)즐기기 #교토산책 #낭만항구고베 #오사카시내호텔숙박",
    badge: "해외",
    image:
      "https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=600&q=80",
    period: "2026.12.01(화) ~ 2026.12.03(목) · 2박 3일",
    route: "인천 출발 · 오사카 도착 · 성인 1명",
    bookingNumber: "000-0000-00000",
    isOpen: true,
    itinerary: [
      { day: "1일차", date: "2026.12.01(화)", desc: "인천 → 오사카" },
      { day: "2일차", date: "2026.12.02(수)", desc: "오사카 여행" },
      { day: "3일차", date: "2026.12.03(목)", desc: "오사카 → 인천" },
    ],
    productPrice: 799900,
    discountPrice: 0,
    totalPrice: 799900,
    paymentMethod: "신용카드",
    mileage: "500",
  },
  {
    id: "BK-20261201-02",
    title:
      "[출발확정] 오사카/교토/고베 3일 #일본야타이(포장마차)즐기기 #교토산책 #낭만항구고베 #오사카시내호텔숙박",
    badge: "해외",
    image:
      "https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=600&q=80",
    period: "2026.12.01(화) ~ 2026.12.03(목) · 2박 3일",
    route: "인천 출발 · 오사카 도착 · 성인 1명",
    bookingNumber: "000-0000-00000",
    isOpen: false,
    itinerary: [
      { day: "1일차", date: "2026.12.01(화)", desc: "인천 → 오사카" },
      { day: "2일차", date: "2026.12.02(수)", desc: "오사카 여행" },
      { day: "3일차", date: "2026.12.03(목)", desc: "오사카 → 인천" },
    ],
    productPrice: 799900,
    discountPrice: 0,
    totalPrice: 799900,
    paymentMethod: "신용카드",
    mileage: "500",
  },
];

function CalendarIcon({ className = "" }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function RoutePinIcon({ className = "" }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s-6-5.35-6-11a6 6 0 1 1 12 0c0 5.65-6 11-6 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function PaymentCoinHandIcon({ className = "" }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9.5" cy="6" r="2.3" />
      <circle cx="15.8" cy="6" r="2.3" />
      <path d="M4.5 16.5l4.2 3.7c.6.5 1.5.5 2.1 0l8.4-6.4c.9-.7 1.1-2 .4-2.9-.7-.9-2-1.1-2.9-.4l-5.7 4.3" />
      <path d="M4.5 16.5c-.8-.7-.9-2-.2-2.8.7-.8 1.9-.9 2.7-.2l3.7 3.1" />
    </svg>
  );
}

function SafetyShieldIcon() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M24 5L10 10.6v11.2c0 9.4 6 17.8 14 20.7 8-2.9 14-11.3 14-20.7V10.6L24 5z"
        fill="#69b8cc"
        stroke="#2c7f94"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 24.2l3.8 3.8 7.5-7.6"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function toNumber(val, fallback = 0) {
  if (typeof val === "number" && !Number.isNaN(val)) return val;
  if (typeof val === "string") {
    const cleaned = Number(val.replace(/[^0-9]/g, ""));
    if (!Number.isNaN(cleaned) && val.trim() !== "") return cleaned;
  }
  return fallback;
}

function formatWon(val) {
  return `${toNumber(val, 0).toLocaleString()}원`;
}

function normalizeUserBooking(raw) {
  if (!raw || typeof raw !== "object") return null;

  const item = raw.booking || raw.product || raw.selectedProduct || raw;
  const title =
    item.title ||
    item.productName ||
    item.name ||
    "[출발확정] 선택한 여행 상품 예약내역";

  const price = toNumber(
    item.totalPrice ?? item.price ?? item.productPrice ?? item.amount,
    799900
  );
  const discount = toNumber(item.discountPrice ?? item.discount, 0);
  const finalPrice = Math.max(price - discount, 0);

  return {
    id: item.bookingNumber || item.id || `BK-${Date.now()}`,
    title,
    badge: item.badge || item.category || "해외",
    image:
      item.image ||
      item.img ||
      item.thumbnail ||
      "https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=600&q=80",
    period:
      item.period ||
      item.dateRange ||
      "2026.12.01(화) ~ 2026.12.03(목) · 2박 3일",
    route: item.route || item.people || "인천 출발 · 성인 1명",
    bookingNumber: item.bookingNumber || "2026-1209-0001",
    isOpen: true,
    itinerary:
      Array.isArray(item.itinerary) && item.itinerary.length > 0
        ? item.itinerary
        : [
            { day: "1일차", date: "2026.12.01(화)", desc: "출발지 → 도착지 이동" },
            { day: "2일차", date: "2026.12.02(수)", desc: "현지 자유 및 핵심 투어" },
            { day: "3일차", date: "2026.12.03(목)", desc: "도착지 → 출발지 귀국" },
          ],
    productPrice: price,
    discountPrice: discount,
    totalPrice: finalPrice,
    paymentMethod: item.paymentMethod || "신용카드",
    mileage: item.mileage || "500",
  };
}

export default function BookingList() {
  const location = useLocation();
  const navigate = useNavigate();

  const initialBookings = useMemo(() => {
    const stateBooking = normalizeUserBooking(location.state);
    const savedList = [];

    try {
      const keys = [
        "bookings",
        "myBookings",
        "bookingList",
        "latestBooking",
        "bookingDoneData",
      ];
      for (const key of keys) {
        const rawStr = localStorage.getItem(key);
        if (!rawStr) continue;
        const parsed = JSON.parse(rawStr);
        if (Array.isArray(parsed)) {
          parsed.forEach((entry) => {
            const norm = normalizeUserBooking(entry);
            if (norm) savedList.push(norm);
          });
        } else {
          const norm = normalizeUserBooking(parsed);
          if (norm) savedList.push(norm);
        }
      }
    } catch (e) {
      // 저장소 데이터 파싱 실패 시 무시
    }

    const merged = [];
    if (stateBooking) merged.push(stateBooking);
    savedList.forEach((item) => {
      if (!merged.some((m) => m.id === item.id && m.title === item.title)) {
        merged.push(item);
      }
    });

    return merged.length > 0 ? [...merged, ...DEFAULT_BOOKINGS] : DEFAULT_BOOKINGS;
  }, [location.state]);

  const [bookings, setBookings] = useState(initialBookings);
  const [canceledIds, setCanceledIds] = useState([]);

  const toggleDetail = (id) => {
    setBookings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isOpen: !item.isOpen } : item
      )
    );
  };

  const handleCancelBooking = (id) => {
    if (canceledIds.includes(id)) return;
    setCanceledIds((prev) => [...prev, id]);
  };

  return (
    <div className="bookingListPage">
      <div className="bookingListInner">
        {/* PC 왼쪽 마이페이지 사이드바 (모바일/태블릿 숨김) */}
        <aside className="mypageSidebar" aria-label="마이페이지 메뉴">
          <h2 className="mypageTitle">마이페이지</h2>
          <ul className="mypageMenuList">
            {SIDEBAR_MENUS.map((menu) => (
              <li
                key={menu.key}
                className={`mypageMenuItem ${menu.active ? "is-active" : ""}`}
              >
                <a href={`#${menu.key}`} onClick={(e) => e.preventDefault()}>
                  {menu.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="safetyBannerBox">
            <SafetyShieldIcon />
            <div className="safetyBannerText">
              <strong>SAFETY</strong>
              <span>&amp;JOY</span>
            </div>
          </div>
        </aside>

        {/* 오른쪽 예약내역 메인 영역 */}
        <main className="bookingMainArea">
          <p className="bookingCountText">
            총 <strong>{bookings.length}</strong>건
          </p>
          <div className="bookingHeaderLine" />

          <div className="bookingCardList">
            {bookings.map((item) => {
              const isCanceled = canceledIds.includes(item.id);

              return (
                <article
                  key={item.id}
                  className={`bookingCard ${item.isOpen ? "is-open" : "is-collapsed"}`}
                >
                  <div className="bookingCardTop">
                    <div className="bookingThumbWrap">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="bookingThumb"
                      />
                    </div>

                    <div className="bookingInfoCol">
                      <div className="bookingTitleRow">
                        <h2 className="bookingTitle">{item.title}</h2>
                        {item.badge && (
                          <span className="bookingBadge">{item.badge}</span>
                        )}
                      </div>

                      <p className="bookingMetaLine">
                        <CalendarIcon className="metaIcon" />
                        <span>{item.period}</span>
                      </p>
                      <p className="bookingMetaLine">
                        <RoutePinIcon className="metaIcon" />
                        <span>{item.route}</span>
                      </p>

                      <div className="bookingBottomRow">
                        <div className="bookingNumWrap">
                          <span className="bookingNumLabel">예약번호</span>
                          <strong className="bookingNumValue">
                            {item.bookingNumber}
                          </strong>
                          {isCanceled && (
                            <span className="canceledTag">취소완료</span>
                          )}
                        </div>

                        <button
                          type="button"
                          className={`detailToggleBtn ${item.isOpen ? "is-filled" : "is-outline"}`}
                          onClick={() => toggleDetail(item.id)}
                        >
                          <span>상세 내역 확인</span>
                          <span className="chevronIcon" aria-hidden="true">
                            {item.isOpen ? "∨" : "∧"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {item.isOpen && (
                    <div className="bookingCardDetail">
                      <section className="detailScheduleBox">
                        <div className="detailSectionHeader">
                          <div className="detailSectionTitle">
                            <CalendarIcon className="sectionPurpleIcon" />
                            <h3>여행일정</h3>
                          </div>
                          <Link to="/detail" className="productDetailBtn">
                            상품 상세 보기
                          </Link>
                        </div>

                        <ul className="timelineList">
                          {item.itinerary.map((step, idx) => (
                            <li key={idx} className="timelineItem">
                              <span className="timelineDay">{step.day}</span>
                              <span className="timelineDate">{step.date}</span>
                              <span className="timelineDesc">{step.desc}</span>
                            </li>
                          ))}
                        </ul>
                      </section>

                      <section className="detailPaymentBox">
                        <div className="detailSectionHeader">
                          <div className="detailSectionTitle">
                            <PaymentCoinHandIcon className="sectionPurpleIcon" />
                            <h3>결제 정보</h3>
                          </div>
                        </div>

                        <div className="paymentRows">
                          <div className="paymentRow">
                            <span className="label">상품 금액</span>
                            <span className="value">
                              {formatWon(item.productPrice)}
                            </span>
                          </div>
                          <div className="paymentRow">
                            <span className="label">할인 금액</span>
                            <span className="value">
                              -{formatWon(item.discountPrice)}
                            </span>
                          </div>

                          <div className="paymentDivider" />

                          <div className="paymentRow is-total">
                            <span className="totalLabel">총 결제 금액</span>
                            <strong className="totalValue">
                              {formatWon(item.totalPrice)}
                            </strong>
                          </div>

                          <div className="paymentRow is-sub">
                            <span className="label">결제 수단</span>
                            <span className="value">{item.paymentMethod}</span>
                          </div>

                          <div className="paymentRow is-sub">
                            <span className="label">마일리지 적립</span>
                            <span className="value">
                              {item.mileage}
                              <span className="mileageCircle">m</span>
                            </span>
                          </div>
                        </div>

                        <div className="cancelBtnWrap">
                          <button
                            type="button"
                            className="cancelBookingBtn"
                            disabled={isCanceled}
                            onClick={() => handleCancelBooking(item.id)}
                          >
                            {isCanceled ? "예약취소 완료" : "예약취소"}
                          </button>
                        </div>
                      </section>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}