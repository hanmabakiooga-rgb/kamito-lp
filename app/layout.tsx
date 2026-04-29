import type { Metadata } from "next";
import { Noto_Serif_JP, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-serif-jp",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-latin",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KAMITO — 紙と、",
  description:
    "触れた瞬間に、記憶に溶けこむ。活版印刷・ダイカット・箔押しの特殊名刺ブランド。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoSerifJP.variable} ${cormorantGaramond.variable}`}
    >
      <body style={{ fontFamily: "var(--font-serif-jp), 'Hiragino Mincho ProN', serif" }}>
        {children}
      </body>
    </html>
  );
}
