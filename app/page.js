"use client";

import { useEffect, useState } from "react";

const emptyForm = { title: "", url: "", memo: "", tags: "" };

export default function Home() {
  const [links, setLinks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [selectedTag, setSelectedTag] = useState(null);

  async function load() {
    const res = await fetch("/api/links");
    setLinks(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      title: form.title,
      url: form.url,
      memo: form.memo,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };
    await fetch(editingId ? `/api/links/${editingId}` : "/api/links", {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setForm(emptyForm);
    setEditingId(null);
    load();
  }

  async function handleDelete(id) {
    if (!confirm("삭제할까요?")) return;
    await fetch(`/api/links/${id}`, { method: "DELETE" });
    load();
  }

  function startEdit(link) {
    setEditingId(link._id);
    setForm({
      title: link.title,
      url: link.url,
      memo: link.memo,
      tags: link.tags.join(", "),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const allTags = [...new Set(links.flatMap((link) => link.tags))];
  const visibleLinks = selectedTag
    ? links.filter((link) => link.tags.includes(selectedTag))
    : links;

  const exportHref = selectedTag
    ? `/api/links/export?tag=${encodeURIComponent(selectedTag)}`
    : "/api/links/export";

  const inputClass = "w-full rounded border border-gray-300 p-2 text-black";

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Trend Board</h1>

      <form onSubmit={handleSubmit} className="mb-8 space-y-3">
        <input
          className={inputClass}
          placeholder="제목"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <input
          className={inputClass}
          placeholder="링크 (https://...)"
          value={form.url}
          onChange={(e) => setForm({ ...form, url: e.target.value })}
          required
        />
        <textarea
          className={inputClass}
          placeholder="메모"
          value={form.memo}
          onChange={(e) => setForm({ ...form, memo: e.target.value })}
        />
        <input
          className={inputClass}
          placeholder="태그 (쉼표로 구분: ai, react)"
          value={form.tags}
          onChange={(e) => setForm({ ...form, tags: e.target.value })}
        />
        <button className="rounded bg-blue-600 px-4 py-2 text-white">
          {editingId ? "수정 완료" : "저장"}
        </button>
      </form>

      {allTags.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedTag(null)}
            className={`rounded px-3 py-1 text-sm ${
              selectedTag === null
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-black"
            }`}
          >
            전체
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`rounded px-3 py-1 text-sm ${
                selectedTag === tag
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-black"
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      <a
        href={exportHref}
        className="mb-4 inline-block rounded border border-gray-300 px-3 py-1 text-sm"
      >
        마크다운으로 내보내기{selectedTag ? ` (#${selectedTag})` : ""}
      </a>

      <ul className="space-y-4">
        {visibleLinks.map((link) => (
          <li key={link._id} className="rounded border border-gray-300 p-4">
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-blue-500 underline"
            >
              {link.title}
            </a>
            {link.memo && <p className="mt-1 text-sm">{link.memo}</p>}
            <div className="mt-2 flex gap-2">
              {link.tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className="rounded bg-gray-200 px-2 py-0.5 text-xs text-black"
                >
                  #{tag}
                </button>
              ))}
            </div>
            <div className="mt-3 flex gap-3 text-sm">
              <button
                onClick={() => startEdit(link)}
                className="text-gray-500 underline"
              >
                수정
              </button>
              <button
                onClick={() => handleDelete(link._id)}
                className="text-red-500 underline"
              >
                삭제
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}