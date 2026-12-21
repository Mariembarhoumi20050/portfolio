# Portfolio de Mariem Barhoumi

Portfolio d'une étudiante en 3e année de Business Intelligence à l'IHEC Carthage, à la recherche d'un stage de PFE en Data / BI.

**Site en ligne :** https://mariembarhoumi20050.github.io/portfolio/

## Afficher ou masquer un projet

Tout se règle dans un seul fichier : `js/projets.config.js`.

```js
distribexa: { category: "featured", visible: true },
```

- `category` : `"featured"` (page d'accueil), `"secondary"` (autres travaux) ou `"hidden"` (masqué).
- `visible: false` masque le projet dans tous les cas.
- L'ordre des lignes est l'ordre d'affichage.

Les textes des projets sont dans `js/projets.js`.

## Fichiers

```
index.html               l'accueil
projet.html              le modèle d'étude de cas (projet.html?id=distribexa)
css/style.css            le système de design, clair et sombre
js/projets.config.js     la visibilité des projets
js/projets.js            le contenu des projets
js/accueil.js            les cartes et la liste
js/projet.js             la page d'un projet
js/simulation.js         la simulation de Dalila et Rafik
js/main.js               menu, thème, copie de l'e-mail, progression
fonts/                   Familjen Grotesk et DM Sans, licence OFL
```

HTML, CSS et JavaScript, sans framework ni dépendance.

## Lancer en local

```
python -m http.server 8000
```

## Publication

GitHub Pages sert la branche `gh-pages`, tenue identique à `main`.

```
git push origin main
git push origin main:gh-pages
```
