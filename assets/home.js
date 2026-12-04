/* ==========================================================================
   Katxel homepage — small extras on top of site.js (which already handles
   the mobile menu, the Products dropdown, reveal-on-scroll, counters, the
   contact form and the footer year).
   ========================================================================== */
(function () {
  'use strict';

  /* Hairline under the sticky nav once the page has scrolled. */
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Industries strip: the list is in the HTML once (so it is crawlable and
     readable by screen readers); a hidden copy makes the loop seamless. */
  var track = document.querySelector('.inds .track');
  if (track && !track.dataset.cloned) {
    Array.prototype.slice.call(track.children).forEach(function (el) {
      var c = el.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      track.appendChild(c);
    });
    track.dataset.cloned = '1';
  }
})();
