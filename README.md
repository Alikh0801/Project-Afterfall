# Project: Afterfall

*İşçi adı.* Third-person multiplayer extraction looter shooter (sci-fi survival / horror).

Kosmosdan gələn həşərat və yaratıqlar Yer kürəsini işğal edib, sağ qalan insanlar yeraltında yaşayır. Oyunçu yer üzünə ekspedisiyaya çıxır, işğal olunmuş dünyadan dəyərli resurslar toplayır, yadplanetlilərdən və digər oyunçulardan sağ çıxıb çıxış nöqtələrindən yeraltına qayıdır, topladıqları ilə şəxsi bazasını inkişaf etdirir.

## Fərqləndirici ideyalar

- **Üsyançı yadplanetlilər ilə sığorta.** Raiddən əvvəl xüsusi maddə ilə işarələnmiş əşyanı, oyunçu ölsə belə, işğala qarşı çıxan üsyançı yadplanetlilər gizlicə bazaya qaytarır.
- **Alien Reinforcement & Threat Escalation.** Səs-küy eşitmə qabiliyyəti yüksək çağırışçı yadplanetlini oyadır. O sağ qaldıqca EASY → NORMAL → HARD (2 mini-boss) dalğaları gəlir. PvP qadağan deyil, amma hər atışmanın qiyməti var.
- **Hybrid alien ekosistemi.** Yadplanetlilərin daimi yuvaları var, amma oyunçuların fəaliyyəti və dünya hadisələri ilə yayılırlar.

## Status

**Pre-production.** Dizayn GDD v0.3 mərhələsindədir. Əsas dövrü yoxlamaq üçün 2D brauzer prototipi v0.1 hazırdır: [prototype/](prototype/README.md). Unreal layihəsi hələ yoxdur.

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
    └── src/
```

Gələcəkdə əlavə olunacaq:
- `unreal/` — Unreal Engine 5 layihəsi (öyrənmə planının 7 modulundan sonra yaradılacaq).

## Növbəti addımlar

1. **Prototipi oynamaq** (D-23, v0.1 hazırdır): bir neçə raid oynayıb [prototype/README.md](prototype/README.md)-dəki suallara cavab vermək, sonra rəqəmləri tənzimləmək və fərziyyələr üzrə qərar vermək.
2. Unreal Engine 5 öyrənmə planı: [docs/UE5_LEARNING_PLAN.md](docs/UE5_LEARNING_PLAN.md).
3. Lore & Worldbuilding sənədi (təklif).

## İş qaydası

- Qərarları layihə sahibi verir. GDD-də hər bənd **[Təsdiq]**, **[Təklif]** və ya **[Balans]** ilə işarələnir.
- Yeni qərar → `DECISIONS.md`-yə yeni sətir + `GDD.md`-də uyğun bölmə, hər ikisi eyni commit-də.
- Yeni ideyalar dərhal qurulmur, əvvəlcə `OPEN_QUESTIONS.md` → "Park edilmiş ideyalar" bölməsinə yazılır.
