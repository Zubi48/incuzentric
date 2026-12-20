(function () {
  // Interactions: reveals, rotating phrase, services explorer, product tabs, pinned process track.
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.querySelector('[data-header]');

  // reveal
  var els = [].slice.call(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { threshold: 0.15 });
    els.forEach(function (el) { io.observe(el); });
  } else els.forEach(function (el) { el.classList.add('is-in'); });

  // rotating phrase
  var rot = document.querySelector('[data-rot]');
  if (rot && !reduce) {
    var items = [].slice.call(rot.children), k = 0;
    setInterval(function () {
      var cur = items[k]; k = (k + 1) % items.length; var nxt = items[k];
      cur.classList.remove('on'); cur.classList.add('out');
      nxt.classList.remove('out'); nxt.classList.add('on');
      setTimeout(function () { cur.classList.remove('out'); }, 700);
    }, 2600);
  }

  // services explorer
  var services = [
    ['Software development', 'Web applications and business platforms, designed, built and operated end to end, including secure systems for transactions and compliance management.'],
    ['Cloud and infrastructure', 'Moving operations to the cloud, designing computing architecture, and setting up hosting, deployment pipelines and monitoring that scale with the business.'],
    ['Data and security', 'Data analysis and processing for better decisions, and cybersecurity measures that protect sensitive patient and client information.'],
    ['Consulting and compliance', 'Strategic planning, regulatory compliance and market analysis, so technology decisions support the business and meet industry standards.'],
    ['Talent development', 'Training in programming, system design and emerging technologies, hands-on work on real projects, and placement of trained professionals with U.S. companies.'],
    ['Entrepreneurial support', 'Guidance for founders launching technology startups, from the first version of the product to its first users.']
  ];
  var tl = document.querySelector('[data-svc-tabs]'), panel = document.querySelector('[data-svc-panel]');
  var arrow = '<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  services.forEach(function (s, i) {
    var b = document.createElement('button');
    b.setAttribute('role', 'tab'); b.id = 'svc-' + i; b.setAttribute('aria-controls', 'svc-panel');
    b.innerHTML = '<span>' + s[0] + '</span>' + arrow; tl.appendChild(b);
  });
  panel.id = 'svc-panel';
  var tabs = [].slice.call(tl.children);
  function render(i) { panel.innerHTML = '<h3>' + services[i][0] + '</h3><p>' + services[i][1] + '</p><a class="link" href="#contact">Discuss a project ' + arrow + '</a>'; panel.setAttribute('aria-labelledby', 'svc-' + i); }
  function select(i, focus) {
    tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === i ? 'true' : 'false'); t.tabIndex = j === i ? 0 : -1; });
    if (focus) tabs[i].focus();
    if (!reduce && document.startViewTransition) document.startViewTransition(function () { render(i); });
    else { render(i); if (!reduce) { panel.classList.remove('panel-anim'); void panel.offsetWidth; panel.classList.add('panel-anim'); } }
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowUp' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
      if (n === null) return; e.preventDefault(); select((n + tabs.length) % tabs.length, true);
    });
  });
  tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === 0 ? 'true' : 'false'); t.tabIndex = j === 0 ? 0 : -1; });
  render(0);

  // product tabs
  var pt = document.querySelector('[data-ptabs]'), pbtn = [].slice.call(pt.querySelectorAll('[role=tab]')), bar = pt.querySelector('.bar');
  function moveBar(b) { pt.style.setProperty('--x', b.offsetLeft + 'px'); pt.style.setProperty('--w', b.offsetWidth + 'px'); }
  function pselect(i, focus) {
    pbtn.forEach(function (b, j) { var on = j === i; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; document.getElementById(b.getAttribute('aria-controls')).hidden = !on; });
    moveBar(pbtn[i]); if (focus) pbtn[i].focus();
  }
  pbtn.forEach(function (b, i) {
    b.addEventListener('click', function () { pselect(i); });
    b.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); pselect((i + (e.key === 'ArrowRight' ? 1 : -1) + pbtn.length) % pbtn.length, true); } });
  });
  moveBar(pbtn[0]); addEventListener('resize', function () { moveBar(pt.querySelector('[aria-selected=true]')); });
  if (document.fonts) document.fonts.ready.then(function () { moveBar(pt.querySelector('[aria-selected=true]')); });

  // pinned horizontal track
  var pin = document.querySelector('[data-pin]'), track = document.querySelector('[data-track]'), steps = [].slice.call(track.children);
  var meter = pin.querySelector('.pin__meter');
  var wide = matchMedia('(min-width: 901px)');
  function measure() { var d = Math.max(0, track.scrollWidth - track.parentElement.clientWidth); track.style.setProperty('--dist', d + 'px'); }
  function frame() {
    header.classList.toggle('is-scrolled', scrollY > 8);
    if (reduce || !wide.matches) return;
    var r = pin.getBoundingClientRect(), total = pin.offsetHeight - innerHeight;
    var p = Math.min(1, Math.max(0, -r.top / total));
    track.style.setProperty('--p', p.toFixed(4)); meter.style.setProperty('--p', p.toFixed(4));
    var active = Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999));
    steps.forEach(function (s, i) { s.classList.toggle('on', i <= active); });
  }
  var ticking = false;
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { frame(); ticking = false; }); } }, { passive: true });
  addEventListener('resize', function () { measure(); frame(); });
  measure(); frame();
  var yr = document.querySelector('[data-year]'); if (yr) yr.textContent = new Date().getFullYear();
})();
