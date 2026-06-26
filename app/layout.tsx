import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "KursusLes - Sistem Manajemen Kursus",
  description: "Sistem manajemen kursus dan les privat terpadu",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <Sidebar />
        <div className="main-wrapper">{children}</div>
      </body>
    </html>
  );
}
