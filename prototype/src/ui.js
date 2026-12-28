// Camp (pre-raid) and results screens, plus the saved profile: credits, owned gear and raid history.
(function () {
  'use strict';
  const C = AF.CONFIG;
  const KEY = 'afterfall-proto-v1';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const freshProfile = () => ({
    credits: C.shop.startCredits,
    owned: { rifle: false, armor: false, suppressor: false },
    ammo: { pistol: 0, rifle: 0 },
    pick: { weapon: 'pistol', armor: false, suppressor: false, insureRifle: false, insureArmor: false, insureSuppressor: false },
    seed: 1,
    seedRandom: true,
    stats: { raids: 0, extracted: 0, died: 0, mia: 0, earned: 0 },
  });

  const Profile = {
    data: freshProfile(),
    load(saved) {
      let d = saved && saved.profile;
      if (!d) {
        try {
          d = JSON.parse(localStorage.getItem(KEY) || 'null');
        } catch (e) {
          d = null;
        }
      }
      const base = freshProfile();
      if (d) {
        Object.assign(base, d);
        base.owned = Object.assign(freshProfile().owned, d.owned);
        base.ammo = Object.assign(freshProfile().ammo, d.ammo);
        base.pick = Object.assign(freshProfile().pick, d.pick);
        base.stats = Object.assign(freshProfile().stats, d.stats);
      }
      this.data = base;
    },
    save() {
      try {
        localStorage.setItem(KEY, JSON.stringify(this.data));
      } catch (e) {
        /* storage may be unavailable; the hot snapshot still keeps it */
      }
    },
    reset() {
      this.data = freshProfile();
      this.save();
    },
  };
  AF.Profile = Profile;

  // What the next raid costs and carries, given the current picks.
  function loadout() {
    const d = Profile.data, pk = d.pick;
    const weapon = pk.weapon === 'rifle' && d.owned.rifle ? 'rifle' : 'pistol';
    const armor = !!(pk.armor && d.owned.armor);
    const suppressor = !!(pk.suppressor && d.owned.suppressor);
    const insure = { rifle: weapon === 'rifle' && pk.insureRifle, armor: armor && pk.insureArmor, suppressor: suppressor && pk.insureSuppressor };
    const cost = (insure.rifle ? C.shop.insurance : 0) + (insure.armor ? C.shop.insurance : 0) + (insure.suppressor ? C.shop.insurance : 0);
    return { weapon, armor, suppressor, insure, cost, extraAmmo: d.ammo[weapon] || 0 };
  }

  const UI = {
    onStart: null,
    onBack: null,
    onAgain: null,
    onResume: null,
    onAbandon: null,
    loadout,

    init(h) {
      Object.assign(this, h);
      const d = () => Profile.data;
      $('btn-start').addEventListener('click', () => this.onStart && this.onStart(loadout()));
      $('btn-back').addEventListener('click', () => this.onBack && this.onBack());
      $('btn-again').addEventListener('click', () => this.onAgain && this.onAgain());
      $('btn-resume').addEventListener('click', () => this.onResume && this.onResume());
      $('btn-abandon').addEventListener('click', () => this.onAbandon && this.onAbandon());
      $('seed').addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (v > 0) d().seed = v;
        this.changed();
      });
      $('seed-random').addEventListener('change', (e) => {
        d().seedRandom = e.target.checked;
        this.changed();
      });
      $('btn-reset').addEventListener('click', () => ($('reset-confirm').hidden = false));
      $('btn-reset-no').addEventListener('click', () => ($('reset-confirm').hidden = true));
      $('btn-reset-yes').addEventListener('click', () => {
        Profile.reset();
        $('reset-confirm').hidden = true;
        this.changed();
      });
      // Slot buttons are redrawn often, so listen once on the container.
      $('screen-base').addEventListener('click', (e) => {
        const b = e.target.closest('[data-act]');
        if (!b || b.disabled) return;
        const p = d(), act = b.dataset.act;
        if (act === 'weapon') p.pick.weapon = b.dataset.v;
        else if (act === 'armor') p.pick.armor = b.dataset.v === '1';
        else if (act === 'sup') p.pick.suppressor = b.dataset.v === '1';
        else if (act === 'ammo+' || act === 'ammo-') {
          const w = b.dataset.v, A = C.shop.ammo[w];
          if (act === 'ammo+' && p.credits >= A.price && p.ammo[w] + A.rounds <= A.max) {
            p.credits -= A.price;
            p.ammo[w] += A.rounds;
          } else if (act === 'ammo-' && p.ammo[w] > 0) {
            const n = Math.min(A.rounds, p.ammo[w]);
            p.ammo[w] -= n;
            p.credits += Math.round((A.price * n) / A.rounds);
          }
        } else if (act === 'buy') {
          const item = b.dataset.v, price = C.shop[item];
          if (p.credits >= price && !p.owned[item]) {
            p.credits -= price;
            p.owned[item] = true;
            if (item === 'rifle') p.pick.weapon = 'rifle';
            else if (item === 'suppressor') p.pick.suppressor = true;
            else p.pick.armor = true;
          }
        }
        this.changed();
      });
      $('screen-base').addEventListener('change', (e) => {
        const t = e.target;
        if (t.id === 'ins-rifle') d().pick.insureRifle = t.checked;
        if (t.id === 'ins-armor') d().pick.insureArmor = t.checked;
        if (t.id === 'ins-sup') d().pick.insureSuppressor = t.checked;
        this.changed();
      });
    },

    changed() {
      Profile.save();
      this.renderBase();
    },

    show(which) {
      $('screen-base').hidden = which !== 'base';
      $('screen-results').hidden = which !== 'results';
      $('screen-pause').hidden = which !== 'pause';
      $('stage').classList.toggle('playing', which === null);
      if (which === 'base') this.renderBase();
    },

    renderBase() {
      const p = Profile.data, lo = loadout();
      $('credits').textContent = p.credits;
      const opt = (act, v, on, title, meta, price, disabled) =>
        '<button type="button" class="opt" data-act="' + act + '" data-v="' + v + '" aria-pressed="' + on + '"' + (disabled ? ' disabled' : '') + '>' +
        '<span><b>' + title + '</b><br><span class="meta">' + meta + '</span></span>' + (price ? '<span class="price">' + price + '</span>' : '') + '</button>';
      const W = C.weapons;
      const rifleBtn = p.owned.rifle
        ? opt('weapon', 'rifle', lo.weapon === 'rifle', 'Avtomat', 'Avtomatik atəş, ' + W.rifle.damage + ' zərər, səs ' + W.rifle.noise, 'sənindir')
        : opt('buy', 'rifle', false, 'Avtomat al', 'Avtomatik atəş, ' + W.rifle.mag + ' güllə daraq', C.shop.rifle + ' kr', p.credits < C.shop.rifle);
      const ammoRow = (w) => {
        const A = C.shop.ammo[w], have = p.ammo[w], free = W[w].mag + W[w].reserve;
        return (
          '<div class="ammo"><div><b>Əlavə sursat: ' + have + ' güllə</b><br><span class="meta">Pulsuz yük: ' + free + ' güllə. Əlavəsi ölsən itir, sağ çıxsan qalanı anbara qayıdır.</span></div>' +
          '<div class="ammo-btns"><button type="button" data-act="ammo-" data-v="' + w + '" aria-label="Sursatı azalt"' + (have > 0 ? '' : ' disabled') + '>−' + A.rounds + '</button>' +
          '<button type="button" data-act="ammo+" data-v="' + w + '"' + (p.credits >= A.price && have + A.rounds <= A.max ? '' : ' disabled') + '>+' + A.rounds + ' · ' + A.price + ' kr</button></div></div>'
        );
      };
      // Suppressor: fits either weapon. Quieter shots (the caller hears them from closer), a little less damage.
      const supRow = () => {
        const S = C.suppressor, n = W[lo.weapon].noise;
        const meta = 'Atəş səsi ' + n + ' → ' + Math.round(n * S.noise) + ', zərər ' + Math.round((1 - S.damage) * 100) + '% az';
        const btns = p.owned.suppressor
          ? opt('sup', '0', !lo.suppressor, 'Susdurucusuz', 'Tam zərər, tam səs', '') + opt('sup', '1', lo.suppressor, 'Susdurucu', meta, 'sənindir')
          : opt('buy', 'suppressor', false, 'Susdurucu al', meta, C.shop.suppressor + ' kr', p.credits < C.shop.suppressor);
        return '<h3 class="sub">Susdurucu</h3><div class="opts">' + btns + '</div>' + insCheck('ins-sup', lo.insure.suppressor, lo.suppressor, 'Susdurucunu sığortala · ' + C.shop.insurance + ' kr');
      };
      const insCheck = (id, on, enabled, label) =>
        '<label class="check' + (enabled ? '' : ' off') + '"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + (enabled ? '' : ' disabled') + '> ' + label + '</label>';
      $('slot-weapon').innerHTML =
        '<h3>Silah</h3><div class="opts">' +
        opt('weapon', 'pistol', lo.weapon === 'pistol', 'Tapança', 'Həmişə var, itmir. ' + W.pistol.damage + ' zərər, səs ' + W.pistol.noise, 'pulsuz') +
        rifleBtn +
        '</div>' +
        ammoRow(lo.weapon) +
        insCheck('ins-rifle', lo.insure.rifle, lo.weapon === 'rifle', 'Avtomatı sığortala · ' + C.shop.insurance + ' kr') +
        supRow();
      const armorBtn = p.owned.armor
        ? opt('armor', '1', lo.armor, 'Zireh', 'Zərəri ' + Math.round(C.player.armorReduction * 100) + '% azaldır', 'sənindir')
        : opt('buy', 'armor', false, 'Zireh al', 'Zərəri ' + Math.round(C.player.armorReduction * 100) + '% azaldır', C.shop.armor + ' kr', p.credits < C.shop.armor);
      $('slot-armor').innerHTML =
        '<h3>Zireh</h3><div class="opts">' +
        opt('armor', '0', !lo.armor, 'Zirehsiz', 'Heç nə itirmirsən', '') +
        armorBtn +
        '</div>' +
        insCheck('ins-armor', lo.insure.armor, lo.armor, 'Zirehi sığortala · ' + C.shop.insurance + ' kr');
      const risk = [];
      if (lo.weapon === 'rifle') risk.push('avtomat');
      if (lo.armor) risk.push('zireh');
      if (lo.suppressor) risk.push('susdurucu');
      if (lo.extraAmmo) risk.push(lo.extraAmmo + ' əlavə güllə');
      $('start-cost').textContent =
        (lo.cost ? 'Sığorta: ' + lo.cost + ' kr. ' : '') + (risk.length ? 'Riskdə: ' + risk.join(', ') + '.' : 'Riskdə heç nə yoxdur.');
      $('btn-start').disabled = p.credits < lo.cost;
      const s = p.stats;
      $('profile-stats').innerHTML = [
        [s.raids, 'raid'],
        [s.extracted, 'çıxış'],
        [s.died + s.mia, 'itki'],
        [s.earned, 'qazanc'],
      ].map((x) => '<div><strong>' + x[0] + '</strong><span>' + x[1] + '</span></div>').join('');
      const seedEl = $('seed');
      if (document.activeElement !== seedEl) seedEl.value = p.seed;
      $('seed-random').checked = !!p.seedRandom;
    },

    // Applies a finished raid to the profile and shows the report.
    showResults(res, sandbox) {
      const p = Profile.data;
      if (!sandbox) {
        p.stats.raids++;
        if (res.outcome === 'extracted') {
          p.stats.extracted++;
          p.credits += res.earned;
          p.stats.earned += res.earned;
        } else if (res.outcome === 'dead') p.stats.died++;
        else p.stats.mia++;
        for (const g of res.gear) if (g.fate === 'lost') p.owned[g.gear] = false;
        if (res.ammo) p.ammo[res.weapon] += res.ammo.returned;
        if (p.seedRandom) p.seed = 1 + Math.floor(Math.random() * 999999);
        Profile.save();
      }
      const titles = {
        extracted: ['Sağ çıxdın', 'out-extracted'],
        dead: ['Öldün', 'out-dead'],
        mia: ['İtkin düşdün (MIA)', 'out-mia'],
      };
      const t = titles[res.outcome];
      $('res-kicker').textContent = 'Raid hesabatı · seed ' + res.seed + ' · ' + AF.U.fmtTime(res.time);
      $('res-title').textContent = t[0] + (res.zone ? ': ' + res.zone : '');
      $('res-title').className = t[1];
      const lede = {
        extracted: 'Loot satıldı: +' + res.earned + ' kredit.',
        dead: 'Daşıdığın loot itdi.' + (res.killedBy ? ' Səni öldürən: ' + (AF.KIND_NAMES[res.killedBy] || 'rəqib squad') + '.' : ''),
        mia: 'Vaxt bitdi, extraction-a çatmadın. Daşıdığın loot itdi.',
      }[res.outcome];
      $('res-lede').textContent = lede;
      const lost = res.outcome !== 'extracted';
      $('res-loot').innerHTML = res.loot.length
        ? res.loot.map((it) => '<li class="' + (lost ? 'lost' : '') + '"><span>' + esc(it.name) + '</span><span class="val">' + it.value + '</span></li>').join('') +
          '<li class="total"><span>Cəmi' + (lost ? ' (itdi)' : '') + '</span><span class="val">' + res.lootValue + '</span></li>'
        : '<li><span class="muted">Loot yox idi</span></li>';
      const fateName = { kept: 'qaldı', returned: 'geri gəldi', lost: 'itdi' };
      const rows0 = res.gear.slice();
      const am = res.ammo;
      if (am && am.bought) {
        const used = am.bought - am.returned;
        if (res.outcome !== 'extracted') rows0.push({ name: 'Əlavə sursat · ' + am.bought + ' güllə', fate: 'lost', reason: 'Ölüm və MIA-da sursat itir' });
        else if (am.returned) rows0.push({ name: 'Əlavə sursat · ' + am.bought + ' güllə', fate: 'kept', reason: am.returned + ' güllə anbara qayıtdı' + (used ? ', ' + used + ' işlədildi' : '') });
        else rows0.push({ name: 'Əlavə sursat · ' + am.bought + ' güllə', fate: 'lost', reason: 'Hamısı işlədildi' });
      }
      $('res-gear').innerHTML = rows0.length
        ? rows0
            .map(
              (g) =>
                '<li class="' + g.fate + '"><span>' + esc(g.name) + (g.insured ? ' · sığortalı' : '') + '<span class="why">' + esc(g.reason) + '</span></span><span class="val">' + fateName[g.fate] + '</span></li>'
            )
            .join('')
        : '<li><span class="muted">Yalnız tapança: riskdə heç nə yox idi</span></li>';
      const st = res.stats, k = st.kills;
      // v0.2.1: several squads, so a short count (the timeline names each rival).
      const rivalSummary = (list) => {
        const n = { extracted: 0, dead: 0, 'in raid': 0 };
        for (const r of list) n[r.state]++;
        const parts = [[n.extracted, 'çıxdı'], [n.dead, 'öldü'], [n['in raid'], 'qaldı']].filter((x) => x[0]).map((x) => x[0] + ' ' + x[1]);
        return parts.join(' · ') || 'yox';
      };
      const rows = [
        ['Atəş / isabət', st.shots + ' / ' + st.hits],
        ['Ən yüksək təhlükə', st.maxStage || 'yox'],
        ['Dalğalar (E/N/H)', st.waves.EASY + ' / ' + st.waves.NORMAL + ' / ' + st.waves.HARD],
        ['Nexorat-ı ilk oyadan', st.callerAlertedBy === 'player' ? 'sən' : st.callerAlertedBy === 'rival' ? 'rəqiblər' : 'heç kim'],
        ['Öldürülən', 'S ' + k.swarmling + ' · St ' + k.stalker + ' · B ' + k.brute + ' · Ç ' + k.caller],
        ['Öldürülən rəqib', k.rival],
        ['Alınan zərər', Math.round(st.damageTaken)],
        ['Axtarılan qutu', st.searched],
        ['Sirena', st.sirens ? st.sirens + ' dəfə çaldı' : 'çalmadı'],
        ['Yeni yuvalar', st.newHives || 0],
        ['Rəqiblər', rivalSummary(res.rivals)],
      ];
      $('res-stats').innerHTML = rows.map((r) => '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>').join('');
      $('res-timeline').innerHTML = res.timeline.map((e) => '<li><time>' + AF.U.fmtTime(e.t) + '</time><span>' + esc(e.text) + '</span></li>').join('');
      this.show('results');
    },
  };
  AF.UI = UI;
})();
