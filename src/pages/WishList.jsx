import React, { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import "./css/WishList.scss";

const SIDEBAR_MENUS = [
  { key: "bookings", label: "예약내역", path: "/bookinglist" },
  { key: "wishlist", label: "찜", active: true },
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

const CATEGORY_TABS = [
  { key: "ALL", label: "전체" },
  { key: "PACKAGE", label: "패키지" },
  { key: "HOTEL", label: "호텔/펜션" },
  { key: "TOUR", label: "투어/입장권" },
];

const DEFAULT_WISHLIST = [
  {
    id: "WISH-20261201-01",
    title:
      "[출발확정] 오사카/교토/고베 3일 #일본야타이(포장마차)즐기기 #교토산책 #낭만항구고베 #오사카시내호텔숙박",
    badge: "해외",
    category: "PACKAGE",
    image:
      "https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=600&q=80",
    travelDate: "2026.12.01",
    price: 799900,
  },
  {
    id: "WISH-20261201-02",
    title:
      "[출발확정] 오사카/교토/고베 3일 #일본야타이(포장마차)즐기기 #교토산책 #낭만항구고베 #오사카시내호텔숙박",
    badge: "해외",
    category: "PACKAGE",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=600&q=80",
    travelDate: "2026.12.01",
    price: 799900,
  },
];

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

function normalizeCategory(rawCat, badge) {
  const text = `${rawCat || ""} ${badge || ""}`.toUpperCase();
  if (text.includes("HOTEL") || text.includes("호텔") || text.includes("펜션")) {
    return "HOTEL";
  }
  if (text.includes("TOUR") || text.includes("투어") || text.includes("입장권")) {
    return "TOUR";
  }
  return "PACKAGE";
}

function normalizeWishItem(raw, index = 0) {
  if (!raw || typeof raw !== "object") return null;

  const item = raw.product || raw.item || raw.wish || raw;
  const title =
    item.title ||
    item.productName ||
    item.name ||
    "[출발확정] 찜한 여행 상품";

  const price = toNumber(
    item.price ?? item.totalPrice ?? item.productPrice ?? item.amount,
    799900
  );

  const badge = item.badge || item.region || "해외";
  const category = normalizeCategory(item.category || item.type, badge);

  return {
    id: item.id || item.productId || item.code || `WISH-${Date.now()}-${index}`,
    title,
    badge,
    category,
    image:
      item.image ||
      item.img ||
      item.thumbnail ||
      "https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=600&q=80",
    travelDate:
      item.travelDate ||
      item.date ||
      item.departureDate ||
      "2026.12.01",
    price,
  };
}

export default function Wishlist() {
  const location = useLocation();
  const navigate = useNavigate();

    const [wishlist, setWishlist] = useState(
    () => JSON.parse(localStorage.getItem("wishlist")) || []
  );
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [compareIds, setCompareIds] = useState(() =>
    wishlist.slice(0, 2).map((item) => item.id)
  );

  // const initialWishlist = useMemo(() => {
  //   const collected = [];

  //   const stateSource = location.state?.wishlist || location.state?.wishItems || location.state;
  //   if (Array.isArray(stateSource)) {
  //     stateSource.forEach((entry, idx) => {
  //       const norm = normalizeWishItem(entry, idx);
  //       if (norm) collected.push(norm);
  //     });
  //   } else if (stateSource && typeof stateSource === "object") {
  //     const norm = normalizeWishItem(stateSource, 0);
  //     if (norm) collected.push(norm);
  //   }

  //   try {
  //     const storageKeys = [
  //       "wishlist",
  //       "wishList",
  //       "myWishlist",
  //       "likedProducts",
  //       "favorites",
  //       "jjimList",
  //     ];

  //     for (const key of storageKeys) {
  //       const rawStr = localStorage.getItem(key);
  //       if (!rawStr) continue;
  //       const parsed = JSON.parse(rawStr);

  //       if (Array.isArray(parsed)) {
  //         parsed.forEach((entry, idx) => {
  //           const norm = normalizeWishItem(entry, idx);
  //           if (norm) collected.push(norm);
  //         });
  //       } else if (parsed && typeof parsed === "object") {
  //         const norm = normalizeWishItem(parsed, 0);
  //         if (norm) collected.push(norm);
  //       }
  //     }
  //   } catch (err) {
  //     // localStorage 파싱 실패 시 무시
  //   }

  //   const deduped = [];
  //   collected.forEach((item) => {
  //     if (!deduped.some((existing) => existing.id === item.id && existing.title === item.title)) {
  //       deduped.push(item);
  //     }
  //   });

  //   return deduped.length > 0 ? deduped : DEFAULT_WISHLIST;
  // }, [location.state]);

  // const [wishlist, setWishlist] = useState(initialWishlist);
  // const [selectedCategory, setSelectedCategory] = useState("ALL");
  // const [compareIds, setCompareIds] = useState(() =>
  //   initialWishlist.slice(0, 2).map((item) => item.id)
  // );

  const syncStorage = (nextList) => {
    try {
      localStorage.setItem("wishlist", JSON.stringify(nextList));
    } catch (err) {
      // 저장 실패 시 무시
    }
  };

  const filteredList = useMemo(() => {
    if (selectedCategory === "ALL") return wishlist;
    return wishlist.filter((item) => item.category === selectedCategory);
  }, [wishlist, selectedCategory]);

  const handleToggleCompare = (id) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const handleDeleteItem = (id) => {
    setWishlist((prev) => {
      const next = prev.filter((item) => item.id !== id);
      syncStorage(next);
      return next;
    });
    setCompareIds((prev) => prev.filter((itemId) => itemId !== id));
  };

  const handleDeleteAll = () => {
    setWishlist([]);
    setCompareIds([]);
    syncStorage([]);
  };

  const handleGoCompare = () => {
    const selectedItems = wishlist.filter((item) => compareIds.includes(item.id));
    navigate("/compare", {
      state: {
        compareItems: selectedItems.length > 0 ? selectedItems : wishlist.slice(0, 2),
      },
    });
  };

  const compareCount = compareIds.filter((id) =>
    wishlist.some((item) => item.id === id)
  ).length;

  return (
    <div className="wishlistPage">
      <div className="wishlistInner">
        {/* PC 왼쪽 마이페이지 사이드바 (태블릿/모바일 숨김) */}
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

        {/* 오른쪽 찜 메인 영역 */}
        <main className="wishlistMainArea">
          <h1 className="wishlistTitle">찜</h1>

          {/* 카테고리 필터 pill */}
          <div className="wishlistFilterRow" role="tablist" aria-label="찜 카테고리 필터">
            {CATEGORY_TABS.map((tab) => {
              const isActive = selectedCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filterPillBtn ${isActive ? "is-active" : ""}`}
                  onClick={() => setSelectedCategory(tab.key)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 전체삭제 버튼 줄 */}
          <div className="wishlistActionBar">
            <button
              type="button"
              className="deleteAllBtn"
              onClick={handleDeleteAll}
              disabled={filteredList.length === 0}
            >
              전체삭제
            </button>
          </div>

          {/* 찜 상품 카드 목록 */}
          <div className="wishlistCardList">
            {filteredList.length === 0 ? (
              <div className="wishlistEmptyBox">찜한 상품이 없습니다.</div>
            ) : (
              filteredList.map((item) => {
                const isCompared = compareIds.includes(item.id);
                return (
                  <article key={item.id} className="wishlistCard">
                    <div className="wishlistThumbWrap">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="wishlistThumb"
                      />
                    </div>

                    <div className="wishlistInfoCol">
                      <div className="wishlistTitleGroup">
                        <h2 className="wishlistItemTitle">{item.title}</h2>
                        {item.badge && (
                          <span className="wishlistBadge">{item.badge}</span>
                        )}
                      </div>

                      <div className="wishlistBottomMetaRow">
                        <div className="wishlistSpecGroup">
                          <p className="wishlistMetaRow">
                            <span className="metaLabel">여행날짜</span>
                            <span className="metaDate">{item.travelDate}</span>
                          </p>
                          <p className="wishlistMetaRow">
                            <span className="metaLabel">상품금액</span>
                            <strong className="metaPrice">
                              {formatWon(item.price)}
                            </strong>
                          </p>
                        </div>

                        <div className="wishlistCardBtns">
                          <button
                            type="button"
                            className={`compareAddBtn ${isCompared ? "is-selected" : ""}`}
                            onClick={() => handleToggleCompare(item.id)}
                          >
                            {isCompared ? "비교함 담김" : "비교함 담기"}
                          </button>
                          <button
                            type="button"
                            className="itemDeleteBtn"
                            onClick={() => handleDeleteItem(item.id)}
                          >
                            삭제
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>

          {/* 모바일/태블릿 하단 비교하기 CTA 바 */}
          {compareCount > 0 && (
            <div className="compareCtaWrap">
              <button
                type="button"
                className="compareCtaBtn"
                onClick={handleGoCompare}
              >
                {compareCount}개 상품 비교하기
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}