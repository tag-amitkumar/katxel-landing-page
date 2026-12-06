/* ==========================================================================
   Katxel homepage — small extras on top of site.js (which already handles
   the nav hairline, mobile menu, Products dropdown, reveal-on-scroll,
   counters, the contact form and the footer year).
   ========================================================================== */
(function () {
  'use strict';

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

  /* Products strip: only five items, so the set is repeated three more times
     (four in all, copies hidden from screen readers) to fill wide screens;
     the CSS loop then moves exactly one set (-25%). */
  var ptrack = document.querySelector('.pm-track');
  if (ptrack && !ptrack.dataset.cloned) {
    var items = Array.prototype.slice.call(ptrack.children);
    for (var i = 0; i < 3; i++) {
      items.forEach(function (el) {
        var c = el.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        ptrack.appendChild(c);
      });
    }
    ptrack.dataset.cloned = '1';
    ptrack.classList.add('is-looping');
  }
})();
