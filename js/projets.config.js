/* ==========================================================================
   VISIBILITÉ DES PROJETS : c'est le seul fichier à modifier.

   category : "featured"   avec image, sur la page d'accueil
              "secondary"  dans la liste « Autres projets »
              "hidden"     masqué partout
   visible  : false masque le projet, quelle que soit sa catégorie

   groupe   : le titre sous lequel le projet principal est rangé

   L'ordre des lignes est l'ordre d'affichage.
   Les textes de chaque projet sont dans js/projets.js.
   ========================================================================== */
window.PROJETS_CONFIG = {
  /* A. Projets principaux */
  distribexa: { category: "featured",  visible: true,  groupe: "Business Intelligence" },
  powerbi:    { category: "featured",  visible: true,  groupe: "Business Intelligence" },
  hackathon:  { category: "featured",  visible: true,  groupe: "Hackathons" },
  incluvia:   { category: "featured",  visible: true,  groupe: "Hackathons" },
  serviny:    { category: "featured",  visible: true,  groupe: "Applications mobiles" },
  mcshop:     { category: "featured",  visible: true,  groupe: "Applications mobiles" },

  /* B. Autres projets */
  cardiaque:  { category: "secondary", visible: true },
  eventhub:   { category: "secondary", visible: true },

  /* C. Projets masqués (textes conservés dans js/projets.js) */
  angular:    { category: "hidden",    visible: false }
};
