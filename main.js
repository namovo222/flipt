/* Logika webu flipt.cz – obsah se bere z content.js */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const dot = (color) => { const d = el('span', 'dot'); d.style.background = color; return d; };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CAT_COLORS = { 'POKÉMON': '#A78BFA', 'ELEKTRONIKA': '#7CC4FF', 'SNEAKERS': '#F0ABFC' };
  const kc = (n) => Math.round(n).toLocaleString('cs-CZ') + ' Kč';

  /* odkazy */
  document.querySelectorAll('[data-link]').forEach((a) => {
    const url = LINKS[a.dataset.link];
    if (url && /^https?:\/\//.test(url) && !url.includes('[')) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
  });

  /* plovoucí tlačítko na mobilu */
  const sticky = $('.sticky-cta'), heroEl = $('.hero'), outroEl = $('.outro');
  if ('IntersectionObserver' in window) {
    let pastHero = false, atEnd = false;
    const upd = () => sticky.classList.toggle('show', pastHero && !atEnd);
    new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; upd(); }).observe(heroEl);
    new IntersectionObserver(([e]) => { atEnd = e.isIntersecting; upd(); }).observe(outroEl);
  }

  /* menu */
  const header = $('.header'), menuBtn = $('.menu-btn'), nav = $('#nav'), navCta = $('.nav-cta');
  const mq = window.matchMedia('(max-width: 760px)');
  const syncCta = () => { navCta.hidden = !mq.matches; };
  syncCta(); mq.addEventListener('change', syncCta);
  const setMenu = (open) => { header.classList.toggle('menu-open', open); menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.setAttribute('aria-label', open ? 'Zavřít menu' : 'Otevřít menu'); };
  menuBtn.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* rotující slovo */
  const rot = $('#rot');
  const wordEls = WORDS.map((w, i) => { const s = el('span', i === 0 ? 'on' : '', w); if (i) s.setAttribute('aria-hidden', 'true'); rot.append(s); return s; });

  /* živý feed */
  const feedBox = $('#feed'), times = ['právě teď', 'před 1 min', 'před 3 min', 'před 5 min'];
  const cards = FEED.map((f) => {
    const c = el('div', 'fcard');
    const top = el('div', 'fcard-top'), left = el('span'), time = el('span');
    left.append(dot(f.color), document.createTextNode(f.src)); top.append(left, time);
    const main = el('div', 'fcard-main'); main.append(el('strong', '', f.name), el('span', 'chip', f.chip));
    c.append(top, main); feedBox.append(c);
    return { c, time };
  });
  const layoutFeed = (tick) => {
    const n = cards.length;
    cards.forEach(({ c, time }, i) => {
      const slot = ((tick - i) % n + n) % n;
      const y = slot <= 3 ? slot * 84 : -84;
      c.style.transform = `translateY(${y}px) scale(${slot === 0 ? 1 : .98})`;
      c.style.opacity = [1, .82, .55][slot] ?? 0;
      time.textContent = times[Math.min(slot, 3)];
    });
  };

  let tick = 0;
  layoutFeed(0);
  if (!reduced) {
    setInterval(() => {
      if (document.hidden) return;
      tick++;
      wordEls.forEach((w, i) => w.classList.toggle('on', i === tick % WORDS.length));
      layoutFeed(tick);
    }, 2600);
  }

  /* ticker (2× kvůli plynulé smyčce) */
  const track = $('#ticker');
  [...TICKER, ...TICKER].forEach(([k, v, color]) => { const s = el('span'); s.append(dot(color), el('b', '', k), document.createTextNode(v)); track.append(s); });

  /* kalkulačka */
  const buy = $('#buy'), sell = $('#sell'), fees = $('#fees'), profitEl = $('#profit'), roiEl = $('#roi');
  const calc = () => {
    const b = +buy.value, s = +sell.value, f = +fees.value, p = s - b - f;
    $('#o-buy').textContent = kc(b); $('#o-sell').textContent = kc(s); $('#o-fees').textContent = kc(f);
    profitEl.textContent = (p > 0 ? '+' : '') + kc(p); profitEl.classList.toggle('neg', p < 0);
    roiEl.textContent = b > 0 ? Math.round(p / b * 100) + ' %' : '–';
  };
  [buy, sell, fees].forEach((i) => i.addEventListener('input', calc)); calc();

  /* niche */
  const list = $('#niche-list'), panelIn = $('#panel-in'), glow = $('#panel-glow');
  const rows = NICHES.map((n, i) => {
    const b = el('button', 'nrow'); b.type = 'button'; b.setAttribute('role', 'tab');
    b.append(el('span', 'n', String(i + 1).padStart(2, '0')), el('span', 't', n.name), el('span', 'a', '→'));
    b.addEventListener('click', () => selectNiche(i)); list.append(b); return b;
  });
  const fillNiche = (n) => {
    $('#p-level').textContent = n.level; $('#p-name').textContent = n.name; $('#p-desc').textContent = n.desc;
    $('#p-mon').replaceChildren(...n.monitors.map((m) => el('span', '', m)));
    $('#p-guides').replaceChildren(...n.guides.map((g, i) => { const li = el('li'); li.append(el('span', '', String(i + 1).padStart(2, '0')), document.createTextNode(g)); return li; }));
    glow.style.background = `radial-gradient(circle, rgba(${n.rgb},.42), rgba(${n.rgb},0) 65%)`;
  };
  let current = -1;
  function selectNiche(i) {
    if (i === current) return;
    rows.forEach((r, j) => { r.classList.toggle('on', i === j); r.setAttribute('aria-selected', String(i === j)); });
    if (current === -1 || reduced) { fillNiche(NICHES[i]); }
    else { panelIn.classList.add('fade'); setTimeout(() => { fillNiche(NICHES[i]); panelIn.classList.remove('fade'); }, 250); }
    current = i;
  }
  selectNiche(0);

  /* kalendář */
  const MONTHS = ['Leden', 'Únor', 'Březen', 'Duben', 'Květen', 'Červen', 'Červenec', 'Srpen', 'Září', 'Říjen', 'Listopad', 'Prosinec'];
  const MONTHS_GEN = ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'];
  const { year, month, drops } = CALENDAR;
  let selected = CALENDAR.selected;
  const calTitle = $('#cal-title'); calTitle.textContent = MONTHS[month] + ' ';
  calTitle.append(el('em', 'ser', String(year)));
  const days = $('#days'), offset = (new Date(year, month, 1).getDay() + 6) % 7, count = new Date(year, month + 1, 0).getDate();
  for (let k = 0; k < offset; k++) days.append(el('div'));
  const dayBtns = [];
  for (let d = 1; d <= count; d++) {
    const items = drops[d] || [];
    const b = el('button', 'day' + (items.length ? ' has' : '')); b.type = 'button';
    b.setAttribute('aria-label', `${d}. ${MONTHS_GEN[month]}${items.length ? `, dropů: ${items.length}` : ''}`);
    const dots = el('span', 'dots'); items.forEach((x) => dots.append(dot(CAT_COLORS[x.cat] || '#A78BFA')));
    b.append(el('span', '', String(d)), dots);
    b.addEventListener('click', () => selectDay(d));
    days.append(b); dayBtns[d] = b;
  }
  function selectDay(d) {
    selected = d;
    dayBtns.forEach((b, i) => { if (b) { b.classList.toggle('on', i === d); b.setAttribute('aria-pressed', String(i === d)); } });
    $('#agenda-date').textContent = `${d}. ${MONTHS_GEN[month]}`;
    const items = drops[d] || [], box = $('#agenda-list');
    if (!items.length) { box.replaceChildren(el('p', '', 'Na tento den zatím nejsou žádné dropy.')); box.firstChild.style.cssText = 'margin:0;color:var(--mu)'; return; }
    box.replaceChildren(...items.map((x) => {
      const card = el('div', 'drop'), top = el('div', 'drop-top'), cat = el('span', '', x.cat);
      cat.style.color = CAT_COLORS[x.cat] || '#A78BFA';
      top.append(cat, el('span', '', x.time)); card.append(top, el('strong', '', x.name), el('small', '', x.shop));
      return card;
    }));
  }
  selectDay(selected);

  /* vynořování při scrollu */
  const reveal = document.querySelectorAll('.rv');
  if (reduced || !('IntersectionObserver' in window)) { reveal.forEach((n) => n.classList.add('is-in')); }
  else {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    reveal.forEach((n) => io.observe(n));
  }
})();
