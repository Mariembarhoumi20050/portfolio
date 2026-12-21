/* Commun aux deux pages : thème, copie de l'e-mail, progression, menu, apparitions */
(function () {
  var root = document.documentElement;

  // Thème clair / sombre (le thème enregistré est appliqué dans le <head>)
  document.getElementById('theme').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme-nuit', next); } catch (e) {}
  });

  // Copier l'e-mail
  var copy = document.getElementById('copy');
  copy.addEventListener('click', function () {
    var mail = copy.getAttribute('data-mail');
    function done() {
      copy.textContent = 'Copié !'; copy.classList.add('done');
      setTimeout(function () { copy.textContent = 'Copier'; copy.classList.remove('done'); }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(mail).then(done, function () { location.href = 'mailto:' + mail; });
    } else { location.href = 'mailto:' + mail; }
  });

  // Barre de progression et lien de navigation actif
  var bar = document.getElementById('progress');
  var links = [].filter.call(document.querySelectorAll('.nav-links a'), function (a) { return a.getAttribute('href')[0] === '#'; });
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var nav = document.querySelector('.nav');
  function onScroll() {
    var max = root.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
    nav.classList.toggle('posee', window.scrollY > 24);
    var current = -1;
    sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= 140) current = i; });
    links.forEach(function (a, i) {
      a.classList.toggle('active', i === current);
      if (i === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // Menu mobile : ouverture, fermeture avec Échap, focus rendu au bouton
  var menu = document.getElementById('menu');
  var menuBtn = document.getElementById('menu-btn');
  function setMenu(open, refocus) {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    if (open) menu.querySelector('a').focus();
    else if (refocus) menuBtn.focus();
  }
  menuBtn.addEventListener('click', function () { setMenu(!menu.classList.contains('open'), true); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false, false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false, true);
  });
  document.addEventListener('click', function (e) {
    if (menu.classList.contains('open') && !menu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false, false);
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) setMenu(false, false); });

  // Apparition discrète, une seule fois
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (x) { io.observe(x); });
  } else { items.forEach(function (x) { x.classList.add('in'); }); }
})();
