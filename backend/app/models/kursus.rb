class Kursus < ApplicationRecord
  has_many :pengajar, dependent: :destroy
  has_many :siswa, dependent: :nullify
  has_many :pendaftaran, dependent: :nullify

  validates :nama, presence: { message: 'Nama kursus tidak boleh kosong' },
                   uniqueness: { case_sensitive: false, message: 'Nama kursus sudah ada' }
  validates :kategori, presence: { message: 'Kategori tidak boleh kosong' }

  scope :ordered, -> { order(:nama) }

  def siswa_count
    siswa.count
  end
end
