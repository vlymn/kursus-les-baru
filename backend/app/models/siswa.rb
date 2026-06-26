class Siswa < ApplicationRecord
  belongs_to :kursus, optional: true

  validates :nama, presence: { message: 'Nama siswa tidak boleh kosong' }
  validates :email, presence: { message: 'Email tidak boleh kosong' },
                    format: { with: URI::MailTo::EMAIL_REGEXP, message: 'Format email tidak valid' },
                    uniqueness: { case_sensitive: false, message: 'Email sudah terdaftar' }
  validates :harga, presence: true,
                    numericality: { greater_than_or_equal_to: 0, message: 'Harga tidak valid' }
  validates :kode, uniqueness: true, allow_nil: true

  before_create :generate_kode

  scope :ordered, -> { order(:nama) }

  private

  def generate_kode
    loop do
      self.kode = "SIS-#{rand(10000..99999)}"
      break unless Siswa.exists?(kode: self.kode)
    end
  end
end
