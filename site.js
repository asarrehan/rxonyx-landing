/* RxOnyx site (2/12/2026): plain JS, no libraries. Header line on scroll, the phone menu,
   the phone's bottom bar, and the features bar following the page. */
(function () {
  var hd = document.querySelector('header');
  addEventListener('scroll', function () { hd.classList.toggle('sc', scrollY > 8); }, { passive: true });

  // phone menu
  var btn = document.querySelector('.menu-btn'), panel = document.getElementById('menu');
  function setMenu(open) {
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Close' : 'Menu';
    panel.hidden = !open;
  }
  if (btn && panel) {
    var from = 0;
    btn.addEventListener('click', function () { setMenu(panel.hidden); from = scrollY; });
    addEventListener('scroll', function () { if (!panel.hidden && Math.abs(scrollY - from) > 40) setMenu(false); }, { passive: true });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { setMenu(false); btn.focus(); } });
  }

  var io = 'IntersectionObserver' in window;

  // phone bottom bar: shows only while none of the page's own "Try RxOnyx" buttons is on screen
  var bar = document.querySelector('.mbar'), ctas = document.querySelectorAll('.cta'), on = [];
  function setBar() { bar.classList.toggle('show', !on.length); document.body.classList.toggle('bar-on', !on.length); }
  if (bar) {
    if (!io || !ctas.length) setBar();
    else {
      var see = new IntersectionObserver(function (es) {
        es.forEach(function (e) { on = on.filter(function (x) { return x !== e.target; }); if (e.isIntersecting) on.push(e.target); });
        setBar();
      });
      ctas.forEach(function (c) { see.observe(c); });
    }
  }

  // features page: the part on screen is marked in the bar
  var links = document.querySelectorAll('.ix a');
  if (links.length && io) {
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        links.forEach(function (a) {
          if (a.getAttribute('href').slice(1) !== e.target.id) return;
          a.classList.toggle('on', e.isIntersecting);
          var box = a.parentNode;
          if (e.isIntersecting && box.scrollWidth > box.clientWidth) box.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
        });
      });
    }, { rootMargin: '-40% 0px -59% 0px' });
    document.querySelectorAll('.ch[id]').forEach(function (s) { seen.observe(s); });
  }
})();
