# Portfolio de Mariem Barhoumi

Portfolio d'une étudiante en 3e année de Business Intelligence à l'IHEC Carthage, à la recherche d'un stage de PFE en Data / BI.

**Site en ligne :** <https://mariembarhoumi20050.github.io/portfolio/>

## Aperçu

Une seule page, en français, avec quatre sections : compétences, projets, parcours et contact.

- Trois projets phares en tête de liste : l'entrepôt de données Distribexa, un tableau de bord Power BI et le hackathon IA de l'AFI (agents Dalila et Rafik).
- Recherche et filtres dans les projets, détail de chaque projet repliable.
- Simulation interactive des deux agents du hackathon.
- Thème clair ou sombre, menu mobile, navigation complète au clavier.

## Stack

HTML, CSS et JavaScript, sans framework ni dépendance. Les polices (Fraunces, Inter, JetBrains Mono) viennent de Google Fonts.

```
index.html        la page
css/style.css     les styles, thèmes clair et sombre
js/main.js        les interactions
img/              photo de profil et captures d'écran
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

## Fichiers à fournir

Ces fichiers sont référencés par la page et restent à déposer :

| Fichier | Rôle |
|---|---|
| `cv-mariem-barhoumi.pdf` | bouton « Télécharger mon CV » |
| `img/profil.jpg` | photo de profil (carrée, 448 × 448 px au moins) |
| `img/powerbi-dashboard.png` | capture du tableau de bord Power BI (1280 × 720 px) |
| `og.png` | image d'aperçu pour les partages (1200 × 630 px) |
