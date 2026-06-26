Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      resources :kursus
      resources :pengajar
      resources :siswa
      resources :pendaftaran do
        member do
          post :proses_bayar
        end
      end
      resources :pembayaran
      get :statistik, to: 'statistik#index'
    end
  end

  get '/health', to: proc { [200, { 'Content-Type' => 'application/json' }, ['{"status":"ok"}']] }
end
