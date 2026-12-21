// Prism Orchard başarımları (19 Aralık 2026): Game Center girişi, başarım bildirimi, başarım ekranı.
// JS: oyun/basarim.js (requireOptionalNativeModule('OyunBasarim')). Kimlikler "po_<anahtar>" (App Store Connect'te aynı).
import ExpoModulesCore
import GameKit

public class OyunBasarimModule: Module {
  public func definition() -> ModuleDefinition {
    Name("OyunBasarim")

    // Oyuncuyu Game Center'a bağlar; gerekiyorsa Apple'ın giriş ekranını gösterir. Sonuç: bağlı mı
    AsyncFunction("giris") { (promise: Promise) in
      DispatchQueue.main.async {
        let oyuncu = GKLocalPlayer.local
        if oyuncu.isAuthenticated {
          promise.resolve(true)
          return
        }
        var bitti = false
        let bitir: (Bool) -> Void = { sonuc in
          if bitti { return }
          bitti = true
          promise.resolve(sonuc)
        }
        oyuncu.authenticateHandler = { [weak self] denetleyici, _ in
          if let denetleyici = denetleyici {
            if let ust = self?.appContext?.utilities?.currentViewController() {
              ust.present(denetleyici, animated: true)
            } else {
              bitir(false)
            }
            return
          }
          bitir(GKLocalPlayer.local.isAuthenticated)
        }
        // Apple hiç yanıt vermezse oyun beklemesin
        DispatchQueue.main.asyncAfter(deadline: .now() + 25) { bitir(GKLocalPlayer.local.isAuthenticated) }
      }
    }

    // Başarım ilerlemesi: yüzde 0-100 (tamam = 100). adim Android içindir, burada kullanılmaz
    AsyncFunction("bildir") { (kimlik: String, yuzde: Double, adim: Int, tamam: Bool, promise: Promise) in
      guard GKLocalPlayer.local.isAuthenticated else {
        promise.reject("GIRIS_YOK", "Game Center girişi yok")
        return
      }
      let basarim = GKAchievement(identifier: kimlik)
      basarim.percentComplete = tamam ? 100.0 : min(100.0, max(0.0, yuzde))
      basarim.showsCompletionBanner = true
      GKAchievement.report([basarim]) { hata in
        if let hata = hata {
          promise.reject("BILDIRIM", hata.localizedDescription)
        } else {
          promise.resolve(true)
        }
      }
    }

    // Game Center'ın başarım ekranını açar
    AsyncFunction("goster") { (promise: Promise) in
      DispatchQueue.main.async {
        guard GKLocalPlayer.local.isAuthenticated else {
          promise.reject("GIRIS_YOK", "Game Center girişi yok")
          return
        }
        GKAccessPoint.shared.trigger(state: .achievements) {
          promise.resolve(true)
        }
      }
    }
  
    // Sıralama tablosuna puan (21 Aralık 2026): Game Center en iyisini tutar
    AsyncFunction("skor") { (kimlik: String, deger: Int, promise: Promise) in
      guard GKLocalPlayer.local.isAuthenticated else {
        promise.reject("GIRIS_YOK", "Game Center girişi yok")
        return
      }
      GKLeaderboard.submitScore(deger, context: 0, player: GKLocalPlayer.local, leaderboardIDs: [kimlik]) { hata in
        if let hata = hata {
          promise.reject("SKOR", hata.localizedDescription)
        } else {
          promise.resolve(true)
        }
      }
    }

    // Game Center'ın sıralama ekranı
    AsyncFunction("siralama") { (promise: Promise) in
      DispatchQueue.main.async {
        guard GKLocalPlayer.local.isAuthenticated else {
          promise.reject("GIRIS_YOK", "Game Center girişi yok")
          return
        }
        GKAccessPoint.shared.trigger(state: .leaderboards) {
          promise.resolve(true)
        }
      }
    }
}
}
