/* Page d'accueil : cartes et liste, construites à partir de la configuration */
(function () {
  // Anciens liens (#p-distribexa…) vers les études de cas
  var ancien = location.hash.match(/^#p-([a-z]+)$/);
  if (ancien && window.PROJETS[ancien[1]]) { location.replace('projet.html?id=' + ancien[1]); return; }

  function visuel(p) {
    if (p.visuel && p.visuel.svg) return p.visuel.svg;
    if (p.visuel) return '<img src="' + p.visuel.src + '" width="' + p.visuel.w + '" height="' + p.visuel.h + '" loading="lazy" alt="' + p.visuel.alt + '">';
    return '';
  }
  function meta(p) { return [p.nature, p.annee].filter(Boolean).join(', '); }

  document.getElementById('cartes').innerHTML = projetsDe('featured').map(function (p) {
    return '<article class="carte reveal carte-' + p.id + '"><a href="projet.html?id=' + p.id + '">' +
      '<div class="carte-img' + (p.visuel && p.visuel.svg ? ' est-schema' : '') + '">' + visuel(p) + '</div>' +
      '<div class="carte-txt"><p class="meta">' + meta(p) + '</p><h3>' + p.titre + ' <span>' + p.sousTitre + '</span></h3>' +
      '<p>' + p.resume + '</p><ul class="labels">' + p.techno.slice(0, 4).map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
      '<span class="lire">Lire l\'étude de cas</span></div></a></article>';
  }).join('');

  var autres = projetsDe('secondary');
  var liste = document.getElementById('autres');
  document.getElementById('bloc-autres').hidden = !autres.length;
  function dessiner(domaine) {
    liste.innerHTML = autres.filter(function (p) { return !domaine || p.domaine === domaine; }).map(function (p) {
      return '<li><a href="projet.html?id=' + p.id + '"><h4>' + p.titre + ' <span>' + p.sousTitre + '</span></h4><p>' + p.resume + '</p><p class="meta">' + meta(p) + '</p></a></li>';
    }).join('');
  }
  dessiner('');

  // Les filtres n'apparaissent qu'au-delà de six projets : en dessous, ils n'aident pas
  if (autres.length > 6) {
    var boite = document.getElementById('filtres');
    var domaines = autres.map(function (p) { return p.domaine; }).filter(function (d, i, t) { return t.indexOf(d) === i; });
    [''].concat(domaines).forEach(function (d) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = d || 'Tous'; b.setAttribute('aria-pressed', d ? 'false' : 'true');
      b.addEventListener('click', function () {
        [].forEach.call(boite.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        dessiner(d);
      });
      boite.appendChild(b);
    });
    boite.hidden = false;
  }

  if (location.hash.length > 1) { var cible = document.getElementById(location.hash.slice(1)); if (cible) cible.scrollIntoView(); }
})();
