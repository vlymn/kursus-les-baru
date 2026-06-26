class CreatePendaftaran < ActiveRecord::Migration[7.1]
  def change
    create_table :pendaftaran do |t|
      t.string :nama, null: false
      t.string :email, null: false
      t.references :kursus, null: true, foreign_key: true
      t.string :status, default: 'menunggu'
      t.timestamps
    end
    add_index :pendaftaran, :status
  end
end
