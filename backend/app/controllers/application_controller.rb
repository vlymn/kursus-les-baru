class ApplicationController < ActionController::API
  rescue_from ActiveRecord::RecordNotFound do |_e|
    render json: { error: 'Data tidak ditemukan' }, status: :not_found
  end

  rescue_from ActionController::ParameterMissing do |e|
    render json: { error: e.message }, status: :bad_request
  end

  rescue_from ActiveRecord::RecordInvalid do |e|
    render json: { errors: e.record.errors.full_messages }, status: :unprocessable_entity
  end
end
