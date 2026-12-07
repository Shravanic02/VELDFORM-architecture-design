(function () {
  'use strict';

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

  function initRevealObserver() {
    var targets = document.querySelectorAll('.reveal:not(.is-visible), .reveal-stagger:not(.is-visible)');
    if (!targets.length) return;

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    function revealInViewport() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      targets.forEach(function (el) {
        if (el.classList.contains('is-visible')) return;
        var rect = el.getBoundingClientRect();
        if (rect.top <= vh + 40 && rect.bottom >= 0) {
          el.classList.add('is-visible');
        }
      });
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
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });

    revealInViewport();
    window.setTimeout(revealInViewport, 250);
  }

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

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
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
    initRevealObserver();
    initCounters();
  });

  window.VFAnimations = {
    refreshReveals: initRevealObserver
  };
})();
