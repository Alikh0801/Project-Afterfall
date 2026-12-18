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
2. **Səs-küyün qiyməti var** — atışma çağırışçını oyadır; PvP mümkündür, amma bahalıdır.
3. **Canlı yadplanetli dünya** — düşmənlər ekosistemdir, aralarında gizli müttəfiqlər (üsyançılar) da var.

Hər yeni xüsusiyyət ən azı bir pillar-a xidmət etməlidir.

## Next playable build
**Sübut etməli:** səs → çağırışçı → dalğa sistemi raidi gərginləşdirir və atışmanı riskli qərara çevirir.

Format: `prototype/` qovluğunda yuxarıdan görünüşlü 2D brauzer prototipi, oxunaqlı sadə qrafika.

1. Xəritə, loot və 2 çıxış nöqtəsi.
2. Hərəkət və atəşdən yaranan səs, təhlükə göstəricisi.
3. Çağırışçı və EASY / NORMAL / HARD dalğaları.
4. Rəqib bot squad — PvP qərarını yoxlamaq üçün.
5. Sığortalı əşyanın qaytarılması.

**v0.2 (D-27),** sahibin playtest-indən sonra:

6. Böyük xəritə və minimap: yalnız öz yerin və məkanlar görünür.
7. Təhlükə göstəricisi daha gec dolur.
8. Susdurucu seçimi.
9. Daha realistik səslər.
10. Vizual keyfiyyət.

## Not in this game
- **Siniflər** — sinifsiz sistem seçilib (D-12).
- **Ortaq koloniya inkişafı** — hər oyunçunun öz bazası var (D-11).
- **Fasiləsiz açıq dünya** — World Map + ayrıca raid regionları (D-10).
- **Hər şeyin itirildiyi ölüm (full loot loss)** — sığorta sistemi seçilib (D-13).

## Look and platform
- **Oyun:** realistik qrafika, third-person kamera (D-04, D-05).
- **Mühərrik:** Unreal Engine 5 (D-26).
- **Platforma:** PC (D-24).
- **Növbəti build:** 2D, yuxarıdan görünüş, brauzerdə işləyir; realistik qrafika onun məqsədi deyil.
