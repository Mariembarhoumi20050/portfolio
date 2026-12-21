/* ==========================================================================
   VISIBILITÉ DES PROJETS : c'est le seul fichier à modifier.

   category : "featured"   grand format, sur la page d'accueil
              "secondary"  dans la liste « Autres travaux »
              "hidden"     masqué partout
   visible  : false masque le projet, quelle que soit sa catégorie

   L'ordre des lignes est l'ordre d'affichage.
   Les textes de chaque projet sont dans js/projets.js.
   ========================================================================== */
window.PROJETS_CONFIG = {
  /* A. Projets principaux */
  distribexa: { category: "featured",  visible: true },
  powerbi:    { category: "featured",  visible: true },
  hackathon:  { category: "featured",  visible: true },
  incluvia:   { category: "featured",  visible: true },
  mcshop:     { category: "featured",  visible: true },

  /* B. Projets secondaires */
  stata:      { category: "secondary", visible: true },
  superstore: { category: "secondary", visible: true },
  cardiaque:  { category: "secondary", visible: true },
  eventhub:   { category: "secondary", visible: true },
  serviny:    { category: "secondary", visible: true },

  /* C. Projets masqués (textes conservés dans js/projets.js) */
  angular:    { category: "hidden",    visible: false }
};
