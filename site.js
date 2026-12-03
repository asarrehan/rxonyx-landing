/* RxOnyx site (2/12/2026): plain JS, no libraries. Header line on scroll, the phone menu,
   the phone's bottom bar, and the features index following the page. */
(function () {
  var hd = document.querySelector('header');
  addEventListener('scroll', function () { hd.classList.toggle('sc', scrollY > 8); }, { passive: true });

  // phone menu
  var btn = document.querySelector('.menu-btn'), panel = document.getElementById('menu');
  if (btn && panel) btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    btn.textContent = open ? 'Menu' : 'Close';
    panel.hidden = open;
  });

  var io = 'IntersectionObserver' in window;

  // phone bottom bar: shows once the page's first buttons scroll away
  var bar = document.querySelector('.mbar'), cta = document.querySelector('.cta');
  if (bar && cta) {
    if (!io) { bar.classList.add('show'); document.body.classList.add('bar-on'); }
    else new IntersectionObserver(function (e) { bar.classList.toggle('show', !e[0].isIntersecting); document.body.classList.toggle('bar-on', !e[0].isIntersecting); }).observe(cta);
  }

  // features index: the feature on screen is marked
  var links = document.querySelectorAll('.cat-ix a');
  if (links.length && io) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove('on'); });
        var a = byId[e.target.id];
        if (a) {
          a.classList.add('on');
          var ix = a.parentNode;
          if (ix.scrollWidth > ix.clientWidth) ix.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('.fx[id], .ml[id]').forEach(function (s) { seen.observe(s); });
  }
})();
