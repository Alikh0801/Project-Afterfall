# CLAUDE.md — Project: Afterfall

## Layihə

Third-person multiplayer extraction looter shooter (sci-fi survival / horror). **Pre-production:** kod hələ yoxdur, dizayn GDD v0.3 mərhələsindədir.

## Dil

- Layihə sahibi ilə **azərbaycanca** danış. Sənədlər azərbaycancadır; oyun terminləri (raid, loot, extraction, squad, PvPvE, crafting...) ingiliscə qalır.
- Kod, identifikatorlar, kod şərhləri və commit mesajları **ingiliscədir**.
- Sahibinin oyun hazırlamaq təcrübəsi yoxdur. Texniki anlayışları sadə dillə izah et, jarqonu açıqla.

## Əvvəlcə oxu

1. `docs/DECISIONS.md` — nə artıq qərarlaşdırılıb.
2. `docs/GDD.md` — sistemlərin təfərrüatı.
3. `docs/OPEN_QUESTIONS.md` — açıq suallar və risklər.

`GAME_BRIEF.md` təsdiqlənəndən sonra bu siyahının başına əlavə olunacaq. Hər dəyişiklikdən əvvəl onu oxu və dəyişikliyin hansı pillar-a xidmət etdiyini bir sətirlə de.

## Qaydalar

- **Qərarları sahib verir.** Variantları və onların nəticələrini göstər, tövsiyəni de, sonra gözlə.
- **[Təsdiq]** işarəli heç nəyi səssizcə dəyişmə. Dəyişiklik lazımdırsa, açıq soruş.
- Sahib yeni qərar verəndə, **eyni commit-də**:
  1. `docs/DECISIONS.md`-yə növbəti `D-` nömrəsi ilə sətir əlavə et (köhnə qərarı silmə; əvəz olunubsa, "Əvəz edilib" sütununu doldur);
  2. `docs/GDD.md`-də uyğun bölməni yenilə və **[Təsdiq]** ilə işarələ;
  3. sual `docs/OPEN_QUESTIONS.md`-dədirsə, onu oradan sil.
- `docs/GDD.md`-də hər bənd işarələnir: **[Təsdiq]** (sahibin qərarı), **[Təklif]** (təsdiqlənməyib), **[Balans]** (rəqəmlər testlə müəyyənləşəcək). Təsdiqlənməmiş ideyanı heç vaxt [Təsdiq] kimi yazma.
- **Miqyası qoru.** Yeni ideyanı dərhal qurma, `docs/OPEN_QUESTIONS.md` → "Park edilmiş ideyalar" bölməsinə yaz. Hər yeni sistemin dəyərini və qiymətini açıq de.
- **Fərqləndiriciləri qoru:** üsyançı yadplanetlilər ilə sığorta, Alien Reinforcement & Threat Escalation, hybrid alien ekosistemi. Rəqiblərə (xüsusilə ARC Raiders) çox bənzəyən istiqamətləri qeyd et.
- Repo **public**-dir. Şəxsi məlumatları, açarları və xarici söhbət linklərini repoya yazma.

## Texniki status

- Mühərrik: Unreal Engine 5 — **təklif**, təsdiqlənməyib.
- Planlaşdırılan `prototype/`: UE5-dən əvvəl əsas dövrü (səs → çağırışçı → dalğalar → extraction) yoxlamaq üçün brauzer prototipi.
- UE layihəsi əlavə olunanda `unreal/` qovluğunda olacaq. Onda `.uasset` və `.umap` üçün Git LFS və Unreal-a uyğun `.gitignore` lazım olacaq.
