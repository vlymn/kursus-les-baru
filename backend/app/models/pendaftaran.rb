class Pendaftaran < ApplicationRecord
  belongs_to :kursus, optional: true

  STATUSES = %w[menunggu diproses selesai].freeze

  validates :nama, presence: { message: 'Nama tidak boleh kosong' }
  validates :email, presence: { message: 'Email tidak boleh kosong' },
                    format: { with: URI::MailTo::EMAIL_REGEXP, message: 'Format email tidak valid' }
  validates :status, inclusion: { in: STATUSES, message: 'Status tidak valid' }

  after_initialize :set_default_status, if: :new_record?

  scope :menunggu, -> { where(status: 'menunggu') }
  scope :ordered, -> { order(created_at: :desc) }

  private

  def set_default_status
    self.status ||= 'menunggu'
  end
end
