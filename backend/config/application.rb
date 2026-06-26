require_relative "boot"
require "rails/all"
Bundler.require(*Rails.groups)

module KursusLesApi
  class Application < Rails::Application
    config.load_defaults 7.1
    config.api_only = true
    config.time_zone = 'Jakarta'
    config.active_record.default_timezone = :local
    config.i18n.default_locale = :id
  end
end
