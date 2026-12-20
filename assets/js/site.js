// Header gains a hairline once the page scrolls; footer year stays current.
(function () {
  var header = document.querySelector('[data-header]');
  if (header) {
    var update = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
