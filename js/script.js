(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Always open at Home: stop the browser restoring an old scroll position
  // (with smooth scrolling on, it "slides" there) and ignore a leftover #about in the URL
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const goHome = () => {
    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    scrollTo(0, 0);
    requestAnimationFrame(() => { root.style.scrollBehavior = ''; });
  };
  goHome();
  addEventListener('pageshow', e => { if (e.persisted) goHome(); });

  // Intro sequence: starts once the hero portrait has loaded
  const start = () => requestAnimationFrame(() => document.body.classList.remove('is-loading'));
  const hero = $('.hero__portrait');
  (hero.complete ? start : () => hero.addEventListener('load', start, { once: true }))();
  hero.addEventListener('error', start, { once: true });
  setTimeout(start, 2500); // safety net

  // Nav background + scroll progress
  const nav = $('.nav'), bar = $('.progress');
  const onScroll = () => {
    nav.classList.toggle('is-scrolled', scrollY > 30);
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Main nav follows the section in view
  const links = $$('.nav__links a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -45% 0px' });
  $$('main > section').forEach(s => spy.observe(s));

  // Chapter bar follows the chapter in view (and keeps the active pill visible)
  const chBar = $('.chapters__bar');
  const chLinks = $$('.chapters__bar a');
  const chSpy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    chLinks.forEach(l => {
      const on = l.getAttribute('href') === '#' + e.target.id;
      l.classList.toggle('is-active', on);
      if (on && chBar.scrollWidth > chBar.clientWidth) {
        chBar.scrollTo({ left: l.offsetLeft - (chBar.clientWidth - l.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
      }
    });
  }), { rootMargin: '-35% 0px -55% 0px' });
  $$('.chapter').forEach(c => chSpy.observe(c));

  // Hero parallax follows the pointer (desktop only)
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    const bg = $('.hero__bg');
    $('.hero').addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      bg.style.setProperty('--mx', `${-x * 40}px`);
      bg.style.setProperty('--my', `${-y * 24}px`);
      hero.style.setProperty('--px', `${x * 26}px`);
      hero.style.setProperty('--py', `${y * 12}px`);
    });
  }


  // Gallery: pop-in on scroll + photo viewer
  document.documentElement.classList.add('js');
  const pols = $$('.polaroid');
  const popIn = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); popIn.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  pols.forEach((p, i) => { p.style.transitionDelay = reduce ? '0s' : `0s,${(i % 4) * 70}ms,${(i % 4) * 70}ms`; popIn.observe(p); });

  const lb = $('#lightbox'), lbImg = $('img', lb), lbCap = $('figcaption', lb);
  let cur = 0, lastBtn = null;
  const show = i => {
    cur = (i + pols.length) % pols.length;
    const img = $('img', pols[cur]);
    lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt; lbCap.textContent = img.alt;
  };
  const open = i => { lastBtn = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lightbox__close', lb).focus(); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; if (lastBtn) lastBtn.focus(); };
  pols.forEach((p, i) => $('.polaroid__btn', p).addEventListener('click', () => open(i)));
  $('.lightbox__close', lb).addEventListener('click', close);
  $('.lightbox__nav--prev', lb).addEventListener('click', () => show(cur - 1));
  $('.lightbox__nav--next', lb).addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });

  // Contact form: works on Netlify; anywhere else it falls back to the email app
  const form = $('.msg');
  const status = $('.msg__status');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = $('button[type=submit]', form);
    const data = new FormData(form);
    btn.disabled = true;
    status.textContent = 'Sending…';
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString()
      });
      if (!res.ok) throw new Error('send failed');
      form.reset();
      status.textContent = 'Thank you! Your message was sent.';
    } catch {
      status.textContent = 'Could not send from here, opening your email app instead.';
      const subject = encodeURIComponent('Portfolio message from ' + data.get('name'));
      const body = encodeURIComponent(data.get('message') + '\n\n' + data.get('name') + ' (' + data.get('email') + ')');
      location.href = `mailto:jamesrosario0949@gmail.com?subject=${subject}&body=${body}`;
    } finally {
      btn.disabled = false;
    }
  });
})();
