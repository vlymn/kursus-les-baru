"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard", icon: "⊞" },
  { href: "/kursus", label: "Kursus", icon: "📖" },
  { href: "/pendaftaran", label: "Pendaftaran", icon: "📝" },
  { href: "/pembayaran", label: "Pembayaran", icon: "💳" },
  { href: "/siswa", label: "Siswa", icon: "👥" },
  { href: "/pengajar", label: "Pengajar", icon: "👨‍🏫" },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">📚</div>
        <div className="brand-text">
          <h1>KursusLes</h1>
          <p>Admin Panel</p>
        </div>
      </div>
      <nav className="sidebar-nav">
        <div className="nav-section">Menu Utama</div>
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}
            className={`nav-link ${pathname === item.href ? "active" : ""}`}>
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="sidebar-footer">© 2024 KursusLes v1.0</div>
    </aside>
  );
}
