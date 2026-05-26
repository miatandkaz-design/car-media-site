import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import { SiteProviders } from "@/components/SiteProviders";
import { getLocale } from "@/lib/i18n/locale";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://carcustom.example.com"),
  title: {
    default: "CarCustom | 国産スポーツカーのカスタム情報メディア",
    template: "%s | CarCustom",
  },
  description:
    "NDロードスター、GR86、BRZ、スイフトスポーツ、シビック、ジムニーのカスタム情報。車高調・ホイール・マフラー・エアロ・オイルのパーツ選びと実践レポート。",
  keywords: [
    "車カスタム",
    "NDロードスター",
    "GR86",
    "BRZ",
    "スイフトスポーツ",
    "シビック",
    "ジムニー",
    "車高調",
    "ホイール",
    "マフラー",
    "エアロ",
    "オイル",
  ],
  openGraph: {
    title: "CarCustom | 国産スポーツカーのカスタム情報メディア",
    description:
      "車種別・パーツ別のカスタム記事で、あなたの愛車をもっと楽しく。",
    type: "website",
    locale: "ja_JP",
    siteName: "CarCustom",
  },
  twitter: {
    card: "summary_large_image",
    title: "CarCustom | 国産スポーツカーのカスタム情報メディア",
    description:
      "車種別・パーツ別のカスタム記事で、あなたの愛車をもっと楽しく。",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html lang={locale} className={`${notoSansJP.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SiteProviders>{children}</SiteProviders>
      </body>
    </html>
  );
}
