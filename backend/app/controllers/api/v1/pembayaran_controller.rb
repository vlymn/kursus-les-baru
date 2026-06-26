module Api
  module V1
    class PembayaranController < ApplicationController
      before_action :set_pembayaran, only: [:show, :destroy]

      def index
        @pembayaran = Pembayaran.all.ordered.includes(:pendaftaran, :siswa)
        render json: @pembayaran.as_json(
          include: {
            pendaftaran: { only: [:id, :nama, :email] },
            siswa: { only: [:id, :nama, :kode] }
          }
        )
      end

      def show
        render json: @pembayaran.as_json(include: { pendaftaran: {}, siswa: {} })
      end

      def create
        @pembayaran = Pembayaran.new(pembayaran_params)
        if @pembayaran.save
          render json: @pembayaran, status: :created
        else
          render json: { errors: @pembayaran.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def destroy
        @pembayaran.destroy
        head :no_content
      end

      private

      def set_pembayaran
        @pembayaran = Pembayaran.find(params[:id])
      end

      def pembayaran_params
        params.require(:pembayaran).permit(:pendaftaran_id, :siswa_id, :harga, :tanggal_bayar)
      end
    end
  end
end
