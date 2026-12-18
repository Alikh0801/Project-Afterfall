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
| Q-06 | Təhlükə göstəricisi səs kəsiləndə azalırmı? Çağırışçı öləndə dərhal sıfırlanır, yoxsa tədricən? | — Prototip v0.2.1-də (6 rəqib bot) problem göründü: rəqiblər çağırışçıları ilk dəqiqələrdə oyadır, təhlükə azalmadığı üçün onlar raid boyu dalğa çağırır və xəritədə 3-cü dəqiqədən sonra 42–74 yadplanetli yığılır (əvvəl ~17). Bu sual indi daha vacibdir | §8.4, §8.5 |
| Q-07 | Oyunçu çağırışçını necə tanıyır? | ChatGPT: adi düşmənlər arasında gizlənir, səs siqnalı ilə yerini qismən büruzə verir. Prototip v0.2.1-də sınanır: hər çağırışçının yanında 1 stalker + 2 swarmling gəzir, tıqqıltısı eşidilir | §8.2 |
| Q-08 | Extraction növləri (Permanent / Conditional / Emergency) qəbul olunurmu? | ChatGPT təklifi | §6 |
| Q-09 | Temporary Alliance ayrıca sistem olacaq, yoxsa oyunçular səsli çat və jestlərlə razılaşacaqlar? | — | §5.3 |
| Q-10 | Xəritə başına oyunçu sayı və raid müddəti nə qədərdir? | 20–30 oyunçu, 25–40 dəqiqə (fərziyyə) | §5.1 |
| Q-11 | Oyunçular bir-birinin bazasını ziyarət edə bilərmi? | Hələ təsdiqlənməyib | §11 |
| Q-14 | Komanda və büdcə necədir? Layihə üzərində kim işləyəcək? | Məqsəd D-25-də qərarlaşdırılıb, komanda və büdcə hələ açıqdır | — |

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
| R-05 | **Susdurucu (suppressor) meta** | Səs PvP-ni bahalı edirsə, susdurucu hamı üçün məcburi seçimə çevriləcək. | Susdurucu, melee və səssiz silahlar üçün ayrıca səs qaydaları. Prototip v0.2-də susdurucu var (D-27) və ölçülüb: ~300 px məsafədə fasiləsiz atəşdə çağırışçı susdurucusuz tapança ilə 14,5 san-də, susdurucu ilə 120 san ərzində heç vaxt NORMAL-a çatmadı; avtomatla 6,7 san əvəzinə 25 san-də çatdı. İlk sınaqda səs ×0,4 idi və avtomatla da 73 san çəkirdi, ona görə ×0,55-ə qaldırıldı. Sahibin playtest-i göstərməlidir: susdurucusuz raidə getmək mənalıdırmı? |
| R-06 | **İqtisadiyyat** | Valyutanın oyuna girdiyi və çıxdığı yerlər hesablanmayıb; sığortanın qiyməti də buna bağlıdır. | Sadə iqtisadiyyat simulyasiyası (faucet/sink) |
| R-07 | **Hər şey kağız üzərindədir** | Səs və çağırışçı mexanikasının əyləncəli olub-olmadığı yalnız oynayaraq bilinə bilər. | UE5-dən əvvəl brauzer prototipi — növbəti build kimi təsdiqlənib (D-23). v0.1 oynanılıb, v0.2 qurulub (`prototype/`, D-27), sahibin playtest-i gözlənilir |

---

## D. Park edilmiş ideyalar

Müzakirə zamanı yaranan, amma hələ qurulmayacaq ideyalar buraya yazılır. Hər biri sonradan **keep / drop / park** qərarı alır.

| Tarix | İdeya | Niyə sonra | Nə vaxt qayıtmaq |
|---|---|---|---|
| 2026-12-18 | **Təhlükə susanda azalsın** (prototipdə): azalan və azalmayan variantları müqayisə etmək | v0.2 üçün təklif olunub, sahib başqa işləri seçib (D-27). Q-06 açıq sual olaraq qalır | v0.2 playtest-indən sonra, təhlükə göstəricisi hələ də çox sərt hiss olunarsa. v0.2.1-də rəqiblər çoxalanda dalğaların yığılması göründü, ona görə sahibə yenidən təklif olunub |
| 2026-12-18 | **Səs-küylü extraction** (prototipdə): daha yaxın çıxış, amma işə salanda sirena çalır və çağırışçını oyadır | Eyni səbəb (D-27). Q-08 ilə bağlıdır: çıxış da risk qərarına çevrilirmi? | Extraction "çox asan" hiss olunanda |
| 2026-12-18 | **Canlı ekosistem** (prototipdə): yuvalar raid boyu yayılır, yaratıqlar səs-küylü yerlərə toplaşır | Böyük işdir; D-15-in (Hybrid Alien Ecosystem) 2D sınağı olardı | Əsas dövr (səs → çağırışçı → dalğa) playtest-də təsdiqlənəndən sonra, UE5-dən əvvəl son sınaq kimi |
