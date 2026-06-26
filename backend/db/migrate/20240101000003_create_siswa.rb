class CreateSiswa < ActiveRecord::Migration[7.1]
  def change
    create_table :siswa do |t|
      t.string :nama, null: false
      t.string :email, null: false
      t.string :kode
      t.references :kursus, null: true, foreign_key: true
      t.decimal :harga, precision: 15, scale: 2, default: 0
      t.timestamps
    end
    add_index :siswa, :email, unique: true
    add_index :siswa, :kode, unique: true
  end
end
