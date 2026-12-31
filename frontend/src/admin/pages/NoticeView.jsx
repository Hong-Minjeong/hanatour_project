import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import axios from "axios";
import "../css/Notice.scss";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLink, faPencil } from "@fortawesome/free-solid-svg-icons";
import { faUser, faTrashCan, faFileImage } from "@fortawesome/free-regular-svg-icons";

const API_URL = "http://localhost:9070/notices";

export default function NoticeView() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const fetchedIdRef = useRef(null);

  useEffect(() => {
    if (!id) return;
    if (fetchedIdRef.current === id) return;
    fetchedIdRef.current = id;

    const fetchNoticeDetail = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/${id}`);
        // 백엔드 응답이 배열 형태([row])일 수도, 객체 형태(row)일 수도 있으니 둘 다 대응
        const data = Array.isArray(res.data) ? res.data[0] : res.data;
        setNotice(data || null);
        setError("");
      } catch (err) {
        console.error("공지사항 상세 조회 실패:", err);
        setError("공지사항을 불러오지 못했습니다.");
      } finally {
        setLoading(false);
      }
    };

    fetchNoticeDetail();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("이 게시글을 삭제하시겠습니까?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      navigate("/admin/notices");
    } catch (err) {
      console.error("공지사항 삭제 실패:", err);
      alert("삭제 중 오류가 발생했습니다.");
    }
  };

  const handleEdit = () => {
    navigate(`/admin/notices/${id}/edit`, { state: { notice } });
  };

  if (loading) {
    return (
      <section className="adminNoticeView">
        <button
          type="button"
          className="backLinkBtn"
          onClick={() => navigate("/admin/notices")}
        >
          &lt; 뒤로가기
        </button>
        <p>불러오는 중...</p>
      </section>
    );
  }

  if (error || !notice) {
    return (
      <section className="adminNoticeView">
        <button
          type="button"
          className="backLinkBtn"
          onClick={() => navigate("/admin/notices")}
        >
          &lt; 뒤로가기
        </button>
        <p>{error || "해당 공지사항이 없습니다."}</p>
      </section>
    );
  }

  const formattedDate = notice.created_at
    ? String(notice.created_at).slice(2, 16).replace("T", " ")
    : "";

  const linkHref = /^https?:\/\//i.test(notice.link_url || "")
    ? notice.link_url
    : `https://${notice.link_url}`;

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
            <span className="authorAvatar" aria-hidden="true"><FontAwesomeIcon icon={faUser} /></span>
            <strong className="authorName">관리자</strong>
            <span className="noticeDateText">{formattedDate}</span>
            <span className="noticeViewCount">조회 {notice.view_count}</span>
          </div>

          <div className="noticeViewActions">
            <button
              type="button"
              className="iconActionBtn"
              aria-label="게시글 삭제"
              onClick={handleDelete}
            >
              <FontAwesomeIcon icon={faTrashCan} />
            </button>
            <button
              type="button"
              className="iconActionBtn"
              aria-label="게시글 수정"
              onClick={handleEdit}
            >
              <FontAwesomeIcon icon={faPencil} />
            </button>
          </div>
        </div>
      </div>

      <div className="noticeViewBody">
        <p>{notice.content}</p>
        {notice.file_path && (
          <p>
            <img
              src={`http://localhost:9070/uploads/${encodeURIComponent(notice.file_path)}`}
              alt="공지사항 첨부 이미지"
            />
          </p>
        )}
      </div>

      {(notice.link_url || notice.file_path) && (
        <ul className="noticeViewAttach">
          {notice.link_url && (
            <li>
              <FontAwesomeIcon icon={faLink} />
              <span>링크</span>
              <a href={linkHref} target="_blank" rel="noreferrer">
                {notice.link_url}
              </a>
            </li>
          )}
          {notice.file_path && (
            <li>
              <FontAwesomeIcon icon={faFileImage} />
              <span>첨부</span>
              <a
                href={`http://localhost:9070/uploads/${encodeURIComponent(notice.file_path)}`}
                target="_blank"
                rel="noreferrer"
              >
                {notice.file_path.replace(/^\d{13}_/, "")}
              </a>
            </li>
          )}
        </ul>
      )}
    </section>
  );
}