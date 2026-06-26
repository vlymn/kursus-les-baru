module Api
  module V1
    class PengajarController < ApplicationController
      before_action :set_pengajar, only: [:show, :update, :destroy]

      def index
        @pengajar = Pengajar.all.ordered.includes(:kursus)
        render json: @pengajar.as_json(include: { kursus: { only: [:id, :nama, :kategori] } })
      end

      def show
        render json: @pengajar.as_json(include: { kursus: { only: [:id, :nama, :kategori] } })
      end

      def create
        @pengajar = Pengajar.new(pengajar_params)
        if @pengajar.save
          render json: @pengajar.as_json(include: { kursus: { only: [:id, :nama] } }), status: :created
        else
          render json: { errors: @pengajar.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def update
        if @pengajar.update(pengajar_params)
          render json: @pengajar.as_json(include: { kursus: { only: [:id, :nama] } })
        else
          render json: { errors: @pengajar.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def destroy
        @pengajar.destroy
        head :no_content
      end

      private

      def set_pengajar
        @pengajar = Pengajar.find(params[:id])
      end

      def pengajar_params
        params.require(:pengajar).permit(:nama, :kursus_id)
      end
    end
  end
end
