module Api
  module V1
    class KursusController < ApplicationController
      before_action :set_kursus, only: [:show, :update, :destroy]

      def index
        @kursus = Kursus.all.ordered.includes(:pengajar)
        render json: @kursus.map { |k|
          k.as_json(include: { pengajar: { only: [:id, :nama] } })
           .merge('siswa_count' => k.siswa_count)
        }
      end

      def show
        render json: @kursus.as_json(
          include: {
            pengajar: { only: [:id, :nama] },
            siswa: { only: [:id, :nama, :email, :kode] }
          }
        ).merge('siswa_count' => @kursus.siswa_count)
      end

      def create
        @kursus = Kursus.new(kursus_params)
        if @kursus.save
          render json: @kursus, status: :created
        else
          render json: { errors: @kursus.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def update
        if @kursus.update(kursus_params)
          render json: @kursus
        else
          render json: { errors: @kursus.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def destroy
        @kursus.destroy
        head :no_content
      end

      private

      def set_kursus
        @kursus = Kursus.find(params[:id])
      end

      def kursus_params
        params.require(:kursus).permit(:nama, :kategori)
      end
    end
  end
end
