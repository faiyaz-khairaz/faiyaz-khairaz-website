/* Programs brochure: topic filter on All programs, and the "Which program fits?" chooser on AI at Work.
   Every program is in the HTML, so the pages work, and are indexed, without this script. */
(function () {
  // Topic filter
  var bar = document.querySelector('[data-filter]');
  if (bar) {
    var groups = document.querySelectorAll('[data-group]');
    bar.hidden = false;
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var t = b.getAttribute('data-t');
      bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      groups.forEach(function (g) { g.hidden = !(t === 'all' || g.getAttribute('data-group') === t); });
    });
  }
  // AI chooser
  var ch = document.querySelector('[data-chooser]');
  if (ch) {
    ch.hidden = false;
    var cards = document.querySelectorAll('[data-fit]');
    ch.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var k = b.getAttribute('data-k');
      ch.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      var hit = null;
      cards.forEach(function (c) { var m = c.getAttribute('data-fit') === k; c.classList.toggle('is-match', m); if (m) hit = c; });
      if (hit) {
        hit.parentNode.insertBefore(hit, hit.parentNode.firstElementChild);
        var live = document.getElementById('fit-status');
        if (live) live.textContent = 'Recommended: ' + hit.querySelector('h3').textContent;
      }
    });
  }
})();
