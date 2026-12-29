# Mémoire de nos villages

Prototype d'un site sur l'histoire des communes de France et la mémoire de leurs morts et disparus.

- `index.html` : la page et sa mise en forme
- `app.js` : carte, recherche, époques, son, lecture des noms
- `monde.js` : le paysage animé en 3D
- `photo.js` : relevé d'un monument aux morts à partir de photos
- `france.json` : contours et 8 685 communes

Les noms du recueillement sont fictifs. Les paysages sont générés et ne reconstituent pas les lieux.

Pour l'essayer sur son ordinateur : `python -m http.server`, puis ouvrir http://localhost:8000

## Sources

- Communes : [GeoNames](https://www.geonames.org/), licence CC BY 4.0
- Contours : [Natural Earth](https://www.naturalearthdata.com/), domaine public
- 3D : [three.js](https://threejs.org/), licence MIT
