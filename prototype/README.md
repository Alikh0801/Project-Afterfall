# Səs prototipi v0.1.3 (2D brauzer)

Növbəti build (D-23). Yuxarıdan görünən 2D raid: bir ölü şəhər bloku, loot, iki extraction nöqtəsi, iki çağırışçı, yadplanetli dalğaları, rəqib bot squad və sığorta. Qrafika müvəqqətidir.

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
| Siçan | Nişan almaq, sol düymə atəş |
| E | Qutunu və ya çantanı axtarmaq (hərəkət etsən dayanır) |
| R / H | Daraq doldurmaq / aptek |
| Esc | Fasilə |
| M | Səsi aç / bağla (başlıqdakı "Səs" düyməsi də eynisini edir; seçim yadda qalır) |
| F3 | Debug: bütün düşmənlər, yolları, çağırışçının təhlükə rəqəmi |

## Ekranda nə var

- **Qaranlıq və görmə xətti:** yalnız divarların arxasında olmayan yerləri görürsən.
- **Səs halqaları** qaranlığın üstündə çəkilir: səsi "görürsən". Açıq rəngli halqa sənin səsindir, qırmızı rəqiblərin, böyük bənövşəyi halqa çağırışçının dalğa çağırışıdır.
- **Təhlükə göstəricisi** (yuxarıda ortada): ən yüksək həyəcanda olan çağırışçının mərhələsi (EASY / NORMAL / HARD), növbəti dalğaya qalan vaxt.
- **Yaşıl oxlar:** extraction nöqtələrinin istiqaməti və məsafəsi. Bənövşəyi ox son çağırışın gəldiyi yeri göstərir.
- **Səs** (v0.1.3): hər şey kodla sintez olunur, səs faylı yoxdur. Səs ilk klik və ya düymədən sonra başlayır (brauzer qaydası). Uzaqdakı səs zəif gəlir, divarın arxasındakı boğuq və daha zəif gəlir, soldakı sol qulaqdan eşidilir. Öz addımın rejimə görə dəyişir: ehtiyatlı addım çətin eşidilir, qaçış ucadır. Yadplanetliləri görməzdən əvvəl eşidirsən: swarmling cızıltısı, stalker fısıltısı, brute-un ağır addımları. Çağırışçı vaxtaşırı tıqqıldayır, çağırış zamanı uzun ulama səsi gəlir. Təhlükə mərhələsi artdıqca fonda alçaq uğultu güclənir, sağlamlıq 35-dən aşağı düşəndə ürək döyüntüsü eşidilir.
- Raiddən sonra **hesabat**: loot, təchizatın taleyi (qaldı / geri gəldi / itdi və səbəbi), statistika və raidin xronologiyası.

## GAME_BRIEF tapşırıqları necə qurulub

| # | Tapşırıq | Prototipdə |
|---|---|---|
| 1 | Xəritə, loot, 2 extraction | 3000×2200 px şəhər bloku, 7 bina, 26 qutu (3 səviyyə), Metro girişi və Kanalizasiya lyuku. Extraction: zonada 8 saniyə qalmaq |
| 2 | Hərəkət və atəş səsi, təhlükə göstəricisi | Hər addım və atəş səs radiusu yaradır. Radiusun 60%-dən uzaqda divar səsi kəsir |
| 3 | Çağırışçı və EASY / NORMAL / HARD dalğalar | Çağırışçı daha uzaqdan eşidir, həyəcana düşür, məsafə saxlayır, dalğa çağırır. HARD = 2 Brute (mini-boss). Çağırışçı ölən kimi onun dalğaları dayanır |
| 4 | Rəqib bot squad | 2 bot: loot toplayır, yadplanetlilərlə vuruşur, səni görəndə 35% ehtimalla hücum edir (yaxında NORMAL+ təhlükə varsa ehtimal 3 dəfə azalır), çox yaxınlaşsan düşmənləşir, yaralananda qaçır, yük dolanda çıxır |
| 5 | Sığortalı əşyanın qaytarılması | Avtomat və zireh sığortalana bilər. Ölsən, çantan yerə düşür, raid sürətlə davam edir. Rəqib çantanı götürüb çıxarsa, sığorta işləmir. Yoxsa üsyançılar qaytarır |

## Fərziyyələr (sahibin qərarı lazımdır)

Bunlar qərar deyil, prototipin işləməsi üçün götürülüb. Hamısı `src/config.js`-də dəyişdirilə bilər.

| Fərziyyə | Bağlı sual |
|---|---|
| Təhlükə səs kəsiləndə azalmır. Çağırışçı həyəcanda olduqca özü də yavaş artır (0,15/san) | Q-06 |
| Hər hərəkətin təhlükəyə əlavəsi: atəş 1,2, qaçış addımı 0,4, adi addım 0,1. NORMAL 34-dən, HARD 67-dən başlayır | Q-05, §8.5 |
| Dalğalar: EASY 4 swarmling (hər dəfə +2, ən çox 12), NORMAL 3 stalker + 2 swarmling, HARD 2 brute + 2 stalker. Bir çağırışçının eyni anda ən çox 26 yadplanetlisi olur, brute-lar bu limitə daxil deyil | Q-05 |
| Çağırılan yadplanetlilər loot vermir, ona görə dalğaları "farm" etmək olmur | R-04 |
| Çağırışçı görünəndə adı yazılır, çağırış halqası onun yerini qaranlıqda da büruzə verir | Q-07 |
| Əşyanı götürən rəqib ölübsə və çıxmayıbsa, sığorta qüvvədə qalır | Q-01 |
| Sığorta əşya başına 150 kredit, limit yoxdur. MIA olanda da işləyir | Q-02, Q-03 |
| Təhlükə göstəricisi bütün çağırışçılardan ən yüksəyini göstərir, hətta onu rəqiblər oyadıbsa da | — |
| Raid 8 dəqiqə, 1 oyunçu + 2 bot (real oyunda 20–30 oyunçu və 25–40 dəqiqə fərz olunur) | Q-10 |
| Əlavə sursat düşərgədə sabit qiymətə alınır: tapança +24 güllə 40 kr, avtomat +30 güllə 60 kr. Tam oyunda bunun yerini Player Market və ya crafting tuta bilər | D-14, R-06 |
| Çağırışçı hər 2,5–4,5 saniyədən bir tıqqıldayır (həyəcanda daha tez). 950 px-ə qədər eşidilir, yəni onu qulaqla tapmaq olar | Q-07, §8.2 |
| Oyunçunun nəyi nə qədər uzaqdan eşitdiyi (`audio.range`) yadplanetlilərin eşitməsindən ayrıdır və oyuna təsir etmir. Məsələn, rəqib addımları 430 px-ə qədər eşidilir | — |

## Fayllar

```
prototype/
├── index.html      səhifə, düşərgə və hesabat ekranları
├── style.css
└── src/
    ├── config.js   bütün rəqəmlər [Balans]
    ├── util.js     riyaziyyat, toqquşma, seed-li təsadüfi ədədlər
    ├── map.js      xəritə: binalar, maneələr, qutular, yuvalar
    ├── nav.js      A* yol tapma (yadplanetlilər və botlar üçün)
    ├── game.js     simulyasiya: oyunçu, səs, çağırışçı, dalğalar, rəqiblər, sığorta
    ├── render.js   çəkmə və HUD
    ├── audio.js    səs: sintez reseptləri, məsafə, divar, sol/sağ, fon səsləri
    ├── ui.js       düşərgə, hesabat və profil (kredit, təchizat)
    └── main.js     giriş, oyun dövrü və test API
```

Simulyasiya deterministdir: eyni seed və eyni girişlər eyni raidi verir. Səs simulyasiyaya toxunmur: `game.js` yalnız nə baş verdiyini `g.events`-ə yazır, `audio.js` onu hər kadrda oxuyub səsləndirir. Seed düşərgədə "Test ayarları" bölməsindədir.

## Avtomatik yoxlama

`index.html?test=1` açılanda oyun real vaxtda işləmir, `AF.test` ilə idarə olunur (`start`, `step`, `run`, `walkTo`, `lootNearest`, `ffToEnd`, `snapshot`, `results`). v0.1 üçün Playwright ilə yoxlanılan marşrutlar:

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

## Dəyişikliklər

| Versiya | Dəyişiklik | Səbəb və yoxlama |
|---|---|---|
| v0.1.3 | Səs: atəş, addımlar, qutu axtarışı, loot, aptek, daraq, yadplanetlilərin hərəkəti, hücumu və ölümü, çağırışçının tıqqıltısı və çağırışı, dalğanın gəlişi, təhlükə mərhələsi, rəqiblər, extraction geri sayımı, düşərgə düymələri, külək, təhlükə uğultusu, ürək döyüntüsü. Məsafə, divar və sol/sağ nəzərə alınır. M düyməsi və başlıqdakı düymə səsi bağlayır | Sahibin istəyi. Eyni 3 marşrut (səssiz, səs-küylü, ölüm + sürətli davam) köhnə versiya ilə tam eyni nəticə verdi: səs simulyasiyanı dəyişmir. 56 səs variantı ayrıca render olundu: hamısı səs verir, xəta (NaN) yoxdur. Canlı raiddə 160+ səs çaldı, heç biri atılmadı; səsin bir kadra qiyməti median 0 ms, 95% 0,3 ms. Səsin qulağa necə gəldiyi avtomatik yoxlana bilməz: onu yalnız sahib dinləyib deyə bilər |
| v0.1.2 | Düşərgədə əlavə sursat almaq olur. Pulsuz yük (tapança 60, avtomat 120 güllə) qalır. Əlavə sursat raidə gedir: sağ çıxsan qalanı anbara qayıdır (əvvəlcə pulsuz güllələr işlənir), ölüm və MIA-da itir (GDD §7.1) | Sahibin playtest-i: güllələr tez bitirdi. Əlavə sursat almadan eyni marşrutlar köhnə versiya ilə tam eyni nəticə verdi. +60 güllə ilə avtomat 120 əvəzinə 180 atəş açdı. Düşərgə → raid → çıxış → anbar və MIA axını real düymələrlə yoxlandı |
| v0.1.1 | Swarmling sürəti 235 → 205 (EASY dalğa və adi swarmling-lər) | Sahibin playtest-i: EASY yaratıqlar çox sürətli idi. Eyni marşrut köhnə və yeni versiyada: dayanan oyunçuya çatma vaxtı 3,8 → 4,3 san; 200 px-dən qaçışla (Shift) uzaqlaşanda 6 saniyədə aradakı məsafə 199 → 206 əvəzinə 200 → 354 px oldu; adi addımla qaçanda alınan zərər 76 → 44. Swarmling-lər hələ də adi addımdan sürətlidir |
