class CreatePembayaran < ActiveRecord::Migration[7.1]
  def change
    create_table :pembayaran do |t|
      t.references :pendaftaran, null: false, foreign_key: true
      t.references :siswa, null: true, foreign_key: true
      t.decimal :harga, precision: 15, scale: 2, null: false
      t.date :tanggal_bayar, null: false
      t.timestamps
    end
  end
end
