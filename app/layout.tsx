import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// InterVar 대체 폰트: Inter (variable)
const inter = Inter({
  variable: "--font-intervar",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "수학 풀이 챗봇",
  description: "문제를 입력하면 4단계로 풀어주는 수학 풀이 챗봇 프로토타입",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-lavender-wash">
        {children}
      </body>
    </html>
  );
}
