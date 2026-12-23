// Oyunun yazısı (23 Aralık 2026): telefonun "Yazı Büyüklüğü" ayarı oyunun yazılarını BÜYÜTMEZ.
// Kutular, düğmeler ve rozetler sabit ölçülü resimlerle çizili; Murat'ın telefonunda (~1,3 kat) yazılar çerçevelerden taşıyordu.
// YENİ DOSYADA Text / TextInput'u 'react-native' yerine BURADAN al; Animated.Text'e allowFontScaling={false} yaz.
import React from 'react';
import { Text as RNText, TextInput as RNTextInput } from 'react-native';

export function Text(props) {
  return <RNText allowFontScaling={false} {...props} />;
}
export function TextInput(props) {
  return <RNTextInput allowFontScaling={false} {...props} />;
}
