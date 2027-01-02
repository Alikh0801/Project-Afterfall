# CLAUDE.md — Project: Afterfall

## Layihə

Top-down multiplayer extraction looter shooter (sci-fi survival / horror); kamera üstdən, bucaq altında baxır (D-44). **Pre-production:** dizayn GDD v0.3 mərhələsindədir. `prototype/`-dakı 2D brauzer prototipi v0.2.1-də dayandırılmışdı (D-29); v0.3-də üstdən bucaqlı görünüşü sınamaq üçün yenidən açılıb (D-45), v0.4-də altı sınaq əlavə olunub və saxlanılıb (D-48, D-49). Sahib UE5 öyrənmə planına başlayıb, UE layihəsi repoda hələ yoxdur.

## Dil

- Layihə sahibi ilə **azərbaycanca** danış. Sənədlər azərbaycancadır; oyun terminləri (raid, loot, extraction, squad, PvPvE, crafting...) ingiliscə qalır.
- Kod, identifikatorlar, kod şərhləri və commit mesajları **ingiliscədir**.
- UE5 oyununda oyunçunun gördüyü hər yazı **ingiliscədir**: lövhələr, ipucular, əşya adları, HUD, son ekranlar (D-61).
- Sahibinin Unity ilə qısa təcrübəsi var; Unreal Engine və ümumiyyətlə game development təcrübəsi yoxdur. Texniki anlayışları sadə dillə izah et, jarqonu açıqla.
- Unreal-ı ayrıca məşqlərlə öyrətmə: sahib birbaşa Afterfall-u quraraq öyrənmək istəyir. Hər addım layihənin bir hissəsini qursun, yeni anlayışı yalnız lazım olanda qısa izah et. Bir mesajda yalnız **bir hərəkət** ver (bir menyu əməliyyatı, bir obyekt, bir ayar), alt-addımlar siyahısı vermə. Sahib onu bitirib xəbər verəndən sonra növbətiyə keç.

## Əvvəlcə oxu

1. `GAME_BRIEF.md` — oyun nədir, üç pillar, növbəti build.
2. `docs/DECISIONS.md` — nə artıq qərarlaşdırılıb.
3. `docs/GDD.md` — sistemlərin təfərrüatı.
4. `docs/OPEN_QUESTIONS.md` — açıq suallar və risklər.
5. `docs/UE5_LEARNING_PLAN.md` — sahibin Unreal öyrənmə planı və irəliləyişi.

Hər dəyişiklikdən əvvəl `GAME_BRIEF.md`-ni oxu və dəyişikliyin hansı pillar-a xidmət etdiyini bir sətirlə de. Heç birinə xidmət etmirsə, bunu açıq de və iki yol təklif et: ideyanı park etmək və ya pillar-ı şüurlu şəkildə dəyişmək. Pillar-ı heç vaxt səssizcə dəyişmə.

## Qaydalar

- **Qərarları sahib verir.** Variantları və onların nəticələrini göstər, tövsiyəni de, sonra gözlə.
- **[Təsdiq]** işarəli heç nəyi səssizcə dəyişmə. Dəyişiklik lazımdırsa, açıq soruş.
- Sahib yeni qərar verəndə, **eyni commit-də**:
  1. `docs/DECISIONS.md`-yə növbəti `D-` nömrəsi ilə sətir əlavə et (köhnə qərarı silmə; əvəz olunubsa, "Əvəz edilib" sütununu doldur);
  2. `docs/GDD.md`-də uyğun bölməni yenilə və **[Təsdiq]** ilə işarələ;
  3. sual `docs/OPEN_QUESTIONS.md`-dədirsə, onu oradan sil;
  4. qərar briefdəki bir şeyi dəyişirsə (loop, pillar, növbəti build, "Not in this game"), `GAME_BRIEF.md`-ni də yenilə və hansı sətrin dəyişdiyini sahibə de.
- `docs/GDD.md`-də hər bənd işarələnir: **[Təsdiq]** (sahibin qərarı), **[Təklif]** (təsdiqlənməyib), **[Balans]** (rəqəmlər testlə müəyyənləşəcək). Təsdiqlənməmiş ideyanı heç vaxt [Təsdiq] kimi yazma.
- **Miqyası qoru.** Yeni ideyanı dərhal qurma, `docs/OPEN_QUESTIONS.md` → "Park edilmiş ideyalar" bölməsinə yaz. Hər yeni sistemin dəyərini və qiymətini açıq de.
- **Fərqləndiriciləri qoru:** üsyançı yadplanetlilər ilə sığorta, Alien Reinforcement & Threat Escalation, hybrid alien ekosistemi. Rəqiblərə (xüsusilə ARC Raiders) çox bənzəyən istiqamətləri qeyd et.
- Repo **public**-dir. Şəxsi məlumatları, açarları və xarici söhbət linklərini repoya yazma.

## Texniki status

- Platforma: PC (D-24).
- Mühərrik: Unreal Engine 5 (D-26). Sahibin öyrənmə yolu və irəliləyişi: `docs/UE5_LEARNING_PLAN.md`. Hansı modulda olduğunu oradakı işarələrdən yoxla və izahları ona uyğun ver.
- Növbəti build (D-29): UE5 sandbox layihəsi, `docs/UE5_LEARNING_PLAN.md`-nin Modul 1–3-ü: greybox, loot və extraction, üstdən bucaqlı kamera (D-44), səs → Nexorat → dalğalar. Tapşırıqlar `GAME_BRIEF.md`-dədir. Prototipdə saxlanılan sirenalı extraction və canlı ekosistem Modul 3-dən sonra gəlir (D-51); baxış konusunun yerinə UE5-də D-55 qurulub. Yeni xəritə (D-57, D-62) `Lvl_DeadCity_V2`-də bütöv qurulub; loot bütün xəritədədir (D-58, D-70), Metro çıxışı (D-60) yalnız qərb tərəfindədir, Nexorat və çağırdığı canlılar da oradadır (D-72), HARD isə boss-un yeni modeli gələnə qədər bağlıdır (D-74). Sandbox sahibin PC-sindədir və repoya düşmür, ona görə bulud sessiyası onu görə bilmir: sahibdən ekran görüntüsü, xəta mətni və ya Blueprint təsviri istə.
- Sandbox: `C:\UnrealProjects\AfterfallSandbox` (UE 5.9, Blueprint, Scalable, editor dili English, scalability Medium). MCP server editorla avtomatik başlayır; `.mcp.json` sandbox qovluğundadır. Lokal sessiyada repo `C:\UnrealProjects\Project-Afterfall`-a klonlanır.
- 2D prototip (D-23) v0.2.1-də dayandırılmışdı və istinad üçün qalır. Modul 3-də rəqəmlər üçün başlanğıc nöqtəsidir.
  - v0.3 (D-45) yalnız görünüşü dəyişir: kamera bucaq altında, personaj ayaq üstə fiqurdur. Simulyasiya v0.2.1 ilə eynidir. Proyeksiya `render.js`-dədir (`syOf`, `groundT`, `screenToWorld`), tənzimləmələr `config.js` → `view`-dadır. Testdə `AF.test.screenOf(x, y, z)` nöqtənin ekrandakı yerini, `AF.test.aimAt(sx, sy)` kursorun nəyə nişan aldığını verir.
  - v0.3.1 (D-46): nişan ekranda canlının şəklinə görə alınır (`renderer.pick`, `view.aimAssist`); güllə nişan nöqtəsindən ən çox `aimReach` o yana uçur (`game.js` → `fire`). Bu simulyasiyanı dəyişir: atışma marşrutlarını köhnə build ilə müqayisə et.
  - v0.4 (D-48): kamera bucağı və məsafəsi `renderer.setView` (`[ ]`, `- =`), baxış konusu `view.cone` (V; `AF.test.cone(on)`), sirenalı çıxış `config.sirenExit`, canlı ekosistem `config.ecosystem` (`game.js` → `updateEcosystem`). Konus, kamera və yadplanetlilərin görünüşü yalnız çəkməni dəyişir. Ekosistem simulyasiyanı dəyişir: köhnə marşrutla müqayisə üçün `AF.CONFIG.ecosystem.on = false` et (onda v0.2.1 marşrutu eyni nəticə verir). Test səhifəsi hər kadr özü çəkir: ekran görüntüsü üçün çəkdikdən dərhal sonra `canvas.toDataURL()` götür.
  - v0.2.1 (D-27 + playtest düzəlişləri): vanilla JS, build addımı yoxdur, `index.html` birbaşa açılır. Səs nümunələri `prototype/assets/sfx/`-dədir və `node prototype/tools/embed-sfx.js` ilə `src/sfx-data.js`-ə yığılır (file:// üçün). Bütün rəqəmlər `prototype/src/config.js`-dədir; götürülmüş fərziyyələr `prototype/README.md`-dədir.
  - Simulyasiya deterministdir (sabit addım, seed-li RNG). `index.html?test=1` + `AF.test` API ilə Playwright marşrutları qurulur; dəyişiklikdən sonra eyni marşrutları yenidən işlət və nəticəni müqayisə et.
- UE layihəsi əlavə olunanda `unreal/` qovluğunda olacaq. Onda `.uasset` və `.umap` üçün Git LFS və Unreal-a uyğun `.gitignore` lazım olacaq.

## Game development plugin-ləri

Sahib bu plugin-ləri əlavə edib:

- **makegames-studio** — skill-lər: `game-brief`, `scope-guard`, `playtest-loop`, `game-feel-pass`. Skill-lər hər yerdə işləyir; MCP alətləri yalnız Mac tətbiqi ilə işləyir. Brauzer prototipində `playtest-loop` və `game-feel-pass`-dan, yeni ideyalarda `scope-guard`-dan istifadə et.
- **mojulo-3d-studio** — 3D personaj, obyekt, səviyyə; GLB, Godot və s. ixrac. `mojulo` CLI (3.3.0+) tələb edir. Əvvəlcə `mojulo --version` ilə yoxla.
- **unreal-engine-skills-for-claude-code** — Unreal Editor-u MCP ilə idarə edir. Editor işləməli, layihədə `ModelContextProtocol` və `AllToolsets` plugin-ləri aktiv olmalıdır. Buna görə yalnız sahibin öz PC-sində işləyən Claude Code sessiyasında istifadə oluna bilər; bulud sessiyası ona qoşula bilmir. D-31: editordakı texniki işi Claude bu plugin ilə görür, sahib yoxlayır və qərar verir. MCP alətlərini işlətməzdən əvvəl sahibdən editorda Ctrl+S ilə saxlamasını istə.
