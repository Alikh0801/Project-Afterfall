# Project: Afterfall

*İşçi adı.* Third-person multiplayer extraction looter shooter (sci-fi survival / horror).

Kosmosdan gələn həşərat və yaratıqlar Yer kürəsini işğal edib, sağ qalan insanlar yeraltında yaşayır. Oyunçu yer üzünə ekspedisiyaya çıxır, işğal olunmuş dünyadan dəyərli resurslar toplayır, yadplanetlilərdən və digər oyunçulardan sağ çıxıb çıxış nöqtələrindən yeraltına qayıdır, topladıqları ilə şəxsi bazasını inkişaf etdirir.

## Fərqləndirici ideyalar

- **Üsyançı yadplanetlilər ilə sığorta.** Raiddən əvvəl xüsusi maddə ilə işarələnmiş əşyanı, oyunçu ölsə belə, işğala qarşı çıxan üsyançı yadplanetlilər gizlicə bazaya qaytarır.
- **Alien Reinforcement & Threat Escalation.** Səs-küy eşitmə qabiliyyəti yüksək çağırışçı yadplanetlini oyadır. O sağ qaldıqca EASY → NORMAL → HARD (2 mini-boss) dalğaları gəlir. PvP qadağan deyil, amma hər atışmanın qiyməti var.
- **Hybrid alien ekosistemi.** Yadplanetlilərin daimi yuvaları var, amma oyunçuların fəaliyyəti və dünya hadisələri ilə yayılırlar.

## Status

**Pre-production.** Kod hələ yoxdur. Dizayn GDD v0.3 mərhələsindədir.

## Sənədlər

| Fayl | Məzmun |
|---|---|
| [docs/GDD.md](docs/GDD.md) | Game Design Document v0.3 — bütün sistemlər |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Təsdiqlənmiş qərarlar jurnalı |
| [docs/OPEN_QUESTIONS.md](docs/OPEN_QUESTIONS.md) | Açıq suallar, lore sualları, risklər, park edilmiş ideyalar |
| [CLAUDE.md](CLAUDE.md) | Claude ilə iş üçün layihə konteksti və qaydalar |

## Repo strukturu

```
.
├── README.md
├── CLAUDE.md
└── docs/
    ├── GDD.md
    ├── DECISIONS.md
    └── OPEN_QUESTIONS.md
```

Gələcəkdə əlavə olunacaq:
- `GAME_BRIEF.md` — bir səhifəlik xülasə: core loop, üç pillar, növbəti oynanıla bilən build;
- `prototype/` — mexanikanı yoxlamaq üçün brauzer prototipi;
- `unreal/` — Unreal Engine layihəsi (mühərrik hələ təsdiqlənməyib).

## Növbəti addımlar (təklif)

1. `GAME_BRIEF.md`-ni təsdiqləmək.
2. Brauzer prototipi: səs → çağırışçı → dalğalar → extraction dövrünü oynayaraq yoxlamaq.
3. Unreal Engine 5 üçün öyrənmə planı.
4. Lore & Worldbuilding sənədi.

## İş qaydası

- Qərarları layihə sahibi verir. GDD-də hər bənd **[Təsdiq]**, **[Təklif]** və ya **[Balans]** ilə işarələnir.
- Yeni qərar → `DECISIONS.md`-yə yeni sətir + `GDD.md`-də uyğun bölmə, hər ikisi eyni commit-də.
- Yeni ideyalar dərhal qurulmur, əvvəlcə `OPEN_QUESTIONS.md` → "Park edilmiş ideyalar" bölməsinə yazılır.
