/* Contenu des projets. La visibilité se règle dans js/projets.config.js.
   Champs vides : la rubrique ne s'affiche pas. Rien n'est inventé : compléter
   seulement avec des faits vérifiables. */
(function () {
  var ETOILE = '<svg class="etoile" viewBox="0 0 760 430" role="img" aria-label="Schéma en étoile de Distribexa : FactFacture au centre, reliée à DimClient, DimProduit, DimSite et DimTemps ; DimGeographie est reliée à DimClient et à DimSite"><g class="lien"><path d="M380 215L620 80M380 215L620 350M380 215L250 80M380 215L250 350M165 80L95 215M165 350L95 215"/></g><g class="dim"><rect x="150" y="50" width="170" height="60"/><rect x="535" y="50" width="170" height="60"/><rect x="150" y="320" width="170" height="60"/><rect x="535" y="320" width="170" height="60"/><rect x="20" y="185" width="170" height="60"/></g><rect class="fait" x="275" y="160" width="220" height="110"/><text x="235" y="86">DimClient</text><text x="620" y="86">DimProduit</text><text x="235" y="356">DimSite</text><text x="620" y="356">DimTemps</text><text x="105" y="221">DimGeographie</text><text class="tf" x="385" y="211">FactFacture</text><text class="tfs" x="385" y="236">8 mesures</text></svg>';

  window.PROJETS = {
    distribexa: {
      titre: "Distribexa", sousTitre: "Entrepôt de données et cube OLAP",
      nature: "Projet académique", annee: "2026", domaine: "BI", equipe: "",
      resume: "Modéliser les ventes d'un distributeur pour analyser leur rentabilité par produit, site, client et période.",
      visuel: { svg: ETOILE },
      techno: ["SQL Server", "SSAS", "Visual Studio (SSDT)", "Schéma en étoile"],
      contexte: "Un distributeur enregistre ses ventes facture par facture. Ces données existent, mais elles ne sont pas organisées pour l'analyse.",
      problematique: "Comment suivre les ventes et leur rentabilité sans se perdre dans les factures ?",
      objectifs: ["Organiser les données de facturation dans un modèle fait pour l'analyse.", "Croiser le chiffre d'affaires, la marge et les coûts selon plusieurs axes."],
      demarche: ["Au centre, la table de faits <strong>FactFacture</strong>.", "Autour, quatre dimensions : client, produit, site et temps. Une géographie est partagée entre les clients et les sites.", "Huit mesures : chiffre d'affaires, marge, remise, prix catalogue, quantité, coûts directs (matière et main-d'œuvre) et coût indirect.", "Un cube SSAS construit sur ce modèle pour croiser les axes."],
      contribution: "J'ai modélisé l'entrepôt en étoile et construit le cube OLAP.",
      resultats: "Le modèle répond à la question de départ : quel produit, sur quel site, pour quel client et à quelle période."
    },
    powerbi: {
      titre: "Tableau de bord des ventes", sousTitre: "Power BI",
      nature: "Travail de cours", annee: "2026", domaine: "BI",
      resume: "Rassembler les ventes de plusieurs boutiques dans une page de suivi unique, filtrable par date et par pays.",
      visuel: { src: "img/powerbi-dashboard.webp", w: 1160, h: 688, alt: "Page du rapport Power BI : quatre indicateurs, un tableau des produits, le chiffre d'affaires par pays et une matrice pays par catégorie" },
      techno: ["Power BI", "Power Query", "DAX"],
      contexte: "Chaque boutique a son propre fichier de ventes. Le travail porte sur Contoso, le jeu de données d'exemple de Microsoft.",
      problematique: "Où en sont les ventes, toutes boutiques réunies ?",
      objectifs: ["Réunir les fichiers de ventes dans un seul modèle.", "Donner les indicateurs clés dès le haut de la page.", "Permettre d'explorer par produit, par pays et par catégorie."],
      demarche: ["Import et fusion des fichiers de chaque boutique avec Power Query.", "Écriture des mesures en DAX, avec DIVIDE et CALCULATE.", "Quatre indicateurs en tête : chiffre d'affaires total, nombre de ventes, montant moyen d'une vente et nombre de produits vendus.", "Le chiffre d'affaires par produit et par pays, puis une matrice qui croise pays et catégorie.", "Deux filtres, la date et le pays, qui pilotent toute la page."],
      contribution: "J'ai préparé les données, écrit les mesures et construit la page de suivi.",
      resultats: "Un tableau de bord d'une page qui donne la situation d'ensemble, puis le détail.",
      limites: "Les données sont celles d'un jeu d'exemple. C'est un exercice, pas un outil utilisé par une entreprise.",
      captures: [{ src: "img/powerbi-dashboard.webp", w: 1160, h: 688, alt: "Tableau de bord Power BI complet", legende: "Le tableau de bord réalisé dans Power BI." }]
    },
    hackathon: {
      titre: "Dalila et Rafik", sousTitre: "Deux agents IA qui citent leurs sources",
      nature: "Hackathon Agentic, AFI", annee: "Nov. 2026", domaine: "IA", equipe: "Équipe de cinq",
      resume: "Répondre aux investisseurs et suivre les marchés publics sans jamais donner un chiffre qui ne vient pas d'une source vérifiée.",
      visuel: { src: "img/rafik-sources.webp", w: 850, h: 700, alt: "Rafik cite les articles du décret 2014-1039 et signale qu'une instruction suspecte a été retirée d'un document" },
      techno: ["Python", "FastAPI", "PostgreSQL, pgvector", "Ollama (qwen2.5)", "bge-m3", "Pydantic", "pytest"],
      contexte: "Un hackathon organisé avec l'AFI, l'IHEC et ESPRIT, sur quelques jours. L'équipe a livré deux agents : Dalila guide les investisseurs vers les zones, les lots et les services ; Rafik accompagne en interne le suivi des marchés publics.",
      problematique: "Comment faire répondre un modèle de langage sans qu'il invente un chiffre ou un article de loi ?",
      objectifs: ["Répondre dans la langue de la question, dialecte tunisien et arabizi compris.", "Relier chaque nombre et chaque article à une source.", "Faire tourner l'ensemble en local."],
      demarche: ["Des outils interrogent la base : chercher des zones, lister des lots, décrire un service, donner un contact.", "La plupart des questions se décident sans le modèle de langage : des règles, puis un routeur sémantique (bge-m3). Le modèle n'intervient qu'en dernier recours.", "Chaque nombre de la réponse est comparé aux résultats des outils. S'il n'en vient pas, il ne passe pas.", "Côté Rafik, les réponses juridiques s'appuient sur les 194 articles du décret des marchés publics. Attribuer, signer ou payer : ces demandes sont refusées par le code.", "Une instruction cachée dans un document est retirée avant lecture, puis signalée."],
      contribution: "J'ai pris en charge Dalila : l'API FastAPI, les outils qui interrogent la base et les garde-fous. J'ai ensuite fusionné sa branche avec celle de Rafik, et repris dans Dalila ses garde-fous, son glossaire tunisien et sa recherche hybride. Les services vocaux viennent de l'équipe.",
      resultats: "Sur 40 questions difficiles, Dalila choisit 40 fois le bon outil et ne donne aucun nombre sans source. La recherche documentaire passe d'un MRR (qualité du classement des résultats) de 0,70 à 0,82. Rafik réussit ses 53 tests et ses 14 scénarios.",
      limites: "Ces mesures portent sur nos propres questions de test. Quand le modèle local ne répond pas à temps, Dalila oriente vers un conseiller au lieu de deviner.",
      captures: [{ src: "img/rafik-sources.webp", w: 850, h: 700, alt: "Réponse de Rafik avec les articles du décret cités", legende: "Rafik cite les articles du décret et signale qu'une instruction suspecte a été retirée d'un document." }],
      simulation: true,
      liens: [["Code sur GitHub", "https://github.com/maramokbi/AFI-Agentic-AI-Hackathon"]]
    },
    incluvia: {
      titre: "Incluvia", sousTitre: "La carte des lieux accessibles en Tunisie",
      nature: "Hackathon Dauphine × EY", annee: "Déc. 2026", domaine: "Web", equipe: "Projet d'équipe",
      resume: "Aider une personne en situation de handicap à savoir, avant de partir, si un lieu lui convient.",
      visuel: { src: "img/incluvia-carte.webp", w: 1600, h: 950, alt: "Application Incluvia : la liste des lieux avec leur niveau d'accessibilité et la carte de la Tunisie" },
      techno: ["React", "TypeScript", "MapLibre", "Tailwind CSS", "Vite, PWA"],
      contexte: "Un hackathon organisé par Dauphine en collaboration avec EY. Incluvia note des lieux après une visite sur place, pour trois besoins : la mobilité, la vue et l'audition.",
      problematique: "Un lieu peut être bien noté et cacher un escalier à l'entrée. Comment donner une information fiable pour chaque besoin ?",
      objectifs: ["Montrer les lieux et leur score sur une carte, avec une liste équivalente.", "Rendre l'application utilisable en français, en arabe et en anglais.", "Laisser les visiteurs donner leur avis."],
      demarche: ["Une carte qui regroupe les marqueurs trop proches, et une vue en liste avec les mêmes lieux.", "Une fiche par lieu, avec un avis possible : étoiles, commentaire et photo.", "Une interface en trois langues, avec l'affichage de droite à gauche pour l'arabe.", "Un assistant à qui l'on parle ou écrit, et dont la réponse agit sur la carte.", "Une application installable, qui prévient quand la connexion est coupée."],
      contribution: "Je me suis occupée de l'application utilisateur, de la carte, des traductions et de l'écran de l'assistant. La base de données, l'IA et les espaces d'administration viennent du reste de l'équipe.",
      resultats: "Une application de démonstration qui réunit la carte, les fiches, les avis et l'assistant.",
      limites: "C'est une démonstration : les lieux et les scores affichés sont fictifs.",
      captures: [{ src: "img/incluvia-carte.webp", w: 1600, h: 950, alt: "Écran principal d'Incluvia", legende: "L'écran principal, avec les données d'exemple." }],
      liens: [["Voir le site", "https://incluvia.pages.dev"], ["Code sur GitHub", "https://github.com/AzizGh69/incluvia"]]
    },

    mcshop: {
      titre: "M & C Shop", sousTitre: "Boutique mobile et assistante d'achat",
      nature: "Projet de développement mobile", annee: "Déc. 2026", domaine: "Mobile", equipe: "En binôme",
      resume: "Trouver un cadeau « pour ma mère, à moins de 150 dinars » en écrivant simplement cette phrase.",
      visuel: { src: "img/mc-shop.webp", w: 1527, h: 1015, alt: "Trois écrans de M & C Shop : l'accueil, l'assistante MC qui propose des cadeaux et la fiche d'un produit" },
      techno: ["Flutter", "Dart", "Provider", "API REST", "shared_preferences"],
      contexte: "Une boutique mobile développée avec Flutter pour le cours de développement mobile. On y cherche un produit, on se fait conseiller, on commande et on suit sa livraison.",
      problematique: "Comment aider quelqu'un qui sait à qui il veut offrir et combien il veut dépenser, mais pas quoi acheter ?",
      objectifs: ["Proposer un parcours complet, du catalogue au suivi de commande.", "Comprendre une demande écrite en langage courant.", "Rester utilisable sans connexion."],
      demarche: ["L'assistante MC fonctionne avec des règles, sans modèle de langage : nettoyer la phrase, tolérer une faute de frappe (distance de Levenshtein), lire le budget, comprendre pour qui, filtrer le catalogue, puis répondre.", "Le catalogue mélange nos produits et ceux d'une API publique. Sans internet, l'application affiche les produits locaux et le signale.", "Le panier, les favoris et les commandes sont gardés sur le téléphone.", "Une commande recopie le prix payé : elle reste juste même si le catalogue change.", "L'interface existe en français et en anglais, avec une commande vocale."],
      contribution: "Projet mené à deux. J'ai notamment développé la liste des produits, le panier, les favoris, la recherche, les filtres et le design de l'application.",
      resultats: "Une application qui couvre tout le parcours : chercher, se faire conseiller, commander et suivre sa commande.",
      limites: "Il n'y a ni serveur ni espace administrateur : une commande n'existe que sur le téléphone qui l'a passée. Hors de ses règles, MC répond qu'elle n'a pas compris.",
      captures: [{ src: "img/mc-shop.webp", w: 1527, h: 1015, alt: "Accueil, assistante MC et fiche produit", legende: "L'accueil, l'assistante MC et une fiche produit." }],
      liens: [["Code sur GitHub", "https://github.com/Mariembarhoumi20050/minishop"]]
    },

    stata: {
      titre: "Les déterminants d'un salaire", sousTitre: "Étude économétrique sous Stata",
      nature: "Travail de cours", annee: "2026", domaine: "Data",
      resume: "500 salariés, sept variables et une régression linéaire pour comprendre ce qui fait varier le salaire.",
      techno: ["Stata", "Statistiques descriptives", "Régression linéaire"],
      contexte: "Un travail d'économétrie sur 500 salariés et sept variables, dont l'âge, l'éducation, l'expérience, le genre, le diplôme et le secteur.",
      problematique: "Qu'est-ce qui fait vraiment varier le salaire ?",
      demarche: ["Décrire chaque variable : moyenne, médiane, asymétrie, aplatissement, fréquences par genre et par secteur.", "Repérer les valeurs manquantes dès le chargement : il y en a trois.", "Montrer : histogramme des salaires, boîtes à moustaches par secteur, nuage salaire et éducation.", "Estimer la régression et interpréter ses résultats dans un rapport."],
      contribution: "J'ai mené l'analyse et rédigé le rapport.",
      resultats: "Un modèle de régression estimé sur 497 observations, commenté dans un rapport rédigé.",
      limites: "Les trois observations incomplètes sont exclues de la régression.",
      captures: [{ src: "img/stata-salaire-education.webp", w: 1400, h: 840, alt: "Nuage de points : salaire selon les années d'études, avec une droite ajustée légèrement croissante", legende: "Le salaire selon les années d'études, graphique produit sous Stata." }]
    },
    superstore: {
      titre: "Superstore", sousTitre: "Tableau de bord de ventes avec Streamlit",
      nature: "Travail de cours", annee: "Mai 2025", domaine: "Data", equipe: "Équipe de trois",
      resume: "Nettoyer environ 10 000 transactions avec Pandas et les explorer dans une application interactive.",
      techno: ["Python", "Pandas", "Streamlit", "Plotly"],
      contexte: "Le jeu de données Superstore contient environ 10 000 transactions, de 2014 à 2017.",
      problematique: "Comment suivre l'activité par période, par région et par catégorie ?",
      demarche: ["Nettoyage avec Pandas : lignes incomplètes retirées, dates converties, marge calculée pour chaque vente.", "Sept indicateurs : ventes totales, croissance, commandes uniques, clients uniques, récurrence, marge et produit vedette.", "Graphiques interactifs avec Plotly et filtres dans un panneau latéral."],
      contribution: "Projet construit à trois, du nettoyage à l'application.",
      resultats: "Une application où les indicateurs se mettent à jour selon les filtres.",
      limites: "Les données sont fictives et anciennes. C'est un exercice, pas un outil de production."
    },
    cardiaque: {
      titre: "Prédiction du risque cardiaque", sousTitre: "Arbre de décision avec scikit-learn",
      nature: "Projet académique", annee: "2025", domaine: "Data", equipe: "En binôme",
      resume: "Entraîner un modèle volontairement simple, qu'on peut lire et expliquer, sur 13 indicateurs cliniques.",
      techno: ["Python", "scikit-learn", "Pandas", "Matplotlib", "Tkinter"],
      contexte: "Le jeu de données UCI Heart Disease (Cleveland) décrit des patients avec treize indicateurs cliniques.",
      problematique: "Peut-on estimer un risque cardiaque à partir de ces indicateurs, avec un modèle explicable ?",
      demarche: ["Préparation des données avec Pandas, dont 30 % gardées pour tester le modèle.", "Un arbre limité à quatre niveaux, pour rester lisible.", "Une application de bureau à trois onglets : entraîner, prédire pour un patient, visualiser l'arbre."],
      contribution: "Projet réalisé à deux, du modèle à l'application.",
      resultats: "Une application qui entraîne le modèle, donne une prédiction et montre l'arbre qui y mène.",
      limites: "C'est un exercice d'apprentissage, pas un outil médical."
    },
    eventhub: {
      titre: "IHEC EventHub", sousTitre: "API pour les clubs et les événements",
      nature: "Projet académique", annee: "2026", domaine: "Web",
      resume: "Une API REST de 29 points d'accès pour gérer les clubs, les événements et les inscriptions d'une école.",
      techno: ["Java 17", "Spring Boot 3", "Spring Data JPA", "MySQL", "OpenAPI"],
      contexte: "Les clubs publient leurs événements, les étudiants s'inscrivent et l'administration garde une vue d'ensemble.",
      problematique: "Comment gérer trois profils et des règles d'inscription dans une même application ?",
      demarche: ["Une API en couches : contrôleurs, services, repositories et entités JPA.", "Trois profils modélisés par héritage sur une seule table : administrateur, responsable de club et étudiant.", "Des règles métier : pas d'inscription à un événement complet ou annulé.", "Une documentation Swagger pour tester toute l'API."],
      contribution: "Je me suis occupée du back-end.",
      resultats: "Une API de 29 points d'accès, à laquelle sont branchés les tableaux de bord des trois profils."
    },
    serviny: {
      titre: "Serviny", sousTitre: "Services à domicile, avec mode vocal",
      nature: "Projet d'équipe", annee: "2026", domaine: "Mobile", equipe: "Équipe",
      resume: "Une application mobile trilingue, prix du meilleur projet en entrepreneuriat à l'IHEC en mai 2026.",
      techno: ["Flutter", "Dart", "speech_to_text", "flutter_tts", "geolocator"],
      contexte: "Serviny met en relation des particuliers et des prestataires de services à domicile. Le projet a reçu le prix du meilleur projet en entrepreneuriat, à un événement des étudiants de 2<sup>e</sup> année de l'IHEC.",
      problematique: "Comment rendre la réservation d'un service simple, même sans écrire ?",
      demarche: ["Un mode vocal : on dit le service cherché, l'application écoute, comprend et répond à voix haute.", "Un parcours complet : choix du service, du prestataire, de la date, puis messagerie.", "Un espace prestataire : demandes en attente, historique et revenus.", "Une interface en français, en anglais et en arabe."],
      contribution: "J'ai réalisé le mode vocal et repensé l'accueil, l'arrivée dans l'application, la sélection de service et les paramètres.",
      resultats: "Une application d'une quarantaine d'écrans et de modules.",
      limites: "Nous sommes partis d'un gabarit d'interface open source, que nous avons fait grandir.",
      liens: [["Code sur GitHub", "https://github.com/Mariembarhoumi20050/appServicy"]]
    },

    /* ---------- Projets masqués : textes conservés ---------- */
    angular: {
      titre: "Deux applications Angular", sousTitre: "Films et showroom automobile",
      nature: "Travail d'apprentissage", annee: "2026", domaine: "Web",
      resume: "MovieApp, qui interroge l'API de TMDB, et un showroom automobile avec recherche.",
      techno: ["Angular", "TypeScript", "API TMDB", "GitHub Pages"],
      demarche: ["MovieApp : recherche de films, fiche et liste d'envies, avec trois routes.", "Showroom : barre de recherche et fiche détaillée de chaque voiture.", "Au programme : composants, interfaces TypeScript et dialogue entre composant parent et enfant."],
      liens: [["Voir MovieApp", "https://mariembarhoumi20050.github.io/movie-app/"], ["Code du showroom", "https://github.com/Mariembarhoumi20050/showroomauto"]]
    }
  };

  /* Renvoie les projets visibles d'une catégorie, dans l'ordre de la configuration */
  window.projetsDe = function (categorie) {
    var cfg = window.PROJETS_CONFIG;
    return Object.keys(cfg).filter(function (id) {
      var c = cfg[id];
      return window.PROJETS[id] && c.visible && c.category !== 'hidden' && (!categorie || c.category === categorie);
    }).map(function (id) { return Object.assign({ id: id }, window.PROJETS[id]); });
  };
})();
