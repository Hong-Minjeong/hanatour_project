import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import axios from "axios";
import "../css/Notice.scss";

const API_URL = "http://localhost:9070/notices";

export default function NoticeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const isEditMode = Boolean(id);
  const existingNotice = location.state?.notice || null;

  const [form, setForm] = useState({
    title: "",
    content: "",
    link_url: "",
    file_path: "",
  });
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // 수정 모드일 때 기존 값 채우기 (목록/상세에서 넘어온 state가 있으면 먼저 쓰고, 없으면 DB에서 단건 조회)
  useEffect(() => {
    if (!isEditMode) return;

    if (existingNotice) {
      setForm({
        title: existingNotice.title || "",
        content: existingNotice.content || "",
        link_url: existingNotice.link_url || "",
        file_path: existingNotice.file_path || "",
      });
      return;
    }

    const fetchForEdit = async () => {
      try {
        const res = await axios.get(`${API_URL}/${id}`);
        const data = Array.isArray(res.data) ? res.data[0] : res.data;
        if (data) {
          setForm({
            title: data.title || "",
            content: data.content || "",
            link_url: data.link_url || "",
            file_path: data.file_path || "",
          });
        }
      } catch (err) {
        console.error("수정용 공지사항 불러오기 실패:", err);
      }
    };

    fetchForEdit();
  }, [isEditMode, id, existingNotice]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("제목을 입력해 주세요.");
      return;
    }
    if (!form.content.trim()) {
      alert("내용을 입력해 주세요.");
      return;
    }

    // const payload = {
    //   title: form.title.trim(),
    //   content: form.content.trim(),
    //   link_url: form.link_url.trim() || null,
    //   file_path: form.file_path || null,
    // };

    try {
      setSubmitting(true);

      let filePath = form.file_path || null;
      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        const res = await axios.post(`${API_URL}/upload`, formData);
        filePath = res.data.file_path;
      }

      const payload = {
        title: form.title.trim(),
        content: form.content.trim(),
        link_url: form.link_url.trim() || null,
        file_path: filePath,
      };

      if (isEditMode) {
        await axios.put(`${API_URL}/${id}`, payload);
        navigate(`/admin/notices/${id}`);
      } else {
        await axios.post(API_URL, payload);
        navigate("/admin/notices");
      }
    } catch (err) {
      console.error("공지사항 저장 실패:", err);
      alert(isEditMode ? "수정 중 오류가 발생했습니다." : "등록 중 오류가 발생했습니다.");
    } finally {
      setSubmitting(false);
    }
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
            name="link_url"
            className="noticeInputLink"
            placeholder="링크 URL"
            value={form.link_url}
            onChange={handleChange}
          />
        </div>

        <div className="noticeAttachRow">
          <span className="attachIcon" aria-hidden="true">📄</span>
          <label className="fileSelectBtn">
            파일 선택
            <input type="file" accept="image/*" hidden onChange={handleFileChange} />
          </label>
          <span className="fileNameText">
            {file?.name || form.file_path || "선택된 파일 없음"}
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
          <button type="submit" className="btnSubmit" disabled={submitting}>
            {submitting
              ? "저장 중..."
              : isEditMode
                ? "수정 완료"
                : "작성완료"}
          </button>
        </div>
      </form>
    </section>
  );
}