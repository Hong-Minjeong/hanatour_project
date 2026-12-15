import React, { useMemo, useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router";
import "../css/Notice.scss";

const INITIAL_NOTICES = [
  { id: 13, title: "공지사항 13", author: "관리자", views: 0, date: "26-11-20", content: "임시테스트입니다.", link: "", fileName: "" },
  { id: 12, title: "Hipster farm-to-table", author: "관리자", views: 0, date: "00-00", content: "공지사항 본문 내용입니다.", link: "", fileName: "" },
  { id: 11, title: "Intelligentsia", author: "관리자", views: 0, date: "00-00", content: "공지사항 본문 내용입니다.", link: "", fileName: "" },
  { id: 10, title: "Viral", author: "관리자", views: 0, date: "00-00", content: "공지사항 본문 내용입니다.", link: "", fileName: "" },
  { id: 9, title: "Church-key", author: "관리자", views: 0, date: "00-00", content: "공지사항 본문 내용입니다.", link: "", fileName: "" },
  { id: 8, title: "Hipster ipsum tattooed brunch I'm baby.", author: "관리자", views: 0, date: "00-00", content: "공지사항 본문 내용입니다.", link: "", fileName: "" },
  { id: 7, title: "Crypto ipsum bitcoin ethereum dogecoin litecoin.", author: "관리자", views: 0, date: "00-00", content: "공지사항 본문 내용입니다.", link: "", fileName: "" },
  { id: 6, title: "Potter ipsum wand elf parchment wingardium.", author: "관리자", views: 0, date: "00-00", content: "공지사항 본문 내용입니다.", link: "", fileName: "" },
  { id: 5, title: "Pirate ipsum arrgh bounty warp jack.", author: "관리자", views: 0, date: "00-00", content: "공지사항 본문 내용입니다.", link: "", fileName: "" },
  { id: 4, title: "Pizza ipsum dolor meat lovers buffalo.", author: "관리자", views: 0, date: "00-00", content: "공지사항 본문 내용입니다.", link: "", fileName: "" },
  { id: 3, title: "Lorem ipsum dolor sit amet consectetur.", author: "관리자", views: 0, date: "00-00", content: "공지사항 본문 내용입니다.", link: "", fileName: "" },
  { id: 2, title: "시스템 정기 점검 안내", author: "관리자", views: 12, date: "26-11-15", content: "정기 점검 안내 내용입니다.", link: "", fileName: "" },
  { id: 1, title: "서비스 오픈 안내", author: "관리자", views: 34, date: "26-11-10", content: "서비스 오픈 안내 내용입니다.", link: "", fileName: "" },
];

const PAGE_SIZE = 11;

export default function NoticeList({ notices: propNotices, setNotices: propSetNotices }) {
  const navigate = useNavigate();
  const outletCtx = useOutletContext() || {};
  const [localNotices, setLocalNotices] = useState(INITIAL_NOTICES);

  const notices = propNotices ?? outletCtx.notices ?? localNotices;
  const setNotices = propSetNotices ?? outletCtx.setNotices ?? setLocalNotices;

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);

  const totalPages = Math.max(1, Math.ceil(notices.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const pagedNotices = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return notices.slice(start, start + PAGE_SIZE);
  }, [notices, safePage]);

  const isAllPageSelected =
    pagedNotices.length > 0 &&
    pagedNotices.every((item) => selectedIds.includes(item.id));

  const handleToggleAll = (e) => {
    if (e.target.checked) {
      const pageIds = pagedNotices.map((item) => item.id);
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    } else {
      const pageIds = new Set(pagedNotices.map((item) => item.id));
      setSelectedIds((prev) => prev.filter((id) => !pageIds.has(id)));
    }
  };

  const handleToggleOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDeleteSelected = () => {
    if (selectedIds.length === 0) {
      alert("삭제할 게시글을 선택해 주세요.");
      return;
    }
    if (!window.confirm(`선택한 ${selectedIds.length}개 게시글을 삭제하시겠습니까?`)) {
      return;
    }
    setNotices((prev) => prev.filter((item) => !selectedIds.includes(item.id)));
    setSelectedIds([]);
  };

  return (
    <section className="adminNoticeList">
      <h2 className="adminPageTitle">공지사항</h2>

      <table className="adminBoardTable">
        <thead>
          <tr>
            <th className="colCheck">
              <input
                type="checkbox"
                aria-label="전체 선택"
                checked={isAllPageSelected}
                onChange={handleToggleAll}
              />
            </th>
            <th className="colNo">번호</th>
            <th className="colTitle">제목</th>
            <th className="colAuthor">글쓴이</th>
            <th className="colViews">조회</th>
            <th className="colDate">날짜</th>
          </tr>
        </thead>
        <tbody>
          {pagedNotices.map((item) => {
            const checked = selectedIds.includes(item.id);
            return (
              <tr key={item.id} className={checked ? "is-selected" : ""}>
                <td className="colCheck">
                  <input
                    type="checkbox"
                    aria-label={`${item.title} 선택`}
                    checked={checked}
                    onChange={() => handleToggleOne(item.id)}
                  />
                </td>
                <td className="colNo">{String(item.id).padStart(2, "0")}</td>
                <td className="colTitle">
                  <Link
                    to={`/admin/notices/${item.id}`}
                    state={{ notice: item }}
                    className="noticeTitleLink"
                  >
                    {item.title}
                  </Link>
                </td>
                <td className="colAuthor">{item.author}</td>
                <td className="colViews">{item.views}</td>
                <td className="colDate">{item.date}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="adminBoardFooter">
        <div className="adminPagination" role="navigation" aria-label="페이지네이션">
          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
            <button
              key={page}
              type="button"
              className={`pageNumBtn ${safePage === page ? "is-active" : ""}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            className="pageNextBtn"
            aria-label="다음 페이지"
            onClick={() => setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev))}
            disabled={safePage >= totalPages}
          >
            »
          </button>
        </div>

        <div className="adminBoardActions">
          <button
            type="button"
            className="iconActionBtn"
            aria-label="선택 삭제"
            onClick={handleDeleteSelected}
          >
            🗑
          </button>
          <button
            type="button"
            className="iconActionBtn"
            aria-label="글쓰기"
            onClick={() => navigate("/admin/notices/new")}
          >
            ✎
          </button>
        </div>
      </div>
    </section>
  );
}