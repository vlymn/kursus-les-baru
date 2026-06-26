"use client";
import { useState, useEffect } from "react";

interface Siswa { id: string; nama: string; email: string; kursus: string; harga: string; kode: string; }

function generateKode(nama: string, email: string) {
  const base = nama.toLowerCase() + email.toLowerCase();
  let hash = 0;
  for (let i = 0; i < base.length; i++) hash = base.charCodeAt(i) + ((hash << 5) - hash);
  return "SIS-" + Math.abs(hash).toString().padStart(5, "0").slice(0, 5);
}

const fmt = (n: string) => isNaN(Number(n)) ? n : new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(n));

export default function SiswaPage() {
  const [data, setData] = useState<Siswa[]>([]);
  const [kursusList, setKursusList] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [delId, setDelId] = useState<string | null>(null);
  const [edit, setEdit] = useState<Siswa | null>(null);
  const [form, setForm] = useState({ nama: "", email: "", kursus: "", harga: "" });
  const [alert, setAlert] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const raw = JSON.parse(localStorage.getItem("siswa") || "[]");
    setData(raw.map((s: Siswa) => ({ ...s, id: s.id || Date.now().toString() + Math.random(), kode: s.kode || generateKode(s.nama, s.email) })));
    const kursus = JSON.parse(localStorage.getItem("kursus") || "[]");
    setKursusList(kursus.map((k: { nama: string }) => k.nama));
  }, []);

  const save = (list: Siswa[]) => { localStorage.setItem("siswa", JSON.stringify(list)); setData(list); };
  const showAlert = (type: "success" | "error", msg: string) => { setAlert({ type, msg }); setTimeout(() => setAlert(null), 3000); };

  const openAdd = () => { setEdit(null); setForm({ nama: "", email: "", kursus: "", harga: "" }); setModal(true); };
  const openEdit = (item: Siswa) => { setEdit(item); setForm({ nama: item.nama, email: item.email, kursus: item.kursus, harga: item.harga }); setModal(true); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nama.trim() || !form.email.trim() || !form.harga) return showAlert("error", "Semua field wajib diisi");
    if (data.some(s => s.email.toLowerCase() === form.email.toLowerCase() && s.id !== edit?.id))
      return showAlert("error", "Email sudah terdaftar");

    if (edit) {
      save(data.map(s => s.id === edit.id ? { ...s, ...form, kode: generateKode(form.nama, form.email) } : s));
      showAlert("success", "Data siswa berhasil diperbarui");
    } else {
      const newSiswa: Siswa = { id: Date.now().toString(), ...form, kode: generateKode(form.nama, form.email) };
      save([...data, newSiswa]);
      showAlert("success", "Siswa berhasil ditambahkan");
    }
    setModal(false);
  };

  const handleDelete = (id: string) => {
    save(data.filter(s => s.id !== id));
    setDelId(null);
    showAlert("success", "Data siswa berhasil dihapus");
  };

  const filtered = data.filter(s =>
    s.nama.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase()) ||
    s.kode.toLowerCase().includes(search.toLowerCase()) ||
    s.kursus.toLowerCase().includes(search.toLowerCase())
  );

  if (!mounted) return null;

  return (
    <div>
      <div className="page-hero" style={{ background: "linear-gradient(135deg,#312e81,#4f46e5)" }}>
        <div>
          <h1>Data Siswa</h1>
          <p>Kelola data siswa yang terdaftar</p>
        </div>
        <button className="btn btn-white" onClick={openAdd}>+ Tambah Siswa</button>
      </div>

      <div className="main-content">
        {alert && <div className={`alert alert-${alert.type}`}>{alert.type === "success" ? "✓" : "✗"} {alert.msg}</div>}

        <div className="card">
          <div className="table-toolbar">
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input placeholder="Cari nama, email, kode, atau kursus..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <span className="text-muted">{filtered.length} siswa</span>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">👥</div>
              <h3>Belum ada data siswa</h3>
              <p>Siswa akan muncul setelah pembayaran dikonfirmasi</p>
              <button className="btn btn-primary" onClick={openAdd}>+ Tambah Manual</button>
            </div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: 48 }}>No</th>
                    <th>Kode</th>
                    <th>Nama Siswa</th>
                    <th>Email</th>
                    <th>Kursus</th>
                    <th>Biaya</th>
                    <th style={{ width: 160, textAlign: "center" }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s, i) => (
                    <tr key={s.id}>
                      <td style={{ color: "#94a3b8", fontSize: 13 }}>{i + 1}</td>
                      <td><span className="kode-tag">{s.kode}</span></td>
                      <td style={{ fontWeight: 600 }}>{s.nama}</td>
                      <td className="text-muted">{s.email}</td>
                      <td><span className="badge badge-blue">{s.kursus}</span></td>
                      <td><span className="currency">{fmt(s.harga)}</span></td>
                      <td>
                        <div className="td-actions">
                          <button className="btn btn-secondary btn-sm" onClick={() => openEdit(s)}>✏️ Edit</button>
                          <button className="btn btn-danger btn-sm" onClick={() => setDelId(s.id)}>🗑️</button>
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

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">{edit ? "Edit Siswa" : "Tambah Siswa"}</span>
              <button className="modal-close" onClick={() => setModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Nama Siswa</label>
                    <input className="form-input" placeholder="Nama lengkap"
                      value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" placeholder="email@contoh.com"
                      value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Kursus</label>
                    <select className="form-select" value={form.kursus}
                      onChange={e => setForm({ ...form, kursus: e.target.value })}>
                      <option value="">-- Pilih Kursus --</option>
                      {kursusList.map(k => <option key={k} value={k}>{k}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Biaya (Rp)</label>
                    <input className="form-input" type="number" placeholder="500000"
                      value={form.harga} onChange={e => setForm({ ...form, harga: e.target.value })} min="0" />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setModal(false)}>Batal</button>
                <button type="submit" className="btn btn-primary">{edit ? "Simpan" : "Tambah"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {delId && (
        <div className="modal-overlay" onClick={() => setDelId(null)}>
          <div className="modal" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header"><span className="modal-title">Hapus Data Siswa?</span></div>
            <div className="modal-body"><p className="text-muted">Data siswa akan dihapus permanen dan tidak bisa dipulihkan.</p></div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setDelId(null)}>Batal</button>
              <button className="btn btn-danger" onClick={() => handleDelete(delId)}>Ya, Hapus</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}