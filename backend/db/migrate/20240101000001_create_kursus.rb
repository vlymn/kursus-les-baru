class CreateKursus < ActiveRecord::Migration[7.1]
  def change
    create_table :kursus do |t|
      t.string :nama, null: false
      t.string :kategori, null: false
      t.timestamps
    end
    add_index :kursus, :nama, unique: true
  end
end
