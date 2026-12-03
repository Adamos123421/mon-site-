/* Demo scenes: each plays a short story while visible, pauses off screen, then loops.
   With prefers-reduced-motion the stories still play, but the CSS keeps only fades and highlights:
   nothing slides, flows or reorders. */

// ?motion=1 forces animations on, for checking them on a machine that has animations turned off.
const FORCE = new URLSearchParams(location.search).has('motion');
if (FORCE) document.documentElement.classList.add('force-motion');
const REDUCE = !FORCE && matchMedia('(prefers-reduced-motion: reduce)').matches;
const STATE = ['on', 'dim', 'win', 'run', 'done', 'good', 'bad', 'hot', 'press', 'gone'];
const raf = () => new Promise(r => requestAnimationFrame(r));
const easeOut = t => 1 - Math.pow(1 - t, 3);

class Scene {
  constructor(root, def) {
    this.root = root;
    this.def = def;
    this.running = false;
    this.started = false;
  }
  $(k) { return this.root.querySelector(`[data-k="${k}"]`); }
  on(...ks) { ks.forEach(k => this.$(k).classList.add('on')); }
  off(...ks) { ks.forEach(k => this.$(k).classList.remove('on')); }

  /* A wait that only counts time while the scene is on screen. */
  wait(ms) {
    return new Promise(res => {
      let left = ms, last = null;
      const tick = t => {
        if (this.running) { if (last !== null) left -= t - last; last = t; } else last = null;
        left <= 0 ? res() : requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }
  async type(el, text, ms = 30) {
    el.textContent = '';
    for (const ch of text) { el.textContent += ch; await this.wait(ms); }
  }
  count(el, to, ms) {
    return new Promise(res => {
      let t0 = 0, last = null;
      const tick = t => {
        if (this.running) { if (last !== null) t0 += t - last; last = t; } else last = null;
        const p = Math.min(t0 / ms, 1);
        el.textContent = Math.round(to * easeOut(p)).toLocaleString('fr-FR');
        p < 1 ? requestAnimationFrame(tick) : res();
      };
      requestAnimationFrame(tick);
    });
  }

  reset() {
    const r = this.root;
    r.classList.add('resetting');
    r.querySelectorAll(STATE.map(c => '.' + c).join(',')).forEach(e => e.classList.remove(...STATE));
    this.def.reset && this.def.reset(this);
    void r.offsetWidth;
    r.classList.remove('resetting');
    r.classList.remove('fading');
  }
  async loop() {
    for (;;) {
      this.reset();
      await raf();
      await this.def.play(this);
      await this.wait(this.def.hold || 3400);
      this.root.classList.add('fading');
      await this.wait(320);
    }
  }
}

/* FLIP reorder for lists */
function reorder(list, items) {
  const first = new Map(items.map(el => [el, el.getBoundingClientRect().top]));
  items.forEach(el => list.appendChild(el));
  if (REDUCE) return;
  items.forEach(el => {
    const dy = first.get(el) - el.getBoundingClientRect().top;
    el.style.transition = 'none';
    el.style.transform = `translateY(${dy}px)`;
  });
  void list.offsetWidth;
  items.forEach(el => {
    el.style.transition = 'transform 650ms var(--ease-in-out), opacity 360ms var(--ease-out), background-color 300ms ease, color 300ms ease';
    el.style.transform = '';
  });
}

function rel(root, el) {
  const a = root.getBoundingClientRect(), b = el.getBoundingClientRect();
  return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2 };
}

const DEMOS = {

  immo: {
    reset: s => { s.$('call').textContent = ''; },
    play: async s => {
      await s.wait(500); s.on('msg');
      await s.wait(700); s.on('typing', 'n1');
      await s.wait(900); s.on('l1');
      await s.wait(320); s.on('n2');
      await s.type(s.$('call'), 'crm.get_property({ ref: "308 Hills" })', 18);
      await s.wait(300); s.on('l2');
      await s.wait(320); s.on('n3');
      await s.wait(900); s.on('l3');
      await s.wait(320); s.on('n4', 'row');
      await s.wait(800); s.$('typing').classList.add('gone'); s.on('reply');
    }
  },

  ca: {
    init: s => {
      const st = s.root.querySelector('.stream');
      const size = () => st.style.setProperty('--w', st.clientWidth + 'px');
      size(); addEventListener('resize', size);
    },
    reset: s => { s.$('count').textContent = '0'; s.$('atext').textContent = ''; },
    play: async s => {
      await s.wait(300); s.on('line');
      s.count(s.$('count'), 48000000, 1600);
      await s.wait(1700); s.on('dot', 'alert');
      await s.wait(900); s.on('q');
      await s.wait(600); s.on('a');
      await s.type(s.$('atext'), "Le volume reçu aujourd'hui est sous la plage habituelle du domaine B. Les autres domaines sont complets et réguliers, le problème est donc propre à cette source.", 14);
      s.on('kpis');
    }
  },

  nomen: {
    data: [
      ['Conducteur livreur sur véhicule utilitaire léger', 0.71],
      ['Chauffeur routier', 0.33],
      ['Coursier', 0.94],
      ['Facteur', 0.52],
      ['Agent de tri postal', 0.21],
      ['Préparateur de commandes', 0.18],
      ['Manutentionnaire', 0.12],
      ['Magasinier', 0.09],
      ['Conducteur de taxi', 0.07],
      ['Conducteur de bus', 0.04]
    ],
    init(s) {
      const list = s.$('list');
      this.items = this.data.map(([name, sc]) => {
        const li = document.createElement('li');
        li.dataset.score = sc;
        li.innerHTML = `<span class="name"></span><span class="sbar"><i></i></span><span class="sc"></span>`;
        li.querySelector('.name').textContent = name;
        list.appendChild(li);
        return li;
      });
    },
    reset(s) {
      s.$('query').textContent = '';
      this.items.forEach(li => {
        s.$('list').appendChild(li);
        li.style.transition = li.style.transform = '';
        li.querySelector('.sbar i').style.transform = '';
        li.querySelector('.sc').textContent = '';
      });
    },
    async play(s) {
      await s.wait(400);
      await s.type(s.$('query'), 'Livreur de colis en scooter', 45);
      await s.wait(300); s.on('s1');
      for (const li of this.items) { li.classList.add('on'); await s.wait(70); }
      await s.wait(700); s.on('s2');
      this.items.forEach(li => {
        li.querySelector('.sbar i').style.transform = `scaleX(${li.dataset.score})`;
        li.querySelector('.sc').textContent = Number(li.dataset.score).toFixed(2).replace('.', ',');
      });
      await s.wait(800);
      const sorted = [...this.items].sort((a, b) => b.dataset.score - a.dataset.score);
      reorder(s.$('list'), sorted);
      await s.wait(750);
      sorted.forEach((li, i) => li.classList.add(i === 0 ? 'win' : 'dim'));
    }
  },

  hcp: {
    reset: s => { s.$('atext').textContent = ''; },
    async play(s) {
      const pulse = async k => { s.on(k); await s.wait(320); s.off(k); };
      await s.wait(400); s.on('q');
      await s.wait(300);
      await pulse('s1'); await pulse('s2');
      s.on('llm', 'd1'); s.$('d2').classList.add('dim'); s.$('d3').classList.add('dim');
      await pulse('s3'); await pulse('s4'); await pulse('s3'); await pulse('s2');
      s.on('a');
      await s.type(s.$('atext'), "D'après l'enquête emploi : 14 200 chômeurs pour 112 000 actifs à Fès, soit un taux de chômage de 12,7 %. (chiffres d'exemple)", 16);
    }
  },

  study: {
    async play(s) {
      await s.wait(400); s.on('qa');
      await s.wait(600); s.on('ra');
      await s.wait(600); s.on('aa');
      await s.wait(900); s.on('qb');
      await s.wait(600); s.on('rb');
      await s.wait(500); s.on('tree');
      await s.wait(500); s.on('hit');
      await s.wait(700); s.on('ab');
    }
  },

  shop: {
    reset: s => { s.$('atext').textContent = ''; s.$('stext').textContent = 'Rechercher un article'; },
    async play(s) {
      const cards = [...s.root.querySelectorAll('.card')];
      await s.wait(500); s.on('q');
      await s.wait(700); s.on('look', 'search');
      await s.type(s.$('stext'), 'théière · cadeau · < 30 €', 35);
      await s.wait(250);
      for (const c of cards) { c.classList.add(c.dataset.match ? 'hot' : 'dim'); await s.wait(90); }
      await s.wait(500);
      cards.find(c => c.dataset.match === 'best').classList.add('win');
      await s.wait(300); s.on('a');
      await s.type(s.$('atext'), "Je vous propose la Théière en argent, à 25 €. Il y a aussi la Théière en cuivre, à 29 €.", 16);
    }
  },

  bank: {
    data: [
      ['Accueil rapide et souriant', 'Maârif', 1],
      ["Une heure d'attente au guichet", 'Maârif', 0],
      ['Conseillère très claire', 'Agdal', 1],
      ['Distributeur souvent en panne', 'Agdal', 0],
      ['Dossier traité en deux jours', 'Maârif', 1],
      ['Personne ne répond au téléphone', 'Agdal', 0]
    ],
    init(s) {
      const box = s.$('reviews');
      this.items = this.data.map(([t, br, good]) => {
        const d = document.createElement('div');
        d.className = 'rv';
        d.dataset.good = good;
        d.innerHTML = '<span></span><em></em><span class="lab"></span>';
        d.children[0].textContent = t;
        d.children[1].textContent = br;
        d.children[2].textContent = good ? 'positif' : 'négatif';
        box.appendChild(d);
        return d;
      });
      // Bilan par agence : part d'avis positifs et négatifs
      const share = br => {
        const all = this.data.filter(d => d[1] === br), pos = all.filter(d => d[2]).length;
        return [pos / all.length * 100, (all.length - pos) / all.length * 100];
      };
      [['Maârif', 1], ['Agdal', 2]].forEach(([br, n]) => {
        const [p, q] = share(br);
        s.$('bp' + n).style.width = p + '%';
        s.$('bn' + n).style.width = q + '%';
      });
    },
    async play(s) {
      const step = async (t, e) => { s.$(t).classList.add('run'); await s.wait(650); s.$(t).classList.remove('run'); s.$(t).classList.add('done'); if (e) { s.on(e); await s.wait(250); } };
      await s.wait(400);
      s.$('t1').classList.add('run');
      for (const d of this.items) { d.classList.add('on'); await s.wait(110); }
      await step('t1', 'e1');
      await step('t2', 'e2');
      await step('t3', 'e3');
      s.$('t4').classList.add('run');
      await s.wait(300);
      for (const d of this.items) { d.classList.add(d.dataset.good === '1' ? 'good' : 'bad'); await s.wait(220); }
      s.$('t4').classList.remove('run'); s.$('t4').classList.add('done');
      await s.wait(300); s.on('bp1', 'bn1', 'bp2', 'bn2');
    }
  },

  svm: {
    init(s) {
      let seed = 7;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const g = s.$('pts');
      const dot = (x, y, cls) => {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.setAttribute('r', 3.2);
        c.setAttribute('class', 'pt ' + cls); g.appendChild(c);
      };
      const inside = (x, y, k) => ((x - 113) / (68 * k)) ** 2 + ((y - 100) / (58 * k)) ** 2 < 1;
      let b = 0, m = 0;
      while (b < 46) { const x = 40 + rnd() * 150, y = 40 + rnd() * 125; if (inside(x, y, 0.92)) { dot(x, y, 'b'); b++; } }
      while (m < 50) { const x = 12 + rnd() * 280, y = 10 + rnd() * 172; if (!inside(x, y, 1.12)) { dot(x, y, 'm'); m++; } }
    },
    reset(s) { s.$('trial').textContent = 'grid search'; s.$('rbar').style.transform = ''; s.$('rval').textContent = '·'; },
    async play(s) {
      const bar = v => { s.$('rbar').style.transform = `scaleX(${v})`; };
      await s.wait(500);
      s.$('trial').textContent = 'grid search · combinaison 1'; s.on('b1'); bar(0.62);
      await s.wait(1300); s.off('b1');
      s.$('trial').textContent = 'grid search · combinaison 2'; s.on('b2'); bar(0.78);
      await s.wait(1300); s.off('b2');
      s.$('trial').textContent = 'meilleure combinaison retenue'; s.on('b3'); bar(0.93);
      await s.wait(400); s.$('rval').textContent = '0,93';
    }
  },

  mail: {
    data: [
      { from: 'Sara L.', sub: 'Colis reçu abîmé', cat: 'Réclamation', k: 'c1', sum: 'Colis arrivé endommagé, elle veut un remplacement.', act: 'Envoyer un remplacement', prio: 'Haute' },
      { from: 'Karim B.', sub: 'Facture de mars en double', cat: 'Réclamation', k: 'c1', sum: 'Facturé deux fois en mars.', act: 'Rembourser le doublon', prio: 'Moyenne' },
      { from: 'Julie M.', sub: 'Ouvert samedi ?', cat: 'Question', k: 'c2', sum: 'Demande les horaires du samedi.' },
      { from: 'Hôtel Atlas', sub: 'Devis pour 40 chaises', cat: 'Vente', k: 'c3', sum: 'Veut un devis pour 40 chaises livrées en mai.' }
    ],
    reset(s) {
      s.$('mails').innerHTML = ''; s.$('claims').innerHTML = '';
      ['c1', 'c2', 'c3'].forEach(k => { s.$(k).textContent = '0'; });
      this.items = this.data.map(m => {
        const li = document.createElement('li');
        li.className = 'mail';
        li.innerHTML = '<div class="m-top"><b></b><span class="m-tag"></span></div><div class="m-sub"></div><div class="m-sum"></div>';
        li.querySelector('b').textContent = m.from;
        li.querySelector('.m-tag').textContent = m.cat;
        li.querySelector('.m-tag').dataset.cat = m.k;
        li.querySelector('.m-sub').textContent = m.sub;
        li.querySelector('.m-sum').textContent = m.sum;
        s.$('mails').appendChild(li);
        return li;
      });
    },
    async play(s) {
      await s.wait(400);
      for (let i = 0; i < this.data.length; i++) {
        const m = this.data[i], li = this.items[i];
        li.classList.add('on');
        await s.wait(350); li.classList.add('run');
        await s.wait(700); li.classList.remove('run'); li.classList.add('done');
        const c = s.$(m.k); c.textContent = String(Number(c.textContent) + 1);
        c.parentElement.classList.remove('hot'); void c.offsetWidth; c.parentElement.classList.add('hot');
        if (m.prio) {
          const row = document.createElement('li');
          row.innerHTML = '<span class="prio"></span><div><b></b><span></span></div>';
          row.querySelector('.prio').textContent = m.prio;
          row.querySelector('.prio').dataset.p = m.prio === 'Haute' ? 'high' : 'mid';
          row.querySelector('b').textContent = m.sub;
          row.querySelector('div span').textContent = m.sum + ' Action proposée : ' + m.act.toLowerCase() + '.';
          s.$('claims').appendChild(row);
          await raf(); row.classList.add('on');
        }
        await s.wait(450);
      }
    }
  },

  odoo: {
    reset(s) { const l = s.root.querySelector('.lead.new'); if (l) l.remove(); },
    move(el, col) {
      const a = el.getBoundingClientRect();
      col.appendChild(el);
      if (REDUCE) return;
      const b = el.getBoundingClientRect();
      el.style.transition = 'none';
      el.style.transform = `translate(${a.left - b.left}px, ${a.top - b.top}px)`;
      void el.offsetWidth;
      el.style.transition = 'transform 650ms var(--ease-in-out), opacity 400ms var(--ease-out), border-color 300ms ease';
      el.style.transform = '';
    },
    async play(s) {
      await s.wait(400); s.on('mail');
      await s.wait(900); s.on('s1', 'm1');
      const lead = document.createElement('div');
      lead.className = 'lead new';
      lead.innerHTML = '<b>Hôtel Atlas</b><span>40 chaises · 3 200 €</span><em class="l-tag">Devis à vérifier</em>';
      s.$('colA').appendChild(lead);
      await raf(); lead.classList.add('on');
      await s.wait(1100); s.on('s2', 'm3');
      this.move(lead, s.$('colB'));
      await s.wait(1100); s.on('s3', 'm2');
      this.move(lead, s.$('colC'));
      await s.wait(700); lead.classList.add('done');
    }
  },

  osint: {
    data: [
      { q: 'site:pappers.fr "Léa Moreau"', r: '3 résultats', n: ['n1', 'e1'] },
      { q: 'site:legifrance.gouv.fr "Léa Moreau"', r: '1 résultat', n: ['n5', 'e5'] },
      { q: '"Léa Moreau" filetype:pdf', r: '7 résultats', n: ['n2', 'e2'] },
      { q: 'pagesjaunes.fr', r: 'bloqué : données personnelles', block: true },
      { q: '"Léa Moreau" tribune Atelier Nord', r: '9 résultats', n: ['n3', 'e3', 'n4', 'e4'] }
    ],
    reset(s) {
      const ol = s.$('queries'); ol.innerHTML = '';
      this.items = this.data.map(d => {
        const li = document.createElement('li');
        if (d.block) li.className = 'blk';
        li.innerHTML = '<code></code><span></span>';
        li.querySelector('code').textContent = d.q;
        li.querySelector('span').textContent = d.r;
        ol.appendChild(li);
        return li;
      });
    },
    async play(s) {
      await s.wait(400);
      for (let i = 0; i < this.data.length; i++) {
        const d = this.data[i], li = this.items[i];
        li.classList.add('on', 'run');
        await s.wait(700);
        li.classList.remove('run'); li.classList.add('done');
        if (d.n) {
          for (let j = 0; j < d.n.length; j += 2) {
            s.on(d.n[j + 1]); await s.wait(180); s.on(d.n[j]); await s.wait(260);
          }
        }
        await s.wait(300);
      }
    }
  },

  attn: {
    weights: [0.05, 0.62, 0.08, 0.03, 0.04, null, 0.1, 0.08],
    draw(s) {
      const svg = s.$('arcs'), toks = [...s.$('tokens').children];
      const lit = s.$('cap').classList.contains('on');
      svg.innerHTML = '';
      const f = rel(s.root, toks[5]), top = el => rel(s.root, el).y - el.offsetHeight / 2 - 2;
      this.arcs = [];
      toks.forEach((t, i) => {
        const w = this.weights[i];
        if (w == null) return;
        const p = rel(s.root, t), y0 = top(toks[5]), y1 = top(t);
        const lift = 24 + Math.abs(p.x - f.x) * 0.32;
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', `M${f.x},${y0} C${f.x},${y0 - lift} ${p.x},${y1 - lift} ${p.x},${y1}`);
        path.setAttribute('pathLength', 1);
        path.setAttribute('class', 'arc' + (lit ? ' on' : ''));
        path.style.strokeWidth = 1 + w * 7;
        path.style.opacity = 0.25 + w;
        svg.appendChild(path);
        this.arcs.push(path);
      });
    },
    init(s) {
      this.draw(s);
      let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => this.draw(s), 120); });
      document.fonts && document.fonts.ready.then(() => this.draw(s));
    },
    async play(s) {
      this.draw(s);
      await s.wait(400);
      const order = [...this.arcs].sort((a, b) => parseFloat(a.style.opacity) - parseFloat(b.style.opacity));
      for (const a of order) { a.classList.add('on'); await s.wait(110); }
      await s.wait(300);
      s.$('tokens').children[1].classList.add('hot');
      s.on('cap');
    }
  }
};

const scenes = new Map();
document.querySelectorAll('[data-demo]').forEach(root => {
  const def = DEMOS[root.dataset.demo];
  if (!def) return;
  const s = new Scene(root, def);
  def.init && def.init(s);
  scenes.set(root, s);
});

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    const s = scenes.get(e.target);
    s.running = e.isIntersecting;
    e.target.classList.toggle('paused', !e.isIntersecting);
    if (e.isIntersecting && !s.started) { s.started = true; s.loop(); }
  });
}, { threshold: 0.35 });
scenes.forEach((s, root) => io.observe(root));

/* Hero console: the agents' log plays once after the hero has entered; "Rejouer" plays it again. */
(() => {
  const box = document.querySelector('[data-console]');
  if (!box) return;
  const log = box.querySelector('.c-log');
  const ok = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';
  const warn = '<svg class="warn" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v5.5M8 12.2v.1"/></svg>';
  const entries = [
    ['09:41', 'Mail', 'Réclamation résumée et ajoutée au tableau de bord'],
    ['09:41', 'Odoo', 'Opportunité Hôtel Atlas créée, devis préparé'],
    ['09:42', 'WhatsApp', "Fiche de l'appartement 308 Hills envoyée à l'agent"],
    ['09:43', 'Alerte', 'Domaine B sous son propre historique', true],
    ['09:44', 'HCP', 'Taux de chômage à Fès calculé'],
    ['09:45', 'Boutique', 'Théière en argent proposée au client']
  ];
  let run = 0;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  async function play() {
    const id = ++run;
    log.innerHTML = '';
    await sleep(900);
    for (const [t, src, txt, alert] of entries) {
      if (id !== run) return;
      const li = document.createElement('li');
      li.innerHTML = `<time></time><span class="src${alert ? ' warn' : ''}"></span><span class="txt"></span>${alert ? warn : ok}`;
      li.children[0].textContent = t;
      li.children[1].textContent = src;
      li.children[2].textContent = txt;
      log.querySelectorAll('.fresh').forEach(e => e.classList.remove('fresh'));
      li.classList.add('fresh');
      log.appendChild(li);
      requestAnimationFrame(() => requestAnimationFrame(() => li.classList.add('on')));
      await sleep(1300);
    }
    log.querySelectorAll('.fresh').forEach(e => e.classList.remove('fresh'));
  }
  box.querySelector('[data-replay]').addEventListener('click', play);
  play();
})();
