# Qərarlar jurnalı

Burada yalnız layihə sahibinin **təsdiqlədiyi** qərarlar var. Hər qərarın təfərrüatı [GDD.md](GDD.md)-dədir.

**Qayda:** yeni qərar növbəti nömrə ilə ən aşağıya əlavə olunur. Köhnə qərar silinmir; dəyişərsə, "Əvəz edilib" sütununda yeni qərarın nömrəsi yazılır.

**Mənbə:** D-01…D-21 qərarları ChatGPT ilə aparılmış dizayn sessiyasında (dekabr 2026) verilib və 2026-12-18-də bu repoya köçürülüb. D-22 və D-23 2026-12-18-də `GAME_BRIEF.md` təsdiqlənəndə, D-24, D-25 və D-26 isə həmin gün açıq suallara cavab olaraq verilib. D-27 sahibin v0.1 playtest-indən, D-28 isə v0.2.1 playtest-indən sonrakı seçimidir. D-29 sahibin prototip mərhələsini bağlayıb UE5-ə keçmək seçimidir. D-30 Modul 1 greybox-unun planıdır. D-31 editorda texniki işi Claude-a verir. D-32 Modul 1 loot nöqtələrinin planıdır. D-33 sahibin Play-dən sonrakı seçimidir: binalara içəri girmək olur, loot içəri keçir.

| # | Mövzu | Qərar | Rədd edilən variantlar | Əvəz edilib | GDD |
|---|---|---|---|---|---|
| D-01 | Janr | Extraction looter shooter; sci-fi survival / horror | — | | §1 |
| D-02 | Əsas ssenari | Yeraltında yaşayan insanlar kosmosdan gələn həşərat və yaratıqların işğal etdiyi yer üzünə çıxır, dəyərli materiallar toplayır və müəyyən çıxış yerlərindən yeraltına qayıdır | — | | §2 |
| D-03 | Oyun rejimi | Multiplayer | Single-player, co-op, hər ikisi | | §5 |
| D-04 | Kamera | Third person | First person, hər ikisi | | §1 |
| D-05 | Vizual üslub | Realistic | Stylized, dark sci-fi | | §1 |
| D-06 | Baza modeli | Ortaq koloniya + şəxsi yaşayış sahəsi | Yalnız ortaq, yalnız şəxsi | **D-11** | §11 |
| D-07 | PvP | Full PvP | Məhdud PvP, yalnız PvE | | §5 |
| D-08 | Oyunçu münasibəti | Neutral: qarşılaşanda sərbəst qərar (əməkdaşlıq və ya rəqabət) | Fraksiyalar, hücum qadağası | | §5 |
| D-09 | İşçi adı | Project: Afterfall | — | | — |
| D-10 | Dünya strukturu | Hybrid: böyük dünya xəritəsi + ayrıca raid regionları | Bir açıq dünya, ayrı-ayrı xəritələr | | §4 |
| D-11 | Baza inkişafı | Personal: hər oyunçu öz bazasını inkişaf etdirir; ortaq koloniya inkişafı çıxarıldı | Ortaq koloniya, hər ikisi | | §11 |
| D-12 | Personaj sistemi | Classless | Hazır siniflər, siniflər + sərbəst inkişaf | | §10 |
| D-13 | Ölüm sistemi | Insurance | Full loot loss, partial loss | | §7 |
| D-14 | Ticarət | Player Market + Direct Trade | Yalnız bazar, yalnız birbaşa | | §13 |
| D-15 | Alien ekosistemi | Hybrid: daimi yuvalar + dinamik yayılma | Yalnız territorial, yalnız dinamik | | §9 |
| D-16 | Sığortanın hekayəsi | Gizlicə insanlara kömək edən üsyançı yadplanetlilər; əşya raiddən əvvəl xüsusi maddə ilə işarələnir; sığorta bahalıdır | Valyuta ilə Standard/Advanced sığorta (ChatGPT) | | §7.2 |
| D-17 | Sığortanın qaytarılması | Ölüm və ya əşyanı atma halında əşya **tam** qaytarılır, əgər raid sonuna qədər xəritədə qalıbsa və başqa oyunçu onu çıxarmayıbsa | Təhlükəyə görə qaytarılma ehtimalı (ChatGPT) | | §7.2 |
| D-18 | Səs sistemi | Eşitmə qabiliyyəti yüksək yadplanetlilər səs-küyə görə aktiv zonaya dəstək çağırır; məqsəd lazımsız PvP-dən çəkindirməkdir | — | | §8 |
| D-19 | Dəstəyin davamı | Çağırışçı yaşadıqca dəstək mərhələli gəlir: EASY (xırda, zəif, sürətli həşəratlar, sayları artır), NORMAL (normal canlı, bir qədər sürətli), HARD (2 mini-boss, yüksək zərər) | Limitli dəstək | | §8.3 |
| D-20 | HARD-dan sonra | Mini-bosslar ölsə də, çağırışçı sağdırsa yeni dalğalar gəlir; təhlükəni dayandırmaq üçün çağırışçını öldürmək lazımdır | Mini-bosslardan sonra EASY-yə qayıdış | | §8.4 |
| D-21 | Sistemin adı | Alien Reinforcement & Threat Escalation System | — | | §8 |
| D-22 | Pillars | 1) Hər raid risk qərarıdır; 2) Səs-küyün qiyməti var; 3) Canlı yadplanetli dünya. Hər yeni xüsusiyyət ən azı birinə xidmət etməlidir. | ChatGPT-nin altı pillar-lıq siyahısı | | §1, `GAME_BRIEF.md` |
| D-23 | Növbəti oynanıla bilən build | `prototype/`-da 2D brauzer prototipi: səs → çağırışçı → dalğalar → extraction dövrünü yoxlayır (xəritə, loot, 2 çıxış, səs və təhlükə göstəricisi, çağırışçı + dalğalar, rəqib bot squad, sığorta qaytarılması) | Birbaşa UE5-də multiplayer prototip (sonraya saxlanıb) | **D-29** | §15, `GAME_BRIEF.md` |
| D-24 | Platforma | PC | Konsol, mobil | | §1, `GAME_BRIEF.md` |
| D-25 | Layihənin məqsədi | İdeyanı mümkün qədər reallaşdırmaq | Kommersiya məqsədi əsas hədəf kimi qoyulmayıb | | §1 |
| D-26 | Mühərrik | Unreal Engine 5 | Unity (sahibinin onunla qısa təcrübəsi var) | | §14, `GAME_BRIEF.md` |
| D-27 | Prototip v0.2 miqyası | Sahibin playtest-dən sonrakı seçimi: 1) xəritə böyüyür, minimap əlavə olunur; minimapda (və Tab ilə açılan böyük xəritədə) yalnız oyunçunun öz yeri və məkanlar görünür; 2) çağırışçının təhlükə göstəricisi daha gec dolur; 3) susdurucu seçimi; 4) daha realistik (generasiya edilmiş) səslər; 5) prototipin vizual keyfiyyəti artırılır | Təhlükənin susanda azalması (Q-06), səs-küylü extraction (Q-08), canlı ekosistem: yuvaların yayılması (D-15) — park edilib; minimapda düşmən və rəqib işarələri; yalnız kodla sintez olunan səslər (indi ehtiyat variant kimi qalır) | | §8.1, §8.5, §15, `GAME_BRIEF.md` |
| D-28 | Təhlükə səs kəsiləndə | Təhlükə göstəricisi səs kəsiləndə azalmır: çağırışçı sağ olduqca həyəcanda qalır və dalğa çağırmağa davam edir. Prototip v0.2.1-də yoxlanılıb: rəqiblərin oyatdığı çağırışçılar raidin ikinci yarısını canlı saxlayır və bu, sahibə mane olmadı | Səs kəsiləndə təhlükənin tədricən azalması (park edilmiş ideya idi, imtina edildi) | | §8.4, §8.5 |
| D-29 | UE5-ə keçid | 2D prototip v0.2.1-də dayandırılır və istinad üçün `prototype/`-da qalır: əsas dövr (səs → çağırışçı → dalğalar → extraction) sahibin playtest-lərində işlədi. İş Unreal Engine 5-ə keçir: [UE5 öyrənmə planı](UE5_LEARNING_PLAN.md) Modul 0-dan başlayır, ayrıca sandbox layihəsində. Növbəti oynanıla bilən build planın Modul 1–3-ün nəticəsidir: third-person greybox məhəllə, loot və 2 çıxış, səs → çağırışçı → dalğalar | Prototipi davam etdirmək: xırda düzəlişlər və ya park edilmiş ideyaları (səs-küylü extraction, canlı ekosistem) prototipdə sınamaq | | §14, §15, `GAME_BRIEF.md` |
| D-30 | Greybox məhəllə planı | Modul 1 greybox-u 80×60 m-dir. Əsas küçə (10 m) boyunca 4 bina: A yaşayış binası 20×15 m, 12 m; D xaraba ev 10×10 m, 5 m; B mağaza/anbar 25×12 m, 6 m; C Laboratoriya 15×15 m, 8 m (ən qiymətli loot). B ilə C arasında 3 m dar keçid. Başlanğıc qərb kənarında. 2 çıxış: Metro girişi (küçə ilə uzaq yol) və Kanalizasiya lyuku (Laboratoriyaya yaxın, dar keçiddən) | — (Claude-un təklifi idi, sahib dəyişiklik istəmədi) | | §15, `UE5_LEARNING_PLAN.md` Modul 1 |
| D-31 | Editorda texniki işi kim görür | Claude `unreal-engine-skills-for-claude-code` plugin-i ilə editorda özü işləyir (actor qoymaq, ölçülər, Blueprint və s.). Sahib Play ilə yoxlayır və qərar verir. Bunun üçün sahibin noutbukunda lokal Claude sessiyası və sandbox layihəsində `ModelContextProtocol` və `AllToolsets` plugin-ləri lazımdır | Modul 1–2-ni sahibin əl ilə etməsi (planın əvvəlki tövsiyəsi idi) | | §14, `UE5_LEARNING_PLAN.md` |
| D-32 | Greybox loot nöqtələri | Modul 1-də 10 loot nöqtəsi var, prototipdəki qutular kimi 3 səviyyədə. Dəyər başlanğıcdan Laboratoriyaya doğru artır. 4 adi nöqtə: A, B, D-nin küçə tərəfi və küçənin ortası. 4 orta nöqtə: A-nın və B-nin arxası, D-nin Metroya baxan tərəfi, Laboratoriyanın küçə tərəfi. 2 ən qiymətli nöqtə Laboratoriyadadır: biri dar keçiddə, biri Kanalizasiyaya yaxın arxa tərəfdə. Hər binada küçəyə baxan açıq nöqtə və arxada gizli nöqtə var. Binalar hələ içi dolu kublardır, ona görə nöqtələr divarların yanındadır | Bərabər paylanma (risk qərarı yaratmır); 10 nöqtədən 5-ini Laboratoriyada cəmləmək (məhəllənin qalanı boş qalır) | **D-33** | §15, `UE5_LEARNING_PLAN.md` Modul 1 |
| D-33 | Binaların içi və loot-un yeri | Sahib Play-dən sonra loot-un binaların içində olmasını daha məntiqli tapdı. Greybox binalarına içəri girmək olur: hər bina 20 sm-lik divarlardan və damdan ibarətdir, qapılar 2 m enində və 3 m hündürlüyündədir. A, B və D-də 2 qapı var: biri küçəyə, biri arxaya (D-nin ikinci qapısı Metroya baxır). Laboratoriyada 3 qapı var: küçəyə, dar keçidə və arxaya (Kanalizasiyaya doğru). Mərtəbə və pilləkən yoxdur. D-32-nin loot planı qalır (10 nöqtə, 3 səviyyə, dəyər Laboratoriyaya doğru artır), amma nöqtələr binaların içinə keçir: küçə tərəfindəkilər ön divarın, arxa tərəfdəkilər arxa divarın yanına. 3-cü nöqtə qəsdən küçənin ortasında açıq qalır. Ən qiymətli iki nöqtə Laboratoriyanın içindədir: biri dar keçid qapısına yaxın, biri arxa qapıya yaxın | İdeyanı park edib Modul 3-ə saxlamaq | | §15, `UE5_LEARNING_PLAN.md` Modul 1 |
