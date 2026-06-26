module Api
  module V1
    class SiswaController < ApplicationController
      before_action :set_siswa, only: [:show, :update, :destroy]

      def index
        @siswa = Siswa.all.ordered.includes(:kursus)
        render json: @siswa.as_json(include: { kursus: { only: [:id, :nama, :kategori] } })
      end

      def show
        render json: @siswa.as_json(include: { kursus: { only: [:id, :nama] } })
      end

      def create
        @siswa = Siswa.new(siswa_params)
        if @siswa.save
          render json: @siswa.as_json(include: { kursus: { only: [:id, :nama] } }), status: :created
        else
          render json: { errors: @siswa.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def update
        if @siswa.update(siswa_params)
          render json: @siswa.as_json(include: { kursus: { only: [:id, :nama] } })
        else
          render json: { errors: @siswa.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def destroy
        @siswa.destroy
        head :no_content
      end

      private

      def set_siswa
        @siswa = Siswa.find(params[:id])
      end

      def siswa_params
        params.require(:siswa).permit(:nama, :email, :kursus_id, :harga)
      end
    end
  end
end
