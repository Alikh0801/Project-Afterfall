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
| Q-05 | Nexorat-ın çağırdığı güclü canlılardan (normal canlı və mini-boss) xəritədə eyni anda ən çox neçəsi ola bilər? Dalğaların sayı və aralığı tam oyunda necə olacaq? (UE5 sandbox üçün qalanı D-43-dədir: NORMAL-da 3 normal canlı, HARD-da 2 mini-boss, eyni anda ən çox 30 Swarmer. HARD boss qayıdana qədər bağlıdır, D-74.) | Hələ hədd yoxdur. HARD bağlı olduğu üçün (D-74) uzun döyüşdə hər dövrdə yeni 3 KLYRVAX gəlir, onlar isə indi iki dəfə davamlıdır (D-73), ona görə bu sual vacibləşib. Boss-larla köhnə sınaq: HARD-da qalan oyunçuya hər dövrdə yeni 2 mini-boss gəlir. Sınaqda (2026-12-28) bu, təxminən hər 27 saniyədən bir oldu və 110 saniyəyə 8 mini-boss yığıldı. NORMAL-da hər 28–30 saniyədən bir 3 KLYRVAX gəldi, 75 saniyəyə 9 dənə oldu. Claude 6 tövsiyə edir. Prototipdə mini-boss-lar ümumi həddə (18) sayılmırdı. Canlılar qurulub, sahibin seçimini gözləyir | §8.3, §8.5 |
| Q-07 | Oyunçu Nexorat-ı necə tanıyır? | ChatGPT: adi düşmənlər arasında gizlənir, səs siqnalı ilə yerini qismən büruzə verir. Prototip v0.2.1-də sınanır: hər Nexorat-ın yanında 1 stalker + 2 swarmling gəzir, tıqqıltısı eşidilir | §8.2 |
| Q-08 | Extraction növləri (Permanent / Conditional / Emergency) qəbul olunurmu? | ChatGPT təklifi. Səs-küylü çıxış (Conditional-ın bir variantı) prototip v0.4-də sınanıb saxlanıldı (D-48, D-49); qalan növlər açıqdır | §6 |
| Q-09 | Temporary Alliance ayrıca sistem olacaq, yoxsa oyunçular səsli çat və jestlərlə razılaşacaqlar? | — | §5.3 |
| Q-10 | Xəritə başına oyunçu sayı nə qədərdir? (Raid müddəti D-70-dədir: 45 dəqiqə.) | 20–30 oyunçu (fərziyyə) | §5.1 |
| Q-11 | Oyunçular bir-birinin bazasını ziyarət edə bilərmi? | Hələ təsdiqlənməyib | §11 |
| Q-14 | Komanda və büdcə necədir? Layihə üzərində kim işləyəcək? | Məqsəd D-25-də qərarlaşdırılıb, komanda və büdcə hələ açıqdır | — |
| Q-15 | HARD mərhələsinin mini-boss-unun adı nə olsun? (Özü D-53-dədir, hazırda yeni modelini gözləyir, D-74. NORMAL-ın canlısı KLYRVAX-dır, D-54.) | Sahib sonra seçəcək, o vaxta qədər layihədə MiniBoss adlanır. Claude-un variantları: GRAVOTH, MOLGRAX | §8.3 |
| Q-16 | UE5 sandbox-da başlanğıc nöqtəsi harada olsun: D-30-dakı kimi qərb kənarında, yoxsa indiki kimi xəritənin ortasına yaxın (X -450)? | Claude: qərb kənarına qaytarmaq, Nexorat-a qədər daha çox yol olar | §15 |
| Q-18 | Yeni xəritədə (D-57, D-62) qalan çıxışlar və xəritə hadisələri harada olsun, Nexorat cəmi neçə olsun? (Loot bütün xəritədədir, D-58 və D-70; ilk çıxış, Metro, D-60-dadır; 1 Nexorat xəstəxananın yanındakı bənövşəyi zonadadır, D-72.) | Dizaynda 5 çıxış (ikisi yenidir: Tunel, Şimal yolu) və 4 hadisə var: şlüzü bağlamaq, elektriki qoşmaq, karusel, karxanada partlayış. Metrodan başqa hamısı təklifdir. Xəritə bütöv qurulub (D-62). Canlılar artıq yeni xəritədədir (D-72), Nexorat-sız daha üç bənövşəyi zona var. 80 m-lik eşitmə ilə (D-76) dörd zonanın dairələri demək olar üst-üstə düşmür, yəni bir atəş, adətən, yalnız bir Nexorat çağırar. Qalanı: həmin zonalara da Nexorat qoymaq və ya növbəti çıxışı qurmaq | §15 |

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
| R-02 | **Rəqabət və fərqlənmə** | ARC Raiders (Embark Studios, 2025) da third-person PvPvE extraction shooter-dir: yeraltı şəhərdən insan olmayan təhlükənin ələ keçirdiyi yer üzünə raid edilir. Afterfall-un əsas çərçivəsi ona çox yaxındır. Üstdən kamera (D-44) Afterfall-u görünüşdə ARC Raiders-dən uzaqlaşdırır, amma Zero Sievert kimi top-down extraction shooter-lərə yaxınlaşdırır. | Fərqləndiriciləri önə çəkmək: üsyançı yadplanetlilər, Nexorat sistemi, canlı alien ekosistemi |
| R-03 | **Səsdən silah kimi istifadə (griefing)** | Oyunçu başqa squad-ın yanında qəsdən səs-küy salıb dalğaları onların üstünə göndərə bilər. | Bunun taktika, yoxsa griefing olduğuna qərar vermək; təhlükəni səs mənbəyinə bağlamaq |
| R-04 | **Dalğaların "farm" edilməsi** | Nexorat sağ qaldıqca dalğalar bitmirsə, oyunçular loot üçün mini-boss-ları təkrar-təkrar öldürə bilərlər. | Çağırılan düşmənlərin loot-unu azaltmaq və ya ümumiyyətlə verməmək |
| R-05 | **Susdurucu (suppressor) meta** | Səs PvP-ni bahalı edirsə, susdurucu hamı üçün məcburi seçimə çevriləcək. | Susdurucu, melee və səssiz silahlar üçün ayrıca səs qaydaları. Prototip v0.2-də susdurucu var (D-27) və ölçülüb: ~300 px məsafədə fasiləsiz atəşdə Nexorat susdurucusuz tapança ilə 14,5 san-də, susdurucu ilə 120 san ərzində heç vaxt NORMAL-a çatmadı; avtomatla 6,7 san əvəzinə 25 san-də çatdı. İlk sınaqda səs ×0,4 idi və avtomatla da 73 san çəkirdi, ona görə ×0,55-ə qaldırıldı. Sahibin playtest-i göstərməlidir: susdurucusuz raidə getmək mənalıdırmı? |
| R-06 | **İqtisadiyyat** | Valyutanın oyuna girdiyi və çıxdığı yerlər hesablanmayıb; sığortanın qiyməti də buna bağlıdır. | Sadə iqtisadiyyat simulyasiyası (faucet/sink) |
| R-07 | **Hər şey kağız üzərindədir** | Səs və Nexorat mexanikasının əyləncəli olub-olmadığı yalnız oynayaraq bilinə bilər. | UE5-dən əvvəl brauzer prototipi — növbəti build kimi təsdiqlənib (D-23). v0.1 və v0.2.1 oynanılıb (`prototype/`): sahibin rəyi ilə Nexorat və raidin canlılığı düzəldilib (D-27, D-28). Prototip mərhələsi D-29 ilə bağlandı. Açıq qalan: dövr 3D-də, üstdən bucaqlı kamera ilə (D-44) də işləyirmi? UE5 sandbox-ı Modul 3-də bunu yoxlayır |
| R-08 | **Üçüncü tərəf assetləri və public repo** | Fab-ın standart lisenziyası ilə alınan assetləri oyunda işlətmək olar, amma faylların özünü hamıya paylaşmaq olmaz. Repo public-dir: əsl `unreal/` layihəsi repoya düşəndə bu assetlər push olunsa, lisenziya pozulur. Bəzi Fab assetləri CC lisenziyalıdır və ola bilər ki, bu qayda onlara aid deyil; hər paketin lisenziyası ayrıca yoxlanmalıdır. CC BY lisenziyası müəllifin adını tələb edir: oyun yayımlananda credits siyahısı lazımdır, adlar `UE5_LEARNING_PLAN.md`-dədir (Modul 5). İndi sandbox repoya düşmür, ona görə risk hələ başlamayıb. | Qərar `unreal/` yaradılmazdan əvvəl lazımdır: (1) UE layihəsini ayrıca private repoda saxlamaq; (2) üçüncü tərəf assetlərini `.gitignore` ilə repodan kənarda saxlamaq və lazım olan paketlərin siyahısını repoda yazmaq; (3) public repoda yalnız öz yaratdığımız və ya CC0 assetlər |

---

## D. Park edilmiş ideyalar

Müzakirə zamanı yaranan, amma hələ qurulmayacaq ideyalar buraya yazılır. Hər biri sonradan **keep / drop / park** qərarı alır.

| Tarix | İdeya | Niyə sonra | Nə vaxt qayıtmaq |
|---|---|---|---|
| 2026-12-19 | **Nişan rejimi**: sağ siçan basılı ikən kamera çiyinə yaxınlaşır, personaj kameranın baxdığı tərəfə dönür və yana addımlayır (ARC Raiders-dəki kimi) | Silah hələ yoxdur, silahsız nişanın faydası azdır (D-36) | D-44 ilə third-person kamera ləğv edildi və bu ideya aktual deyil. Növbəti baxışda silinə bilər |
| 2026-12-19 | **Azərbaycan hərfləri olan şrift**: Unreal-ın standart şriftində (Roboto) böyük **Ə** yoxdur və kvadrat kimi görünür. Kiçik ə, ş, ğ, ı, İ isə düzgündür. Bütün hərfləri olan şrift (məsələn, Noto Sans) qoşulsa, mətnlərdə böyük Ə də işlədilə bilər | Hələlik HUD mətnlərində böyük Ə işlədilmir (D-37). Şrift seçimi oyunun görünüşü ilə birlikdə həll olunmalıdır | D-61 ilə oyundakı yazılar ingiliscə oldu və bu ideya aktual deyil. Növbəti baxışda silinə bilər |
| 2026-12-24 | **Nexorat divarda və tavanda gəzir** (sahibin konsepti): binaların divarlarına və tavanına çıxıb oradan dinləyir. Sadə variantı da müzakirə olundu: hazır nöqtələrdən binaların damına tullanmaq | Unreal-ın yol tapma sistemi (Nav Mesh) yalnız yerdə işləyir. Divarda gəzmək üçün xüsusi hərəkət sistemi lazımdır, çox güman C++ ilə (D-41) | Modul 6-da (C++), və ya Nexorat-ı tapmaq "çox asan" hiss olunanda |
| 2026-12-24 | **Nexorat-ın adaptiv texnologiyası** (sahibin konsepti) | Nə etdiyi hələ müəyyən deyil (D-41) | Sahib bunu təsvir edəndə; ən gec dalğalar və mini-boss-lar qurulanda |
| 2026-12-28 | **Təhlükə rəqəmlərinin düzəlişləri** (Claude-un təklifi, sahib Play-də NORMAL mərhələni görə bilmədiyini və Nexorat-ın tez öldüyünü deyəndən sonra): 1) atəş göstəricini 0,8 yox, 2 artırsın: NORMAL 43 yox, 17 atəşdən sonra, HARD 84 yox, 34 atəşdən sonra başlayar; 2) kənardan gələn canlılar kisələr narıncı olandan 5 saniyə sonra gəlsin, kisələrin dolmasını gözləməsin; 3) NORMAL dalğası gəlməmiş HARD başlamasın (HARD hələlik bağlıdır, D-74; boss qayıdanda bu sual yenidən açılır: fasiləsiz atəşdə NORMAL cəmi 7 saniyə çəkir). Dördüncü təklif, Nexorat-ın canı, D-72 ilə həll olunub (600). Claude-un qeydi: bu saylar tək atəş üçün hesablanıb, full auto (D-67) eyni sayda gülləni daha tez atır, ona görə balansda yenidən ölçülməlidir | Sahib: vacib deyil, sonra düzəltmək olar. Əvvəlcə növbəti addımlar (D-50). O vaxt adi oyunda NORMAL gec başlayırdı; D-67 və D-72-dən sonra isə tez başlayır | Modul 3-ün bütün canlıları hazır olanda, rəqəmlərin ümumi balansında |
| 2026-12-28 | **Sirenalı extraction-ın qurulması** (D-51; mexanika [Təsdiq]-dir, yalnız vaxtı təxirə salınıb). Qurulanda sahib iki şeyi seçəcək. Yeri: mərkəz, yaşayış binası ilə xarabanın arası (Claude-un tövsiyəsi), anbarın solu və ya soldakı küçə. Qaydası: adi çıxışlardakı kimi E ilə siqnal, sirena bütün gözləmə boyu çalır (Claude-un tövsiyəsi, D-35), və ya prototipdəki kimi platformada 8 saniyə dayanmaq | Sahib: "bunu sonraya saxlayaq" | Sahib qayıtmaq istəyəndə |
| 2026-12-28 | **Canlı ekosistemin qurulması** (D-51; mexanika [Təsdiq]-dir, yalnız vaxtı təxirə salınıb): güclü səslərin yeri yadda qalır, orada yeni yuvalar böyüyür, gəzən canlılar oraya toplaşır. Qurulanda sahib yuvaların harada və necə böyüyəcəyini seçəcək | Sahib: "bu da indiki mərhələ üçün vacib deyil" | Sahib qayıtmaq istəyəndə |
| 2027-01-01 | **Qalan ekipman yerləri** (D-64): tapança, dəbilqə və zirehi tapıb geyinmək. Yerləri loot pəncərəsində var, amma hələ boşdur | Zərərin azalması və ikinci silah sistemi də lazımdır, sahib bunu sonrakı addıma saxladı | Modul 4-də və ya sahib qayıtmaq istəyəndə |
| 2027-01-01 | **Səslərin sonrakı hissəsi** (D-65, Claude-un qeydi): daha müxtəlif tüfəng səsi və güllənin dəymə səsləri üçün ödənişli paket, personajın nəfəs səsi, partlayış | Pulsuz dəstdə atəş variantları bir-birinə yaxındır, güllə dəymələri isə başqa yazılardan yığılıb. Nəfəs üçün uyğun pulsuz yazı tapılmadı, partlayış isə oyunda hələ yoxdur | Modul 5-də və ya sahib bu səsləri zəif sayanda |
| 2026-12-30 | **Canlıların yeni sürətlərlə balansı** (D-56): oyunçunun adi sürəti 4,5-dən 3,5 m/s-ə düşdü, mini-boss isə 3,6 m/s ilə qovur, yəni indi ondan aralanmaq üçün Shift lazımdır. Yeni sürətlərlə canlılara qarşı döyüş hələ yoxlanılmayıb | Rəqəm düzəlişləri növbəti addımlardan sonraya qalır (D-50) | Rəqəmlərin ümumi balansında, təhlükə rəqəmləri ilə birlikdə |
