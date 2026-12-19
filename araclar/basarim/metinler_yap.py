# Başarım adları/açıklamaları (6 dil) + Apple puanları → metinler.json (19 Aralık 2026)
import json, os
DIL = ['tr', 'en', 'es', 'pt', 'de', 'fr']
def say(n, d):
    s = f'{n:,}'
    return s if d == 'en' else s.replace(',', '\u202f' if d == 'fr' else '.')
SABLON = {
 'seviye': ['{n}. seviyeyi geç.', 'Complete level {n}.', 'Completa el nivel {n}.', 'Conclua o nível {n}.', 'Schaffe Level {n}.', 'Termine le niveau {n}.'],
 'yildiz': ['Toplam {n} yıldız topla.', 'Collect {n} stars in total.', 'Consigue {n} estrellas en total.', 'Ganhe {n} estrelas no total.', 'Sammle insgesamt {n} Sterne.', 'Gagne {n} étoiles au total.'],
 'uc': ['{n} seviyeyi 3 yıldızla bitir.', 'Finish {n} levels with 3 stars.', 'Termina {n} niveles con 3 estrellas.', 'Termine {n} níveis com 3 estrelas.', 'Beende {n} Level mit 3 Sternen.', 'Termine {n} niveaux avec 3 étoiles.'],
 'meyve': ['Toplam {n} meyve patlat.', 'Pop {n} fruits in total.', 'Explota {n} frutas en total.', 'Estoure {n} frutas no total.', 'Lass insgesamt {n} Früchte platzen.', 'Fais éclater {n} fruits au total.'],
 'cizgili': ['{n} çizgili meyve yap.', 'Make {n} striped fruits.', 'Crea {n} frutas rayadas.', 'Crie {n} frutas listradas.', 'Erschaffe {n} gestreifte Früchte.', 'Crée {n} fruits rayés.'],
 'bomba': ['{n} bomba meyve yap.', 'Make {n} bomb fruits.', 'Crea {n} frutas bomba.', 'Crie {n} frutas-bomba.', 'Erschaffe {n} Bombenfrüchte.', 'Crée {n} fruits bombes.'],
 'gokkusagi': ['{n} gökkuşağı küresi yap.', 'Make {n} rainbow orbs.', 'Crea {n} orbes arcoíris.', 'Crie {n} orbes de arco-íris.', 'Erschaffe {n} Regenbogenkugeln.', 'Crée {n} orbes arc-en-ciel.'],
 'guc': ['{n} güçlendirici kullan.', 'Use {n} boosters.', 'Usa {n} potenciadores.', 'Use {n} reforços.', 'Setze {n} Booster ein.', 'Utilise {n} boosters.'],
}
TEK = {
 'oc1': ['İlk çizgili meyveni yap (4 meyve eşleştir).', 'Make your first striped fruit (match 4).', 'Crea tu primera fruta rayada (combina 4).', 'Crie sua primeira fruta listrada (combine 4).', 'Erschaffe deine erste gestreifte Frucht (4 in einer Reihe).', 'Crée ton premier fruit rayé (aligne 4 fruits).'],
 'ob1': ['İlk bomba meyveni yap (L ya da T şekli).', 'Make your first bomb fruit (L or T shape).', 'Crea tu primera fruta bomba (forma de L o T).', 'Crie sua primeira fruta-bomba (formato L ou T).', 'Erschaffe deine erste Bombenfrucht (L- oder T-Form).', 'Crée ton premier fruit bombe (forme en L ou T).'],
 'og1': ['İlk gökkuşağı küreni yap (5 meyve eşleştir).', 'Make your first rainbow orb (match 5).', 'Crea tu primer orbe arcoíris (combina 5).', 'Crie seu primeiro orbe de arco-íris (combine 5).', 'Erschaffe deine erste Regenbogenkugel (5 in einer Reihe).', 'Crée ton premier orbe arc-en-ciel (aligne 5 fruits).'],
 'barti': ['İki çizgili meyveyi birleştir.', 'Swap two striped fruits together.', 'Combina dos frutas rayadas.', 'Combine duas frutas listradas.', 'Kombiniere zwei gestreifte Früchte.', 'Combine deux fruits rayés.'],
 'bbomba': ['İki bomba meyveyi birleştir.', 'Swap two bomb fruits together.', 'Combina dos frutas bomba.', 'Combine duas frutas-bomba.', 'Kombiniere zwei Bombenfrüchte.', 'Combine deux fruits bombes.'],
 'barti3': ['Çizgili meyveyle bomba meyveyi birleştir.', 'Swap a striped fruit with a bomb fruit.', 'Combina una fruta rayada con una fruta bomba.', 'Combine uma fruta listrada com uma fruta-bomba.', 'Kombiniere eine gestreifte Frucht mit einer Bombenfrucht.', 'Combine un fruit rayé avec un fruit bombe.'],
 'bgok': ['Gökkuşağı küresini özel bir meyveyle birleştir.', 'Swap a rainbow orb with a special fruit.', 'Combina un orbe arcoíris con una fruta especial.', 'Combine um orbe de arco-íris com uma fruta especial.', 'Kombiniere eine Regenbogenkugel mit einer Spezialfrucht.', 'Combine un orbe arc-en-ciel avec un fruit spécial.'],
 'bhepsi': ['İki gökkuşağı küresini birleştir.', 'Swap two rainbow orbs together.', 'Combina dos orbes arcoíris.', 'Combine dois orbes de arco-íris.', 'Kombiniere zwei Regenbogenkugeln.', 'Combine deux orbes arc-en-ciel.'],
 'fant': ['Tek hamlede 5 zincirleme patlama yap.', 'Set off a 5-step chain reaction in one move.', 'Logra una reacción en cadena de 5 en un movimiento.', 'Faça uma reação em cadeia de 5 em uma jogada.', 'Löse mit einem Zug eine 5-fache Kettenreaktion aus.', 'Déclenche une réaction en chaîne de 5 en un coup.'],
 'senlik10': ['10 seviyeyi Bahçe Şenliği ile bitir (kalan hamleler patlar).', 'Finish 10 levels with a Garden Party (leftover moves explode).', 'Termina 10 niveles con una Garden Party (los movimientos sobrantes explotan).', 'Termine 10 níveis com uma Garden Party (as jogadas restantes explodem).', 'Beende 10 Level mit einer Garden Party (übrige Züge explodieren).', 'Termine 10 niveaux avec une Garden Party (les coups restants explosent).'],
 'gun7': ['Günlük ödülü 7 gün üst üste al.', 'Claim the daily reward 7 days in a row.', 'Reclama la recompensa diaria 7 días seguidos.', 'Resgate a recompensa diária 7 dias seguidos.', 'Hole dir die tägliche Belohnung 7 Tage in Folge.', 'Récupère la récompense quotidienne 7 jours de suite.'],
 'gun30': ['Günlük ödülü toplam 30 kez al.', 'Claim the daily reward 30 times.', 'Reclama la recompensa diaria 30 veces.', 'Resgate a recompensa diária 30 vezes.', 'Hole dir die tägliche Belohnung 30-mal.', 'Récupère la récompense quotidienne 30 fois.'],
 'sonhamle': ['Bir seviyeyi son hamlende kazan.', 'Win a level with your very last move.', 'Gana un nivel con tu último movimiento.', 'Vença um nível na última jogada.', 'Gewinne ein Level mit deinem allerletzten Zug.', 'Gagne un niveau avec ton tout dernier coup.'],
 'ikinci': ['Ek hamle alıp seviyeyi kurtar.', 'Take extra moves and save the level.', 'Consigue movimientos extra y salva el nivel.', 'Ganhe jogadas extras e salve o nível.', 'Hole dir Extrazüge und rette das Level.', 'Obtiens des coups en plus et sauve le niveau.'],
 'gece': ['Gece yarısından sonra (05.00\'ten önce) bir seviye kazan.', 'Win a level after midnight (before 5 a.m.).', 'Gana un nivel después de medianoche (antes de las 5).', 'Vença um nível depois da meia-noite (antes das 5h).', 'Gewinne ein Level nach Mitternacht (vor 5 Uhr).', 'Gagne un niveau après minuit (avant 5 h).'],
 'bulut': ['İlerlemeni bulut kaydına bağla.', 'Link your progress to cloud save.', 'Vincula tu progreso al guardado en la nube.', 'Vincule seu progresso ao salvamento na nuvem.', 'Verknüpfe deinen Fortschritt mit dem Cloud-Speicher.', 'Lie ta progression à la sauvegarde dans le cloud.'],
}
AD = {
 'sv5': ['İlk Filiz', 'First Sprout', 'Primer brote', 'Primeiro broto', 'Erster Spross', 'Première pousse'],
 'sv10': ['Saksıda Fide', 'Potted Seedling', 'Plántula en maceta', 'Muda no vaso', 'Setzling im Topf', 'Semis en pot'],
 'sv25': ['Hevesli Bahçıvan', 'Eager Gardener', 'Jardinero entusiasta', 'Jardineiro animado', 'Eifriger Gärtner', 'Jardinier motivé'],
 'sv50': ['Dolu Sepet', 'Full Basket', 'Cesta llena', 'Cesta cheia', 'Voller Korb', 'Panier plein'],
 'sv100': ['Bahçe Haritası', 'Orchard Map', 'Mapa del huerto', 'Mapa do pomar', 'Obstgartenkarte', 'Carte du verger'],
 'sv200': ['Kürek ve Tırmık', 'Spade and Rake', 'Pala y rastrillo', 'Pá e ancinho', 'Spaten und Rechen', 'Bêche et râteau'],
 'sv300': ['Kristal Kapı', 'Crystal Gate', 'Puerta de cristal', 'Portão de cristal', 'Kristalltor', 'Portail de cristal'],
 'sv500': ['Meyve Çelengi', 'Fruit Wreath', 'Corona de frutas', 'Guirlanda de frutas', 'Früchtekranz', 'Couronne de fruits'],
 'sv1000': ['Bin Seviye', 'A Thousand Levels', 'Mil niveles', 'Mil níveis', 'Tausend Level', 'Mille niveaux'],
 'sv2000': ['Bahçe Pusulası', 'Orchard Compass', 'Brújula del huerto', 'Bússola do pomar', 'Gartenkompass', 'Boussole du verger'],
 'sv3000': ['Prizma Yolu', 'Prism Path', 'Senda del prisma', 'Trilha do prisma', 'Prismaweg', 'Chemin du prisme'],
 'sv5000': ['Altın Ağaç', 'Golden Tree', 'Árbol dorado', 'Árvore dourada', 'Goldener Baum', 'Arbre doré'],
 'sv8000': ['Bolluk Boynuzu', 'Horn of Plenty', 'Cuerno de la abundancia', 'Cornucópia', 'Füllhorn', 'Corne d\'abondance'],
 'sv12800': ['Prizma Bahçesinin Efendisi', 'Master of the Orchard', 'Maestro del huerto', 'Mestre do pomar', 'Meister des Obstgartens', 'Maître du verger'],
 'y25': ['Parlayan Yıldız', 'Shining Star', 'Estrella brillante', 'Estrela brilhante', 'Leuchtender Stern', 'Étoile brillante'],
 'y100': ['Yıldız Sepeti', 'Basket of Stars', 'Cesta de estrellas', 'Cesta de estrelas', 'Sternenkorb', 'Panier d\'étoiles'],
 'y250': ['Yıldız Yağmuru', 'Star Shower', 'Lluvia de estrellas', 'Chuva de estrelas', 'Sternenregen', 'Pluie d\'étoiles'],
 'y500': ['Takımyıldızı', 'Constellation', 'Constelación', 'Constelação', 'Sternbild', 'Constellation'],
 'y1000': ['Bin Yıldız', 'A Thousand Stars', 'Mil estrellas', 'Mil estrelas', 'Tausend Sterne', 'Mille étoiles'],
 'y2500': ['Samanyolu', 'Milky Way', 'Vía Láctea', 'Via Láctea', 'Milchstraße', 'Voie lactée'],
 'y5000': ['Yıldız Bulutsusu', 'Star Nebula', 'Nebulosa estelar', 'Nebulosa estelar', 'Sternennebel', 'Nébuleuse'],
 'y10000': ['Yıldız Ağacı', 'Tree of Stars', 'Árbol de estrellas', 'Árvore de estrelas', 'Sternenbaum', 'Arbre d\'étoiles'],
 'u10': ['Üç Yıldız', 'Three Stars', 'Tres estrellas', 'Três estrelas', 'Drei Sterne', 'Trois étoiles'],
 'u50': ['Defne Dalı', 'Laurel Wreath', 'Corona de laurel', 'Coroa de louros', 'Lorbeerkranz', 'Couronne de laurier'],
 'u200': ['Kusursuz Hasat', 'Perfect Harvest', 'Cosecha perfecta', 'Colheita perfeita', 'Perfekte Ernte', 'Récolte parfaite'],
 'oc1': ['Çizgili Çilek', 'Striped Strawberry', 'Fresa rayada', 'Morango listrado', 'Gestreifte Erdbeere', 'Fraise rayée'],
 'ob1': ['Küçük Bomba', 'Little Bomb', 'Pequeña bomba', 'Bombinha', 'Kleine Bombe', 'Petite bombe'],
 'og1': ['Gökkuşağı Küresi', 'Rainbow Orb', 'Orbe arcoíris', 'Orbe de arco-íris', 'Regenbogenkugel', 'Orbe arc-en-ciel'],
 'oc100': ['Çizgi Ustası', 'Stripe Master', 'Maestro de rayas', 'Mestre das listras', 'Streifenmeister', 'Maître des rayures'],
 'ob50': ['Bomba Piramidi', 'Bomb Pyramid', 'Pirámide de bombas', 'Pirâmide de bombas', 'Bombenpyramide', 'Pyramide de bombes'],
 'og25': ['Gökkuşağı Avcısı', 'Rainbow Catcher', 'Cazador de arcoíris', 'Caçador de arco-íris', 'Regenbogenfänger', 'Attrape-arc-en-ciel'],
 'barti': ['Yıldız Çarpısı', 'Star Cross', 'Cruz estelar', 'Cruz estelar', 'Sternenkreuz', 'Croix étoilée'],
 'bbomba': ['Çifte Bomba', 'Double Bomb', 'Bomba doble', 'Bomba dupla', 'Doppelbombe', 'Double bombe'],
 'barti3': ['Işık Izgarası', 'Grid of Light', 'Rejilla de luz', 'Grade de luz', 'Lichtgitter', 'Grille de lumière'],
 'bgok': ['Renk Fırtınası', 'Color Storm', 'Tormenta de color', 'Tempestade de cor', 'Farbsturm', 'Tempête de couleurs'],
 'bhepsi': ['Prizma Patlaması', 'Prism Blast', 'Explosión prismática', 'Explosão prismática', 'Prismaexplosion', 'Explosion prismatique'],
 'm1k': ['Bin Meyve', 'A Thousand Fruits', 'Mil frutas', 'Mil frutas', 'Tausend Früchte', 'Mille fruits'],
 'm10k': ['Meyve Bahçesi', 'Fruit Grove', 'Arboleda frutal', 'Bosque de frutas', 'Obsthain', 'Bosquet fruitier'],
 'm100k': ['Hasat Pazarı', 'Harvest Market', 'Mercado de cosecha', 'Feira da colheita', 'Erntemarkt', 'Marché des récoltes'],
 'm1m': ['Milyon Meyve', 'A Million Fruits', 'Un millón de frutas', 'Um milhão de frutas', 'Eine Million Früchte', 'Un million de fruits'],
 'fant': ['Fantastic!', 'Fantastic!', 'Fantastic!', 'Fantastic!', 'Fantastic!', 'Fantastic!'],
 'senlik10': ['Bahçe Şenliği', 'Garden Party', 'Fiesta en el jardín', 'Festa no jardim', 'Gartenfest', 'Fête au jardin'],
 'gun7': ['Haftanın Bahçıvanı', 'Gardener of the Week', 'Jardinero de la semana', 'Jardineiro da semana', 'Gärtner der Woche', 'Jardinier de la semaine'],
 'gun30': ['Güneşli Bahçe', 'Sunny Garden', 'Jardín soleado', 'Jardim ensolarado', 'Sonniger Garten', 'Jardin ensoleillé'],
 'guc10': ['Alet Sandığı', 'Toolbox', 'Caja de herramientas', 'Caixa de ferramentas', 'Werkzeugkiste', 'Boîte à outils'],
 'guc100': ['Altın Çekiç', 'Golden Hammer', 'Martillo dorado', 'Martelo dourado', 'Goldener Hammer', 'Marteau doré'],
 'sonhamle': ['Son Kum Tanesi', 'Last Grain of Sand', 'Último grano de arena', 'Último grão de areia', 'Letztes Sandkorn', 'Dernier grain de sable'],
 'ikinci': ['İkinci Şans', 'Second Chance', 'Segunda oportunidad', 'Segunda chance', 'Zweite Chance', 'Seconde chance'],
 'gece': ['Gece Kuşu', 'Night Owl', 'Ave nocturna', 'Coruja da noite', 'Nachteule', 'Oiseau de nuit'],
 'bulut': ['Bulutta Güvende', 'Safe in the Cloud', 'A salvo en la nube', 'Seguro na nuvem', 'Sicher in der Wolke', 'À l\'abri dans le cloud'],
}
PUAN = {'sv5':5,'sv10':5,'sv25':10,'sv50':10,'sv100':15,'sv200':20,'sv300':20,'sv500':25,'sv1000':30,'sv2000':35,'sv3000':40,'sv5000':45,'sv8000':50,'sv12800':80,
 'y25':5,'y100':10,'y250':15,'y500':20,'y1000':25,'y2500':30,'y5000':35,'y10000':45,'u10':10,'u50':20,'u200':35,
 'oc1':5,'ob1':5,'og1':10,'oc100':15,'ob50':15,'og25':20,'barti':10,'bbomba':10,'barti3':10,'bgok':15,'bhepsi':20,
 'm1k':5,'m10k':15,'m100k':25,'m1m':40,'fant':15,'senlik10':15,'gun7':15,'gun30':20,'guc10':10,'guc100':20,'sonhamle':10,'ikinci':5,'gece':10,'bulut':10}
B = [l for l in open(os.path.join(os.path.dirname(__file__), '../../oyun/basarim.js')).read().split('\n') if l.strip().startswith("{ k: '")]
import re
cikti = []
for l in B:
    k = re.search(r"k: '(\w+)'", l).group(1); s = re.search(r"s: '(\w+)'", l).group(1); h = int(re.search(r"h: (\d+)", l).group(1))
    if k in TEK: acik = TEK[k]
    else: acik = [SABLON[s][i].format(n=say(h, d)) for i, d in enumerate(DIL)]
    cikti.append({'k': k, 'puan': PUAN[k], 'gizli': 'gizli' in l, 'tek': 'tek: true' in l or h == 1, 'h': h,
                  'ad': dict(zip(DIL, AD[k])), 'aciklama': dict(zip(DIL, acik))})
assert len(cikti) == 50 and sum(c['puan'] for c in cikti) <= 1000, sum(c['puan'] for c in cikti)
for c in cikti:
    for d in DIL: assert len(c['ad'][d]) <= 30 and len(c['aciklama'][d]) <= 200, (c['k'], d)
json.dump(cikti, open(os.path.join(os.path.dirname(__file__), 'metinler.json'), 'w'), ensure_ascii=False, indent=1)
print('toplam puan', sum(c['puan'] for c in cikti))
