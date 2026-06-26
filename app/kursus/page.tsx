"use client";
import { useState, useEffect } from "react";

interface Kursus { id: string; nama: string; kategori: string; }

const KATEGORI = ["Matematika", "Bahasa", "Sains", "Teknologi", "Seni", "Olahraga", "Lainnya"];
const BADGE: Record<string, string> = {
  Matematika: "badge-blue", Bahasa: "badge-green", Sains: "badge-orange",
  Teknologi: "badge-purple", Seni: "badge-rose", Olahraga: "badge-gray", Lainnya: "badge-gray",
};

export default function KursusPage() {
  const [data, setData] = useState<Kursus[]>([]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [delId, setDelId] = useState<string | null>(null);
  const [edit, setEdit] = useState<Kursus | null>(null);
  const [form, setForm] = useState({ nama: "", kategori: "" });
  const [alert, setAlert] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setData(JSON.parse(localStorage.getItem("kursus") || "[]"));
  }, []);

  const save = (list: Kursus[]) => { localStorage.setItem("kursus", JSON.stringify(list)); setData(list); };

  const showAlert = (type: "success" | "error", msg: string) => {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 3000);
  };

  const openAdd = () => { setEdit(null); setForm({ nama: "", kategori: "" }); setModal(true); };
  const openEdit = (item: Kursus) => { setEdit(item); setForm({ nama: item.nama, kategori: item.kategori }); setModal(true); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nama.trim() || !form.kategori) return showAlert("error", "Semua field harus diisi");
    if (data.some(k => k.nama.toLowerCase() === form.nama.toLowerCase() && k.id !== edit?.id))
      return showAlert("error", "Nama kursus sudah ada");
    if (edit) {
      const updated = data.map(k => k.id === edit.id ? { ...k, ...form } : k);
      const pgj = JSON.parse(localStorage.getItem("pengajar") || "[]");
      localStorage.setItem("pengajar", JSON.stringify(pgj.map((p: { kursus: string }) => p.kursus === edit.nama ? { ...p, kursus: form.nama } : p)));
      save(updated);
      showAlert("success", "Kursus berhasil diperbarui");
    } else {
      save([...data, { id: Date.now().toString(), ...form }]);
      showAlert("success", "Kursus berhasil ditambahkan");
    }
    setModal(false);
  };

  const handleDelete = (id: string) => {
    const item = data.find(k => k.id === id);
    if (!item) return;
    const pgj = JSON.parse(localStorage.getItem("pengajar") || "[]");
    localStorage.setItem("pengajar", JSON.stringify(pgj.filter((p: { kursus: string }) => p.kursus !== item.nama)));
    save(data.filter(k => k.id !== id));
    setDelId(null);
    showAlert("success", "Kursus berhasil dihapus");
  };

  const filtered = data.filter(k =>
    k.nama.toLowerCase().includes(search.toLowerCase()) ||
    k.kategori.toLowerCase().includes(search.toLowerCase())
  );

  if (!mounted) return null;

  return (
    <div>
      <div className="page-hero" style={{ background: "linear-gradient(135deg,#1e3a5f,#1d4ed8)" }}>
        <div>
          <h1>Manajemen Kursus</h1>
          <p>Kelola daftar kursus yang tersedia di sistem</p>
        </div>
        <button className="btn btn-white" onClick={openAdd}>+ Tambah Kursus</button>
      </div>

      <div className="main-content">
        {alert && <div className={`alert alert-${alert.type}`}>{alert.type === "success" ? "✓" : "✗"} {alert.msg}</div>}

        <div className="card">
          <div className="table-toolbar">
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input placeholder="Cari kursus atau kategori..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <span className="text-muted">{filtered.length} kursus</span>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📖</div>
              <h3>Belum ada kursus</h3>
              <p>Tambahkan kursus pertama untuk memulai</p>
              <button className="btn btn-primary" onClick={openAdd}>+ Tambah Kursus</button>
            </div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: 48 }}>No</th>
                    <th>Nama Kursus</th>
                    <th>Kategori</th>
                    <th style={{ width: 160, textAlign: "center" }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((k, i) => (
                    <tr key={k.id}>
                      <td style={{ color: "#94a3b8", fontSize: 13 }}>{i + 1}</td>
                      <td style={{ fontWeight: 600 }}>{k.nama}</td>
                      <td><span className={`badge ${BADGE[k.kategori] || "badge-gray"}`}>{k.kategori}</span></td>
                      <td>
                        <div className="td-actions">
                          <button className="btn btn-secondary btn-sm" onClick={() => openEdit(k)}>✏️ Edit</button>
                          <button className="btn btn-danger btn-sm" onClick={() => setDelId(k.id)}>🗑️</button>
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
              <span className="modal-title">{edit ? "Edit Kursus" : "Tambah Kursus Baru"}</span>
              <button className="modal-close" onClick={() => setModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Nama Kursus</label>
                  <input className="form-input" placeholder="Contoh: Matematika Dasar"
                    value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Kategori</label>
                  <select className="form-select" value={form.kategori}
                    onChange={e => setForm({ ...form, kategori: e.target.value })}>
                    <option value="">-- Pilih Kategori --</option>
                    {KATEGORI.map(k => <option key={k} value={k}>{k}</option>)}
                  </select>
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
            <div className="modal-header"><span className="modal-title">Hapus Kursus?</span></div>
            <div className="modal-body">
              <p className="text-muted">Pengajar yang terkait juga akan dihapus. Tindakan ini tidak bisa dibatalkan.</p>
            </div>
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