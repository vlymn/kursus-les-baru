"use client";
import { useState, useEffect } from "react";

interface Pendaftaran { id: string; nama: string; email: string; kursus: string; }

function generateKode(nama: string, email: string) {
  const base = nama.toLowerCase() + email.toLowerCase();
  let hash = 0;
  for (let i = 0; i < base.length; i++) hash = base.charCodeAt(i) + ((hash << 5) - hash);
  return "SIS-" + Math.abs(hash).toString().padStart(5, "0").slice(0, 5);
}

export default function PembayaranPage() {
  const [pendaftaran, setPendaftaran] = useState<Pendaftaran[]>([]);
  const [selected, setSelected] = useState<Pendaftaran | null>(null);
  const [harga, setHarga] = useState("");
  const [modal, setModal] = useState(false);
  const [alert, setAlert] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setPendaftaran(JSON.parse(localStorage.getItem("pendaftaran") || "[]"));
  }, []);

  const showAlert = (type: "success" | "error", msg: string) => {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 3500);
  };

  const openBayar = (item: Pendaftaran) => { setSelected(item); setHarga(""); setModal(true); };

  const handleBayar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !harga || Number(harga) <= 0) return showAlert("error", "Masukkan harga yang valid");

    const siswa = JSON.parse(localStorage.getItem("siswa") || "[]");
    const siswaBaru = {
      nama: selected.nama, email: selected.email, kursus: selected.kursus,
      harga: harga, kode: generateKode(selected.nama, selected.email),
    };
    localStorage.setItem("siswa", JSON.stringify([...siswa, siswaBaru]));

    const sisa = pendaftaran.filter(d => d.id !== selected.id);
    localStorage.setItem("pendaftaran", JSON.stringify(sisa));
    setPendaftaran(sisa);

    setModal(false);
    setSelected(null);
    showAlert("success", `Pembayaran ${selected.nama} berhasil! Siswa telah ditambahkan.`);
  };

  const fmt = (n: string) => isNaN(Number(n)) ? n : new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(n));

  if (!mounted) return null;

  return (
    <div>
      <div className="page-hero" style={{ background: "linear-gradient(135deg,#78350f,#d97706)" }}>
        <div>
          <h1>Proses Pembayaran</h1>
          <p>Konfirmasi pembayaran dan pindahkan ke data siswa</p>
        </div>
        <div style={{ background: "rgba(255,255,255,.15)", border: "1px solid rgba(255,255,255,.3)", borderRadius: 10, padding: "10px 18px", fontSize: 14, color: "white" }}>
          {pendaftaran.length} menunggu pembayaran
        </div>
      </div>

      <div className="main-content">
        {alert && <div className={`alert alert-${alert.type}`}>{alert.type === "success" ? "✓" : "✗"} {alert.msg}</div>}

        <div className="card">
          <div className="card-header">
            <h2>Daftar Menunggu Pembayaran</h2>
            <span className="badge badge-orange">{pendaftaran.length} pending</span>
          </div>

          {pendaftaran.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">💳</div>
              <h3>Tidak ada pendaftaran menunggu</h3>
              <p>Semua pembayaran sudah diproses atau belum ada pendaftaran baru</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: 48 }}>No</th>
                    <th>Nama Siswa</th>
                    <th>Email</th>
                    <th>Kursus</th>
                    <th style={{ width: 140, textAlign: "center" }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {pendaftaran.map((d, i) => (
                    <tr key={d.id}>
                      <td style={{ color: "#94a3b8", fontSize: 13 }}>{i + 1}</td>
                      <td style={{ fontWeight: 600 }}>{d.nama}</td>
                      <td className="text-muted">{d.email}</td>
                      <td><span className="badge badge-blue">{d.kursus}</span></td>
                      <td>
                        <div className="td-actions">
                          <button className="btn btn-success btn-sm" onClick={() => openBayar(d)}>💳 Bayar</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {modal && selected && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Proses Pembayaran</span>
              <button className="modal-close" onClick={() => setModal(false)}>×</button>
            </div>
            <form onSubmit={handleBayar}>
              <div className="modal-body">
                <div style={{ background: "#f8fafc", borderRadius: 10, padding: "16px", marginBottom: 20, border: "1px solid #e2e8f0" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, fontSize: 14 }}>
                    <div><span className="text-muted">Nama</span><div style={{ fontWeight: 600, marginTop: 2 }}>{selected.nama}</div></div>
                    <div><span className="text-muted">Email</span><div style={{ fontWeight: 600, marginTop: 2 }}>{selected.email}</div></div>
                    <div style={{ gridColumn: "span 2" }}><span className="text-muted">Kursus</span><div style={{ marginTop: 2 }}><span className="badge badge-blue">{selected.kursus}</span></div></div>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Biaya Kursus (Rp)</label>
                  <input className="form-input" type="number" placeholder="Contoh: 500000"
                    value={harga} onChange={e => setHarga(e.target.value)} min="0" />
                  {harga && Number(harga) > 0 && (
                    <div style={{ marginTop: 6, fontSize: 13, color: "#15803d", fontWeight: 600 }}>{fmt(harga)}</div>
                  )}
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setModal(false)}>Batal</button>
                <button type="submit" className="btn btn-success">✓ Konfirmasi Bayar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}