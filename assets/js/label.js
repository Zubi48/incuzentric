// Discs slide out of their sleeves as each release enters view.
(function () {
  var records = document.querySelectorAll('[data-record]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduce) {
    records.forEach(function (r) { r.classList.add('is-out'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-out'); io.unobserve(e.target); }
      });
    }, { threshold: 0.35 });
    records.forEach(function (r) { io.observe(r); });
  }
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
