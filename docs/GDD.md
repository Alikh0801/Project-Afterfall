# Project: Afterfall — Game Design Document v0.3

**Mərhələ:** Pre-production
**Son yenilənmə:** 2027-01-03
**Mənbə:** ChatGPT ilə aparılmış dizayn sessiyası (dekabr 2026), bu repoya köçürülüb və təmizlənib.

> **İşarələr**
> - **[Təsdiq]** — layihə sahibinin verdiyi qərar. Səssizcə dəyişdirilmir.
> - **[Təklif]** — müzakirə olunub, amma sahib hələ təsdiqləməyib.
> - **[Balans]** — rəqəmlər nümunədir, testlə müəyyənləşəcək.
>
> Bir səhifəlik xülasə: [GAME_BRIEF.md](../GAME_BRIEF.md). Qərarların qısa siyahısı: [DECISIONS.md](DECISIONS.md). Açıq suallar və risklər: [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md).

---

## 0. Xülasə

Yeraltında yaşayan insanlığın sağ qalmaq üçün yadplanetlilərin işğal etdiyi Yer səthinə ekspedisiyalar göndərdiyi, oyunçuların resurs topladığı, yadplanetlilərlə və digər oyunçularla mübarizə apardığı, şəxsi bazalarını inkişaf etdirdiyi **top-down multiplayer extraction looter shooter** (kamera üstdən, bucaq altında baxır, D-44).

**Əsas oyun prinsipi:** Yeraltı bazadan ekspedisiyaya çıx, işğal olunmuş dünyanı araşdır, resurs topla, digər oyunçular və yadplanetli canlılarla mübarizə apar, extraction vasitəsilə sağ qayıt və şəxsi bazanı inkişaf etdir.

---

## 1. Əsas parametrlər

| Sistem | Qərar | Status |
|---|---|---|
| Janr | Extraction Looter Shooter / Sci-Fi Survival / Horror | [Təsdiq] |
| Kamera | Üstdən, bir az bucaq altında (top-down); atmosfer: Project Zomboid, Zero Sievert (D-44) | [Təsdiq] |
| Vizual üslub | Realistic | [Təsdiq] |
| Oyun rejimi | Online multiplayer | [Təsdiq] |
| PvP | Full PvP (hər kəs hər kəsə hücum edə bilər) | [Təsdiq] |
| PvE | Yadplanetli AI düşmənlər | [Təsdiq] |
| Oyunçu münasibəti | Neutral — əvvəlcədən dost/düşmən yoxdur | [Təsdiq] |
| Squad | 1–4 nəfər | [Təklif] |
| Dünya | Hybrid (World Map + ayrıca raid regionları) | [Təsdiq] |
| Personaj | Classless | [Təsdiq] |
| Baza | Personal (hər oyunçunun öz yeraltı bazası) | [Təsdiq] |
| Ölüm | Insurance (üsyançı yadplanetlilər vasitəsilə) | [Təsdiq] |
| Ticarət | Player Market + Direct Trade | [Təsdiq] |
| Alien Ecosystem | Hybrid (daimi ərazilər + dinamik yayılma) | [Təsdiq] |
| Səs sistemi | Alien Reinforcement & Threat Escalation | [Təsdiq] |
| Mühərrik | Unreal Engine 5 | [Təsdiq] |
| Platforma | PC | [Təsdiq] |
| Layihənin məqsədi | İdeyanı mümkün qədər reallaşdırmaq | [Təsdiq] |

**Pillars [Təsdiq]** (D-22, [GAME_BRIEF.md](../GAME_BRIEF.md)):
1. **Hər raid risk qərarıdır** — daha çox loot, yoxsa sağ qayıtmaq?
2. **Səs-küyün qiyməti var** — atışma Nexorat-ı oyadır; PvP mümkündür, amma bahalıdır.
3. **Canlı yadplanetli dünya** — düşmənlər ekosistemdir, aralarında gizli müttəfiqlər (üsyançılar) da var.

Hər yeni xüsusiyyət ən azı bir pillar-a xidmət etməlidir. Bu üç pillar ChatGPT sessiyasındakı altı bəndlik siyahını (Survival, Exploration, Extraction, PvPvE, Personal progression, Alien ecosystem) əvəz edir.

---

## 2. Dünya və əsas ssenari

**[Təsdiq]** — sahibin ilkin ideyası:
- Kosmosun dərinliklərindən gələn həşəratabənzər canlılar və yaratıqlar Yer kürəsini işğal edib.
- Sağ qalan insanlar yeraltında yaşayır.
- Onlar yer üzünə çıxır, işğal olunmuş dünyadan dəyərli materiallar toplayır və xəritədəki müəyyən çıxış yerlərindən yeraltına enməyə çalışırlar.

**[Təklif]** — ChatGPT-nin genişləndirməsi:
- İşğal planetin ekosistemini dəyişib, şəhərlər dağılıb, yadplanetlilər müxtəlif ərazilərdə məskunlaşıb.
- Yeraltı koloniyalar resurslarını tədricən itirir və ekspedisiya göndərməyə məcburdur.
- Oyunçu ekspedisiya qruplarından birinin üzvüdür.

Lore (yadplanetlilərin mənşəyi, insan koloniyaları, əsas hekayə) hələ açıqdır, bax: [OPEN_QUESTIONS.md → Lore](OPEN_QUESTIONS.md#b-lore-sualları).

---

## 3. Əsas gameplay loop

1. **Personal Underground Base** — hazırlıq, crafting, avadanlıq seçimi, sığorta.
2. **World Map** — region və raid seçimi.
3. **Multiplayer Raid** — squad, PvP, PvE, araşdırma və loot.
4. **Loot & Extraction** — toplananları çıxış nöqtəsinə qədər qorumaq.
5. **Personal Progression** — baza, personaj və avadanlıq inkişafı → növbəti ekspedisiya.

Əsas gərginlik: oyunçu daima seçim qarşısındadır — daha çox resurs üçün risk etsin, yoxsa topladığını qoruyub geri qayıtsın?

---

## 4. Dünya strukturu — Hybrid World **[Təsdiq]**

Bir böyük dünya xəritəsi var, oyunçular onun regionlarına ayrıca raid instansiyaları ilə daxil olurlar.

### 4.1 World Map **[Təklif]**
Yeraltı bazadan görünür. Burada:
- regionlar və onların təhlükə səviyyəsi;
- resurs potensialı haqqında məlumat;
- aktiv ekspedisiyalar və xüsusi hadisələr;
- yeni regionların açılması.

### 4.2 Raid regionları **[Təklif]**

| Region | Xüsusiyyət | Əsas loot | Təhlükə |
|---|---|---|---|
| Dead City | Dağıdılmış şəhər, yaşayış binaları, köhnə hərbi obyektlər | Elektronika, silah hissələri | Orta |
| Industrial Wasteland | Zavodlar, enerji stansiyaları | Metal, mexaniki komponentlər | Orta-yüksək |
| Infected Forest / Zone | Mutasiyaya uğramış təbiət | Bioloji materiallar | Yüksək |
| Research Complex | İşğaldan əvvəlki laboratoriyalar | Nadir texnologiyalar, keçmiş haqqında məlumat | Çox yüksək |
| Alien Territory / Hive | Yadplanetli koloniyaları | Xüsusi bioloji nümunələr | Ekstremal |

Hər raidin öz oyunçu qrupları, loot yerləşməsi və extraction nöqtələri olur.

**Texniki qərar [Təklif]:** ilk versiyada fasiləsiz açıq dünya qurulmur. World Map + instansiyalı raid sistemi daha idarəolunan başlanğıcdır.

---

## 5. Multiplayer — Open PvPvE

**[Təsdiq]** Full PvP + neutral münasibət: eyni raiddə qarşılaşan iki qrup bir-birinə kömək edə, resurs mübadiləsi edə və ya döyüşə bilər. Heç kim digərinə etibar etməyə məcbur deyil.

### 5.1 Server parametrləri **[Balans]**

| Parametr | İlkin fərziyyə |
|---|---|
| Xəritə başına oyunçu | 20–30 |
| Squad | 1–4 nəfər (solo da mümkündür) |
| Raid müddəti | 45 dəqiqə (D-70) |
| Extraction | Bir neçə sabit və şərti çıxış |

### 5.2 Qarşılaşma ssenariləri **[Təklif]**
- **Cooperation** — iki qrup təhlükəli ərazidə müvəqqəti əməkdaşlıq edir.
- **Competition** — eyni resurs və ya obyekt uğrunda yarış.
- **Conflict** — bir qrup loot üçün digərinə hücum edir.

### 5.3 Temporary Alliance **[Təklif]**
Raid zamanı müvəqqəti, məcburi olmayan razılaşma. Oyunçular bir-birinə hücum etmədən eyni ərazidə hərəkət edə, birlikdə yadplanetlilərə qarşı vuruşa bilərlər. Xəyanət həmişə mümkündür.

Əməkdaşlığa əsas təşviq süni qayda deyil, **səs sistemidir** (bax §8).

---

## 6. Extraction **[Təklif]**

| Növ | Təsvir |
|---|---|
| **Permanent** | Xəritədə sabit yerlər. Hər raiddə istifadə olunur; bəzilərinin şərtləri ola bilər. |
| **Conditional** | Resurs və ya tapşırıq tələb edir (məs. elektrik enerjisini bərpa etmək, giriş kartı). Əlavə vaxt və resurs aparır. |
| **Emergency** | Xüsusi hadisə ilə qısa müddətə açılır. Oyunçuları bir nöqtəyə toplayıb qarşıdurma ehtimalını artırır. |

Məqsəd: oyunçu sadəcə "xəritənin sonuna" getmir, hansı çıxışın ona uyğun olduğuna qərar verir.

**Sirenalı extraction [Təsdiq] (D-48, D-49):** sahib prototip v0.4-də sınayıb saxladı. UE5 sandbox-da Modul 3 bitəndən sonra qurulur (D-51). Daha yaxın çıxış, amma orada gözləyəndə sirena çalır, yadplanetlilər səsə gəlir və Nexorat-ın təhlükəsi artır. Yəni çıxış seçimi də risk qərarıdır (pillar 1, pillar 2). Bu, Conditional növünün bir variantıdır: şərt resurs deyil, səs-küydür. Rəqib botlar bu çıxışdan istifadə etmir. **[Balans]:** prototipdə çıxış şəhərin ortasındakı yol ayrıcındadır, gözləmə 8 saniyədir. Sirena hər saniyə 1100 px radiusda çalır, hər dəfə Nexorat-ın göstəricisinə +3 əlavə edir. Zonada dayanıb ən yaxın yadplanetliyə atəş açan bot 12 raiddən 9-da çıxdı. Fərq: vaxt aparan və diqqət çəkən çıxışlar başqa extraction oyunlarında da var; bizdə sirena birbaşa Nexorat-ın təhlükə sistemini qaldırır (Alien Reinforcement).

**UE5 sandbox-da Metro çıxışı [Təsdiq] (D-60):** yeni xəritənin ilk çıxışıdır: qapıya yaxınlaşırsan, radio ilə çağırırsan və qapı açılana qədər gözləyirsən. Qaydası §15-dədir.

---

## 7. Ölüm və sığorta — üsyançı yadplanetlilər

### 7.1 Ölümün nəticəsi **[Təklif]**

| Əşya | Ölüm zamanı |
|---|---|
| Raid zamanı tapılan loot | İtirilir |
| Raidə aparılan silah, zireh | İtirilir (sığortalanıbsa — §7.2) |
| Sursat və tibbi vasitələr | İtirilir |
| Baza anbarındakı əşyalar | Qorunur |
| Kosmetik əşyalar | Qorunur |
| Daimi açılmış texnologiyalar | Qorunur |

**UE5 sandbox-da can və ölüm [Təsdiq] (D-40):** oyunçunun 100 canı var. Can HUD-un sol aşağısında yazı və zolaq kimi görünür, 35-dən aşağı düşəndə zolaq qırmızı olur. Zərbə alanda ekran qısa müddət qırmızı yanıb-sönür. Can bitəndə personaj yıxılır və 1,5 saniyə sonra qırmızı ÖLDÜN ekranı açılır. Daşıdığı loot MIA-dakı kimi itir: ekranda itən hər əşya öz dəyəri ilə və cəmi yazılır (pillar 1). Sığorta Modul 4-də gəlir. Qırmızı yanıb-sönmə, yıxılma və qırmızı zolaq Claude-un əlavəsidir, sahib Play-dən sonra qəbul etdi. **[Balans]:** 100 can və 1,5 saniyəlik gecikmə Play ilə yoxlanıb dəyişəcək.

### 7.2 Sığorta sistemi **[Təsdiq]**

**Hekayə:** Yadplanetlilərin hamısı insanlara qarşı deyil. Aralarında işğala qarşı çıxan və gizli şəkildə insanlara kömək edən **üsyançılar** var. Onlar insanlarla açıq əlaqə saxlamır, yalnız xüsusi maddələr və texnologiyalar vasitəsilə kömək edirlər.

**Mexanika:**
1. Oyunçu raidə girməzdən əvvəl seçdiyi əşyanı **xüsusi maddə** ilə işarələyir. Bu işarə üsyançılara görünən bioloji nişandır.
2. Oyunçu raiddə huşunu itirərsə (ölərsə) və ya əşyanı özü harasa atarsa, işarələnmiş əşya üsyançıların diqqətini çəkir.
3. Raid bitəndən sonra üsyançılar əşyanı gizlicə götürür.
4. Əşya **tam şəkildə** oyunçunun şəxsi bazasına qaytarılır.

**Qaytarılma şərtləri [Təsdiq]:**
- əşya raid başlamazdan əvvəl işarələnib;
- əşya raid sonuna qədər xəritədə qalıb;
- əşyanı başqa oyunçu götürüb uğurla extraction etməyib.

**Sığorta bahalıdır [Təsdiq].**

Nəticə: işarələmə raiddən əvvəl edildiyi üçün raid zamanı tapılan loot sığortalanmır. Bu, extraction-un risk-mükafat balansını qoruyur. Başqa oyunçu sığortalı əşyanı götürüb çıxarsa, əşya onda qalır, yəni PvP-nin mənası itmir.

**Açıq:** əşyanı başqa oyunçu götürüb, amma çıxara bilməyibsə nə olur? Sığortanın limiti və istisnaları da hələ müəyyən deyil, bax: [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md).

> **Qeyd:** v0.3-dən əvvəl ChatGPT valyuta ilə işləyən Standard/Advanced sığorta modelini təklif etmişdi. Bu model sahibinin üsyançı yadplanetlilər versiyası ilə əvəz olunub.

---

## 8. Səs və təhlükə — Alien Reinforcement & Threat Escalation System **[Təsdiq]**

**Məqsəd:** PvP-ni qadağan etmədən ona real qiymət qoymaq. Atışma və lazımsız səs-küy ətrafdakı təhlükəni artırır, ona görə oyunçular lazımsız döyüşdən qaçır və təbii olaraq əməkdaşlığa meyl edirlər.

### 8.1 Səs səviyyələri **[Təklif]**

| Hərəkət | Səs | Yadplanetlilərə təsiri |
|---|---|---|
| Yavaş yerimək | Aşağı | Yaxın məsafədə aşkarlana bilər |
| Qaçmaq | Orta | Ətrafdakı varlıqların diqqətini çəkə bilər |
| Atəş açmaq | Yüksək | Ərazidəki düşmənləri cəlb edə bilər |
| Partlayış | Çox yüksək | Böyük ərazidə reaksiya yaradır |
| Qapı və mexanizmlər | Dəyişkən | Yaxınlıqdakı varlıqları xəbərdar edə bilər |

**UE5 sandbox-da səs hadisələri [Təsdiq] (D-39):** addımlar, qutu axtarışı və atəş Unreal-ın səs hadisəsi (`Report Noise Event`) kimi göndərilir. Səs ekranda görünmür: nə halqa, nə HUD göstəricisi var (sahibin istəyi: bu, qeyri-professional görünər). Oyunçu nə qədər səs saldığını hərəkət rejimindən bilir: qaçış ən səs-küylü, əyilmə ən səssizdir (pillar 2). **[Balans]:** radiuslar prototipdən götürülüb (1 px ≈ 3,3 sm): əyilib yerimək 1 m, yerimək 3 m, qaçmaq 8,5 m, qutu axtarmaq 4,7 m (hər 0,6 s), atəş 20 m. Addım səsi təxminən hər 0,42 s-dən bir çıxır: əyiləndə daha seyrək (×1,4), qaçanda daha tez-tez (×0,8). Nexorat eyni səsləri çox uzaqdan eşidir, onun məsafələri §8.2-dədir (D-72).

**Oyunçu öz səs-küyünü eşidir [Təsdiq] (D-65):** yuxarıdakı qayda canlıların nə eşitdiyini deyir, D-65 isə oyunçunun nə eşitdiyini. İkisi ayrı qurulub, amma eyni şeyi bildirir: qaçış uca, əyilmə sakitdir, atəş isə hər şeydən ucadır. Yəni oyunçu risk götürdüyünü ekrandan yox, qulağından bilir (pillar 2). Hansı səthin üstündə gəzməyin canlılar üçün hələ fərqi yoxdur.

**Susdurucu [Təsdiq] (D-27):** atəş səsini azaldan susdurucu seçimi var. Hamı üçün məcburi seçimə çevrilib-çevrilmədiyi playtest-də yoxlanılır (bax: [OPEN_QUESTIONS.md → R-05](OPEN_QUESTIONS.md#c-risklər)).

**Prototipdə necə işləyir [Təklif]:** düşərgədə alınır və hər iki silaha taxılır. Zireh kimi risk altındadır: ölsən itirilir, amma sığortalana bilər.

**Prototip rəqəmləri [Balans]:** qiyməti 200 kredit; atəşin səs radiusunu ×0,55 edir (tapança 620 → 341 px, avtomat 760 → 418 px); zərəri ×0,85 edir.

### 8.2 Nexorat (əvvəlki adı: çağırışçı)
**[Təsdiq]** Xəritədə eşitmə qabiliyyəti yüksək yaratıqlar var. Onlar səs-küyü eşidəndə aktiv zonaya dəstək çağırırlar.

**Davranış [Təklif]:** səsi aşkarlayır → səs gələn yerə hərəkət edir → hədəfi təsdiqləyir → siqnalla dəstək çağırır → zona təhlükəsi artır.

**Tapılması [Təklif]:** Nexorat adi düşmənlərin arasında gizlənə, mövqeyini dəyişə və xüsusi səs siqnalları ilə yerini qismən büruzə verə bilər.

**Adı [Təsdiq] (D-40):** bu yaratığın adı **Nexorat**-dır. Əvvəl "çağırışçı" (Caller) adlanırdı. D-01…D-39-da, 2D prototipdə və köhnə tarixçə qeydlərində köhnə ad qalır. Dəstəyi Nexorat özü buraxır: kiçik həşəratlar (Swarmer, §8.3) onun kisələrindən çıxır. Xəritədə öz-özünə Swarmer olmur.

**Sahibin konsepti (2026-12-20):** təxminən 2,2 m boyunda yaratıq. Radara bənzəyən eşitmə orqanları var, kisələrində 20 Swarmer daşıyır, divarlarda və tavanda gəzə bilir, adaptiv texnologiyası var. Boy, radar qulaqlar və 20 Swarmer Modul 3-ün Nexorat tapşırığında quruldu **[Təsdiq] (D-41)**, 3D modeli isə D-72 ilə gəldi. Divarda və tavanda gəzmək sonraya saxlanıldı (D-41, bax: [OPEN_QUESTIONS.md → D](OPEN_QUESTIONS.md#d-park-edilmiş-ideyalar)). Adaptiv texnologiya **[Təklif]** olaraq qalır.

**UE5 sandbox-da davranış [Təsdiq] (D-41, D-43, D-72, D-76):** qayda sahibindir. Nexorat səs eşidəndə hədəfə doğru **qaçır**. Səsə kifayət qədər yaxınlaşanda kisələrindən 10 Swarmer-i hədəfin yaxınlığına atır və dərhal qaçıb gizlənir. 5 saniyə sonra gizləndiyi yerdən qalan 10-u da atır. NORMAL və HARD mərhələsində ikinci 10-un yerinə güclü canlılar çağırır (aşağıda və §8.3). Sonra kisələr 20 saniyəyə dolur və Nexorat bu vaxt gizli qalır: səsə getmir və atmır, amma eşitdiyi səslər təhlükə göstəricisini artırır (D-43, §8.5). Kisələr dolanda son vaxtlar səs olubsa, həmin səsə doğru irəliləyir, olmayıbsa, yeni səsi gözləyir: səssiz qalan oyunçunun üstünə yeni sürü gəlmir (pillar 2).
- **Eşitməsi [Təsdiq] (D-76):** Nexorat ən güclü eşidən canlıdır. Atəşi uzaqdan eşidir, əyilib yeriyən oyunçunu isə yalnız lap yaxında: səs-küyün qiyməti budur (pillar 2). Xəritə 400 × 300 m-dir: bir Nexorat atəşi onun təxminən 16%-indən eşidir, qalan yerdə oyunçu onu oyatmadan atışa bilir (pillar 1). Sakit səsləri, əsasən, özü də ekranda olanda eşidir, ona görə oyunçu niyə eşidildiyini anlayır (pillar 3). Əvvəlki məsafələr (D-72) təxminən iki dəfə böyük idi.

  | Səs | Nexorat | Başqa canlılar (D-39) |
  |---|---|---|
  | Atəş | 80 m | 20 m |
  | Sprint | 45 m | 8,5 m |
  | Qutu axtarışı | 20 m | 4,7 m |
  | Adi addım | 12 m | 3 m |
  | Əyilmiş addım | 5 m | 1 m |

  Məsafə düz xətlə ölçülür. Atəşi divar arxasından da eşidir. Başqa səslər divar arxasında zəifləyir: onları məsafənin yalnız 60%-indən eşidir.
- **Çağırışı [Təsdiq] (D-72):** NORMAL-da (boss qayıdanda HARD-da da, D-74) Nexorat iki ayaq üstə qalxır və bağırır. Oyunçu həm görür, həm eşidir ki, güclü canlılar gəlir (pillar 3). Canlılar uzun bağırtı başlayanda çıxır: Nexorat-ı ondan əvvəl öldürən oyunçunun üstünə heç kim gəlmir (pillar 1). Başqa vaxt Nexorat həmişə dörd ayaq üstədir.
- **Qaçır:** oyunçu 10 m-ə yaxınlaşanda və Nexorat onu görəndə qaçır. Oyunçu 14 m-dən uzaqlaşanda sakitləşir.
- **Küncə sıxılanda vurur:** qaçmağa yer qalmayanda və ya oyunçu lap yaxına gələndə özü hücum edir.
- **İlk mərmi [Təsdiq] (D-72):** kisələri dolu Nexorat-a ilk güllə dəyən kimi (məsafədən asılı olmayaraq) o, 10 Swarmer-i atır və ən yaxın gizli yerə qaçır: divar və ya bina arxasına, açıq binanın içinə. Sonrakı güllələr onun yolunu dəyişmir. Kisələr dolana qədər gizli qalır, görünsə yerini dəyişir. Uzaqdan atəşlə onu öldürmək çətindir: ona yaxınlaşmaq, yəni risk etmək lazımdır (pillar 1). Dəyməyən güllə onu yalnız kisələri boş olanda qorxudur.
- **Yeri [Təsdiq] (D-72):** Nexorat bənövşəyi zonanın, yəni yadplanetli bitkilərin olduğu yerin yanında çıxır, zonanı gəzir, yoxlayır və eşitdiyi səsə gedir. Yeni xəritədə hələlik 1 Nexorat var, xəstəxananın yanındakı zonada. Xəritədəki qalan zonalarda da Nexorat olub-olmayacağı açıqdır (Q-18). D-30 məhəlləsində o, anbar ilə Laboratoriya arasındakı keçiddədir (D-41).
- **Görünüş [Təsdiq] (D-72):** sahibin konsepti ilə qurulmuş 3D modeldir: 2,25 m hündürlük, tünd bədən, uzun ayaqlar, iki radar qulaq, arxasında parlayan kisələr. Dörd ayaq üstə yeriyir və qaçır, qaçışda arxa ayaqlar eyni anda tərpənmir. Swarmer-lər çıxdıqca kisələr bir-bir sönür, dolanda yenidən işıqlanır. Rəngi təhlükənin mərhələsini göstərir: EASY sarı, NORMAL narıncı, HARD qırmızı (D-43). Öləndə yan üstə yıxılır və yerdə qalır.

**[Balans]:** can 600 (30 güllə, bir daraq); sürət gəzəndə 1,8, səsə gedəndə və qaçanda 7 m/s (oyunçunun qaçışı da 7); səsə təxminən 15 m qalanda atır, Swarmer-lər hədəfin ətrafında 4,5 m-ə səpələnir; ikinci hissə 5 s sonra, çağırış onu heç kim görməyənə qədər, ən çoxu 8 s gözləyir; kisələr 20 s-yə dolur, sonra son 10 s-də eşitdiyi səsə gedir; qaçma 10 m, sakitləşmə 14 m; küncə sıxılanda və ya 3 m-dən yaxında hər 1,2 s-dən bir 25 zərər. Rəqəmlər UE5 sandbox-dandır və canlıların ümumi balansında yoxlanıb dəyişəcək. Yoxlanmayıb: əl ilə bütöv döyüş.

### 8.3 Dəstək mərhələləri **[Təsdiq]**

| Mərhələ | Kim gəlir | Məqsəd |
|---|---|---|
| **EASY** | Xırda, çox zəif, amma sürətli həşəratlar (Swarmer, D-40). Öldürmək asandır. Müəyyən zaman aralığında sayları artır. | Qısa aksiyon və ilk xəbərdarlıq |
| **NORMAL** | Normal canlı, bir qədər sürətli varlıqlar (KLYRVAX, D-54) | Oyunçunu mövqe seçməyə və resurs xərcləməyə məcbur etmək |
| **HARD** | **2 mini-boss.** Öldürmək çətindir, verdikləri zərər yüksəkdir. UE5 sandbox-da boss-un yeni modeli hazır olana qədər bu mərhələ bağlıdır (D-74). | Ciddi təhlükə; lazımsız döyüşdən çəkindirmək |

**[Təklif]** NORMAL üçün əlavə: daha yüksək zərər və kiçik həşəratlardan daha təhlükəli döyüş davranışı.

**Swarmer [Təsdiq] (D-40, D-42, D-73, D-75):** EASY-nin kiçik həşəratları Swarmer adlanır və onları Nexorat buraxır (§8.2). Səssiz raid təhlükəsizdir, səs-küy isə sürü gətirir (pillar 2). Nexorat-ın atdığı Swarmer yerə düşən kimi səs gələn yerə qaçır (D-41). Swarmer görür və eşidir. Səs eşidəndə səs gələn yerə baxmağa gedir. Oyunçunu görəndə qovur və bir dəfə görəndən sonra onu buraxmır: məsafə və divar onu dayandırmır, yalnız oyunçu öləndə və ya raid bitəndə dayanır (D-42, sahibin Play-dən sonrakı istəyi). Səsi yoxlamağa gedib heç kimi tapmayanda 2–4 saniyə axtarır, sonra sakitləşir və yavaş-yavaş gəzir (pillar 3). Divarlar görünüşü kəsir və səsi zəiflədir: divar arxasından gələn səsi Swarmer yalnız səs radiusunun 60%-indən yaxında eşidir. Təkdə zəifdir, bir güllə onu öldürür və vurduğu zərər azdır, amma sürü ilə təhlükəlidir. Yerişlə ondan uzaqlaşmaq olmur, qaçışla (Shift) olur, amma ondan qurtulmaq olmur: dayananda yenə çatır. Qurtulmağın yolu onu öldürmək və ya çıxışa çatmaqdır (pillar 1). **[Balans]:** görmə 8,6 m (əyiləndə 5,6 m); sürət 5,8 m/s (gəzəndə 2,5, səsə gedəndə 4,7; D-73); hücum məsafəsi 1,1 m; zərər hər ~0,6 s-dən bir 4; can 10. Rəqəmlər UE5 sandbox-dandır və dalğalar qurulanda yoxlanıb dəyişəcək.

**Swarmer-in görünüşü [Təsdiq] (D-75):** sahibin konsepti ilə qurulmuş 3D modeldir: altıayaqlı həşərat, 30 sm hündürlük, təxminən 50 sm uzunluq, tünd bədən, kəhrəba rəngli işıq. Gəzir, qaçır, dişləyir. Nexorat onu atanda havada ayaqlarını açır, yerə dəyəndə çökür, sonra hücum edir. Öləndə arxası üstə çevrilir, ayaqları qatlanır və işığı sönür. Kiçikdir, amma tünd bədəni və işığı onu 34 m-lik kameradan da yerdən ayırır (pillar 3).

**UE5 sandbox-da dalğalar [Təsdiq] (D-43, D-74):** Nexorat-ın hər dövrü iki hissədən ibarətdir. Birinci hissə həmişə kisələrdən çıxan 10 Swarmer-dir. 5 saniyə sonra gələn ikinci hissə mərhələdən asılıdır:

| Mərhələ | Birinci hissə | İkinci hissə |
|---|---|---|
| EASY | 10 Swarmer | 10 Swarmer |
| NORMAL | 10 Swarmer | 3 normal canlı (KLYRVAX, D-54, D-69) |
| HARD (hələlik bağlıdır, D-74) | 10 Swarmer | 2 mini-boss, yeni modellə qayıdacaq |

- **Haradan gəlirlər:** normal canlılar və mini-boss-lar kisələrə sığmır, Nexorat onları bağıraraq çağırır (D-72, §8.2). Hamısı oyunçunun görmədiyi yerdən çıxıb səs gələn yerə qaçır. Çatana qədər oyunçunun bir neçə saniyəsi var: qaçmaq, gizlənmək və ya mövqe tutmaq (pillar 1).
  - **KLYRVAX [Təsdiq] (D-69):** Nexorat-ın yaxınlığından çıxır: divar və ya maşın arxasından, ya da ekrandan kənardan. Xəritədə hazır yeri yoxdur, ona görə harada çıxacağını əzbərləmək olmur, təhlükə həmişə Nexorat-ın olduğu yerdədir (pillar 3).
  - **Mini-boss (D-43):** məhəllənin kənarındakı nöqtələrdən gəlir. Hazırda oyunda deyil (D-74).
- **Buraxmırlar:** Swarmer kimi (D-42), gördükləri oyunçunu ölənə və ya raid bitənə qədər qovurlar.
- **Hansı canlılar var:** NORMAL-ın canlısı KLYRVAX-dır (D-54). HARD-ın mini-boss-u aşağıdadır (D-53), amma sahib onu yeni modellə qaytarmaq üçün müvəqqəti çıxarıb. O vaxta qədər HARD bağlıdır: təhlükə NORMAL-dan yuxarı qalxmır və Nexorat hər dövrdə 3 KLYRVAX çağırır (D-74).

**[Balans]:** canlıların sayı; KLYRVAX üçün Nexorat-dan 12 m-ə qədər məsafə (orada yer yoxdursa, 21 və 30 m-ə qədər) və oyunçudan ən azı 12 m; mini-boss üçün 9 kənar nöqtə və oyunçudan ən azı 18 m.

**KLYRVAX [Təsdiq] (D-54, D-73):** NORMAL-ın canlısı dörd ayaqlı, yaşıl, sərt xitin zirehli yaratıqdır (pillar 3). Kürəyindəki tikanlar önə baxır və o, tikanları baxdığı istiqamətə atır. Oyunçudan 8–12 m məsafə saxlayır: uzaqdadırsa yaxınlaşır, oyunçu yaxınlaşanda üzü ona geri çəkilir. Yerində duran oyunçu tikanların çoxunu yeyir, hərəkət edən isə çoxundan yayınır, ona görə mövqe seçmək vacibdir (pillar 1). Divar arxası tikanlardan qoruyur. Oyunçu 4 m-dən yaxına gələndə qınına qapanır: titrəyir, içindəki işıq böyüyür və 1,5 saniyə sonra tikanları hər tərəfə saçır. Qapalı olanda güllə 4 dəfə az zərər vurur. Partlayışdan sonra ölmür: 8–10 m geri çəkilir, 3 saniyəyə yeni tikanlar çıxarır və hücumu təzədən başlayır. Gördüyü oyunçunu ölənə və ya raid bitənə qədər buraxmır (D-43). **Görünüşü [Təsdiq] (D-69):** sahibin konsepti ilə qurulmuş 3D modeldir, qapananda yerinə tikanlı kürə gəlir. Dörd ayaq üstə yeriyir və qaçır, atanda kürəyindəki tikan əskilir, öləndə yan üstə yıxılır. Uçan tikan onun kürəyindəki tikanın özüdür: kökü tünd, ucu açıq rəngli, işıqsız, divara sancılıb qalır (D-73). **[Balans]:** can 160 (8 güllə); hər 2 saniyədən bir 3 tikan, hərəsi 5 zərər; partlayış 5 m ətrafa 25 zərər; sürət 6,6 m/s (oyunçunun adi sürəti 3,5, qaçışı 7), səsə gedəndə 6,2, geri çəkiləndə 3,4 m/s; görmə 14 m (əyiləndə 9 m).

**Mini-boss [Təsdiq] (D-53; D-74 ilə müvəqqəti oyunda deyil):** HARD-ın mini-boss-u ağır zərbəçidir: iri və yavaşdır, amma ona yaxın dayanmaq olmur (pillar 1). Oyunçuya çatanda dayanır, qollarını başının üstünə qaldırır və kürəyindəki qırmızı işıq böyüyür: bu, yuxarıdan görünən xəbərdarlıqdır (pillar 3). Sonra yerə vurur, zərbənin çatdığı yeri qısa dalğa göstərir. Xəbərdarlıq vaxtı ondan uzaqlaşmaq üçün adi yeriş də kifayətdir, yanından keçmək isə təhlükəlidir. Divar zərbəni saxlayır. Zərbədən sonra bir az dincəlir: onu vurmağın ən yaxşı vaxtı budur. 40 gülləyə ölür. Binaya qapıdan girir, yəni bina sığınacaq deyil. Gördüyü oyunçunu ölənə və ya raid bitənə qədər qovur (D-43). Adını sahib sonra seçəcək (Q-15), yeni modeli hələ qurulmayıb. **[Balans]:** can 800; sürət 3,6 m/s (oyunçunun adi sürəti indi 3,5, D-56; D-53 vaxtı 4,5 idi, yəni indi ondan aralanmaq üçün Shift lazımdır); zərbəyə 2,6 m-dən başlayır, xəbərdarlıq 0,9 s, 3,5 m ətrafa 35 zərər, sonra 1,1 s dincəlmə; görmə 12,6 m (əyiləndə 8 m).

### 8.4 Davamlılıq qaydaları **[Təsdiq]**
- Nexorat **sağ olduğu müddətdə** dəstək dalğaları gəlməyə davam edir.
- HARD-da 2 mini-boss öldürülsə belə, təhlükə bitmir: Nexorat sağdırsa, yeni dalğalar gəlir.
- Təhlükəni dayandırmağın əsas yolu **Nexorat-ı tapıb öldürməkdir.**

Oyunçunun seçimi: gələn dalğalarla vuruşmaq, yoxsa risk edib Nexorat-ı axtarmaq.

**UE5 sandbox-da [Təsdiq] (D-41, D-72):** Nexorat sağ olduqca və səs eşitdikcə yeni sürü atır, amma səssiz qalan oyunçunun üstünə yeni sürü göndərmir. EASY → NORMAL → HARD dalğaları bu qaydanın üstündə qurulub (D-43, §8.3).

**Nexorat öləndə [Təsdiq] (D-43):** yeni dalğa gəlmir, hələ atılmamış Swarmer-lər də gəlmir. Artıq xəritədə olan düşmənlər isə qalıb döyüşür: Nexorat-ı öldürmək axını kəsir, son döyüşü oyunçu özü bitirir.

### 8.5 Təhlükə göstəricisi **[Təklif] [Balans]**
Mərhələ bir dəfə səs eşidiləndə dəyişmir. Davamlı səs-küy və aktiv təhlükə müddəti göstəricini artırır.

| Mərhələ | Göstərici (nümunə) |
|---|---|
| EASY | 0–33% |
| NORMAL | 34–66% |
| HARD | 67–100% |

**Texniki balans [Təklif]:** dəstək davam etsə də, düşmənlər eyni anda limitsiz yığılmır. Onlar dalğalarla gəlir və hər dalğanın sayı və intervalı balanslaşdırılır. UE5 sandbox-da xəritədə eyni anda ən çox 30 Swarmer olur **[Təsdiq] (D-43)**: yer yoxdursa, Nexorat 10-dan az atır və ya heç atmır. Nexorat-ın çağırdığı güclü canlılar üçün hədd hələ açıqdır (Q-05): sınaqda NORMAL 75 saniyə davam edəndə 9 KLYRVAX, HARD 110 saniyə davam edəndə 8 mini-boss yığıldı (mini-boss hələlik çıxarılıb, D-74).

**UE5 sandbox-da göstərici [Təsdiq] (D-43):** göstərici 0-dan 100-ə qədərdir və oyunçuya göstərilmir: ekranda nə yazı, nə zolaq var. Mərhələni yalnız Nexorat-ın kisələrinin rəngi (EASY sarı, NORMAL narıncı, HARD qırmızı) və gələn düşmənlər bildirir (pillar 3). Göstəricini Nexorat-ın eşitdiyi hər səs artırır, kisələr dolarkən də. Prototipdən fərqli olaraq vaxt keçdikcə öz-özünə artmır. **[Balans]:** atəş 0,8; qaçış addımı 0,3; axtarış səsi 0,3; adi addım 0,1; əyilmiş addım 0,02. NORMAL 34-dən, HARD 67-dən başlayır: bu, 43 və 84 atəşdir, yəni full auto ilə (D-67) təxminən 7 və 14 saniyə. Nexorat atəşi 80 m-ə qədər eşidir (D-76): ondan uzaqdakı atəş göstəricini artırmır. HARD hələlik bağlıdır: göstərici 67-ni keçəndə də mərhələ NORMAL qalır (D-74).

**Səs kəsiləndə [Təsdiq] (D-41 və D-43, D-28-i əvəz edir):** Nexorat 10 saniyə heç nə eşitməyəndə göstərici saniyədə 1 azalmağa başlayır və HARD-dan EASY-yə qədər qayıda bilir (D-43). Sakitlik artıq gəlmiş sürünü geri qaytarmır: Swarmer gördüyü oyunçunu buraxmır (D-42). Amma Nexorat kisələri dolandan sonra yalnız təzə səsə gedib yenidən Swarmer atır (D-72): səssiz qalan oyunçunun üstünə yeni sürü gəlmir (pillar 2). Əvvəlki qayda (D-28, 2D prototip): Nexorat sağ olduqca həyəcanda qalırdı və səs olmasa da dalğa çağırırdı. Sahib Nexorat və təhlükə göstəricisi tapşırıqlarında bunu dəyişdi.

**Göstərici daha gec dolur [Təsdiq] (D-27):** səs-küydən qaçmaq lazımdır, amma onsuz keçinmək olmur. Ona görə göstərici v0.1-dəkindən yavaş dolur.

**Prototip rəqəmləri (v0.2) [Balans]:** Nexorat-ın eşitdiyi hər səs göstəriciyə əlavə edir: atəş 0,8 (əvvəl 1,2), qaçış addımı 0,3 (əvvəl 0,4), adi addım 0,1. Nexorat həyəcanda olduqca göstərici özü də saniyədə 0,1 artır (əvvəl 0,15). Nəticədə ~300 px məsafədə fasiləsiz atəşlə NORMAL-a çatma vaxtı: tapança 9,7 → 14,5 san, avtomat 3,2 → 6,7 san.

### 8.6 PvP-yə təsiri
İki oyunçu eyni binada qiymətli əşya tapır. Biri hücum etmək istəyir. Atışma başlayan kimi Nexorat onu eşidir, dəstək çağırır və hər iki tərəf həm bir-biri ilə, həm yadplanetlilərlə vuruşmalı olur. Oyunçu özünə sual verir: *bu hücum mənə həqiqətən lazımdırmı?*

---

## 9. Alien Ecosystem — Hybrid **[Təsdiq]**

Yadplanetlilər təsadüfi peyda olan düşmənlər deyil, planeti dəyişən ekosistemdir.

### 9.1 Permanent Alien Territories **[Təklif]**
Böyük yuvalar, çoxalma zonaları, qorunan resurs əraziləri, yaşayış sahələri, Queen zonaları. Bunlar xəritənin daimi hissəsidir.

### 9.2 Dynamic Alien Expansion **[Təklif]**
- Bir ərazidə çox ekspedisiya və səs-küy canlıları ora cəlb edir.
- Hadisələr nəticəsində yeni yuvalar yaranır.
- Təhlükəsiz ərazi təhlükəli zonaya çevrilə bilər.

**Canlı ekosistem [Təsdiq] (D-48, D-49):** sahib prototip v0.4-də sınayıb saxladı, çətinliyi də olduğu kimi qaldı. UE5 sandbox-da Modul 3 bitəndən sonra qurulur (D-51). Yuxarıdakı ilk iki bənd bu formada təsdiqlənib. Tam oyunda (bir neçə raid boyunca və multiplayer-də) necə işləyəcəyi isə hələ **[Təklif]**-dir. Prototip v0.4-də şəhər güclü səslərin (atəş, sirena) yerini 90 saniyə yadda saxlayır. Birinci dəqiqədən sonra hər 40 saniyədə ən səs-küylü yerin yaxınlığında yeni yuva böyüyür: yerdən 200–600 px aralıda, oyunçudan ən az 450 px uzaqda, raid başına ən çox 6. Yuva 12 saniyəyə açılır, içindən 3 swarmling çıxır və bundan sonra dalğalar da oradan gələ bilir. Gəzən yadplanetli növbəti yerini seçəndə 35% ehtimalla yadda qalan səs-küylü yerə gedir (pillar 3, pillar 2). **[Balans]:** bütün rəqəmlər `prototype/src/config.js` → `ecosystem`-dədir. 3 dəqiqəlik səs-küylü döyüşdə (12 seed) orta hesabla 2,75 yeni yuva yarandı, yaxınlıqda gəzən yadplanetlilər ~6-dan ~15-ə çatdı. 60 saniyəlik döyüş testində (16 seed) sağ qalan 3-dən 1-ə düşdü, orta yaşama vaxtı 31 → 23 san. Bu çətinlik tamamilə ekosistemdən gəlir: o bağlananda nəticə v0.3.1 ilə eynidir.

### 9.3 Alien World Events **[Təklif]**

| Hadisə | Nəticə |
|---|---|
| Hive Expansion | Yeni yuva aktivləşir |
| Alien Migration | Canlılar başqa zonaya yayılır |
| Nest Discovery | Nadir loot mənbəyi aşkar edilir |
| Hive Overrun | Ərazi təhlükəli zonaya çevrilir |
| Queen Activity | Xüsusi təhlükə hadisəsi |

Raid instansiyalarının öz hadisələri ola bilər; böyük region dəyişiklikləri ümumi dünya vəziyyətində saxlanılır. Bu vəziyyəti **server** idarə etməlidir.

### 9.4 Düşmən arxetipləri **[Təklif]**

| Növ | Rolu |
|---|---|
| Scavengers | Kiçik, sürətli, qrup halında |
| Hunters | Oyunçunu izləyir və ovlayır |
| Brutes | Ağır, güclü, öldürmək çətin |
| Guardians | Yuvaları və xüsusi əraziləri qoruyur |
| Queens | Xüsusi missiyaların əsas düşmənləri |
| **Nexorat** (əvvəl: Caller, çağırışçı) | Səsə reaksiya verir və dəstək çağırır: Swarmer-ləri öz kisələrindən buraxır. NORMAL-da iki ayaq üstə qalxıb bağırır və öz yaxınlığına KLYRVAX çağırır (D-69, D-72); HARD-ın mini-boss-u yeni modeli hazır olana qədər oyunda deyil (D-74). Çox uzaqdan eşidir, ilk mərmidə Swarmer-ləri atıb gizlənir, küncə sıxılanda vurur — **[Təsdiq]**, §8.2, §8.3 (D-40, D-41, D-43, D-69, D-72) |
| **Swarmer** | Kiçik, sürətli, zəif həşərat; onu Nexorat buraxır, gördüyü oyunçunu buraxmır, sürü ilə təhlükəlidir — **[Təsdiq]**, §8.3 (D-40, D-42, D-73) |
| **Üsyançılar** | Gizlicə insanlara kömək edir — **[Təsdiq]**, §7.2 |

---

## 10. Personaj — Classless Progression **[Təsdiq]**

Oyunçu əvvəlcədən sinfə (Engineer, Medic, Scout...) bağlanmır. Oyun tərzini avadanlıq, bacarıqlar və inkişaf etdirdiyi atributlar müəyyən edir.

**İnkişaf istiqamətləri [Təklif]:**

| İstiqamət | Təsiri |
|---|---|
| Combat | Silah idarəetməsi və döyüş |
| Survival | Sağlamlıq və dözümlülük |
| Engineering | Texniki avadanlıq və crafting |
| Exploration | Araşdırma və loot imkanları |

**[Təklif]** Resurs sərf etməklə bacarıqları istənilən vaxt yenidən qurmaq (respec) mümkündür.

---

## 11. Şəxsi yeraltı baza **[Təsdiq]**

Hər oyunçunun öz bazası var və bu baza əsas progression mərkəzidir. Ortaq koloniya inkişafı əsas sistemdən çıxarılıb. Başqa oyunçunun bazasının inkişafı sənin bazana birbaşa təsir etmir.

**Bölmələr [Təklif]:**

| Bölmə | Funksiya |
|---|---|
| Living Quarters | Şəxsi yaşayış sahəsi |
| Storage | Loot və materialların saxlanması |
| Armory | Silah və avadanlıq |
| Workshop | Crafting və təmir |
| Medical Room | Müalicə və tibbi istehsal |
| Research Lab | Yadplanetli materiallarının araşdırılması |
| Operations Room | Ekspedisiya planlaşdırılması |

**İnkişaf [Təklif]:** baza kiçik başlayır. Gətirilən materiallarla yeni otaqlar açılır, mövcud otaqlar təkmilləşir, yeni reseptlər əldə edilir, anbar böyüyür. Məsələn, Research Lab olmadan bəzi yadplanetli texnologiyaları hazırlamaq mümkün deyil.

Başqa oyunçuların bazasını ziyarət etmək hələ təsdiqlənməyib.

---

## 12. Loot **[Təklif]**

### 12.1 Loot qrupları

| Qrup | Nümunələr | İstifadə |
|---|---|---|
| Industrial Resources | Metal, kabel, elektron komponentlər, mexaniki hissələr | Crafting, baza təkmilləşdirməsi |
| Military Equipment | Silah hissələri, sursat, taktiki avadanlıq | Döyüş |
| Biological Materials | Yadplanetli toxumaları, bioloji nümunələr | Research, xüsusi texnologiyalar |
| Advanced Technology | Enerji nüvələri, naməlum cihazlar | Yüksək səviyyəli crafting |
| Valuables & Intelligence | Məlumat daşıyıcıları, sənədlər, qiymətli əşyalar | Satış, tapşırıqlar, hekayə |

### 12.2 Nadirlik səviyyələri
Common → Uncommon → Rare → Biological → Legendary (unikal artefaktlar).

**Qayda:** loot yalnız satış üçün olmamalıdır. Bəziləri baza üçün, bəziləri crafting üçün, bəziləri tapşırıqlar üçün dəyərlidir.

**UE5 sandbox-da loot yerləri [Təsdiq] (D-58, D-70):** yeni xəritədə loot binaların içində (şkaf və bənzərləri), maşınların kapotu ilə baqajında və açıq havadadır (vaqon, konteyner, tank və bənzərləri). Qaydası §15-dədir.

**UE5 sandbox-da yerin içindəkilər [Təsdiq] (D-64):** hər növ yerin öz siyahısı var, yəni oyunçu nə axtarırsa, hara getməli olduğunu bilir: dərman şkafında tibbi əşyalar, kapotda maşın hissələri, polis dolabında hərbi əşyalar, seyfdə qiymətlilər. Nə çıxacağı və neçə əşya olacağı hər raiddə dəyişir. Ona görə ən qiymətli yerlərə getmək daha çox risk etməyə dəyər (pillar 1). **[Balans]:** 28 əşya (15–320 kr), 27 növ yer (D-70), hər yerdə 1–4 əşya.

---

## 13. İqtisadiyyat və ticarət

**[Təsdiq]** İki mexanizm:
- **Player Market** — əşyalar satışa çıxarılır, qiymət tələb və təklifdən formalaşır.
- **Direct Trading** — oyunçular arasında birbaşa mübadilə. Hər iki tərəf təsdiqləmədən əşyalar dəyişmir (təhlükəsiz trade pəncərəsi).

**[Təklif]**
- Bazar əməliyyatlarına komissiya.
- Üç dəyər kateqoriyası: Currency (alış-veriş, xidmətlər), Crafting Materials (istehsal), Rare Items (yüksək dəyərli ticarət).
- İnflyasiyaya qarşı valyutanın oyundan çıxdığı yerlər (sinks): crafting, təmir, bazar komissiyası, sığorta maddəsi və digər xidmətlər.

---

## 14. Texniki istiqamət

**Mühərrik [Təsdiq] (D-26):** Unreal Engine 5 — realistik 3D, üstdən bucaqlı kamera (D-44), böyük mühitlər və daxili multiplayer imkanları. Prototipin bir hissəsi Blueprints ilə qurula bilər. Səs mexanikası üçün daxili AI Perception (Hearing) sistemi var. Öyrənmə yolu: [UE5_LEARNING_PLAN.md](UE5_LEARNING_PLAN.md).

**UE5-ə keçid [Təsdiq] (D-29):** 2D prototip v0.2.1-də dayandırılmışdı; v0.3-də üstdən bucaqlı görünüşü sınamaq üçün yenidən açılıb (D-45). Sahib öyrənmə planına Modul 0-dan başlayır, ayrıca sandbox layihəsində. Əsl layihə Modul 7-dən sonra `unreal/` qovluğunda yaradılır.

**İş bölgüsü [Təsdiq] (D-31):** editorda texniki işi Claude MCP plugin-i ilə görür, sahib Play ilə yoxlayır və qərar verir.

**Multiplayer arxitekturası [Təklif]:**
- Dedicated serverlər.
- Server-authoritative gameplay: loot, damage, inventar və extraction-u server təsdiqləyir.
- Persistent database: inventar, baza və inkişaf məlumatları.
- Matchmaking.
- Anti-cheat.
- Dünya vəziyyətini (alien ekosistemi, hadisələr) server idarə edir.

---

## 15. İnkişaf mərhələləri **[Təklif]**

| Mərhələ | Məzmun |
|---|---|
| 1. Pre-production | GDD, dünya tarixi, qaydalar, xəritə və düşmən konseptləri |
| 2. Vertical Slice | Kiçik xəritə, bir personaj, əsas hərəkətlər, bir neçə düşmən, loot, işlək extraction |
| 3. Multiplayer Prototype | Server bağlantısı, sinxronizasiya, squad, inventar, multiplayer extraction |
| 4. Production | Yeni xəritələr və düşmənlər, baza, crafting, progression, optimizasiya, testlər |

### İlk oynanıla bilən versiyanın miqyası (ChatGPT təklifi)

| Komponent | İlk versiya |
|---|---|
| Xəritə | 1 kiçik Dead City |
| Oyunçu | 1 personaj modeli |
| Multiplayer | 2–4 oyunçu |
| Silahlar | 2–3 növ |
| Alien NPC | 2 növ |
| Loot | 10–15 əşya |
| Extraction | 2 çıxış nöqtəsi |
| Baza | 1 şəxsi baza |
| Crafting | Sadə istehsal |

Prototip bu suallara cavab verməlidir: üstdən görünüşdə 3D döyüş əyləncəlidirmi? Multiplayer stabil işləyirmi? Loot və extraction maraqlıdırmı? Baza motivasiya verirmi? Yadplanetlilər real təhlükə hissi yaradırmı?

### 2D brauzer prototipi (v0.2.1-də tamamlandı, v0.3–v0.4-də sınaqlar) **[Təsdiq]** (D-23, D-29, D-45, D-48, D-49)
Yuxarıda göstərilən UE5 miqyası oyun hazırlamaqda təcrübəsi olmayan biri üçün hələ də böyükdür (bax: [OPEN_QUESTIONS.md → Risklər](OPEN_QUESTIONS.md#c-risklər)). Ona görə UE5-dən əvvəl `prototype/` qovluğunda yuxarıdan görünüşlü 2D brauzer prototipi qurulur. Onun yeganə vəzifəsi bunu sübut etməkdir: səs → Nexorat → dalğa sistemi raidi gərginləşdirir və atışmanı riskli qərara çevirir. Tapşırıqlar [GAME_BRIEF.md](../GAME_BRIEF.md)-dədir. UE5 vertical slice bu sınaqdan sonra gəlir.

**v0.2 əlavələri [Təsdiq] (D-27):** sahib v0.1-i oynadıqdan sonra seçib.

1. **Böyük xəritə və minimap.** Minimapda və Tab ilə açılan böyük xəritədə yalnız oyunçunun öz yeri və məkanlar (binalar, extraction nöqtələri) görünür. Yadplanetlilər və rəqiblər göstərilmir: onları səsdən tapmaq lazımdır (pillar 2).
2. **Təhlükə göstəricisi daha gec dolur** (bax: §8.5).
3. **Susdurucu seçimi** (bax: §8.1).
4. **Daha realistik səslər:** generasiya edilmiş səs nümunələri. Kodla sintez olunan səslər ehtiyat variant kimi qalır.
5. **Vizual keyfiyyət:** oxunaqlılıq üçün daha aydın qrafika. Realistik qrafika 2D prototipin məqsədi deyil.

**Prototip rəqəmləri [Balans]:** xəritə 3000×2200 → 4200×3000 px, 7 → 14 bina, 3 Nexorat, yeni Laboratoriya binasında ən qiymətli (3-cü səviyyə) qutular. Raid müddəti 8 dəqiqə qalır.

**v0.2.1 — playtest düzəlişləri [Balans]:** sahibin rəyi: Nexorat dalğanı görməmiş ölürdü, raid səssiz idi. Nexorat eşidən və ya vurulan kimi ilk dalğanı dərhal çağırır, sağlamlığı artıb və yanında mühafizə gəzir (Q-07 sınağı). Xəritədə gəzən yadplanetlilər və 3 rəqib squad var. Squad-lar bir-biri ilə də vuruşa bilir. **[Təklif]:** təhlükə göstəricisi yalnız oyunçu ilə bağlı Nexorat-ı göstərir (səni eşidən və ya dalğaları sənə yaxın toplaşan), çünki rəqiblərin oyatdığı uzaq Nexorat-lar göstəricini oyunçunun səsindən asılı olmadan doldururdu (pillar 2).

**v0.3 — üstdən bucaqlı görünüş [Təsdiq] (D-45):** sahib UE5-də davam etməzdən əvvəl D-44 görünüşünü prototipdə görmək istədi. Kamera bucaq altında baxır, divarlar, maşınlar, qutular və canlılar yerdən qalxır, personaj ayaq üstə duran fiqurdur. Simulyasiya dəyişmir: eyni marşrut v0.2.1 ilə tam eyni nəticə verir. Sahib v0.4-ü oynayandan sonra görünüşü saxladı (D-49). **[Təsdiq] (D-49):** içində olduğun binanın divarları alçalır ki, içəri görünsün; səni örtən divar və maneə yarışəffaf olur; nişan üçün bax: v0.3.1 (D-46). **[Balans]:** bucaq (yer şaquli istiqamətdə 0,75 dəfə sıxılır), divar hündürlüyü 46 px, maşın 22, qutu 18, barrikada 14 px (`prototype/src/config.js` → `view`).

**v0.3.1 — nişan [Təsdiq] (D-46):** sahibin playtest-i: nişangah hədəfin üstündə olsa da güllə ona dəymirdi. İndi kursor canlının şəklinin üstündə (və ya ~10 px yaxında) olanda nişan ona alınır, güllə nişan nöqtəsindən ən çox 16 px o yana uçur. **Rəqib botlar [Təsdiq] (D-47):** eyni qayda botlara da aiddir: onların gülləsi də hədəflərinin yanında dayanır, yəni qaçırdıqları güllə arxadakı oyunçuya və ya yadplanetliyə dəymir.

**v0.4 — altı sınaq [Təsdiq] (D-48):** sahib altı dəyişikliyin hamısını prototipdə görmək istədi. 1) Oyunda hər yerdə Nexorat adı yazılır. 2) Kameranın bucağı və məsafəsi oyun zamanı dəyişir ([ ] və − =, 0 əvvəlki vəziyyət); seçim brauzerdə yadda qalır. 3) Yadplanetlilər ayaq üstə dayanır. 4) Baxış konusu (V; bax: aşağıda "Üstdən kamera"). 5) Sirenalı extraction (bax: §6). 6) Canlı ekosistem (bax: §9.2). Sahib v0.4-ü oynadı və hamısını saxladı (D-49): mexanikalar **[Təsdiq]**, rəqəmlər **[Balans]**-dır. Kameranın bucağı xəritə dizaynından sonra seçilir (D-50). Bu mexanikalar UE5-ə Modul 3 bitəndən sonra keçir (D-51). 1–4 yalnız görünüşü dəyişir. 5 və 6 simulyasiyanı dəyişir. Ekosistem `ecosystem.on: false` ilə bağlananda v0.2.1 marşrutu tam eyni nəticə verir.

### Növbəti build — UE5 sandbox, öyrənmə planı Modul 1–3 **[Təsdiq]** (D-29)
Prototip əsas dövrün yuxarıdan görünüşdə işlədiyini göstərdi. Növbəti build eyni dövrü 3D-də, üstdən bucaqlı kamera ilə (D-44) yoxlayır: Dead City məhəlləsinin greybox-u, loot, 2 çıxış, raid taymeri, səs hadisələri, Nexorat, təhlükə göstəricisi və EASY / NORMAL / HARD dalğaları. Tapşırıqlar [UE5_LEARNING_PLAN.md](UE5_LEARNING_PLAN.md)-dədir. Sığorta və baza Modul 4-də, multiplayer Modul 7-də gəlir. Prototipdəki **[Təklif]** və **[Balans]** bəndləri UE5-də yenidən sınanır, rəqəmlər üçün başlanğıc `prototype/src/config.js`-dir.

**Greybox məhəllə planı [Təsdiq] (D-30):** 80×60 m, əsas küçə boyunca 4 bina: yaşayış binası, xaraba ev, mağaza/anbar və ən qiymətli loot-un olduğu Laboratoriya. Laboratoriyadan iki yol var: yaxın Kanalizasiya lyuku dar keçiddən, uzaq Metro girişi isə açıq küçə ilə (pillar 1). **[Balans]:** binaların ölçüləri və aralarındakı məsafələr Play ilə yoxlanıb dəyişəcək.

**Binaların içi [Təsdiq] (D-33):** greybox binalarına içəri girmək olur. Hər bina 20 sm-lik divarlardan və damdan ibarətdir, qapılar 2×3 m-dir. A, B və D-də 2 qapı var (küçəyə və arxaya), Laboratoriyada 3 qapı var (küçəyə, dar keçidə və arxaya). Mərtəbə və pilləkən yoxdur. İçəridə oyunçu görünmür, amma çıxış yalnız qapılardandır (pillar 1). Modul 3-də divarlar səsi və görünüşü də kəsəcək (pillar 2).

**Loot-un götürülməsi [Təsdiq] (D-34, D-64):** loot yerinin yanında **E** basılır. Personaj qaçsa belə dərhal axtarış duruşuna keçir, loot yerinə dönür və bir əli ilə axtarır, silah o biri əlində qalır. İlk 1 saniyə heç bir hərəkət, atəş və ya nişan işləmir, ondan sonra tərpənsən, axtarış dayanır. Yəni loot almaq bir müddət müdafiəsiz qalmaq deməkdir (pillar 1). **[Balans]:** 1 saniyəlik bloklama və yerin yaxınlıq radiusu.

**Loot pəncərəsi [Təsdiq] (D-64, D-66):** E basan kimi pəncərə açılır. Solda oyunçunun ekipmanı və çantası, sağda loot yeri görünür. Loot yerindəki əşyalar **bir-bir tapılır**: nə qədər çox qalsan, o qədər çox tapırsan, amma oyun dayanmır və ətrafdakı təhlükə davam edir (pillar 1). Hələ tapılmamış əşya qaldıqca axtarış səs salır (pillar 2, §8.1).
- **Götürmək:** oyun özü əşya vermir, oyunçu seçir. **Ctrl + sol klik** əşyanı çantaya atır, çantadakı əşyanı isə geri qoyur, **F** tapılanların hamısını götürür. Pəncərənin üstündə tək sol klik heç nə etmir, yəni təsadüfi klik nə əşyanı tərpədir, nə də atəş açır (D-66).
- **Çanta:** 24 xanalıdır, hər əşya bir xana tutur (D-70). Yer bitəndə nəyi qoyub nəyi götürəcəyinə oyunçu qərar verir (pillar 1). Ölümdə və MIA-da çantadakıların hamısı itir (D-38, D-40).
- **Ekipman:** 5 yer var: əsas silah, tapança, dəbilqə, zireh və çanta. Hələlik yalnız tüfəng və çanta doludur, qalanları sonrakı addımdır.
- **Bağlanması:** **E**, hərəkət, zərbə, nişan, tullanma və ya pəncərədən kənara atəş. Tapılmış əşyalar tapılmış qalır. Hamısı götürüləndə yer axtarılmış sayılır, qalıbsa, yenidən açmaq olur.

**[Balans]:** bir əşyaya 1,2 saniyə, 24 xana (D-70, əvvəl 12 idi). Canlılarla döyüşdə hələ yoxlanmayıb.

**Extraction [Təsdiq] (D-35):** Metro və ya Kanalizasiya platformasında **E** basıb evakuasiya siqnalı verirsən. 10 saniyə geri sayılır və bu vaxt istədiyin yerə gedə bilərsən. Sayım bitəndə platformada yaşıl işıq yanır və 8 saniyəlik pəncərə açılır. Pəncərə bitən anda platformada olan çıxır. O anda platformada deyilsənsə, işıq sönür və yenidən siqnal verməlisən. Siqnal verib uzaqlaşmaq olar, amma geri qayıtmaq və pəncərənin sonuna qədər açıq platformada dayanmaq lazımdır, yəni çıxışın vaxtı və riski oyunçunun qərarıdır (pillar 1). **[Balans]:** 10 və 8 saniyə Modul 3-də təhlükə gələndə yoxlanıb dəyişəcək.

**Çiyin kamerası [Təsdiq] (D-36), D-44 ilə əvəz edilib:** kamera personajın sağ çiynindən baxır. **X** hər basılanda kamera yumşaq keçidlə o biri çiyinə keçir. Personaj getdiyi tərəfə dönür, kamera isə sərbəst fırlanır. Qaçarkən kameranı arxaya çevirib geri basanda personaj üzü kameraya tərəf tam sürətlə qaçır, oyunçu isə arxasındakı təhlükəni görür (pillar 1). Nişan rejimi (sağ siçan) silah modelindən əvvəl, D-39 ilə gəldi. Çiyni dəyişib künc arxasına özünü az göstərərək baxmaq olur (pillar 1). **[Balans]:** kameranın məsafəsi (təxminən 2,5 m) və çiyindən yana sürüşməsi (təxminən 60 sm) Play ilə yoxlanıb dəyişəcək.

**Yeni xəritə [Təsdiq] (D-57):** Dead City-nin böyük xəritəsi ayrıca qurulur (`Lvl_DeadCity_V2`). O, yalnız binalardan ibarət deyil: açıq və bir-birindən fərqli yerlər var, çünki real şəhərdə də hər yerdə bina olmur. Başlanğıc dizayn çay vadisidir. Xəritə sahibin öz assetləri və Fab paketləri ilə qurulur. **Bütün xəritə qurulub [Təsdiq] (D-62):** çay və bənd, park, təyyarə qəzası, hərbi baza, yuvalı karxana, ferma, bataqlıq, vağzal və meşələr. Çayı dörd yerdən keçmək olur. Meşələr D-57-dəkindən sıxdır, amma döyüşdə görüş vacibdir: oyunçunu örtən ağac şəffaflaşır. Bitkilər küləkdə yalnız yüngül yellənir, xətalı tərpənən bitki xəritəyə qoyulmur. Loot bütün xəritədədir (D-58, D-70), Metro çıxışı (D-60) isə hələlik yeganə çıxışdır və qərb tərəfdədir. Nexorat və onun çağırdığı canlılar yeni xəritədədir: hələlik 1 Nexorat, xəstəxananın yanındakı bənövşəyi zonada (D-72). Yeni xəritənin qalan çıxışları hələ qurulmayıb. **[Balans]:** ölçü 400×300 m, 25 bina, 17 yer, xəritənin içində 624 ağac. **[Təklif]:** dizayndakı yeni çıxışlar (Tunel, Şimal yolu) və dörd xəritə hadisəsi (şlüzü bağlamaq, elektriki qoşmaq, karusel, karxanada partlayış) təsdiqlənməyib (Q-18).

**Yeni xəritədə loot yerləri [Təsdiq] (D-58, D-70):** loot bütün xəritədədir: binaların içində, maşınların kapotu ilə baqajında və açıq havada. Açıq havada vaqonlar, konteynerlər, tanklar, yük maşınları, avtobuslar, təyyarə, helikopter, köşklər, daxmalar və gözətçi qüllələri axtarılır. Açıq yerdə axtaran oyunçunu daha çox tərəfdən görmək olur, yəni loot-un yeri də risk seçimidir (pillar 1). Binada bütün otaqlarda axtarılan yer var: şkaf, metal şkaf, dərman şkafı, dolab, rəf, yeşik, alət qutusu, tumba, komod, soyuducu, seyf, masa siyirtməsi, kassa, piştaxta, metal qutu və zibil qutusu. Maşında kapot və baqaj ayrı-ayrı yerlərdir; pikapda baqajın yerinə kuzov, yük maşınında arxa qapılar var. Yaxınlaşanda əşyanın öz üzərində "[E] Search" yazılır (D-59, D-61). E basanda qapaq yumşaq açılır. Tərpənsən, zərbə alsan və ya atəş açsan, axtarış dayanır və qapaq bağlanır, yəni hər yer bir anlıq müdafiəsiz qalmaq deməkdir (pillar 1). Axtarış səs salır və səs axtarılan yerdən gəlir (pillar 2, §8.1). Axtarılmış yerin qapağı açıq qalır, rəfdən və yeşikdən götürülən əşya yox olur, ona görə haranın boş olduğu görünür. Divarın o tayından axtarmaq olmur. İçindən nə çıxacağı yerin növündən asılıdır, əşyalar loot pəncərəsində götürülür (D-64). **[Balans]:** 362 yer: binalarda 244, maşınlarda 64, açıq havada 54; 27 növ yer.

**Üstdən kamera [Təsdiq] (D-44):** third-person kamera ləğv edilib. Kamera personajın üstündədir və bir az bucaq altında baxır, tam yuxarıdan yox. Atmosfer Project Zomboid və Zero Sievert kimidir. Oyunun məntiqi dəyişmir, mühərrik UE5 qalır (D-26). **Nişan qaydası [Təsdiq] (D-46, D-71):** güllə nişangahın olduğu yerə qədər uçur və nişanın arxasındakı uzaq hədəflərə dəymir. Prototipdə nişangah canlının üstündə və ya ona çox yaxın olanda nişan həmin canlıya alınır, başqa yerdə yerdəki nöqtəyə. UE5-də bu kömək yoxdur: oyunçu özü nişan alıb özü vurur (D-71, aşağıda). Yolda divar və ya canlı varsa, güllə ona dəyir; UE5-də maşın və bel hündürlüyündə örtük də gülləni saxlayır (D-67, aşağıda). Rəqiblər də eyni qayda ilə atəş açır (D-47). **[Balans]:** canlıya yaxınlıq radiusu (prototipdə ~10 px) və güllənin nişandan o yana uçduğu məsafə (16 px). **Binaların açılması [Təsdiq] (D-49, D-52):** oyunçu binaya girəndə dam, ön və yan divarlar gizlənir, arxa divar və alçaq divar izləri qalır, yəni içəridəki loot və qapılar görünür. Çöldə oyunçunu örtən bina yarışəffaf olur, amma divarları gülləni və yadplanetlilərin görünüşünü yenə kəsir, səsi isə zəiflədir. **Sağ siçan [Təsdiq] (D-52, D-56):** basılı saxlananda dəqiq nişandır və qaçmaq olmur. Sağ siçan kameranı yaxınlaşdırmır (D-56), bunu siçanın təkəri edir (D-66). **Qaranlıq və baxış konusu [Təsdiq] (D-48, D-49), UE5-də D-55 ilə əvəz edilib:** bu, 2D prototipin qaydasıdır. Personaj tam məsafəni yalnız nişan aldığı tərəfə 120°-lik konusda görür, bədəninin ətrafında qısa radius (95 px) qalır, görmədiyi yerlər qaranlıqdır. UE5-in qaydası aşağıdadır. **[Balans]:** kameranın hündürlüyü xəritə hazır olandan sonra seçilib (D-50, D-66, aşağıda), bucağı isə prototipdəki 49° olaraq qalır; prototipdə onları oyun zamanı dəyişmək olur (v0.4). UE5 sandbox-da: görüş bucağı 55°, güllənin nişandan o yana uçduğu məsafə ən çox 50 sm (D-52). Atəşin ən uzaq məsafəsi 24 m idi, indi güllə nişangahın getdiyi yerə qədər uçur (D-68, aşağıda).

**Kameranın hündürlüyü və açıq görünüş [Təsdiq] (D-66):** oyunçu ətrafını yaxşı görməlidir, çünki qaçmaq, loot götürmək və ya döyüşmək qərarını gördüyünə əsasən verir (pillar 1).
- **Hündürlük:** kamera personajdan 34 m yuxarıdadır. Siçanın təkəri onu yumşaq yaxınlaşdırır və geri qaytarır. Başlanğıc görünüş ən uzaq görünüşdür, yəni heç kim təkərlə başqasından çox yer görə bilməz. Loot pəncərəsi açıq olanda təkər işləmir.
- **Kameranın qabağı:** heç bir obyekt oyunçunun görüşünü kəsmir. Personajla kamera arasına düşən qüllə, dirək, körpü, konteyner, vaqon və ya ağac həmin yerdə şəffaflaşır. Çox hündür obyektlərin kameraya yaxın yuxarı hissəsi də görünmür. Kölgə və obyektin aşağısı qalır, ona görə oyunçu orada nə olduğunu bilir.
- **Yalnız görünüş dəyişir:** şəffaf obyekt gülləni yenə saxlayır və arxasındakı canlını gizlədir (D-55).
- **Binalar:** hündür bina oyunçunu örtməsə də, ekranın aşağısını bağlayırsa, yarışəffaf olur. Binaya girəndə açılma qaydası dəyişməyib (D-52).

Canlılarla döyüşdə hələ yoxlanmayıb. **[Balans]:** 34 m və ən yaxın 16 m (kameranın məsafəsi 45 və 21 m), təkərin bir addımı 4 m, şəffaf yerin radiusu təxminən 4 m, obyektin kamera hündürlüyünün 38%-indən yuxarısı görünmür.

**Görmə və canlıların səsi [Təsdiq] (D-55):** personaj üzünün döndüyü tərəfi görür. Üzü kursora baxır, amma sərbəst hərəkətdə bədəninin istiqamətindən ən çox 90° yana dönə bilir (D-56). Yəni qaçan oyunçu yanına baxa bilir, düz arxasını isə görmür (pillar 1). Arxadakı canlılar və divarın o tayındakılar görünmür, onları səsdən bilirsən (pillar 2). Onlar gizli olanda da yaxınlaşır, eşidir və hücum edir; KLYRVAX-ın tikanı yalnız personajın görə biləcəyi yerə çatanda görünür. Arxa tərəf qara deyil, sönük və solğundur: yer, binalar və qutular seçilir, yəni yolu itirmirsən, amma orada kimin olduğunu bilmirsən. Dörd canlının hamısının çağırış və ölüm səsi var. Addım və hücum səsi Nexorat-da, xəbərdarlıq səsi Swarmer-də yoxdur. Səsin sağdan və ya soldan gəlməsi ekrandakı tərəfə uyğundur, uzaqda və divar arxasında səs zəifləyir. Ekranda səs göstəricisi yoxdur (D-39). **[Balans]:** görünən tərəf 180°, arxanın parlaqlığı 60%, rəngin 25%-i qalır, bədənin ətrafındakı aydın dairə 70 sm, səsin eşidilmə məsafəsi canlıdan asılı olaraq 23–86 m, divar arxasında səsin gücü 55%.

**HUD [Təsdiq] (D-37):** düzülüş prototipdəki kimidir. Yuxarı solda loot paneli həmişə görünür: neçə əşya və cəmi neçə kr daşıdığını göstərir, yəni oyunçu nəyi itirə biləcəyini daim görür (pillar 1). Raid taymeri də bu paneldədir (D-38). Yuxarı ortada extraction paneli yalnız siqnal veriləndən sonra çıxır: çıxışın adı və geri sayım. Aşağı ortada qısa mesajlar var; "[E]" ipucu və axtarış zolağı isə əşyanın öz üzərindədir (D-59). Çıxanda son ekranda böyük EXTRACTED yazısı, çıxışın adı, hər əşya öz dəyəri ilə və cəmi göstərilir. **[Balans]:** panellərin yeri və ölçüsü, mesajların ekranda qalma vaxtı (2–4 s) Play ilə yoxlanıb dəyişəcək.

**Metro çıxışı [Təsdiq] (D-60):** yeni xəritənin ilk çıxışıdır. Pilləkənlə aşağı, bağlı qapıya enirsən və yanındakı radio ilə çağırırsan: "[E] Call". Radionun lampası yanıb-sönür və ekranda qapının açılmasına neçə saniyə qaldığı yazılır. Vaxt çatanda qapı yavaş-yavaş yuxarı qalxır və yaşıl işıq yanır. Qayda və vaxtlar D-35-dəki kimidir: 10 saniyə gözləmə, bu vaxt istədiyin yerə gedə bilərsən, sonra 8 saniyə açıq qapı. O 8 saniyə bitən anda qapıda və ya qabağındakı meydançada olan loot-u ilə çıxır. Olmayan üçün qapı bağlanır və yenidən çağırmaq lazımdır. Yəni nə vaxt çağırmaq və harada gözləmək oyunçunun risk qərarıdır (pillar 1). Ətrafda yol maneələri, kabel çarxları, alət qutuları və başqa uyğun əşyalar var. Raid vaxtı gözləyərkən bitsə, oyunçu itkin düşür (D-38). **[Balans]:** 10 və 8 saniyə (D-35), qapının qalxması 1,6 saniyə.

**Qarşılıqlı təsir yazısı [Təsdiq] (D-59):** oyunçu nə ilə isə qarşılıqlı təsirə keçə bilərsə, yazı ekranın sabit yerində yox, həmin əşyanın öz üzərində çıxır. Bu, bütün belə vəziyyətlərə aiddir: loot-da "[E] Search", çıxışda "[E] Call extraction", yeni xəritənin Metro çıxışında isə radionun üstündə "[E] Call" (D-60, D-61). Loot-da yerin adı yazılmır, yazı kiçikdir. Axtarış gedəndə "Searching..." və dolan zolaq da əşyanın üzərindədir, yəni oyunçu gözünü ətrafdan ayırıb ekranın kənarına baxmır. **[Balans]:** şrift 12, zolaq 60×5.

**Oyundakı yazılar [Təsdiq] (D-61):** oyunçunun oyunda gördüyü hər yazı ingiliscədir: bina lövhələri, ipucular, əşya adları, HUD və son ekranlar. Lövhələr azdır və yalnız real binada lövhə olan yerdədir (mağaza, klinika, polis, xəstəxana, metro və bənzərləri). Onlar divardakı lövhə kimidir. Bələdiyyə, laboratoriya, qərargah və anbar kimi binalarda ad yazılmır: oyunçu onları görünüşündən tanıyır. Pul vahidi hələlik "kr" qalır.

**Raid taymeri [Təsdiq] (D-38, D-70):** raid 45 dəqiqə çəkir. Taymer loot panelinin başında görünür və son dəqiqədə qırmızı olur. Vaxt bitəndə çıxmamış oyunçu itkin düşür (MIA) və daşıdığı bütün loot-u itirir: qırmızı son ekranda itən hər əşya öz dəyəri ilə və cəmi yazılır. Vaxt bitən an qəti sərhəddir: siqnal verilibsə və ya oyunçu yaşıl işıqda platformadadırsa belə, MIA olur. Beləliklə hər əlavə qutu daha çox loot ilə hamısını itirmək riski arasında seçimdir və çıxışa gec qalmağın da qiyməti var (pillar 1). Vaxtında çıxanın taymeri dayanır. **[Balans]:** 45 dəqiqə (kiçik greybox məhəlləsində 5, prototipdə 8 dəqiqə idi) və 60 saniyəlik qırmızı xəbərdarlıq. Bütöv raid hələ əvvəldən axıra oynanmayıb.

**Hərəkət, nişan və atəş [Təsdiq] (D-39, D-56, D-67, D-71):** adi sürət yüngül qaçışdır, 3,5 m/s. **Shift** basılı olanda sürətli qaçış 7 m/s, **Ctrl** (və ya C) ilə əyilmə isə 2,5 m/s-dir. Ctrl-u bir dəfə basanda əyilmə açılıb qalır, basılı saxlayanda buraxana qədər davam edir. Qaçış tez aparır, amma ən çox səs salır, əyilmə isə yavaşdır, amma ən səssizdir, yəni sürət ilə gizlilik arasında seçim var (pillar 2, §8.1). WASD ilə dönüş yumşaqdır: bədən dönməyə yavaş başlayıb yumşaq dayanır, ayaqlar addımlayır, tam arxaya dönəndə personaj bir anlıq yavaşlayır (D-56). Havada personaj dönmür və istiqamətini dəyişmir, tullandığı istiqamətdə düz düşür.

Siçan sərbəst olanda bədən gedilən tərəfə baxır, yalnız baş kursora dönür (ən çox 90°). **Sol klik** silahı sinə səviyyəsinə qaldırır və atəş açır, isabət zəifdir; 5 saniyə heç bir siçan kliki olmasa, silah enir. **Sağ klik** basılı olanda nişan dəqiqdir. Hər iki nişanda bütün bədən nişan alınan yönə baxır, personaj yavaşlayır və qaçmaq olmur, yəni yaxşı vurmaq üçün sürətdən keçmək lazımdır (D-56, pillar 1). Shift sinədəki silahı dərhal endirir. Atəş kursorun göstərdiyi nöqtəyə gedir və dəyən yerdə iz qoyur (D-46, D-71). O, ən uzağa gedən səsdir və qutu axtarışını dayandırır (pillar 2). Müvəqqəti silah modeli Epic-in şablon tüfəngidir; güllə, reload və nişangah aşağıdadır (D-67). Personajın hərəkətləri hərbçi kimidir (D-63, aşağıda). **[Balans]:** sürətlər (sinədən nişanda 2,5, dəqiq nişanda 1,7, əyilib dəqiq nişanda təxminən 1,2 m/s), dönüşün yumşaqlığı və tullanma (havada 0,85 s, hündürlük təxminən 1 m) Play ilə yoxlanıb dəyişəcək.

**Silah: güllə, reload və nişangah [Təsdiq] (D-67, D-68, D-71):** hər güllə qərardır, çünki sayı məhduddur (pillar 1), uzun növbə isə səs-küyü daha tez yığır (pillar 2).
- **Atəş rejimi:** sol klik basılı qaldıqca tüfəng fasiləsiz atır. **B** full auto ilə tək atəşi dəyişir, raid AUTO ilə başlayır.
- **Güllə:** raidin əvvəlində daraqda 30, ehtiyatda 90 güllə var, sayı və rejim HUD-da yazılır. Ammo box çantada bir xana tutur; ehtiyat bitəndə reload onu açır və 30 güllə verir. Yəni oyunçu güllə ilə loot arasında yer seçir.
- **Reload:** **R** ilə və ya daraq boşalanda özü başlayır. Bu vaxt yerimək, əyilmək və sprint olur, atəş açmaq olmur. Sprintdə reload daha uzun çəkir və personaj bir az yavaşlayır: Swarmer-lərdən (5,8 m/s) qaçanda daraqı doldurmaq olur, KLYRVAX (6,6 m/s) isə bu vaxt yaxınlaşır (D-68, D-73, pillar 1). Axtarış reload-u yarımçıq kəsir.
- **İsabət:** yerində əyilib sağ kliklə nişan alanda güllə tam nöqtəyə gedir. Ayaqüstə nişanda səpələnmə kiçik, sinədən atəşdə böyükdür. Yerimək və uzun növbə onu böyüdür, əyilmək kiçildir.
- **Nişangah:** nişan almayanda yalnız nöqtə görünür. Sağ kliklə dairə açılır və güllələrin düşə biləcəyi real yeri göstərir. Loot pəncərəsində nişangah gizlənir.
- **Kilidsiz nişan (D-71):** nişan canlıya özü keçmir, oyun heç bir kömək etmir. Kursor bədənin hansı nöqtəsindədirsə, güllə ora gedir, yanındadırsa, yanından keçir. Vurmaq oyunçunun öz bacarığıdır (pillar 1).
- **Aşağı və yuxarı (D-71):** nişan kursorun altında görünən ilk şeydir: yer, yamac, divar, yuxarı mərtəbə, dam və ya canlı. Aşağıdan ikinci mərtəbəyə və yoxuşun üstünə, yuxarıdan da aşağıya eyni dəqiqliklə atəş açmaq olur. Yuxarıda dayanmağın üstünlüyü yalnız mövqedir. Yarışəffaf divar və quru budaqlar nişanı tutmur. Damın özünə aşağıdan atanda gülləni çox vaxt binanın öz divarı saxlayır.
- **Məsafə:** güllə nişangahın getdiyi yerə qədər uçur, yəni ekranda görünən hər yerə çatır və ondan qabaqda düşmür (D-68). Yolda divar, maşın, ağac və ya təpə varsa, orada qalır.
- **Güllə izi:** lülədən çıxan qısa, parlaq zərrədir, lülədə qısa alov görünür. Güllə dəyəndə qığılcım və toz qalxır, səthdə deşik qalır. İzin rəngi, uzunluğu və sürəti hər silahda fərqlidir.
- **Örtük:** maşın və bel hündürlüyündə örtük gülləni saxlayır. Alçaq örtüyün lap yanında ayaqüstə duran oyunçu onun üstündən atəş aça bilir, əyilən isə yox: örtük səni qoruyur, amma atəşini də məhdudlaşdırır (pillar 1).

Tapançanın rəqəmləri və izi hazırdır, özü hələ oyunda yoxdur. Çox canlı ilə uzun döyüşdə hələ yoxlanmayıb. **[Balans]:** atəş fasiləsi 0,11 s, zərər 20, reload 2,2 s (sprintdə 3,3 s və sürət 6 m/s); səpələnmə sinədən ±6° (əyiləndə ±3,6°), ayaqüstə nişanda ±1,5°, əyilib nişanda 0° (növbənin ilk 4–5 gülləsi); yerimək sinədən 4°, nişanda 1,2° əlavə edir, hər güllə 0,45°, ən çoxu 4°; tüfəngin izi 1,9 m; 1,05 m-dən alçaq örtüyün üstündən 1,7 m yaxınlıqdan atəş açmaq olur; canlı və ya dam 1,2 m-dən çox yuxarıda və ya aşağıdadırsa, güllə düz ora uçur (D-71).

**Əsgər hərəkətləri [Təsdiq] (D-63):** personaj təlim keçmiş hərbçi kimi hərəkət edir. Silahı həmişə iki əllə tutur, qaçanda və sprintdə silah addımla birlikdə yellənir. Dayananda silah aşağı, hazır vəziyyətdədir. Nişan alanda kiçik, sabit addımlarla 8 istiqamətə yeriyir və lülə hədəfə baxır. Əyiləndə də silah hazırdır: əyilib gedir və əyilib nişan alır. Yerində dönəndə ayaqlar addımlayır, sprintdə gövdə irəli əyilir, atəşdə geri təpmə görünür. Silahın aşağı, sinədə və nişanda olması yuxarıdan bir-birindən seçilir, yəni oyunçu atəşə nə qədər hazır olduğunu görür (pillar 1). Animasiyalar idarəetməni və sürətləri dəyişmir (D-56). **[Balans]:** silahın yellənməsi, geri təpmənin və əyilmənin gücü.

**Səslər [Təsdiq] (D-65):** səslər realistikdir, real yazılardan hazırlanıb (pillar 2 və 3).
- **Hərəkət:** addım səsi ayağın yerə dəydiyi anda çıxır və səthə görə dəyişir: beton, çınqıl, torpaq, ot, yarpaq, palçıq, su, metal, taxta. Paltarın, avadanlığın, əyilmənin, tullanmanın, yerə düşmənin və yaralanmanın da səsi var.
- **Tüfəng:** əks-səda çöldə uzun, otaqda qısa, böyük zalda başqa cürdür, yəni oyunçu harada olduğunu atəşdən də eşidir. Giliz yalnız bərk yerdə cingildəyir. Güllə dəydiyi şeyə görə səslənir: beton, metal, taxta, çınqıl, torpaq, su və ya canlı.
- **Loot:** hər növ yerin öz açılma, axtarış və bağlanma səsi, hər əşyanın öz səsi var. Əşyanı götürəndə çanta da səslənir.
- **Ətraf mühit:** açıq yerdə külək, ağacların yanında yarpaqlar, çay və bənd, bina içində sakitlik, uzaqdan gələn cırıltılar. Metro çıxışında radio və qapı səslənir (D-60).

Canlıların səsləri dəyişməyib (D-55). Canlılarla döyüşdə hələ yoxlanmayıb. **[Balans]:** bütün ucalıqlar.

**Swarmer, can və ölüm [Təsdiq] (D-40, D-75):** Modul 3-ün ikinci tapşırığı. Swarmer-in davranışı və rəqəmləri §8.3-də, oyunçunun canı və ölümü §7.1-dədir. Swarmer-ləri Nexorat buraxır. Nexorat qurulana qədər xəritədə yoxlamaq üçün 4 müvəqqəti Swarmer var idi, Nexorat tapşırığında silindilər (D-41). Sadə formalardan yığılmış müvəqqəti görünüşün yerinə 3D model və hərəkətlər gəldi (D-75, §8.3). Dişləyəndə Swarmer qısa irəli atılır, öləndə arxası üstə çevrilir və 4 saniyə sonra yox olur (Claude-un əlavəsi, sahib qəbul etdi).

**Nexorat [Təsdiq] (D-41, D-42, D-72, D-76):** Modul 3-ün üçüncü tapşırığı. Nexorat-ın davranışı, görünüşü və rəqəmləri §8.2-də, Swarmer-in dəyişən hissəsi (D-42) §8.3-dədir. Xəritədə 1 Nexorat var, yeni xəritədə xəstəxananın yanındakı bənövşəyi zonada (D-72), və bütün Swarmer-lər ondan gəlir. Səs salan oyunçunun üstünə 10 + 10 Swarmer gəlir, səssiz qalan isə yeni sürü görmür (pillar 2). Swarmer-lər gördüyü oyunçunu buraxmır, ona görə səs-küyün qiyməti çıxışa qədər ödənir. Nexorat-ı öldürmək üçün ona yaxınlaşmaq lazımdır: o, ilk mərmidə Swarmer-ləri atıb gizlənir və küncə sıxılanda vurur (pillar 1). Canı 600-dür, modeli və çağırışı D-72 ilə, eşitmə məsafələri D-76 ilə dəyişib.

**Təhlükə göstəricisi və dalğalar [Təsdiq] (D-43):** Modul 3-ün dördüncü tapşırığı, qaydaları §8.3–§8.5-dədir. Səs-küy gizli göstəricini qaldırır, səssizlik onu endirir, mərhələ isə yalnız Nexorat-ın kisələrinin rəngindən və gələn düşmənlərdən bilinir (pillar 2 və 3). Göstərici, azalma, rənglər, kənar nöqtələr və çağırış qurulub. NORMAL-ın KLYRVAX-ı (D-54) və HARD-ın mini-boss-u (D-53) da qurulub. KLYRVAX indi Nexorat-ın yaxınlığından çıxır və 3D modeli var (D-69), daha sürətli və davamlıdır (D-73). Mini-boss yeni modeli hazır olana qədər müvəqqəti çıxarılıb və HARD bağlıdır: NORMAL-da qalan Nexorat hər dövrdə KLYRVAX çağırır (D-74).

**Greybox loot nöqtələri [Təsdiq] (D-32, D-33):** 10 nöqtə, 3 səviyyə. Dəyər başlanğıcdan Laboratoriyaya doğru artır. 9 nöqtə binaların içindədir: ön qapıya yaxın olanlar daha ucuz, arxa və yan qapılara yaxın olanlar daha qiymətlidir. Bir nöqtə qəsdən küçənin ortasında açıqdadır. Ən qiymətli iki nöqtə Laboratoriyanın içindədir: biri dar keçid qapısına, biri Kanalizasiyaya baxan arxa qapıya yaxındır (pillar 1). Yerlərin cədvəli [UE5_LEARNING_PLAN.md](UE5_LEARNING_PLAN.md)-də, Modul 1-dədir. **[Balans]:** nöqtələrin sayı, səviyyələri və yerləri Play ilə yoxlanıb dəyişəcək.

---

## Dəyişiklik tarixçəsi

| Versiya | Nə dəyişdi |
|---|---|
| v0.1 | Konsept: janr, multiplayer, third-person, realistic, baza modeli, full PvP + neutral münasibət |
| v0.2 | Hybrid dünya, classless personaj, personal baza (ortaq koloniya inkişafı çıxarıldı), loot qrupları, ilk prototip miqyası |
| v0.3 | Insurance, Market + Direct Trade, Hybrid Alien Ecosystem; sahibin əlavələri: üsyançı yadplanetlilər ilə sığorta və Alien Reinforcement & Threat Escalation System |
| v0.3 (repo) | Sənəd repoya köçürüldü; hər bənd [Təsdiq] / [Təklif] / [Balans] ilə işarələndi |
| v0.3.1 | `GAME_BRIEF.md` təsdiqləndi: üç pillar (D-22) və növbəti build — 2D brauzer prototipi (D-23) |
| v0.3.2 | Platforma: PC (D-24); layihənin məqsədi: ideyanı mümkün qədər reallaşdırmaq (D-25) |
| v0.3.3 | Mühərrik: Unreal Engine 5 (D-26) |
| v0.3.4 | Prototip v0.2 miqyası (D-27): böyük xəritə və minimap (düşmənsiz), daha gec dolan təhlükə göstəricisi, susdurucu, generasiya edilmiş səslər, vizual keyfiyyət |
| v0.3.5 | Prototip v0.2.1: playtest düzəlişləri (çağırışçının mühafizəsi və dərhal çağırışı, daha çox yadplanetli və rəqib squad, göstərici yalnız oyunçu ilə bağlı çağırışçını göstərir) |
| v0.3.6 | Təhlükə səs kəsiləndə azalmır (D-28); Q-06-nın yalnız çağırışçının ölümü ilə bağlı hissəsi açıq qalır |
| v0.3.7 | UE5-ə keçid (D-29): 2D prototip v0.2.1-də dayandırıldı; növbəti build öyrənmə planının Modul 1–3-üdür |
| v0.3.8 | Greybox məhəllə planı (D-30) |
| v0.3.9 | Editorda texniki işi Claude MCP plugin-i ilə görür (D-31) |
| v0.3.10 | Nexorat UE5 sandbox-da qurulub (D-41): kisələr dolandan sonra yalnız yeni səsdə atır, D-28-i əvəz edir; Swarmer gördüyü oyunçunu buraxmır (D-42) |
| v0.3.11 | Təhlükə göstəricisi və dalğalar UE5 sandbox-da (D-43): səssizlikdə azalır, ekranda görünmür, güclü canlılar kənardan gəlir; Q-06 bağlandı, normal canlı və mini-boss seçimi açıqdır (Q-15) |
| v0.3.12 | Kamera üstdən, bucaq altında (D-44): third-person (D-04) və çiyin kamerası (D-36) əvəz edildi, oyun məntiqi dəyişmir |
| v0.3.13 | Prototip v0.3 (D-45): üstdən bucaqlı görünüş və ayaq üstə personaj 2D prototipdə sınanır, simulyasiya dəyişmir |
| v0.3.14 | Nişan qaydası (D-46): güllə nişangahın olduğu yerə qədər uçur, uzaq hədəflərə dəymir, canlının yanında kiçik radius var; prototip v0.3.1 |
| v0.3.15 | Rəqib botlar da nişan qaydasına tabedir (D-47) |
| v0.3.16 | Prototip v0.4 (D-48): Nexorat adı, kamera düymələri, ayaq üstə yadplanetlilər, baxış konusu, sirenalı extraction (§6) və canlı ekosistem (§9.2) sınaqları |
| v0.3.17 | Sahib prototip v0.4-ü saxladı (D-49): bucaqlı görünüş, baxış konusu, sirenalı extraction və canlı ekosistem [Təsdiq] oldu; kamera bucağı və UE5-ə keçid açıqdır (Q-17) |
| v0.3.18 | Əvvəlcə oynanabilən prototip (D-50): kameranın bucağı və məsafəsi xəritə dizaynından sonra seçilir |
| v0.3.19 | Sirenalı extraction, baxış konusu və canlı ekosistem UE5-ə Modul 3-dən sonra keçir (D-51); Q-17 bağlandı |
| v0.3.20 | Üstdən kamera və kursorla nişan UE5 sandbox-da quruldu, binaların açılması Modul 3-ə keçdi, sağ siçan kameranı yaxınlaşdırır (D-52) |
| v0.3.21 | HARD-ın mini-boss-u UE5 sandbox-da (D-53): ağır zərbəçi, 40 güllə, binaya qapıdan girir |
| v0.3.22 | NORMAL-ın canlısı KLYRVAX UE5 sandbox-da (D-54): məsafədən tikan atır, yaxında qapanıb partlayır; Q-15-də yalnız mini-boss-un adı qalır |
| v0.3.23 | Görmə və canlıların səsi UE5 sandbox-da (D-55): personaj üzünün döndüyü tərəfi görür, arxa sönükdür və oradakı canlılar yalnız səsdən bilinir; UE5-də konusu və qaranlığı əvəz edir |
| v0.3.24 | İdarəetmə (D-56): sərbəst baxışda yalnız baş dönür, sol klik sinədən, sağ klik dəqiq atəşdir, kamera yaxınlaşmır; yumşaq dönüş, adi sürət 3,5 m/s, nişanda yavaşlama, Ctrl ilə əyilmə animasiyası |
| v0.3.25 | Dead City-nin yeni xəritəsi (D-57): çay vadisi, hissə-hissə, sahibin assetləri ilə, az ağacla; birinci hissə qərb tərəf. Çıxışlar və xəritə hadisələri açıqdır (Q-18) |
| v0.3.26 | Yeni xəritədə loot yerləri (D-58): binalarda şkaf və bənzərləri, maşınlarda kapot və baqaj; qapaqlar yumşaq açılıb bağlanır |
| v0.3.27 | Qarşılıqlı təsir yazısı əşyanın öz üzərində (D-59): loot-da yalnız "[E] Axtar", kiçik yazı, axtarış zolağı da orada; loot yerləri binaların bütün otaqlarında, 34 əvəzinə 84 |
| v0.3.28 | Yeni xəritənin ilk çıxışı (D-60): Metro qapısı, radio ilə çağırış, 10 saniyə gözləmə, 8 saniyə açıq qapı; ətrafına uyğun əşyalar qoyulub |
| v0.3.29 | Oyundakı bütün yazılar ingiliscə, bina lövhələri az və real (D-61) |
| v0.3.30 | Yeni xəritə bütöv qurulub (D-62): Fab ağacları və modelləri, daha çox ağac, oyunçunu örtən ağac şəffaflaşır, xətalı tərpənən kollar çıxarılıb |
| v0.3.31 | Personajın əsgər hərəkətləri (D-63): silah addımla tərpənir, sol əl həmişə silahdadır, nişanda və əyiləndə 8 istiqamətə taktiki yeriş |
| v0.3.32 | Loot pəncərəsi (D-64): solda 5 ekipman yeri və 12 xanalı çanta, sağda loot yeri; əşyalar bir-bir tapılır, hər yerin öz siyahısı var. E basanda personaj dərhal axtarış duruşuna keçir |
| v0.3.33 | Səslər (D-65): 9 səthdə addım, paltar, tüfəng və güllə, loot, ətraf mühit; real yazılardan, canlıların eşitmə radiusları dəyişmir |
| v0.3.34 | Kamera (D-66): 34 m hündürlük, siçanın təkəri ilə yaxınlaşma, kameranın qabağını heç bir obyekt kəsmir; loot pəncərəsində Ctrl + sol klik |
| v0.3.35 | Silah (D-67): full auto və tək atəş (B), 30 + 90 güllə, R ilə reload, duruşa görə isabət, nişan alanda açılan dairə, qısa güllə izi; maşın və alçaq örtük gülləni saxlayır |
| v0.3.36 | Silah (D-68): sprintdə də reload olur, amma daha uzun çəkir və sürəti azaldır; güllə nişangahın getdiyi yerə qədər uçur |
| v0.3.37 | KLYRVAX (D-69): məhəllənin kənarından yox, Nexorat-ın yaxınlığında, oyunçunun görmədiyi yerdən çıxır; sadə fiqurların yerinə 3D model və hərəkətlər gəldi |
| v0.3.38 | Loot bütün xəritədə (D-70): 84 əvəzinə 362 yer, açıq havada da; çanta 24 xana, raid 45 dəqiqə |
| v0.3.39 | Nişan (D-71): canlıya özü keçmir; kursorun altında görünən ilk şeyə, yuxarı mərtəbəyə və yoxuşa da eyni işləyir |
| v0.3.40 | Nexorat (D-72): 3D model, 600 can, 7 m/s; iki ayaq üstə qalxıb bağıraraq çağırır; atəşi 150 m-dən eşidir; ilk mərmidə Swarmer-ləri atıb gizlənir; yeni xəritədədir |
| v0.3.41 | Swarmer bir az yavaş (5,8 m/s), KLYRVAX daha sürətli (6,6 m/s) və davamlı (8 güllə); tikanı işıq yox, əsl tikandır (D-73) |
| v0.3.42 | HARD müvəqqəti bağlıdır (D-74): mini-boss yeni modellə qayıdana qədər təhlükə NORMAL-dan yuxarı qalxmır və hər dövrdə 3 KLYRVAX gəlir |
| v0.3.43 | Swarmer (D-75): sadə formaların yerinə altıayaqlı 3D model və hərəkətlər, 30 sm hündürlük |
| v0.3.44 | Nexorat-ın eşitməsi təxminən yarıya endi (D-76): atəş 80 m, sprint 45 m, axtarış 20 m, adi addım 12 m, əyilmiş addım 5 m |
