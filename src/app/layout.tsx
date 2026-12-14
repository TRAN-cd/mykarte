import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const jpFont = Noto_Sans_JP({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jp',
})

const enFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-en',
})

const SITE_NAME = "myカルテ"
const DESCRIPTION = "手軽に記録して、手軽に振り返る。体調や通院の記録をまとめて残せる、私専用の健康記録アプリです。"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3001"),
  title: {
    default: `${SITE_NAME}｜健康記録アプリ`,
    template: `%s｜${SITE_NAME}`,
  },
  description: DESCRIPTION,
  openGraph: {
    title: `${SITE_NAME}｜健康記録アプリ`,
    description: DESCRIPTION,
    siteName: SITE_NAME,
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME}｜健康記録アプリ`,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${jpFont.variable} ${enFont.variable} h-full antialiased`}
    >
      <body className="flex flex-col min-h-screen">
        {children}
      </body>
    </html>
  );
}
