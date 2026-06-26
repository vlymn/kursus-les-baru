"use client";
import { useState, useEffect } from "react";

interface Pendaftaran { id: string; nama: string; email: string; kursus: string; }
interface Siswa { nama: string; email: string; kursus: string; }

export default function PendaftaranPage() {
  const [data, setData] = useState<Pendaftaran[]>([]);
  const [kursusList, setKursusList] = useState<string[]>([]);
  const [siswaList, setSiswaList] = useState<Siswa[]>([]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [delId, setDelId] = useState<string | null>(null);
  const [edit, setEdit] = useState<Pendaftaran | null>(null);
  const [form, setForm] = useState({ nama: "", email: "", kursus: "" });
  const [alert, setAlert] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setData(JSON.parse(localStorage.getItem("pendaftaran") || "[]"));
    const kursus = JSON.parse(localStorage.getItem("kursus") || "[]");
    setKursusList(kursus.map((k: { nama: string }) => k.nama));
    setSiswaList(JSON.parse(localStorage.getItem("siswa") || "[]"));
  }, []);

  const save = (list: Pendaftaran[]) => { localStorage.setItem("pendaftaran", JSON.stringify(list)); setData(list); };

  const showAlert = (type: "success" | "error", msg: string) => {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 3000);
  };

  const openAdd = () => { setEdit(null); setForm({ nama: "", email: "", kursus: "" }); setModal(true); };
  const openEdit = (item: Pendaftaran) => { setEdit(item); setForm({ nama: item.nama, email: item.email, kursus: item.kursus }); setModal(true); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nama.trim() || !form.email.trim() || !form.kursus) return showAlert("error", "Semua field harus diisi");

    const siswaAda = siswaList.find(s => s.email.toLowerCase() === form.email.toLowerCase());
    if (siswaAda) {
      if (siswaAda.kursus === form.kursus) return showAlert("error", "Siswa sudah terdaftar di kursus ini");
      if (siswaAda.nama.toLowerCase() !== form.nama.toLowerCase()) return showAlert("error", "Nama tidak sesuai dengan data siswa");
    }
    if (data.some(d => d.email.toLowerCase() === form.email.toLowerCase() && d.kursus === form.kursus && d.id !== edit?.id))
      return showAlert("error", "Data pendaftaran sudah ada");

    if (edit) {
      save(data.map(d => d.id === edit.id ? { ...d, ...form } : d));
      showAlert("success", "Pendaftaran berhasil diperbarui");
    } else {
      save([...data, { id: Date.now().toString(), ...form }]);
      showAlert("success", "Pendaftaran berhasil ditambahkan");
    }
    setModal(false);
  };

  const handleDelete = (id: string) => {
    save(data.filter(d => d.id !== id));
    setDelId(null);
    showAlert("success", "Pendaftaran berhasil dihapus");
  };

  const filtered = data.filter(d =>
    d.nama.toLowerCase().includes(search.toLowerCase()) ||
    d.email.toLowerCase().includes(search.toLowerCase()) ||
    d.kursus.toLowerCase().includes(search.toLowerCase())
  );

  if (!mounted) return null;

  return (
    <div>
      <div className="page-hero" style={{ background: "linear-gradient(135deg,#14532d,#16a34a)" }}>
        <div>
          <h1>Manajemen Pendaftaran</h1>
          <p>Kelola pendaftaran siswa ke kursus</p>
        </div>
        <button className="btn btn-white" onClick={openAdd}>+ Daftar Baru</button>
      </div>

      <div className="main-content">
        {alert && <div className={`alert alert-${alert.type}`}>{alert.type === "success" ? "✓" : "✗"} {alert.msg}</div>}

        <div className="card">
          <div className="table-toolbar">
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input placeholder="Cari nama, email, atau kursus..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <span className="text-muted">{filtered.length} pendaftaran</span>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <h3>Belum ada pendaftaran</h3>
              <p>Daftarkan siswa baru ke kursus yang tersedia</p>
              <button className="btn btn-primary" onClick={openAdd}>+ Daftar Baru</button>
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
                    <th style={{ width: 160, textAlign: "center" }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((d, i) => (
                    <tr key={d.id}>
                      <td style={{ color: "#94a3b8", fontSize: 13 }}>{i + 1}</td>
                      <td style={{ fontWeight: 600 }}>{d.nama}</td>
                      <td className="text-muted">{d.email}</td>
                      <td><span className="badge badge-blue">{d.kursus}</span></td>
                      <td>
                        <div className="td-actions">
                          <button className="btn btn-secondary btn-sm" onClick={() => openEdit(d)}>✏️ Edit</button>
                          <button className="btn btn-danger btn-sm" onClick={() => setDelId(d.id)}>🗑️</button>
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
              <span className="modal-title">{edit ? "Edit Pendaftaran" : "Pendaftaran Baru"}</span>
              <button className="modal-close" onClick={() => setModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Nama Siswa</label>
                  <input className="form-input" placeholder="Nama lengkap siswa"
                    value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" placeholder="email@contoh.com"
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Kursus</label>
                  <select className="form-select" value={form.kursus}
                    onChange={e => setForm({ ...form, kursus: e.target.value })}>
                    <option value="">-- Pilih Kursus --</option>
                    {kursusList.map(k => <option key={k} value={k}>{k}</option>)}
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setModal(false)}>Batal</button>
                <button type="submit" className="btn btn-primary">{edit ? "Simpan" : "Daftarkan"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {delId && (
        <div className="modal-overlay" onClick={() => setDelId(null)}>
          <div className="modal" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header"><span className="modal-title">Hapus Pendaftaran?</span></div>
            <div className="modal-body"><p className="text-muted">Data pendaftaran akan dihapus permanen.</p></div>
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