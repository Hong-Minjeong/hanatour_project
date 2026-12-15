import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useOutletContext, useParams } from "react-router";
import "../css/Notice.scss";

export default function NoticeForm({ notices: propNotices, setNotices: propSetNotices }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const outletCtx = useOutletContext() || {};

  const notices = propNotices ?? outletCtx.notices ?? [];
  const setNotices = propSetNotices ?? outletCtx.setNotices;

  const isEditMode = Boolean(id);
  const existingNotice =
    location.state?.notice ||
    notices.find((item) => String(item.id) === String(id)) ||
    null;

  const [form, setForm] = useState({
    title: "",
    content: "",
    link: "",
    fileName: "",
  });

  useEffect(() => {
    if (isEditMode && existingNotice) {
      setForm({
        title: existingNotice.title || "",
        content: existingNotice.content || "",
        link: existingNotice.link || "",
        fileName: existingNotice.fileName || "",
      });
    }
  }, [isEditMode, existingNotice]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setForm((prev) => ({ ...prev, fileName: file.name }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      alert("제목을 입력해 주세요.");
      return;
    }

    if (isEditMode) {
      if (setNotices) {
        setNotices((prev) =>
          prev.map((item) =>
            String(item.id) === String(id)
              ? {
                  ...item,
                  title: form.title.trim(),
                  content: form.content,
                  link: form.link.trim(),
                  fileName: form.fileName,
                }
              : item
          )
        );
      }
      navigate(`/admin/notices/${id}`);
      return;
    }

    const nextId =
      notices.length > 0 ? Math.max(...notices.map((n) => Number(n.id) || 0)) + 1 : 1;

    const newNotice = {
      id: nextId,
      title: form.title.trim(),
      content: form.content,
      link: form.link.trim(),
      fileName: form.fileName,
      author: "관리자",
      views: 0,
      date: "26-12-15",
    };

    if (setNotices) {
      setNotices((prev) => [newNotice, ...prev]);
    }
    navigate("/admin/notices");
  };

  return (
    <section className="adminNoticeForm">
      <h2 className="adminPageTitle">{isEditMode ? "글 수정하기" : "글쓰기"}</h2>

      <form className="noticeFormBox" onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          className="noticeInputTitle"
          placeholder="제목"
          value={form.title}
          onChange={handleChange}
        />

        <textarea
          name="content"
          className="noticeTextareaContent"
          rows={12}
          placeholder="내용을 입력하세요."
          value={form.content}
          onChange={handleChange}
        />

        <div className="noticeAttachRow">
          <span className="attachIcon" aria-hidden="true">🔗</span>
          <input
            type="text"
            name="link"
            className="noticeInputLink"
            placeholder="링크 URL"
            value={form.link}
            onChange={handleChange}
          />
        </div>

        <div className="noticeAttachRow">
          <span className="attachIcon" aria-hidden="true">📄</span>
          <label className="fileSelectBtn">
            파일 선택
            <input type="file" hidden onChange={handleFileChange} />
          </label>
          <span className="fileNameText">
            {form.fileName || "선택된 파일 없음"}
          </span>
        </div>

        <div className="noticeFormButtons">
          <button
            type="button"
            className="btnCancel"
            onClick={() => navigate(-1)}
          >
            취소
          </button>
          <button type="submit" className="btnSubmit">
            {isEditMode ? "수정 완료" : "작성완료"}
          </button>
        </div>
      </form>
    </section>
  );
}