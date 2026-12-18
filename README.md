# Project: Afterfall

*İşçi adı.* Third-person multiplayer extraction looter shooter (sci-fi survival / horror).

Kosmosdan gələn həşərat və yaratıqlar Yer kürəsini işğal edib, sağ qalan insanlar yeraltında yaşayır. Oyunçu yer üzünə ekspedisiyaya çıxır, işğal olunmuş dünyadan dəyərli resurslar toplayır, yadplanetlilərdən və digər oyunçulardan sağ çıxıb çıxış nöqtələrindən yeraltına qayıdır, topladıqları ilə şəxsi bazasını inkişaf etdirir.

## Fərqləndirici ideyalar

- **Üsyançı yadplanetlilər ilə sığorta.** Raiddən əvvəl xüsusi maddə ilə işarələnmiş əşyanı, oyunçu ölsə belə, işğala qarşı çıxan üsyançı yadplanetlilər gizlicə bazaya qaytarır.
- **Alien Reinforcement & Threat Escalation.** Səs-küy eşitmə qabiliyyəti yüksək çağırışçı yadplanetlini oyadır. O sağ qaldıqca EASY → NORMAL → HARD (2 mini-boss) dalğaları gəlir. PvP qadağan deyil, amma hər atışmanın qiyməti var.
- **Hybrid alien ekosistemi.** Yadplanetlilərin daimi yuvaları var, amma oyunçuların fəaliyyəti və dünya hadisələri ilə yayılırlar.

## Status

**Pre-production.**

- **Dizayn:** GDD v0.3, 28 təsdiqlənmiş qərar (D-01…D-28).
- **Prototip:** 2D brauzer prototipi **v0.2.1** hazırdır: [prototype/](prototype/README.md). O, əsas dövrü yoxlayır: səs → çağırışçı → dalğalar → extraction. Sahib onu bir neçə dəfə oynayıb və rəqəmlər onun rəylərinə görə tənzimlənib.
- **Unreal:** layihə hələ yoxdur. Öyrənmə planı Modul 0-dan başlayacaq.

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

1. **Sahibin seçimi.** Üç yol var:
   - prototipi oynamağa davam edib xırda problemləri düzəltmək;
   - park edilmiş ideyalardan birini sınamaq: səs-küylü extraction (Q-08) və ya canlı ekosistem (D-15);
   - prototipi burada saxlayıb Unreal-a keçmək (D-23).
2. Unreal Engine 5 öyrənmə planı: [docs/UE5_LEARNING_PLAN.md](docs/UE5_LEARNING_PLAN.md).
3. Lore & Worldbuilding sənədi (təklif).

## İş qaydası

- Qərarları layihə sahibi verir. GDD-də hər bənd **[Təsdiq]**, **[Təklif]** və ya **[Balans]** ilə işarələnir.
- Yeni qərar → `DECISIONS.md`-yə yeni sətir + `GDD.md`-də uyğun bölmə, hər ikisi eyni commit-də.
- Yeni ideyalar dərhal qurulmur, əvvəlcə `OPEN_QUESTIONS.md` → "Park edilmiş ideyalar" bölməsinə yazılır.
