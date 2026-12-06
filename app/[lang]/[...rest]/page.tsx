import { notFound } from "next/navigation";

// 网址不存在时（例如 /en/abc），显示该语言的 404 页面
export default function CatchAll() {
  notFound();
}
