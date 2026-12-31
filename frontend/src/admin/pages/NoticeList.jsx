import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import "../css/Notice.scss";

const API_URL = "http://localhost:9070/notices";
const PAGE_SIZE = 11;

export default function NoticeList() {
  const navigate = useNavigate();

  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);

  const fetchNotices = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setNotices(res.data);
      setError("");
    } catch (err) {
      console.error("공지사항 목록 조회 실패:", err);
      setError("공지사항 목록을 불러오지 못했습니다.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const totalPages = Math.max(1, Math.ceil(notices.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const pagedNotices = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return notices.slice(start, start + PAGE_SIZE);
  }, [notices, safePage]);

  const isAllPageSelected =
    pagedNotices.length > 0 &&
    pagedNotices.every((item) => selectedIds.includes(item.notice_id));

  const handleToggleAll = (e) => {
    if (e.target.checked) {
      const pageIds = pagedNotices.map((item) => item.notice_id);
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    } else {
      const pageIds = new Set(pagedNotices.map((item) => item.notice_id));
      setSelectedIds((prev) => prev.filter((id) => !pageIds.has(id)));
    }
  };

  const handleToggleOne = (noticeId) => {
    setSelectedIds((prev) =>
      prev.includes(noticeId)
        ? prev.filter((id) => id !== noticeId)
        : [...prev, noticeId]
    );
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) {
      alert("선택한 게시글이 없습니다.");
      return;
    }

    if (!window.confirm("선택한 공지사항을 삭제하시겠습니까?")) return;

    try {
      for (const noticeId of selectedIds) {
        await axios.delete(`${API_URL}/${noticeId}`);
      }
      setSelectedIds([]);
      await fetchNotices();
    } catch (err) {
      console.error("공지사항 삭제 실패:", err);
      alert("삭제 중 오류가 발생했습니다.");
    }
  };

  // 새로 생성된 오늘날짜의 글에 new 표시
  const isNew = (createdAt) => {
    if (!createdAt) return false;
    return new Date(createdAt).toDateString() === new Date().toDateString();
  };

  if (loading) {
    return (
      <section className="adminNoticeList">
        <h2 className="adminPageTitle">공지사항</h2>
        <p>불러오는 중...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="adminNoticeList">
        <h2 className="adminPageTitle">공지사항</h2>
        <p>{error}</p>
      </section>
    );
  }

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
          {pagedNotices.length === 0 ? (
            <tr>
              <td colSpan="6">등록된 공지사항이 없습니다.</td>
            </tr>
          ) : (
            pagedNotices.map((item) => {
              const checked = selectedIds.includes(item.notice_id);
              const d = new Date(item.created_at);
              const shortDate = item.created_at
                ? `${String(d.getFullYear()).slice(2)}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
                : "";

              return (
                <tr key={item.notice_id} className={checked ? "is-selected" : ""}>
                  <td className="colCheck">
                    <input
                      type="checkbox"
                      aria-label={`${item.title} 선택`}
                      checked={checked}
                      onChange={() => handleToggleOne(item.notice_id)}
                    />
                  </td>
                  <td className="colNo">
                    {String(item.notice_id).padStart(2, "0")}
                  </td>
                  <td className="colTitle">
                    <Link
                      to={`/admin/notices/${item.notice_id}`}
                      state={{ notice: item }}
                      className="noticeTitleLink"
                    >
                      <span className="noticeTitleText">{item.title}</span>
                      {item.file_path && (
                        <span className="clipIcon" role="img" aria-label="첨부 이미지 있음">📄</span>
                      )}
                      {isNew(item.created_at) && <span className="newBadge">NEW</span>}
                    </Link>
                  </td>
                  <td className="colAuthor">관리자</td>
                  <td className="colViews">{item.view_count}</td>
                  <td className="colDate">{shortDate}</td>
                </tr>
              );
            })
          )}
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
            onClick={() =>
              setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev))
            }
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