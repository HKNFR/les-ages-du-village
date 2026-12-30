# Les âges du village

Prototype d'un site sur l'histoire des communes de France et la mémoire de leurs morts et disparus.

- `index.html` : la page et sa mise en forme
- `app.js` : carte, recherche, époques, son, lecture des noms
- `gravure.js` : animation de l'illustration (ciel, vent, rivière, fumées, nuit)
- `decor.webp`, `moyenage.webp`, `monument.webp` : les trois illustrations, avec leurs calques `*masques.png` et `*lumieres.png`
- `photo.js` : relevé d'un monument aux morts à partir de photos
- `france.json` : contours et 8 685 communes

Les noms du recueillement sont fictifs. L'illustration ne représente pas un lieu réel.

Pour l'essayer sur son ordinateur : `python -m http.server`, puis ouvrir http://localhost:8000

## Sources

- Communes : [GeoNames](https://www.geonames.org/), licence CC BY 4.0
- Contours : [Natural Earth](https://www.naturalearthdata.com/), domaine public
- Polices : Cormorant Garamond et Source Sans 3, licence SIL Open Font

Site : https://hknfr.github.io/les-ages-du-village/
