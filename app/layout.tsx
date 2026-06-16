import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "锋度理发店 | 男士理发与造型",
  description: "锋度理发店专注男士理发、渐变、胡须修整与日常造型。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
