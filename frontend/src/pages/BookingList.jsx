import React, { useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import "./css/BookingList.scss";

const SIDEBAR_MENUS = [
  { key: "bookings", label: "예약내역", active: true },
  { key: "cart", label: "찜", path: "/wishlist" },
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

const STORAGE_KEYS = [
  "bookings",
  "myBookings",
  "bookingList",
  "latestBooking",
  "bookingDoneData",
];

function resolvePublicImage(src) {
  const fallback = `${process.env.PUBLIC_URL}/images/productlist/osaka.jpg`;
  if (!src) return fallback;
  if (/^https?:\/\//i.test(src)) return src;
  if (src.startsWith(process.env.PUBLIC_URL)) return src;
  const cleaned = src.replace(/^\/+/, "");
  return `${process.env.PUBLIC_URL}/${cleaned}`;
}

function CalendarIcon({ className = "" }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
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
  const title = item.title || item.productName || item.name;
  if (!title) return null;

  const price = toNumber(
    item.totalPrice ?? item.price ?? item.productPrice ?? item.amount,
    0
  );
  const discount = toNumber(item.discountPrice ?? item.discount, 0);
  const finalPrice = Math.max(price - discount, 0);
  const bookingId = item.id || item.bookingNumber || `BK-${title}`;

  return {
    id: bookingId,
    productId: item.productId || item.goodsId || item.itemId || "1001",
    title,
    badge: item.badge || item.category || "해외",
    image: resolvePublicImage(item.image || item.img || item.thumbnail),
    period: item.period || item.dateRange || "",
    route: item.route || item.routeAndPeople || item.people || "성인 1명",
    bookingNumber: item.bookingNumber || item.reservationNumber || "000-0000-00000",
    isOpen: true,
    itinerary:
      Array.isArray(item.itinerary) && item.itinerary.length > 0
        ? item.itinerary
        : [
            { day: "1일차", date: item.period || "", desc: "출발 및 이동" },
            { day: "2일차", date: "", desc: "현지 일정" },
            { day: "3일차", date: "", desc: "귀국 이동" },
          ],
    productPrice: price,
    discountPrice: discount,
    totalPrice: finalPrice,
    paymentMethod: item.paymentMethod || "신용카드",
    mileage: item.mileage || "0",
  };
}

function removeBookingFromStorage(targetId) {
  try {
    for (const key of STORAGE_KEYS) {
      const rawStr = localStorage.getItem(key);
      if (!rawStr) continue;
      const parsed = JSON.parse(rawStr);

      if (Array.isArray(parsed)) {
        const filtered = parsed.filter((entry) => {
          const norm = normalizeUserBooking(entry);
          return norm ? norm.id !== targetId : true;
        });
        localStorage.setItem(key, JSON.stringify(filtered));
      } else if (parsed && typeof parsed === "object") {
        const norm = normalizeUserBooking(parsed);
        if (norm && norm.id === targetId) {
          localStorage.removeItem(key);
        }
      }
    }
  } catch (e) {
    // 무시
  }
}

export default function BookingList() {
  const location = useLocation();

  const initialBookings = useMemo(() => {
    const stateBooking = normalizeUserBooking(location.state);
    const savedList = [];

    try {
      for (const key of STORAGE_KEYS) {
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
      // 무시
    }

    const merged = [];
    if (stateBooking) merged.push(stateBooking);
    savedList.forEach((item) => {
      if (!merged.some((m) => m.id === item.id)) {
        merged.push(item);
      }
    });

    return merged;
  }, [location.state]);

  const [bookings, setBookings] = useState(initialBookings);

  const toggleDetail = (id) => {
    setBookings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isOpen: !item.isOpen } : item
      )
    );
  };

  const handleCancelBooking = (id) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
    removeBookingFromStorage(id);
  };

  return (
    <div className="bookingListPage">
      <div className="bookingListInner">
        <aside className="mypageSidebar" aria-label="마이페이지 메뉴">
          <h2 className="mypageTitle">마이페이지</h2>
          <ul className="mypageMenuList">
            {SIDEBAR_MENUS.map((menu) => (
              <li
                key={menu.key}
                className={`mypageMenuItem ${menu.active ? "is-active" : ""}`}
              >
                {menu.path ? (
                  <Link to={menu.path}>{menu.label}</Link>
                ) : (
                  <a href={`#${menu.key}`} onClick={(e) => e.preventDefault()}>
                    {menu.label}
                  </a>
                )}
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

        <main className="bookingMainArea">
          <h1 className="bookingMainTitle">예약내역</h1>
          <p className="bookingCountText">
            총 <strong>{bookings.length}</strong>건
          </p>
          <div className="bookingHeaderLine" />

          {bookings.length === 0 ? (
            <div className="bookingEmptyBox">
              <p>예약한 여행 상품 내역이 없습니다.</p>
            </div>
          ) : (
            <div className="bookingCardList">
              {bookings.map((item) => (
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

                      {item.period && (
                        <p className="bookingMetaLine">
                          <CalendarIcon className="metaIcon" />
                          <span>{item.period}</span>
                        </p>
                      )}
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
                          <Link
                            to={`/product/${item.productId || "1001"}`}
                            className="productDetailBtn"
                          >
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
                            <img
                              src={`${process.env.PUBLIC_URL}/images/hand-coins-line-regular.png`}
                              alt="결제 정보 아이콘"
                              className="sectionPurpleIcon"
                              width="20"
                              height="20"
                            />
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
                            onClick={() => handleCancelBooking(item.id)}
                          >
                            예약취소
                          </button>
                        </div>
                      </section>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}