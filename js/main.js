/* Villa Kirana Pacet - interaksi ringan. Konten tetap terlihat jika JS gagal. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Menu mobile */
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav__toggle');
  if (nav && toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* Scroll reveal */
  document.documentElement.classList.add('js');
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Parallax ringan pada foto hero (desktop saja) */
  var heroImg = document.querySelector('[data-parallax]');
  if (heroImg && !reduce && window.innerWidth > 960) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          var y = Math.min(window.scrollY, 900);
          heroImg.style.transform = 'translate3d(0,' + (y * 0.06).toFixed(1) + 'px,0)';
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* Pemutar YouTube: thumbnail dulu, iframe dibuat saat pengunjung menekan play.
     Memakai youtube-nocookie dan lazy agar ringan. */
  var stage = document.querySelector('[data-video-stage]');
  if (stage) {
    var facade = stage.querySelector('.yt-facade');
    var titleEl = stage.querySelector('.yt-facade__title');
    var thumbImg = facade.querySelector('img');
    var buttons = document.querySelectorAll('[data-video-id]');

    function playVideo(id) {
      var old = stage.querySelector('iframe');
      if (old) old.remove();
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
      iframe.title = 'Video Villa Kirana Pacet';
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('loading', 'lazy');
      stage.appendChild(iframe);
      facade.hidden = true;
    }
    function showThumb(btn) {
      var id = btn.getAttribute('data-video-id');
      var iframe = stage.querySelector('iframe');
      if (iframe) iframe.remove();
      facade.hidden = false;
      facade.setAttribute('data-id', id);
      thumbImg.src = btn.getAttribute('data-thumb');
      thumbImg.alt = btn.getAttribute('data-title');
      titleEl.textContent = btn.getAttribute('data-title');
    }
    facade.addEventListener('click', function () { playVideo(facade.getAttribute('data-id')); });
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        buttons.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        showThumb(b);
        playVideo(b.getAttribute('data-video-id'));
      });
    });
    var first = buttons[0];
    if (first) first.setAttribute('aria-pressed', 'true');
  }

  /* Lightbox galeri: next/prev, keyboard, swipe */
  var dlg = document.getElementById('lightbox');
  var tiles = document.querySelectorAll('[data-lb]');
  if (dlg && tiles.length) {
    var list = Array.prototype.slice.call(tiles);
    var idx = 0;
    var imgEl = dlg.querySelector('.lightbox__img img');
    var capEl = dlg.querySelector('.lightbox__cap');
    var countEl = dlg.querySelector('.lightbox__count');

    function show(i) {
      idx = (i + list.length) % list.length;
      var t = list[idx];
      var src = t.getAttribute('data-lb');
      imgEl.src = src;
      imgEl.alt = t.getAttribute('data-alt') || '';
      imgEl.width = parseInt(t.getAttribute('data-w'), 10) || 640;
      imgEl.height = parseInt(t.getAttribute('data-h'), 10) || 640;
      capEl.textContent = t.getAttribute('data-title') || '';
      countEl.textContent = (idx + 1) + ' / ' + list.length;
    }
    function openAt(i) {
      show(i);
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
      dlg.querySelector('.lb-close').focus();
    }
    list.forEach(function (t, i) { t.addEventListener('click', function () { openAt(i); }); });
    dlg.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
    dlg.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
    dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'ArrowLeft') show(idx - 1);
    });
    var sx = null;
    var area = dlg.querySelector('.lightbox__img');
    area.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    area.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) show(dx < 0 ? idx + 1 : idx - 1);
      sx = null;
    }, { passive: true });
  }
})();

/* ===== V2 ===== */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Navbar: transparan di atas hero, solid setelah scroll atau saat menu terbuka */
  var nav = document.querySelector('.nav');
  function syncNav() {
    if (!nav) return;
    var solid = window.scrollY > 40 || nav.classList.contains('open');
    nav.classList.toggle('is-solid', solid);
  }
  if (nav) {
    syncNav();
    window.addEventListener('scroll', syncNav, { passive: true });
    var t = document.querySelector('.nav__toggle');
    if (t) t.addEventListener('click', function () { setTimeout(syncNav, 0); });
  }

  /* Hero carousel: auto-crossfade 5 detik, tanpa panah/indikator, jeda hanya saat fokus keyboard */
  var hero = document.querySelector('[data-hero]');
  if (hero) {
    var bgs = hero.querySelectorAll('.hero__slide');
    var photos = hero.querySelectorAll('.hero__photo');
    var n = bgs.length, i = 0, paused = false;
    if (n > 1 && !reduce) {
      var go = function (k) {
        for (var j = 0; j < n; j++) {
          bgs[j].classList.toggle('is-active', j === k);
          if (photos[j]) photos[j].classList.toggle('is-active', j === k);
        }
      };
      var pb = document.createElement('button');
      pb.type = 'button'; pb.className = 'hero__pause'; pb.textContent = 'Jeda foto';
      pb.addEventListener('click', function () { paused = !paused; pb.textContent = paused ? 'Putar foto' : 'Jeda foto'; });
      hero.appendChild(pb);
      setInterval(function () {
        if (document.hidden || paused) return;
        i = (i + 1) % n;
        go(i);
      }, 5000);
    }
  }
})();
