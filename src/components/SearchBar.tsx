"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { aiTools } from "@/data/tools";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<typeof aiTools>([]);
  const [showResults, setShowResults] = useState(false);
  const router = useRouter();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    setQuery(q);

    if (q.length < 1) {
      setResults([]);
      setShowResults(false);
      return;
    }

    const filtered = aiTools.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q.toLowerCase()) ||
        tool.nameCn.includes(q) ||
        tool.description.includes(q) ||
        tool.tags.some((tag) => tag.includes(q))
    );

    setResults(filtered);
    setShowResults(true);
  };

  const handleSelect = (id: string) => {
    router.push(`/tools/${id}`);
    setShowResults(false);
    setQuery("");
  };

  return (
    <div className="relative mx-auto max-w-xl">
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="搜索AI工具，如：ChatGPT、Cursor、Ollama..."
        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
      />
      {showResults && results.length > 0 && (
        <div className="absolute z-10 mt-2 w-full rounded-lg border border-gray-200 bg-white shadow-lg">
          {results.slice(0, 8).map((tool) => (
            <button
              key={tool.id}
              onClick={() => handleSelect(tool.id)}
              className="w-full px-4 py-3 text-left hover:bg-gray-50"
            >
              <div className="font-medium">{tool.nameCn}</div>
              <div className="text-xs text-gray-500">{tool.description}</div>
            </button>
          ))}
        </div>
      )}
      {showResults && query.length > 0 && results.length === 0 && (
        <div className="absolute z-10 mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-6 text-center text-sm text-gray-500 shadow-lg">
          未找到相关工具
        </div>
      )}
    </div>
  );
}
