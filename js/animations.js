(function () {
  'use strict';

  var prefersReducedMotion = function () {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  /* ---- Floating Call & WhatsApp Dock ---- */
  function createFloatingContactDock() {
    var existing = document.getElementById('floating-contact-dock');
    if (existing) return existing;

    var dock = document.createElement('div');
    dock.id = 'floating-contact-dock';
    dock.className = 'floating-contact-dock';
    dock.setAttribute('role', 'region');
    dock.setAttribute('aria-label', 'Quick contact options');
    dock.setAttribute('aria-hidden', 'true');

    dock.innerHTML =
      '<a href="https://wa.me/12125550194?text=Hello%20VELD%20%26%20FORM%2C%20I%20would%20like%20to%20inquire%20about%20your%20collection." target="_blank" rel="noopener noreferrer" class="floating-contact-btn is-whatsapp" aria-label="Chat on WhatsApp">' +
        '<span class="floating-contact-tooltip">WhatsApp Us</span>' +
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
          '<path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.46 18.3h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.46-4.44 9.88-9.87 9.88Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/>' +
        '</svg>' +
      '</a>' +
      '<a href="tel:+12125550194" class="floating-contact-btn is-call" aria-label="Call concierge at +1 212 555 0194">' +
        '<span class="floating-contact-tooltip">Call Us</span>' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>' +
        '</svg>' +
      '</a>';

    document.body.appendChild(dock);
    return dock;
  }

  /* ---- Scroll Progress Bar & Floating Dock Visibility ---- */
  function initScrollProgress() {
    var bar = document.getElementById('scroll-progress-bar');
    var backToTop = document.getElementById('back-to-top');
    var header = document.querySelector('.site-header');
    var announcement = document.getElementById('announcement-bar');
    var contactDock = createFloatingContactDock();

    function getHeaderThreshold() {
      var headerH = header ? header.offsetHeight : 64;
      var annH = announcement && !announcement.classList.contains('is-hidden') ? announcement.offsetHeight : 0;
      return headerH + annH;
    }

    function onScroll() {
      var doc = document.documentElement;
      var scrollTop = window.scrollY || doc.scrollTop;
      var maxScroll = doc.scrollHeight - doc.clientHeight;
      if (bar && maxScroll > 0) {
        bar.style.width = Math.min(100, (scrollTop / maxScroll) * 100) + '%';
      }
      if (contactDock) {
        var showDock = scrollTop > getHeaderThreshold();
        contactDock.classList.toggle('is-visible', showDock);
        contactDock.setAttribute('aria-hidden', showDock ? 'false' : 'true');
      }
      if (backToTop) {
        backToTop.classList.toggle('is-visible', scrollTop > 420);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ---- 1. Hero Section: Interactive 3D Orbit: Cards ---- */
  function initHeroOrbit() {
    var stage = document.getElementById('hero-orbit-stage');
    if (!stage || !window.VF_CATALOG) return;

    var items = [
      window.VF_CATALOG.getProductById('vf-01'),
      window.VF_CATALOG.getProductById('vf-03'),
      window.VF_CATALOG.getProductById('vf-02'),
      window.VF_CATALOG.getProductById('vf-05'),
      window.VF_CATALOG.getProductById('vf-09')
    ].filter(Boolean);

    if (!items.length) return;

    var escapeHtml = window.VF_CATALOG.escapeHtml;
    var formatMoney = window.VF_CATALOG.formatMoney;
    var count = items.length;
    var step = (Math.PI * 2) / count;

    var cards = items.map(function (p, idx) {
      var link = document.createElement('a');
      link.className = 'orbit-card';
      link.href = 'product-details.html?slug=' + encodeURIComponent(p.slug);
      link.setAttribute('data-orbit-idx', String(idx));
      link.setAttribute('draggable', 'false');
      link.innerHTML =
        '<div class="orbit-card-media">' +
          '<img src="' + escapeHtml(p.images[0]) + '" alt="' + escapeHtml(p.name) + '" loading="eager" draggable="false" />' +
        '</div>' +
        '<div class="orbit-card-info">' +
          '<div class="orbit-card-cat">' + escapeHtml(p.category) + '</div>' +
          '<div class="orbit-card-name">' + escapeHtml(p.name) + '</div>' +
          '<div class="orbit-card-price tabular-nums">' + formatMoney(p.price) + '</div>' +
        '</div>';
      stage.appendChild(link);
      return link;
    });

    var captionEl = document.getElementById('orbit-active-caption');
    var prevBtn = document.getElementById('orbit-prev');
    var nextBtn = document.getElementById('orbit-next');
    var toggleBtn = document.getElementById('orbit-toggle');

    // Angle placed so index 0 starts squarely in the front (sin = +1 => PI/2)
    var angle = Math.PI / 2;
    var targetAngle = null;
    var isPaused = prefersReducedMotion();
    var isHovered = false;
    var isDragging = false;
    var dragStartX = 0;
    var dragStartAngle = 0;
    var dragMoved = 0;
    var frontIndex = 0;
    var lastTime = performance.now();

    function updateToggleIcon() {
      if (!toggleBtn) return;
      toggleBtn.setAttribute('aria-label', isPaused ? 'Resume orbit rotation' : 'Pause orbit rotation');
      toggleBtn.setAttribute('aria-pressed', isPaused ? 'true' : 'false');
      toggleBtn.innerHTML = isPaused
        ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>'
        : '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    }

    function updateCaption(idx) {
      if (!captionEl || !items[idx]) return;
      var p = items[idx];
      captionEl.innerHTML =
        '<strong>' + escapeHtml(p.name) + '</strong> · ' + formatMoney(p.price) +
        ' — <a href="product-details.html?slug=' + encodeURIComponent(p.slug) + '" style="text-decoration:underline;color:var(--accent-primary);">View</a>';
    }

    function snapToIndex(idx) {
      // Solve angle + idx * step ≡ PI/2 (mod 2PI) via shortest path
      var desired = Math.PI / 2 - idx * step;
      var diff = ((desired - angle + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
      targetAngle = angle + diff;
    }

    function layoutCards() {
      var w = stage.clientWidth || 520;
      var h = stage.clientHeight || 400;
      var cardW = cards[0] ? cards[0].offsetWidth || 200 : 200;
      var rx = Math.max(70, (w - cardW) * 0.44);
      var ry = Math.max(28, h * 0.145);

      var bestDepth = -1;
      var bestIdx = 0;

      for (var i = 0; i < count; i++) {
        var theta = angle + i * step;
        var cosT = Math.cos(theta);
        var sinT = Math.sin(theta);
        var depth = (sinT + 1) * 0.5; // 0 (back) -> 1 (front)

        if (depth > bestDepth) {
          bestDepth = depth;
          bestIdx = i;
        }

        var x = cosT * rx;
        var y = sinT * ry - (1 - depth) * 14;
        var scale = 0.72 + depth * 0.34;
        var opacity = 0.52 + depth * 0.48;
        var rotateY = -cosT * 14;
        var zIndex = Math.round(depth * 40) + 1;

        var card = cards[i];
        card.style.transform =
          'translate3d(calc(-50% + ' + x.toFixed(1) + 'px), calc(-50% + ' + y.toFixed(1) + 'px), 0) ' +
          'scale(' + scale.toFixed(3) + ') rotateY(' + rotateY.toFixed(1) + 'deg)';
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(zIndex);
      }

      if (bestIdx !== frontIndex || !captionEl.dataset.init) {
        frontIndex = bestIdx;
        if (captionEl) captionEl.dataset.init = '1';
        cards.forEach(function (c, i) {
          c.classList.toggle('is-front', i === frontIndex);
        });
        updateCaption(frontIndex);
      }
    }

    cards.forEach(function (card, idx) {
      card.addEventListener('click', function (e) {
        if (dragMoved > 8) {
          e.preventDefault();
          return;
        }
        if (idx !== frontIndex) {
          e.preventDefault();
          snapToIndex(idx);
        }
      });
    });

    stage.addEventListener('mouseenter', function () { isHovered = true; });
    stage.addEventListener('mouseleave', function () { isHovered = false; });

    stage.addEventListener('pointerdown', function (e) {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartAngle = angle;
      dragMoved = 0;
      targetAngle = null;
    });

    window.addEventListener('pointermove', function (e) {
      if (!isDragging) return;
      var dx = e.clientX - dragStartX;
      dragMoved = Math.max(dragMoved, Math.abs(dx));
      angle = dragStartAngle + dx * 0.0075;
    }, { passive: true });

    window.addEventListener('pointerup', function () {
      isDragging = false;
    }, { passive: true });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        snapToIndex((frontIndex - 1 + count) % count);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        snapToIndex((frontIndex + 1) % count);
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        isPaused = !isPaused;
        updateToggleIcon();
      });
      updateToggleIcon();
    }

    function animate(now) {
      var dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (targetAngle !== null && !isDragging) {
        var delta = targetAngle - angle;
        if (Math.abs(delta) < 0.002) {
          angle = targetAngle;
          targetAngle = null;
        } else {
          angle += delta * Math.min(1, dt * 8.5);
        }
      } else if (!isPaused && !isHovered && !isDragging) {
        angle += dt * 0.34;
      }

      layoutCards();
      requestAnimationFrame(animate);
    }

    window.addEventListener('resize', layoutCards, { passive: true });
    layoutCards();
    requestAnimationFrame(animate);
  }

  /* ---- 2. Floating 3D Cards with Interactive Mouse Tilt ---- */
  function initFloating3DCards() {
    var grid = document.getElementById('trending-products-grid');
    if (!grid) return;

    grid.classList.add('trending-3d-grid');

    var groups = Array.from(grid.querySelectorAll('.trending-marquee-group'));
    var containers = groups.length ? groups : [grid];
    var supportsFinePointer = !prefersReducedMotion() && window.matchMedia && window.matchMedia('(pointer: fine)').matches;

    containers.forEach(function (container) {
      var cards = Array.from(container.children);
      cards.forEach(function (child) {
        if (child.classList.contains('card-3d-float-slot')) return;
        var slot = document.createElement('div');
        slot.className = 'card-3d-float-slot';
        child.parentNode.insertBefore(slot, child);
        slot.appendChild(child);

        if (!supportsFinePointer) return;

        child.addEventListener('pointermove', function (e) {
          var rect = child.getBoundingClientRect();
          var relX = (e.clientX - rect.left) / rect.width;
          var relY = (e.clientY - rect.top) / rect.height;
          var rotY = (relX - 0.5) * 14;
          var rotX = (0.5 - relY) * 12;

          child.classList.add('is-tilting');
          child.style.setProperty('--sheen-x', (relX * 100).toFixed(1) + '%');
          child.style.setProperty('--sheen-y', (relY * 100).toFixed(1) + '%');
          child.style.transform =
            'perspective(900px) rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg) translateY(-4px) scale(1.015)';
        });

        child.addEventListener('pointerleave', function () {
          child.classList.remove('is-tilting');
          child.style.transform = '';
        });
      });
    });

    var marquee = grid.closest('.trending-marquee');
    if (marquee && !marquee.dataset.touchBound) {
      marquee.dataset.touchBound = '1';
      marquee.addEventListener('touchstart', function () {
        marquee.classList.add('is-paused');
      }, { passive: true });
      document.addEventListener('touchstart', function (e) {
        if (!marquee.contains(e.target)) {
          marquee.classList.remove('is-paused');
        }
      }, { passive: true });
    }
  }

  /* ---- 3. Scroll Reveal Animations Across Every Section ---- */
  function autoAnnotateSections() {
    var footers = document.querySelectorAll('.footer-grid:not([data-reveal])');
    footers.forEach(function (el) { el.setAttribute('data-reveal', 'stagger-wave'); });

    var headers = document.querySelectorAll('main .page-header-band .container > h1, main .page-header-band .container > .section-subtitle');
    headers.forEach(function (el) {
      if (!el.hasAttribute('data-reveal') && !el.classList.contains('reveal')) {
        el.setAttribute('data-reveal', 'fade-up');
      }
    });

    var secHeaders = document.querySelectorAll('main .section-header:not(.reveal):not([data-reveal])');
    secHeaders.forEach(function (el) { el.setAttribute('data-reveal', 'fade-up'); });

    var cardsLists = document.querySelectorAll('#pdp-related-grid, #pdp-recent-grid, #cart-recommended-grid');
    cardsLists.forEach(function (el) {
      if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', 'stagger-wave');
    });

    var contactCards = document.querySelectorAll('.contact-info-card:not([data-reveal])');
    contactCards.forEach(function (el) { el.setAttribute('data-reveal', 'slide-left'); });

    var surfaceForms = document.querySelectorAll('.surface-card:not([data-reveal]), .surface-card-lg:not([data-reveal])');
    surfaceForms.forEach(function (el) { el.setAttribute('data-reveal', 'slide-right'); });

    var accordion = document.getElementById('faq-accordion');
    if (accordion && !accordion.hasAttribute('data-reveal')) {
      accordion.setAttribute('data-reveal', 'zoom-blur');
    }
  }

  var revealScrollBound = false;
  var revealScrollTicking = false;

  function revealVisibleElements() {
    revealScrollTicking = false;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var pending = document.querySelectorAll('.reveal:not(.is-visible), .reveal-stagger:not(.is-visible), [data-reveal]:not(.is-visible)');
    pending.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top <= vh + 60 && rect.bottom >= -20) {
        el.classList.add('is-visible');
      }
    });
  }

  function initRevealObserver() {
    autoAnnotateSections();

    var targets = document.querySelectorAll('.reveal:not(.is-visible), .reveal-stagger:not(.is-visible), [data-reveal]:not(.is-visible)');
    if (!targets.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 60px 0px' }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });

    if (!revealScrollBound) {
      revealScrollBound = true;
      var onRevealScroll = function () {
        if (!revealScrollTicking) {
          revealScrollTicking = true;
          requestAnimationFrame(revealVisibleElements);
        }
      };
      window.addEventListener('scroll', onRevealScroll, { passive: true });
      window.addEventListener('resize', onRevealScroll, { passive: true });
    }

    revealVisibleElements();
    window.setTimeout(revealVisibleElements, 240);
  }

  /* ---- 4. Parallax Scrolling Engine (Compositor-Only) ---- */
  function initParallax() {
    if (prefersReducedMotion()) return;

    var mediaItems = Array.from(document.querySelectorAll('[data-parallax]'));
    var shiftItems = Array.from(document.querySelectorAll('[data-parallax-shift]'));
    if (!mediaItems.length && !shiftItems.length) return;

    var ticking = false;

    function updateParallax() {
      ticking = false;
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var isMobile = (window.innerWidth || 1024) <= 680;
      var damp = isMobile ? 0.35 : 1;

      mediaItems.forEach(function (el) {
        var parent = el.parentElement;
        if (!parent) return;
        var rect = parent.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;

        var speed = parseFloat(el.getAttribute('data-parallax')) || 0.14;
        var progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh; // -0.5 to +0.5
        var maxOffset = Math.min(42, rect.height * 0.09);
        var y = Math.max(-maxOffset, Math.min(maxOffset, progress * vh * speed * damp));
        el.style.setProperty('--parallax-y', y.toFixed(1) + 'px');
      });

      if (!isMobile) {
        shiftItems.forEach(function (el) {
          var rect = el.getBoundingClientRect();
          if (rect.bottom < -120 || rect.top > vh + 120) return;
          var speed = parseFloat(el.getAttribute('data-parallax-shift')) || 0.05;
          var progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          var y = Math.max(-24, Math.min(24, progress * vh * speed));
          el.style.setProperty('--parallax-y', y.toFixed(1) + 'px');
        });
      } else {
        shiftItems.forEach(function (el) {
          el.style.setProperty('--parallax-y', '0px');
        });
      }
    }

    function requestTick() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    }

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick, { passive: true });
    updateParallax();
  }

  /* ---- Animated Metric Counters ---- */
  function initCounters() {
    var counters = document.querySelectorAll('[data-counter-target]');
    if (!counters.length) return;

    function animateCounter(el) {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';
      var target = Number(el.getAttribute('data-counter-target')) || 0;
      var suffix = el.getAttribute('data-counter-suffix') || '';
      var duration = 1100;
      var start = performance.now();

      function tick(now) {
        var progress = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.round(target * eased);
        el.textContent = current.toLocaleString('en-US') + suffix;
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }
      requestAnimationFrame(tick);
    }

    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      counters.forEach(function (el) {
        var target = Number(el.getAttribute('data-counter-target')) || 0;
        var suffix = el.getAttribute('data-counter-suffix') || '';
        el.textContent = target.toLocaleString('en-US') + suffix;
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach(function (el) { observer.observe(el); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initScrollProgress();
    initHeroOrbit();
    initRevealObserver();
    initParallax();
    initCounters();
  });

  window.VFAnimations = {
    refreshReveals: initRevealObserver,
    initFloating3DCards: initFloating3DCards,
    refreshParallax: initParallax
  };
})();
