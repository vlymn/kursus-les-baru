"use client";
import { useState, useEffect } from "react";

interface Pengajar { id: string; nama: string; kursus: string; }
interface KursusItem { nama: string; }

export default function PengajarPage() {
  const [data, setData] = useState<Pengajar[]>([]);
  const [kursusList, setKursusList] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [delId, setDelId] = useState<string | null>(null);
  const [edit, setEdit] = useState<Pengajar | null>(null);
  const [form, setForm] = useState({ nama: "", kursus: "" });
  const [alert, setAlert] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const kursusRaw: KursusItem[] = JSON.parse(localStorage.getItem("kursus") || "[]");
    const names = kursusRaw.map(k => k.nama);
    setKursusList(names);
    const pgj: Pengajar[] = JSON.parse(localStorage.getItem("pengajar") || "[]");
    setData(pgj.filter(p => names.includes(p.kursus)).map(p => ({ ...p, id: p.id || Date.now().toString() + Math.random() })));
  }, []);

  const save = (list: Pengajar[]) => { localStorage.setItem("pengajar", JSON.stringify(list)); setData(list); };
  const showAlert = (type: "success" | "error", msg: string) => { setAlert({ type, msg }); setTimeout(() => setAlert(null), 3000); };

  const openAdd = () => { setEdit(null); setForm({ nama: "", kursus: "" }); setModal(true); };
  const openEdit = (item: Pengajar) => { setEdit(item); setForm({ nama: item.nama, kursus: item.kursus }); setModal(true); };

  const availableKursus = kursusList.filter(k => !data.some(d => d.kursus === k && d.id !== edit?.id));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nama.trim() || !form.kursus) return showAlert("error", "Semua field harus diisi");
    if (data.some(d => d.kursus === form.kursus && d.id !== edit?.id))
      return showAlert("error", "Kursus ini sudah memiliki pengajar");

    if (edit) {
      save(data.map(d => d.id === edit.id ? { ...d, ...form } : d));
      showAlert("success", "Data pengajar berhasil diperbarui");
    } else {
      save([...data, { id: Date.now().toString(), ...form }]);
      showAlert("success", "Pengajar berhasil ditambahkan");
    }
    setModal(false);
  };

  const handleDelete = (id: string) => {
    save(data.filter(d => d.id !== id));
    setDelId(null);
    showAlert("success", "Data pengajar berhasil dihapus");
  };

  const filtered = data.filter(d =>
    d.nama.toLowerCase().includes(search.toLowerCase()) ||
    d.kursus.toLowerCase().includes(search.toLowerCase())
  );

  if (!mounted) return null;

  return (
    <div>
      <div className="page-hero" style={{ background: "linear-gradient(135deg,#7c2d12,#ea580c)" }}>
        <div>
          <h1>Manajemen Pengajar</h1>
          <p>Kelola penugasan pengajar pada setiap kursus</p>
        </div>
        <button className="btn btn-white" onClick={openAdd} disabled={availableKursus.length === 0}>
          + Tambah Pengajar
        </button>
      </div>

      <div className="main-content">
        {alert && <div className={`alert alert-${alert.type}`}>{alert.type === "success" ? "✓" : "✗"} {alert.msg}</div>}

        {availableKursus.length === 0 && data.length > 0 && (
          <div className="alert alert-success" style={{ marginBottom: 18 }}>
            ✓ Semua kursus sudah memiliki pengajar
          </div>
        )}

        <div className="card">
          <div className="table-toolbar">
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input placeholder="Cari nama pengajar atau kursus..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <span className="text-muted">{filtered.length} pengajar</span>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">👨‍🏫</div>
              <h3>Belum ada pengajar</h3>
              <p>Tambahkan pengajar untuk setiap kursus yang tersedia</p>
              <button className="btn btn-primary" onClick={openAdd} disabled={kursusList.length === 0}>+ Tambah Pengajar</button>
            </div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: 48 }}>No</th>
                    <th>Nama Pengajar</th>
                    <th>Kursus Diampu</th>
                    <th style={{ width: 160, textAlign: "center" }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p, i) => (
                    <tr key={p.id}>
                      <td style={{ color: "#94a3b8", fontSize: 13 }}>{i + 1}</td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{ width: 36, height: 36, background: "#ffedd5", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>👨‍🏫</div>
                          <span style={{ fontWeight: 600 }}>{p.nama}</span>
                        </div>
                      </td>
                      <td><span className="badge badge-orange">{p.kursus}</span></td>
                      <td>
                        <div className="td-actions">
                          <button className="btn btn-secondary btn-sm" onClick={() => openEdit(p)}>✏️ Edit</button>
                          <button className="btn btn-danger btn-sm" onClick={() => setDelId(p.id)}>🗑️</button>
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
              <span className="modal-title">{edit ? "Edit Pengajar" : "Tambah Pengajar Baru"}</span>
              <button className="modal-close" onClick={() => setModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Nama Pengajar</label>
                  <input className="form-input" placeholder="Nama lengkap pengajar"
                    value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Kursus Diampu</label>
                  <select className="form-select" value={form.kursus}
                    onChange={e => setForm({ ...form, kursus: e.target.value })}>
                    <option value="">-- Pilih Kursus --</option>
                    {edit && <option value={edit.kursus}>{edit.kursus} (saat ini)</option>}
                    {availableKursus.map(k => <option key={k} value={k}>{k}</option>)}
                  </select>
                  <div className="text-muted" style={{ marginTop: 6, fontSize: 12 }}>Hanya kursus yang belum memiliki pengajar</div>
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
            <div className="modal-header"><span className="modal-title">Hapus Pengajar?</span></div>
            <div className="modal-body"><p className="text-muted">Data pengajar akan dihapus permanen dari sistem.</p></div>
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