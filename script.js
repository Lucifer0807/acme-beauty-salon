/* Acme Beauty Salon: small, dependency-free interactions. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WA = 'https://wa.me/918982841321?text=';

  /* ---------- open / closed, in India time ---------- */
  const OPEN = 10 * 60 + 30, CLOSE = 19 * 60 + 30;
  const istNow = () => {
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    const get = (t) => p.find((x) => x.type === t).value;
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    return { day, mins: (+get('hour') % 24) * 60 + +get('minute') };
  };
  const now = istNow();
  const status = $('[data-status]');
  if (status) {
    const open = now.day !== 0 && now.mins >= OPEN && now.mins < CLOSE;
    let text;
    if (open) text = 'Open now · until 7:30 PM';
    else if (now.day !== 0 && now.mins < OPEN) text = 'Closed · opens today at 10:30 AM';
    else if (now.day === 6 || now.day === 0) text = 'Closed · opens Monday at 10:30 AM';
    else text = 'Closed · opens tomorrow at 10:30 AM';
    status.classList.add(open ? 'is-open' : 'is-closed');
    status.querySelector('span').textContent = text;
  }
  const today = $(`[data-hours] tr[data-day="${now.day}"]`);
  if (today) today.classList.add('today');
  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- header + mobile menu ---------- */
  const header = $('[data-header]');
  const dock = $('[data-dock]');
  const onScroll = () => {
    const y = scrollY;
    header && header.classList.toggle('is-stuck', y > 10);
    dock && dock.classList.toggle('is-on', y > 500);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuBtn = $('[data-menu]');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  if (menuBtn) {
    menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
    $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    matchMedia('(min-width: 861px)').addEventListener('change', () => setMenu(false));
  }

  /* ---------- reveal on scroll ---------- */
  const rv = $$('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach((el) => io.observe(el));
  } else {
    rv.forEach((el) => el.classList.add('in'));
  }

  /* ---------- rate card: swap the photo on hover ---------- */
  const art = $$('.rates__art img');
  if (art.length) {
    const show = (row) => {
      $$('.rate').forEach((r) => r.classList.toggle('is-active', r === row));
      art.forEach((im) => im.classList.toggle('is-on', im.dataset.photo === row.dataset.photo));
    };
    $$('.rate').forEach((row) => {
      row.addEventListener('mouseenter', () => show(row));
      row.addEventListener('focusin', () => show(row));
    });
  }

  /* ---------- work reel arrows ---------- */
  const reel = $('[data-reel-track]');
  $$('[data-reel]').forEach((b) => b.addEventListener('click', () => {
    reel.scrollBy({ left: +b.dataset.reel * reel.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------- lookbook pause ---------- */
  const look = $('[data-lookbook]');
  const lookBtn = $('[data-lookbook-pause]');
  if (look && lookBtn) lookBtn.addEventListener('click', () => {
    const paused = look.classList.toggle('is-paused');
    lookBtn.setAttribute('aria-pressed', String(paused));
    lookBtn.querySelector('.sr-only').textContent = paused ? 'Play the moving photos' : 'Pause the moving photos';
  });

  /* ---------- booking message builder ---------- */
  const form = $('[data-booker]');
  if (form) {
    const preview = $('[data-preview]');
    const send = $('[data-send]');
    const list = (a) => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
    const fullDay = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday' };
    const build = () => {
      const svc = $$('input[name="svc"]:checked', form).map((i) => i.value);
      const day = ($('input[name="day"]:checked', form) || {}).value;
      const time = ($('input[name="time"]:checked', form) || {}).value;
      const name = $('#bk-name').value.trim();
      let msg = `Hi Varsha!${name ? ` This is ${name}.` : ''}`;
      msg += svc.length ? ` I would like to book ${list(svc)} at Acme Beauty Salon.` : ' I would like to book an appointment at Acme Beauty Salon.';
      if (day || time) {
        msg += '\nPreferred: ' + [day && fullDay[day], time && time.toLowerCase()].filter(Boolean).join(', ') + '.';
      }
      msg += '\nPlease let me know a time that works.';
      if (svc.includes('Bridal Package')) msg += '\nMy wedding date is: ';
      preview.textContent = msg;
      send.href = WA + encodeURIComponent(msg);
    };
    form.addEventListener('input', build);
    form.addEventListener('change', build);
    build();
  }

  /* ---------- gallery filters + lightbox ---------- */
  const grid = $('[data-grid]');
  if (grid) {
    const figs = $$('figure', grid);
    const btns = $$('[data-filter]');
    const apply = (cat, push) => {
      if (!btns.some((b) => b.dataset.filter === cat)) cat = 'all';
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === cat)));
      figs.forEach((f) => (f.hidden = cat !== 'all' && !f.dataset.cat.split(' ').includes(cat)));
      if (push) history.replaceState(null, '', cat === 'all' ? location.pathname : '#' + cat);
    };
    btns.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter, true)));
    apply(location.hash.slice(1) || 'all');
    addEventListener('hashchange', () => apply(location.hash.slice(1) || 'all'));

    const lb = $('[data-lightbox]');
    const lbImg = $('[data-lb-img]', lb);
    const lbCap = $('[data-lb-cap]', lb);
    const lbCount = $('[data-lb-count]', lb);
    let idx = 0;
    const visible = () => figs.filter((f) => !f.hidden);
    const open = (i) => {
      const v = visible();
      idx = (i + v.length) % v.length;
      const f = v[idx];
      const im = $('img', f);
      lbImg.src = $('button', f).dataset.full;
      lbImg.alt = im.alt;
      lbCap.innerHTML = '';
      const b = document.createElement('b'); b.textContent = $('figcaption b', f).textContent;
      lbCap.append(b, document.createTextNode(im.alt));
      lbCount.textContent = `${idx + 1} / ${v.length}`;
      if (!lb.open) lb.showModal();
    };
    figs.forEach((f) => $('button', f).addEventListener('click', () => open(visible().indexOf(f))));
    $$('[data-lb-step]', lb).forEach((b) => b.addEventListener('click', () => open(idx + +b.dataset.lbStep)));
    $('[data-lb-close]', lb).addEventListener('click', () => lb.close());
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lb__stage')) lb.close(); });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') open(idx + 1);
      if (e.key === 'ArrowLeft') open(idx - 1);
    });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) open(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }
})();
