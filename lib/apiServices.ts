import { api } from "./api";

export interface Kursus { id?: number; nama: string; kategori: string; pengajar?: { id: number; nama: string }[]; siswa_count?: number; }
export interface Pengajar { id?: number; nama: string; kursus_id: number; kursus?: Kursus; }
export interface Siswa { id?: number; nama: string; email: string; kode?: string; kursus_id?: number; harga: number; kursus?: Kursus; }
export interface Pendaftaran { id?: number; nama: string; email: string; kursus_id?: number; status?: string; kursus?: Kursus; created_at?: string; }
export interface Pembayaran { id?: number; pendaftaran_id: number; harga: number; tanggal_bayar: string; pendaftaran?: Pendaftaran; siswa?: Siswa; }

export const kursusApi = {
  getAll: () => api.get<Kursus[]>("/kursus"),
  create: (d: Omit<Kursus, "id">) => api.post<Kursus>("/kursus", { kursus: d }),
  update: (id: number, d: Partial<Kursus>) => api.put<Kursus>(`/kursus/${id}`, { kursus: d }),
  delete: (id: number) => api.delete<void>(`/kursus/${id}`),
};
export const pengajarApi = {
  getAll: () => api.get<Pengajar[]>("/pengajar"),
  create: (d: Omit<Pengajar, "id">) => api.post<Pengajar>("/pengajar", { pengajar: d }),
  update: (id: number, d: Partial<Pengajar>) => api.put<Pengajar>(`/pengajar/${id}`, { pengajar: d }),
  delete: (id: number) => api.delete<void>(`/pengajar/${id}`),
};
export const siswaApi = {
  getAll: () => api.get<Siswa[]>("/siswa"),
  create: (d: Omit<Siswa, "id" | "kode">) => api.post<Siswa>("/siswa", { siswa: d }),
  update: (id: number, d: Partial<Siswa>) => api.put<Siswa>(`/siswa/${id}`, { siswa: d }),
  delete: (id: number) => api.delete<void>(`/siswa/${id}`),
};
export const pendaftaranApi = {
  getAll: () => api.get<Pendaftaran[]>("/pendaftaran"),
  create: (d: Omit<Pendaftaran, "id">) => api.post<Pendaftaran>("/pendaftaran", { pendaftaran: d }),
  update: (id: number, d: Partial<Pendaftaran>) => api.put<Pendaftaran>(`/pendaftaran/${id}`, { pendaftaran: d }),
  delete: (id: number) => api.delete<void>(`/pendaftaran/${id}`),
  prosesBayar: (id: number, harga: number) => api.post(`/pendaftaran/${id}/proses_bayar`, { harga }),
};
export const pembayaranApi = {
  getAll: () => api.get<Pembayaran[]>("/pembayaran"),
  delete: (id: number) => api.delete<void>(`/pembayaran/${id}`),
};
