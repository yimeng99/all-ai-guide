export interface StepContent {
  title: string;
  description: string;
  code?: string;
  note?: string;
}

export interface PlatformContent {
  platform: string;
  description: string;
  code?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface InstallContent {
  steps: StepContent[];
  platformSpecific?: PlatformContent[];
  faq: FAQItem[];
}

const installContent: Record<string, InstallContent> = {
  chatgpt: {
    steps: [
      {
        title: "访问官网",
        description: "打开浏览器，访问 chat.openai.com 或 chatgpt.com",
      },
      {
        title: "注册账号",
        description: "点击「Sign up」，使用邮箱或 Google/Apple 账号注册",
        note: "需要能访问国际互联网，如果打不开请参考下方的网络准备指南",
      },
      {
        title: "验证邮箱",
        description: "进入邮箱点击验证链接，完成账号注册",
      },
      {
        title: "开始对话",
        description: "登录后，在输入框中直接输入问题即可开始使用",
      },
      {
        title: "下载客户端（可选）",
        description: "前往官网下载 Windows / Mac 桌面客户端，或下载手机 App",
      },
    ],
    faq: [
      {
        question: "打不开 ChatGPT 怎么办？",
        answer: "ChatGPT 在中国大陆无法直接访问，需要网络代理工具。请参考 Clash 的安装教程。",
      },
      {
        question: "免费版够用吗？",
        answer: "免费版可以使用 GPT-4o mini 模型，日常对话和写作完全够用。付费版才能使用 GPT-4o 等高级模型。",
      },
      {
        question: "中文可以用吗？",
        answer: "完全可以。直接用中文对话即可，ChatGPT 的中文水平非常好。",
      },
    ],
  },
  claude: {
    steps: [
      {
        title: "访问官网",
        description: "打开浏览器，访问 claude.ai",
      },
      {
        title: "注册账号",
        description: "点击「Sign up」，使用邮箱或 Google/Apple 账号注册",
      },
      {
        title: "开始对话",
        description: "登录后即可使用，免费版支持每日一定数量的对话",
      },
    ],
    faq: [
      {
        question: "Claude 和 ChatGPT 哪个好用？",
        answer: "Claude 在长文本阅读、文档分析、深度分析方面表现更好；ChatGPT 在编程和通用对话方面更均衡。建议两个都用，根据不同场景选择。",
      },
      {
        question: "免费版限制多少？",
        answer: "免费版每天有消息数量限制，但对于个人使用通常足够。",
      },
    ],
  },
  kimi: {
    steps: [
      {
        title: "访问官网",
        description: "打开浏览器，访问 kimi.moonshot.cn",
        note: "国内可以直接访问，不需要代理",
      },
      {
        title: "注册登录",
        description: "使用手机号注册，或直接用微信登录",
      },
      {
        title: "开始使用",
        description: "支持文件上传（PDF、Word等）、网页链接分析、长对话",
      },
    ],
    faq: [
      {
        question: "Kimi 的长上下文有多长？",
        answer: "Kimi 支持超长上下文，可以一次放入几十页的文档进行分析。",
      },
      {
        question: "免费吗？",
        answer: "目前基础功能免费，部分高级功能可能需要付费。",
      },
    ],
  },
  cursor: {
    steps: [
      {
        title: "下载安装包",
        description: "访问 cursor.com 官网，点击 Download 下载对应系统的安装包",
      },
      {
        title: "安装 Cursor",
        description: "双击下载的安装包，按照提示完成安装",
        code: "Windows: 运行 .exe 安装包\nMac: 拖拽到 Applications 文件夹",
      },
      {
        title: "登录账号",
        description: "打开 Cursor，使用邮箱或 GitHub 账号登录",
        note: "免费版即可使用 AI 功能，有一定额度的快速补全",
      },
      {
        title: "打开项目",
        description: "像使用 VS Code 一样打开你的代码项目，开始使用 AI 功能",
      },
    ],
    platformSpecific: [
      {
        platform: "Windows",
        description: "下载安装包后双击运行即可，和安装普通软件一样",
      },
      {
        platform: "Mac",
        description: "下载后拖拽到 Applications 文件夹，首次打开需要在系统设置中允许打开",
      },
    ],
    faq: [
      {
        question: "Cursor 和 VS Code 有什么关系？",
        answer: "Cursor 基于 VS Code 构建，所以所有 VS Code 的快捷键和大部分插件都能直接使用。",
      },
      {
        question: "免费版 AI 额度用完了怎么办？",
        answer: "可以升级到付费版，或者等待每月重置。免费版对轻度使用来说基本够用。",
      },
    ],
  },
  ollama: {
    steps: [
      {
        title: "下载安装包",
        description: "访问 ollama.com 官网，点击 Download 下载对应系统的安装包",
      },
      {
        title: "安装 Ollama",
        description: "Windows 直接运行安装包；Mac 使用安装包或命令行安装",
        code: "# Mac 命令行安装\ncurl -fsSL https://ollama.com/install.sh | sh",
      },
      {
        title: "运行一个模型",
        description: "打开终端（命令行），输入以下命令运行 Llama 3 模型",
        code: "ollama run llama3",
        note: "第一次运行会自动下载模型，大约需要几分钟",
      },
      {
        title: "选择其他模型",
        description: "可以运行不同的开源模型",
        code: "ollama run mistral    # Mistral 模型\nollama run qwen       # 通义千问模型\nollama list           # 查看已安装的模型",
      },
    ],
    platformSpecific: [
      {
        platform: "Windows",
        description: "下载安装包后直接安装，和安装普通软件一样。安装后在开始菜单中找到 Ollama 打开",
      },
      {
        platform: "Mac",
        description: "下载安装包安装，或用命令行安装。Mac 需要注意 M 系列芯片兼容性（通常自动识别）",
      },
      {
        platform: "Linux",
        description: "使用一键安装脚本：curl -fsSL https://ollama.com/install.sh | sh",
      },
    ],
    faq: [
      {
        question: "本地运行需要什么样的电脑？",
        answer: "运行小模型（7B 参数以下）至少需要 8GB 内存。运行大模型需要 16GB+ 内存和独立显卡。如果只是体验，Mac M1 以上芯片效果很好。",
      },
      {
        question: "Ollama 和 ChatGPT 有什么区别？",
        answer: "Ollama 是在你电脑上本地运行，数据完全在本地；ChatGPT 是云端服务。Ollama 免费但依赖你电脑的算力，ChatGPT 更方便但部分功能收费。",
      },
      {
        question: "能运行中文模型吗？",
        answer: "可以。运行 qwen（通义千问）或 glm（智谱）等中文优化的模型：ollama run qwen",
      },
    ],
  },
  "lm-studio": {
    steps: [
      {
        title: "下载安装包",
        description: "访问 lmstudio.ai 官网，点击 Download 下载对应系统的安装包",
      },
      {
        title: "安装并启动",
        description: "双击安装包完成安装，打开 LM Studio",
      },
      {
        title: "搜索并下载模型",
        description: "在搜索栏中输入模型名称（如 llama3、qwen），点击下载",
        note: "首次下载模型需要一定时间，取决于网络速度",
      },
      {
        title: "开始对话",
        description: "在 Chat 页面选择已下载的模型，即可开始对话",
      },
    ],
    faq: [
      {
        question: "LM Studio 和 Ollama 有什么区别？",
        answer: "LM Studio 有完整的图形界面，更适合完全不懂命令行的用户；Ollama 更轻量，但需要简单的命令操作。新手推荐 LM Studio。",
      },
      {
        question: "需要什么配置？",
        answer: "至少 8GB 内存，推荐 16GB。Mac M 系列芯片效果很好。Windows 有独立显卡效果会更好。",
      },
    ],
  },
  clash: {
    steps: [
      {
        title: "准备订阅配置",
        description: "你需要先有一个代理服务商提供的订阅链接或配置文件",
        note: "本教程只介绍工具安装，不提供代理服务推荐",
      },
      {
        title: "下载 Clash Verge",
        description: "访问 GitHub 发布页 (github.com/clash-verge-rev/clash-verge-rev)，下载最新版本的安装包",
      },
      {
        title: "安装",
        description: "Windows 运行 .exe 安装包；Mac 拖拽到 Applications",
      },
      {
        title: "导入配置",
        description: "打开 Clash Verge，点击「订阅」→「新建」，粘贴你的订阅链接",
      },
      {
        title: "启用代理",
        description: "在代理页面选择一个节点，打开系统代理开关",
      },
    ],
    faq: [
      {
        question: "Clash Verge 和 Clash Meta 有什么区别？",
        answer: "Clash Verge 是带图形界面的客户端，更适合普通用户。Clash Meta (Mihomo) 是内核。推荐新手直接用 Clash Verge。",
      },
      {
        question: "Windows 安装时提示不安全怎么办？",
        answer: "因为是从 GitHub 下载的，Windows 可能弹出警告。确认文件来源可靠后点击「更多信息」→「仍要运行」即可。",
      },
    ],
  },
  midjourney: {
    steps: [
      {
        title: "访问官网",
        description: "打开 midjourney.com",
      },
      {
        title: "通过 Discord 或网页使用",
        description: "新版 Midjourney 支持直接在网页上使用，也可以在 Discord 中使用",
      },
      {
        title: "选择订阅计划",
        description: "Midjourney 是付费工具，选择适合你的计划",
      },
      {
        title: "开始创作",
        description: "输入描述文字即可生成图片",
      },
    ],
    faq: [
      {
        question: "Midjourney 免费吗？",
        answer: "目前不提供免费试用，需要付费订阅。最低 $10/月的 Basic 计划。",
      },
    ],
  },
  "stable-diffusion": {
    steps: [
      {
        title: "检查电脑配置",
        description: "需要独立显卡（推荐 NVIDIA），至少 4GB 显存",
        note: "Mac M 系列芯片也可以运行，效果不错。集成显卡体验较差",
      },
      {
        title: "安装整合包（推荐新手）",
        description: "推荐使用秋叶整合包或 SD WebUI 整合包，一键安装",
        note: "新手强烈推荐整合包，手动安装步骤很多",
      },
      {
        title: "下载模型文件",
        description: "从 CivitAI 等平台下载喜欢的模型文件，放入 models 文件夹",
      },
      {
        title: "启动并使用",
        description: "运行启动脚本，浏览器打开 http://localhost:7860",
      },
    ],
    faq: [
      {
        question: "新手应该选 Stable Diffusion 还是 Midjourney？",
        answer: "如果电脑配置好且想要免费方案，选 Stable Diffusion。如果不想折腾安装，愿意付费，选 Midjourney 更简单。",
      },
      {
        question: "Mac 可以用吗？",
        answer: "Mac M1/M2/M3 芯片可以用，推荐 Draw Things App 或 DiffusionBee，比 WebUI 更简单。",
      },
    ],
  },
  comfyui: {
    steps: [
      {
        title: "检查电脑配置",
        description: "需要独立显卡，推荐 NVIDIA 显卡 6GB+ 显存",
      },
      {
        title: "下载 ComfyUI",
        description: "从 GitHub 下载或使用整合包",
        code: "git clone https://github.com/comfyanonymous/ComfyUI.git",
      },
      {
        title: "安装依赖",
        description: "安装 Python 依赖",
        code: "pip install -r requirements.txt",
        note: "新手强烈推荐使用整合包，避免环境配置问题",
      },
      {
        title: "下载模型",
        description: "将 Stable Diffusion 模型文件放入 models/checkpoints 文件夹",
      },
      {
        title: "启动",
        description: "运行 main.py，浏览器打开 http://localhost:8188",
      },
    ],
    faq: [
      {
        question: "ComfyUI 和 Stable Diffusion WebUI 有什么区别？",
        answer: "ComfyUI 使用节点式工作流，更灵活强大但学习曲线较陡。WebUI 界面更直观。新手可以先用 WebUI，再学 ComfyUI。",
      },
    ],
  },
  "github-copilot": {
    steps: [
      {
        title: "安装 VS Code（或其他 IDE）",
        description: "如果没有，先从 code.visualstudio.com 下载 VS Code",
      },
      {
        title: "安装 Copilot 扩展",
        description: "在 VS Code 扩展市场搜索「GitHub Copilot」，点击安装",
      },
      {
        title: "登录 GitHub 账号",
        description: "按照提示登录你的 GitHub 账号",
      },
      {
        title: "开通 Copilot 订阅",
        description: "访问 github.com/features/copilot 开通订阅（付费功能）",
      },
      {
        title: "开始使用",
        description: "写代码时会自动获得 AI 补全建议，按 Tab 键采纳",
      },
    ],
    faq: [
      {
        question: "学生可以免费用吗？",
        answer: "是的，通过 GitHub Student Developer Pack 可以免费使用。",
      },
    ],
  },
  mihomo: {
    steps: [
      {
        title: "下载",
        description: "从 GitHub (github.com/metacubex/mihomo) 下载对应平台的版本",
      },
      {
        title: "配置",
        description: "准备订阅链接或配置文件",
      },
      {
        title: "运行",
        description: "命令行或搭配图形界面使用",
      },
    ],
    faq: [
      {
        question: "普通用户应该选哪个？",
        answer: "普通用户推荐 Clash Verge（带图形界面），Mihomo 更适合高级用户。",
      },
    ],
  },
  "notion-ai": {
    steps: [
      {
        title: "注册 Notion 账号",
        description: "访问 notion.so 注册，支持 Google 账号登录",
      },
      {
        title: "开通 AI 功能",
        description: "在设置中找到 AI 功能，开通 Notion AI 订阅",
      },
      {
        title: "开始使用",
        description: "在文档中按空格键或点击 AI 图标即可唤出 AI 功能",
      },
    ],
    faq: [
      {
        question: "Notion AI 能做什么？",
        answer: "可以帮你写文章、总结长文档、翻译、改写文字、生成表格等。",
      },
    ],
  },
  "wps-ai": {
    steps: [
      {
        title: "安装 WPS Office",
        description: "从 wps.cn 下载并安装 WPS Office",
      },
      {
        title: "登录账号",
        description: "使用手机号或微信扫码登录",
      },
      {
        title: "开通 WPS AI",
        description: "在工具栏找到 AI 入口，按照提示开通",
      },
      {
        title: "开始使用",
        description: "在文档、PPT、表格中都可以使用 AI 功能",
      },
    ],
    faq: [
      {
        question: "WPS AI 免费吗？",
        answer: "部分基础功能免费，高级功能需要付费订阅。",
      },
    ],
  },
  jianying: {
    steps: [
      {
        title: "下载安装包",
        description: "从 jianying.com 或应用商店下载",
      },
      {
        title: "安装",
        description: "双击安装包完成安装",
      },
      {
        title: "开始使用",
        description: "导入素材，使用 AI 功能一键字幕、智能裁剪等",
      },
    ],
    faq: [
      {
        question: "剪映 AI 功能收费吗？",
        answer: "大部分基础 AI 功能免费，部分高级功能需要会员。",
      },
    ],
  },
  arc: {
    steps: [
      {
        title: "下载安装",
        description: "从 arc.net 下载对应系统的安装包",
      },
      {
        title: "安装并启动",
        description: "按照提示完成安装，打开 Arc 浏览器",
      },
      {
        title: "导入数据（可选）",
        description: "首次启动可以导入 Chrome 的书签和密码",
      },
      {
        title: "开始使用",
        description: "体验独特的标签页管理和内置 AI 功能",
      },
    ],
    faq: [
      {
        question: "Arc 和 Chrome 有什么区别？",
        answer: "Arc 是基于 Chromium 构建的，所以兼容所有 Chrome 扩展。但界面和交互方式完全不同，更注重效率和美观。",
      },
    ],
  },
  "edge-copilot": {
    steps: [
      {
        title: "下载 Edge 浏览器",
        description: "如果你的电脑还没有 Edge，从 microsoft.com/edge 下载",
        note: "Windows 10/11 自带 Edge，无需额外安装",
      },
      {
        title: "找到 Copilot 按钮",
        description: "在浏览器右上角或侧边栏找到 Copilot 图标",
      },
      {
        title: "开始使用",
        description: "点击 Copilot 即可在侧边栏对话，完全免费",
      },
    ],
    faq: [
      {
        question: "Edge Copilot 真的免费吗？",
        answer: "是的，目前完全免费，使用 GPT-4 级别模型。",
      },
      {
        question: "和 ChatGPT 有什么区别？",
        answer: "Edge Copilot 基于 GPT-4，并且可以直接访问当前网页内容，适合用来总结网页。",
      },
    ],
  },
  "open-webui": {
    steps: [
      {
        title: "安装 Docker（推荐方式）",
        description: "先安装 Docker Desktop（docker.com）",
      },
      {
        title: "运行 Open WebUI",
        description: "在终端执行以下命令",
        code: "docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui --restart always ghcr.io/open-webui/open-webui:main",
      },
      {
        title: "访问界面",
        description: "浏览器打开 http://localhost:3000",
      },
      {
        title: "连接 Ollama",
        description: "在设置中配置 Ollama 连接地址，即可使用本地模型",
      },
    ],
    faq: [
      {
        question: "没有 Docker 可以用吗？",
        answer: "可以安装 Python 版本，但 Docker 方式最简单。推荐新手先装 Docker。",
      },
    ],
  },
  doubao: {
    steps: [
      {
        title: "访问官网",
        description: "打开浏览器访问 doubao.com",
        note: "国内直接访问",
      },
      {
        title: "登录",
        description: "使用手机号或字节跳动账号登录",
      },
      {
        title: "开始使用",
        description: "可以直接对话，或下载手机 App 使用",
      },
    ],
    faq: [
      {
        question: "豆包和其他 AI 助手比怎么样？",
        answer: "豆包由字节跳动推出，日常对话和内容生成能力不错，建议和其他工具对比试用后选择最适合的。",
      },
    ],
  },
  wenxin: {
    steps: [
      {
        title: "访问官网",
        description: "打开浏览器访问 yiyan.baidu.com",
      },
      {
        title: "登录",
        description: "使用百度账号登录",
      },
      {
        title: "开始使用",
        description: "可以直接对话，也可以下载手机 App",
      },
    ],
    faq: [
      {
        question: "文心一言免费吗？",
        answer: "基础功能免费使用。",
      },
    ],
  },
  tongyi: {
    steps: [
      {
        title: "访问官网",
        description: "打开浏览器访问 tongyi.aliyun.com",
      },
      {
        title: "登录",
        description: "使用支付宝、淘宝或阿里云账号登录",
      },
      {
        title: "开始使用",
        description: "直接对话，或下载通义 App 使用",
      },
    ],
    faq: [
      {
        question: "通义千问免费吗？",
        answer: "基础功能免费。",
      },
    ],
  },
  deepseek: {
    steps: [
      {
        title: "访问官网",
        description: "打开浏览器访问 chat.deepseek.com",
      },
      {
        title: "注册登录",
        description: "使用手机号或邮箱注册",
      },
      {
        title: "开始使用",
        description: "直接对话，编程和数学能力突出",
      },
    ],
    faq: [
      {
        question: "DeepSeek 的特点是什么？",
        answer: "DeepSeek 在编程和数学方面表现突出，同时性价比很高。",
      },
    ],
  },
  gemini: {
    steps: [
      {
        title: "访问官网",
        description: "打开浏览器访问 gemini.google.com",
      },
      {
        title: "登录",
        description: "使用 Google 账号登录",
        note: "需要网络能访问 Google 服务",
      },
      {
        title: "开始使用",
        description: "直接对话，Gemini 还能直接读取 Google Drive 文件",
      },
    ],
    faq: [
      {
        question: "Gemini 和 ChatGPT 哪个好用？",
        answer: "如果你已经在使用 Google 生态（Gmail、Drive等），Gemini 的整合优势明显。否则两者各有特点，建议都试试。",
      },
    ],
  },
};

// Default fallback content
const defaultContent: InstallContent = {
  steps: [
    {
      title: "访问官方网站",
      description: "在浏览器中打开该工具的官方网站",
      note: "请在官方渠道下载安装，注意安全",
    },
    {
      title: "下载安装包",
      description: "在官网找到下载页面，选择适合你操作系统的版本",
    },
    {
      title: "安装",
      description: "按照安装向导的提示完成安装",
    },
    {
      title: "注册并登录",
      description: "打开应用，注册账号后登录",
    },
    {
      title: "开始使用",
      description: "查看官方新手引导或帮助文档，开始探索功能",
    },
  ],
  faq: [
    {
      question: "这个工具安全吗？",
      answer: "只要从官方渠道下载安装就是安全的。请勿使用来源不明的安装包。",
    },
  ],
};

export function getInstallContent(toolId: string): InstallContent {
  return installContent[toolId] || defaultContent;
}
