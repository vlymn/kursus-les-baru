"use client";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState({ kursus: 0, siswa: 0, pendaftaran: 0, pengajar: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setStats({
      kursus: JSON.parse(localStorage.getItem("kursus") || "[]").length,
      siswa: JSON.parse(localStorage.getItem("siswa") || "[]").length,
      pendaftaran: JSON.parse(localStorage.getItem("pendaftaran") || "[]").length,
      pengajar: JSON.parse(localStorage.getItem("pengajar") || "[]").length,
    });
  }, []);

  const statCards = [
    { label: "Total Kursus", value: stats.kursus, icon: "📖", color: "blue", href: "/kursus" },
    { label: "Total Siswa", value: stats.siswa, icon: "👥", color: "green", href: "/siswa" },
    { label: "Pendaftaran", value: stats.pendaftaran, icon: "📝", color: "orange", href: "/pendaftaran" },
    { label: "Pengajar", value: stats.pengajar, icon: "👨‍🏫", color: "purple", href: "/pengajar" },
  ];

  const quickActions = [
    { href: "/kursus", icon: "📖", label: "Tambah Kursus", desc: "Buat kursus baru", bg: "#dbeafe" },
    { href: "/pendaftaran", icon: "📝", label: "Daftar Siswa", desc: "Proses pendaftaran baru", bg: "#dcfce7" },
    { href: "/pembayaran", icon: "💳", label: "Proses Bayar", desc: "Konfirmasi pembayaran", bg: "#ffedd5" },
    { href: "/pengajar", icon: "👨‍🏫", label: "Kelola Pengajar", desc: "Atur penugasan pengajar", bg: "#f3e8ff" },
  ];

  if (!mounted) return null;

  return (
    <div>
      <div style={{ background: "linear-gradient(135deg,#0f2460 0%,#1d4ed8 60%,#3b82f6 100%)", padding: "36px 32px 28px", color: "white" }}>
        <h1 style={{ fontSize: "26px", fontWeight: 800, marginBottom: 8 }}>Selamat Datang di KursusLes 👋</h1>
        <p style={{ fontSize: "14px", opacity: 0.82, maxWidth: 480 }}>
          Sistem manajemen kursus dan les privat terpadu. Kelola kursus, siswa, pengajar, dan pembayaran dari satu tempat.
        </p>
      </div>

      <div className="main-content">
        <div className="stats-grid">
          {statCards.map((c) => (
            <a key={c.label} href={c.href} className="stat-card">
              <div className={`stat-icon ${c.color}`}>{c.icon}</div>
              <div>
                <div className="stat-num">{c.value}</div>
                <div className="stat-label">{c.label}</div>
              </div>
            </a>
          ))}
        </div>

        <div className="card">
          <div className="card-header"><h2>Akses Cepat</h2></div>
          <div className="card-body">
            <div className="quick-grid">
              {quickActions.map((q) => (
                <a key={q.href} href={q.href} className="quick-item"
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = q.bg; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "white"; }}>
                  <div className="quick-item-icon">{q.icon}</div>
                  <div>
                    <div className="quick-item-label">{q.label}</div>
                    <div className="quick-item-desc">{q.desc}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
