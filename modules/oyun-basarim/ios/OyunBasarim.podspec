Pod::Spec.new do |s|
  s.name           = 'OyunBasarim'
  s.version        = '1.0.0'
  s.summary        = 'Prism Orchard Game Center basarimlari'
  s.description    = 'Game Center girisi, basarim bildirimi ve basarim ekrani'
  s.author         = 'murat5561'
  s.homepage       = 'https://github.com/tiryakimurat5555-ton/meyve-oyunu'
  s.license        = 'MIT'
  s.platforms      = { :ios => '15.1' }
  s.source         = { git: '' }
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.frameworks     = 'GameKit'
  s.pod_target_xcconfig = { 'DEFINES_MODULE' => 'YES', 'SWIFT_COMPILATION_MODE' => 'wholemodule' }
  s.source_files = '**/*.{h,m,swift}'
end
