"use client";

import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import ToolCard from "@/components/ToolCard";
import { aiTools, categories } from "@/data/tools";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTools =
    activeCategory === "all"
      ? aiTools
      : aiTools.filter((t) => t.category === activeCategory);

  const activeCategoryName =
    activeCategory === "all" ? "全部" : categories.find((c) => c.id === activeCategory)?.name || "";

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            AI工具安装指南
          </h1>
          <p className="mb-8 text-lg text-gray-600">
            每个 AI 工具，普通人都能看懂的安装指南。<br className="hidden md:block" />
            图文并茂，从零开始，手把手教你装好 AI。
          </p>
          <SearchBar />
          <div className="mt-4 text-sm text-gray-500">
            已收录 <span className="font-semibold text-gray-900">{aiTools.length}</span> 个工具的安装教程
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">工具分类</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const count = cat.id === "all" ? aiTools.length : aiTools.filter((t) => t.category === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeCategory === cat.id
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Tools Grid */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            {activeCategoryName}工具
          </h2>
          <span className="text-sm text-gray-500">共 {filteredTools.length} 个</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>
    </div>
  );
}
