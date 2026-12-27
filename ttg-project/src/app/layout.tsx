import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

// 한글 글꼴은 조각이 많아서 미리 받지 않고, 화면에 쓰이는 조각만 받는다
const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  weight: "variable",
  preload: false,
});

export const metadata: Metadata = {
  title: "TalkTogether",
  description: "그룹을 만들고 함께 이야기하는 공간, TalkTogether",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${notoSansKr.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
