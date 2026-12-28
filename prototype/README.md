# Səs prototipi v0.4 (2D brauzer)

**Status:** v0.2.1-də dayandırılmışdı (D-29). v0.3-də üstdən bucaqlı görünüşü (D-44) sınamaq üçün yenidən açıldı (D-45). v0.3.1-də nişan qaydası (D-46, D-47), v0.4-də altı sınaq (D-48) gəldi və sahib hamısını saxladı (D-49). İş UE5-də davam edir; bu prototip davranış və rəqəmlər üçün istinad kimi qalır.

**v0.4 (D-48):** altı sınaq əlavə olunub: kamera düymələri, baxış konusu, ayaq üstə yadplanetlilər, sirenalı extraction və canlı ekosistem. Oyunda çağırışçı indi **Nexorat** adlanır (D-40); bu sənədin köhnə qeydlərində əvvəlki ad qalır. Sahib v0.4-ü oynadı: "əyləncəli görünür, belə saxla" (D-49). Hamısı olduğu kimi qalır. Kamera bucağı və UE5-ə keçid açıqdır (Q-17).

Qərarlar: D-23, v0.2 əlavələri D-27. Yuxarıdan görünən 2D raid: ölü şəhərin bir hissəsi, loot, iki extraction nöqtəsi, üç çağırışçı (hər birinin mühafizəsi var), xəritədə gəzən yadplanetlilər və dalğalar, üç rəqib bot squad, sığorta və susdurucu. Qrafika oxunaqlılıq üçündür və UE5-ə keçmir.

**Hansı pillar-a xidmət edir:** əsasən **2 — Səs-küyün qiyməti var**. Həmçinin 1 (sığorta və extraction vaxtı risk qərarıdır) və 3 (çağırışçılar və rəqiblər oyunçudan asılı olmadan dünyanı dəyişir).

**Hipotez:** səs → çağırışçı → dalğa sistemi raidi gərginləşdirir və atəş açmağı riskli qərara çevirir (GAME_BRIEF).

## Necə işə salmaq

- `index.html` faylını brauzerdə açın (iki dəfə klikləmək kifayətdir). Server və quraşdırma lazım deyil.
- Və ya Claude-un dərc etdiyi link ilə açın.

## İdarəetmə

| Düymə | Nə edir |
|---|---|
| W A S D | Hərəkət |
| Shift | Qaçış: sürətli, amma səs radiusu 260 |
| C (basılı) | Ehtiyatlı addım: səs radiusu 30, düşmənlər səni daha gec görür |
| Tab (basılı) | Böyük xəritə: yalnız sən və məkanlar |
| Siçan | Nişan almaq, sol düymə atəş |
| E | Qutunu və ya çantanı axtarmaq (hərəkət etsən dayanır) |
| R / H | Daraq doldurmaq / aptek |
| Esc | Fasilə |
| M | Səsi aç / bağla (başlıqdakı "Səs" düyməsi də eynisini edir; seçim yadda qalır) |
| V | Baxış konusunu bağla / aç (v0.4; seçim yadda qalır) |
| [ ] | Kameranın bucağı: daha alçaq / daha dik (v0.4) |
| − = | Kameranın məsafəsi: uzaq / yaxın (v0.4) |
| 0 | Kameranı əvvəlki vəziyyətə qaytar. Bucaq və məsafə ekranda yazılır və yadda qalır |
| F3 | Debug: bütün düşmənlər, yolları, çağırışçının təhlükə rəqəmi |

## Ekranda nə var

- **Bucaqlı kamera** (v0.3): kamera üstdən, bir az bucaq altında baxır. Divarlar, maşınlar, qutular və canlılar yerdən qalxır. İçində olduğun binanın divarları alçalır ki, içəri görünsün. Səni örtən divar və ya maneə yarışəffaf olur. Personaj ayaq üstə duran fiqurdur: üzü nişan tərəfə dönür, arxası dönəndə çantası görünür. Kursoru canlının şəklinin üstünə və ya yanına qoy: nişan ona alınanda canlının ətrafında künc işarələri çıxır. Güllə kursorun olduğu yerə qədər uçur, arxadakı uzaq hədəflərə dəymir (v0.3.1, D-46).
- **Qaranlıq və görmə xətti:** yalnız divarların arxasında olmayan yerləri görürsən.
- **Baxış konusu** (v0.4): tam məsafəni yalnız kursora tərəf, 120°-lik konusda görürsən. Bədəninin ətrafında qısa radius (95 px) qalır. Konusdan kənardakı yadplanetlilər və rəqiblər çəkilmir, onlara nişan almaq olmur, arxadakı divarlar qaralır. Arxanı səs halqalarından və səslərdən bilirsən. V ilə bağlanır.
- **Yadplanetlilər ayaq üstə** (v0.4): swarmling altı, stalker dörd uzun ayaq üstündə, brute iki qalın ayaq üstündə dayanır və yeriyəndə addımlayır. Nexorat havada asılıb, çıxıntıları yerə uzanır, çağırış halqası yerdə yayılır. Arxası sənə dönəndə gözləri görünmür.
- **Sirenalı extraction** (v0.4): şəhərin ortasındakı yol ayrıcında sarı zona (Sirena qülləsi). Yaxındır, amma 8 saniyə gözləyəndə hər saniyə sirena çalır: qırmızı halqa yayılır, yadplanetlilər səsə gəlir, Nexorat-ın təhlükəsi artır. Rəqiblər ondan istifadə etmir. Oxlarda, minimapda və böyük xəritədə sarıdır.
- **Canlı ekosistem** (v0.4): atəş açdığın yerlər yadda qalır. Birinci dəqiqədən sonra oralarda yeni yuvalar böyüyür (yerdə tədricən böyüyən çuxur), 12 saniyəyə açılır və içindən swarmling-lər çıxır. Gəzən yadplanetlilər də səs-küylü yerlərə toplaşır. Hesabatda "Yeni yuvalar" sayı və xronologiyada nə vaxt yarandıqları görünür.
- **Səs halqaları** qaranlığın üstündə çəkilir: səsi "görürsən". Açıq rəngli halqa sənin səsindir, qırmızı rəqiblərin, böyük bənövşəyi halqa çağırışçının dalğa çağırışıdır.
- **Təhlükə göstəricisi** (yuxarıda ortada): ən yüksək həyəcanda olan çağırışçının mərhələsi (EASY / NORMAL / HARD), növbəti dalğaya qalan vaxt.
- **Yaşıl oxlar:** extraction nöqtələrinin istiqaməti və məsafəsi. Bənövşəyi ox son çağırışın gəldiyi yeri göstərir.
- **Minimap** (v0.2, sağ yuxarıda) və **böyük xəritə** (Tab basılı): binalar (böyük xəritədə adları ilə), küçələr, extraction nöqtələri (böyük xəritədə məsafəsi ilə), sənin yerin və nişan istiqamətin. Öləndən sonra çantanın yeri. Yadplanetlilər, yuvalar və rəqiblər göstərilmir: onları səsdən və gözlə tapırsan (pillar 2).
- **Səs** (v0.1.3, v0.2): atəşlər (susdurucu ilə və susdurucusuz), addımlar, güllə zərbələri, daraq, aptek, qutu axtarışı, yadplanetlilərin səsləri, çağırışçı və külək v0.2-dən generasiya edilmiş səs nümunələridir (`assets/sfx/`, 22 fayl). Qalanı (düymələr, loot, extraction geri sayımı, təhlükə uğultusu, ürək döyüntüsü) kodla sintez olunur. Nümunə yüklənə bilməsə, onun yerinə sintez səsi çalır. Səs ilk klik və ya düymədən sonra başlayır (brauzer qaydası). Uzaqdakı səs zəif gəlir, divarın arxasındakı boğuq və daha zəif gəlir, soldakı sol qulaqdan eşidilir. Öz addımın rejimə görə dəyişir: ehtiyatlı addım çətin eşidilir, qaçış ucadır. Yadplanetliləri görməzdən əvvəl eşidirsən: swarmling cızıltısı, stalker fısıltısı, brute-un ağır addımları. Çağırışçı vaxtaşırı tıqqıldayır, çağırış zamanı uzun ulama səsi gəlir. Təhlükə mərhələsi artdıqca fonda alçaq uğultu güclənir, sağlamlıq 35-dən aşağı düşəndə ürək döyüntüsü eşidilir.
- Raiddən sonra **hesabat**: loot, təchizatın taleyi (qaldı / geri gəldi / itdi və səbəbi), statistika və raidin xronologiyası.

## GAME_BRIEF tapşırıqları necə qurulub

| # | Tapşırıq | Prototipdə |
|---|---|---|
| 1 | Xəritə, loot, 2 extraction | 4200×3000 px şəhər hissəsi (v0.1-də 3000×2200), 14 bina, 57 qutu (3 səviyyə), Metro girişi (sol yuxarı küncdə) və Kanalizasiya lyuku (sağ aşağı küncdə). Extraction: zonada 8 saniyə qalmaq |
| 2 | Hərəkət və atəş səsi, təhlükə göstəricisi | Hər addım və atəş səs radiusu yaradır. Radiusun 60%-dən uzaqda divar səsi kəsir |
| 3 | Çağırışçı və EASY / NORMAL / HARD dalğalar | Çağırışçı daha uzaqdan eşidir, həyəcana düşür, məsafə saxlayır, dalğa çağırır. Eşidən və ya vurulan kimi ilk dalğanı dərhal çağırır (v0.2.1). Yanında 1 stalker və 2 swarmling-dən ibarət mühafizə gəzir. HARD = 2 Brute (mini-boss). Çağırışçı ölən kimi onun yeni dalğaları dayanır, artıq gələnlər qalır |
| 4 | Rəqib bot squad | 3 squad, hər biri 2 bot (v0.2.1; əvvəl 1 squad). A şimaldan, B şərqdən raidin əvvəlində, C cənubdan 2 dəqiqə sonra girir. Bir-birini ilk dəfə görəndə 30% ehtimalla vuruşurlar. Hər bot: loot toplayır, yadplanetlilərlə vuruşur, səni görəndə 35% ehtimalla hücum edir (yaxında NORMAL+ təhlükə varsa ehtimal 3 dəfə azalır), çox yaxınlaşsan düşmənləşir, yaralananda qaçır, yük dolanda çıxır |
| 5 | Sığortalı əşyanın qaytarılması | Avtomat, zireh və susdurucu sığortalana bilər. Ölsən, çantan yerə düşür, raid sürətlə davam edir. Rəqib çantanı götürüb çıxarsa, sığorta işləmir. Yoxsa üsyançılar qaytarır |
| 6 | Böyük xəritə və minimap (v0.2) | Şərqdə Elektrik stansiyası, Aptek, Məktəb; cənubda Avtobus deposu, Bazar, Laboratoriya, Nasos stansiyası. Laboratoriyada 3-cü səviyyə qutular var, amma o, çağırışçıya yaxındır. Minimap və Tab xəritəsində düşmən yoxdur |
| 7 | Təhlükə daha gec dolur (v0.2) | Bax: aşağıdakı "Dəyişikliklər" cədvəli |
| 8 | Susdurucu (v0.2) | Düşərgədə 200 kreditə alınır, hər iki silaha taxılır. Atəş səsi ×0,55, zərər ×0,85. Ölüm və MIA-da itir, sığortalana bilər |
| 9 | Realistik səslər (v0.2) | 22 generasiya edilmiş səs nümunəsi, məsafə, divar və sol/sağ qaydası əvvəlki kimidir |
| 10 | Vizual keyfiyyət (v0.2) | Ekranın real çözünürlüyündə çəkilir (bulanıq deyil), prosedur teksturalar (asfalt, torpaq, döşəmə), kölgələr, maşın və qutuların detalları, yaratıqların animasiyalı ayaqları, silah və susdurucu görünür, qaranlığın kənarı hamar keçir |

## Fərziyyələr (sahibin qərarı lazımdır)

Bunlar qərar deyil, prototipin işləməsi üçün götürülüb. Hamısı `src/config.js`-də dəyişdirilə bilər.

| Fərziyyə | Bağlı sual |
|---|---|
| Təhlükə səs kəsiləndə azalmır (bu artıq sahibin qərarıdır, D-28). Çağırışçı həyəcanda olduqca özü də yavaş artır (0,1/san) | D-28 |
| Hər hərəkətin təhlükəyə əlavəsi: atəş 0,8, qaçış addımı 0,3, adi addım 0,1. NORMAL 34-dən, HARD 67-dən başlayır | Q-05, §8.5 |
| Dalğalar: EASY 4 swarmling (hər dəfə +2, ən çox 12), NORMAL 3 stalker + 2 swarmling, HARD 2 brute + 2 stalker. Bir çağırışçının eyni anda ən çox 18 yadplanetlisi olur (v0.2.1, əvvəl 26), brute-lar bu limitə daxil deyil | Q-05 |
| Çağırılan yadplanetlilər loot vermir, ona görə dalğaları "farm" etmək olmur | R-04 |
| Çağırışçı görünəndə adı yazılır, çağırış halqası onun yerini qaranlıqda da büruzə verir. v0.2.1-dən adi yadplanetlilər (mühafizə) arasında gəzir | Q-07 |
| Əşyanı götürən rəqib ölübsə və çıxmayıbsa, sığorta qüvvədə qalır | Q-01 |
| Sığorta əşya başına 150 kredit, limit yoxdur. MIA olanda da işləyir | Q-02, Q-03 |
| Susdurucu: 200 kredit, səs ×0,55, zərər ×0,85, hər iki silaha uyğundur, zireh kimi itə bilər və sığortalanır. Rəqib botlarda susdurucu yoxdur | R-05 |
| Böyük xəritədə 3 çağırışçı və 3 rəqib squad (6 bot) var. Real oyunda 20–30 oyunçu fərz olunur, prototip üçün bu kifayətdir. Squad-lar 1600 kreditlik loot yığanda çıxır. Raid 8 dəqiqə qalır | Q-10 |
| Minimapda yalnız binalar, extraction nöqtələri və sənin yerin görünür (sahibin istəyi, D-27) | — |
| Təhlükə göstəricisi yalnız səninlə bağlı çağırışçını göstərir: səni eşidəni və ya dalğaları sənə 1300 px-dən yaxın toplaşanı (v0.2.1). Rəqiblərin uzaqda oyatdığı çağırışçılar yalnız "uzaqda" kimi sayılır. Əvvəl hamısının ən yüksəyi göstərilirdi | §8.5 |
| Xəritədə gəzən yadplanetlilər: 6 stalker yuvadan yuvaya gəzir, 4-nün yanında 2 swarmling var. Qalanları öz yerində dolaşır | D-15 |
| Raid 8 dəqiqə, 1 oyunçu + 2 bot (real oyunda 20–30 oyunçu və 25–40 dəqiqə fərz olunur) | Q-10 |
| Əlavə sursat düşərgədə sabit qiymətə alınır: tapança +24 güllə 40 kr, avtomat +30 güllə 60 kr. Tam oyunda bunun yerini Player Market və ya crafting tuta bilər | D-14, R-06 |
| Çağırışçı hər 2,5–4,5 saniyədən bir tıqqıldayır (həyəcanda daha tez). 950 px-ə qədər eşidilir, yəni onu qulaqla tapmaq olar | Q-07, §8.2 |
| Oyunçunun nəyi nə qədər uzaqdan eşitdiyi (`audio.range`) yadplanetlilərin eşitməsindən ayrıdır və oyuna təsir etmir. Məsələn, rəqib addımları 430 px-ə qədər eşidilir | — |
| Baxış konusu 120° (hər tərəfə 60° + 10° yumşaq kənar), yaxın radius 95 px. Konus yalnız oyunçunun gördüyünə təsir edir, yadplanetlilərin və botların görməsi dəyişmir (`view.cone`) | §15 |
| Sirenalı çıxış: gözləmə 8 san, sirena hər saniyə 1100 px radiusda, hər dəfə Nexorat-a +3 təhlükə. Əvvəlcə 10 san, 1400 px, +4 sınandı: dayanıb atəş açan bot 6 raiddən yalnız 1-də çıxdı (`sirenExit`) | Q-08, §6 |
| Canlı ekosistem: 500 px-dən güclü səslər 90 san yadda qalır; 60-cı saniyədən hər 40 san yeni yuva, ən çox 6; yuva səs-küylü yerdən 200–600 px, oyunçudan ən az 450 px, başqa yuvadan ən az 260 px aralı; 12 san sonra açılır, 3 swarmling; gəzən yadplanetli 35% ehtimalla 1400 px-ə qədər uzaqdakı səs-küylü yerə gedir (`ecosystem`) | D-15, §9.2 |

## Fayllar

```
prototype/
├── index.html      səhifə, düşərgə və hesabat ekranları
├── style.css
├── assets/sfx/     generasiya edilmiş səs nümunələri (mp3), mənbə fayllar
├── tools/
│   └── embed-sfx.js  assets/sfx/*.mp3 → src/sfx-data.js (səs dəyişəndə: node prototype/tools/embed-sfx.js)
└── src/
    ├── config.js   bütün rəqəmlər [Balans]
    ├── util.js     riyaziyyat, toqquşma, seed-li təsadüfi ədədlər
    ├── map.js      xəritə: binalar, maneələr, qutular, yuvalar
    ├── nav.js      A* yol tapma (yadplanetlilər və botlar üçün)
    ├── game.js     simulyasiya: oyunçu, səs, çağırışçı, dalğalar, rəqiblər, sığorta
    ├── render.js   çəkmə, teksturalar, minimap və HUD
    ├── sfx-data.js səs nümunələri base64 ilə (avtomatik yaradılır, əl ilə dəyişmə)
    ├── audio.js    səs: nümunələr, sintez reseptləri, məsafə, divar, sol/sağ, fon səsləri
    ├── ui.js       düşərgə, hesabat və profil (kredit, təchizat)
    └── main.js     giriş, oyun dövrü və test API
```

Brauzer `file://` ilə açılan səhifəyə yerli faylları yükləməyə icazə vermir. Ona görə səslər `src/sfx-data.js`-in içinə yığılıb (~0,9 MB).

Simulyasiya deterministdir: eyni seed və eyni girişlər eyni raidi verir. Səs simulyasiyaya toxunmur: `game.js` yalnız nə baş verdiyini `g.events`-ə yazır, `audio.js` onu hər kadrda oxuyub səsləndirir. Seed düşərgədə "Test ayarları" bölməsindədir.

## Avtomatik yoxlama

`index.html?test=1` açılanda oyun real vaxtda işləmir, `AF.test` ilə idarə olunur (`start`, `step`, `run`, `walkTo`, `lootNearest`, `ffToEnd`, `snapshot`, `results`; v0.3-dən `screenOf`: yer nöqtəsinin ekrandakı yeri; v0.4-dən `view(tilt, zoom)`: kamera, `cone(on)`: baxış konusu). v0.1 üçün Playwright ilə yoxlanılan marşrutlar:

| Marşrut | Nəticə |
|---|---|
| Səssiz: spawn yanında 3 qutu, Metroya get | Çağırışçı oyanmadı, 620 kreditlə çıxış (34 san) |
| Səs-küylü: mərkəzdə uzun atışma | EASY → NORMAL → HARD, HARD-da 2 brute gəldi |
| Çağırışçını öldür | Həmin çağırışçının dalğaları dayandı (40 san ərzində yeni dalğa yoxdur) |
| Sığortalı avtomatla rəqiblərdən öl | Rəqiblər çantanı götürüb çıxdı: avtomat itdi |
| Sığortalı avtomatla yadplanetlidən öl | Avtomat üsyançılarla geri gəldi, sığortasız zireh itdi |
| Real klaviatura və siçan | Hərəkət, qaçış, atəş, fasilə, MIA işləyir. Brauzer xətası yoxdur |

Bu yoxlamalar sistemlərin işlədiyini göstərir, **əyləncəli olub-olmadığını göstərmir.** Onu yalnız oynayaraq bilmək olar.

## Oynadıqdan sonra özünə sual ver

1. Atəş açmazdan əvvəl "buna dəyərmi?" deyə düşündünmü?
2. Dalğa gələndə qaçmaq, vuruşmaq və ya çağırışçını axtarmaq arasında real seçim hiss etdinmi?
3. Sığorta almaq qərarı mənalı idimi?
4. Rəqib squad-ı görəndə nə hiss etdin: qorxu, maraq, yoxsa heç nə?
5. Baxış konusu ilə arxanı səsdən izləmək maraqlı idi, yoxsa sadəcə əsəbiləşdirdi? (V ilə müqayisə et.)
6. Sirenalı çıxış yaxın olsa da, ondan istifadə etmək qorxulu qərar idimi?
7. Atışma olan yerə sonra qayıdanda yadplanetlilərin çoxaldığını, yeni yuvaları hiss etdinmi?
8. Hansı kamera bucağı və məsafəsi ən yaxşı görünür? Ekranda yazılan rəqəmi de.

## Dəyişikliklər

| Versiya | Dəyişiklik | Səbəb və yoxlama |
|---|---|---|
| v0.4 | **Nexorat adı:** HUD-da, mesajlarda, hesabatda və düşərgə mətnində "çağırışçı" əvəzinə Nexorat yazılır | D-40 adı UE5-də artıq işlənir. Səs fayllarının adları dəyişmir |
| v0.4 | **Kamera düymələri:** [ ] bucağı (30°-dən 72°-yə qədər, 0,05 addımla), − = məsafəni (62–150%) dəyişir, 0 əvvəlki vəziyyətə qaytarır. Bucaq dikləşdikcə divarlar və canlılar alçalır (bucağın kosinusu ilə). HUD ölçüsü dəyişmir. Seçim brauzerdə yadda qalır | Sahibin seçimi (D-48): UE5 kamerası üçün bucağı oynaya-oynaya seçmək. Nişan yoxlaması (hər canlı növü, 4 istiqamət, radius, uzaq və yaxın hədəf) üç kamerada (49° 100%, 64° 125%, 33° 75%) eyni nəticə verdi |
| v0.4 | **Ayaq üstə yadplanetlilər:** ayaqlar bədəndən yerə uzanır və yeriyəndə addımlayır, baş və quyruq baxdığı tərəfə görə önə və ya arxaya çəkilir. Nişan üçün bədən hündürlüyü: swarmling 6, stalker 11, brute 28, Nexorat 20 px | Sahibin seçimi (D-48). Dörd növ dörd istiqamətdə, dayanan və yeriyən halda yaxından yoxlandı. 42 yadplanetli olan səhnədə bir kadr 6,2 ms |
| v0.4 | **Baxış konusu** (bax: "Ekranda nə var") | Sahibin seçimi (D-48), pillar 2. Yalnız çəkməni dəyişir: v0.2.1 marşrutu tam eyni nəticə verir. Konus açıq: qarşıdakı stalker-ə nişan alınır, arxadakı swarmling görünmür və ona nişan alınmır; konus bağlı: ikisi də görünür |
| v0.4 | **Sirenalı extraction** (Q-08) | Sahibin seçimi (D-48), pillar 1. Zonada dayanıb ən yaxın yadplanetliyə atəş açan bot (12 seed, 30-cu saniyədə): 9 raiddə çıxdı, qalan sağlamlıq 5–100. Sirena 8 saniyədə 9 dəfə çalır, yaxındakı Nexorat-ın göstəricisi ~0-dan 27–46-ya qalxır. Rəqiblər bu çıxışı seçmir. v0.2.1 marşrutu tam eyni nəticə verir |
| v0.4 | **Canlı ekosistem** (D-15 sınağı) | Sahibin seçimi (D-48), pillar 3. 3 dəqiqəlik səs-küylü döyüş, 12 seed: orta hesabla 2,75 yeni yuva (döyüşdən 480–600 px aralıda), 700 px içində gəzən yadplanetlilər ~6 → ~15, HARD dalğaları 2,3 → 3,3. 60 saniyəlik döyüş, 16 seed: sağ qalan 3 → 1, orta yaşama vaxtı 31,3 → 23,2 san. Ekosistem bağlananda (`ecosystem.on: false`) nəticə v0.3.1 ilə eynidir, yəni bu fərq yalnız ekosistemdəndir. Bir kadr ~6 ms. Brauzer xətası yoxdur |
| v0.3.1 | **Nişan (D-46):** kursor canlının ekrandakı şəklinin üstündə və ya ona ~10 px yaxın olanda nişan həmin canlıya alınır və o, künc işarələri ilə göstərilir. Başqa yerdə nişan kursorun altındakı yerə alınır. Güllə nişan nöqtəsindən ən çox 16 px o yana uçur, yolda divar və ya canlı varsa, ona dəyir. Eyni qayda rəqib botlara da aiddir (D-47) | Sahibin playtest-i: "nişangah hədəfin üzərində olsa belə onu öldürmür". Səbəb: v0.3-də siçan sinə hündürlüyünə (20 px) nişan alırdı, alçaq yadplanetlilərdə nişan onların ~20 px yanına düşürdü. Yoxlama: hər canlı növünə (swarmling, stalker, brute, Nexorat, rəqib) şimal, şərq, cənub və şimal-qərbdən 180 px-dən kursor şəklin ortasında: hamısında 6 atəşdən 6-sı dəydi. Kursor swarmling-in kənarından 6 px aralı: nişan alındı; 12, 16, 20, 30 px: alınmadı. Kursor yerdə 150 px şimalda, stalker eyni xəttdə 400 px-də: 6 atəşdən heç biri dəymədi. Stalker 120 px-də, kursor 300 px-də: 6-sı da dəydi. Yan təsir: qaçan güllə artıq arxadakı canlıya dəymir. Eyni 60 saniyəlik atışma (16 seed, bot hədəfin mərkəzinə nişan alır): dəymə 67% → 59%, 100 atəşə öldürülən 44 → 43, sağ qalan 4/16 → 3/16, orta yaşama vaxtı 38,5 → 31,3 san. Kadr vaxtında fərq yoxdur |
| v0.3 | **Üstdən bucaqlı kamera:** yer şaquli istiqamətdə 0,75 dəfə sıxılır. Divarlar (46 px), maşınlar (22), qutular (18), barrikadalar (14) və loot qutuları yerdən qalxır, hamısı canlılarla birlikdə arxadan önə doğru çəkilir. Qaranlıq və görmə xətti yerə düşür, qalxan hər şey öz məsafəsinə və görünüb-görünməməsinə görə qaralır. İçində olduğun binanın divarları 9 px-ə qədər alçalır, səni örtən divar yarışəffaf olur. Siçan sinə hündürlüyündən (20 px) nişan alır | Sahibin istəyi (D-45): UE5-də davam etməzdən əvvəl D-44 görünüşünü görmək. Eyni marşrut (seed 7: Mağazaya get, 2 qutu, 3 san atəş, 20 san, sona qədər) v0.2.1 ilə tam eyni nəticə verdi: simulyasiya dəyişməyib. Bir kadrın çəkilməsi (GPU-suz test maşını, 1280×720): 3,8 → 5,6 ms, 42 yadplanetli olan səhnədə 5,7 ms. Brauzer xətası yoxdur |
| v0.3 | **Ayaq üstə personaj:** oyunçu və rəqiblər üstdən bucaqla görünən fiqurlardır: kölgə, yeriyəndə hərəkət edən ayaqlar, gövdə, dəbilqə, çanta və silah. Üz nişan tərəfə (rəqiblərdə hərəkət tərəfə) dönür: önə baxanda vizor, arxaya baxanda çanta görünür. Yadplanetlilər yerdən bir az qalxıb, kölgələri yerdə qalır | Eyni istək. Fiqur dörd istiqamətdə və rəqiblər yaxından ekran görüntüsü ilə yoxlandı. Görünüşün özü sınaqdır: saxla, ləğv et və ya park et qərarı sahibindir |
| v0.2.1 | **Çağırışçı daha çətin ölür:** eşidən və ya vurulan kimi ilk dalğanı dərhal çağırır (gecikmə 1,5 → 0 san), sağlamlığı 60 → 110, yanında mühafizə (1 stalker + 2 swarmling) gəzir | Sahibin playtest-i: "çağırışçını dalğanı görməmiş öldürə bilirəm". Sahibin ikinci playtest-i: "çağırışçı indi daha yaxşıdır". Marşrut: çağırışçıya gizlicə yaxınlaşıb vurmaq (3 çağırışçı × 3 seed × 4 silah variantı). Əvvəl: 36 cəhdin 34-də çağırışçı dalğa çağırmamış öldü, 0,25–1 saniyəyə. İndi: 36-nın 36-da əvvəlcə dalğa gəlir. Çağırışçını öldürmək: avtomatla ~2 san, tapança ilə ~6 san döyüş (mühafizə ilə birlikdə), tapança ilə 18 cəhdin 3-də çağırışçı qaçıb qurtardı, 36 cəhdin 5-də oyunçu öldü (əvvəl 0) |
| v0.2.1 | **EASY daha tez başlayır:** ilk dalğa gecikməsiz çağırılır | Eyni istək. Çağırışçıdan ~420 px aralıda 4 atəş: ilk yadplanetlinin sənə çatması 3,8–7,7 → 2,3–6,4 san |
| v0.2.1 | **Daha çox yadplanetli:** raidin əvvəlində 21 → 42. Xəritədə gəzən stalker dəstələri və çağırışçı mühafizəsi əlavə olundu. Eyni anda bir çağırışçının yaratıq limiti 26 → 18 | Sahibin playtest-i: "raid səssiz olur". 5 qutu + çıxış marşrutu: 6/6 çıxış hər iki versiyada, öldürülən yadplanetli orta hesabla 4,5 → 9. 12 qutu + aptek marşrutu: 8 raiddən 4-ündə çıxış hər iki versiyada, alınan zərər 86 → 119 |
| v0.2.1 | **Daha çox rəqib:** 1 → 3 squad (2 → 6 bot), biri 2 dəqiqə sonra girir; squad-lar bir-biri ilə də vuruşa bilir; 1300 əvəzinə 1600 kreditlik loot yığıb çıxırlar | Eyni istək. Oyunçu 8 dəqiqə gizlənəndə (6 seed): rəqib atəşi 13–48 → 99–313, son rəqib hadisəsi ~70 → 170–240-cı saniyə. Əvvəl raid 6 seed-in 5-ində ilk dəqiqədən sonra tam susurdu, indi heç birində susmur |
| v0.2.1 | **Təhlükə göstəricisi** yalnız səninlə bağlı çağırışçını göstərir, uzaqdakılar "(N uzaqda)" yazılır. "Təhlükə yüksəldi" mesajı da yalnız onlar üçün çıxır | Rəqiblər çağırışçıları oyadanda göstərici sən səs salmadan HARD göstərirdi. Bu, sənin səs-küyünün qiymətini gizlədirdi (pillar 2). İndi oyunçu gizlənən 6 raidin 5-ində göstərici heç dəyişmir, birində dalğalar oyunçunun yanına toplaşdığı üçün HARD göstərir |
| v0.2.1 | **Yan təsir (Q-06 → D-28):** rəqiblər oyatdığı çağırışçılar raid boyu dalğa çağırır, çünki təhlükə heç vaxt azalmır. Oyunçu gizlənəndə xəritədəki yadplanetli sayı 3-cü dəqiqədən sonra 42–74-ə çatır (əvvəl 6 seed-in 1-ində 68, qalanlarında ~17) | Sahibin playtest-i: "raid canlı idi, yaxşıdır". Qərar: təhlükə səs kəsiləndə azalmır (D-28). Bir kadrın simulyasiyası 0,17 → 0,33 ms, oyun üçün problem deyil |
| v0.2 | **Xəritə** 3000×2200 → 4200×3000 px: 7 yeni bina, 31 yeni qutu, 3-cü çağırışçı, yeni yuvalar və yadplanetlilər. Kanalizasiya lyuku yeni xəritənin sağ aşağı küncünə köçdü. **Minimap** və **Tab xəritəsi**: yalnız sən və məkanlar | Sahibin istəyi (D-27). Bütün qutulara və çıxışlara yol var, maneələr üst-üstə düşmür. Spawn-dan yol: Metro 2777 px, Kanalizasiya 3920 px. Eyni loot marşrutu (4 qutu, sonra Metro) 37 → 45–47 san. Rəqiblər daha tez çıxır: çıxmağa 36–70 san-də başlayır (əvvəl 59–78), 64–101 san-də çıxır (əvvəl 77–112). Yəni raidin ilk 1–1,5 dəqiqəsindən sonra onlarla rastlaşmaq çətindir |
| v0.2 | **Təhlükə daha gec dolur:** atəş 1,2 → 0,8, qaçış 0,4 → 0,3, həyəcanda öz artımı 0,15 → 0,1/san | Sahibin istəyi (D-27). Çağırışçı ~300 px məsafədə, fasiləsiz atəş: tapança ilə NORMAL 9,7 → 14,5 san, HARD 19,2 → 28,9 san; avtomatla NORMAL 3,2 → 6,7 san, HARD 8,2 → 13,4 san |
| v0.2 | **Susdurucu:** düşərgədə alınır, taxılır, sığortalanır. Səs ×0,55, zərər ×0,85 | Sahibin istəyi (D-27, R-05). Eyni ölçü: susdurucu ilə tapança 120 san ərzində NORMAL-a çatmadı, avtomat 25,1 san-də NORMAL, 38,9 san-də HARD. Əvvəlcə ×0,4 sınandı: avtomatla da 73 san çəkirdi, yəni çağırışçını demək olar ki, söndürürdü, ona görə ×0,55 seçildi. Sığortasız susdurucu MIA-da itir, sığortalı geri gəlir |
| v0.2 | **Səslər:** 22 generasiya edilmiş nümunə (ElevenLabs Sound Effects v2), sintez ehtiyat kimi qalır | Sahibin istəyi (D-27). 22 nümunənin hamısı açılır, ayrıca render olunanda heç biri səssiz deyil və xəta (NaN) yoxdur. Canlı raiddə heç bir səs atılmadı. Simulyasiyaya təsiri yoxdur. Səsin qulağa necə gəldiyini yalnız sahib dinləyib deyə bilər |
| v0.2 | **Vizual:** real çözünürlük, teksturalar, kölgələr, detallı yaratıqlar və silahlar, hamar qaranlıq kənarı | Sahibin istəyi (D-27). Bir kadrın çəkilməsi (GPU-suz test maşınında, median): 1280×790 3,6 → 5,9 ms, 1920×1080 3,7 → 10,1 ms, retina (2×) 3,3 → 18,7 ms. Adi kompüterdə GPU ilə daha sürətli olmalıdır; oyun ləng gedirsə, xəbər ver |
| v0.2 | **Xəta düzəldildi:** qutunu divarın arxasından axtarmaq olurdu | Playtest marşrutlarını yeni xəritədə qurarkən tapıldı. İndi qutunun ən yaxın nöqtəsi görünməlidir |
| v0.1.3 | Səs: atəş, addımlar, qutu axtarışı, loot, aptek, daraq, yadplanetlilərin hərəkəti, hücumu və ölümü, çağırışçının tıqqıltısı və çağırışı, dalğanın gəlişi, təhlükə mərhələsi, rəqiblər, extraction geri sayımı, düşərgə düymələri, külək, təhlükə uğultusu, ürək döyüntüsü. Məsafə, divar və sol/sağ nəzərə alınır. M düyməsi və başlıqdakı düymə səsi bağlayır | Sahibin istəyi. Eyni 3 marşrut (səssiz, səs-küylü, ölüm + sürətli davam) köhnə versiya ilə tam eyni nəticə verdi: səs simulyasiyanı dəyişmir. 56 səs variantı ayrıca render olundu: hamısı səs verir, xəta (NaN) yoxdur. Canlı raiddə 160+ səs çaldı, heç biri atılmadı; səsin bir kadra qiyməti median 0 ms, 95% 0,3 ms. Səsin qulağa necə gəldiyi avtomatik yoxlana bilməz: onu yalnız sahib dinləyib deyə bilər |
| v0.1.2 | Düşərgədə əlavə sursat almaq olur. Pulsuz yük (tapança 60, avtomat 120 güllə) qalır. Əlavə sursat raidə gedir: sağ çıxsan qalanı anbara qayıdır (əvvəlcə pulsuz güllələr işlənir), ölüm və MIA-da itir (GDD §7.1) | Sahibin playtest-i: güllələr tez bitirdi. Əlavə sursat almadan eyni marşrutlar köhnə versiya ilə tam eyni nəticə verdi. +60 güllə ilə avtomat 120 əvəzinə 180 atəş açdı. Düşərgə → raid → çıxış → anbar və MIA axını real düymələrlə yoxlandı |
| v0.1.1 | Swarmling sürəti 235 → 205 (EASY dalğa və adi swarmling-lər) | Sahibin playtest-i: EASY yaratıqlar çox sürətli idi. Eyni marşrut köhnə və yeni versiyada: dayanan oyunçuya çatma vaxtı 3,8 → 4,3 san; 200 px-dən qaçışla (Shift) uzaqlaşanda 6 saniyədə aradakı məsafə 199 → 206 əvəzinə 200 → 354 px oldu; adi addımla qaçanda alınan zərər 76 → 44. Swarmling-lər hələ də adi addımdan sürətlidir |
