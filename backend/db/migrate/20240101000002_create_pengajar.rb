class CreatePengajar < ActiveRecord::Migration[7.1]
  def change
    create_table :pengajar do |t|
      t.string :nama, null: false
      t.references :kursus, null: false, foreign_key: true
      t.timestamps
    end
    add_index :pengajar, :kursus_id, unique: true, name: 'idx_pengajar_kursus_unique'
  end
end
