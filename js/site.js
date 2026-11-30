/* Jonas Augusto · portfólio. Sem dependências. Tema, menu móvel, entradas ao rolar, números, prévia, diálogos. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var fine = matchMedia('(hover: hover) and (pointer: fine)');
  var lang = root.lang === 'en' ? 'en' : 'pt';
  var base = root.getAttribute('data-base') || '';
  /* O idioma é uma página estática por idioma (/ e /en/); o alternador é um link comum. */

  function withTransition(fn, ev) {
    if (!d.startViewTransition || reduce.matches) { fn(); return; }
    if (ev && ev.clientX !== undefined) {
      root.style.setProperty('--vx', ev.clientX + 'px');
      root.style.setProperty('--vy', ev.clientY + 'px');
    }
    d.startViewTransition(fn);
  }

  /* ---------- tema ---------- */
  function syncThemeColor() {
    var m = d.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', root.getAttribute('data-theme') === 'light' ? '#f7f7f6' : '#0b0b0b');
  }
  syncThemeColor();
  var themeBtn = d.getElementById('theme-btn');
  if (themeBtn) themeBtn.addEventListener('click', function (e) {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', next); } catch (x) {}
    withTransition(function () { root.setAttribute('data-theme', next); syncThemeColor(); }, e);
  });

  /* ---------- header: borda ao rolar, some ao descer ---------- */
  /* Só esconde depois de 40 px seguidos para baixo e só volta depois de 24 px para cima; mudanças de
     altura da página (abrir "ver detalhes", barra do navegador no celular) não contam como rolagem. */
  var header = d.querySelector('.site-header'), lastY = scrollY, acc = 0, ticking = false, settleUntil = 0;
  function onScroll() {
    var y = scrollY, dy = y - lastY;
    header.classList.toggle('scrolled', y > 8);
    var menuOpen = menu && menu.classList.contains('open');
    if (performance.now() < settleUntil) { lastY = y; acc = 0; ticking = false; return; }
    if (y < 480 || menuOpen || header.contains(d.activeElement)) { header.classList.remove('hide'); acc = 0; }
    else {
      acc = (dy > 0) === (acc >= 0) ? acc + dy : dy;
      if (acc > 40) header.classList.add('hide');
      else if (acc < -24) header.classList.remove('hide');
    }
    lastY = y; ticking = false;
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', function () { settleUntil = performance.now() + 400; });
  d.addEventListener('toggle', function () { settleUntil = performance.now() + 700; }, true);
  onScroll();

  /* ---------- menu móvel ---------- */
  var menu = d.getElementById('mobile-menu'), menuBtn = d.getElementById('menu-btn');
  function setMenu(open) {
    if (!menu) return;
    if (open) { menu.hidden = false; requestAnimationFrame(function () { menu.classList.add('open'); }); }
    else { menu.classList.remove('open'); setTimeout(function () { if (!menu.classList.contains('open')) menu.hidden = true; }, 400); }
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  if (menu) menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* ---------- nav ativa ---------- */
  var navLinks = d.querySelectorAll('.nav a');
  if ('IntersectionObserver' in window && navLinks.length) {
    var navIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.setAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id ? 'true' : 'false'); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    d.querySelectorAll('main section[id]').forEach(function (s) { navIO.observe(s); });
  }

  /* ---------- entradas ---------- */
  var revealEls = d.querySelectorAll('[data-reveal], [data-reveal-one], .shot');
  function show(el) { el.classList.add('in'); if (el.querySelector('[data-count]') || el.hasAttribute('data-count')) countUp(el); }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
    /* rede de segurança: nada fica escondido se o observer falhar */
    setTimeout(function () { revealEls.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < innerHeight) show(el); }); }, 2500);
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- números que contam ---------- */
  function fmt(v, el) {
    var dec = +(el.dataset.dec || 0);
    var s = v.toFixed(dec);
    if (lang === 'pt') s = s.replace('.', ',');
    return s + (el.dataset.unit || '');
  }
  function countUp(scope) {
    scope.querySelectorAll('[data-count]').forEach(function (el) {
      if (el.dataset.done) return; el.dataset.done = '1';
      var to = +el.dataset.count, from = 0, t0 = performance.now(), dur = 1400;
      if (to < 1) from = 73.7; /* 73,7 s → 0,08 s */
      else if (to === 27) from = 900;
      else if (to === 2.25) from = 35;
      else if (to === 93) from = 43;
      (function tick(t) {
        var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
        el.textContent = fmt(from + (to - from) * e, el);
        if (p < 1) requestAnimationFrame(tick); else el.textContent = fmt(to, el);
      })(t0);
    });
  }

  /* ---------- prévia que segue o cursor no ledger ---------- */
  var ledger = d.getElementById('ledger'), peek = d.getElementById('peek');
  if (ledger && peek && fine.matches) {
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, active = false;
    function loop() {
      cx += (tx - cx) * 0.16; cy += (ty - cy) * 0.16;
      peek.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      if (active || Math.abs(tx - cx) > .5) raf = requestAnimationFrame(loop); else raf = 0;
    }
    ledger.querySelectorAll('[data-peek]').forEach(function (row) {
      row.addEventListener('mouseenter', function (e) {
        var id = row.dataset.peek;
        peek.querySelectorAll('.peek-item').forEach(function (p) { p.classList.toggle('on', p.dataset.id === id); });
        if (!active) { cx = tx = e.clientX + 28; cy = ty = e.clientY - 70; }
        active = true; peek.classList.add('on');
        if (!raf) raf = requestAnimationFrame(loop);
      });
      row.addEventListener('mouseleave', function () { active = false; peek.classList.remove('on'); });
    });
    ledger.addEventListener('mousemove', function (e) {
      var w = peek.offsetWidth || 340;
      tx = Math.min(e.clientX + 28, innerWidth - w - 16);
      ty = e.clientY - 70;
      if (reduce.matches) { cx = tx; cy = ty; }
    });
  }

  /* ---------- diálogos ---------- */
  var CV = {
    pt: { pdf: base + 'JonasAugusto_cv_m.pdf', page: base + 'cv.html', dl: 'JonasAugusto_CV_PT.pdf' },
    en: { pdf: base + 'JonasAugusto_cv_en.pdf', page: base + 'cv.en.html', dl: 'JonasAugusto_CV_EN.pdf' }
  };
  var cvLang = null, lastFocus = null;
  function setCv(l) {
    cvLang = l;
    var f = CV[l], frame = d.getElementById('cv-frame');
    /* celular não ajusta PDF em iframe: mostra a página HTML do CV (mesmo conteúdo) */
    var small = matchMedia('(max-width: 720px)').matches;
    frame.src = small ? f.page : f.pdf + '#view=FitH&toolbar=0';
    var a = d.getElementById('cv-download'); a.href = f.pdf; a.setAttribute('download', f.dl);
    d.getElementById('cv-lang-label').textContent = l === 'pt' ? 'EN' : 'PT';
  }
  function openDlg(id, anchor) {
    var dlg = d.getElementById(id); if (!dlg) return;
    lastFocus = d.activeElement;
    if (id === 'dlg-cv') setCv(cvLang || lang);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    root.style.overflow = 'hidden';
    if (anchor) { var t = dlg.querySelector(anchor); if (t) t.scrollIntoView(); }
  }
  d.querySelectorAll('[data-open]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); openDlg('dlg-' + b.dataset.open, b.dataset.anchor); });
  });
  d.querySelectorAll('dialog').forEach(function (dlg) {
    dlg.addEventListener('close', function () { root.style.overflow = ''; if (lastFocus) lastFocus.focus(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', function () { dlg.close(); }); });
  });
  var cvLangBtn = d.getElementById('cv-lang-btn');
  if (cvLangBtn) cvLangBtn.addEventListener('click', function () { setCv(cvLang === 'pt' ? 'en' : 'pt'); });

  /* ---------- "Sobre mim": quando não cabe na linha dos botões, ocupa a largura deles ---------- */
  var acts = d.querySelector('.hero-actions'), about = d.querySelector('.btn-about');
  if (acts && about) {
    var fitAbout = function () {
      acts.classList.remove('about-wrap');
      if (!matchMedia('(min-width: 1101px)').matches) return;
      var first = acts.querySelector('.btn');
      if (about.getBoundingClientRect().top > first.getBoundingClientRect().top + 4) acts.classList.add('about-wrap');
    };
    fitAbout();
    if ('ResizeObserver' in window) new ResizeObserver(fitAbout).observe(acts.parentElement); else addEventListener('resize', fitAbout);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(fitAbout);
  }

  /* ---------- botões magnéticos (ponteiro fino, sem reduced motion) ---------- */
  if (fine.matches && !reduce.matches) {
    d.querySelectorAll('.hero-actions .btn, .ctrl').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.18, y = (e.clientY - r.top - r.height / 2) * 0.28;
        b.style.translate = x.toFixed(1) + 'px ' + y.toFixed(1) + 'px';
      });
      b.addEventListener('pointerleave', function () { b.style.translate = ''; });
    });
  }

  /* ---------- hora local de Juiz de Fora ---------- */
  var clock = d.getElementById('local-time');
  function tickClock() {
    try {
      var t = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }).format(new Date());
      clock.textContent = t; clock.setAttribute('datetime', t);
    } catch (e) { clock.parentNode.parentNode && (clock.textContent = ''); }
  }
  if (clock) { tickClock(); setInterval(tickClock, 15000); }

  /* ---------- links para dentro de "ver detalhes": abre o bloco e rola ---------- */
  function abrirAte(el) {
    var ok = false;
    for (var n = el; n && n !== d.body; n = n.parentElement) if (n.tagName === 'DETAILS' && !n.open) { n.open = true; ok = true; }
    return ok;
  }
  function irPara(hash) {
    if (!hash || hash.length < 2) return;
    var el = d.getElementById(decodeURIComponent(hash.slice(1)));
    if (el && abrirAte(el)) setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 30);
  }
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a) irPara(a.getAttribute('href'));
  });
  addEventListener('hashchange', function () { irPara(location.hash); });
  irPara(location.hash);
})();
