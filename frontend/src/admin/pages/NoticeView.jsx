import React from "react";
import { useLocation, useNavigate, useOutletContext, useParams } from "react-router";
import "../css/Notice.scss";

const FALLBACK_NOTICE = {
  id: 13,
  title: "공지사항13",
  author: "관리자",
  date: "26-11-20 14:43",
  content: "임시테스트입니다.",
};

export default function NoticeView({ notices: propNotices, setNotices: propSetNotices }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const outletCtx = useOutletContext() || {};

  const notices = propNotices ?? outletCtx.notices ?? [];
  const setNotices = propSetNotices ?? outletCtx.setNotices;

  const found = notices.find((item) => String(item.id) === String(id));
  const notice = location.state?.notice || found || { ...FALLBACK_NOTICE, id };

  const handleDelete = () => {
    if (!window.confirm("이 게시글을 삭제하시겠습니까?")) return;
    if (setNotices) {
      setNotices((prev) => prev.filter((item) => String(item.id) !== String(notice.id)));
    }
    navigate("/admin/notices");
  };

  const handleEdit = () => {
    navigate(`/admin/notices/${notice.id}/edit`, { state: { notice } });
  };

  return (
    <section className="adminNoticeView">
      <button
        type="button"
        className="backLinkBtn"
        onClick={() => navigate("/admin/notices")}
      >
        &lt; 뒤로가기
      </button>

      <div className="noticeViewHeader">
        <h2 className="noticeViewTitle">{notice.title}</h2>
        <div className="noticeViewMetaRow">
          <div className="noticeAuthorInfo">
            <span className="authorAvatar" aria-hidden="true">👤</span>
            <strong className="authorName">{notice.author || "관리자"}</strong>
            <span className="noticeDateText">{notice.date || "26-11-20 14:43"}</span>
          </div>

          <div className="noticeViewActions">
            <button
              type="button"
              className="iconActionBtn"
              aria-label="게시글 삭제"
              onClick={handleDelete}
            >
              🗑
            </button>
            <button
              type="button"
              className="iconActionBtn"
              aria-label="게시글 수정"
              onClick={handleEdit}
            >
              ✎
            </button>
          </div>
        </div>
      </div>

      <div className="noticeViewBody">
        <p>{notice.content}</p>
        {notice.link && (
          <p className="noticeViewLink">
            링크: <a href={notice.link} target="_blank" rel="noreferrer">{notice.link}</a>
          </p>
        )}
        {notice.fileName && (
          <p className="noticeViewFile">첨부파일: {notice.fileName}</p>
        )}
      </div>
    </section>
  );
}