/* main.js — rendering and behaviour. Content lives in js/site.js. */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch   = window.matchMedia('(hover: none)').matches;

  /* ---- static copy ----------------------------------------------------- */
  $('mark').textContent       = SITE.name.toUpperCase();
  $('intro-lede').textContent = SITE.lede;
  $('about-text').textContent = SITE.about;

  /* ---- colour theme ---------------------------------------------------- */
  var root = document.documentElement, themeBtn = $('theme');
  var SUN  = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" ' +
             'stroke-width="1.7" stroke-linecap="round" aria-hidden="true">' +
             '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.2v2.4M12 19.4v2.4M4.2 12H1.8M22.2 12h-2.4' +
             'M6.5 6.5 4.8 4.8M19.2 19.2l-1.7-1.7M17.5 6.5l1.7-1.7M4.8 19.2l1.7-1.7"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" ' +
             'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
             '<path d="M20.5 14.3A8.6 8.6 0 1 1 9.7 3.5a6.9 6.9 0 0 0 10.8 10.8Z"/></svg>';

  function paintToggle() {
    var dark = root.getAttribute('data-theme') !== 'light';
    /* show the mode the click will switch you to */
    themeBtn.innerHTML = dark ? SUN : MOON;
    themeBtn.setAttribute('aria-label', 'Switch to ' + (dark ? 'light' : 'dark') + ' theme');
    themeBtn.setAttribute('title',      'Switch to ' + (dark ? 'light' : 'dark') + ' theme');
  }
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    paintToggle();
  });
  paintToggle();

  var mail = $('contact-email');
  mail.href = 'mailto:' + SITE.email;
  mail.textContent = SITE.email;

  var links = $('contact-links');
  if (SITE.instagram) links.appendChild(linkTo('https://instagram.com/' + SITE.instagram, 'Instagram'));
  if (SITE.vimeo)     links.appendChild(linkTo('https://vimeo.com/' + SITE.vimeo, 'Vimeo'));
  function linkTo(href, text) {
    var li = el('li'), a = el('a', null, text);
    a.href = href; a.rel = 'noopener'; a.target = '_blank';
    li.appendChild(a); return li;
  }

  $('foot-name').textContent = '© ' + new Date().getFullYear() + ' ' + SITE.name;
  $('foot-role').textContent = SITE.role;

  /* ---- cards ------------------------------------------------------------ */
  var grid = $('grid');
  var cards = [];

  PROJECTS.forEach(function (p, i) {
    var label = p.client + ' — ' + p.format;

    var li  = el('li', 'card');
    var hit = el('button', 'card__hit');
    hit.type = 'button';
    hit.setAttribute('aria-label', 'Open ' + label);

    var img = el('img', 'card__still');
    img.src = p.cover; img.alt = label;
    img.loading = i < 6 ? 'eager' : 'lazy';
    img.decoding = 'async';
    img.width = 1000; img.height = 1000;

    /* a card only animates if it actually has a loop to play */
    var vid = null;
    if (p.preview) {
      vid = el('video', 'card__prev');
      vid.muted = true; vid.loop = true; vid.playsInline = true;
      vid.setAttribute('muted', '');          /* iOS wants the attribute too */
      vid.setAttribute('playsinline', '');
      vid.preload = 'none';
      vid.tabIndex = -1;
      vid.setAttribute('aria-hidden', 'true');
      vid.dataset.src = p.preview;
    }

    var lab = el('div', 'card__label');
    lab.appendChild(el('b', null, p.client));
    lab.appendChild(el('span', null, 'Open'));

    hit.appendChild(img);
    if (vid) hit.appendChild(vid);
    hit.appendChild(lab);
    hit.appendChild(el('div', 'card__ring'));
    li.appendChild(hit);
    grid.appendChild(li);

    cards.push({ li: li, vid: vid, hit: hit });

    hit.addEventListener('click', function () { openAt(i); });

    if (vid && !reduced && !touch) {
      hit.addEventListener('mouseenter', function () { play(i); });
      hit.addEventListener('mouseleave', function () { stop(i); });
      hit.addEventListener('focus', function () { play(i); });
      hit.addEventListener('blur',  function () { stop(i); });
    }
  });

  function play(i) {
    var c = cards[i];
    if (!c.vid) return;
    if (!c.vid.src) c.vid.src = c.vid.dataset.src;
    c.li.classList.add('is-playing');
    var r = c.vid.play();
    if (r && r.catch) r.catch(function () { c.li.classList.remove('is-playing'); });
  }
  function stop(i) {
    var c = cards[i];
    if (!c.vid) return;
    c.li.classList.remove('is-playing');
    c.vid.pause();
    try { c.vid.currentTime = 0; } catch (e) {}
  }

  /* On touch there is no hover, so play whichever card is centred. */
  if (!reduced && touch && 'IntersectionObserver' in window && cards.some(function (c) { return c.vid; })) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var i = cards.findIndex(function (c) { return c.li === e.target; });
        if (i < 0) return;
        if (e.intersectionRatio > 0.65) play(i); else stop(i);
      });
    }, { threshold: [0, 0.65, 1] });
    cards.forEach(function (c) { io.observe(c.li); });
  }

  /* ---- project overlay --------------------------------------------------- */
  var ov = $('ov'), stage = $('ov-stage'), facts = $('ov-facts');
  var lastFocus = null, current = -1;

  function openAt(i) {
    current = (i + PROJECTS.length) % PROJECTS.length;
    var p = PROJECTS[current];

    if (ov.hidden) {
      lastFocus = document.activeElement;
      ov.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    $('ov-count').textContent  = String(current + 1).padStart(2, '0') + ' / ' + String(PROJECTS.length).padStart(2, '0');
    $('ov-title').textContent  = p.client;
    $('ov-format').textContent = p.format;
    $('ov-desc').textContent   = p.description || '';

    facts.innerHTML = '';
    [['Role', p.role], ['Format', p.format], ['Year', p.year]].forEach(function (f) {
      if (!f[1]) return;
      var row = el('div');
      row.appendChild(el('dt', null, f[0]));
      row.appendChild(el('dd', null, String(f[1])));
      facts.appendChild(row);
    });

    stage.innerHTML = '';
    if (p.vimeoId) {
      stage.classList.remove('ov__stage--square');
      var f = document.createElement('iframe');
      f.src = 'https://player.vimeo.com/video/' + encodeURIComponent(p.vimeoId) +
              '?autoplay=1&title=0&byline=0&portrait=0&dnt=1';
      f.allow = 'autoplay; fullscreen; picture-in-picture';
      f.allowFullscreen = true;
      f.title = p.client + ' — ' + p.format;
      stage.appendChild(f);
    } else if (!p.preview) {
      stage.classList.remove('ov__stage--square');
      stage.appendChild(el('p', 'ov__soon', 'No video uploaded yet — add a Vimeo id in js/site.js'));
    } else {
      /* no full video yet — show the loop large so the card still opens */
      stage.classList.add('ov__stage--square');
      var v = el('video');
      v.src = p.preview; v.muted = true; v.loop = true; v.playsInline = true;
      v.setAttribute('muted',''); v.setAttribute('playsinline','');
      v.autoplay = true;
      stage.appendChild(v);
      var r = v.play(); if (r && r.catch) r.catch(function(){});
      stage.appendChild(el('p', 'ov__soon', 'Full video not uploaded yet — add a Vimeo id in js/site.js'));
    }
    $('ov-close').focus();
  }

  function closeOv() {
    ov.hidden = true;
    stage.innerHTML = '';                 /* stops playback */
    document.body.style.overflow = '';
    current = -1;
    if (lastFocus) lastFocus.focus();
  }

  $('ov-close').addEventListener('click', closeOv);
  ov.querySelector('[data-close]').addEventListener('click', closeOv);
  $('ov-prev').addEventListener('click', function () { openAt(current - 1); });
  $('ov-next').addEventListener('click', function () { openAt(current + 1); });

  document.addEventListener('keydown', function (e) {
    if (ov.hidden) return;
    if (e.key === 'Escape')     { closeOv(); return; }
    if (e.key === 'ArrowLeft')  { openAt(current - 1); return; }
    if (e.key === 'ArrowRight') { openAt(current + 1); return; }
    if (e.key === 'Tab') {
      var f = ov.querySelectorAll('button');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
