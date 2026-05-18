import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "言い訳まんぼう｜そっと差し出す謝罪ジェネレーター",
  description:
    "遅刻・体調不良・締切遅れ・返信遅れ…どうしてもしんどい時のための、やさしい言い訳と謝罪文ジェネレーターです。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
