import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vaviyen | Uçtan Uca Endüstriyel Yazılım & Donanım Mühendisliği",
  description:
    "Vaviyen, Konya merkezli endüstriyel yazılım ve donanım mühendisliği firmasıdır. WMS, ERP, ISCC izlenebilirlik, RFID personel takip ve özel endüstriyel otomasyon sistemleri. Otomotiv, geri dönüşüm ve ağır sanayi için uçtan uca çözümler.",
  keywords: [
    "endüstriyel yazılım",
    "WMS",
    "ERP",
    "ISCC izlenebilirlik",
    "RFID personel takip",
    "SCADA",
    "fabrika otomasyonu",
    "Konya yazılım",
    "Vaviyen",
    "donanım entegrasyonu",
    "dijital dönüşüm",
  ],
  authors: [{ name: "Vaviyen Mühendislik" }],
  creator: "Vaviyen",
  publisher: "Vaviyen",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://vaviyen.com",
    siteName: "Vaviyen",
    title: "Vaviyen | Fabrikanızın DNA'sını Yeniden Yazıyoruz",
    description:
      "Uyumsuz paket programları unutun. Süreçlerinizi mühendislerimizle analiz ediyor, donanım altyapısını kuruyor ve uçtan uca izlenebilirlik sağlayan terzi işi sistemler inşa ediyoruz.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaviyen | Uçtan Uca Endüstriyel Yazılım & Donanım",
    description:
      "Kablolamadan sensör kurulumuna kadar fabrikanızı dijitalleşmeye hazırlıyor, sonra yazılımı kuruyoruz.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0F1115",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-[#0F1115] text-[#E8EAF0] antialiased">
        {children}
      </body>
    </html>
  );
}
