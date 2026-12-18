import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NIAGIX — Studio Lakaran Model Rumah & Ruangan AI",
  description:
    "Sistem penjanaan lakaran model rumah, bangunan, dan ruangan secara AI berdasarkan ukuran, bahagian, dan jenis barangan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ms" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
