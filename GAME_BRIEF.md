# Project: Afterfall
Sən yeraltında yaşayan insanlığın ekspedisiya üzvüsən: yadplanetlilərin işğal etdiyi yer üzündən loot toplayıb səs-küy salmadan sağ qayıtmağa çalışırsan.

## Core loop
1. Bazada hazırlaş və əşyanı sığortala.
2. World Map-da region seç və raidə gir.
3. Səssiz hərəkət et, loot topla; oyunçularla qarşılaşanda əməkdaşlıq et və ya vuruş.
4. Çıxış nöqtəsinə çat və loot-u xilas et.
5. Loot ilə şəxsi bazanı və avadanlığı inkişaf etdir.

## Pillars
1. **Hər raid risk qərarıdır** — daha çox loot, yoxsa sağ qayıtmaq?
2. **Səs-küyün qiyməti var** — atışma Nexorat-ı oyadır; PvP mümkündür, amma bahalıdır.
3. **Canlı yadplanetli dünya** — düşmənlər ekosistemdir, aralarında gizli müttəfiqlər (üsyançılar) da var.

Hər yeni xüsusiyyət ən azı bir pillar-a xidmət etməlidir.

## Next playable build
**Sübut etməli:** səs → Nexorat → dalğa sistemi 3D-də, üstdən bucaqlı kamera ilə (D-44) də raidi gərginləşdirir və atışmanı riskli qərara çevirir. 2D prototip bunu yuxarıdan görünüşdə göstərdi və v0.2.1-də dayandırıldı (D-23, D-27, D-28, D-29). UE5-də davam etməzdən əvvəl prototip v0.3-də üstdən bucaqlı görünüşü (D-45), v0.4-də baxış konusu, sirenalı extraction və canlı ekosistemi sınadı; sahib hamısını saxladı (D-48, D-49). Onun tapşırıqları və ölçüləri: [prototype/README.md](prototype/README.md).

Format: Unreal Engine 5 sandbox layihəsi, [UE5 öyrənmə planı](docs/UE5_LEARNING_PLAN.md) üzrə Modul 1–3 (D-29). Sandbox repoya düşmür; əsl layihə Modul 7-dən sonra `unreal/` qovluğunda yaradılır.

1. Dead City məhəlləsinin greybox-u: 3–4 bina, 2 çıxış, 8–10 loot nöqtəsi (Modul 1).
2. Loot, extraction zonası, raid taymeri və HUD (Modul 2). Axtaranda loot pəncərəsi açılır: oyunçu nəyi götürəcəyini özü seçir, çantada 24 yer var (D-64, D-70). Raid 45 dəqiqədir (D-70).
3. Səs hadisələri, Nexorat, təhlükə göstəricisi, EASY / NORMAL / HARD dalğaları (Modul 3). HARD boss-un yeni modeli hazır olana qədər bağlıdır (D-74).
4. Kamera üstdən, bucaq altında, nişan kursorla; oyunçu binaya girəndə dam və ön divarlar açılır (D-44, D-46, D-52). Kamera 34 m hündürlükdədir, siçanın təkəri ilə yaxınlaşır və qabağını heç bir obyekt kəsmir (D-66). Tüfəng full auto və ya tək atır, gülləsi məhduddur (30 + 90) və reload tələb edir; ən dəqiq atəş əyilib nişan alanda olur (D-67). Nişan canlıya özü keçmir: oyunçu özü vurur, yuxarı mərtəbəyə və yoxuşa da (D-71). Bu build-in məqsədi oynanabilən dövrdür, vizual yox (D-50).
5. Dead City-nin yeni, böyük xəritəsi sahibin öz assetləri və Fab modelləri ilə bütöv qurulub (D-57, D-62). Loot bütün xəritədədir: binaların içində, maşınların kapotu ilə baqajında və açıq havada (D-58, D-70). İlk çıxış qərb tərəfindədir: Metro qapısı radio ilə çağırılır (D-60). Nexorat və onun çağırdığı canlılar da bu xəritədədir, xəstəxananın yanındakı bənövşəyi zonada (D-72).

Bu build-də yoxdur: sığorta və baza (Modul 4), rəqib oyunçular və multiplayer (Modul 7), prototipdə saxlanılan sirenalı extraction və canlı ekosistem (Modul 3-dən sonra, D-51). Baxış konusunun yerinə gələn görmə qaydası isə artıq qurulub (D-55). Rəqəmlər üçün başlanğıc nöqtəsi: `prototype/src/config.js`.

## Not in this game
- **Siniflər** — sinifsiz sistem seçilib (D-12).
- **Ortaq koloniya inkişafı** — hər oyunçunun öz bazası var (D-11).
- **Fasiləsiz açıq dünya** — World Map + ayrıca raid regionları (D-10).
- **Hər şeyin itirildiyi ölüm (full loot loss)** — sığorta sistemi seçilib (D-13).

## Look and platform
- **Oyun:** realistik qrafika, kamera üstdən və bucaq altında; atmosfer: Project Zomboid, Zero Sievert (D-05, D-44).
- **Mühərrik:** Unreal Engine 5 (D-26).
- **Platforma:** PC (D-24).
- **Növbəti build:** UE5 sandbox, üstdən bucaqlı kamera, greybox (sadə formalar), yeni xəritənin hazır hissələri isə sahibin assetləri ilə (D-57); realistik qrafika hələ onun məqsədi deyil.
