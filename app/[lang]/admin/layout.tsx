import type { Metadata } from "next";

// 管理后台不让搜索引擎收录
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: LayoutProps<"/[lang]/admin">) {
  return <div className="bg-forest-50/40">{children}</div>;
}
