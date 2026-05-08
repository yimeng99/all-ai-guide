import Link from "next/link";
import { AITool } from "@/data/tools";

const difficultyColor: Record<string, string> = {
  简单: "bg-green-100 text-green-700",
  中等: "bg-yellow-100 text-yellow-700",
  困难: "bg-red-100 text-red-700",
};

const categoryIcon: Record<string, string> = {
  "ai-assistant": "💬",
  "ai-coding": "💻",
  "ai-image": "🎨",
  "local-ai": "🖥️",
  network: "🌐",
  "ai-office": "📝",
  "ai-browser": "🔍",
};

export default function ToolCard({ tool }: { tool: AITool }) {
  return (
    <Link
      href={`/tools/${tool.id}`}
      className="block rounded-xl border border-gray-200 bg-white p-5 transition hover:shadow-md hover:border-gray-300"
    >
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{categoryIcon[tool.category] || "🔧"}</span>
          <div>
            <h3 className="font-semibold text-gray-900">{tool.nameCn}</h3>
            <span className="text-xs text-gray-500">{tool.name}</span>
          </div>
        </div>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[tool.installDifficulty]}`}>
          {tool.installDifficulty}
        </span>
      </div>
      <p className="mb-3 text-sm text-gray-600">{tool.description}</p>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {tool.platforms.slice(0, 4).map((p) => (
          <span key={p} className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
            {p}
          </span>
        ))}
        {tool.platforms.length > 4 && (
          <span className="text-xs text-gray-400">+{tool.platforms.length - 4}</span>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {tool.tags.map((tag) => (
          <span key={tag} className="rounded bg-blue-50 px-2 py-0.5 text-xs text-blue-600">
            #{tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
