class Pengajar < ApplicationRecord
  belongs_to :kursus

  validates :nama, presence: { message: 'Nama pengajar tidak boleh kosong' }
  validates :kursus_id, uniqueness: { message: 'Kursus ini sudah memiliki pengajar' }

  scope :ordered, -> { order(:nama) }
end
