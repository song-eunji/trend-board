"use client";

import { useEffect, useState } from "react";

const emptyForm = { title: "", url: "", memo: "", tags: "" };

export default function Home() {
  const [links, setLinks] = useState([]);
  const [form, setForm] = useState(emptyForm);

  async function load() {
    const res = await fetch("/api/links");
    setLinks(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await fetch("/api/links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: form.title,
        url: form.url,
        memo: form.memo,
        tags: form.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      }),
    });
    setForm(emptyForm);
    load();
  }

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
          저장
        </button>
      </form>

      <ul className="space-y-4">
        {links.map((link) => (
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
                <span
                  key={tag}
                  className="rounded bg-gray-200 px-2 py-0.5 text-xs text-black"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}