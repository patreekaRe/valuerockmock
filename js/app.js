/* ValueRock — concept redesign. No dependencies. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = n => n == null ? null : n.toLocaleString('en-US');
  const SITE = 'https://www.valuerockrealty.com/';
  const P = window.VR_PROPERTIES || [];
  const byId = Object.fromEntries(P.map(p => [p.id, p]));

  /* ───────── content ───────── */
  const CAPS = [
    ['Investment Management', 'A disciplined approach to optimize each asset and consistently achieve above-market returns.'],
    ['Asset Management', 'Efficient, effective management of the property portfolio — outperforming the market and leading publicly traded peers, with consistent Net Operating Income growth.'],
    ['Acquisitions & Dispositions', 'Key expertise in property valuations and positioning to unlock optimal returns while acquiring or disposing of an asset.'],
    ['Advisory Services', 'Strategic capabilities and expertise lent to partners — participating as joint-venture partner or investor.'],
    ['Capital Markets', 'More than $20B in structured financing, backed by a strong balance sheet and a 100% capital mindset.'],
    ['Re/Development', 'Entitlements, the ability to re-imagine properties, and identifying the best use for each asset to reduce risk.'],
  ];
  // ValueRock's own sector icons, cropped from their graphic (assets/img/property2.png): [name, x, y] of a 124px cell
  const SECTORS = [['Mixed-Use', 76, 8.5], ['Medical', 363.5, 8.5], ['Retail', 666.5, 8.5], ['Industrial', 950, 8.5], ['Multi-Family', 1268.5, 8.5],
    ['Tech Office', 76, 387], ['Hospitality', 363, 387], ['Build-to-Suit', 666.5, 387], ['Senior Living', 950.5, 387], ['Master Land Plan', 1263.5, 387]];
  const SECTOR_TYPES = { 'Mixed-Use': ['Mixed-Use'], Medical: ['Medical & Office'], Retail: ['Shopping Center', 'Single-Tenant Net Lease'] };
  const sectorHTML = SECTORS.map(([n, x, y]) => {
    const ic = `<i class="amen__ic" style="--x:${x};--y:${y}" aria-hidden="true"></i><span>${n}</span>`;
    return `<li><div class="amen__b">${ic}</div></li>`;
  }).join('');
  const CYCLES = [
    ['2001', 'Dot-com downturn', 'Thriving in the aftermath', 'Insights, discipline, focus, in-depth market research, and critical investment timing allowed the company to thrive in the aftermath of the 2001 economic downturn.'],
    ['2008', 'Great Recession', 'Selling before the storm', 'ValueRock disposed of many of its assets before the 2008 Great Recession — then took advantage of market opportunities to excel in the years that followed.'],
    ['2020', 'COVID-19 pandemic', 'Hands-on when it mattered', 'ValueRock took an even more hands-on, proactive approach than usual — working with lenders, property managers, tenants, and vendors on solutions that worked for all parties. The efforts brought positive results while the vast majority of the industry was struggling.'],
    ['Today', 'Consistent NOI growth', 'Outperforming peers', 'ValueRock continues to efficiently and effectively asset manage its portfolio to outperform the market and leading publicly traded peers, with consistent Net Operating Income growth.'],
  ];
  const ORGS = ['Hawaii Meals on Wheels', "Ford's Theatre", 'Vista Del Mar', 'Aloha Harvest', 'The Institute for Human Services', 'Prentice School', 'Maui Food Bank', 'Boys and Girls Club', 'Canyon Acres Children and Family Services', 'Children of the Nations', 'Susan G. Komen', 'St. James Inn', 'The Food Basket – Hawaii', 'Kauai Christian Academy', 'Irvine Police Association', 'Share Our Selves', 'Orange County Fire Service Association', 'South Central Scholars', 'Honolulu Japanese Jr. Chamber of Commerce', 'Autism Speaks', 'Wasatch County 4-H', 'Huntington Beach Boys & Girls Club', 'Prostate Cancer Foundation'];
  const NEWS = [
    { d: 'Dec 2024', y: 2024, c: 'Development', t: 'ValueRock Opens 21-Acre The Commons Mixed-Use Project in Aliso Viejo', x: 'The project features 200,000 SF of restaurants and retail tenants, including Tesla, 99 Ranch Market, Daiso, and Philz Coffee, all slated to open by the end of the year. Additional tenants, including Bowlero (a Lucky Strike concept), will open in 2025. The Commons will also include a proposed 343-unit residential project.', src: 'California Centers Weekly', p: 'the-commons-aliso-viejo' },
    { d: 'Nov 2024', y: 2024, c: 'Acquisition', t: 'ValueRock Acquires Aliso Viejo Town Center Pad Building', x: 'The company is excited for this opportunity to increase its portfolio of commercial properties in Aliso Viejo. ValueRock has a strategic vision for this property and others in the corridor, including the near-complete remodel and re-tenanting of the former Lowe’s building, which will include Tesla and 99 Ranch Market.', u: 'copy-of-asian-supermarkets-news' },
    { d: 'Apr 2023', y: 2023, c: 'Insight', t: 'Asian Supermarkets: Creating Their Own Strategic Niche & Well Positioned to Succeed Long Term', x: 'Senior Managing Director Dennis Vaccaro notes that Asian grocery operators have adopted a successful sub-tenant business model imported directly from overseas: “Asian operators have a completely different business model than traditional American grocers. They sublease a large percentage of their floor area to subtenants.”', u: 'copy-of-vr-expands-dev-platform-pr-1' },
    { d: 'Mar 2023', y: 2023, c: 'Acquisition', t: 'ValueRock Acquires a 24-Hour Fitness in Rancho Santa Margarita for $8.875M', x: 'ValueRock has acquired the 20,000-square-foot 24-Hour Fitness located at 22331 El Paseo, Rancho Santa Margarita.', u: '24hourfitnessrsm', p: '24hourfitnessrsm' },
    { d: 'Feb 2023', y: 2023, c: 'Leasing', t: 'Little France Expands Its Footprint at College Center, Mission Viejo', x: 'Little France Coffee & Bakery has doubled its retail space within College Center. Close to The Shops at Mission Viejo, Little France ranks #13 in Yelp’s Top 100 US Restaurants 2023 — a huge accomplishment for owner Shahin Joudat, who opened the café to showcase pastry chef Lionel Touya’s skills.', u: 'littlefrancepr', p: 'college-center' },
    { d: 'Feb 2023', y: 2023, c: 'Acquisition', t: 'ValueRock Acquires a Medical Office in Tustin for $18M', x: 'ValueRock has acquired the 45,771-square-foot Tustin Medical Arts Center — an opportunity to acquire value-add medical offices on 3.89 acres of land.', u: 'medicalartscenter-tustin', p: 'tustinmedicalartscenter' },
    { d: 'Jan 2023', y: 2023, c: 'Acquisition', t: 'ValueRock Acquires a Value-Add Mixed-Use Retail and Office Property in Manhattan Beach', x: 'ValueRock has acquired the 4,093-square-foot commercial project located at 1212–1220 Highland Ave., in the heart of Manhattan Beach, CA, for $11 million.', u: 'manhattanbeachpr', p: 'highlandmanhattanbeach' },
    { d: 'Jan 2023', y: 2023, c: 'Acquisition', t: 'ValueRock Acquires The Ranch, a Value-Add Mixed-Use Center in Diamond Bar', x: 'ValueRock has acquired a 60,000-square-foot value-add center, The Ranch, in Diamond Bar, CA, for $11.5 million. The property is comprised of a mix of retail and office on 5.36 acres of land.', p: 'theranch-diamondbar' },
    { d: 'Dec 2022', y: 2022, c: 'Disposition', t: 'ValueRock Sells a Bank of America in Hawthorne, CA for $11.125M', x: 'ValueRock has sold a 12,919-square-foot single-tenant, absolute triple-net property leased to Bank of America on Hawthorne Blvd. The investment presented a rare opportunity for the city to purchase a large 1.12-acre parcel fronting City Hall for future use.', u: 'copy-of-mel-s-acqusition-pr-2' },
    { d: 'Nov 2022', y: 2022, c: 'Development', t: 'Tesla Showroom and Service Center Coming to Aliso Viejo', x: 'Three stores at The Commons will be converted into a Tesla showroom and service center. The city council approved a conditional-use permit in July to remodel the center, which lost its key anchor, Lowe’s, in 2019.', src: 'OC Register', p: 'the-commons-aliso-viejo' },
    { d: 'Oct 2022', y: 2022, c: 'Disposition', t: 'ValueRock Sells a Sprouts Farmers Market in Folsom, CA for $11.3M', x: 'The single-tenant, net-leased grocery store was part of The Bidwell Center. The $11.30 million sale price represented a 5.45 percent cap rate — one of the lowest for a single-tenant grocery store in Northern California, according to CoStar.', u: 'copy-of-mel-s-acqusition-pr-1' },
    { d: 'May 2022', y: 2022, c: 'Leasing', t: 'South OC Entry: 99 Ranch Signs Two Leases Totaling 86,430 SF', x: '99 Ranch signed two leases in Tustin and Aliso Viejo at retail properties owned by Irvine-based ValueRock — including a 45,000-square-foot deal at Aliso Commons, its first location in South Orange County.', src: 'Orange County Business Journal', u: 'copy-of-mel-s-acqusition-pr' },
    { d: 'Apr 2022', y: 2022, c: 'Leasing', t: 'ValueRock Adds Target in Yorba Linda, 99 Ranch Market in Tustin', x: 'ValueRock signed three leases totaling 85,800 square feet at two Orange County retail centers — adding national retailers Target and Denny’s at Valley View shopping center, and a new 41,400-square-foot 99 Ranch Market at Larwin Square in Tustin.', u: 'copy-of-vr-expands-dev-platform-pr', p: 'valley-view-shopping-center' },
    { d: 'Feb 2022', y: 2022, c: 'Disposition', t: 'More Residential Conversions on Tap for Long Beach', x: 'The office property at 6700 E. Pacific Coast Highway may soon be converted into residential space; the seller was ValueRock. “We greatly support the city of Long Beach’s vision of redevelopment and are excited to select Holland and Invesco to develop this property,” Vaccaro said.', src: 'CoStar', u: 'congressionalnews' },
  ].map((n, i) => ({ ...n, img: `assets/img/news/n${i + 1}.jpg` }));

  /* ───────── theme ───────── */
  const themeBtn = $('#themeToggle');
  const applyTheme = t => {
    root.dataset.theme = t;
    try { localStorage.setItem('vr-theme', t); } catch {}
    themeBtn.setAttribute('aria-pressed', String(t === 'dark'));
    $('meta[name="theme-color"]').content = t === 'dark' ? '#0d1316' : '#f5f3ee';
  };
  themeBtn.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || reduced) return applyTheme(next);
    const r = themeBtn.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(() => applyTheme(next)).ready.then(() => {
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] },
        { duration: 620, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
    }).catch(() => {});
  });

  /* ───────── nav, progress, parallax ───────── */
  const nav = $('#nav'), bar = $('#progressBar'), heroBg = $('#heroBg'), toTop = $('#toTop');
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('is-solid', y > 40 || (document.body.dataset.route || 'home') !== 'home');
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    toTop.classList.toggle('on', y > innerHeight * 1.2);
    if (!reduced && y < innerHeight * 1.2) heroBg.style.transform = `translate3d(0, ${y * 0.18}px, 0)`;
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0 }));

  const burger = $('#burger');
  const setMenu = open => { nav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : ''; };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  const links = $$('#navLinks a');

  /* ───────── reveal + counters ───────── */
  const countUp = el => {
    const end = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (reduced) return;
    const t0 = performance.now(), dur = 1400;
    const step = t => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = pre + Math.round(end * e).toLocaleString('en-US') + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('[data-count]', e.target).concat(e.target.matches('[data-count]') ? [e.target] : []).forEach(countUp);
    io.unobserve(e.target);
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  const watch = (scope = document) => $$('.reveal:not(.in)', scope).forEach((el, i) => {
    const sibs = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains('reveal')) : [];
    el.style.setProperty('--d', Math.min(sibs.indexOf(el), 5) * 0.07 + 's');
    io.observe(el);
  });

  /* ───────── contour lines (survey-map motif) ───────── */
  const drawTopo = svg => {
    const o = JSON.parse(svg.dataset.topo), W = 1200, H = 800;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    let s = o.seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const ph = Array.from({ length: 4 }, () => rnd() * Math.PI * 2);
    const cx = o.cx * W, cy = o.cy * H; let out = '';
    for (let i = 1; i <= o.rings; i++) {
      const r = i * o.step * (1 + i * 0.012); let d = '';
      for (let a = 0; a <= 360; a += 4) {
        const t = a * Math.PI / 180;
        const k = 1 + 0.16 * Math.sin(2 * t + ph[0] + i * 0.09) + 0.09 * Math.sin(3 * t + ph[1] - i * 0.13) + 0.05 * Math.sin(5 * t + ph[2] + i * 0.05) + 0.03 * Math.sin(7 * t + ph[3]);
        d += (a ? 'L' : 'M') + (cx + Math.cos(t) * r * k * 1.25).toFixed(1) + ' ' + (cy + Math.sin(t) * r * k).toFixed(1);
      }
      out += `<path d="${d}Z"${i % 5 === 0 ? ' class="idx"' : ''}/>`;
    }
    svg.innerHTML = out;
  };
  $$('.topo[data-topo]').forEach(drawTopo);

  /* ───────── capability nexus ───────── */
  (() => {
    const viz = $('#nexusViz'), panel = $('#nexusPanel'); let cur = 0, timer;
    const C = 250, RO = 150, PR = 66;
    const pos = i => { const a = (-90 + i * 60) * Math.PI / 180; return [C + Math.cos(a) * RO, C + Math.sin(a) * RO]; };
    const words = ['Vision', 'Intelligence', 'Creativity', 'Experience'];
    let svg = `<svg viewBox="-14 -14 528 528" role="presentation">
      <circle class="nx-ring" cx="${C}" cy="${C}" r="228"/><circle class="nx-ring nx-ring--dash" cx="${C}" cy="${C}" r="${RO}"/>`;
    const wp = [[C, 4, 0], [C + 246, C, 90], [C, 500 + 3, 0], [C - 246, C, -90]];
    words.forEach((w, i) => svg += `<text class="nx-word" text-anchor="middle" dominant-baseline="middle" transform="translate(${wp[i][0]} ${wp[i][1]}) rotate(${wp[i][2]})">${w}</text>`);
    CAPS.forEach((c, i) => { const [x, y] = pos(i); svg += `<line class="nx-spoke" data-i="${i}" x1="${C}" y1="${C}" x2="${x}" y2="${y}"/>`; });
    CAPS.forEach((c, i) => {
      const [x, y] = pos(i); const parts = c[0].replace(' & ', ' &|').replace('Investment ', 'Investment|').replace('Asset ', 'Asset|').replace('Advisory ', 'Advisory|').replace('Capital ', 'Capital|').split('|');
      svg += `<g class="nx-petal" role="tab" tabindex="0" data-i="${i}" aria-selected="false" aria-label="${esc(c[0])}"><circle cx="${x}" cy="${y}" r="${PR}"/>` +
        parts.map((p, j) => `<text x="${x}" y="${y + 4 + (j - (parts.length - 1) / 2) * 15}">${esc(p)}</text>`).join('') + `</g>`;
    });
    svg += `<circle class="nx-core" cx="${C}" cy="${C}" r="62"/><svg x="${C - 46}" y="${C - 17}" width="92" height="34"><use href="#vr-logo"/></svg></svg>`;
    viz.innerHTML = svg;
    const show = (i, user) => {
      cur = (i + CAPS.length) % CAPS.length;
      $$('.nx-petal', viz).forEach((g, j) => g.setAttribute('aria-selected', String(j === cur)));
      $$('.nx-spoke', viz).forEach((l, j) => l.classList.toggle('on', j === cur));
      panel.innerHTML = `<span class="num">0${cur + 1} / 0${CAPS.length}</span><h3>${esc(CAPS[cur][0])}</h3><p>${esc(CAPS[cur][1])}</p>
        <div class="nexus__nav"><button type="button" data-d="-1" aria-label="Previous capability">←</button><button type="button" data-d="1" aria-label="Next capability">→</button></div>`;
      if (user) { clearInterval(timer); timer = null; }
    };
    viz.addEventListener('click', e => { const g = e.target.closest('.nx-petal'); if (g) show(+g.dataset.i, true); });
    viz.addEventListener('mouseover', e => { const g = e.target.closest('.nx-petal'); if (g && +g.dataset.i !== cur) show(+g.dataset.i, true); });
    viz.addEventListener('keydown', e => {
      const g = e.target.closest('.nx-petal'); if (!g) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(+g.dataset.i, true); }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); show(cur + (e.key === 'ArrowRight' ? 1 : -1), true); $$('.nx-petal', viz)[cur].focus(); }
    });
    panel.addEventListener('click', e => { const b = e.target.closest('button[data-d]'); if (b) show(cur + +b.dataset.d, true); });
    show(0);
    if (!reduced) new IntersectionObserver(([e]) => {
      if (e.isIntersecting && timer === undefined) timer = setInterval(() => show(cur + 1), 3800);
    }, { threshold: 0.5 }).observe(viz);
    $('#homeSectors').innerHTML = sectorHTML;
  })();

  /* ───────── market-cycle timeline ───────── */
  (() => {
    const rail = $('#cycleRail'), panel = $('#cyclePanel');
    rail.innerHTML = CYCLES.map((c, i) => `<button class="cy" type="button" role="tab" data-i="${i}" aria-selected="false"><span class="cy__y">${c[0]}</span><span class="cy__dot"></span><span class="cy__l">${c[1]}</span></button>`).join('');
    const show = i => {
      $$('.cy', rail).forEach((b, j) => { b.setAttribute('aria-selected', String(j === i)); b.classList.toggle('past', j < i); });
      const dot = $$('.cy__dot', rail)[i], rr = rail.getBoundingClientRect(), dr = dot.getBoundingClientRect();
      rail.style.setProperty('--p', (rr.width ? ((dr.left + dr.width / 2 - rr.left) / rr.width) * 100 : 0) + '%');
      panel.innerHTML = `<div><span class="num">${esc(CYCLES[i][1])}</span><h3 style="margin-top:14px">${esc(CYCLES[i][2])}</h3></div><p>${esc(CYCLES[i][3])}</p>`;
    };
    rail.addEventListener('click', e => { const b = e.target.closest('.cy'); if (b) show(+b.dataset.i); });
    rail.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const i = +document.activeElement.dataset.i; if (Number.isNaN(i)) return;
      const n = Math.max(0, Math.min(CYCLES.length - 1, i + (e.key === 'ArrowRight' ? 1 : -1)));
      $$('.cy', rail)[n].focus(); show(n);
    });
    show(1);
    addEventListener('resize', () => show(+($('.cy[aria-selected="true"]', rail)?.dataset.i || 0)));
  })();

  /* ───────── portfolio explorer ───────── */
  const pageSize = () => innerWidth < 720 ? 6 : 12;
  const state = { sector: null, q: '', type: 'All', st: null, sort: 'featured', view: 'grid', lim: pageSize() };
  const pmore = $('#pmore');
  const grid = $('#pgrid'), pcount = $('#pcount'), pclear = $('#pclear'), pempty = $('#pempty');
  const STATE_NAMES = { CA: 'California', HI: 'Hawaii', NV: 'Nevada', OR: 'Oregon', UT: 'Utah', WA: 'Washington', GA: 'Georgia', ID: 'Idaho', NH: 'New Hampshire', NY: 'New York', OH: 'Ohio', SC: 'South Carolina', TX: 'Texas', VA: 'Virginia', WV: 'West Virginia', WY: 'Wyoming' };
  const stCount = {}; P.forEach(p => p.states.forEach(s => stCount[s] = (stCount[s] || 0) + 1));
  const others = Object.keys(STATE_NAMES).filter(s => !stCount[s]).map(s => STATE_NAMES[s]);
  $('#mapNote').textContent = others.length ? `Additional holdings in ${others.slice(0, -1).join(', ')} and ${others.at(-1)} are not individually listed.` : '';

  /* property map — Leaflet, loaded the first time the Portfolio page is shown */
  const GEO = window.VR_GEO || {}, pmap = $('#pmap'), mapJump = $('#mapJump');
  const VIEWS = { ca: [[32.4, -124.6], [42.1, -114]], oc: [[33.4, -118.12], [33.96, -117.42]], hi: [[18.8, -160.4], [22.4, -154.6]] };
  const LEAFLET = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet';
  let map = null, pins = [], mapLoad = null;
  const setJump = v => $$('button', mapJump).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
  const fitPins = animate => {
    const on = pins.filter(m => map.hasLayer(m)); if (!on.length) return;
    map.fitBounds(L.latLngBounds(on.map(m => m.getLatLng())), { padding: [36, 36], maxZoom: 13, animate });
  };
  function syncMap(fit) {
    if (!map) return;
    const ids = new Set(list.map(p => p.id));
    pins.forEach(m => ids.has(m.pid) ? m.addTo(map) : m.remove());
    if (fit) { map.closePopup(); fitPins(true); setJump(list.length === P.length ? 'all' : ''); }
  }
  function initMap() {
    pmap.textContent = '';
    const touch = matchMedia('(pointer: coarse)').matches;
    map = L.map(pmap, { scrollWheelZoom: false, dragging: !touch, zoomSnap: 0.25 });
    map.attributionControl.setPrefix(false);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors' }).addTo(map);
    P.forEach(p => (GEO[p.id] || []).forEach(([lat, lng, approx]) => {
      const m = L.circleMarker([lat, lng], { radius: 7, weight: 2, color: '#fff', fillColor: '#dd1a21', fillOpacity: 1, className: 'pin' });
      m.pid = p.id;
      m.bindPopup(`<button type="button" class="mpop" data-id="${p.id}"><img src="${p.images[0]}" alt="" loading="lazy"><b>${esc(p.name)}</b><span>${esc(p.city)}${p.gla ? ' · ' + fmt(p.gla) + ' SF' : ''}</span><span class="mono">${esc(p.type)}${approx ? ' · approx. location' : ''}</span><em>View details →</em></button>`, { maxWidth: 230, minWidth: 230, closeButton: false, autoPanPadding: [16, 16] });
      m.bindTooltip(esc(p.name), { direction: 'top', offset: [0, -8] });
      pins.push(m);
    }));
    pmap.addEventListener('click', e => { const b = e.target.closest('.mpop'); if (b) openProp(b.dataset.id); });
    map.setView([37, -119], 5); syncMap(); fitPins(false);
  }
  function loadMap() {
    if (mapLoad) return mapLoad;
    mapLoad = new Promise((res, rej) => {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = LEAFLET + '.css'; document.head.append(l);
      const s = document.createElement('script'); s.src = LEAFLET + '.js'; s.onload = res; s.onerror = rej; document.head.append(s);
    }).then(initMap).catch(() => { pmap.innerHTML = '<p class="pmap__load mono">The map could not load. Every property is listed below.</p>'; });
    return mapLoad;
  }
  mapJump.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !map) return;
    setJump(b.dataset.v); map.closePopup();
    if (VIEWS[b.dataset.v]) map.flyToBounds(VIEWS[b.dataset.v], { duration: 0.9 }); else fitPins(true);
  });

  const types = ['All', ...new Set(P.map(p => p.type))];
  const typeChips = $('#typeChips');
  typeChips.innerHTML = types.map(t => `<button type="button" class="chip" data-t="${esc(t)}" aria-pressed="${t === 'All'}">${esc(t)} <small>${t === 'All' ? P.length : P.filter(p => p.type === t).length}</small></button>`).join('');
  typeChips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { state.sector = null; state.type = b.dataset.t; state.lim = pageSize(); render(); } });

  let list = P;
  const filtered = () => {
    const q = state.q.trim().toLowerCase();
    let r = P.filter(p => (state.sector ? SECTOR_TYPES[state.sector].includes(p.type) : state.type === 'All' || p.type === state.type) && (!state.st || p.states.includes(state.st)) &&
      (!q || (p.name + ' ' + p.city + ' ' + p.address + ' ' + p.type + ' ' + p.highlights.join(' ')).toLowerCase().includes(q)));
    if (state.sort === 'size') r = [...r].sort((a, b) => (b.gla || 0) - (a.gla || 0));
    if (state.sort === 'az') r = [...r].sort((a, b) => a.name.localeCompare(b.name));
    return r;
  };
  function render() {
    list = filtered();
    $$('.chip', typeChips).forEach(c => c.setAttribute('aria-pressed', String(!state.sector && c.dataset.t === state.type)));
    const active = state.q || state.type !== 'All' || state.st || state.sector;
    pclear.hidden = !active; pempty.hidden = list.length > 0;
    pcount.textContent = `${list.length} of ${P.length} properties` + (state.sector ? ` · ${state.sector}` : '') + (state.st ? ` · ${STATE_NAMES[state.st]}` : '');
    const key = list.map(p => p.id).sort().join(); if (key !== render.key) { syncMap(render.key !== undefined); render.key = key; }
    grid.classList.toggle('is-list', state.view === 'list');
    const rest = state.view === 'grid' ? list.length - state.lim : 0;
    pmore.hidden = rest <= 0; pmore.textContent = `Show ${Math.min(pageSize(), rest)} more · ${Math.max(rest, 0)} remaining`;
    if (state.view === 'grid') {
      grid.innerHTML = list.slice(0, state.lim).map((p, i) => `<button type="button" class="pcard" data-id="${p.id}" style="--i:${i}" aria-label="${esc(p.name)}, ${esc(p.city)} — view details">
        <span class="pcard__img"><img src="${p.images[0]}" alt="" loading="lazy" decoding="async"><span class="tag">${esc(p.type)}</span>${p.redeveloped ? '<span class="tag tag--re">Redeveloped</span>' : ''}</span>
        <span class="pcard__body"><span class="pcard__name">${esc(p.name)}</span><span class="pcard__gla">${p.gla ? fmt(p.gla) + ' SF' : ''}</span><span class="pcard__city">${esc(p.city)}</span></span></button>`).join('');
    } else {
      grid.innerHTML = `<div class="prow prow--head"><span>No.</span><span>Property</span><span>Location</span><span>Type</span><span class="r">GLA (SF)</span><span></span></div>` +
        list.map((p, i) => `<button type="button" class="prow" data-id="${p.id}"><span class="num">${String(i + 1).padStart(2, '0')}</span><b>${esc(p.name)}</b><span>${esc(p.city)}</span><span>${esc(p.type)}</span><span class="r">${p.gla ? fmt(p.gla) : '—'}</span><span aria-hidden="true">→</span></button>`).join('');
    }
  }
  $('#pq').addEventListener('input', e => { state.q = e.target.value; state.lim = pageSize(); render(); });
  pmore.addEventListener('click', () => { const from = state.lim; state.lim += pageSize(); render();
    const cards = $$('.pcard', grid);
    cards.forEach((c, i) => { if (i < from) c.style.animation = 'none'; else c.style.setProperty('--i', i - from); });
    cards[from]?.focus({ preventScroll: true });
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-sector]'); if (!b) return;
    state.sector = b.dataset.sector; state.type = 'All'; state.q = ''; state.st = null; $('#pq').value = ''; state.lim = pageSize(); render();
    if (location.hash === '#explorer') route(); else location.hash = '#explorer';
  });
  $('#psort').addEventListener('change', e => { state.sort = e.target.value; state.lim = pageSize(); render(); });
  const setView = v => { state.view = v; $('#viewGrid').setAttribute('aria-pressed', String(v === 'grid')); $('#viewList').setAttribute('aria-pressed', String(v === 'list')); render(); };
  $('#viewGrid').addEventListener('click', () => setView('grid'));
  $('#viewList').addEventListener('click', () => setView('list'));
  pclear.addEventListener('click', () => { state.sector = null; state.q = ''; state.type = 'All'; state.st = null; state.lim = pageSize(); $('#pq').value = ''; render(); });
  grid.addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) openProp(b.dataset.id); });
  render();

  /* ───────── property detail dialog ───────── */
  const dlg = $('#propDlg'); let curProp = null, curImg = 0, opener = null;
  function openProp(id, viaHash) {
    const p = byId[id]; if (!p) return;
    if (!dlg.open) opener = document.activeElement;
    curProp = p; curImg = 0;
    const pool = list.includes(p) ? list : P, idx = pool.indexOf(p);
    const maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent((p.address && /\d/.test(p.address) ? p.address : p.name + ' ' + p.city));
    const facts = [['Type', p.type], p.gla && ['GLA', fmt(p.gla) + ' SF'], p.land && ['Land', p.land + ' ac'], p.parking && ['Parking', fmt(p.parking)]].filter(Boolean);
    dlg.innerHTML = `
      <div class="pd__media">
        <div class="pd__wrap"><div class="pd__stage" id="pdStage"></div>
        ${p.images.length > 1 ? `<span class="pd__count" id="pdCount"></span><div class="pd__arrows"><button type="button" data-img="-1" aria-label="Previous photo">←</button><button type="button" data-img="1" aria-label="Next photo">→</button></div>` : ''}</div>
        ${p.images.length > 1 ? `<div class="pd__thumbs">${p.images.map((s, i) => `<button type="button" data-thumb="${i}" aria-label="Photo ${i + 1}"><img src="${s}" alt=""></button>`).join('')}</div>` : ''}
      </div>
      <div class="pd__body">
        <div class="pd__bar">
          <div class="pd__nav"><button type="button" data-prop="${pool[(idx - 1 + pool.length) % pool.length].id}">← Prev</button><button type="button" data-prop="${pool[(idx + 1) % pool.length].id}">Next →</button><span class="mono dim" style="align-self:center;margin-left:8px">${String(idx + 1).padStart(2, '0')} / ${pool.length}</span></div>
          <button type="button" class="pd__close" data-close aria-label="Close">×</button>
        </div>
        <div class="pd__scroll">
          <span class="sheet">${esc(p.city)} <i></i> ${p.redeveloped ? 'Redeveloped' : 'Property'}</span>
          <h2 id="propTitle">${esc(p.name)}</h2>
          ${p.address && p.address !== p.city ? `<p class="pd__addr">${esc(p.address)}</p>` : ''}
          <dl class="pd__facts">${facts.map(f => `<div><dt>${f[0]}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>
          ${p.highlights.length ? `<p class="sub" style="margin-bottom:8px">Highlights</p><ul class="pd__hl">${p.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul>` : '<p class="dim">Details available on request.</p>'}
        </div>
        <div class="pd__acts">
          ${p.brochures.slice(0, 2).map((b, i) => `<a class="btn" href="${esc(b.href)}" target="_blank" rel="noopener">${p.brochures.length > 1 ? esc(titleCase(b.label)) + (b.label === p.brochures[1 - i]?.label ? ' ' + (i + 1) : '') : 'Leasing brochure'} ↗</a>`).join('')}
          <a class="btn btn--line" href="mailto:info@valuerockrealty.com?subject=${encodeURIComponent('Inquiry: ' + p.name + ' — ' + p.city)}">Inquire</a>
          <a class="btn btn--line" href="${maps}" target="_blank" rel="noopener">Map ↗</a>
        </div>
      </div>`;
    showImg(0);
    if (!dlg.open) dlg.showModal();
    $('.pd__scroll', dlg).scrollTop = 0;
    if (!viaHash) history.replaceState(null, '', '#/property/' + p.id);
  }
  const titleCase = s => s.toLowerCase().replace(/\b[a-z]/g, c => c.toUpperCase()).replace(' To ', ' to ');
  function showImg(i) {
    const p = curProp; curImg = (i + p.images.length) % p.images.length;
    $('#pdStage', dlg).innerHTML = `<img src="${p.images[curImg]}" alt="${esc(p.name)} — photo ${curImg + 1}">`;
    const c = $('#pdCount', dlg); if (c) c.textContent = `${String(curImg + 1).padStart(2, '0')} / ${String(p.images.length).padStart(2, '0')}`;
    $$('[data-thumb]', dlg).forEach((b, j) => b.setAttribute('aria-current', String(j === curImg)));
  }
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('[data-close]')) return dlg.close();
    const im = e.target.closest('[data-img]'); if (im) return showImg(curImg + +im.dataset.img);
    const th = e.target.closest('[data-thumb]'); if (th) return showImg(+th.dataset.thumb);
    const pr = e.target.closest('[data-prop]'); if (pr) return openProp(pr.dataset.prop);
  });
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') showImg(curImg + 1);
    if (e.key === 'ArrowLeft') showImg(curImg - 1);
  });
  dlg.addEventListener('close', () => {
    if (location.hash.startsWith('#/property/')) history.replaceState(null, '', location.pathname + location.search + pageHash);
    opener?.focus?.({ preventScroll: true });
  });
  document.addEventListener('click', e => { const b = e.target.closest('[data-open-prop]'); if (b) openProp(b.dataset.openProp); });

  /* ───────── pages (hash router) ─────────
     Each <section data-page="…"> belongs to one page. Ordinary anchors (#firm,
     #contact, #capabilities…) keep working: the router shows the page that
     contains the target, then scrolls to it. */
  const pages = $$('[data-page]'); let page = null, pageHash = '';
  function showPage(p, target) {
    const changed = p !== page; page = p; document.body.dataset.route = p;
    if (p === 'portfolio') loadMap();
    pages.forEach(s => { s.hidden = s.dataset.page !== p; });
    links.forEach(a => { const t = $(a.getAttribute('href')); a.classList.toggle('is-active', p !== 'home' && !!t && t.dataset.page === p); });
    const first = pages.find(s => s.dataset.page === p);
    if (target && target !== first) target.scrollIntoView({ behavior: changed ? 'instant' : 'smooth' });
    else scrollTo({ top: 0, behavior: changed ? 'instant' : 'smooth' });
    onScroll();
    if (changed) {
      dispatchEvent(new Event('resize'));
      if (!reduced) pages.filter(s => !s.hidden).forEach(s => s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' }));
    }
  }
  function route() {
    const h = location.hash, m = h.match(/^#\/property\/(.+)$/);
    if (m && byId[m[1]]) { if (!page) showPage('portfolio'); openProp(m[1], true); return; }
    const el = h.length > 1 && !h.startsWith('#/') ? document.getElementById(h.slice(1)) : null;
    const sec = el && el.closest('[data-page]');
    pageHash = sec ? h : '';
    showPage(sec ? sec.dataset.page : 'home', sec ? el : null);
  }
  addEventListener('hashchange', route);
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === (location.hash || '#top')) route(); });

  /* ───────── home: featured + headlines ───────── */
  $('#homeCount').textContent = P.length;
  $('#homeProps').innerHTML = ['hawaii-kai-towne-center', 'the-commons-aliso-viejo', 'copy-of-waiakea-center'].map(id => byId[id]).filter(Boolean).map((p, i) => `<button type="button" class="pcard" data-open-prop="${p.id}" style="--i:${i}" aria-label="${esc(p.name)}, ${esc(p.city)} — view details">
    <span class="pcard__img"><img src="${p.images[0]}" alt="" loading="lazy"><span class="tag">${esc(p.type)}</span>${p.redeveloped ? '<span class="tag tag--re">Redeveloped</span>' : ''}</span>
    <span class="pcard__body"><span class="pcard__name">${esc(p.name)}</span><span class="pcard__gla">${p.gla ? fmt(p.gla) + ' SF' : ''}</span><span class="pcard__city">${esc(p.city)}</span></span></button>`).join('');
  $('#homeNews').innerHTML = NEWS.slice(0, 3).map(n => `<a class="hn" href="#news"><span class="mono dim">${n.d} · ${n.c}</span><b>${esc(n.t)}</b><i aria-hidden="true">→</i></a>`).join('');

  /* ───────── news ───────── */
  (() => {
    const el = $('#newsList'), chips = $('#newsChips'), more = $('#newsMore'); let f = 'All', lim = 5;
    const cats = ['All', ...new Set(NEWS.map(n => n.c))];
    chips.innerHTML = cats.map(c => `<button type="button" class="chip" data-c="${c}" aria-pressed="${c === 'All'}">${c}</button>`).join('');
    const draw = () => {
      const items = NEWS.filter(n => f === 'All' || n.c === f);
      el.innerHTML = items.slice(0, lim).map(n => `<article class="nitem">
        <div class="nitem__date">${n.d}<b>${n.c}</b></div>
        <div class="nitem__img"><img src="${n.img}" alt="" loading="lazy"></div>
        <div><h3>${esc(n.t)}</h3><p>${esc(n.x)}</p>
          <div class="nitem__acts">${n.u ? `<a class="link" href="${SITE + n.u}" target="_blank" rel="noopener">Read the full release ↗</a>` : ''}${n.p && byId[n.p] ? `<button type="button" class="link" data-open-prop="${n.p}">View property →</button>` : ''}${n.src ? `<span class="nitem__src">Source: ${esc(n.src)}</span>` : ''}</div></div>
        <div></div></article>`).join('');
      more.hidden = items.length <= lim;
      more.textContent = `Show ${Math.min(5, items.length - lim)} more`;
      $$('.chip', chips).forEach(c => c.setAttribute('aria-pressed', String(c.dataset.c === f)));
    };
    chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { f = b.dataset.c; lim = 5; draw(); } });
    more.addEventListener('click', () => { lim += 5; draw(); });
    draw();
  })();

  /* ───────── philanthropy marquee ───────── */
  (() => {
    $('#orgCount').textContent = ORGS.length;
    const half = Math.ceil(ORGS.length / 2);
    const row = arr => `<div class="marquee__row">${(reduced ? arr : [...arr, ...arr]).map((o, i) => `<span${i >= arr.length ? ' aria-hidden="true"' : ''}>${esc(o)}</span>`).join('')}</div>`;
    $('#marquee').innerHTML = row(ORGS.slice(0, half)) + row(ORGS.slice(half));
  })();

  /* ───────── sketch / rendering comparison ───────── */
  (() => {
    const c = $('#compare'), r = $('#compareRange');
    r.addEventListener('input', () => c.style.setProperty('--x', r.value + '%'));
  })();

  /* ───────── search palette ───────── */
  (() => {
    const dl = $('#cmdk'), input = $('#cmdkInput'), ul = $('#cmdkList'); let res = [], sel = 0;
    const PAGES = [['The Firm', '#firm'], ['Capabilities', '#capabilities'], ['Track record', '#record'], ['Portfolio', '#portfolio'], ['Re/Development', '#development'], ['News', '#news'], ['Philanthropy', '#community'], ['Careers', '#careers'], ['Tenants', '#tenants'], ['Contact', '#contact']];
    const index = [
      ...PAGES.map(([t, h]) => ({ k: 'Page', t, s: '', hay: t.toLowerCase(), go: () => { location.hash = h; } })),
      ...P.map(p => ({ k: 'Property', t: p.name, s: p.city, hay: (p.name + ' ' + p.city + ' ' + p.type + ' ' + p.address).toLowerCase(), go: () => openProp(p.id) })),
      ...NEWS.map(n => ({ k: 'News', t: n.t, s: n.d, hay: (n.t + ' ' + n.c).toLowerCase(), go: () => { location.hash = '#news'; } })),
    ];
    const draw = () => {
      const q = input.value.trim().toLowerCase();
      res = (q ? index.filter(x => q.split(/\s+/).every(w => x.hay.includes(w))) : index.filter(x => x.k === 'Page')).slice(0, 40);
      sel = 0;
      ul.innerHTML = res.length ? res.map((x, i) => `<li role="option" data-i="${i}" aria-selected="${i === 0}"><small>${x.k}</small><span>${esc(x.t)}</span><em>${esc(x.s)}</em></li>`).join('') : '<li class="none">Nothing found. Try a city, tenant, or property name.</li>';
    };
    const mark = () => $$('li[data-i]', ul).forEach((li, i) => { li.setAttribute('aria-selected', String(i === sel)); if (i === sel) li.scrollIntoView({ block: 'nearest' }); });
    const run = i => { const x = res[i]; if (!x) return; dl.close(); x.go(); };
    const open = () => { if (dl.open) return; input.value = ''; draw(); dl.showModal(); input.focus(); };
    $('#openSearch').addEventListener('click', open);
    $('#findProperty').addEventListener('click', open);
    addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dl.open ? dl.close() : open(); }
      else if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !$('dialog[open]')) { e.preventDefault(); open(); }
    });
    input.addEventListener('input', draw);
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(res.length - 1, sel + 1); mark(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); mark(); }
      if (e.key === 'Enter') { e.preventDefault(); run(sel); }
    });
    ul.addEventListener('click', e => { const li = e.target.closest('li[data-i]'); if (li) run(+li.dataset.i); });
    ul.addEventListener('mousemove', e => { const li = e.target.closest('li[data-i]'); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; mark(); } });
    dl.addEventListener('click', e => { if (e.target === dl) dl.close(); });
    if (/Mac|iPhone|iPad/.test(navigator.platform)) $('.iconbtn--search .kbd').textContent = '⌘ K';
  })();

  /* ───────── contact ───────── */
  const toast = $('#toast'); let toastT;
  const say = m => { toast.textContent = m; toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('on'), 2400); };
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); say('Email address copied'); } catch { say(b.dataset.copy); }
  }));
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, bad = $$('[required]', f).filter(i => !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)));
    $$('.bad', f).forEach(i => i.classList.remove('bad'));
    if (bad.length) { bad.forEach(i => i.classList.add('bad')); bad[0].focus(); $('#formNote').textContent = 'Please complete the highlighted fields.'; return; }
    const d = Object.fromEntries(new FormData(f));
    location.href = `mailto:info@valuerockrealty.com?subject=${encodeURIComponent(d.topic + ' inquiry — ' + d.name)}&body=${encodeURIComponent(d.message + '\n\n' + d.name + '\n' + d.email)}`;
    $('#formNote').textContent = 'Your email app should now be open.';
  });
  $('#year').textContent = new Date().getFullYear();

  watch();
  route();
})();
