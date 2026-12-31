import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import axios from "axios";
import "./css/BookingList.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";

const API_BASE_URL = "http://localhost:9070";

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

function resolvePublicImage(src) {
  const fallback = `${process.env.PUBLIC_URL}/images/productlist/osaka_01.webp`;
  if (!src) return fallback;
  if (/^https?:\/\//i.test(src)) return src;

  const cleaned = String(src).replace(/^\/+/, "");
  if (cleaned.startsWith("uploads/")) {
    return `${API_BASE_URL}/${cleaned}`;
  }
  if (cleaned.startsWith("images/")) {
    return `${process.env.PUBLIC_URL}/${cleaned}`;
  }
  // if (cleaned.startsWith(process.env.PUBLIC_URL.replace(/^\/+/, ""))) {
  //   return `${process.env.PUBLIC_URL}/${cleaned.replace(
  //     new RegExp(`^${process.env.PUBLIC_URL.replace(/^\/+/, "")}/?`),
  //     ""
  //   )}`;
  // }

  // DB packages.thumbnail에 파일명(예: osaka_01.png)이 오는 경우
  return `${API_BASE_URL}/uploads/${cleaned}`;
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

function formatPaymentMethod(method) {
  if (!method) return "신용카드";
  if (method === "card") return "신용카드";
  return method;
}

function formatPeopleRoute(row) {
  const parts = [];
  if (Number(row.adult_count) > 0) parts.push(`성인 ${row.adult_count}명`);
  if (Number(row.child_count) > 0) parts.push(`아동 ${row.child_count}명`);
  if (Number(row.infant_count) > 0) parts.push(`유아 ${row.infant_count}명`);
  return parts.length > 0 ? parts.join(" · ") : "성인 1명";
}

// DB의 period_text로 일차별 일정 만들기
// 예: '12/01(화) 12:50 → 12/04(금) 18:35 3박 4일'
function makeItinerary(periodText) {
  const text = periodText || "";
  const start = text.match(/^(\d+)\/(\d+)/); // 맨 앞의 출발 월/일
  const days = text.match(/(\d+)일\s*$/); // 맨 뒤의 '4일'
  const totalDays = days ? Number(days[1]) : 3;
  const weekNames = ["일", "월", "화", "수", "목", "금", "토"];

  return Array.from({ length: totalDays }, (_, i) => {
    let date = "";
    if (start) {
      // DB에 연도가 없어서 2026으로 고정
      const d = new Date(2026, Number(start[1]) - 1, Number(start[2]) + i);
      date = `${d.getMonth() + 1}/${d.getDate()}(${weekNames[d.getDay()]})`;
    }

    let desc = "현지 일정";
    if (i === 0) desc = "출발 및 이동";
    else if (i === totalDays - 1) desc = "귀국 이동";

    return { day: `${i + 1}일차`, date, desc };
  });
}

function normalizeServerBooking(row) {
  if (!row || typeof row !== "object") return null;

  const totalPrice = toNumber(row.total_price, 0);
  const discountPrice = toNumber(row.discount_price, 0);
  const productPrice = Math.max(totalPrice + discountPrice, 0);
  const createdDate = row.created_at
    ? new Date(row.created_at).toLocaleDateString("ko-KR")
    : "";

  return {
    id: row.reservation_id,
    productId: row.product_id,
    title: row.title || "예약 상품",
    badge: row.is_canceled ? "취소됨" : "해외",
    image: resolvePublicImage(row.thumbnail || row.image),
    period: createdDate ? `예약일: ${createdDate}` : "",
    route: formatPeopleRoute(row),
    bookingNumber: row.reservation_no || String(row.reservation_id),
    isOpen: false,
    itinerary: makeItinerary(row.period_text),
    productPrice,
    discountPrice,
    totalPrice,
    paymentMethod: formatPaymentMethod(row.payment_method),
    mileage: "0",
  };
}

export default function BookingList() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [needsLogin, setNeedsLogin] = useState(false);

  useEffect(() => {
    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("accessToken") ||
      "";

    if (!token) {
      setNeedsLogin(true);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setErrorMsg("");
    setNeedsLogin(false);

    axios
      .get(`${API_BASE_URL}/reservations/my`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (cancelled) return;
        const rows = Array.isArray(res.data) ? res.data : [];
        const normalized = rows.map(normalizeServerBooking).filter(Boolean);
        setBookings(normalized);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.response?.status === 401) {
          setNeedsLogin(true);
          setErrorMsg(err.response?.data?.error || "로그인이 필요합니다.");
        } else {
          setErrorMsg(
            err.response?.data?.error || "예약내역을 불러오지 못했습니다."
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const toggleDetail = (id) => {
    setBookings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isOpen: !item.isOpen } : item
      )
    );
  };

  const handleCancelBooking = (id) => {
    if (!window.confirm("정말 예약을 취소하시겠습니까?")) return;

    const token =
      localStorage.getItem("token") || localStorage.getItem("accessToken");

    axios.delete(`${API_BASE_URL}/reservations/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(() => {
        setBookings((prev) => prev.filter((item) => item.id !== id));
      })
      .catch((err) => {
        alert(err.response?.data?.error || "예약 취소에 실패했습니다.");
      });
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

          {loading ? (
            <div className="bookingEmptyBox">
              <p>예약내역을 불러오는 중입니다...</p>
            </div>
          ) : needsLogin ? (
            <div className="bookingEmptyBox">
              <p>{errorMsg || "로그인 후 예약내역을 확인할 수 있습니다."}</p>
              <Link to="/login" className="productDetailBtn">
                로그인하러 가기
              </Link>
            </div>
          ) : errorMsg ? (
            <div className="bookingEmptyBox">
              <p>{errorMsg}</p>
            </div>
          ) : bookings.length === 0 ? (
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
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = `${process.env.PUBLIC_URL}/images/productlist/osaka_01.webp`;
                        }}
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
                          <FontAwesomeIcon
                            icon={item.isOpen ? faChevronUp : faChevronDown}
                            className="chevronIcon"
                          />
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