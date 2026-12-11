import type { Metadata, Viewport } from "next";
import "./globals.css";
import AppShell from "@/components/AppShell";
import SwRegister from "@/components/SwRegister";
import { asset } from "@/lib/util";

export const metadata: Metadata = {
  title: { default: "앤유 ANDYOU · 결혼식 사회자 매칭", template: "%s · 앤유" },
  description: "아직도 친구가 사회보나요? 결혼식 사회는 앤유. 실시간 사회자 매칭, 축가·뮤지컬·연주·댄스까지.",
  appleWebApp: { capable: true, title: "앤유", statusBarStyle: "default" },
  icons: { icon: asset("/icon.svg"), apple: asset("/icon.svg") },
};

export const viewport: Viewport = {
  themeColor: "#ff5f7e",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <AppShell>{children}</AppShell>
        <SwRegister />
      </body>
    </html>
  );
}
