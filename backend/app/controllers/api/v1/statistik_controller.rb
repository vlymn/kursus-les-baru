module Api
  module V1
    class StatistikController < ApplicationController
      def index
        render json: {
          kursus: Kursus.count,
          siswa: Siswa.count,
          pengajar: Pengajar.count,
          pendaftaran: Pendaftaran.count,
          pendaftaran_menunggu: Pendaftaran.where(status: 'menunggu').count,
          pembayaran: Pembayaran.count,
          total_pendapatan: Pembayaran.sum(:harga).to_f
        }
      end
    end
  end
end
