/* Page d'un projet : projet.html?id=distribexa */
(function () {
  var racine = document.getElementById('projet');
  var id = new URLSearchParams(location.search).get('id');
  var tous = projetsDe('featured').concat(projetsDe('secondary'));
  var p = tous.filter(function (x) { return x.id === id; })[0];

  if (!p) {
    racine.innerHTML = '<div class="wrap introuvable"><h1>Ce projet n\'est pas disponible</h1><p>Il a peut-être été retiré, ou l\'adresse est incomplète.</p><a class="btn btn-plein" href="index.html#projets">Voir tous les projets</a></div>';
    document.title = 'Projet introuvable | Mariem Barhoumi';
    return;
  }
  document.title = p.titre + ' | Mariem Barhoumi';
  document.querySelector('meta[name="description"]').setAttribute('content', p.resume);

  function liste(t) { return '<ul class="points">' + t.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function para(t) { return '<p>' + t + '</p>'; }
  function bloc(titre, corps, cls) { return corps ? '<section class="bloc ' + (cls || '') + '"><h2>' + titre + '</h2><div>' + corps + '</div></section>' : ''; }
  function fait(t, v) { return v ? '<div><dt>' + t + '</dt><dd>' + v + '</dd></div>' : ''; }

  var suivant = tous[(tous.indexOf(p) + 1) % tous.length];
  var schema = p.visuel && p.visuel.svg;

  racine.innerHTML =
    '<header class="cas-tete"><div class="wrap">' +
      '<a class="retour" href="index.html#projets">Tous les projets</a>' +
      '<h1>' + p.titre + ' <span>' + p.sousTitre + '</span></h1>' +
      '<p class="lead">' + p.resume + '</p>' +
      '<dl class="faits">' + fait('Cadre', p.nature) + fait('Période', p.annee) + fait('Travail', p.equipe) + '</dl>' +
      (p.liens ? '<div class="cta">' + p.liens.map(function (l) { return '<a class="btn btn-line" href="' + l[1] + '" target="_blank" rel="noopener">' + l[0] + '</a>'; }).join('') + '</div>' : '') +
    '</div></header>' +
    '<div class="wrap cas">' +
      bloc('Contexte', p.contexte && para(p.contexte)) +
      bloc('Problématique', p.problematique && para(p.problematique), 'forte') +
      bloc('Objectifs', p.objectifs && liste(p.objectifs)) +
      (schema ? '<figure class="planche"><div class="est-schema">' + p.visuel.svg + '</div><figcaption>Le modèle en étoile de l\'entrepôt.</figcaption></figure>' : '') +
      bloc('Démarche', p.demarche && liste(p.demarche)) +
      bloc('Technologies', '<ul class="labels">' + p.techno.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>') +
      bloc('Ma contribution', p.contribution && para(p.contribution)) +
      bloc(p.limites ? 'Résultats et limites' : 'Résultats', p.resultats && para(p.resultats) + (p.limites ? '<p class="limite">' + p.limites + '</p>' : '')) +
      (p.captures || []).map(function (c) {
        return '<figure class="planche"><a href="' + c.src + '" target="_blank" rel="noopener"><img src="' + c.src + '" width="' + c.w + '" height="' + c.h + '" loading="lazy" alt="' + c.alt + '"></a><figcaption>' + c.legende + '</figcaption></figure>';
      }).join('') +
      (p.simulation ? '<section class="sim" aria-labelledby="t-sim"><div class="sim-head"><h2 id="t-sim">Posez une question, regardez qui décide de la réponse</h2><div class="sim-agents" role="group" aria-label="Choisir l\'agent"><button type="button" data-agent="dalila" aria-pressed="true">Dalila</button><button type="button" data-agent="rafik" aria-pressed="false">Rafik</button></div></div><div class="sim-qs" id="sim-qs" role="group" aria-label="Questions d\'exemple"></div><div class="sim-grid"><ol class="sim-steps" id="sim-steps" aria-label="Parcours de la question"></ol><div class="sim-chat" id="sim-chat" aria-live="polite"></div></div><p class="sim-note">Ceci est une simulation : le parcours est celui du vrai code, mais les réponses sont des exemples rédigés pour cette page, sans aucune donnée réelle de l\'AFI.</p></section>' : '') +
    '</div>' +
    '<a class="suivant" href="projet.html?id=' + suivant.id + '"><span class="wrap"><small>Projet suivant</small><b>' + suivant.titre + '</b></span></a>';

  if (p.simulation) window.monterSimulation();
})();
