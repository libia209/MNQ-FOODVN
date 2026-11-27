import type { Metadata } from "next";
import { Playfair_Display, Merriweather, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "700"],
  variable: "--font-merriweather",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Di Sản Ẩm Thực Việt Nam & Hồn Dấu Xứ Quảng",
  description:
    "Trang web văn hóa đa phương tiện giới thiệu toàn cảnh văn hóa ẩm thực 3 miền Bắc - Trung - Nam, tôn vinh vùng đất Quảng Nam - Đà Nẵng như một tâm điểm di sản đặc biệt.",
  keywords: [
    "Ẩm thực Việt Nam",
    "Di sản Xứ Quảng",
    "Mì Quảng",
    "Cao Lầu Hội An",
    "Văn hóa Đà Nẵng",
    "Vietnam Culinary Heritage",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${playfair.variable} ${merriweather.variable} ${beVietnam.variable}`}
    >
      <body className="font-sans bg-ivory text-ink antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
