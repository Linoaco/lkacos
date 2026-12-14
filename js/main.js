/* =========================================================
   LK Aços: scripts do site
   Menu mobile, header, animações, WhatsApp, galeria de produtos,
   formulário de orçamento com consentimento LGPD e aviso de cookies.
   ========================================================= */
(function () {
  'use strict';

  var WHATSAPP = '5512991821983';           // (12) 99182-1983, confirmar com o cliente
  var COOKIE_KEY = 'lk_cookie_consent_v1';

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function waURL(msg) { return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg); }

  /* ---------- Links de WhatsApp ---------- */
  $$('[data-wa]').forEach(function (a) {
    a.href = waURL(a.getAttribute('data-wa') || 'Olá! Vim pelo site da LK Aços.');
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ---------- Header e botão topo ---------- */
  var header = $('.header'), toTop = $('.to-top');
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 20);
    if (toTop) toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---------- Menu mobile ---------- */
  var burger = $('.burger'), menu = $('.menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a', menu).forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); });
    });
  }

  /* ---------- Menu ativo por seção ---------- */
  var links = $$('.menu a[href^="#"]');
  if ('IntersectionObserver' in window && links.length) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (l) { var s = $(l.getAttribute('href')); if (s) secObs.observe(s); });
  }

  /* ---------- Animação de entrada ---------- */
  if ('IntersectionObserver' in window) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    $$('.reveal').forEach(function (el) { revObs.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Galeria de produtos ---------- */
  var gal = $('#gallery');
  if (gal && window.LK_GALERIAS) {
    var stageImg = $('.gallery__stage img', gal), thumbs = $('.gallery__thumbs', gal),
        title = $('.gallery__top h3', gal), cta = $('.gallery__cta a', gal),
        list = [], idx = 0, lastFocus = null;

    function show(i) {
      idx = (i + list.length) % list.length;
      stageImg.src = list[idx];
      stageImg.alt = title.textContent + ', foto ' + (idx + 1) + ' de ' + list.length;
      $$('button', thumbs).forEach(function (b, n) { b.classList.toggle('on', n === idx); });
      var on = thumbs.children[idx]; if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
    function openGal(cat, name) {
      list = window.LK_GALERIAS[cat] || [];
      if (!list.length) return;
      lastFocus = document.activeElement;
      title.textContent = name;
      thumbs.innerHTML = list.map(function (src, n) {
        return '<button type="button" aria-label="Foto ' + (n + 1) + '"><img src="' + src + '" alt="" loading="lazy"></button>';
      }).join('');
      $$('button', thumbs).forEach(function (b, n) { b.addEventListener('click', function () { show(n); }); });
      cta.href = waURL('Olá! Vi a galeria de ' + name + ' no site e gostaria de um orçamento.');
      gal.classList.add('open');
      document.body.style.overflow = 'hidden';
      show(0);
      $('.gallery__close', gal).focus();
    }
    function closeGal() {
      gal.classList.remove('open');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }
    $$('[data-gallery]').forEach(function (b) {
      b.addEventListener('click', function () { openGal(b.getAttribute('data-gallery'), b.getAttribute('data-name')); });
    });
    $('.gallery__close', gal).addEventListener('click', closeGal);
    $('.gallery__prev', gal).addEventListener('click', function () { show(idx - 1); });
    $('.gallery__next', gal).addEventListener('click', function () { show(idx + 1); });
    gal.addEventListener('click', function (e) { if (e.target === gal) closeGal(); });
    document.addEventListener('keydown', function (e) {
      if (!gal.classList.contains('open')) return;
      if (e.key === 'Escape') closeGal();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    var sx = 0;
    gal.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    gal.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- Formulário de orçamento ---------- */
  var form = $('#form-orcamento');
  if (form) {
    var tel = $('#f-tel', form);
    tel.addEventListener('input', function () {
      var d = tel.value.replace(/\D/g, '').slice(0, 11);
      if (d.length > 10) tel.value = '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
      else if (d.length > 6) tel.value = '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
      else if (d.length > 2) tel.value = '(' + d.slice(0, 2) + ') ' + d.slice(2);
      else tel.value = d;
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      function check(id, test) {
        var el = $(id, form), f = el.closest('.field'), valid = test(el.value.trim());
        f.classList.toggle('invalid', !valid);
        if (!valid && ok) el.focus();
        ok = ok && valid;
      }
      check('#f-nome', function (v) { return v.length >= 2; });
      check('#f-tel', function (v) { return v.replace(/\D/g, '').length >= 10; });
      check('#f-email', function (v) { return v === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); });
      var consent = $('#f-consent', form), cbox = consent.closest('.consent');
      cbox.classList.toggle('invalid', !consent.checked);
      if (!consent.checked) { if (ok) consent.focus(); ok = false; }
      if (!ok) return;

      var g = function (id) { return $(id, form).value.trim(); };
      var msg = 'Pedido de orçamento pelo site\n\n' +
        'Nome: ' + g('#f-nome') +
        (g('#f-empresa') ? '\nEmpresa: ' + g('#f-empresa') : '') +
        '\nTelefone: ' + g('#f-tel') +
        (g('#f-email') ? '\nE-mail: ' + g('#f-email') : '') +
        (g('#f-cidade') ? '\nCidade: ' + g('#f-cidade') : '') +
        '\nProduto: ' + g('#f-produto') +
        (g('#f-msg') ? '\nDetalhes: ' + g('#f-msg') : '') +
        '\n\n(Autorizo o contato conforme a Política de Privacidade.)';
      window.open(waURL(msg), '_blank', 'noopener');
      $('.form__ok', form).classList.add('show');
      form.reset();
    });
  }

  /* ---------- Aviso de cookies (LGPD) ---------- */
  var banner = $('#cookie');
  function readConsent() { try { return JSON.parse(localStorage.getItem(COOKIE_KEY)); } catch (e) { return null; } }
  function saveConsent(c) {
    c.date = new Date().toISOString();
    try { localStorage.setItem(COOKIE_KEY, JSON.stringify(c)); } catch (e) {}
    applyConsent(c);
    if (banner) banner.classList.remove('show');
  }
  function applyConsent(c) {
    /* Ponto de integração: carregar Google Analytics / Meta Pixel somente se c.analytics / c.marketing forem true. */
    document.documentElement.setAttribute('data-consent-analytics', c && c.analytics ? 'yes' : 'no');
    document.documentElement.setAttribute('data-consent-marketing', c && c.marketing ? 'yes' : 'no');
  }
  if (banner) {
    var saved = readConsent();
    if (saved) applyConsent(saved); else banner.classList.add('show');
    $('#ck-accept').addEventListener('click', function () { saveConsent({ necessary: true, analytics: true, marketing: true }); });
    $('#ck-reject').addEventListener('click', function () { saveConsent({ necessary: true, analytics: false, marketing: false }); });
    $('#ck-config').addEventListener('click', function () { $('.cookie__prefs', banner).classList.toggle('show'); });
    $('#ck-save').addEventListener('click', function () {
      saveConsent({ necessary: true, analytics: $('#ck-analytics').checked, marketing: $('#ck-marketing').checked });
    });
    $$('[data-open-cookies]').forEach(function (b) {
      b.addEventListener('click', function () {
        var c = readConsent() || {};
        $('#ck-analytics').checked = !!c.analytics;
        $('#ck-marketing').checked = !!c.marketing;
        $('.cookie__prefs', banner).classList.add('show');
        banner.classList.add('show');
      });
    });
  }

  /* ---------- Ano no rodapé ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
