# Unreal Engine 5 öyrənmə planı — Project: Afterfall

**Status:** sahib bu planla Modul 0-dan başlayır (D-29). Tapşırıqlar **[Təklif]**-dir və sahib irəlilədikcə yenilənir.
**Hazırkı iş:** Modul 3-ün tapşırıqları hazırdır (Modul 0 və Modul 1 2026-12-18-də, Modul 2 isə 2026-12-19-da bitdi). İndi görünüş və yeni xəritə qurulur (D-57), xəritə artıq bütövdür (D-62), loot bütün xəritədədir (D-58, D-70), qərb tərəfdə Metro çıxışı (D-60) var, personajın əsgər hərəkətləri (D-63), loot pəncərəsi (D-64), səslər (D-65), daha hündür, qabağı açıq kamera (D-66) və full auto silah (D-67, D-68) və kilidsiz nişan (D-71) hazırdır, KLYRVAX-ın 3D modeli var və o, Nexorat-ın yaxınlığından çıxır (D-69). Nexorat-ın da 3D modeli, çağırışı və güclü eşitməsi var (D-72), canlıların sürəti düzəldilib (D-73), HARD boss gələnə qədər bağlıdır (D-74). Swarmer-in 3D modeli var (D-75), Nexorat-ın eşitməsi xəritəyə uyğun azalıb (D-76). Növbəti addım HARD boss-unun yeni modelidir, qalan çıxışlar açıqdır (Q-18).
**Son yenilənmə:** 2027-01-02
**Kimin üçün:** Unity ilə qısa təcrübəsi olan, Unreal Engine və game development təcrübəsi olmayan layihə sahibi.

## Necə işləyir

- **Hər modul Afterfall-un bir hissəsini qurur.** Abstrakt nümunələrlə vaxt itirmirik: Modul 3-ün sonunda Nexorat artıq Unreal-da işləyəcək.
- **Öyrənmə üçün ayrıca "sandbox" layihəsi.** Səhv etməkdən qorxmadan sınaqlar aparmaq üçündür və repoya düşmür. Əsl Afterfall layihəsi Modul 7-dən sonra `unreal/` qovluğunda təmiz şəkildə yaradılır.
- **Ayrıca editor dərsləri yoxdur (sahibin seçimi, 2026-12-18).** Hər addım birbaşa Afterfall-un bir hissəsini qurur. Yeni anlayış (Outliner, material, Blueprint node-u və s.) yalnız lazım olanda, bir-iki cümlə ilə izah olunur. Bir mesajda yalnız bir hərəkət verilir (alt-addımlar siyahısı yox): sahib onu bitirib xəbər verəndən sonra növbətisi gəlir.
- **Tələsmək lazım deyil.** Hər modulun sonunda "Hazırdır, əgər..." testi var. Onu keçməmiş növbəti modula keçmə.
- **İrəliləyiş:** bitən tapşırığı `[x]` ilə işarələ. Claude növbəti sessiyada buradan davam edəcək.

## Unity → Unreal lüğəti

| Unity | Unreal Engine |
|---|---|
| Scene | Level / Map |
| GameObject | Actor |
| Component | Component (Actor Component, Scene Component) |
| Prefab | Blueprint Class |
| MonoBehaviour skripti | Blueprint və ya C++ class |
| `Start()` | `BeginPlay` |
| `Update()` | `Tick` |
| Hierarchy | Outliner |
| Inspector | Details paneli |
| Project pəncərəsi | Content Browser |
| ScriptableObject | Data Asset / Data Table |
| Animator Controller | Animation Blueprint |
| NavMesh | Nav Mesh Bounds Volume |
| Coroutine | Timer, `Delay` node |
| C# | Blueprint (vizual) və C++ |

---

## Modul 0 — Hazırlıq

**Öyrən:** Epic Games Launcher, layihə şablonları, editorun əsas pəncərələri.

- [x] Kompüterin Epic-in rəsmi tələblərinə ("Hardware and Software Specifications" səhifəsi) cavab verdiyini yoxla. Təxminən: 32 GB RAM, 8 GB yaddaşlı DirectX 12 videokart, 4 nüvəli prosessor, SSD-də 100 GB-dan çox boş yer.
  - Nəticə (2026-12-18): prosessor (12-ci nəsil Intel i5, 12 nüvə) və disk (~200 GB boş) kifayətdir. 16 GB RAM və 4 GB yaddaşlı RTX 3050 Laptop GPU tövsiyədən aşağıdır: öyrənmə üçün işləyəcək, amma editor ayarları orta səviyyədə saxlanılmalıdır. Noutbukda iki GPU var (Intel və NVIDIA), Unreal NVIDIA-da işləməlidir.
- [x] Epic Games Launcher-i və Unreal Engine 5-in ən son stabil versiyasını quraşdır. 2026-12-18 vəziyyəti: launcher-də ən son stabil versiya **5.9**-dur. UE6-nı gözləmək lazım deyil: onun early access versiyası 2027-nin sonuna, tam versiyası daha gecə hədəflənib.
  - Quraşdırma pəncərəsində əvvəlcə lisenziyanı qəbul et (**Review license**), sonra **Modüller** (Modules) tabında yer qənaət et: "Editor symbols for debugging" (çox böyükdür) və lazım olmayan platformaları (Android, iOS, Linux) seçmə. "Çekirdek bileşenler" (Core Components), "Motor kaynağı" (Engine Source) və "Şablonlar ve özellik paketleri" (Templates and Feature Packs) qalsın. Sahibdə 5.9 bu seçimlə quraşdırılıb: 9,5 GB yükləmə, diskdə 31,3 GB.
- [x] Sandbox layihəsi yarat: **Games → Third Person**, **Blueprint**, Starter Content ilə. Sahibdə: Quality Preset **Scalable**, Raytracing söndürülü (4 GB videokart üçün). Layihəni repo qovluğundan **kənarda** saxla (məsələn, `Documents\Unreal Projects\AfterfallSandbox`). İlk açılışda shader-lərin hazırlanması uzun çəkə bilər, bu normaldır.
- [ ] (İstəyə görə) Epic Developer Community-də (dev.epicgames.com) rəsmi başlanğıc kursuna bax.

**Hazırdır, əgər:** şablon personajı ilə xəritədə qaçıb tullana bilirsən.

**Nəticə (2026-12-18): ✅ hazırdır.** Play işləyir. İlk oyunda qırmızı "Video memory has been exhausted" xəbərdarlığı çıxdı və oyun donurdu: 4 GB videokart yaddaşı ən yüksək ayarlara çatmır. Engine Scalability **Medium**-a endiriləndə (`scalability 1`) xəbərdarlıq və donmalar itdi. Ağır səhnələrdə yenə çıxsa, **Low** (`scalability 0`). Ayar editor yenidən açılanda da qalır. Editorun dili ingiliscəyə keçirilib, ona görə izahlarda ingiliscə adlar işlənir.

**Artıq bilinənlər:** viewport-da kamera (sağ düymə + WASD, F, Alt), W/E/R ilə hərəkət, fırlatma və ölçü, snapping, Outliner, Details (Transform, component-lər), Content Browser, xəritəyə forma və material qoymaq.

---

## Modul 1 — Editor və greybox səviyyə

**Öyrən:** viewport-da hərəkət, Outliner, Details, Content Browser; Actor və Component; Level; sadə materiallar; işıq (Directional Light, Sky Atmosphere, Lumen); kublarla və ya Modeling Mode ilə greybox.

> **Greybox** — rəngsiz sadə formalarla qurulmuş səviyyə eskizi. Məqsəd gözəllik deyil, oynanış: hara qaçmaq, harada gizlənmək olar.

**Afterfall tapşırığı** (pillar 1):
- [x] Dead City-dən kiçik bir məhəllənin greybox-u: 3–4 bina, küçələr, dar keçidlər.
  - Gedişat: xəritə `Content/Afterfall_Maps/Lvl_DeadCity_Block01` (Basic; Unreal yolu `/Game/Afterfall_Maps/Lvl_DeadCity_Block01`). Yer: kub `Ground`, Location `0, 0, -5`, Scale `80, 60, 0.1` (80×60 m, üst səthi Z=0). PlayerStart `-3500, 0, 100`. Play işləyir. Qayda: hər bina bir kubdur, Scale metrlə ölçüdür.
  - Plan (D-30). Yer X üzrə -4000…4000, Y üzrə -3000…3000; əsas küçə Y -500…500. Kubun mərkəzi ortasındadır, ona görə Location Z = hündürlüyün yarısı (sm).

    | Obyekt | Location | Scale (m) |
    |---|---|---|
    | A — yaşayış binası | -1500, -1450, 600 | 20, 15, 12 |
    | D — xaraba ev | 2000, -1200, 250 | 10, 10, 5 |
    | B — mağaza/anbar | 250, 1300, 300 | 25, 12, 6 |
    | C — Laboratoriya | 2550, 1450, 400 | 15, 15, 8 |
    | M — Metro girişi (çıxış) | 3500, -2500 | — |
    | K — Kanalizasiya lyuku (çıxış) | 3600, 2600 | — |

    B (X 1500-ə qədər) ilə C (X 1800-dən) arasında 3 m dar keçid qalır.
  - MCP qurulumu (D-31, 2026-12-18): sandbox OneDrive-dan `C:\UnrealProjects\AfterfallSandbox`-a köçürüldü. **Unreal MCP** (ModelContextProtocol) və **All Toolsets** plugin-ləri aktivdir. Server editorla avtomatik başlayır (port 8000, `/mcp`). `.mcp.json` `ModelContextProtocol.GenerateClientConfig ClaudeCode` ilə `.uproject`-in yanında yaradılıb. Editor Startup Map və Game Default Map: `Lvl_DeadCity_Block01`; şablonun `Lvl_ThirdPerson` xəritəsi silinib (ThirdPerson qovluğunun qalanı personaj üçün lazımdır).
  - UE EULA (Section 6(e)): plugin vasitəsilə göndərilən məlumat model təlimində istifadə olunmamalıdır. Sahibə tövsiyə olunub: Claude-da **Settings → Privacy** bölməsində model təlimi üçün məlumat paylaşımını söndürmək.
  - Lokal sessiya sandbox qovluğunda açılır (`.mcp.json` oradadır). Repo `C:\UnrealProjects\Project-Afterfall`-a klonlanır, sandbox-dakı `CLAUDE.md` isə `@../Project-Afterfall/CLAUDE.md` ilə layihə qaydalarını idxal edir. Belə olanda hər yeni sessiya onları özü oxuyur.
  - Nəticə (2026-12-18): ✅ lokal sessiya D-30 cədvəlindəki 4 binanı MCP ilə qoydu. Hər bina `/Engine/BasicShapes/Cube`-dur və Outliner-də `Greybox/Buildings` qovluğundadır: `Bldg_A_Residential`, `Bldg_D_Ruin`, `Bldg_B_Warehouse`, `Bldg_C_Lab`. Ölçülər editordan oxunaraq yoxlandı: B–C keçidi 3 m, küçə boyunca binalar arasında 14 m. Sahib Play ilə gəzdi, problem yoxdur.
  - Binaların içi (D-33, 2026-12-18): içi dolu kublar silindi. Hər bina 20 sm-lik divarlardan və damdan yenidən quruldu, cəmi 38 parça, xarici ölçülər D-30-dakı kimidir. Outliner-də `Greybox/Buildings/<bina>` qovluqlarındadır, adları `Bldg_<bina>_Wall<tərəf>` (qapılı divarda `_L`, `_R`, `_Top`) və `Bldg_<bina>_Roof`-dur. Tərəflər: S kiçik Y (A və D-də arxa, B və C-də küçə tərəfi), N böyük Y, W kiçik X, E böyük X. Qapılar 2 m enində və 3 m hündürlüyündədir:

    | Bina | Qapılar (tərəf: qapının mərkəzi) |
    |---|---|
    | A | N (küçə): X -1500; S (arxa): X -1500 |
    | D | N (küçə): X 2000; E (Metroya): Y -1200 |
    | B | S (küçə): X 250; N (arxa): X 250 |
    | C | S (küçə): X 2550; W (dar keçid): Y 1300; N (arxa): X 2550 |
- [x] 2 çıxış nöqtəsinin yeri (hələlik sadə işarə).
  - Nəticə (2026-12-18): ✅ hər çıxışda `/Engine/BasicShapes/Cylinder`-dən iki hissə var: platforma (diametri 4 m, hündürlüyü 10 sm, üstünə çıxmaq olur) və ortasında dirək (diametri 0,5 m, hündürlüyü 8 m, uzaqdan görünür). Outliner-də `Greybox/Exits`: `Exit_M_Metro_Pad/Pole` (3500, -2500) və `Exit_K_Sewer_Pad/Pole` (3600, 2600). Hər şey boz rəngdədir. Sahib Play ilə yoxladı: dirəklər aydın görünür.
- [x] Loot qoyulacaq 8–10 nöqtə.
  - Plan (D-32, yerlər D-33-ə görə). Hər nöqtə yerdə dayanan 0,6 m-lik kubdur (Location Z = 30). Outliner-də `Greybox/LootPoints`-dadır, adı `LootPt_<nömrə>_T<səviyyə>` formasındadır. Səviyyə 1 adi, 3 ən qiymətlidir.

    | # | Yer | Location (X, Y) | Səviyyə |
    |---|---|---|---|
    | 1 | A, içəridə ön divarın yanında | -2000, -850 | 1 |
    | 2 | A, içəridə arxa divarın yanında | -1000, -2050 | 2 |
    | 3 | Küçənin ortası (qəsdən açıqda) | 500, 0 | 1 |
    | 4 | B, içəridə ön divarın yanında | -500, 850 | 1 |
    | 5 | B, içəridə arxa divarın yanında | 1000, 1750 | 2 |
    | 6 | D, içəridə ön divarın yanında | 1700, -850 | 1 |
    | 7 | D, içəridə Metro qapısına yaxın | 2300, -1500 | 2 |
    | 8 | C, içəridə ön divarın yanında | 3000, 850 | 2 |
    | 9 | C, içəridə dar keçid qapısına yaxın | 1950, 1700 | 3 |
    | 10 | C, içəridə arxa divarın yanında (Kanalizasiyaya yaxın) | 3050, 2050 | 3 |
  - Nəticə (2026-12-18): ✅ 10 nöqtə qoyuldu, yerləri editordan oxunaraq yoxlandı. Sahib Play ilə yoxladı: binalara qapılardan girmək olur və loot nöqtələri tapılır.

**Hazırdır, əgər:** Third Person personajı ilə bu məhəllədə gəzə bilirsən və çıxışların harada olduğu aydındır.

**Nəticə (2026-12-18): ✅ hazırdır.** Sahib məhəllədə Play ilə gəzdi: binalara qapılardan girmək olur, çıxış dirəkləri uzaqdan aydın görünür, loot nöqtələri tapılır. Hər şey hələ boz greybox-dur.

---

## Modul 2 — Blueprint əsasları: loot və extraction

**Öyrən:** Blueprint Class, Event Graph, dəyişənlər, funksiyalar, `BeginPlay`/`Tick`, Overlap hadisələri (Trigger Box), Cast, Timer, sadə UI (UMG Widget).

**Afterfall tapşırığı** (pillar 1):
- [x] `BP_LootItem` — personaj yaxınlaşıb düyməni basanda götürülür və siyahıya əlavə olunur.
  - Nəticə (2026-12-18, D-34): ✅ `/Game/Afterfall_Blueprints/BP_LootItem` 0,6 m-lik kubdan (`Mesh`) və 120 sm radiuslu `InteractZone` sferasından ibarətdir. `Tier` hər qutuda ayrıca təyin olunur. `BeginPlay`-də `PickItem` səviyyəyə görə prototipin cədvəlindən bir əşya seçir. `Collect` qutunu "axtarılıb" edir, tündləşdirir və əşyanın adını və dəyərini qaytarır. **E** yeni `IA_Interact` action-ıdır və `IMC_Default`-a bağlanıb. `BP_ThirdPersonCharacter`-də dörd hissə var:
    - Zonaya girəndə `NearbyLoot` təyin olunur və "[E] Axtar" çıxır.
    - E basanda `SearchTarget` təyin olunur.
    - `Tick`-də axtarış `SearchTime` (1,2 s) qədər sayılır və sürət 10 sm/s-dən çox olanda, ya da oyunçu zonadan çıxanda dayanır.
    - Nəticə `LootNames` və `LootValue`-ya yazılır. Mesajlar hələlik `Print String`-dir, HUD 3-cü tapşırıqdır.

    Outliner-də 10 `LootPt_*` actor-u eyni yerlərdə `BP_LootItem` ilə əvəz olundu. Claude PIE-də yoxladı: axtarış 1,18 s çəkdi, tərpənəndə həmin kadrda dayandı. Sahib Play ilə yoxladı, problem yoxdur.
- [x] `BP_ExtractionZone` — çıxış platformasında raid uğurla bitir. Qaydası sahibin seçimidir (D-35): siqnal, 10 saniyə geri sayım, yaşıl işıq və 8 saniyəlik pəncərə.
  - Nəticə (2026-12-18, D-35): ✅ `/Game/Afterfall_Blueprints/BP_ExtractionZone` üç komponentdən ibarətdir:
    - `Zone`: platforma boyda Box (extent 160×160×100), yalnız platformada dayanan oyunçunu sayır.
    - `Beacon`: platformanı örtən yaşıl səth (`/Engine/BasicShapes/Plane`, 3,9 m).
    - `Light`: yaşıl `PointLight`, 80 cd. Əvvəl 1000 cd idi və yaşılı ağardırdı.

    Dəyişənlər: `ExitName`, `Player`, `SignalTime` (10), `WindowTime` (8), `Phase` (0 siqnal gözləyir, 1 geri sayım, 2 yaşıl işıq, 3 çıxdı), `PhaseTime` və `bPlayerOnPad`. Oyunçu platformaya çıxanda zona `EnableInput` ilə **E**-ni özü dinləyir, düşəndə isə `DisableInput` edir. `Tick` mərhələləri sayır. Pəncərənin sonunda `bPlayerOnPad` doğrudursa, personajın idarəsi bağlanır və "EXTRACTED" yazısı çıxır. Əks halda işıq sönür və `Phase` 0-a qayıdır. Outliner-də `Greybox/Exits` qovluğunda `Exit_M_Metro_Zone` və `Exit_K_Sewer_Zone` var. İlk variantda zonada 10 saniyə dayanmaq lazım idi, sahib onu Play-dən sonra öz qaydası ilə əvəz etdi. Claude PIE-də yoxladı: həm qaçırılan pəncərə, həm də vaxtında qayıdış düzgün işlədi, hər iki çıxışda. Sahib Play ilə yoxladı, problem yoxdur.
- [x] Çiyin kamerası (D-36, sahibin əlavəsi; Modul 3-də üstdən kamera ilə əvəz edildi, D-44, D-52): kamera sağ çiyindən baxır, **X** ilə o biri çiyinə keçir. Personaj getdiyi tərəfə dönür, kamera sərbəst fırlanır.
  - Nəticə (2026-12-19, D-36): ✅ `BP_ThirdPersonCharacter` dəyişdi:
    - `CameraBoom`: məsafə (`Target Arm Length`) 400-dən 250-yə endi, `SocketOffset` (0, 60, 60) oldu.
    - Yeni `IA_SwapShoulder` (Boolean) action-u `IMC_Default`-da **X**-ə bağlandı. Hər basılış `bLeftShoulder`-i tərsinə çevirir.
    - `Tick`-də `ShoulderY` `FInterpTo` ilə seçilən çiyinə (+60 və ya −60) yumşaq yaxınlaşır (`ShoulderSwapSpeed` 12 ≈ 0,25 s) və `CameraBoom`-un `SocketOffset`-inə yazılır.
    - `Camera` kateqoriyasındakı dəyişənlər: `ShoulderOffset`, `ShoulderHeight`, `ShoulderSwapSpeed`, `bLeftShoulder`, `ShoulderY`.

    İlk variantda personaj həmişə kameranın baxdığı tərəfə baxırdı (`Use Controller Rotation Yaw`). Sahib Play-dən sonra bunu rədd etdi, çünki geri-geri yeriş qaçan oyunçunu ləngidir. İndi şablondakı kimi `Orient Rotation to Movement` işləyir. Claude PIE-də yoxladı: X kameranı +60-dan −60-a keçirib geri qaytardı. Kamera arxaya çevrilib S basılanda personaj üzü kameraya tərəf tam sürətlə qaçdı (2 saniyədə 11,6 m). Sahib Play ilə yoxladı: ilkin mərhələ üçün qaydasındadır, xırda dəyişikliklər sonra edilə bilər. Nişan rejimi (sağ siçan) park edildi, silahlarla gələcək.
- [x] HUD: toplanan loot sayı və extraction geri sayımı. Düzülüş prototipdəki kimidir, son ekranda əşya siyahısı var (D-37).
  - Nəticə (2026-12-19, D-37): ✅ Yeni `/Game/Afterfall_Blueprints/UI/WBP_HUD` widget-i ekranı yalnız göstərir, oyunun qaydasına toxunmur. Onun dörd hissəsi var:
    - `LootPanel` (yuxarı sol): `LootCountText` və `LootValueText`, həmişə görünür.
    - `ExtractPanel` (yuxarı orta): `ExtractTitle` (çıxışın adı) və `ExtractLine` (geri sayım), yalnız siqnaldan sonra görünür.
    - `PromptBox`: `PromptText` və axtarış zolağı `SearchBar`. Əvvəl aşağı ortada idi, 2026-12-31-dən əşyanın öz üzərindədir (D-59). Qısa mesajlar üçün `MessageText` aşağı ortada qalır.
    - `ExtractedScreen`: bütün ekranı tündləşdirir, içində EXTRACTED, çıxışın adı, əşya siyahısı (`ExtractedList`) və cəmi (`ExtractedTotal`) var.

    Funksiyalar: `SetLoot`, `SetPrompt`, `SetSearchProgress`, `ShowMessage`, `SetExtract`, `ShowExtracted`. Qısa mesaj oyun saatına baxıb gizlənir (`MessageHideTime`), çünki editor pəncərəsi önə çıxarılmayanda widget-in `Tick`-i seyrək gəlir. `BP_ThirdPersonCharacter` `BeginPlay`-də HUD-u yaradıb ekrana çıxarır (`HUD` dəyişəni) və hər əşyanı dəyəri ilə `LootLines`-a yazır. `BP_ExtractionZone` HUD-a `Player.HUD` vasitəsilə yazır. Bütün `Print String` mesajları silindi. Standart şriftdə böyük **Ə** yoxdur, ona görə mətnlərdə işlədilmir (park edildi). Claude PIE-də yoxladı: ipucu, axtarış zolağı, "Tapdın" və "Axtarış dayandı" mesajları, loot panelinin sayı (3 əşya, 460 kr), hər iki geri sayım, "gecikdin" mesajı, əşya siyahılı və boş EXTRACTED ekranı. Sahib Play ilə yoxladı: başlanğıc üçün yaxşıdır, UI və dizayn sonrakı mərhələlərdə işlənəcək.
- [x] Raid taymeri: vaxt bitəndə çıxa bilməyən oyunçu loot-unu itirir. Raid 5 dəqiqədir (D-70 ilə 45), vaxt bitəndə qırmızı MIA ekranı açılır, vaxt bitən an qəti sərhəddir (D-38).
  - Nəticə (2026-12-19, D-38): ✅ Üç Blueprint dəyişdi:
    - `WBP_HUD`: loot panelinin başına `RaidTimeText` (28 pt) əlavə olundu. `SetRaidTime` saniyəni dəqiqə:saniyə kimi yazır (saniyə həmişə iki rəqəmlidir, məsələn 4:05) və `RaidWarnTime` (60 s) qalanda mətni qırmızı edir. `ShowMIA` eyni son ekranı (`ExtractedScreen`) MIA üçün doldurur: qırmızı başlıq, "Vaxt bitdi, çıxışa çatmadın" sətri, itən əşyalar və "İtirildi: ..." cəmi.
    - `BP_ThirdPersonCharacter`: yeni `Raid` kateqoriyasında `RaidTime` (300 s, D-70 ilə 2700 s), `RaidTimeLeft` və `bRaidOver` var. Sayım `BeginPlay`-də başlayır, `Tick`-də azalır. Sıfıra çatanda `bRaidOver` doğru olur, axtarış dayanır, idarə bağlanır və `ShowMIA` çağırılır.
    - `BP_ExtractionZone`: oyunçu çıxanda onun `bRaidOver`-ini doğru edir, taymer dayanır. `Tick`-in əvvəlində yoxlayır: oyunçunun raidi bitibsə, zona `Phase` 3-ə keçir, işığı söndürür və **E**-ni artıq dinləmir.

    Claude PIE-də yoxladı, gözləməmək üçün oyunu `slomo` ilə sürətləndirdi:
    - Taymer sayır, axtarış da onunla birlikdə işləyir (4:43-də 1 əşya, 120 kr). 0:09-da taymer qırmızıdır.
    - Metro siqnalının geri sayımı gedərkən vaxt bitdi: siqnal dayandı, işıq söndü və MIA ekranı itən əşya ilə açıldı. W basılanda personaj tərpənmədi.
    - Metrodan çıxanda taymer 4:33-də dayandı və bir daha azalmadı.
    - Əliboş oyunçunun MIA ekranında "Heç bir əşya daşımırdın" və "İtirildi: 0 əşya · 0 kr" yazıldı.

    Sahib Play ilə yoxladı: qaydasındadır.

**Hazırdır, əgər:** loot toplayıb çıxışa çatırsan və "Extracted" ekranını görürsən.

**Nəticə (2026-12-19): ✅ hazırdır.** Bir raid əvvəldən axıra qədər oynanılır: qutuları axtarırsan, loot paneli böyüyür, taymer 5 dəqiqədən (D-70 ilə 45) geri sayır, çıxışda siqnal verib yaşıl işığı gözləyirsən. Sonda ya əşya siyahısı ilə EXTRACTED, ya da vaxt bitəndə qırmızı MIA ekranı açılır. Hər tapşırığı sahib Play ilə yoxladı. Hər şey hələ greybox-dur, UI və dizayn sonrakı mərhələlərdə işlənəcək.

---

## Modul 3 — Döyüş və AI: Nexorat

**Öyrən:** Line Trace ilə sadə atəş; `Apply Damage` / `Any Damage` və sağlamlıq; AI Controller; Nav Mesh Bounds Volume; Behavior Tree + Blackboard (və ya daha yeni State Tree); **AI Perception** — Sight və **Hearing**; `Report Noise Event`; `Spawn Actor from Class`.

**Afterfall tapşırığı** (pillar 2 və 3; GDD §8):

> Rəqəmlər üçün başlanğıc nöqtəsi 2D prototipdir: `prototype/src/config.js` (eşitmə radiusları, təhlükə artımı, mərhələ həddləri, dalğa tərkibi, mühafizə). 2D piksellər Unreal-ın santimetrlərinə birbaşa keçmir, ona görə nisbətləri götür və oynayaraq tənzimlə.

- [x] Hərəkət və səs: qaçmaq və atəş açmaq səs hadisəsi yaradır, yavaş yerimək isə demək olar ki, səssizdir. Yeriş, Shift ilə qaçış, C ilə əyilmə, sadə atəş və nişan; səs ekranda görünmür (D-39).
  - Nəticə (2026-12-20, D-39): ✅ Dəyişən və yeni hissələr:
    - Yeni input-lar `IMC_Default`-dadır: `IA_Sprint` (Left Shift), `IA_Crouch` (C), `IA_Fire` (sol siçan), `IA_Aim` (sağ siçan).
    - `BP_ThirdPersonCharacter`, `Movement` kateqoriyası:
      - Sürətlər: `WalkSpeed` 450 (D-56 ilə 350), `SprintSpeed` 700, `CrouchSpeed` 250.
      - `CrouchHoldTime` 0,3 s: C bundan uzun basılı qalsa, buraxanda qalxırsan.
      - Tullanma: `JumpVelocity` 500, `JumpGravityScale` 1,2.
      - `BeginPlay` bunları CharacterMovement-ə yazır. Hava idarəsi (`AirControl`) və havada əyləc (`BrakingDecelerationFalling`) 0-dır. Şablonun 1500-lük havada əyləci qaçıb tullanan personajı havada saxlayırdı.
      - `Tick` havada dönmə sürətini 0 edir.
      - CharacterMovement-də `Can Crouch` açıqdır, əyilmiş kapsulun yarı hündürlüyü 60 sm-dir.
      - Əyiləndə gövdə 30 sm qısalır. `K2_OnStartCrouch` / `K2_OnEndCrouch` hadisələri və `CrouchCamOffset` kameranı (`CameraBoom`-un `TargetOffset`-i) bu 30 sm-i yumşaq keçirir.
    - `BP_ThirdPersonCharacter`, `Combat` kateqoriyası:
      - `Shoot` əvvəlcə kameradan ekranın ortasına Line Trace atır, sonra personajın sinəsindən (50 sm yuxarı) həmin nöqtəyə ikinci trace.
      - Güllə dəyəndə `BP_ImpactMark` qoyulur və `ApplyDamage` (`ShotDamage` 20) göndərilir.
      - `FireDelay` 0,28 s (D-67 ilə 0,11), `ShotRange` 24 m (D-68 ilə 100 m).
      - Nişanda (`bAiming`) `CameraBoom` 250 → 150 sm, FOV isə 90° → 70° yumşaq keçir və personaj kameranın tərəfinə dönür. Nişanda qaçmaq olmur.
    - `BP_ThirdPersonCharacter`, `Noise` kateqoriyası:
      - `MakeNoiseAt` `Report Noise Event` göndərir. Son səsi `LastNoiseTag`, `LastNoiseRadius` və `NoiseCount`-a yazır: bunlar yalnız yoxlamaq üçündür, ekranda görünmür.
      - Addım səsinin aralığı `StepInterval` 0,42 s-dir: əyilmədə ×1,4, qaçışda ×0,8.
      - Radiuslar: `NoiseSneak` 100, `NoiseWalk` 300, `NoiseSprint` 850, `NoiseSearch` 470 (hər 0,6 s), `NoiseShot` 2000 sm.
    - `BP_ImpactMark`: 6 sm-lik tünd kürə, 6 saniyə sonra itir.
    - `WBP_HUD`: ekranın ortasında `Crosshair` nöqtəsi var.

    Claude PIE-də yoxladı:
    - Yeriş: 2 s-də 8,8 m (4,5 m/s), səs Walk 3 m.
    - Qaçış: 3 s-də 20,5 m (7 m/s), səs Sprint 8,5 m.
    - Əyilmə: 2 s-də 4,9 m (2,5 m/s), səs Sneak 1 m.
    - C qısa basılanda əyilmə qaldı, ikinci basışda personaj qalxdı. Basılı saxlayanda buraxana qədər əyildi.
    - Qaçıb tullananda havada irəli sürət 450 qaldı. D basılı olsa da personaj nə yana sürüşdü, nə də döndü.
    - Nişanda kamera 150 sm və 70°-yə keçdi, personaj 90° dönüb kameranın tərəfinə baxdı.
    - Atəş yerdə iz qoydu. Eyni anda açılan ikinci atəş fasiləyə görə alınmadı.
    - Axtarış zamanı açılan atəş axtarışı dayandırdı ("Axtarış dayandı"). Axtarışın özü "Search" 4,7 m səsi verdi.

    Sahib Play ilə yoxladı. Havada qalmanı bir az qısaltmağı istədi, o 1,02 s-dən 0,85 s-ə düşdü. Əyilmə animasiyasının yoxluğunu gördü və onu Modul 5-ə saxladı. Qalan hissəni təsdiqlədi.
- [x] `BP_Swarmer` — sadə, sürətli düşmən: oyunçunu görəndə qovur, səs eşidəndə yoxlamağa gedir. Oyunçunun canı və ölüm ekranı da bu tapşırıqda gəldi (D-40).
  - Nəticə (2026-12-20, D-40): ✅ Dəyişən və yeni hissələr:
    - `Lvl_DeadCity_Block01`:
      - `NavMeshBounds_Block01` ("Navigation" qovluğu) bütün 80×60 m məhəlləni örtür. AI yolu onun üzərində tapır.
      - `Temp_Swarmers` qovluğunda 4 müvəqqəti Swarmer var idi (`Temp_Swarmer_1…4`), başlanğıcdan 20–31 m şərqdə. Nexorat tapşırığında silindilər (D-41).
    - Materiallar: `M_AlienCarapace` (tünd, bir az parlaq qabıq) və `M_AlienGlow` (narıncı parıltı).
    - `BP_Swarmer` (Character):
      - Kapsul 28×28 sm-dir və `Visibility` kanalını bloklayır ki, güllə dəysin.
      - Görünüş `Visual` altında 15 sadə formadır: qarın, döş, baş, 2 göz, 2 parıltı, 2 çənə, 6 ayaq. Heç biri toqquşmur. D-75 ilə bunların yerinə 3D model (`Mesh`) gəlib.
      - `Health` 10. `Any Damage` canı azaldır. 0-da `bDead` olur, AI ayrılır, hərəkət dayanır, gövdə arxası üstə çevrilir və `CorpseTime` 4 s sonra silinir.
      - `Lunge` dişləmə anında `Visual`-ı (D-75 ilə `Mesh`-i) 0,22 s ərzində 14 sm irəli atıb qaytarır.
      - AI: `AIC_Swarmer`, `Auto Possess AI` = Placed in World or Spawned. Nexorat-ın buraxacağı Swarmer-lər də AI ilə gələcək.
      - RVO avoidance açıqdır ki, sürü bir-birinə ilişməsin.
    - `AIC_Swarmer` (AIController):
      - `Perception` komponentində yalnız eşitmə var (`HearingRange` 30 m).
      - Görmə `CanSeeTarget` funksiyasındadır: məsafə `SightRange` 860 sm (əyiləndə ×0,65) və `Line Of Sight To`.
      - Səsin radiusu Loudness-dən bərpa olunur: R = Strength × 3000. Divar arxasından gələn səs radiusun 60%-indən (`WallMuffleStart`) uzaqdırsa nəzərə alınmır. Gediləcək yer səs nöqtəsindən ±1,5 m təsadüfi sürüşür (`NoiseScatter`).
      - `State`: 0 gəzir, 1 səsi və ya son gördüyü yeri yoxlayır, 2 qovur, 3 itirdiyi yerdə axtarır. `Think` hər 0,2 s işləyir.
      - Sürətlər: `WanderSpeed` 250, `InvestigateSpeed` 500, `ChaseSpeed` 620.
      - Hücum: `AttackRange` 110 sm (hündürlük fərqi 1,5 m-dən az olmalıdır), `AttackDamage` 4, `AttackDelay` 0,55 s. `Think` 0,2 s-dən bir işlədiyi üçün dişləmələr arası real fasilə ~0,6 s-dir.
      - Axtarış 2–4 s çəkir, sonra Swarmer 6 m radiusda gəzir və aralarda 1,5–4 s dayanır.
    - `BP_ThirdPersonCharacter`, `Health` kateqoriyası:
      - `MaxHealth` 100, `Health`, `bDead`, `DeathScreenDelay` 1,5 s.
      - `Any Damage` canı azaldır, HUD-u yeniləyir və axtarışı dayandırır. 0-da input bağlanır, kapsul toqquşmanı söndürür, mesh ragdoll olur və 1,5 s sonra `ShowDeath` çağırılır.
      - `MakeNoiseAt` indi Loudness = Radius / `HearingReference` (3000) göndərir, ona görə səs öz radiusu qədər eşidilir.
    - `WBP_HUD`:
      - Sol aşağıda `HealthPanel`: "Can 100" yazısı və yaşıl zolaq. `HealthLowAt` 35-dən aşağı zolaq qırmızı olur.
      - Tam ekran `DamageFlash` zərbədə qırmızı yanır və təxminən 1 s-də söner.
      - Yeni funksiyalar: `SetHealth`, `FlashDamage`, `ShowLoss`, `ShowDeath`. `ShowMIA` və `ShowDeath` eyni `ShowLoss`-u işlədir. Əşya siyahısındakı köhnə "\n" xətası düzəldi.

    Claude PIE-də yoxladı:
    - Sakit vaxt Swarmer-lər 2,5 m/s ilə gəzir.
    - Əyilmiş oyunçunu 7 m-dən görmədi. Oyunçu qalxanda onu gördü və 6,2 m/s ilə qovdu.
    - Yeriş səsini (3 m) yalnız 2,4 m-dəki Swarmer eşitdi. Atəş səsini (20 m) 20 m-dən yaxındakılar eşidib gəldi, 22 m-dəki eşitmədi.
    - 15 m-dən açıq yerdəki atəşi eşitdi, eyni məsafədə divar arxasındakını eşitmədi.
    - Oyunçunu itirəndə son gördüyü yerə getdi, ~4 s axtardı və sakitləşdi.
    - Dişləmə: 5,6 s-də 36 can (9 dişləmə). Tək Swarmer oyunçunu təxminən 15 s-də öldürür.
    - Oyunçudan atılan güllə Swarmer-ə dəydi və 20 zərər onu bir dəfəyə öldürdü. Cəsəd 4 s sonra yox oldu.
    - Can 0-da personaj yıxıldı və ÖLDÜN ekranı açıldı. Swarmer-lər ölü oyunçunu daha qovmadı.
    - HUD: iki zərbədən sonra "Can 52" və zolaq 52%. Qırmızı yanıb-sönmə zərbələrlə gücləndi və 1 s-də söndü.
    - Dişləmə zamanı gövdə 14 sm irəli atılıb qayıdır.
    - MIA ekranı əşyaları ayrı sətirlərdə yazır.

    Sahib Play ilə yoxladı və təsdiqlədi. Claude-un əlavələrini də (qırmızı yanıb-sönmə, qırmızı zolaq, yıxılma, irəli atılma) qəbul etdi.
- [x] `BP_Nexorat` (əvvəl `BP_Caller`) — səsi eşidir, səs gələn yerə gedir və dəstək çağırır: Swarmer-ləri öz kisələrindən buraxır. Davranışı sahib öz sözləri ilə verdi (D-41). Swarmer-in gördüyü oyunçunu buraxmaması da bu tapşırıqda gəldi (D-42).
  - Nəticə (2026-12-24, D-41, D-42): ✅ Dəyişən və yeni hissələr:
    - `Lvl_DeadCity_Block01`:
      - `Nexorat_01` ("Aliens" qovluğu) anbar ilə Laboratoriya arasındakı dar keçidin küçəyə açılan ağzında durur, üzü küçəyə tərəf.
      - `Temp_Swarmers` qovluğu və 4 müvəqqəti Swarmer silindi. İndi bütün Swarmer-lər Nexorat-dan gəlir.
    - `BP_Nexorat` (Character):
      - Kapsulun radiusu 45 sm, yarı hündürlüyü 110 sm-dir (boy təxminən 2,2 m). Swarmer kimi `Visibility` və `Camera` kanallarını bloklayır ki, güllə dəysin.
      - Görünüş `Visual` altında 20 sadə formadır: gövdə, baş, iki radar qulaq, 5 narıncı kisə və s. Heç biri toqquşmur.
      - `Health` 150 (D-72 ilə 600). `SacCapacity` 20, `SwarmersLeft` kisələrdə qalan Swarmer sayıdır. `UpdateSacs` kisələrin parıltısını bu saya görə dəyişir: hər kisə 4 Swarmer-dir.
      - `Any Damage` canı azaldır. 0-da AI ayrılır, toqquşma söner, gövdə yan üstə yıxılır, kisələr söner və cəsəd yerdə qalır. Sağ qalanda beyinə `TookHit` ilə atəş açanı bildirir.
      - `Lunge` zərbə anında gövdəni irəli atıb qaytarır.
    - `AIC_Nexorat` (AIController):
      - `Perception` komponentində yalnız eşitmə var. Səsin radiusu Swarmer-dəki kimi bərpa olunur və `HearingMultiplier` 1,25-ə vurulur (D-72 ilə hər səsin öz məsafəsi var, `HearingMultiplier` silinib). Divar arxasındakı səs radiusun 60%-indən (`WallMuffleStart`) uzaqdırsa eşidilmir.
      - `BP_ThirdPersonCharacter`-in `MakeNoiseAt`-ində `MaxRange` indi `HearingReference` × 1,25-dir (37,5 m), ki Nexorat səsi daha uzaqdan eşidə bilsin. Swarmer-lər yenə səsi öz radiusu qədər eşidir.
      - `Think` saniyədə 5 dəfə işləyir. `Mode`: 0 gəzir, 1 səsə gedir, 2 qaçır, 3 küncə sıxılıb vuruşur, 4 güllədən gizlənir.
      - Atış dövrü (`Cycle`): 0 hazırdır, 1 ikinci atışı gözləyir, 2 kisələr dolur. Səs `ThrowDistance` 16 m-dən yaxın olanda `BeginThrowCycle` ilk `VolleySize` 10 Swarmer-i atır, `SecondVolleyDelay` 5 s sonra qalan 10-u. Səsə yol yoxdursa və səs `MaxThrowDistance` 26 m-dən yaxındırsa, olduğu yerdən atır.
      - `ThrowOne` Swarmer-i kisədən qövs boyu hədəfin `ThrowSpread` 4,5 m-lik yaxınlığına atır. Swarmer-lər 0,12 s aralıqla bir-bir çıxır.
      - Kisələr son Swarmer çıxandan yarım saniyə sonra `RefillTime` 20 s ərzində dolur. Bu vaxt Nexorat səslərə fikir vermir. Dolandan sonra köhnə səsi unudur və yalnız yeni səsdə atır.
      - Qaçış: `IsThreatened` oyunçunu `FleeDistance` 10 m-dən yaxında və görünəndə təhlükə sayır, qaçış başlayandan sonra `FleeReleaseDistance` 14 m-ə qədər. `FleeFromTarget` düz geriyə və 40°, 80° yanlara 8 m-lik yol yoxlayır, hər istiqamətə iki dəfə (cəmi 10 cəhd).
      - Vuruş: yol tapmayanda `CorneredTime` 3 s küncə sıxılmış sayılır, oyunçu `CaughtDistance` 3 m-dən yaxındırsa da vuruşur. `FightTarget` `AttackRange` 2,3 m-dən hər `AttackDelay` 1,2 s-də `AttackDamage` 25 zərər vurur.
      - Gizlənmə (sahibin Play-dən sonrakı istəyi): güllə dəyəndə `BP_Nexorat` `TookHit` çağırır. Güllə dəyməsə də atəş səsi gələndə oyunçunun nişan xəttinin Nexorat-a `NearMissDistance` 3 m-dən yaxın keçdiyi yoxlanır. `TookHit` atəş açanın yerini `HideFrom`-a yazır və `HideUntil`-i son güllədən `HideTime` 8 s sonraya qoyur.
      - `FindCover` gizli yeri əvvəl 4 m, sonra 9 m, sonra 15 m uzaqlıqda axtarır, hər məsafədə 7 istiqamətdə: düz geri, sonra 50°, 100°, 150° sağa və sola. Yer atəş açandan ən azı 8 m uzaq olmalı, ora yol 25 m-dən (`CoverMaxPath`) uzun olmamalıdır.
      - `IsHiddenAt` atəş açanın gözündən həmin yerdəki Nexorat-ın başına xətt çəkir: xətt divara və ya binaya dəyirsə, yer gizlidir. Swarmer-lər və oyunçu örtük sayılmır.
      - Oyunçu Nexorat-ı hələ görürsə, 1,5 s-dən bir yeni yer axtarır. Gizli yer tapmayanda heç olmasa oyunçudan uzaqlaşır. Gizlənmə bitəndə olduğu yerdə sakitləşir və atəş səsini unudur.
      - Sürətlər: `WanderSpeed` 180, `ApproachSpeed` 400, `FleeSpeed` 520 sm/s. Sakit vaxt evinin ətrafında gəzir, arada 2–5 s dayanıb dinləyir.
    - `AIC_Swarmer`:
      - Yeni `SendTo`: Nexorat atanda Swarmer yerə düşməyi gözləyir (`bPendingMove`), sonra hədəf nöqtəsinə qaçır. Havada ikən `Think` onu idarə etmir.
      - Yeni `CanChaseTarget` (D-42): oyunçu sağdırsa və raid bitməyibsə, bir dəfə görən Swarmer qovmağa davam edir. Məsafə və divar onu dayandırmır.
    - Behavior Tree istifadə olunmadı: Swarmer-də olduğu kimi bütün məntiq AI Controller-in Blueprint-indədir (`Think`).

    Claude PIE-də yoxladı:
    - Nexorat səsi Swarmer-dən 1,25 dəfə uzaqdan eşitdi, Swarmer-lər isə yenə öz radiusu qədər.
    - 10 + 10 atış 5 s aralıqla getdi. Kisələrin parıltısı Swarmer sayı ilə birlikdə söndü, kisələr 20 s-də boşdan tam doldu.
    - Kisələr dolarkən və dolandan sonra səs olmayanda Nexorat Swarmer atmadı.
    - Qaçış 7 cəhddən 7-də alındı.
    - Anbarın küncündə sıxışdırılanda hücum etdi: təxminən 1,2 s-dən bir 25 zərər.
    - 8-ci güllədən sonra öldü (can -10): AI ayrıldı, toqquşma söndü, gövdə yan üstə yıxıldı, kisələr söndü, cəsəd qaldı.
    - 32 m-dən güllə dəydi (atəşi o məsafədən eşitmir): 2 s-də 9 m qaçıb Laboratoriyaya girdi və oyunçu onu görmədi. 8 s sonra sakitləşdi, can 150 → 130.
    - 19,5 m-dən 2,5 m yana atəş: güllə dəymədi, can dəyişmədi, amma Nexorat gizləndi: dar keçiddən Laboratoriyaya qaçdı.
    - 12 m-dən atəş: əvvəl qaçdı, sonra gizləndi və gizlənərkən 10 Swarmer-i oyunçuya atdı. 10-dan 9-u oyunçunu görüb qovdu.
    - Oyunçu 35 m uzağa köçürüldü: həmin 9 Swarmer 8 s ərzində qovmağı dayandırmadı və 5–6 s-də çatıb dişlədi.
    - İkinci atış köhnə səs yerinə düşdü. Oradakı Swarmer-lər oyunçunu görmədi, axtarıb sakitləşdi.
    - DSL-in hissə-hissə yazılması qeydləri (`;`) silirdi. Hər iki Blueprint bütöv yenidən yazıldı və bütün qeydlər yerindədir: `AIC_Nexorat`-da 36, `BP_Nexorat`-da 6.

    Sahib Play ilə yoxladı və iki dəyişiklik istədi: uzaqdan atəş açanda Nexorat heç bir reaksiya vermirdi, amma qaçıb gizlənməli idi; Swarmer-lər müəyyən məsafədən sonra izləməyi dayandırırdı, amma daim izləməli idi. Claude ikisini də qurub yoxladı, sahib təsdiqlədi. Claude-un əlavələrini də qəbul etdi (1,25 qat eşitmə, kisələrin parıltısı, yerdə qalan cəsəd). Divarda və tavanda gəzmək sonraya saxlanıldı.
- [x] Təhlükə göstəricisi və EASY → NORMAL → HARD dalğaları; HARD-da 2 mini-boss (D-19, D-43; D-74 ilə hələlik bağlıdır).
  - Gedişat (2026-12-27, D-43): göstərici, azalma, kisələrin rəngi, kənar nöqtələr və çağırış qurulub. Mini-boss (D-53) və normal canlı KLYRVAX (D-54) 2026-12-28-də təsdiqlənib, nəticələri aşağıdadır.
    - `Lvl_DeadCity_Block01`: "Aliens/Entries" qovluğunda 9 kənar nöqtə (`TargetPoint`, tag `AlienEntry`):

      | Nöqtə | Location (X, Y) |
      |---|---|
      | `AlienEntry_W` | -3800, 0 |
      | `AlienEntry_SW` | -3700, -2600 |
      | `AlienEntry_S_A` | -1500, -2800 |
      | `AlienEntry_S_D` | 2000, -2800 |
      | `AlienEntry_E` | 3850, -300 |
      | `AlienEntry_E_C` | 3800, 1450 |
      | `AlienEntry_N_C` | 2550, 2850 |
      | `AlienEntry_N_B` | 250, 2800 |
      | `AlienEntry_NW` | -3700, 2600 |
    - `AIC_Nexorat`, `Threat` kateqoriyası:
      - `HearThreat` eşidilən səsin tag-ına görə `Threat`-i artırır: `ThreatShot` 0,8, `ThreatSprint` 0,3, `ThreatSearch` 0,3, `ThreatWalk` 0,1, `ThreatSneak` 0,02. Kisələr dolarkən də işləyir.
      - `Tick` son səsdən `ThreatDecayDelay` 10 s keçəndən sonra `Threat`-i saniyədə `ThreatDecayRate` 1 azaldır.
      - `UpdateStage` mərhələni hesablayır (`ThreatNormalAt` 34, `ThreatHardAt` 67) və dəyişəndə `BP_Nexorat`-ın `ShowStage`-ini çağırır.
      - `CallReinforcements` ikinci atışın yerinə işləyir. `NormalWaveClass` × `NormalWaveCount` 3 və ya `HardWaveClass` × `HardWaveCount` 2 canlı yaradır. Sinif boşdursa (indi ikisi də boşdur), ikinci 10 Swarmer atılır.
      - `FindEntryPoint` kənar nöqtə seçir: kameradan görünməyən, oyunçudan ən azı `MinEntryDistance` 18 m uzaq və səsə yaxın. Bir az təsadüf var ki, hər dəfə eyni yerdən gəlməsinlər.
      - `SwarmerRoom` `MaxSwarmers` 30 həddinə qədər neçə yer qaldığını verir. `StartVolley` ondan çox atmır.
      - `RefillFrom`: kisələr boşdan yox, içində qalan saydan dolur. Kənardan çağırışda 10 Swarmer kisədə qalır.
      - Yeni canlılar qurulanda: `CallReinforcements` gələn canlını `AIC_Swarmer`-in `SendTo`-su ilə səsə göndərir. Canlının beyni `AIC_Swarmer`-dən törəməsə, bu hissə ona uyğunlaşdırılmalıdır.
    - `BP_Nexorat`: `ShowStage` 5 kisənin materialını `StageMaterials`-dan qoyur: `M_AlienGlow` (sarı görünür), `M_AlienGlow_Normal` (narıncı), `M_AlienGlow_Hard` (qırmızı).

    Claude PIE-də yoxladı:
    - 43 atəşdə göstərici 34,4 oldu və NORMAL başladı. 5 adi addım 0,5 əlavə etdi. Oyunçunun beş səs tag-ı göstəricinin gözlədiyi adlarla eynidir.
    - Səssizlikdə göstərici 10 s sonra saniyədə 1 azalmağa başladı: 72,5-dən HARD → NORMAL → EASY.
    - 30 həddi işlədi: xəritədə 20 Swarmer olanda Nexorat yalnız 10 atdı, ikinci 10 kisədə qaldı.
    - Kənardan çağırış müvəqqəti canlı (`BP_Swarmer`) ilə yoxlandı, sonra silindi: NORMAL-da 10 Swarmer və kənardan 3, HARD-da ardıcıl dövrlərdə 10 Swarmer və kənardan 2.
    - Oyunçu 8 fərqli yerdə ikən hərəsində 12 dəfə nöqtə seçildi: hamısı gizli idi, ən yaxını 19 m.
    - Nexorat öləndən sonra 40 s ərzində atəş səsi yeni dalğa gətirmədi. Atılmamış 10 Swarmer ləğv olundu, xəritədəki 10-u qaldı.
    - İlk rənglərdə NORMAL EASY-dən seçilmirdi. Üç mərhələ yan-yana qoyulub baxıldı və rənglər dəyişdirildi.
    - Hər iki Blueprint xətasız yığılır, qeydlər yerindədir: `AIC_Nexorat`-da 46, `BP_Nexorat`-da 7.

    Sahib göstəricini və rəngləri təsdiqlədi. Claude-un əlavələrini də (30 həddi, kisələr dolarkən artan göstərici) qəbul etdi.
  - Nəticə, HARD-ın mini-boss-u (2026-12-28, D-53): ✅ Dəyişən və yeni hissələr:
    - `BP_MiniBoss` (yeni): bədən sadə fiqurlardan qurulub, hündürlüyü təxminən 2,5 m-dir ki, 2 m enli qapıdan keçsin.
      - `Health` 800 (güllə 20 vurur, yəni 40 güllə), `SlamRadius` 350 sm, `SlamDamage` 35, öləndən `CorpseTime` 8 s sonra yox olur.
      - `StartSlam` qolları qaldırır, `Strike` yerə vurur və zərəri yoxlayır: məsafə və arada divar.
      - `Core` kürəyindəki işıqdır, zərbəyə hazırlaşanda böyüyür. `Shock` zərbənin çatdığı yeri 0,45 s göstərən dalğadır.
    - `AIC_MiniBoss` (yeni): vəziyyətlər 0 sakit, 1 səsə gedir, 2 qovur, 3 axtarır, 4 yerə vurur. `ChaseSpeed` 360, `SlamDistance` 260 sm, `WindupTime` 0,9 s, `RecoverTime` 1,1 s, `SightRange` 1260 sm.
    - `AIC_Nexorat`: `HardWaveClass` indi `BP_MiniBoss`-dur (D-74 ilə boşdur), `CallReinforcements` onu səs gələn yerə göndərir.
    - Yeni materiallar: `M_MiniBossShell`, `M_MiniBossShock`.
    - `Lvl_Test_Canlilar` (yeni sınaq xəritəsi): əsas xəritənin surətidir, Nexorat yoxdur, canlılar hazır durur. NORMAL və HARD-a çatmadan KLYRVAX-a və mini-boss-a baxmaq üçündür. Əsas xəritə dəyişəndə bu surət öz-özünə yenilənmir.

    Claude PIE-də yoxladı (atəş və hərəkət proqramla verildi):
    - HARD-da çağırış hər dəfə kənardan 2 mini-boss gətirdi və onlar səs gələn yerə getdi. Nexorat sağ olduqca təxminən hər 27 s-dən bir yenisi gəldi, 110 s-də 8 dənə yığıldı (Q-05).
    - Duran oyunçuya hər zərbə 35 zərər vurdu. Qollar qalxanda oyunçu 6 dəfə yeriyib qaçmağa çalışdı: 5-ində zərbə dəymədi, mini-boss-un yanından keçəndə dəydi.
    - Divarın arxasındakı oyunçuya zərbə dəymədi.
    - 40 güllə onu öldürdü. Kursor başında, ayağında və ya çiynində olanda da güllə dəydi, 2,5 m yanında olanda dəymədi.
    - İki mini-boss eyni vaxtda A, B, C və D binalarına qapıdan girib oyunçuya çatdı.
    - Oyunçu öləndə mini-boss-lar zərbəni dayandırdı, son gördükləri yerə baxıb sakitləşməyə başladı. 8 mini-boss və Swarmer-lərlə 60 kadr/s. Jurnalda "Accessed None" xətası yoxdur.

    Sahib Play-dən sonra təsdiqlədi. Rəqəmlər ümumi balansda dəqiqləşəcək.
  - Nəticə, NORMAL-ın canlısı KLYRVAX (qurulub 2026-12-27, təsdiqlənib 2026-12-28, D-54): ✅ Dəyişən və yeni hissələr:
    - `BP_Klyrvax` (yeni): dörd ayaqlı bədən, önə baxan kürək tikanları və qapananda görünən tikanlı kürə, hamısı sadə fiqurlardan (D-69 ilə 3D model).
      - `Health` 80 (4 güllə; D-73 ilə 160), `CurlArmor` 0,25 (qapalı olanda zərərin dörddə biri keçir), `CurlTime` 1,5 s, `BurstRadius` 500 sm, `BurstDamage` 25, `RegrowTime` 3 s.
    - `AIC_Klyrvax` (yeni): vəziyyətlər 0 sakit, 1 səsə gedir, 2 döyüşür, 3 axtarır, 4 qapanıb, 5 tikanları yenidən çıxır. `MinDistance` 800, `PreferredDistance` 1000, `MaxDistance` 1200, `CurlDistance` 400, `RetreatDistance` 900 sm; `ShotDelay` 2 s, `BurstSize` 3, `SpikeDamage` 5; `ChaseSpeed` 560, `BackSpeed` 300 (D-73 ilə 660 və 340), `SightRange` 1400 sm.
    - `BP_KlyrvaxSpike` (yeni): uçan tikan.
    - `AIC_Nexorat`: `NormalWaveClass` `BP_Klyrvax`-dır, `NormalWaveCount` 3. Kənardan gəlməsi D-69 ilə dəyişdi.

    Claude PIE-də yoxladı (hərəkət və zərər proqramla verildi):
    - NORMAL-da ilk 10 Swarmer-dən 5 s sonra kənardan 3 KLYRVAX gəldi.
    - Bir KLYRVAX duran oyunçuya 10 s-də 60 zərər vurdu, yana yeriyən oyunçuya 12 s-də 10. Üçü birlikdə duran oyunçuya 10 s-də 180, yeriyənə 12 s-də 5.
    - Qapalı olanda 20 zərərli güllə 5 vurdu. Partlayış 3,5 m-də 25 zərər vurdu, 6,5 m-də və divarın arxasında heç nə. Partlayışdan sonra sağ qaldı və geri çəkildi.
    - 4 güllə ilə öldü. Başına, gövdəsinə və quyruğuna atılan güllə dəydi. Təxminən 60 kadr/s.

    Sahib Play-dən sonra təsdiqlədi. Görünüşü təxminidir, lazım olsa dəyişəcək.
- [x] Nexorat sağ olduqca dalğalar davam edir, ölən kimi dayanır (D-20, D-43).
  - Nəticə (2026-12-28): ✅ Əsas xəritədə hər iki mərhələ yeni canlılarla yoxlanıb (atəş proqramla verildi):

    | Yoxlama | NORMAL | HARD |
    |---|---|---|
    | Nexorat sağdır | 3 KLYRVAX, 28–30 s-dən bir | 2 mini-boss, 27–28 s-dən bir |
    | Nexorat iki hissənin arasında öldürüldü, 60 s atəş | yeni canlı gəlmədi | yeni canlı gəlmədi |
    | Kisələrdə növbədə olan 6 Swarmer | ləğv olundu | ləğv olundu |
    | Xəritədə qalan güclü canlılar | 9 KLYRVAX qaldı, 8-i döyüşdü | 6 mini-boss, hamısı oyunçunu qovdu |

    - Müşahidə: 9 KLYRVAX bir yerə yığılanda biri 45 s ərzində oyunçunu görmədi. Ehtimal ki, qabaqdakılar onun qarşısını kəsirdi, səbəbi ayrıca yoxlanmayıb. Eyni anda neçə güclü canlı ola biləcəyi seçiləndə (Q-05) yenidən baxılacaq.
- [x] Üstdən bucaqlı kamera (D-44): çiyin kamerası (D-36) ləğv olunur. Kamera personajın üstündən bucaq altında baxır, WASD ilə hərəkət, siçanla nişan. Güllə kursorun olduğu yerə qədər uçur, canlının yanında kiçik radius var (D-46, UE5-də D-71 ilə yoxdur). Oyunçu binaya girəndə dam və ön divarlar açılır (D-52).
  - Sıra: sahib bunu yuxarıdakı iki tapşırıqdan əvvəl etməyi seçdi, ki sonrakı yoxlamalar yeni kamerada aparılsın.
  - Nəticə (2026-12-28, D-52): ✅ Dəyişən və yeni hissələr:
    - `BP_ThirdPersonCharacter`:
      - `CameraBoom`: bucaq 49°, məsafə 3700 sm (D-66 ilə 4500), siçanla fırlanmır, divara dəyəndə yaxınlaşmır. `FollowCamera` görüş bucağı 55°. Ekranın yuxarısı xəritədə −Y, sağı +X tərəfdir.
      - `UpdateAim` hər kadr kursorun altındakı nöqtəni tapır, `AimFromRay` nişanı canlıya və ya yerə qoyur. `AimAssist` 30 sm: kursor canlıya bu qədər yaxındırsa da nişan ona keçir. Bağlı damın altında görünməyən canlıya nişan keçmir. D-71 ilə `AimAssist` silinib və nişan kursorun altındakı səthdir.
      - `Shoot`: güllə nişan nöqtəsindən ən çox `AimReach` 50 sm o yana uçur, ən uzağı `ShotRange` 24 m-dir (D-68 ilə 100 m). Yolda divar və ya canlı varsa, ona dəyir. Alçaq Swarmer-lərə də dəyir.
      - Personaj kursora baxır, `Shift` ilə qaçanda getdiyi tərəfə.
      - Sağ siçan basılı olanda məsafə 3700 → 3000 sm (`AimArmLength`) yumşaq keçir və qaçmaq olmur.
      - Kamera kursor tərəfə sürüşür: məsafənin 28%-i qədər (`LookAhead`), ən çoxu 2,2 m (`LookAheadMax`).
      - Silindi: çiyin dəyişmə (`X`), siçanla kamera fırlatmaq və ekranın ortasına nişan.
    - `BP_ThirdPersonPlayerController`: siçan kursoru görünür.
    - `WBP_HUD`: `Crosshair` indi canlının üstündə görünən narıncı künc işarələridir (`SetAimMark`, D-71 ilə işlənmir). Boş yerdə yalnız kursor görünür.
    - `BP_BuildingReveal` (yeni, hər binada bir dənə, `Bldg_A_Reveal`…`Bldg_D_Reveal`): binanın görünüşünü seçir. 0 adi, 1 yarışəffaf (bina oyunçunu və ya onun kameraya tərəf 7 m-lik yaxınını örtür), 2 açıq (oyunçu içəridədir). Toqquşma, Nav Mesh və yadplanetlilərin görməsi dəyişmir.
    - `Lvl_DeadCity_Block01`: divarların yerini göstərən 18 alçaq hissə (`..._Stub`, 60 sm) və yeni sadə materiallar: `M_Greybox_Ground`, `M_Greybox_Building`, `M_Greybox_SeeThrough`.
    - `AIC_Nexorat`: yaxından keçən güllə indi onun əsl yoluna görə ölçülür (`ShotStart`–`ShotEnd`). `FindEntryPoint` ekranda görünən kənar nöqtəni seçmir.

    Claude PIE-də yoxladı (düymələr və kursor proqramla verildi):
    - W, A, S, D ekranda düzgün tərəfə aparır. Yeriş 4,5 m/s, qaçış 7 m/s.
    - 5 m qabağa, yerə atəş: eyni xətdə 13,5 m-də duran Nexorat-a dəymədi. Kursor onun üstündə olanda dəydi (150 → 130). 2,5 m yanına atəşdə can dəyişmədi, amma o gizləndi.
    - Swarmer bir güllə ilə öldü. Divar gülləni saxladı.
    - Bağlı damın altındakı Nexorat-a nişan keçmədi, oyunçu da içəridə olanda keçdi.
    - Dörd binanın dördü də içəri girəndə açıldı. A binasına qapıdan girib qutu axtarmaq işlədi.
    - Oyunçu 8 fərqli yerdə ikən kənar nöqtə 96 dəfə seçildi: heç biri ekranda deyildi, hamısı 28 m-dən uzaq idi.
    - Ölüm ekranında nişan işarəsi gizlənir. Sakit anda 59 kadr/s. Jurnalda "Accessed None" xətası yoxdur.

    Sahib: "başlanğıc üçün yaxşıdı, xırda düzəlişləri sonra edərik". Kameranın bucağı və məsafəsi xəritə dizaynından sonra seçiləcək (D-50); məsafə D-66 ilə seçildi.
- [x] İdarəetmə: baxış, nişan və hərəkət (D-56). Siçan sərbəst olanda yalnız baş dönür, sol klik sinədən, sağ klik dəqiq atəşdir, WASD ilə dönüş yumşaqdır.
  - Nəticə (2026-12-29 və 2026-12-30): ✅ Dəyişən və yeni hissələr:
    - `BP_ThirdPersonCharacter`:
      - `UpdateLook` (yeni): baş kursora dönür, bədənə görə ən çox `LookMaxAngle` 90°. Görüş (D-55) başın istiqamətini izləyir.
      - `UpdateBody` (yeni): bədəni yumşaq döndərir. `GroundTurnRate` 420°/s (əvvəl 900), `TurnEase` 7, nişanda `AimTurnRate` 720 və `AimTurnEase` 12. Mühərrikin öz sərt dönməsi bağlıdır. Dönəndə yol bədəndən ən çox `TurnLead` 30° qabaqda gedir, tam arxaya dönəndə sürət `TurnSlow` 35%-ə qədər düşür.
      - Sürətlər: `WalkSpeed` 350 (əvvəl 450), `GunUpSpeed` 250 (sinədən), `AimSpeed` 170 (dəqiq nişan), `SprintSpeed` 700, `CrouchSpeed` 250. Sürətin yığılması `MoveAccel` 1200, azalması `MoveBrake` 1100 sm/s².
      - Nişan: `GunUpTime` 5 s, `HipSpread` 6°, `AimSpread` 0,5° (D-67 ilə 1,5°, əyiləndə 0°), `ShotTurnAngle` 20° (bədən nişana bu qədər yaxınlaşanda atəş çıxır).
      - Silindi: sağ siçanla kameranın yaxınlaşması (`AimArmLength`).
      - Müvəqqəti silah modeli: Epic-in şablon tüfəngi, sağ ələ bağlıdır.
    - `ABP_Unarmed`: başın dönməsi, sinə səviyyəsində duruş, dönəndə addımlayan ayaqlar və gövdənin yüngül əyilməsi, əyilmə animasiyaları (Modul 5).
    - `IMC_Default`: `IA_Crouch` indi həm Left Ctrl, həm də C-dir.

    Claude PIE-də yoxladı (hərəkət proqramla, Ctrl isə əsl düymə basılışı ilə verildi):
    - Baş hər iki tərəfə 90°-də dayandı. Sol klikdən sonra silah 5,02 s-də endi. Sağ klikdə kameranın məsafəsi dəyişmədi.
    - İsabət, dəyən güllə / atılan güllə:

      | Hədəf | Sinədən | Dəqiq nişan |
      |---|---|---|
      | KLYRVAX, 10 m | 16 / 23 | 24 / 24 |
      | KLYRVAX, 16 m | 5 / 24 | 24 / 24 |

    - 90° dönüş 0,33 s, tam arxaya dönüş 0,55 s çəkdi. Arxadakı hədəfə atəş təxminən 0,26 s-dən sonra çıxdı.
    - Sürətlər: adi 350, qaçış 700, sinədən 250, dəqiq nişan 170, əyilmiş 250, əyilmiş dəqiq nişan 121 sm/s.
    - Ctrl ilə W, A, S, D-nin dördü də işlədi. Qısa basış əyilməni saxladı, ikinci basış qaldırdı, Shift də qaldırdı. Havada bədən dönmədi.
    - Jurnalda Blueprint xətası yoxdur, 60 kadr/s.
    - Yoxlanmadı: yeni sürətlərlə canlılara qarşı döyüş. Mini-boss (360) indi adi sürətdən tezdir.

    Sahib: "ilkin mərhələ üçün pis deyil", xırda animasiya düzəlişləri sonraya qaldı (D-63 ilə görüldü, Modul 5).
- [x] Kameranın hündürlüyü, scroll və açıq görünüş (2027-01-01, D-66). Sahib Play-də oynayıb təsdiqlədi.
  - `BP_ThirdPersonCharacter` → `Kamera`: `CamFar` 4500 (əvvəl 3700), `CamNear` 2100, `ZoomStep` 400, `ZoomSpeed` 8. Yeni düymə: `IA_Zoom` (siçanın təkəri). `CamFar` yenə artırılsa, xəritədə ot və xırda zibilin görünmə məsafəsi də eyni nisbətdə artmalıdır, yoxsa onlar ekranın künclərində itir.
  - **Material Parameter Collection** bir neçə materialın birlikdə oxuduğu ədədlər siyahısıdır. `MPC_Kamera` personajın yerini saxlayır, `BP_ThirdPersonCharacter` onu hər kadr yeniləyir. Materiallar hansı nöqtənin kameranın qabağında olduğunu buradan hesablayır. Editorda oyun işləmirsə, obyektlər bütöv görünür.
  - Şəffaflaşan materiallar: `Content/Afterfall_City/Materials/Seyrek` (16 əsas, 51 nüsxə). Onlar `Lvl_DeadCity_V2`-də 172 obyektə və quru ağaclara verilib. Modellər və paketlərin öz materialları dəyişməyib. Canlı ağacların dörd materialı da eyni qayda ilə işləyir.
  - **Qayda:** xəritəyə təxminən 2 m-dən hündür yeni obyekt qoyulanda ona `Seyrek` qovluğundan material verilməlidir, yoxsa kameranın qabağını kəsəcək.
  - `BP_BuildingReveal`: kamera hündürlüyünün `TallShare` 30%-indən hündür bina üçün oyunçudan kameraya tərəf 15 nöqtə də yoxlanır (`ScreenStep` 0,22). Bina maneə olmayandan yarım saniyə sonra bütöv görünür ki, sərhəddə yanıb-sönməsin.
  - Loot pəncərəsi: Ctrl + sol klik (`IA_Fire`, `WBP_Loot`). Öz-özünə atəşin səbəbi: pəncərədəki hər klik həm də atəşi növbəyə qoyurdu. Atəşin növbəsi indi ayrıca `StartShot` funksiyasındadır.
  - Claude yoxladı (`Lvl_DeadCity_V2`): xəritədə 16 052 nöqtədən təxminən 20-də görüşü nəsə kəsir (əsasən 1,4 m-lik saman tayları və kənardakı yamaclar); su qülləsi, çarx, dirəklər, körpülər və hündür binalar PIE-də şəkillə; 3 loot yerində əsl Ctrl ilə götürmək və geri qoymaq işləyir, öz-özünə atəş yoxdur; kadr vaxtı dəyişməyib (küçədə 16,6, meşədə 20,3 ms). Bir sınaqda loot pəncərəsi açılmadı, sonrakı yoxlamalarda təkrarlanmadı, səbəbi bilinmir. Yoxlanmayıb: canlılarla döyüş və `Lvl_DeadCity_Block01`.
- [x] Silah: full auto, güllə sayı, reload, güllə izi və dinamik nişangah (2027-01-01, D-67). Sahib ilk variantdan sonra üç düzəliş istədi, sonra təsdiqlədi.
  - **Data Table** hər sətri bir şeyi təsvir edən cədvəldir. Silahların bütün rəqəmləri `Content/Afterfall_Data/DT_Weapons`-dadır: hər silah bir sətirdir, yeni silah üçün yeni sətir əlavə olunur. İndi `Rifle` işləyir, `Pistol` isə yalnız hazır sətirdir.
  - `BP_ThirdPersonCharacter` → `Silah`: `UpdateGun` səpələnməni hesablayır, `FireBullet` atəş açır, `StartReload` reload-u başladır. Yeni düymələr: R (reload) və B (rejim). `AmmoPerBox` 30, `CrouchSpread` 0,6, `MoveSpread` 4°, `MoveSpreadAim` 1,2°, `BloomMax` 4°, `BurstGrace` 1,8°.
  - Reload animasiyası Epic-in `MM_Rifle_Reload`-udur: yalnız gövdə və əllər oynayır, ayaqlar öz hərəkətində qalır (`ABP_Unarmed`).
  - `BP_Tracer` qısa izi və lülə alovunu, `BP_ImpactMark` qığılcım, toz və deşiyi göstərir. Materiallar: `M_Tracer`, `M_MuzzleFlash`, `M_Sparks`, `M_Dust`, `M_BulletHole`, `M_UI_Reticle`.
  - Örtük: silah 140 sm hündürlükdədir, maşınların çoxunun görünməz qutusu isə 110–130 sm-dir, ona görə güllə üstündən keçirdi. `CheckCover` indi 75 sm hündürlükdə ikinci yoxlama edir (`CoverHeight`), yerin meylini `FindMiddle` izləyir. `OverHeight` 105 və `CoverNear` 170 sm: bundan alçaq və yaxın örtüyün üstündən ayaqüstə atəş açmaq olur.
  - Claude PIE-də yoxladı (`Lvl_DeadCity_V2`): yolu maşından keçən 120 güllənin 120-si maşında dayandı, yamacda da; açıqdakı Nexorat-a 3 atəşdən 3-ü dəydi, maşın hündürlüyündə qutunun arxasındakına heç biri; 90 sm-lik blok qaydası; loot pəncərəsində nişangah gizlənir; full auto-da kadr vaxtı 17,3 ms. Yoxlanmayıb: çox canlı ilə uzun döyüş və son ekranlar.
- [x] Silah: sprintdə reload və nişangaha qədər uçan güllə (2027-01-01, D-68). Sahib oynadı və təsdiqlədi.
  - `BP_ThirdPersonCharacter` → `Silah`: `SprintReloadScale` 1,5 reload-un sprintdə neçə dəfə uzun çəkdiyini, `SprintReloadSpeed` 600 isə həmin vaxtın sürətini verir. `ReloadStep` reload-un hansı hissəsinin keçdiyini (`ReloadPart`) hər kadr toplayır, ona görə sprint ortada başlayıb bitəndə də reload davam edir.
  - `ABP_Unarmed`: `ReloadRun` adi reload-dan sprintdəkinə yumşaq keçir. Sprintdə gövdə və ayaqlar qaçışda qalır, `MM_Rifle_Reload` yalnız qollarda oynayır.
  - `DT_Weapons` → `Range` hər iki silahda 10000 sm-dir. `FireBullet` heç nəyə dəyməyən gülləni ən azı nişangahın məsafəsinə (`AimDist`) qədər aparır.
  - Claude PIE-də skriptlə yoxladı (`Lvl_DeadCity_V2`): reload dayananda və adi qaçışda 2,2 s, sprintdə 3,3 s, sürət 700 → 600 → 700 sm/san; 3 Swarmer qovanda daraq tam doldu. Xəritənin 4 yerində ekran boyu 384 atəşdən 94-ü maneəyə dəydi, qalan 290-ının hamısı nişangaha çatdı; 32 m-dəki Nexorat-a 6 güllədən 5-i dəydi. Yoxlanmayıb: axtarışın reload-u kəsməsi bu dəyişiklikdən sonra və çox canlı ilə uzun döyüş.
- [x] Nişan: kilidsiz, aşağı və yuxarı eyni (2027-01-02, D-71). Sahib təsdiqlədi.
  - `BP_ThirdPersonCharacter` → `AimFromRay` kursorun altında görünən ilk səthi tapır (`FindSurface`, `IsSolidForAim`, `TakeSurface`). Canlıya yaxınlaşanda nişan ora keçmir, `AimAssist` silinib.
  - Gülləni iki yol aparır. Divar, dam və əşya üçün `PlanPoint`: lülədən nöqtəyə düz xətt (`bAimExact`). Yer üçün `PlanGround`: güllə yamac boyu sinə hündürlüyündə uçur. `TryStraight` canlı və ya dam `StraightFrom` 120 sm-dən çox yuxarıda və ya aşağıdadırsa və yol açıqdırsa, düz yolu seçir.
  - İki etiket (Actor Tag) var. `Ground`: yer, yol, səki və körpü, 197 obyekt; sərt yamac örtük sayılmır. `AimThrough`: nişan içindən keçir, quru budaqlar və `BP_BuildingReveal`-ın yarışəffaf etdiyi divarlar. Xəritəyə yeni yer, yol və ya körpü qoyulanda ona `Ground` etiketi lazımdır.
  - `AimReach` 50 sm düz uçan gülləyə də aiddir: nişanın arxasındakı uzaq canlı zərər almır, yalnız güllənin izi arxadakı səthdə qalır (D-46).
  - Claude PIE-də yoxladı (`Lvl_DeadCity_V2`, 42 yer, ekranın 54 nöqtəsi): atəş xətti açıq olanda güllə nişangaha çatır, yuxarı divarlarda atəşlərin 95%-i, yoxuş yuxarı 93%-i, enişdə 98%-i, düz yerdə 94%-i. Qalanı əsasən səpələnmə, ağac, qaya və maşındır. Hədəfin 5 m arxasında dayanan canlıya 240 atəşdən heç biri dəymədi. `AimFromRay` 0,06 ms. Yoxlanmayıb: hərəkət edən çox canlı ilə uzun döyüş.
  - Dərs: kamera çox yuxarıdan baxanda "kursorun altındakı yer" çox vaxt binanın arxasındakı yerdir. Nişan üçün yerin hündürlüyünü yox, görünən səthi tapmaq lazımdır.
- [x] KLYRVAX-ın çıxış yeri (2027-01-02, D-69). Sahib oynadı və təsdiqlədi.
  - `AIC_Nexorat` → `CallReinforcements`: NORMAL-da hər KLYRVAX üçün `FindNearPoint` yer seçir, HARD-da əvvəlki `FindEntryPoint` qalır. `TryNearRing` Nexorat-ın ətrafında 12, 21 və 30 m-lik dairələrdə təsadüfi yerlər yoxlayır, `ScoreNearPoint` onları qiymətləndirir: gizli yer ən yaxşısıdır, oyunçunun arxası ehtiyatdır, görünən yer olmaz. Ayarlar: `NearRadius` 1200, `NearMinDistance` 1200 sm, `NearTries` 16.
  - Yeni KLYRVAX görünməz yaranır, oyunçunun görmə qaydası (D-55) onu göstərir.
  - Claude PIE-də yoxladı. `Lvl_DeadCity_Block01`: 420 yerin heç biri görünmürdü; atəşdən sonra 10 Swarmer, 5,3 s sonra divarın arxasında, Nexorat-dan 6–9 m aralıda 3 KLYRVAX çıxdı. `Lvl_DeadCity_V2` (orada bir Nexorat var, D-72): son variantda 135 yerin və ardıcıl 12 çağırışdakı 36 KLYRVAX-ın heç biri çıxanda görünmədi; Nexorat-dan ən çox 30 m, oyunçudan ən azı 12 m. HARD-da mini-boss-lar 30–33 m-dən gəlir, əvvəlki kimi. Yoxlanmayıb: çox canlı ilə uzun döyüş.
  - Dərs: `GetRandomReachablePointInRadius` hər oxunanda yeni nöqtə verir. Nəticəni əvvəl bir dəyişənə yazmaq lazımdır, yoxsa yoxlanan nöqtə ilə işlədilən nöqtə fərqli olur.
- [x] Nexorat: yeni model, çağırış, eşitmə və ilk mərmi qaydası (2027-01-02, D-72). Sahib oynadı və təsdiqlədi.
  - `AIC_Nexorat` → Eşitmə: `HearShot` 15000, `HearSprint` 9000, `HearSearch` 4000, `HearWalk` 2000, `HearSneak` 1000 sm (D-76 ilə 8000, 4500, 2000, 1200, 500). Başqa canlılar əvvəlki kimi eşidir.
  - Çağırış: `Cycle` 3. `BeginCall` Nexorat-ı dayandırıb ayağa qaldırır, `RoarTime` 1,6 s-də, yəni uzun bağırtıda, `CallReinforcements` canlıları yaradır. `HardCallRate` 0,86 HARD-ın səsini və hərəkətini birlikdə ağırlaşdırır.
  - İlk mərmi: `TookHit` bir dəfə gizli yer seçir və ora çatana qədər onu dəyişmir. Əvvəl hər güllə yeni yer seçdirirdi, ona görə Nexorat yerində sağa-sola qaçırdı. `IsHiddenAt` indi baş, gövdə və yanların hamısını yoxlayır.
  - Yeri: `BP_Nexorat` ən yaxın `AlienZone` etiketli nöqtəni evi sayır və `AlienGrowth` etiketli bitkilərə baxır. `Lvl_DeadCity_V2`-də `Canlilar` qovluğu: `Nexorat_01` və 4 zona.
  - `HitBox` silinib: güllə bədənin sümüklərə bağlı formalarına (`PA_Nexorat`, Physics Asset) dəyir, ona görə iki ayaq üstə qalxanda da düzgün vurulur.
  - Claude PIE-də yoxladı (`Lvl_DeadCity_V2`): 30 güllə ilə ölür; nişan alınan 48 atəşdən 48-i dəydi; 7 m/s ilə 21 s demək olar dayanmadan qaçdı; 15 binanın hamısından qapı ilə çıxdı. 50–120 m-dən hər güllə dəyəndə əvvəl 9 sınaqdan 2-də ölürdü və heç vaxt Swarmer atmırdı, indi heç ölmədi, hər dəfə atdı və 1,7 s-də gözdən itdi. İlk Swarmer oyunçuya 13–22 s-də çatır. Örtük olmayan açıq yerdə qaçmağa davam edir. Yoxlanmayıb: əl ilə bütöv döyüş.
- [x] Swarmer və KLYRVAX-ın sürəti, KLYRVAX-ın canı və tikanı (2027-01-02, D-73). Sahib oynadı və təsdiqlədi.
  - `AIC_Swarmer`: `ChaseSpeed` 580, `InvestigateSpeed` 470. `AIC_Klyrvax`: `ChaseSpeed` 660, `InvestigateSpeed` 620, `BackSpeed` 340. `BP_Klyrvax`: `Health` 160.
  - `SM_KlyrvaxSpike` KLYRVAX-ın öz kürəyindən götürülmüş tikandır. `M_KlyrvaxSpike` kökdən uca rəngi açır, işıq vermir.
  - Claude PIE-də yoxladı: sürətlər dəqiqdir; 8 güllə ilə ölür; tikanın zərəri 5, partlayışda 24 tikan; tikan divarda qalır. Sinədən full auto ilə 10 m-dən güllələrin təxminən üçdə biri dəyir, yəni birini öldürmək 25 gülləyə yaxın çəkir. Bu, D-67-nin səpələnməsidir.
- [x] HARD müvəqqəti bağlıdır (2027-01-02, D-74). Sahibin seçimi.
  - `AIC_Nexorat` → `UpdateStage`: HARD yalnız `HardWaveClass` dolu olanda başlayır. İndi boşdur, ona görə mərhələ NORMAL-da qalır. Ora yeni boss yazılan kimi HARD özü açılır.
  - Claude PIE-də yoxladı (`Lvl_DeadCity_V2`, 125 s fasiləsiz full auto): əvvəl NORMAL 7-ci saniyədə başlayıb 14-cüdə HARD-a keçirdi, çağırış isə 38-ci saniyədə idi, ona görə bir KLYRVAX da gəlmirdi. İndi 3 çağırışda 9 KLYRVAX gəldi, hamısı oyunçuya çatdı; birincilər 40-cı saniyədə. Öldürülməsələr, yığılırlar (Q-05). Yoxlanmayıb: boss yazılanda HARD-ın yenidən açılması, çünki boss hələ yoxdur.
  - Dərs: bir canlının "yox olması" onun silinməsi demək deyil. Əvvəl onu çağıran şərtin oyunda nə qədər yaşadığını ölçmək lazımdır.
- [x] Nexorat-ın eşitməsi xəritəyə uyğunlaşdırıldı (2027-01-03, D-76). Sahib təsdiqlədi.
  - `AIC_Nexorat` → Eşitmə: `HearShot` 8000, `HearSprint` 4500, `HearSearch` 2000, `HearWalk` 1200, `HearSneak` 500 sm. Yalnız bu beş rəqəm dəyişib.
  - Claude PIE-də yoxladı (`Lvl_DeadCity_V2`): hər səs sərhədin bir az içindən və çölündən, açıqda və divar arxasında, 18 yoxlamada 0 səhv. Başlanğıc yerindəki atəş (109 m) Nexorat-ı oyatmır. 74 m-dən atəşdə 9 s-yə gəlib Swarmer-ləri atır, gizlənir və 36-cı saniyədə qayıdır. Yoxlanmayıb: divar arxasında əyilmiş addım və əl ilə bütöv döyüş.
  - Dərs: məsafəni rəqəmlə yox, xəritənin üstündə dairə ilə seçmək lazımdır. 150 m kağızda adi görünürdü, xəritədə isə onun 42%-i imiş.

**Hazırdır, əgər:** atəş açanda raid hiss olunacaq dərəcədə təhlükəli olur, Nexorat-ı tapıb öldürəndə isə sakitləşir.

---

## Modul 3-dən sonra — prototipdə saxlanılan mexanikalar (D-51)

Sahib bu üç mexanikanı 2D prototipdə oynayıb saxladı (D-49). Binaların açılması artıq Modul 3-də qurulub (D-52), baxış konusunun və qaranlığın yerinə isə UE5-də D-55 qaydası qurulub. Onlar Modul 3 bitəndən sonra gəlir ki, əvvəlcə sandbox oynanabilən olsun (D-50). Sıra **[Təklif]**-dir: əvvəlcə ən kiçik iş.

**Öyrən:** təkrarlanan Timer, `Spawn Actor` ilə oyun zamanı yeni obyekt yaratmaq, actor-u göstərib gizlətmək (`Set Actor Hidden In Game`).

**Afterfall tapşırığı** (pillar 1, 2, 3; GDD §6, §9.2, §15):
- [ ] Sirenalı extraction: üçüncü çıxış. Orada gözləyəndə hər saniyə sirena çalır və bu, səs hadisəsi kimi Nexorat-ı oyadır. Modul 2-nin extraction zonası və Modul 3-ün səs hadisələri ilə qurulur.
  - Sahib bunu sonraya saxladı (2026-12-28). Yer və qayda variantları: `OPEN_QUESTIONS.md`, park edilmiş ideyalar.
- [x] Görmə (baxış konusunun yerinə, D-55): personaj üzünün döndüyü tərəfi görür, arxadakı canlılar gizlənir, onları səsdən bilirsən.
  - Nəticə (2026-12-28): ✅ Dəyişən və yeni hissələr:
    - `BP_ThirdPersonCharacter`: `UpdateSight` (hər kadr) və `CanSeeActor` funksiyaları. `SightHalfAngle` 90, `SightEdge` 6, `UnseenLight` 0,6 (arxanın parlaqlığı), `UnseenColor` 0,25 (arxada qalan rəng). Səsi eşidən nöqtə kamerada yox, personajın yerindədir.
    - `M_Sight` və `MPC_Sight` (yeni, `Afterfall_Materials`): kameranın son şəklini arxada sönük və solğun edən material və onun rəqəmləri.
    - `BPC_AlienVoice` (yeni, `Afterfall_Blueprints/Aliens`): dörd canlının hamısında olan səs hissəsi. 8 səs prototipdəndir (`Afterfall_Audio`). Oyunçu ilə canlının arasında divar varsa, səs 55%-ə düşür və boğuqlaşır.

    Claude PIE-də yoxladı (hərəkət proqramla verildi):
    - Dörd istiqamətin hamısında qarşıdakı canlılar göründü, arxadakılar və arxadan toxunan canlı gizli qaldı. Divarın arxasındakı gizləndi, qapıdan görünən göründü. Şərqə qaçanda, kursor qərbdə olsa da, personaj şərqi gördü.
    - Gizli canlılar yaxınlaşdı, KLYRVAX arxadan vurdu. Onun tikanı arxada gizli idi, personajın önünə keçəndə göründü.
    - Soldakı səs solda, sağdakı sağda çıxdı, 30 m-dən zəif gəldi. Divar arxasında səs təxminən iki dəfə zəif idi.
    - Jurnalda xəta yoxdur, 60 kadr/s.

    Arxa əvvəlcə tam qara idi, sahib bunu yorucu saydı. İndiki görünüş üçün Play-dən sonra: "bu mərhələ üçün yaxşıdır".
- [ ] Canlı ekosistem: güclü səslərin yeri yadda qalır, oranın yaxınlığında yeni yuva böyüyür, gəzən canlılar da oraya toplaşır.
  - Sahib bunu da sonraya saxladı (2026-12-28): `OPEN_QUESTIONS.md`, park edilmiş ideyalar.

Rəqəmlər üçün başlanğıc: `prototype/src/config.js` → `sirenExit`, `view.cone`, `ecosystem`.

**Hazırdır, əgər:** sirenalı çıxış yaxın olsa da onu seçmək qorxulu qərardır, arxanı səsdən izləyirsən, atışma olan yerə qayıdanda yadplanetlilər çoxalıb.

---

## Görünüş və yeni xəritə — Dead City v2 (D-57)

Sahib yeni sistemdən əvvəl görünüş və modelləmə ilə işləməyi seçdi (2026-12-28). Xəritə hissə-hissə, onun öz assetləri ilə qurulur.

**Afterfall tapşırığı** (pillar 1 və 3; GDD §15):
- [x] Görünüş nümunəsi: `Lvl_DeadCity_Block01`-də A binası və qarşısındakı küçə xaraba şəhər görünüşündədir (2026-12-28). Yaradılan materiallar və modellər: `Content/Afterfall_City`.
- [x] Dizayn: 400×300 m çay vadisi, 25 bina, 17 yer (2026-12-29). Çıxışların və hadisələrin siyahısı hələ təklifdir (Q-18). Görünüş üçün xəritə: `Afterfall_Concept/Lvl_DeadCity_Concept2`, oynamaq üçün deyil.
- [x] Birinci hissə, qərb tərəf (2026-12-29): `Lvl_DeadCity_V2`, təxminən 100×78 m gəzilən yer.
  - Küçə, Metro girişi və 6 bina: A yaşayış binası, D xaraba ev, B mağaza, F klinika, PO polis, H6 köhnə blok. Ağaclar dizayndakından azdır.
  - Hələ yoxdur: canlılar (loot və Metro çıxışı 2026-12-31-də qoyuldu, D-58, D-60).
  - Mağazanın sınıq vitrinindən içəri girmək olur. Bu, əlavə yol kimi qalıb, sahib istəsə bağlanacaq.
  - Sürət: əsasən 60 kadr/s, GPU 12–14 ms (4 GB video yaddaş). Əsas məhdudiyyət video yaddaşdır, ona görə paketlərin 4096-lıq teksturlarının 1024-lük surətləri işlədilir.
  - Sahib onu bütöv xəritə ilə birlikdə təsdiqlədi (2027-01-01, D-62).
- [x] Qərb tərəfə loot (2026-12-31, D-58): binaların bütün otaqları və maşınların kapotu ilə baqajı, 84 yer (əvvəl 34 idi).
  - `BP_LootItem` indi hər yerdə ayrıca tənzimlənir (Details → `Loot`): `PropMesh` (şkafın və ya əşyanın modeli), iki qapağa qədər `LidMeshA/B`, onların menteşəsi `HingePosA/B` və açılma bucağı `OpenTurnA/B`, `ZoneOffset` və `ZoneRadius` (axtarış zonası), `PromptText` (ipucu, hər yerdə standart "[E] Search", D-59, D-61), `bShowBox`, `bHideWhenTaken`, `OpenTime`. Standart dəyərlərlə o, D-34-dəki köhnə kubdur.
  - `SetOpen` qapağı yumşaq açıb bağlayır. `Tick` yalnız qapaq tərpənəndə işləyir.
  - `BP_ThirdPersonCharacter`: `FindNearbyLoot` zonasında olduğun yerlərdən ən yaxınını seçir və arada divar varsa, onu saymır. `ShowLootPrompt` ipucunu yerin üzərində göstərir (D-59). `StopSearch` axtarışı dayandırıb qapağı bağlayır (hərəkət, zərbə, atəş). Axtarış səsi zonanın yerindən gəlir.
  - Yerlər: maşınlarda 13 (3 növdən 2 maşın, hərəsində kapot və baqaj və ya kuzov, üstəgəl yük maşını), A 8, B 15, D 4, F 13, H6 15, PO 16. Outliner: `Yasayis/Loot`.
  - Maşınların qapaqları modeldən kəsilib ayrıldı (`SM_V2_CarL_*`), əsl modellərə toxunulmayıb. Şkaflar və digər axtarılan mebel (`SM_V2_Loot_*`: tumba, komod, soyuducu, seyf, masa, kassa, piştaxta, metal qutu) müvəqqəti sadə modellərdir. Siyirtmə də qapaq kimi işləyir: menteşəsi 10 m kənardadır, ona görə 1–2° dönmə onu düz çıxarır.
  - Claude PIE-də yoxladı: 84 yerin 84-ü axtarıldı (orta hesabla 17 ms, ən yavaş kadr 21 ms), divarın o tayından ipucu çıxmadı, tərpənəndə qapaq bağlandı. Zərbənin və atəşin axtarışı dayandırması, `Lvl_DeadCity_Block01`-dəki 10 qutu isə ilk 34 yer qoyulanda yoxlanıb.
  - Yük maşını yerində 180° çevrildi: qapıları şimala baxanda oyunçu maşının arxasında görünmürdü. Qalan problem: iki polis dolabı şimala baxır, oyunçu onların arxasında az görünür.
  - **[Təklif]**, hələ seçilməyib: müvəqqəti şkafların yerinə Fab-dan pulsuz paketlər: Post Soviet Furniture – Living Room (Tessermind, CC BY, müəllifin adı yazılmalıdır), Single Animateable Locker (VIS-Games) və First Aid Cabinet (Phoneme Interactive), ikisi də Fab Standard License.
- [x] Qarşılıqlı təsir yazısı əşyanın öz üzərində (2026-12-31, D-59). Sahib təsdiqlədi.
  - `WBP_HUD`: `SetPromptPoint` dünyadakı nöqtəni alır, `PlacePrompt` onu hər kadrda ekrana köçürür (`Project World Location To Widget Position`) və `PromptBox`-u oraya qoyur. Yalnız ipucu görünəndə işləyir (`bPromptOn`).
  - `BP_LootItem`: `PromptPoint` `BeginPlay`-də hesablanır (modelin üstü, maşında qapağın üstü). `PromptOffset` ilə hər yerdə ayrıca sürüşdürmək olur. `BP_ExtractionZone`-un da öz `PromptOffset`-i var.
  - Yeni qarşılıqlı təsir əlavə olunanda əvvəlcə `SetPromptPoint`, sonra `SetPrompt` çağırılmalıdır.
  - Claude PIE-də yoxladı: 84 yerin hamısında "[E] Axtar" (indi "[E] Search", D-61) çıxdı, kamera sürüşəndə yazı nöqtədən 1 pikseldən az ayrıldı. O vaxt yeni xəritədə çıxış olmadığı üçün siqnal yazısı müvəqqəti platforma ilə yoxlanıb, `Lvl_DeadCity_Block01`-in öz çıxışlarında isə hələ yoxlanılmayıb.
- [x] Qərb tərəfə çıxış: Metro (2026-12-31, D-60). Sahib təsdiqlədi.
  - Outliner: `Cixislar/Cixis_Metro` (`BP_ExtractionZone`), otaq və əşyalar `Yasayis/Metro/Cixis`. Zona qapının qabağındakı meydançanı və qapının içini tutur.
  - `BP_ExtractionZone` indi hər çıxışda ayrıca tənzimlənir. Yeni komponentlər: `Door`, `Radio`, `Lamp`. Yeni dəyişənlər: `CallWord`, `WaitWord`, `OpenWord`, `LateWord` (ekran yazıları), `DoorLift` (qapı neçə sm qalxır, 0 olsa qapı yoxdur) və `DoorTime`. Standart dəyərlərlə o, D-35-dəki köhnə platformadır.
  - `Tick` qapını yumşaq qaldırır (`FInterpEaseInOut`), gecikəndə geri endirir. Radionun lampası gözləyəndə yanıb-sönür, qapı açılanda yaşıl olur.
  - Radio, qapı və qapının arxasındakı kiçik otaq sadə modellərdir (`SM_V2_Radio`, `SM_V2_MetroShutter`, `SM_V2_MetroRoom`), çünki paketlərdə radio yox idi. Qalan əşyalar sahibin paketlərindəndir.
  - Claude PIE-də yoxladı: çağırış, gözləmə, qapının açılması və çıxış; gecikib yenidən çağırmaq; gözləyərkən raid vaxtının bitməsi (MIA). Girişə qərbdən və şərqdən gedən yollar açıqdır. Orta kadr 16,7 ms.
  - `Lvl_DeadCity_Block01`-in öz iki çıxışı bu dəyişiklikdən sonra hələ yoxlanılmayıb, yalnız standart ayarlı müvəqqəti platforma yoxlanıb: yazıları və işi əvvəlki kimidir.
- [x] Oyundakı yazılar ingiliscə, lövhələr real (2026-12-31, D-61). Sahib təsdiqlədi (2027-01-01).
  - Dəyişən mətnlər: `WBP_HUD`, `BP_LootItem` (ipucu və 13 əşya adı), `BP_ExtractionZone`, `BP_ThirdPersonCharacter`. Metronun yazıları `Cixis_Metro`-nun öz ayarlarındadır: "Call", "Door opens in", "DOOR OPEN, stay at the door".
  - Lövhələr ayrıca modellərdir (`SM_Sign_*`), hamısı bir teksturdan istifadə edir (`T_City_Signs_D/M`). Yer: `Content/Afterfall_City/Xerite`.
  - Yeni mətn əlavə olunanda dərhal ingiliscə yazılır. Blueprint şərhləri azərbaycanca qalır.
- [x] Xəritənin qalan hissəsi (2026-12-31, D-62): daha 19 bina, yollar, çay və bənd, park, təyyarə qəzası, hərbi baza, yuvalı karxana, ferma, bataqlıq, vağzal. Outliner: `Xerite`.
  - Yer 400×300 m-dir və ayrı-ayrı kvadratlardan ibarətdir (`Yer_*`). Onların hamısı 0,0,0 nöqtəsində, dönməmiş durmalıdır. Viewport-da birini təsadüfən seçib tərpətmək asandır, belə olanda Ctrl+Z.
  - Claude yoxladı: bütün yerlərə və binalara getmək olur, oyunçunun ilişib qaldığı yer yoxdur.
- [x] Ağaclar, ot və modellər Fab-dan (2027-01-01, D-62). Sahib Play-də yoxlayıb təsdiqlədi.
  - Ağaclar: xəritənin içində 624 (əvvəl 117), hasarın çölündə təxminən 450 ağac fon üçün. Ot: təxminən 15 900 dəstə. Outliner: `Xerite/Bitki`. Hamısı HISM-dir (eyni modelin minlərlə surəti bir dəfəyə çəkilir), ona görə sürət düşmür.
  - Ağac materialları (`M_City_AgacYarpaq`, `M_City_KuknarYarpaq`) oyunçunun üstündə şəffaf pəncərə açır. Küləyin gücü `Kulek` parametridir, 0 olsa ağac tərpənmir.
  - Köhnə kolların (Free Shrubs Pack) yarpaqları xətalı tərpənirdi. Claude ardıcıl kadrları müqayisə edib onları tapdı və 1002 kolu xəritədən çıxardı.
  - Claude PIE-də yoxladı: 8 yerdə 60 kadr/s (kollar silinəndən sonra 5 yerdə təkrar), yollar və girişlər açıqdır, 84 loot yeri, 25 bina və Metro çıxışı yerindədir.
  - Hələ köhnədir: daşlar, ekskavatorlar, traktor, şeytan çarxı və böyük karusel.
  - Xəritə açılanda ilk 1–2 dəqiqə editor 14 GB-a qədər yaddaş tutur, sonra təxminən 10 GB-a düşür. Play-i ondan sonra bas, başqa ağır proqramları bağla.
- [x] Loot pəncərəsi və axtarış animasiyası (2027-01-01, D-64). Sahib Play-də yoxlayıb təsdiqlədi.
  - Əşyalar Data Table-dadır (cədvəl, Unity-dəki ScriptableObject siyahısına bənzəyir): `DT_Items` (28 əşya: ad, dəyər, səviyyə, ikon) və `DT_LootPlaces` (24 növ yer, D-70 ilə 27, və köhnə xəritə üçün 3 növ: ad, ən az və ən çox əşya, siyahı). Siyahıda iki dəfə yazılan əşya iki dəfə tez-tez çıxır. Yeri: `Content/Afterfall_Data`. Balansı dəyişmək üçün Blueprint-ə toxunmaq lazım deyil.
  - Hər loot yerinin növü onun `Kind` ayarındadır (Details → `Loot`). `Lvl_DeadCity_V2`-dəki 84 yerin hamısında qoyulub. Boşdursa, yer köhnə xəritədəki kimi səviyyəsinə görə bir əşya verir.
  - `WBP_Loot` pəncərədir, `WBP_ItemCell` bir xanadır. Yeri: `Content/Afterfall_Blueprints/UI`. İkonlar (`UI/Icons`) Claude-un öz çəkdikləridir, kənar lisenziya yoxdur.
  - `BP_ThirdPersonCharacter`: `Bag` çantadakı əşyalar, `BagSize` xanaların sayı (D-70 ilə 24), `SearchTime` bir əşyanın vaxtı, `SearchLockTime` bloklama. `TakeItem`, `PutItem`, `TakeAll`, `CloseLoot` pəncərənin əməlləridir. Yeni düymə: `IA_TakeAll` (F).
  - Axtarış animasiyası `ABP_Unarmed`-in içində qurulub, çünki Fab-da əsl axtarış hərəkəti olan pulsuz paket tapılmadı: sol əl IK ilə yerin içində gəzir, alçaq yerlərdə personaj çökür.
  - Claude PIE-də yoxladı (`Lvl_DeadCity_V2`): 84 yerin hamısında növünə uyğun əşyalar var; 8 yerdə pəncərə, götürmək və dolu çanta işləyir; E, sol klik (D-66 ilə Ctrl + sol klik) və F əsl düymələrlə; Metro çıxışının siyahısı düzgündür; 60 kadr/s. Geri qoymaq, zərbə, ölüm və MIA kiçik sınaq səhnəsində yoxlanıb. Yoxlanmayıb: canlılarla döyüş və `Lvl_DeadCity_Block01`.
  - Dərs: düymənin əmrini (Input Action) yoxlamaq düymənin özünü yoxlamaq deyil. F ilk dəfə fayla yazılmamışdı və editor yenidən açılanda itmişdi. Bunu yalnız əsl düyməni basmaq göstərdi.
- [x] Bütün xəritəyə loot, 24 xanalı çanta və 45 dəqiqəlik raid (2027-01-02, D-70). Sahib təsdiqlədi.
  - `Lvl_DeadCity_V2`-də 278 yeni yer: 19 binada 173, 27 maşında 51, açıq havada 54. Köhnə 84 yerlə cəmi 362. Outliner: `Xerite/Loot` (`Binalar`, `Masinlar`, `Aciq`, `Aciq2`, `Aciq3`).
  - `DT_LootPlaces`-də üç yeni növ: `MilitaryCrate`, `LabCabinet`, `Wreck`. Əşyalar D-64-dəkilərdir, yeni əşya yoxdur.
  - `BP_ThirdPersonCharacter`: `BagSize` 24, `RaidTime` 2700 s. `WBP_Loot`-da çanta 4×6 xanadır, ekipman yerləri bir az alçaldı.
  - Claude PIE-də yoxladı: 278 yerin hamısına piyada çatmaq olur, hamısı açılır, dolur və bağlanır; çanta 24-də dayanır və "Backpack full" yazır; taymer real vaxtla sayır; 60 kadr/s. Yoxlanmayıb: canlılarla döyüşdə axtarış və 45 dəqiqənin əvvəldən axıra oynanması.
  - Dərs: obyektləri bütün xəritədə adı ilə silmək olmaz, çünki adlar təkrarlanır. Qovluğu da yoxlamaq və sonra köhnə siyahı ilə tutuşdurmaq lazımdır.
- [ ] Növbəti addım: HARD boss-unun yeni modeli (D-74; adı açıqdır, Q-15). Ondan sonra seçim Q-18-dədir: qalan bənövşəyi zonalara Nexorat və ya növbəti çıxış.

**Hazırdır, əgər:** yeni xəritədə bir raid başdan axıra oynanılır və iki fərqli yol fərqli risk verir.

---

## Modul 4 — Data, inventar, baza və sığorta

**Öyrən:** Struct, Enum; Data Table və ya Primary Data Asset; Actor Component; SaveGame; `Open Level` ilə səviyyələr arası keçid; Game Instance.

**Afterfall tapşırığı** (pillar 1; GDD §7, §11, §12):
- [ ] Loot üçün Data Table: ad, qrup, nadirlik, çəki. Birinci hissə hazırdır (D-64): ad, dəyər, səviyyə və ikon `DT_Items`-dədir, qrup hələ yoxdur. Çanta xanalı seçildiyi üçün çəki lazım deyil.
- [ ] `InventoryComponent` — personajın daşıdığı əşyalar. Hələlik çanta `BP_ThirdPersonCharacter`-in içindədir (`Bag`, D-64).
- [ ] Ayrıca baza səviyyəsi: Storage — extraction olunan loot orada saxlanılır və oyun bağlananda itmir.
- [ ] Sığorta: raiddən əvvəl əşyanı işarələmək; ölümdən sonra əşya bazaya qayıdır (D-16, D-17).
- Qeyd (2026-12-28), hələ qərar deyil: sahibin ilkin seçimi bazanın **gəzilən otaq** olmasıdır. Bu, Modul 4 başlayanda təsdiqlənəcək. Çantanın həddi isə artıq qərardır: 24 xana, hər əşya bir xana (D-64, D-70, rəqəm [Balans]).

**Hazırdır, əgər:** baza → raid → extraction və ya ölüm → baza dövrü əvvəldən axıra qədər işləyir.

---

## Modul 5 — Animasiya, səs və assetlər

**Öyrən:** Skeletal Mesh, Animation Blueprint, Blend Space, retargeting; asset importu (FBX, GLB); Fab-dan pulsuz assetlər; səs: Sound Cue və ya MetaSounds, attenuation (məsafə ilə səsin zəifləməsi).

**Afterfall tapşırığı** (pillar 2 və 3):
- [x] Oyunçunun əyilmə animasiyası: əyilib durmaq və əyilib yerimək. Şablonda bu animasiyalar yoxdur, ona görə Modul 3-də C basanda personaj yalnız yavaşlayırdı və səssizləşirdi, bədən isə dik qalırdı. Mənbə: Fab-da Epic-in pulsuz "Game Animation Sample" paketi (skelet eynidir) və ya Mixamo (retargeting lazımdır). Nişan alıb yana yeriyəndə personaj sürüşür. Bunu düzəltmək üçün şablondakı 8 istiqamətli yerimə və qaçış animasiyaları (`MF_Unarmed_Walk_*`, `MF_Unarmed_Jog_*`) eyni Blend Space-ə qoşulur. Sahib 2026-12-20-də bunu Modul 5-ə saxladı (D-39).
  - Nəticə (2026-12-30, D-56): ✅ Sahib bunu vaxtından əvvəl istədi. Animasiyalar Unreal 5.9 ilə gələn `MoverExamples` nümunəsindəndir: əyilib durmaq və dörd tərəfə getmək. Yeri: `Content/Characters/Mannequins/Anims/Crouch`, qarışığı `BS_MM_CrouchStrafe`. Fab və ya Mixamo lazım olmadı. Nişan alıb yana yeriyəndə 8 istiqamətli animasiyalar işləyir. D-63 bu animasiyaları silahlı variantlarla əvəz etdi.
- [x] Personajın əsgər hərəkətləri (2027-01-01, D-63). Sahib Play-də oynayıb təsdiqlədi.
  - Mənbə: Fab-dakı pulsuz "Pistol and Rifle Locomotion Animations 1700". 1700 animasiyadan yalnız lazım olan 42-si gətirildi və personajın skeletinə köçürüldü (retarget). Yeri: `Content/Afterfall_Anims/Rifle1700/Clips`.
  - `ABP_Unarmed` yenidən quruldu. Dayanma, sprint, əyilmə, qaçışda qollar və nişanda ayaqlar paketdəndir. Nişan və atəş duruşu, qaçışda ayaqlar və tullanma Epic-in tüfəng animasiyalarıdır. `BP_ThirdPersonCharacter` dəyişmədi.
  - İstiqamətə görə qarışıqlar (Blend Space): `BS_Rifle_Move`, `BS_Rifle_Aim`, `BS_Rifle_AimWalk`, `BS_Rifle_Crouch`. Yeri: `Content/Characters/Mannequins/Anims/Soldier`.
  - Sol əl IK ilə silaha bağlıdır: IK əlin yerini verir, Unreal isə dirsəyi özü bükür. Ona görə hansı animasiya oynasa da, əl silahdan ayrılmır.
  - Claude PIE-də yoxladı (`Lvl_DeadCity_V2`): bütün hərəkətlərdə 60 kadr/s; lülə hədəfdən ən çox 3° kənara çıxır (əvvəl 8–14°); nişanda yerə basan ayaq 7–9 sm/s sürüşür; sürətlər D-56-dakı kimidir. Canlılarla döyüşdə yoxlanmayıb.
  - Dərs 1: addımların uyğun gəlməsi üçün hər animasiyada sol və sağ addım işarəsi (Sync Marker) olmalıdır. İşarə olmasa, iki istiqamət qarışanda ayaqlar atılır.
  - Dərs 2: skriptlə qoyulan işarələr öz-özünə fayla yazılmır. Belə dəyişiklikdən sonra asset məcburi saxlanılır və fayldan yoxlanılır.
- [x] Bir yadplanetli üçün placeholder model və hərəkət animasiyası: KLYRVAX (2027-01-02, D-69). Sahib oynadı və təsdiqlədi.
  - Model sahibin konsept şəkli ilə AI xidmətində yaradılıb: bədən və qapananda görünən kürə. Skeleti (43 sümük) və 8 hərəkəti Claude kodla qurub. Yeri: `Content/Afterfall_Creatures/Klyrvax`.
  - `BP_Klyrvax`: sadə fiqurlar silinib, yerinə `Mesh`, `BallMesh` və gülləni tutan `HitBox` gəlib. `ABP_Klyrvax` hərəkətləri seçir. Davranış və rəqəmlər D-54-dəki kimidir (canı və sürəti D-73 ilə dəyişib).
  - Claude PIE-də yoxladı: 4 güllə ilə ölür, atış 3 × 5 zərər, qapalı olanda 20 əvəzinə 5 zərər alır; yerişdə pəncə 4, qaçışda 45 sm/s sürüşür. Bilinən: 34 m-lik kameradan kiçik görünür və yaşılı solğundur.
- [x] Swarmer-in 3D modeli və hərəkətləri (2027-01-03, D-75). Sahib təsdiqlədi.
  - Model sahibin konsept şəkli ilə AI xidmətində yaradılıb. Skeleti (37 sümük) və 7 hərəkəti Claude kodla qurub. Yeri: `Content/Afterfall_Creatures/Swarmer`.
  - `BP_Swarmer`: sadə formalar və `Visual` silinib, yerinə `Mesh` gəlib. `ABP_Swarmer` hərəkəti sürətə görə seçir, dişləmə, uçuş, enmə və ölüm ayrıca oynayır. `AIC_Swarmer` dəyişməyib.
  - **LOD** modelin uzaqdan göstərilən sadə nüsxəsidir. Swarmer-də 4 səviyyə var: 40 000 üçbucaqdan başlayır, ən uzaqdakında cəmi 3 200-ə yaxın nöqtə qalır. Xəritədə eyni anda 30 Swarmer ola bildiyi üçün lazımdır.
  - Claude PIE-də yoxladı (`Lvl_DeadCity_V2`): ayaqlar yerə oturur, yerişdə 1, tam sürətdə 36 sm/s sürüşür; sol və sağ cüt heç vaxt birlikdə yerə basmır; Nexorat-ın atdığı 20 Swarmer-in hamısı uçuş və enmə hərəkəti ilə gəldi; 30 Swarmer kadr vaxtını artırmadı. Yoxlanmayıb: əl ilə uzun döyüş.
  - Dərs: ekranda görünməyən canlının animasiyası dayanır. Vaxt yığan şərt (məsələn, "0,1 s-dir havadadır") o görünəndə gecikir, ona görə uçuş sürətə görə də yoxlanılır.
- [ ] Nexorat-ın səs siqnalı: oyunçu onu eşidib yerini təxmin edə bilməlidir (GDD §8.2). Çağırışının bağırtısı hazırdır (D-72), çağırmayanda yerini bildirən siqnal yoxdur.
- [x] Addım, hərəkət, tüfəng, loot və ətraf mühit səsləri (2027-01-01, D-65). Sahib Play-də dinlədi, ucalığı artırtdı və təsdiqlədi.
  - Mənbə: 7 pulsuz Fab paketi (aşağıdakı cədvəl). Lazım olan yazılar kəsilib hazırlanıb: 524 səs. Yeri: `Content/Afterfall_Audio` (`Steps`, `Move`, `Weapon`, `Loot`, `Ambience`, `Settings`). Paketlərin öz faylları dəyişməyib.
  - **Sound Cue** bir neçə oxşar səsdən birini təsadüfi seçən siyahıdır, ona görə iki addım eyni səslənmir. 122 dənədir (`Cue_*`). **Attenuation** (`ATT_*`) məsafə ilə səsin necə zəiflədiyini deyir.
  - `BP_PlayerSounds` oyunçunun komponentidir (`Sounds`) və bütün oyunçu səslərini çıxarır. Ucalıqlar onun `Vol…` dəyişənləridir. Addım vaxtla yox, ayağın yerə dəyməsi ilə çıxır. Canlılara gedən səs-küy (`MakeNoiseAt`) ayrıdır və dəyişməyib.
  - `BP_Ambience` (Outliner: `Xerite/Ses/Muhit_sesi`) küləyi, yarpaqları, çayı, bəndi, bina içini və uzaq səsləri idarə edir.
  - Ümumi ucalıq bir ədəddir: `Settings/Loud_Main` → `Input Gain Db` (10). O, həm də ən uca anları məhdudlaşdırır ki, atəş xırıldamasın. Orada `Attack Time Msec` 0 qalmalıdır, yoxsa atəşin zirvəsi kəsilir.
  - Cədvəllər (`Content/Afterfall_Data`): `DT_SurfaceSounds` səthin səsləri, `DT_SurfaceOfMesh` hansı model hansı səthdir, `DT_GroundDeadCity` xəritənin yerinin hər kvadrat metri, `DT_LootSounds` loot yerləri, `DT_ItemSounds` əşyalar. Xəritənin yeri və ya binaları dəyişəndə `DT_GroundDeadCity` də yenilənməlidir. Görünməyən toqquşma kublarının səthi onların `Metal` və ya `Wood` tag-ındadır.
  - Claude PIE-də yoxladı (`Lvl_DeadCity_V2`): 9 səthin hamısı düzgün tanınır; atəşin əks-sədası yerə uyğun seçilir; 3 loot yerində açılma, axtarış, əşya və bağlanma; Metro radiosu və qapısı; yazılan səsdə kəsilmə yoxdur; səslərin kadra təsiri 0,3 ms-dən azdır. Yoxlanmayıb: canlılarla döyüş və `Lvl_DeadCity_Block01`.
  - Dərs: səs faylı yenidən import olunanda təkrarlanma (`Looping`) və `Sound Class` ayarları sıfırlanır, onları yenidən qoymaq lazımdır.
- [ ] Partlayış səsləri.

**Fab assetini layihəyə gətirmək** (D-31 iş bölgüsü ilə):
1. Sahib: Fab-da "Add to My Library". Bu yalnız lisenziyanı hesaba yazır, layihəyə heç nə düşmür.
2. Sahib: Epic Launcher → Library → Fab Library → paket → "Add to Project" → AfterfallSandbox. Siyahıda 5.9 yoxdursa, "Show all projects" və ən yaxın versiya. FBX və ya GLB formatlı paket isə endirilir, importu Claude edir.
3. Claude (lokal sessiya, MCP): paketi yoxlayır və hesabat verir: mesh-lər, materiallar, tekstur ölçüləri, Nanite, 4 GB VRAM-a təsiri. Ölçünü Manny-yə (~180 sm) görə, pivot və collision-u yoxlayır. Personaj və ya canlıdırsa, skeleti yoxlayır və Manny animasiyalarını IK Retargeter ilə köçürür.
4. Sahib seçir, Claude yerləşdirir (D-30 planına görə), sonra FPS və VRAM xəbərdarlığını yoxlayır.
5. Sahib: Play → saxla və ya at.
6. İşlədilən hər paket və onun lisenziyası qeyd olunur (R-08: üçüncü tərəf assetləri public repoya düşməməlidir).

**Sandbox-dakı üçüncü tərəf paketləri** (yalnız sahibin PC-sində, repoda yoxdur):

| Paket | Müəllif | Harada işlənir | Lisenziya |
|---|---|---|---|
| Unfinished Building, Junkyard, Roadside Construction | Quixel | binalar, küçə, xarabalıq | Fab Standard License |
| Free Shrubs Pack | Greenleaf Vision | indi heç yerdə: kolları 2027-01-01-də xəritədən çıxarıldı (D-62) | Fab Standard License |
| Vehicle Variety Pack | Switchboard Studios | küçədəki maşınlar və onlardan kəsilmiş qapaqlar (D-58) | Fab Standard License |
| Şablon tüfəngi və şablonun tüfəng animasiyaları | Epic Games | oyunçunun personajı: nişan, atəş, qaçışda ayaqlar, tullanma (D-63) | Unreal Engine EULA |
| `MoverExamples` əyilmə animasiyaları | Epic Games | indi heç yerdə: D-63 ilə əvəz olundu | Unreal Engine EULA |
| [Pistol and Rifle Locomotion Animations 1700](https://www.fab.com/listings/509f8c0a-3eb8-46cb-bda9-3cf1a48d6aa0) | Kingboars | oyunçunun personajı: dayanma, sprint, əyilmə, qaçışda qollar, nişanda ayaqlar (D-63) | Fab Standard License (Personal) |
| [Essential Footsteps SFX](https://www.fab.com/listings/d8833d76-3270-41d5-8fd0-efeae4057750) | Sound Kajiya | addımlar, tullanma, yerə düşmə (D-65) | Fab Standard License (Personal) |
| [Essential Ambience SFX](https://www.fab.com/listings/c4e9f60e-f1c1-433c-8b1b-fb5867da0d64) | Sound Kajiya | külək, yarpaqlar, çay, bənd, bina içi (D-65) | Fab Standard License (Personal) |
| [Modern Pistols SFX](https://www.fab.com/listings/3a3822f6-8f07-4139-8d53-e93bc760f3f5) | Sound Kajiya | atəşin kəskin hissəsi və çöldəki əks-səda (D-65) | Fab Standard License (Personal) |
| [Free Weapon Sound Effects](https://www.fab.com/listings/1697af22-7e2a-410e-b8c0-88239216520d) | SoundLab1 | tüfəngin atəşi və silahın qaldırılması (D-65), reload (D-67) | Fab Standard License (Personal) |
| [Small Sound Kit](https://www.fab.com/listings/7191b22b-b183-4d21-8beb-cb29f641f333) | Sound Works 12 | paltar, avadanlıq, qapılar və siyirtmələr, addımların bir hissəsi (D-65) | Fab Standard License (Personal) |
| [Latches: Mechanical Locking / Unlocking_SFX_Pack1](https://www.fab.com/listings/2a90a855-ec57-4475-bcb4-fe5a8af60813) | ShashiRaj Productions | kilidlər, qapaqlar, loot yerləri (D-65) | Fab Standard License (Personal) |
| [Promo Sound FX - Free](https://www.fab.com/listings/875e3bdb-8e39-444a-94c1-12c4cf1f2ac9) | Grafinery Interaktiv | əşyalar, axtarış, gilizlər, güllənin dəyməsi (D-65) | Fab Standard License (Personal) |
| [European Beech](https://www.fab.com/listings/d11cc01d-9422-41b7-950f-416c9ce79caf) | Quixel | fıstıq ağacları (D-62) | Fab Standard License (Personal) |
| [temperate Vegetation: Spruce Forest](https://www.fab.com/listings/f8044501-17a2-498f-b198-5f1bc71ee87a) | Project Nature | küknarlar, meşə yerinin teksturu (D-62) | Fab Standard License (Personal) |
| [temperate Vegetation: optimized Grass Library](https://www.fab.com/listings/8b68642e-35f4-438e-82b4-799fc2228303) | Project Nature | yerin teksturları (D-62) | Fab Standard License (Personal) |
| [Urban Trash](https://www.fab.com/listings/4eb4b87c-92bf-495a-b68a-5877fc07094f) | Quixel | zibil (D-62) | Fab Standard License (Personal) |
| [Round Hay Bale](https://www.fab.com/listings/fc0388e8-5443-4e54-b618-65790804779b) | Quixel | saman tayları (D-62) | Fab Standard License (Personal) |
| [Wooden Boat](https://www.fab.com/listings/44ddaeb1-fe4c-4db5-bdec-fa58d5e82622) | Quixel | qayıqlar (D-62) | Fab Standard License (Personal) |
| [Fallen Pine Tree](https://www.fab.com/listings/39ae2493-34bc-4430-8b21-96ea79325a34) | Quixel | yıxılmış ağaclar (D-62) | Fab Standard License (Personal) |
| [Old Freight Wagon](https://www.fab.com/listings/fe7e6c8c-cc60-44d7-a4e6-5f8af36f61af) | Exploring Europe and Beyond | vaqonlar (D-62) | Fab Standard License (Personal) |
| [ZIS-42 Soviet Military Truck](https://www.fab.com/listings/52dd5495-c89f-4ff6-bbe2-92c83e26ea65) | EVOLVE Studio | yük maşınları (D-62) | Fab Standard License (Personal) |
| [Wooden Watchtower](https://www.fab.com/listings/4d2d6dec-e59d-47cd-9245-2173633b510c) | Max3d | gözətçi qüllələri (D-62) | Fab Standard License (Personal) |
| [Commercial Long-Range Aircraft](https://www.fab.com/listings/c7c90f53-50b8-4df2-8d29-9a45daf3be4e) | attben | təyyarə qəzası (D-62) | Fab Standard License (Personal) |
| [Shipping Container PBR](https://www.fab.com/listings/fb24e3a0-7202-44ba-b780-ba37c9c223f3) | Sayantan Biswas | konteynerlər (D-62) | Fab Standard License (Personal); müəllif adının yazılmasını xahiş edir |
| [PAZ-652](https://www.fab.com/listings/aef21118-043a-4221-a954-06c598337d4e) | Romunql | avtobuslar (D-62) | CC BY: müəllifin adı yazılmalıdır |
| [Soviet Medium Tank T-34-85](https://www.fab.com/listings/044a3bc7-4c54-447b-b12f-31e5770fd63c) | 3D ARMOR | tanklar (D-62) | CC BY: müəllifin adı yazılmalıdır |
| [Helicopter NYPD crash](https://www.fab.com/listings/bb4a6e03-bcf2-45d7-9beb-286d0a447a54) | Aidin Salsabili | helikopter (D-62) | CC BY: müəllifin adı yazılmalıdır |
| [Old Roundabout / Merry-go-round](https://www.fab.com/listings/c36776d1-4173-4c61-9c41-509555661c6d) | crow | kiçik karusel (D-62) | CC BY: müəllifin adı yazılmalıdır |
| KLYRVAX modeli və teksturları | sahibin konsepti, AI xidməti (Creative Claw) | KLYRVAX-ın bədəni və kürəsi (D-69) | xidmətin kommersiya şərtləri hələ yoxlanmayıb |
| Nexorat modeli və teksturları | sahibin konsepti, AI xidməti (Creative Claw) | Nexorat-ın bədəni (D-72) | xidmətin kommersiya şərtləri hələ yoxlanmayıb |
| Swarmer modeli və teksturları | sahibin konsepti, AI xidməti (Creative Claw) | Swarmer-in bədəni (D-75) | xidmətin kommersiya şərtləri hələ yoxlanmayıb |

**Credits siyahısı:** oyun yayımlananda bu adlar yazılmalıdır: Romunql, 3D ARMOR, Aidin Salsabili, crow (CC BY tələb edir) və Sayantan Biswas (xahiş edir).

**Hazırdır, əgər:** düşmənlər kub deyil, hərəkət edən canlılardır və Nexorat-ı gözlə görmədən səsindən tapmaq olur.

---

## Modul 6 — C++ əsasları

**Nə vaxt C++:** Blueprint-də dolaşıq və yavaş olan məntiq, multiplayer və performans tələb edən sistemlər üçün. Qalan çox şey Blueprint-də qala bilər.

**Öyrən:** Visual Studio 2022 ("Game development with C++" workload) və ya Rider; C++ class yaratmaq; `UCLASS`, `UPROPERTY`, `UFUNCTION`; class-ı Blueprint-ə açmaq; Live Coding.

**Afterfall tapşırığı:**
- [ ] `UThreatComponent` (C++) — təhlükə göstəricisi və mərhələ məntiqi; Blueprint-dən istifadə olunur.
- [ ] `InventoryComponent`-i C++-a köçürmək.

**Hazırdır, əgər:** C++-da yazılmış komponenti Blueprint-də istifadə edə və dəyişdikdən sonra Live Coding ilə yeniləyə bilirsən.

---

## Modul 7 — Multiplayer əsasları

**Öyrən:** server/client modeli və authority (kimin sözü keçir); replicated dəyişənlər, RepNotify; RPC (Server, Client, NetMulticast); GameMode, GameState və PlayerState fərqi; editorda 2 oyunçu ilə test (Listen Server).

**Afterfall tapşırığı** (pillar 2):
- [ ] Loot götürmə və inventar serverdə təsdiqlənir.
- [ ] İki oyunçu eyni xəritədə: biri atəş açanda Nexorat hər ikisi üçün eyni cür reaksiya verir.
- [ ] Extraction-un nəticəsini server müəyyən edir.

**Hazırdır, əgər:** iki oyunçu eyni raiddə loot uğrunda yarışır və nəticə hər ikisinin ekranında eynidir.

> **Qeyd:** dedicated server build etmək üçün mühərriki mənbə kodundan (source) qurmaq lazımdır. Bu, vertical slice mərhələsinə qalır.

---

## Bundan sonra

- `unreal/` qovluğunda əsl Afterfall layihəsi təmiz şəkildə yaradılır; Git LFS (`.uasset`, `.umap`) və Unreal-a uyğun `.gitignore` qurulur. GitHub-un pulsuz LFS limiti kiçikdir, ona görə böyük assetlər üçün saxlama planı lazım olacaq.
- GDD §15-dəki vertical slice planlaşdırılır.

## Claude necə kömək edir

- **Hər modulda:** anlayışları sadə dillə izah etmək, addım-addım təlimat vermək, Blueprint məntiqini sözlə və ya sxemlə göstərmək.
- **Problem olanda:** ekran görüntüsü və ya xəta logu göndər, səbəbi birlikdə tapaq.
- **C++:** kodu yazmaq və hər sətri izah etmək.
- **Unreal plugin-i ilə (D-31):** texniki işi Claude editorda özü görür: actor qoyur, ölçüləri verir, Blueprint yaradır və xassələri dəyişir. Sahib Play ilə yoxlayır və qərar verir. Şərtlər: sahibin noutbukunda lokal Claude sessiyası (bulud sessiyası editora çata bilmir), layihədə `ModelContextProtocol` və `AllToolsets` plugin-ləri, editorda işləyən MCP server (`localhost:8000`). Qurulum: plugin readme-sindəki `references/setup.md`.
