module Api
  module V1
    class PendaftaranController < ApplicationController
      before_action :set_pendaftaran, only: [:show, :update, :destroy, :proses_bayar]

      def index
        @pendaftaran = Pendaftaran.all.ordered.includes(:kursus)
        render json: @pendaftaran.as_json(include: { kursus: { only: [:id, :nama] } })
      end

      def show
        render json: @pendaftaran.as_json(include: { kursus: { only: [:id, :nama] } })
      end

      def create
        @pendaftaran = Pendaftaran.new(pendaftaran_params)
        if @pendaftaran.save
          render json: @pendaftaran.as_json(include: { kursus: { only: [:id, :nama] } }), status: :created
        else
          render json: { errors: @pendaftaran.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def update
        if @pendaftaran.update(pendaftaran_params)
          render json: @pendaftaran.as_json(include: { kursus: { only: [:id, :nama] } })
        else
          render json: { errors: @pendaftaran.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def destroy
        @pendaftaran.destroy
        head :no_content
      end

      def proses_bayar
        harga = params[:harga].to_f
        return render json: { error: 'Harga harus lebih dari 0' }, status: :bad_request if harga <= 0

        ActiveRecord::Base.transaction do
          siswa = Siswa.create!(
            nama: @pendaftaran.nama,
            email: @pendaftaran.email,
            kursus_id: @pendaftaran.kursus_id,
            harga: harga
          )
          pembayaran = Pembayaran.create!(
            pendaftaran: @pendaftaran,
            siswa: siswa,
            harga: harga,
            tanggal_bayar: Date.today
          )
          @pendaftaran.update!(status: 'selesai')
          render json: { siswa: siswa, pembayaran: pembayaran }, status: :created
        end
      rescue ActiveRecord::RecordInvalid => e
        render json: { errors: e.record.errors.full_messages }, status: :unprocessable_entity
      end

      private

      def set_pendaftaran
        @pendaftaran = Pendaftaran.find(params[:id])
      end

      def pendaftaran_params
        params.require(:pendaftaran).permit(:nama, :email, :kursus_id, :status)
      end
    end
  end
end
