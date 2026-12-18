# Açıq suallar, risklər və park edilmiş ideyalar

Bir sual cavablananda: cavab [DECISIONS.md](DECISIONS.md)-yə yeni qərar kimi yazılır, [GDD.md](GDD.md) yenilənir və sual buradan silinir.

---

## A. Dizayn sualları

| # | Sual | Hazırkı təklif | GDD |
|---|---|---|---|
| Q-01 | Sığortalı əşyanı başqa oyunçu götürüb, amma çıxara bilməyibsə (məs. özü də ölüb), sığorta qüvvədə qalırmı? | ChatGPT: bəli, əşya xəritədən çıxarılmadıqca qüvvədədir | §7.2 |
| Q-02 | Sığorta maddəsi necə əldə edilir və nə qədər bahadır? | Bahalı və məhdud resurs | §7.2 |
| Q-03 | Bir raiddə neçə əşya sığortalamaq olar? Sığortalana bilməyən əşyalar varmı? | ChatGPT: raid başına limit; bəzi nadir və unikal əşyalar istisna | §7.2 |
| Q-04 | Qaytarılan əşya bazaya nə vaxt çatır? | Raid bitəndən müəyyən vaxt sonra | §7.2 |
| Q-05 | Dəstək dalğalarında neçə düşmən olur, intervalları nədir, eyni anda maksimum neçə düşmən ola bilər? | Testlə müəyyənləşəcək | §8.5 |
| Q-06 | Təhlükə göstəricisi səs kəsiləndə azalırmı? Çağırışçı öləndə dərhal sıfırlanır, yoxsa tədricən? | — | §8.5 |
| Q-07 | Oyunçu çağırışçını necə tanıyır? | ChatGPT: adi düşmənlər arasında gizlənir, səs siqnalı ilə yerini qismən büruzə verir | §8.2 |
| Q-08 | Extraction növləri (Permanent / Conditional / Emergency) qəbul olunurmu? | ChatGPT təklifi | §6 |
| Q-09 | Temporary Alliance ayrıca sistem olacaq, yoxsa oyunçular səsli çat və jestlərlə razılaşacaqlar? | — | §5.3 |
| Q-10 | Xəritə başına oyunçu sayı və raid müddəti nə qədərdir? | 20–30 oyunçu, 25–40 dəqiqə (fərziyyə) | §5.1 |
| Q-11 | Oyunçular bir-birinin bazasını ziyarət edə bilərmi? | Hələ təsdiqlənməyib | §11 |
| Q-12 | Hansı platforma: PC, konsol, mobil? | ChatGPT soruşmuşdu, cavab verilməyib | §1 |
| Q-13 | Mühərrik: Unreal Engine 5, yoxsa başqa? | UE5 (təklif) | §14 |
| Q-14 | Layihənin məqsədi: kommersiya, öyrənmə, yoxsa əvvəlcə ideyanı reallaşdırmaq? Komanda və büdcə necədir? | ChatGPT soruşmuşdu, cavab verilməyib | — |
| Q-15 | Yekun üç pillar hansılardır? | `GAME_BRIEF.md`-də seçiləcək | §1 |

---

## B. Lore sualları

| # | Sual | Variantlar | ChatGPT təklifi |
|---|---|---|---|
| L-01 | Yadplanetlilərin mənşəyi | Həşəratabənzər bioloji növ / inkişaf etmiş sivilizasiya / kollektiv şüurun idarə etdiyi müxtəlif növlər | Kollektiv şüura malik bioloji ekosistem |
| L-02 | İnsanlığın vəziyyəti | Vahid yeraltı təşkilat / müstəqil koloniyalar / fərqli ideologiyalı fraksiyalar | Bir neçə müstəqil koloniya; bir hissəsi sadəcə sağ qalmaq, digərləri Yeri geri almaq istəyir |
| L-03 | Əsas hekayə | Sağ qalmaq / planeti geri almaq / işğalın sirrini araşdırmaq | Hekayə tədricən yadplanetlilərin mənşəyini və işğalın səbəbini açır |
| L-04 | Üsyançı yadplanetlilər kimlərdir, niyə kömək edirlər? | — | Gələcəkdə ayrıca gizli süjet xətti ola bilər |

Növbəti addım kimi ayrıca **Lore & Worldbuilding** sənədi təklif olunub.

---

## C. Risklər

*Claude-un 2026-12-18 tarixli rəyi. Bunlar qərar deyil, diqqət tələb edən məqamlardır.*

| # | Risk | Niyə vacibdir | Mümkün yol |
|---|---|---|---|
| R-01 | **Miqyas** | Realistik UE5 qrafikası, full PvP-li online oyun, xəritədə 20–30 oyunçu, dedicated serverlər, bazar və anti-cheat birlikdə studiya səviyyəli işdir. Sahibinin oyun hazırlamaq təcrübəsi yoxdur. | Əvvəlcə fərqləndirici dövrü kiçik prototipdə yoxlamaq, multiplayer-i sonraya saxlamaq |
| R-02 | **Rəqabət və fərqlənmə** | ARC Raiders (Embark Studios, 2025) da third-person PvPvE extraction shooter-dir: yeraltı şəhərdən insan olmayan təhlükənin ələ keçirdiyi yer üzünə raid edilir. Afterfall-un əsas çərçivəsi ona çox yaxındır. | Fərqləndiriciləri önə çəkmək: üsyançı yadplanetlilər, çağırışçı sistemi, canlı alien ekosistemi |
| R-03 | **Səsdən silah kimi istifadə (griefing)** | Oyunçu başqa squad-ın yanında qəsdən səs-küy salıb dalğaları onların üstünə göndərə bilər. | Bunun taktika, yoxsa griefing olduğuna qərar vermək; təhlükəni səs mənbəyinə bağlamaq |
| R-04 | **Dalğaların "farm" edilməsi** | Çağırışçı sağ qaldıqca dalğalar bitmirsə, oyunçular loot üçün mini-boss-ları təkrar-təkrar öldürə bilərlər. | Çağırılan düşmənlərin loot-unu azaltmaq və ya ümumiyyətlə verməmək |
| R-05 | **Susdurucu (suppressor) meta** | Səs PvP-ni bahalı edirsə, susdurucu hamı üçün məcburi seçimə çevriləcək. | Susdurucu, melee və səssiz silahlar üçün ayrıca səs qaydaları |
| R-06 | **İqtisadiyyat** | Valyutanın oyuna girdiyi və çıxdığı yerlər hesablanmayıb; sığortanın qiyməti də buna bağlıdır. | Sadə iqtisadiyyat simulyasiyası (faucet/sink) |
| R-07 | **Hər şey kağız üzərindədir** | Səs və çağırışçı mexanikasının əyləncəli olub-olmadığı yalnız oynayaraq bilinə bilər. | UE5-dən əvvəl brauzer prototipi |

---

## D. Park edilmiş ideyalar

Müzakirə zamanı yaranan, amma hələ qurulmayacaq ideyalar buraya yazılır. Hər biri sonradan **keep / drop / park** qərarı alır.

*Hələ yoxdur.*
