# Project: Afterfall

*İşçi adı.* Top-down multiplayer extraction looter shooter (sci-fi survival / horror); kamera üstdən, bucaq altında (D-44).

Kosmosdan gələn həşərat və yaratıqlar Yer kürəsini işğal edib, sağ qalan insanlar yeraltında yaşayır. Oyunçu yer üzünə ekspedisiyaya çıxır, işğal olunmuş dünyadan dəyərli resurslar toplayır, yadplanetlilərdən və digər oyunçulardan sağ çıxıb çıxış nöqtələrindən yeraltına qayıdır, topladıqları ilə şəxsi bazasını inkişaf etdirir.

## Fərqləndirici ideyalar

- **Üsyançı yadplanetlilər ilə sığorta.** Raiddən əvvəl xüsusi maddə ilə işarələnmiş əşyanı, oyunçu ölsə belə, işğala qarşı çıxan üsyançı yadplanetlilər gizlicə bazaya qaytarır.
- **Alien Reinforcement & Threat Escalation.** Səs-küy eşitmə qabiliyyəti yüksək Nexorat adlı yadplanetlini oyadır. O sağ qaldıqca EASY → NORMAL → HARD (2 mini-boss) dalğaları gəlir. PvP qadağan deyil, amma hər atışmanın qiyməti var.
- **Hybrid alien ekosistemi.** Yadplanetlilərin daimi yuvaları var, amma oyunçuların fəaliyyəti və dünya hadisələri ilə yayılırlar.

## Status

**Pre-production.**

- **Dizayn:** GDD v0.3, 76 təsdiqlənmiş qərar (D-01…D-76).
- **Prototip:** 2D brauzer prototipi **v0.2.1**-də tamamlandı: [prototype/](prototype/README.md). O, əsas dövrü yoxladı: səs → çağırışçı → dalğalar → extraction. Sahib onu bir neçə dəfə oynayıb və rəqəmlər onun rəylərinə görə tənzimlənib. İndi istinad kimi qalır (D-29). v0.3-də üstdən bucaqlı görünüş (D-45), v0.4-də baxış konusu, sirenalı extraction və canlı ekosistem sınandı və saxlanıldı (D-48, D-49).
- **Unreal:** sahib [öyrənmə planına](docs/UE5_LEARNING_PLAN.md) Modul 0-dan başlayıb (D-29). Öyrənmə ayrıca sandbox layihəsində gedir və repoya düşmür; əsl layihə Modul 7-dən sonra `unreal/` qovluğunda yaradılacaq.

## İrəliləyiş

| Tarix | Mərhələ | Nə edildi | Qərarlar |
|---|---|---|---|
| 2026-12-18 | Repo təməli | GDD v0.3, qərar jurnalı, açıq suallar və risklər | D-01…D-21 |
| 2026-12-18 | Game brief | Üç pillar və növbəti oynanıla bilən build | D-22, D-23 |
| 2026-12-18 | Platforma və mühərrik | PC, layihənin məqsədi, Unreal Engine 5 və öyrənmə planı | D-24…D-26 |
| 2026-12-18 | Prototip v0.1 | 2D brauzer prototipi. İçində loot və 2 çıxış, səs və təhlükə göstəricisi, çağırışçı və EASY / NORMAL / HARD dalğaları, rəqib squad, sığorta var | — |
| 2026-12-18 | v0.1.1 | Playtest: EASY yaratıqlar yavaşladı (swarmling 235 → 205) | — |
| 2026-12-18 | v0.1.2 | Düşərgədə əlavə sursat almaq olur | — |
| 2026-12-18 | v0.1.3 | Hər şey səsləndi: məsafəyə və istiqamətə görə dəyişən səslər | — |
| 2026-12-18 | v0.2 | Böyük xəritə və minimap, daha gec dolan təhlükə göstəricisi, susdurucu, generasiya edilmiş realistik səslər, vizual keyfiyyət | D-27 |
| 2026-12-18 | v0.2.1 | Playtest düzəlişləri: çağırışçının yanında mühafizə gəzir, ilk dalğanı dərhal çağırır və daha çətin ölür. Yadplanetlilər 2 dəfə çoxaldı, rəqiblər 1 squad-dan 3-ə çıxdı | — |
| 2026-12-18 | Qərar | Səs kəsiləndə təhlükə azalmır | D-28 |
| 2026-12-18 | UE5-ə keçid | 2D prototip v0.2.1-də dayandırıldı; öyrənmə planı Modul 0-dan başlayır. Növbəti build: Modul 1–3 | D-29 |
| 2026-12-28 | Prototip v0.3 | Üstdən bucaqlı görünüş və ayaq üstə personaj; simulyasiya dəyişmir | D-45 |
| 2026-12-28 | v0.3.1 | Nişan: güllə nişangahın olduğu yerə gedir, uzaq hədəflərə dəymir, canlının yanında kiçik radius var | D-46 |
| 2026-12-28 | Prototip v0.4 | Nexorat adı, kamera düymələri, ayaq üstə yadplanetlilər, baxış konusu, sirenalı extraction, canlı ekosistem | D-48 |
| 2026-12-28 | v0.4 saxlanıldı | Sahib oynadı: "əyləncəli görünür, belə saxla" | D-49 |
| 2026-12-28 | Prioritet | Əvvəlcə oynanabilən prototip; kamera bucağı xəritə dizaynından sonra seçilir | D-50 |
| 2026-12-28 | UE5 planı | Sirenalı extraction, baxış konusu və canlı ekosistem UE5-ə Modul 3-dən sonra keçir | D-51 |
| 2026-12-28 | UE5 kamera | Sandbox-da üstdən kamera, kursorla nişan və binaya girəndə açılan dam və divarlar | D-52 |
| 2026-12-28 | UE5 mini-boss | HARD dalğasında kənardan 2 mini-boss gəlir: yavaş, 40 gülləyə ölən, yerə vuran yaratıq | D-53 |
| 2026-12-28 | UE5 KLYRVAX | NORMAL dalğasında kənardan 3 KLYRVAX gəlir: məsafədən tikan atır, yaxında qapanıb partlayır. Modul 3-ün bütün tapşırıqları hazırdır | D-54 |
| 2026-12-28 | UE5 görmə və səslər | Personaj üzünün döndüyü tərəfi görür. Arxa sönükdür, oradakı canlılar görünmür, onları səsdən bilirsən | D-55 |
| 2026-12-29 | UE5 yeni xəritə | Çay vadisi dizaynı; birinci hissə, qərb tərəf, qurulub: küçə, Metro girişi və 6 bina. Loot, çıxış və canlılar hələ yoxdur | D-57 |
| 2026-12-30 | UE5 idarəetmə | Sərbəst baxışda yalnız baş dönür, sol klik sinədən, sağ klik dəqiq atəşdir. Yumşaq dönüş, nişanda yavaşlama, Ctrl ilə əyilmə animasiyası | D-56 |
| 2026-12-31 | UE5 loot yerləri | Yeni xəritənin qərb tərəfində 84 loot yeri: binalarda şkaf və bənzərləri, maşınlarda kapot və baqaj. Qapaqlar yumşaq açılır | D-58 |
| 2026-12-31 | UE5 qarşılıqlı təsir yazısı | "[E] Axtar" yazısı və axtarış zolağı ekranın aşağısında yox, əşyanın öz üzərində çıxır. Çıxış siqnalının yazısı da belədir | D-59 |
| 2026-12-31 | UE5 Metro çıxışı | Yeni xəritənin ilk çıxışı: radio ilə çağırırsan, 10 saniyə gözləyirsən, qapı 8 saniyə açılır. Ətrafına uyğun əşyalar qoyulub | D-60 |
| 2026-12-31 | UE5 oyundakı yazılar | Oyunda görünən hər yazı ingiliscədir. Bina lövhələri azdır və yalnız real binada lövhə olan yerdədir | D-61 |
| 2027-01-01 | UE5 bütöv xəritə | Yeni xəritənin hamısı qurulub: 25 bina, çay, park, hərbi baza, karxana, ferma, meşələr. Ağaclar və modellər Fab-dandır, xətalı tərpənən kollar çıxarılıb | D-62 |
| 2027-01-01 | UE5 əsgər hərəkətləri | Personaj hərbçi kimi hərəkət edir: silah addımla tərpənir, sol əl həmişə silahdadır, nişanda və əyiləndə 8 istiqamətə taktiki yeriş var | D-63 |
| 2027-01-01 | UE5 loot pəncərəsi | E basanda personaj axtarmağa başlayır və pəncərə açılır: solda ekipman və 12 xanalı çanta, sağda loot yeri. Əşyalar bir-bir tapılır, hər yerin öz siyahısı var | D-64 |
| 2027-01-01 | UE5 səslər | Real yazılardan: 9 səthdə addım, paltar, tüfəngin çöldə və binada fərqli əks-sədası, güllənin dəyməsi, loot və ətraf mühit | D-65 |
| 2027-01-01 | UE5 kamera | Kamera daha hündürdür və siçanın təkəri ilə yaxınlaşır. Qüllə, ağac və başqa obyektlər personajın qabağını kəsmir. Loot pəncərəsində əşya Ctrl + sol klik ilə götürülür | D-66 |
| 2027-01-01 | UE5 silah | Full auto və tək atəş, 30 + 90 güllə, reload. İsabət duruşdan asılıdır, nişan alanda dairə açılır. Güllənin qısa izi var, maşın və alçaq örtük onu saxlayır | D-67 |
| 2027-01-01 | UE5 silah: düzəlişlər | Sprintdə də reload olur: daha uzun çəkir və sürəti azaldır. Güllə nişangahın getdiyi yerə qədər uçur | D-68 |
| 2027-01-02 | UE5 KLYRVAX: çıxış yeri və model | KLYRVAX Nexorat-ın yaxınlığında, oyunçunun görmədiyi yerdən çıxır. Sadə fiqurların yerinə 3D modeli və dörd ayaqlı hərəkətləri var | D-69 |
| 2027-01-02 | UE5 loot, çanta və raid vaxtı | Loot bütün xəritədədir: 362 yer, açıq havada da. Çanta 24 xanadır, raid 45 dəqiqə çəkir | D-70 |
| 2027-01-02 | UE5 nişan | Nişan canlıya özü keçmir, oyunçu özü vurur. Güllə kursorun göstərdiyi yerə gedir: ikinci mərtəbəyə, dama, yoxuşa və aşağıya da | D-71 |
| 2027-01-02 | UE5 Nexorat: model, çağırış və eşitmə | Nexorat-ın 3D modeli və dörd ayaqlı hərəkətləri var, 600 canı ilə 7 m/s qaçır. Atəşi 150 m-dən eşidir, ilk mərmidə Swarmer-ləri atıb gizlənir, güclü canlıları iki ayaq üstə qalxıb bağıraraq çağırır. Yeni xəritədədir | D-72 |
| 2027-01-02 | UE5 canlıların balansı | Swarmer bir az yavaş, KLYRVAX daha sürətli və davamlıdır, tikanı əsl tikana bənzəyir. HARD mini-boss yeni modellə qayıdana qədər bağlıdır | D-73, D-74 |
| 2027-01-03 | UE5 Swarmer: model və hərəkətlər | Swarmer altıayaqlı 3D modeldir, 30 sm hündürlüyündədir. Gəzir, qaçır, dişləyir, Nexorat atanda uçub yerə enir | D-75 |
| 2027-01-03 | UE5 Nexorat-ın eşitməsi | Eşitmə məsafələri xəritənin ölçüsünə uyğunlaşdırılıb və təxminən yarıya enib: atəşi 150 yox, 80 m-dən eşidir | D-76 |

Hər versiyanın rəqəmlərlə ölçülmüş təfərrüatı: [prototype/README.md](prototype/README.md) → "Dəyişikliklər".

## Sənədlər

| Fayl | Məzmun |
|---|---|
| [GAME_BRIEF.md](GAME_BRIEF.md) | Bir səhifəlik xülasə: core loop, üç pillar, növbəti oynanıla bilən build |
| [docs/GDD.md](docs/GDD.md) | Game Design Document v0.3 — bütün sistemlər |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Təsdiqlənmiş qərarlar jurnalı |
| [docs/OPEN_QUESTIONS.md](docs/OPEN_QUESTIONS.md) | Açıq suallar, lore sualları, risklər, park edilmiş ideyalar |
| [docs/UE5_LEARNING_PLAN.md](docs/UE5_LEARNING_PLAN.md) | Unreal Engine 5 öyrənmə planı: hər modul Afterfall-un bir hissəsini qurur |
| [prototype/README.md](prototype/README.md) | Səs prototipi: necə oynamaq, nəyi yoxlayır, hansı fərziyyələrə əsaslanır |
| [CLAUDE.md](CLAUDE.md) | Claude ilə iş üçün layihə konteksti və qaydalar |

## Repo strukturu

```
.
├── README.md
├── GAME_BRIEF.md
├── CLAUDE.md
├── docs/
│   ├── GDD.md
│   ├── DECISIONS.md
│   ├── OPEN_QUESTIONS.md
│   └── UE5_LEARNING_PLAN.md
└── prototype/          2D brauzer prototipi (index.html-i brauzerdə açın)
    ├── index.html
    ├── style.css
    ├── src/            oyunun kodu; bütün rəqəmlər src/config.js-dədir
    ├── assets/sfx/     səs nümunələri
    └── tools/          səsləri src/sfx-data.js-ə yığan skript
```

Gələcəkdə əlavə olunacaq:
- `unreal/` — Unreal Engine 5 layihəsi (öyrənmə planının 7 modulundan sonra yaradılacaq).

## Növbəti addımlar

1. **UE5 Modul 0:** kompüteri yoxlamaq, Unreal Engine 5.9-u quraşdırmaq, Third Person sandbox layihəsi yaratmaq ([plan](docs/UE5_LEARNING_PLAN.md)).
2. **Modul 1–3 — növbəti oynanıla bilən build:** greybox məhəllə, loot və extraction, səs → Nexorat → dalğalar 3D-də, üstdən bucaqlı kamera ilə (D-44).
3. Lore & Worldbuilding sənədi (təklif).

## İş qaydası

- Qərarları layihə sahibi verir. GDD-də hər bənd **[Təsdiq]**, **[Təklif]** və ya **[Balans]** ilə işarələnir.
- Yeni qərar → `DECISIONS.md`-yə yeni sətir + `GDD.md`-də uyğun bölmə, hər ikisi eyni commit-də.
- Yeni ideyalar dərhal qurulmur, əvvəlcə `OPEN_QUESTIONS.md` → "Park edilmiş ideyalar" bölməsinə yazılır.
