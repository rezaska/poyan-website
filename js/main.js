/* main.js — rendering and behaviour. You should not need to edit this file;
   everything that changes lives in js/site.js. */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var FPS = 25;
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  /* ---- header line ---------------------------------------------------- */
  $('mark').textContent = SITE.name.toUpperCase();
  var bits = [SITE.location, 'Available for freelance'].filter(Boolean);
  $('hero-eyebrow').textContent = bits.join(' · ');

  /* ---- the filmstrip. Covers are listed twice so the loop is seamless. - */
  var strip = $('strip');
  PROJECTS.concat(PROJECTS).forEach(function (p) {
    var img = el('img');
    img.src = p.cover;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    strip.appendChild(img);
  });

  /* ---- the reel monitor ----------------------------------------------- */
  var monitor = $('monitor');
  $('reel-meta').textContent = SITE.reelVimeoId && SITE.reelRuntime
    ? SITE.reelRuntime
    : (SITE.reelVimeoId ? 'Showreel' : 'Not uploaded yet');

  if (SITE.reelVimeoId) {
    var play = el('button', 'monitor__play');
    play.type = 'button';
    play.appendChild(el('span', 'monitor__disc'));
    play.appendChild(el('span', null, 'Play the showreel'));
    play.addEventListener('click', function () {
      monitor.innerHTML = '';
      monitor.appendChild(frameFor(SITE.reelVimeoId));
    });
    monitor.appendChild(play);
  } else {
    var soon = el('div', 'monitor__soon');
    soon.appendChild(el('b', null, 'The showreel goes here'));
    soon.appendChild(el('span', null,
      'Upload the reel to Vimeo, then paste its id into reelVimeoId in js/site.js.'));
    monitor.appendChild(soon);

    /* broadcast colour bars — the one moment of colour on the dark panel */
    var bars = el('div', 'monitor__bars');
    ['#C0C0C0', '#C0C000', '#00C0C0', '#00C000', '#C000C0', '#C00000', '#0000C0']
      .forEach(function (c) { var i = el('i'); i.style.background = c; bars.appendChild(i); });
    monitor.appendChild(bars);
  }

  function frameFor(id, label) {
    var f = document.createElement('iframe');
    f.src = 'https://player.vimeo.com/video/' + encodeURIComponent(id) +
            '?autoplay=1&title=0&byline=0&portrait=0&dnt=1';
    f.allow = 'autoplay; fullscreen; picture-in-picture';
    f.allowFullscreen = true;
    f.title = label || 'Showreel';
    return f;
  }

  /* ---- the work grid --------------------------------------------------- */
  var grid = $('grid');
  var playable = PROJECTS.filter(function (p) { return p.vimeoId; }).length;
  $('work-meta').textContent = PROJECTS.length + ' pieces' +
    (playable ? ' · ' + playable + ' playable' : '');

  PROJECTS.forEach(function (p) {
    var li = el('li', 'card');
    var label = p.client + ' — ' + p.format;

    var img = el('img');
    img.src = p.cover;
    img.alt = label;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.width = 1000; img.height = 1000;

    if (p.vimeoId) {
      var hit = el('button', 'card__hit');
      hit.type = 'button';
      hit.setAttribute('aria-label', 'Play ' + label);
      hit.appendChild(img);
      var veil = el('div', 'card__veil');
      veil.appendChild(el('span', 'card__disc'));
      veil.appendChild(el('span', null, 'Watch'));
      hit.appendChild(veil);
      hit.addEventListener('click', function () { openLightbox(p.vimeoId, label); });
      li.appendChild(hit);
    } else {
      li.appendChild(img);
      li.appendChild(el('p', 'card__tag', String(p.year)));
    }
    grid.appendChild(li);
  });

  /* ---- what I cut ------------------------------------------------------ */
  var cuts = $('cuts-list');
  CUTS.forEach(function (c) {
    var li = el('li');
    li.appendChild(el('h3', null, c.title));
    li.appendChild(el('p', null, c.note));
    cuts.appendChild(li);
  });

  /* ---- facts ----------------------------------------------------------- */
  var facts = $('facts');
  FACTS.forEach(function (f) {
    var row = el('div');
    row.appendChild(el('dt', null, f.k));
    row.appendChild(el('dd', null, f.v));
    facts.appendChild(row);
  });

  /* ---- contact + footer ------------------------------------------------ */
  var mail = $('contact-email');
  mail.href = 'mailto:' + SITE.email;
  mail.textContent = SITE.email;

  var links = $('contact-links');
  if (SITE.instagram) links.appendChild(linkTo('https://instagram.com/' + SITE.instagram, 'Instagram'));
  if (SITE.vimeo) links.appendChild(linkTo('https://vimeo.com/' + SITE.vimeo, 'Vimeo'));
  if (SITE.location) links.appendChild(el('li', 'contact__where', 'Based in ' + SITE.location));
  function linkTo(href, text) {
    var li = el('li'), a = el('a', null, text);
    a.href = href; a.rel = 'noopener'; a.target = '_blank';
    li.appendChild(a); return li;
  }

  $('foot-name').textContent = '© ' + new Date().getFullYear() + ' ' + SITE.name;
  $('foot-role').textContent = SITE.role;

  /* ---- the signature: scrolling the page scrubs a timecode ------------- */
  var tc = $('timecode'), head = $('playhead');
  var totalFrames = PROJECTS.length * 15 * FPS; /* the sequence runs 15s a clip */

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function scrub() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    var f = Math.round(pct * totalFrames);
    tc.textContent = pad(Math.floor(f / (3600 * FPS))) + ':' +
                     pad(Math.floor(f / (60 * FPS)) % 60) + ':' +
                     pad(Math.floor(f / FPS) % 60) + ':' +
                     pad(f % FPS);
    head.style.width = (pct * 100).toFixed(3) + '%';
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { scrub(); ticking = false; });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  scrub();

  /* ---- lightbox -------------------------------------------------------- */
  var lb = $('lb'), lbFrame = $('lb-frame'), lbCap = $('lb-cap'), lbClose = $('lb-close');
  var lastFocus = null;

  function openLightbox(id, label) {
    lastFocus = document.activeElement;
    lbCap.textContent = label;
    lbFrame.innerHTML = '';
    lbFrame.appendChild(frameFor(id, label));
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }
  function closeLightbox() {
    lb.hidden = true;
    lbFrame.innerHTML = '';          /* stops playback */
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  lbClose.addEventListener('click', closeLightbox);
  lb.querySelector('[data-close]').addEventListener('click', closeLightbox);
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    /* keep tab inside the dialog */
    if (e.key === 'Tab') { e.preventDefault(); lbClose.focus(); }
  });
})();
