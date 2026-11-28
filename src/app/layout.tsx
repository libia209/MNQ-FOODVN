import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&family=Merriweather:ital,wght@0,300;0,400;0,700;1,400&family=Playfair+Display:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-ivory text-ink antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
