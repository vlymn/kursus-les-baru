puts "Membersihkan data lama..."
Pembayaran.delete_all
Pendaftaran.delete_all
Siswa.delete_all
Pengajar.delete_all
Kursus.delete_all

puts "Membuat data kursus..."
kursus_records = [
  { nama: 'Matematika Dasar', kategori: 'Matematika' },
  { nama: 'Matematika Lanjutan', kategori: 'Matematika' },
  { nama: 'Bahasa Inggris', kategori: 'Bahasa' },
  { nama: 'Bahasa Mandarin', kategori: 'Bahasa' },
  { nama: 'Fisika', kategori: 'Sains' },
  { nama: 'Kimia', kategori: 'Sains' },
  { nama: 'Pemrograman Web', kategori: 'Teknologi' },
  { nama: 'Desain Grafis', kategori: 'Seni' },
].map { |k| Kursus.create!(k) }

puts "Membuat data pengajar..."
[
  { nama: 'Budi Santoso, S.Pd', kursus: kursus_records[0] },
  { nama: 'Dr. Siti Rahayu', kursus: kursus_records[2] },
  { nama: 'Ahmad Fauzi, M.Si', kursus: kursus_records[4] },
  { nama: 'Dewi Kurnia, S.Kom', kursus: kursus_records[6] },
  { nama: 'Rizki Pratama', kursus: kursus_records[7] },
].each { |p| Pengajar.create!(p) }

puts "Membuat data siswa..."
[
  { nama: 'Andi Pratama', email: 'andi@example.com', kursus: kursus_records[0], harga: 500_000 },
  { nama: 'Bela Susanti', email: 'bela@example.com', kursus: kursus_records[2], harga: 600_000 },
  { nama: 'Candra Wijaya', email: 'candra@example.com', kursus: kursus_records[6], harga: 750_000 },
  { nama: 'Dina Permata', email: 'dina@example.com', kursus: kursus_records[4], harga: 550_000 },
].each { |s| Siswa.create!(s) }

puts "Membuat data pendaftaran..."
[
  { nama: 'Eko Setiawan', email: 'eko@example.com', kursus: kursus_records[1], status: 'menunggu' },
  { nama: 'Farah Nabila', email: 'farah@example.com', kursus: kursus_records[3], status: 'menunggu' },
  { nama: 'Gilang Ramadhan', email: 'gilang@example.com', kursus: kursus_records[5], status: 'diproses' },
].each { |p| Pendaftaran.create!(p) }

puts ""
puts "✅ Seed selesai!"
puts "   Kursus      : #{Kursus.count}"
puts "   Pengajar    : #{Pengajar.count}"
puts "   Siswa       : #{Siswa.count}"
puts "   Pendaftaran : #{Pendaftaran.count}"
