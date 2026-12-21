// Prism Orchard başarımları (19 Aralık 2026): Google Play Games Services v2.
// JS: oyun/basarim.js. SDK yalnız ilk giriş isteğinde başlatılır (proje kimliği yokken açılışta hiçbir şey yapılmaz).
package expo.modules.oyunbasarim

import com.google.android.gms.games.PlayGames
import com.google.android.gms.games.PlayGamesSdk
import expo.modules.kotlin.Promise
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class OyunBasarimModule : Module() {
  private var baslatildi = false

  private fun baslat(): Boolean {
    if (baslatildi) return true
    val ctx = appContext.reactContext?.applicationContext ?: return false
    PlayGamesSdk.initialize(ctx)
    baslatildi = true
    return true
  }

  override fun definition() = ModuleDefinition {
    Name("OyunBasarim")

    // Play Games girişi (çoğu telefonda kendiliğinden); bağlı değilse giriş penceresi açılır. Sonuç: bağlı mı
    AsyncFunction("giris") { promise: Promise ->
      val etkinlik = appContext.currentActivity
      if (etkinlik == null || !baslat()) {
        promise.resolve(false)
        return@AsyncFunction
      }
      val istemci = PlayGames.getGamesSignInClient(etkinlik)
      istemci.isAuthenticated.addOnCompleteListener { g ->
        if (g.isSuccessful && g.result.isAuthenticated) {
          promise.resolve(true)
        } else {
          istemci.signIn().addOnCompleteListener { s ->
            promise.resolve(s.isSuccessful && s.result.isAuthenticated)
          }
        }
      }
    }

    // tamam ya da adımsız başarım: kilidi açar; adımlı başarım: adım sayısını en az bu değere getirir
    AsyncFunction("bildir") { kimlik: String, yuzde: Double, adim: Int, tamam: Boolean, promise: Promise ->
      val etkinlik = appContext.currentActivity
      if (etkinlik == null || !baslat()) {
        promise.reject("ETKINLIK_YOK", "Etkinlik yok", null)
        return@AsyncFunction
      }
      val basarim = PlayGames.getAchievementsClient(etkinlik)
      if (adim > 0) {
        basarim.setStepsImmediate(kimlik, adim)
          .addOnSuccessListener { promise.resolve(true) }
          .addOnFailureListener { e -> promise.reject("BILDIRIM", e.message ?: "hata", e) }
      } else if (tamam) {
        basarim.unlockImmediate(kimlik)
          .addOnSuccessListener { promise.resolve(true) }
          .addOnFailureListener { e -> promise.reject("BILDIRIM", e.message ?: "hata", e) }
      } else {
        promise.resolve(false)
      }
    }

    // Play Games'in başarım ekranı
    AsyncFunction("goster") { promise: Promise ->
      val etkinlik = appContext.currentActivity
      if (etkinlik == null || !baslat()) {
        promise.reject("ETKINLIK_YOK", "Etkinlik yok", null)
        return@AsyncFunction
      }
      PlayGames.getAchievementsClient(etkinlik).achievementsIntent
        .addOnSuccessListener { niyet ->
          etkinlik.startActivityForResult(niyet, 9003)
          promise.resolve(true)
        }
        .addOnFailureListener { e -> promise.reject("EKRAN", e.message ?: "hata", e) }
    }
  
    // Sıralama tablosuna puan (21 Aralık 2026): Play Games en iyisini tutar
    AsyncFunction("skor") { kimlik: String, deger: Int, promise: Promise ->
      val etkinlik = appContext.currentActivity
      if (etkinlik == null || !baslat()) {
        promise.reject("ETKINLIK_YOK", "Etkinlik yok", null)
        return@AsyncFunction
      }
      PlayGames.getLeaderboardsClient(etkinlik).submitScore(kimlik, deger.toLong())
      promise.resolve(true)
    }

    // Play Games'in sıralama ekranı (bütün tablolar)
    AsyncFunction("siralama") { promise: Promise ->
      val etkinlik = appContext.currentActivity
      if (etkinlik == null || !baslat()) {
        promise.reject("ETKINLIK_YOK", "Etkinlik yok", null)
        return@AsyncFunction
      }
      PlayGames.getLeaderboardsClient(etkinlik).allLeaderboardsIntent
        .addOnSuccessListener { niyet ->
          etkinlik.startActivityForResult(niyet, 9004)
          promise.resolve(true)
        }
        .addOnFailureListener { e -> promise.reject("EKRAN", e.message ?: "hata", e) }
    }
}
}
