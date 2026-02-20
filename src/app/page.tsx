"use client";

import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch(`/api/scrape`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || `Request failed: ${res.status}`);
      }

      const text = await res.text();
      setResult(text);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function handleDownload() {
    const blob = new Blob([result], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "llms-full.md";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-2">llms.txt Scraper</h1>
      <p className="text-gray-400 mb-8">
        Paste a domain or llms.txt URL to download and concatenate all linked documents.
      </p>

      <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://docs.example.com or https://docs.example.com/llms.txt"
          className="flex-1 px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-500 rounded-lg font-medium transition-colors"
        >
          {loading ? "Fetching..." : "Scrape"}
        </button>
      </form>

      {error && (
        <div className="p-4 bg-red-900/50 border border-red-700 rounded-lg text-red-300 mb-8">
          {error}
        </div>
      )}

      {result && (
        <div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm text-gray-400">
              {result.length.toLocaleString()} characters
            </span>
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm font-medium transition-colors"
            >
              Download .md
            </button>
          </div>
          <textarea
            readOnly
            value={result}
            className="w-full h-[500px] px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-300 font-mono text-sm resize-y focus:outline-none"
          />
        </div>
      )}

      <p className="mt-12 text-sm text-gray-500">
        Tip: You can also navigate directly to{" "}
        <code className="text-gray-400">
          {typeof window !== "undefined" ? window.location.origin : "https://your-site.com"}
          /https://docs.example.com
        </code>{" "}
        to get raw markdown output.
      </p>
    </main>
  );
}
