import React from "react";
import { useLocation, useNavigate } from "react-router";
import "./css/BookingDone.scss";

const DEFAULT_BOOKING = {
  title:
    "[출발확정] 오사카/교토/고베 3일 #일본야타이(포장마차)즐기기 #교토산책 #낭만항구고베 #오사카시내호텔숙박",
  badge: "해외",
  thumbnail: `${process.env.PUBLIC_URL}/images/productlist/osaka_01.png`,
  period: "2026.12.01(화) ~ 2026.12.03(목)",
  duration: "2박 3일",
  routeAndPeople: "인천 출발 오사카 도착 성인 1명",
  reservationNumber: "000-0000-00000",
  totalPrice: 699900,
};

function resolvePublicImage(src, fallback) {
  if (!src) return fallback;
  if (/^https?:\/\//i.test(src)) return src;
  if (src.startsWith(process.env.PUBLIC_URL)) return src;
  const cleaned = src.replace(/^\/+/, "");
  return `${process.env.PUBLIC_URL}/${cleaned}`;
}

function formatPrice(value) {
  if (typeof value === "number" && !Number.isNaN(value)) {
    return `${value.toLocaleString()}원`;
  }
  if (typeof value === "string") {
    const numeric = Number(value.replace(/[^0-9]/g, ""));
    if (!Number.isNaN(numeric) && value.trim() !== "") {
      return `${numeric.toLocaleString()}원`;
    }
    return value;
  }
  return "0원";
}

function getLatestStoredBooking() {
  try {
    const raw = localStorage.getItem("bookings");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed[0];
    if (parsed && typeof parsed === "object") return parsed;
  } catch (e) {
    // 무시
  }
  return null;
}

export default function BookingDone() {
  const navigate = useNavigate();
  const location = useLocation();

  const stored = getLatestStoredBooking() || {};
  const rawState = location.state?.booking || location.state || {};
  const source = Object.keys(rawState).length > 0 ? rawState : stored;

  const booking = {
    ...DEFAULT_BOOKING,
    ...source,
    title: source.title || DEFAULT_BOOKING.title,
    badge: source.badge ?? DEFAULT_BOOKING.badge,
    thumbnail: resolvePublicImage(
      source.thumbnail || source.image,
      DEFAULT_BOOKING.thumbnail
    ),
    period: source.period || DEFAULT_BOOKING.period,
    duration: source.duration || DEFAULT_BOOKING.duration,
    routeAndPeople:
      source.routeAndPeople || source.route || DEFAULT_BOOKING.routeAndPeople,
    reservationNumber:
      source.reservationNumber ||
      source.bookingNumber ||
      DEFAULT_BOOKING.reservationNumber,
    totalPrice:
      source.totalPrice !== undefined
        ? source.totalPrice
        : source.price !== undefined
        ? source.price
        : DEFAULT_BOOKING.totalPrice,
  };

  return (
    <div className="bookingDoneWrap">
      <main className="bookingInner">
        <section className="bookingHero">
          <div className="checkIconCircle" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M5.5 12.5L10.2 17.2L18.8 7.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h1 className="bookingCompleteText">예약이 완료되었습니다!</h1>
        </section>

        <section className="bookingTicket" aria-label="예약 내역">
          <div className="ticketBody">
            <div className="ticketThumb">
              <img src={booking.thumbnail} alt={booking.title} />
            </div>

            <div className="ticketDetails">
              <p className="ticketTitle">
                <span>{booking.title}</span>
                {booking.badge && (
                  <span className="ticketBadge">{booking.badge}</span>
                )}
              </p>

              <ul className="ticketMetaList">
                <li className="ticketMetaItem">
                  <span className="metaIcon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <rect
                        x="3.5"
                        y="5.5"
                        width="17"
                        height="15"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M3.5 10H20.5M8 3.5V7M16 3.5V7"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <div className="metaContent dateMeta">
                    <span className="dateRange">{booking.period}</span>
                    {booking.duration && (
                      <span className="stayDuration">{booking.duration}</span>
                    )}
                  </div>
                </li>

                <li className="ticketMetaItem">
                  <span className="metaIcon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                  <div className="metaContent">
                    <span>{booking.routeAndPeople}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <hr className="ticketCutLine" />

          <div className="ticketFooter">
            <div className="footerCell">
              <span className="footerLabel">예약번호</span>
              <strong className="footerValue">{booking.reservationNumber}</strong>
            </div>

            <div className="footerCell">
              <span className="footerLabel">결제금액</span>
              <strong className="footerValue">
                {formatPrice(booking.totalPrice)}
              </strong>
            </div>
          </div>
        </section>

        <div className="bookingActions">
          <button
            type="button"
            className="btnHistory"
            onClick={() => navigate("/bookinglist")}
          >
            예약내역 확인하기
          </button>
          <button
            type="button"
            className="btnMain"
            onClick={() => navigate("/")}
          >
            메인으로 이동
          </button>
        </div>
      </main>
    </div>
  );
}