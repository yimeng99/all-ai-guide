import { AITool } from "@/data/tools";
import { getInstallContent } from "@/data/install-content";

export default function InstallGuide({ tool }: { tool: AITool }) {
  const content = getInstallContent(tool.id);

  return (
    <div className="space-y-8">
      {/* Quick Start */}
      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-bold text-gray-900">快速开始</h2>
        <div className="mb-4 space-y-3">
          {content.steps.map((step, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                {index + 1}
              </div>
              <div>
                <h3 className="font-medium text-gray-900">{step.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{step.description}</p>
                {step.code && (
                  <pre className="mt-2 rounded-lg bg-gray-100 p-3 text-xs text-gray-800">
                    <code>{step.code}</code>
                  </pre>
                )}
                {step.note && (
                  <p className="mt-2 text-xs text-amber-600">💡 {step.note}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Platform Specific */}
      {content.platformSpecific && (
        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-bold text-gray-900">各平台安装方式</h2>
          <div className="space-y-4">
            {content.platformSpecific.map((platform) => (
              <div key={platform.platform} className="rounded-lg border border-gray-200 p-4">
                <h3 className="mb-2 font-medium text-gray-900">{platform.platform}</h3>
                <p className="text-sm text-gray-600">{platform.description}</p>
                {platform.code && (
                  <pre className="mt-2 rounded-lg bg-gray-100 p-3 text-xs text-gray-800">
                    <code>{platform.code}</code>
                  </pre>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      {content.faq.length > 0 && (
        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-bold text-gray-900">常见问题</h2>
          <div className="space-y-4">
            {content.faq.map((item, index) => (
              <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
                <h3 className="font-medium text-gray-900">Q: {item.question}</h3>
                <p className="mt-1 text-sm text-gray-600">A: {item.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Official Link */}
      <section className="rounded-xl bg-blue-50 p-6 text-center">
        <p className="mb-3 text-sm text-blue-700">前往官方网站了解更多详情</p>
        <a
          href={tool.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          访问 {tool.nameCn} 官网 →
        </a>
      </section>
    </div>
  );
}
