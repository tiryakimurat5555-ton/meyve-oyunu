// YALNIZ paket-dene dalı: bildirim sesi ve gezinme çubuğu denemesi
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { NavigationBar } from 'expo-navigation-bar';
import { izinIste, BILDIRIM_VAR } from './oyun/bildirim';
export default function Dene() {
  const [y, setY] = useState('basladi');
  React.useEffect(() => { (async () => {
    try {
      const v = await izinIste(true);
      const N = require('expo-notifications');
      console.log('PKDENE izin ' + v + ' modul ' + BILDIRIM_VAR);
      await N.scheduleNotificationAsync({ identifier: 'can', content: { title: 'Canların doldu!', body: '5 canın hazır.', sound: 'prism_bildirim.wav' }, trigger: { type: N.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 25, channelId: 'hatirlatma' } });
      console.log('PKDENE kuruldu'); setY('kuruldu');
    } catch (e) { console.log('PKDENE HATA ' + e.message); setY('HATA ' + e.message); }
  })(); }, []);
  return <View style={{ flex: 1, backgroundColor: '#d6e8ff', justifyContent: 'center' }}><Text style={{ fontSize: 24 }}>{y}</Text>
    <Pressable onPress={() => { try { NavigationBar.setHidden(true); console.log('PKDENE gizlendi'); setY('cubuk gizli'); } catch (e) { console.log('PKDENE HATA ' + e.message); } }} style={{ height: 300, backgroundColor: '#8c8' }}><Text>gizle</Text></Pressable></View>;
}
