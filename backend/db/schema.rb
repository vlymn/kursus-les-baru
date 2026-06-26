ActiveRecord::Schema[7.1].define(version: 2024_01_01_000005) do
  create_table "kursus", force: :cascade do |t|
    t.string "nama", null: false
    t.string "kategori", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["nama"], name: "index_kursus_on_nama", unique: true
  end

  create_table "pengajar", force: :cascade do |t|
    t.string "nama", null: false
    t.integer "kursus_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["kursus_id"], name: "idx_pengajar_kursus_unique", unique: true
  end

  create_table "siswa", force: :cascade do |t|
    t.string "nama", null: false
    t.string "email", null: false
    t.string "kode"
    t.integer "kursus_id"
    t.decimal "harga", precision: 15, scale: 2, default: "0.0"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_siswa_on_email", unique: true
    t.index ["kode"], name: "index_siswa_on_kode", unique: true
    t.index ["kursus_id"], name: "index_siswa_on_kursus_id"
  end

  create_table "pendaftaran", force: :cascade do |t|
    t.string "nama", null: false
    t.string "email", null: false
    t.integer "kursus_id"
    t.string "status", default: "menunggu"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["kursus_id"], name: "index_pendaftaran_on_kursus_id"
    t.index ["status"], name: "index_pendaftaran_on_status"
  end

  create_table "pembayaran", force: :cascade do |t|
    t.integer "pendaftaran_id", null: false
    t.integer "siswa_id"
    t.decimal "harga", precision: 15, scale: 2, null: false
    t.date "tanggal_bayar", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["pendaftaran_id"], name: "index_pembayaran_on_pendaftaran_id"
    t.index ["siswa_id"], name: "index_pembayaran_on_siswa_id"
  end

  add_foreign_key "pengajar", "kursus"
  add_foreign_key "siswa", "kursus"
  add_foreign_key "pendaftaran", "kursus"
  add_foreign_key "pembayaran", "pendaftaran"
  add_foreign_key "pembayaran", "siswa"
end
