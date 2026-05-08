export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white py-8">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} AI安装指南 - 让每个人都能轻松装上AI工具
        </p>
        <p className="mt-2 text-xs text-gray-400">
          每个教程都是图文并茂、持续更新的操作手册
        </p>
      </div>
    </footer>
  );
}
