// Geliştirici araçları (Bot düğmesi) yalnız Murat'a görünür (27 Aralık 2026, Murat: "Bot düğmesi sadece bende aktif olsa, diğer kişilerde gözükmese").
// İki yoldan tanınır: (1) bulut kaydı aşağıdaki e-postalı Apple / Google hesabına bağlıysa (yeni telefonda da), (2) bu kurulumun davet kodu Murat'ınkiyse.
// Bot oyunları başarım, görev, sıralama ve sunucu verisine sayılmaz.
export const SAHIP_KOD = '7G23BH';
const SAHIP_EPOSTA = 'tiryakimurat5555@gmail.com'; // oyundaki destek adresi (zaten açık)

// Kimlik jetonundaki e-posta sahibinki mi (jetonu sunucu ayrıca doğrular; burada yalnız düğme görünürlüğü için okunur)
export function sahipJetonu(jeton) {
  try {
    const p = String(jeton).split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const v = JSON.parse(globalThis.atob(p + '='.repeat((4 - (p.length % 4)) % 4)));
    return String(v.email || '').toLowerCase() === SAHIP_EPOSTA;
  } catch {
    return false;
  }
}
export const sahipMi = (hesap, davet) => !!((hesap && hesap.sahip) || (davet && davet.kod === SAHIP_KOD));
