(function () {
  var words = ['admin platforms.', 'fleet systems.', 'booking apps.', 'Laravel + React apps.'];
  var el = document.getElementById('typed');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduced || !el) {
    if (el) el.textContent = 'admin platforms.';
    return;
  }

  var wordIndex = 0, charIndex = 0, deleting = false;

  function tick() {
    var current = words[wordIndex % words.length];

    if (!deleting && charIndex === current.length) {
      setTimeout(function () { deleting = true; tick(); }, 1400);
      return;
    }

    if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex++;
      setTimeout(tick, 300);
      return;
    }

    charIndex += deleting ? -1 : 1;
    el.textContent = current.slice(0, charIndex);
    setTimeout(tick, deleting ? 35 : 65);
  }

  tick();
})();

(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');

  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(function (el) { io.observe(el); });
})();
