import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "AI安装指南 - 普通人的AI工具安装教程",
  description: "每个AI工具，普通人都能看懂的安装指南。图文教程，从零开始装好一个AI工具。",
  keywords: "AI安装教程,AI工具下载,AI助手安装,ChatGPT安装,本地部署AI,开源AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
