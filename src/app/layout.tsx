import type { Metadata } from "next";
import { Be_Vietnam_Pro, Lora } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/layout/ScrollToTop";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-be-vietnam",
});

const lora = Lora({
  subsets: ["vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: "Luna Spa & Academy | Xuyên Mộc",
  description: "Viện thẩm mỹ uy tín tại Xuyên Mộc, chuyên phun xăm, chăm sóc da và đào tạo học viên.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} ${lora.variable}`} data-scroll-behavior="smooth">
      <body className="antialiased">
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
