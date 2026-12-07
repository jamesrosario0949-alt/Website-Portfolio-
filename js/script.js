(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Intro sequence: starts once the hero images have loaded
  const start = () => requestAnimationFrame(() => document.body.classList.remove('is-loading'));
  const hero = $('.hero__portrait');
  (hero.complete ? start : () => hero.addEventListener('load', start, { once: true }))();
  setTimeout(start, 2500); // safety net

  // Nav: background on scroll, progress bar, mobile menu
  const nav = $('.nav'), bar = $('.progress');
  const onScroll = () => {
    nav.classList.toggle('is-scrolled', scrollY > 30);
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const toggle = $('.nav__toggle');
  const setMenu = open => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('.nav__links a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  // Active link follows the section in view
  const links = $$('.nav__links a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
  }), { threshold: 0.55 });
  $$('main section').forEach(s => spy.observe(s));

  // Hero parallax follows the pointer, eased by CSS transition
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

  // Tabs (About Me / Hobbies / Memories / Goals / Certificate)
  const tabs = $$('.tag__tabs button'), panels = $$('.panel');
  const show = id => {
    tabs.forEach(t => {
      const on = t.dataset.tab === id;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on);
    });
    panels.forEach(p => p.classList.toggle('is-active', p.id === 'tab-' + id));
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t.dataset.tab));
    t.addEventListener('keydown', e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const n = tabs[(i + d + tabs.length) % tabs.length];
      n.focus(); show(n.dataset.tab);
    });
  });

  // One gentle reveal for the About and Contact blocks
  $$('.tag, .panels, .contact__body, .contact__portrait').forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: 0.2 });
  $$('.reveal').forEach(el => io.observe(el));
})();
