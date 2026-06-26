class Pembayaran < ApplicationRecord
  belongs_to :pendaftaran
  belongs_to :siswa, optional: true

  validates :harga, presence: true,
                    numericality: { greater_than: 0, message: 'Harga harus lebih dari 0' }
  validates :tanggal_bayar, presence: { message: 'Tanggal bayar tidak boleh kosong' }

  scope :ordered, -> { order(tanggal_bayar: :desc) }
end
