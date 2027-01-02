# Mağaza metinleri (23 Aralık 2026): Play listelerini günceller (bir kez) ve App Store metinlerini (magaza/appstore/metin.json) üretir.
# App Store kuralları: başka platform adı (TalkBack, Google Play) yazılmaz; alt başlık ≤30, anahtar ≤100, tanıtım ≤170, açıklama ≤4000.
import json, os
K = os.path.join(os.path.dirname(__file__), '..', '..', 'magaza')
# dil: (eski yardımcılar satırı başlangıcı, eklenecek bölüm, eski zorluk maddesi, yeni zorluk maddesi)
YENI = {
'en-US': ('CLOUD SAVE', "SOMETHING NEW EVERY DAY\n• Three fresh quests a day, with a treasure chest when you finish them all.\n• Win level after level to build a streak and start the next one with special fruits.\n• Invite a friend: when they pass level 10, you both get 2 hours of unlimited lives.",
  '• Relaxed difficulty that grows slowly.', '• Easy to start, trickier as you travel deeper into the orchard.'),
'tr-TR': ('BULUT KAYDI', "HER GÜN YENİ BİR ŞEY\n• Günde üç yeni görev, hepsini bitirince hazine sandığı.\n• Üst üste kazan, serini büyüt, sıradaki seviyeye özel meyvelerle başla.\n• Arkadaşını davet et: 10. seviyeyi geçince ikinize de 2 saat sınırsız can.",
  '• Yavaş yavaş artan, rahat bir zorluk.', '• Başlaması kolay, bahçede ilerledikçe zorlaşır.'),
'es-ES': ('GUARDADO EN LA NUBE', "ALGO NUEVO CADA DÍA\n• Tres misiones nuevas al día y un cofre del tesoro al completarlas todas.\n• Gana niveles seguidos para alargar tu racha y empieza el siguiente con frutas especiales.\n• Invita a un amigo: cuando supere el nivel 10, los dos recibís 2 horas de vidas ilimitadas.",
  '• Dificultad relajada que aumenta poco a poco.', '• Fácil de empezar y más desafiante a medida que avanzas por el huerto.'),
'pt-BR': ('SALVAMENTO NA NUVEM', "ALGO NOVO TODO DIA\n• Três missões novas por dia e um baú do tesouro ao completar todas.\n• Vença fases seguidas para aumentar sua sequência e comece a próxima com frutas especiais.\n• Convide um amigo: quando ele passar da fase 10, vocês dois ganham 2 horas de vidas ilimitadas.",
  '• Dificuldade tranquila que aumenta devagar.', '• Fácil de começar e mais desafiador conforme você avança pelo pomar.'),
'de-DE': ('CLOUD-SPEICHERUNG', "JEDEN TAG ETWAS NEUES\n• Drei neue Aufgaben am Tag und eine Schatztruhe, wenn du alle schaffst.\n• Gewinne Level in Folge, baue deine Serie aus und starte das nächste mit Spezialfrüchten.\n• Lade Freunde ein: Schafft dein Freund Level 10, bekommt ihr beide 2 Stunden unbegrenzte Leben.",
  '• Entspannter Schwierigkeitsgrad, der langsam steigt.', '• Leichter Einstieg, der kniffliger wird, je weiter du im Obstgarten kommst.'),
'fr-FR': ('SAUVEGARDE CLOUD', "DU NOUVEAU CHAQUE JOUR\n• Trois nouvelles quêtes par jour et un coffre au trésor si tu les termines toutes.\n• Enchaîne les victoires pour prolonger ta série et commence le niveau suivant avec des fruits spéciaux.\n• Invite un ami : quand il passe le niveau 10, vous gagnez tous les deux 2 heures de vies illimitées.",
  '• Une difficulté détendue qui augmente doucement.', '• Facile au début, plus corsé à mesure que tu avances dans le verger.'),
}
YENI['es-419'] = (YENI['es-ES'][0], YENI['es-ES'][1].replace('los dos recibís', 'ambos reciben'), *YENI['es-ES'][2:])
VO = { # Play'deki ekran okuyucu ifadesi → App Store'daki
'en-US': ('VoiceOver and TalkBack screen readers', 'VoiceOver'), 'tr-TR': ('VoiceOver ve TalkBack ekran okuyucularıyla', 'VoiceOver ile'),
'es-ES': ('los lectores de pantalla VoiceOver y TalkBack', 'VoiceOver'), 'es-419': ('los lectores de pantalla VoiceOver y TalkBack', 'VoiceOver'),
'pt-BR': ('os leitores de tela VoiceOver e TalkBack', 'o VoiceOver'), 'de-DE': ('den Screenreadern VoiceOver und TalkBack', 'VoiceOver'),
'fr-FR': ("les lecteurs d'écran VoiceOver et TalkBack", 'VoiceOver')}
KUPA = { # yalnız App Store: bu özellikler mağaza derlemesiyle gelir
'en-US': '• Collect 50 achievements and climb the leaderboards in Game Center.', 'tr-TR': "• Game Center'da 50 başarım topla, sıralama tablolarında yüksel.",
'es-ES': '• Consigue 50 logros y sube en las clasificaciones de Game Center.', 'pt-BR': '• Conquiste 50 realizações e suba nas classificações do Game Center.',
'de-DE': '• Sammle 50 Erfolge und steige in den Game-Center-Bestenlisten auf.', 'fr-FR': '• Débloque 50 succès et grimpe dans les classements Game Center.'}
KUPA['es-419'] = KUPA['es-ES']
AS = { # yerel: (Play dosyası, alt başlık, anahtar sözcükler, tanıtım)
'en-US': ('en-US', 'Crystal fruit match-3 puzzle', 'match,three,fruit,swap,garden,blast,casual,relax,levels,bomb,rainbow,farm,juicy,pop,brain,combo', 'Swap smiling crystal fruits, set off rainbow combos and explore 12,800 levels across 128 colorful garden worlds. New quests and rewards every day!'),
'tr': ('tr-TR', 'Kristal meyve eşleştirme', 'eşleştirme,üçlü,bulmaca,patlatma,bahçe,bomba,gökkuşağı,seviye,zeka,rahatlatıcı,kombo,match,üzüm', 'Gülümseyen kristal meyveleri eşleştir, gökkuşağı kombolarını patlat, 128 diyarda 12.800 seviyeyi keşfet. Her gün yeni görevler ve ödüller!'),
'es-ES': ('es-ES', 'Combina frutas de cristal', 'match,tres,puzle,rompecabezas,jardín,explotar,niveles,relajante,bomba,arcoíris,huerto,casual,combo', 'Combina frutas de cristal sonrientes, desata combos arcoíris y explora 12.800 niveles en 128 mundos llenos de color. ¡Misiones y premios nuevos cada día!'),
'pt-BR': ('pt-BR', 'Combine frutas de cristal', 'match,três,quebra-cabeça,jardim,estourar,fases,relaxante,bomba,arco-íris,pomar,casual,combo,doce', 'Combine frutas de cristal sorridentes, solte combos arco-íris e explore 12.800 fases em 128 mundos coloridos. Missões e prêmios novos todo dia!'),
'de-DE': ('de-DE', 'Kristallfrüchte: 3-Gewinnt', 'match,drei,puzzle,obst,garten,rätsel,tauschen,level,entspannen,bombe,regenbogen,kombo,gelegenheit', 'Kombiniere lächelnde Kristallfrüchte, zünde Regenbogen-Kombos und entdecke 12.800 Level in 128 bunten Gartenwelten. Jeden Tag neue Aufgaben und Belohnungen!'),
'fr-FR': ('fr-FR', 'Match-3 de fruits en cristal', 'trois,puzzle,jardin,éclater,niveaux,détente,bombe,arc-en-ciel,verger,casual,combo,aligner,échanger', 'Aligne des fruits de cristal souriants, déclenche des combos arc-en-ciel et explore 12 800 niveaux dans 128 mondes colorés. Quêtes et cadeaux chaque jour !'),
}
AS['es-MX'] = ('es-419', *AS['es-ES'][1:])
for dil, (once, bolum, eski, yeni) in YENI.items():
    y = f'{K}/play/liste/{dil}.txt'; t = open(y).read()
    if bolum.split('\n')[1] not in t:
        assert t.count('\n' + once + '\n') == 1 and t.count(eski) == 1, dil
        t = t.replace('\n' + once + '\n', '\n' + bolum + '\n\n' + once + '\n').replace(eski, yeni)
        if dil == 'pt-BR': t = t.replace('12.800 NÍVEIS', '12.800 FASES')
        open(y, 'w').write(t)
    b = t.split('\n'); assert len(b[0]) <= 30 and len(b[1]) <= 80 and len('\n'.join(b[2:])) <= 4000, dil
# 2 Ocak 2027: meyve albümü ve yıldız sandığı (davet satırının altına, bir kez), Almanca "Zeile"
ALBUM = {
'en-US': '• Collect stars to open star chests full of boosters.\n• Discover 109 cards and fill your fruit album page by page.',
'tr-TR': '• Yıldız topla, güçlendirici dolu yıldız sandıklarını aç.\n• 109 kartı keşfet, meyve albümünü sayfa sayfa doldur.',
'es-ES': '• Consigue estrellas y abre cofres de estrellas llenos de potenciadores.\n• Descubre 109 cartas y completa tu álbum de frutas página a página.',
'pt-BR': '• Ganhe estrelas e abra baús de estrelas cheios de reforços.\n• Descubra 109 cartas e complete seu álbum de frutas página por página.',
'de-DE': '• Sammle Sterne und öffne Sternentruhen voller Booster.\n• Entdecke 109 Karten und fülle dein Früchtealbum Seite für Seite.',
'fr-FR': "• Gagne des étoiles et ouvre des coffres aux étoiles remplis de bonus.\n• Découvre 109 cartes et complète ton album des fruits page après page.",
}
ALBUM['es-419'] = ALBUM['es-ES']
for dil, satir in ALBUM.items():
    y = f'{K}/play/liste/{dil}.txt'; t = open(y).read()
    if satir not in t:
        son = YENI[dil][1].split('\n')[-1]; assert t.count(son) == 1, dil
        t = t.replace(son, son + '\n' + satir)
    t = t.replace('die eine ganze Reihe oder Spalte räumt', 'die eine ganze Zeile oder Spalte räumt')
    open(y, 'w').write(t)
cik = {}
for yerel, (dosya, alt, anahtar, tanitim) in AS.items():
    a = '\n'.join(open(f'{K}/play/liste/{dosya}.txt').read().split('\n')[2:]).strip()
    assert VO[dosya][0] in a, dosya
    a = a.replace(*VO[dosya]).replace(ALBUM[dosya], ALBUM[dosya] + '\n' + KUPA[dosya])
    assert 'TalkBack' not in a and KUPA[dosya] in a
    assert len(alt) <= 30 and len(anahtar) <= 100 and len(tanitim) <= 170 and len(a) <= 4000, (yerel, len(alt), len(anahtar), len(tanitim))
    cik[yerel] = dict(ad='Prism Orchard', altBaslik=alt, anahtar=anahtar, tanitim=tanitim, aciklama=a)
json.dump(cik, open(f'{K}/appstore/metin.json', 'w'), ensure_ascii=False, indent=1)
print({k: (len(v['altBaslik']), len(v['anahtar']), len(v['tanitim'])) for k, v in cik.items()})
