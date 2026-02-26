import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import QueryProvider from "@/components/ui/QueryProvider";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Pokédex",
    template: "%s | Pokédex",
  },
  description: "포켓몬 도감 - 모든 세대의 포켓몬을 검색하고 탐색하세요",
  keywords: ["pokemon", "pokedex", "포켓몬", "도감"],
  openGraph: {
    title: "Pokédex",
    description: "포켓몬 도감 - 모든 세대의 포켓몬을 검색하고 탐색하세요",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${poppins.variable} font-sans antialiased`}>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
