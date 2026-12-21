# Portfolio de Mariem Barhoumi

Portfolio d'une étudiante en 3e année de Business Intelligence à l'IHEC Carthage, à la recherche d'un stage de PFE en Data / BI.

**Site en ligne :** <https://mariembarhoumi20050.github.io/portfolio/>

## Aperçu

Une seule page, en français : à propos, compétences, projets, parcours et contact.

- Projets phares présentés en études de cas (problème, approche, résultat) : l'entrepôt de données Distribexa, un tableau de bord Power BI et le hackathon IA de l'AFI (agents Dalila et Rafik).
- Recherche et filtres dans les projets, détail de chaque projet repliable.
- Simulation interactive des deux agents du hackathon.
- Thème clair ou sombre, menu mobile, navigation complète au clavier.

## Stack

HTML, CSS et JavaScript, sans framework ni dépendance. Les polices (Cormorant Garamond et Manrope, licence OFL) sont hébergées dans `fonts/`.

```
index.html        la page
css/style.css     les styles, thèmes clair et sombre
js/main.js        les interactions
fonts/            les polices et leurs licences
img/              photo de profil et captures d'écran
og.png            image d'aperçu pour les partages
cv-mariem-barhoumi.pdf
```

## Lancer en local

Le site est statique : il suffit d'un petit serveur de fichiers.

```bash
git clone https://github.com/Mariembarhoumi20050/portfolio.git
cd portfolio
python -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.

## Publication

Le site est servi par GitHub Pages depuis la branche `gh-pages`, tenue identique à `main`.

```bash
git push origin main
git push origin main:gh-pages
```
