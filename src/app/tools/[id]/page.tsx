import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { aiTools } from "@/data/tools";
import InstallGuide from "@/components/InstallGuide";

export function generateStaticParams() {
  return aiTools.map((tool) => ({ id: tool.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const tool = aiTools.find((t) => t.id === params.id);
  if (!tool) return { title: "未找到工具" };

  return {
    title: `${tool.nameCn} 安装教程 - AI安装指南`,
    description: `${tool.description}，${tool.platforms.join(" / ")} 平台安装教程，图文并茂，零基础也能轻松上手。`,
  };
}

export default function ToolPage({ params }: { params: { id: string } }) {
  const tool = aiTools.find((t) => t.id === params.id);
  if (!tool) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-gray-500">
        <Link href="/" className="hover:text-gray-900">
          首页
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{tool.nameCn}</span>
      </nav>

      {/* Tool Header */}
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">{tool.nameCn}</h1>
        <p className="mb-4 text-lg text-gray-600">{tool.description}</p>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
            {tool.platforms.join(" / ")}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-sm font-medium ${
              tool.installDifficulty === "简单"
                ? "bg-green-100 text-green-700"
                : tool.installDifficulty === "中等"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
            }`}
          >
            安装难度: {tool.installDifficulty}
          </span>
          <span className="text-xs text-gray-400">最后更新: {tool.updatedAt}</span>
        </div>
      </div>

      {/* Install Guide */}
      <InstallGuide tool={tool} />
    </div>
  );
}
