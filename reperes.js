// Les dates propres à chaque village. y : année ; s : décor d'évocation ; src : d'où vient l'information.
// Un village qui a ses dates ne garde des dates communes que le mémorial (1920, 1946), aujourd'hui, et celles de plus. plus : ce qui s'est passé ici à une date commune à tous (clé : numéro de l'époque).
const CITEM = 'Évocation : scène imaginée par ordinateur, la Cité d\'après une photo de DimiTalen, 2015. ';
const CITE = 'Évocation : dessin fait par ordinateur d\'après une photo de DimiTalen, 2015. '; // scène propre à Carcassonne, photo CC0 de Wikimedia Commons
export const REPERES = {
  '11259': { L: [
    { y: 934, s: 0, titre: 'Le village est en bas, au Baux', recit: 'Le premier village connu serait en bas, sous une immense voûte de roche, au-dessus de la Rougeanne. Le comte de Carcassonne donne ces terres et leur église à l\'abbaye de Montolieu.', src: 'Site de la commune, d\'après l\'archéologue Marie-Élise Gardel', url: 'https://www.moussoulens.fr/le-baux/' },
    { y: 1175, s: 0, titre: 'Le village monte sur la hauteur', recit: 'Roger, vicomte de Carcassonne, permet aux habitants de déplacer leur village sur une hauteur et d\'y bâtir une forteresse. Les textes consultés ne disent pas pourquoi. Sans doute pour mieux se protéger, mais cela reste à confirmer.', src: 'Site du château de Moussoulens', url: 'https://chateau-de-moussoulens.com/histoire/' },
    { y: 1355, s: 0, titre: 'Le Prince Noir brûle le château', recit: 'Début novembre, pendant la guerre de Cent Ans, l\'armée du Prince Noir marche vers Carcassonne. Selon le site du château, elle le pille et l\'incendie. Il sera reconstruit. Un document d\'époque reste à trouver.', src: 'Site du château de Moussoulens', url: 'https://chateau-de-moussoulens.com/histoire/' },
    { y: 1592, s: 0, titre: 'Le château change de famille', recit: 'Le 10 octobre, Catherine de Voisins, dame de Moussoulens, épouse François de Saint-Jean. Par ce mariage, le château quitte les Voisins, qui le tenaient depuis 1296. Les Saint-Jean le garderont jusqu\'en 1705.', src: 'Généalogie des Voisins et site du château de Moussoulens', url: 'https://chateau-de-moussoulens.com/histoire/' },
    { y: 1874, s: 10, titre: 'Des milliers de soldats au village', recit: 'Après la défaite de 1870, l\'armée s\'entraîne en grand. À l\'automne, environ 6 000 hommes viennent ici, dans un village d\'environ 500 habitants. La commune prête 85 hectares et réclame un pont : une crue de la Rougeanne avait emporté l\'ancien.', src: 'Bernard Faine, site de la commune', url: 'https://www.moussoulens.fr/camp/' },
  ], plus: {
    4: { recit: 'Des officiers allemands logent au château et chez l\'habitant. En août, des avions alliés bombardent les convois sur la route nationale. Des habitants s\'abritent sous la roche du Baux.', src: 'souvenirs d\'habitants recueillis en 2017, site de la commune', url: 'https://www.moussoulens.fr/ete-1944-souvenirs/' },
    5: { recit: 'Au bord de la Rougeanne pousse un Zelkova, « l\'arbre de cent ans ». On raconte qu\'un soldat de Napoléon en a rapporté la graine de Russie. Rien ne le prouve.', src: 'Grand Carcassonne Tourisme', url: 'https://rando-admin.grand-carcassonne-tourisme.fr/api/fr/touristiccontents/474374/le-zelkova-de-moussoulens.pdf' },
  } },
  // Montolieu
  '11253': { L: [
    { y: 1146, s: 0, titre: 'Le village prend son nom', recit: 'Né près d\'une abbaye fondée vers 800 sur la terre de Valséguier, le village prend le nom de « Monte-Oulieu », devenu Montolieu. Les textes consultés ne disent pas pourquoi.', src: 'Montolieu Village du livre, histoire du village', url: 'https://www.montolieu-livre.fr/en/?p=3585' },
    { y: 1734, s: 10, titre: 'La fabrique de draps devient royale', recit: 'Le 12 janvier, Louis XV fait de la fabrique une manufacture royale. L\'eau très pure de la Dure convient au travail de la laine. Les draps se vendent jusqu\'au Levant. En 1812, 257 ouvriers y travaillent.', src: 'Ministère de la Culture et Montolieu Village du livre', url: 'https://pop.culture.gouv.fr/notice/merimee/PA11000030' },
    { y: 1790, s: 10, titre: 'Les moines s\'en vont', recit: 'Le 25 mai, pendant la Révolution, les moines doivent quitter l\'abbaye autour de laquelle le village a grandi. Leur église sera démolie.', src: 'Montolieu Village du livre, histoire du village', url: 'https://www.montolieu-livre.fr/en/?p=3585' },
    { y: 1939, s: 6, titre: 'Des réfugiés d\'Espagne à la manufacture', recit: 'Des Espagnols fuient leur pays, où l\'armée de Franco gagne la guerre civile. De février à septembre, environ 400 d\'entre eux sont logés dans l\'ancienne manufacture royale, devenue un camp.', src: 'Montolieu Village du livre, la manufacture royale', url: 'https://www.montolieu-livre.fr/en/?p=3590' },
    { y: 1990, s: 5, titre: 'Le village du livre', recit: 'Michel Braibant, relieur à Carcassonne, veut garder vivants les métiers du livre. Il lance ici un village du livre. Un musée ouvre en 1991, et des libraires s\'installent.', src: 'Montolieu Village du livre, histoire de l\'association', url: 'https://montolieu-livre.fr/en/?p=4225' },
  ] },
  // Pezens
  '11288': { L: [
    { y: 1355, s: 0, titre: 'Le Prince Noir détruit le château', recit: 'À la mi-novembre, pendant la guerre de Cent Ans, l\'armée du Prince Noir repasse par ici après avoir ravagé le pays jusqu\'à Narbonne. Le château, cité dès 1253, est démoli, puis reconstruit. Il n\'en reste que des pierres reprises dans des maisons.', src: 'Société d\'études scientifiques de l\'Aude', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3525' },
    { y: 1831, s: 10, titre: 'Voisins redevient Pezens', recit: 'Le village portait aussi le nom de Voisins, celui de ses anciens seigneurs. La Révolution lui rend celui de Pezens, mais Voisins revient ensuite. En 1831, Pezens l\'emporte pour de bon.', src: 'Geneawiki, histoire administrative', url: 'https://fr.geneawiki.com/wiki/11288_-_Pezens' },
    { y: 1861, s: 6, titre: 'Un château neuf à Pech Redon', recit: 'Le cadastre enregistre un château neuf à la place d\'une ferme. Son propriétaire, d\'une famille de banquiers, voit très grand, mais il meurt en 1863. Le château est vendu en 1882, encore inachevé.', src: 'Ministère de la Culture, notice du château', url: 'https://www.culture.gouv.fr/Media/Medias-creation-rapide/Notice-detaillee-et-illustree-a-telecharger11' },
    { y: 1938, s: 6, titre: 'Les vignerons ouvrent leur cave', recit: 'Une cave coopérative est fondée. En 1954, elle réunit 100 vignerons et produit plus de 12 000 hectolitres de vin. Elle ne sert plus aujourd\'hui.', src: 'Le site Caves coopératives', url: 'https://www.cavescooperatives.fr/article-23528186.html' },
  ] },
  // Alzonne
  '11009': { L: [
    { y: 1355, s: 0, titre: 'Le Prince Noir brûle l\'église', recit: 'Début novembre, pendant la guerre de Cent Ans, l\'armée du Prince Noir marche vers Carcassonne. Elle passe par Alzonne, et l\'église est brûlée.', src: 'Site de la commune', url: 'https://www.alzonne.fr/mon-village/histoire-et-patrimoine/' },
    { y: 1681, s: 10, titre: 'Le canal ouvre', recit: 'Après quatorze ans de travaux faits à la main, le Canal royal du Languedoc est inauguré. Il passe tout près du village. On l\'appelle aujourd\'hui le canal du Midi.', src: 'Site de la commune', url: 'https://www.alzonne.fr/mon-village/histoire-et-patrimoine/' },
    { y: 1784, s: 10, titre: 'Coups de feu sur le chemin', recit: 'Le 30 janvier, une vingtaine d\'hommes armés, le visage noirci, attaquent un huissier et deux cavaliers. Ils veulent libérer l\'aubergiste d\'Alzonne, qui vient d\'être arrêté. L\'huissier le relâche et s\'enfuit sous les tirs.', src: 'Base HiSCoD, d\'après l\'historien Jean Nicolas et les Archives de l\'Aude', url: 'https://www.unicaen.fr/hiscod/hiscod/fr/france/conflits_sociaux75.xml/ead/HISCOD_06622fr.pdf' },
    { y: 1857, s: 6, titre: 'Le train arrive, un peu trop loin', recit: 'La ligne de Toulouse à Sète est inaugurée. Deux ans plus tôt, le conseil municipal avait protesté : la gare serait trop loin du bourg, et les chemins trop mauvais. Elle a été démolie au début des années 1970.', src: 'Site de la commune', url: 'https://www.alzonne.fr/mon-village/histoire-et-patrimoine/' },
    { y: 1913, s: 6, titre: 'La foule attend des apparitions', recit: 'Des enfants disent avoir vu la Vierge et Jeanne d\'Arc au bord du Fresquel. Rien ne prouve ces visions. Mais la foule est bien venue : une carte postale de l\'époque la montre sur la rive, en train d\'attendre.', src: 'Archives de la Haute-Garonne, carte postale Labouche, vers 1913', url: 'https://archives.haute-garonne.fr/ark:/44805/vtabfafc6392d0453c7' },
  ] },
  // Cuxac-Cabardès
  '11115': { L: [
    { y: 828, s: 0, titre: 'Sainte-Cécile, près de la Dure', recit: 'Un texte cite une petite communauté religieuse, Sainte-Cécile. C\'est la plus ancienne trace du lieu trouvée à ce jour. Le nom de Cuxac n\'apparaît qu\'ensuite. L\'église actuelle date surtout du XIVe siècle.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://monumentum.fr/monument-historique/pa00102669/cuxac-cabardes-eglise-sainte-cecile' },
    { y: 1711, s: 10, titre: 'On tisse pour le grand commerce', recit: 'Guillaume Castanier crée ici une manufacture de draps fins, car celle de Carcassonne ne suffit plus. Une autre source la fait naître dès 1680. La même année, selon le site de la commune, le château fort est démoli.', src: 'La manufacture royale de Carcassonne, collection Duo, ministère de la Culture', url: 'https://carcassonne.fr/sites/default/files/fichierattache/duo_manufacture_royale_web.pdf' },
    { y: 1783, s: 10, titre: 'La manufacture ne s\'en remet pas', recit: 'Une crise ruine les deux tiers des fabricants de draps. De toutes les manufactures royales de la région, celle de Cuxac est la seule à ne pas survivre.', src: 'La manufacture royale de Carcassonne, collection Duo, ministère de la Culture', url: 'https://carcassonne.fr/sites/default/files/fichierattache/duo_manufacture_royale_web.pdf' },
  ] },
  // Saissac
  '11367': { L: [
    { y: 960, s: 0, titre: 'Un château au-dessus du ravin', recit: 'L\'évêque de Toulouse cède le château au comte de Carcassonne. La plus vieille tour daterait de cette époque, entre 960 et 1020.', src: 'Ministère de la Culture et guide de visite du château', url: 'https://cdt11.media.tourinsoft.eu/upload/guide-de-visite-saissac-fr.pdf' },
    { y: 1209, s: 0, titre: 'Le château tombe sans combat', recit: 'Le seigneur, Bertrand de Saissac, protégeait les cathares. Quand la croisade arrive, le château est pris sans bataille et donné à un compagnon de Simon de Montfort. Vers 1250, les nouveaux seigneurs regroupent les habitants plus haut, là où est le village.', src: 'Guide de visite du château de Saissac', url: 'https://cdt11.media.tourinsoft.eu/upload/guide-de-visite-saissac-fr.pdf' },
    { y: 1728, s: 10, titre: 'Un village de drapiers', recit: 'Saissac compte 75 métiers à tisser et plus de 23 fabricants. L\'eau des ruisseaux fait tourner les moulins, et le village est connu pour un drap noir appelé « aile de Gorp ».', src: 'Baron Trouvé, 1818, cité par Wikipédia', url: 'https://fr.wikipedia.org/wiki/Saissac' },
    { y: 1905, s: 6, titre: 'Le petit train monte au village', recit: 'Le 10 mai, le premier tramway arrive à Saissac. La ligne relie le village à Bram, dans la plaine. La gare fermera en 1932.', src: 'Roger Farnworth, Tramways de l\'Aude', url: 'https://rogerfarnworth.com/2018/09/06/tramways-de-laude-fanjeaux-to-st-denis/' },
  ] },
  // Lagrasse
  '11185': { L: [
    { y: 779, s: 0, titre: 'Une abbaye au bord de l\'Orbieu', recit: 'Une charte de Charlemagne confirme l\'abbaye, menée par l\'abbé Nimphridius. Le monastère existait donc déjà. Qu\'il ait été fondé par Charlemagne lui-même est une légende du XIIIe siècle.', src: 'Guide de visite de l\'abbaye de Lagrasse', url: 'https://cdt11.media.tourinsoft.eu/upload/Abbaye-Lagrasse-Francais-1-.pdf' },
    { y: 1315, s: 0, titre: 'Le marché entre dans le bourg', recit: 'Le marché se tenait hors des murs. On le ramène à l\'intérieur, et on bâtit pour lui la halle, toujours debout sur ses piliers de pierre.', src: 'Guide de visite de l\'abbaye de Lagrasse', url: 'https://cdt11.media.tourinsoft.eu/upload/Abbaye-Lagrasse-Francais-1-.pdf' },
    { y: 1359, s: 0, titre: 'On relève les remparts', recit: 'Onze ans après la grande peste, la guerre de Cent Ans menace. Les fossés étaient devenus des jardins. Le sénéchal de Carcassonne ordonne de remettre le bourg en état de se défendre.', src: 'Ministère de la Culture et guide de l\'abbaye', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102725' },
    { y: 1796, s: 10, titre: 'L\'abbaye est coupée en deux', recit: 'La Révolution a dispersé la dizaine de moines qui restaient. L\'abbaye est vendue aux enchères en deux lots. Ce partage se voit encore aujourd\'hui.', src: 'Guide de visite de l\'abbaye de Lagrasse', url: 'https://cdt11.media.tourinsoft.eu/upload/Abbaye-Lagrasse-Francais-1-.pdf' },
  ] },
  // Lastours
  '11194': { L: [
    { y: 1063, s: 0, titre: 'Des châteaux sur la crête', recit: 'Un texte cite déjà plusieurs châteaux à Cabaret, l\'ancien nom du lieu. Ses seigneurs s\'enrichissent avec les mines de fer, et un village s\'étend au pied des tours.', src: 'Ministère de la Culture, notice des châteaux', url: 'https://www.culture.gouv.fr/Media/medias-creation-rapide/telecharger-la-notice-detaillee-et-illustree3' },
    { y: 1209, s: 0, titre: 'Cabaret tient tête à la croisade', recit: 'Les seigneurs de Cabaret accueillent les cathares. Simon de Montfort attaque, sans succès. Le seigneur ne se soumet qu\'en 1211.', src: 'Forteresses royales du Languedoc', url: 'https://forteressesroyalesdulanguedoc.fr/decouvrir/les-forteresses/lastours/' },
    { y: 1229, s: 0, titre: 'Le roi prend Cabaret', recit: 'Les seigneurs avaient repris leurs terres en 1223. Après trois ans de résistance à l\'armée du roi, ils se soumettent. Des soldats du roi s\'installent.', src: 'Forteresses royales du Languedoc', url: 'https://forteressesroyalesdulanguedoc.fr/decouvrir/les-forteresses/lastours/' },
    { y: 1240, s: 0, titre: 'Le village est rasé', recit: 'Après la révolte de Raymond Trencavel, le roi fait détruire Cabaret et son village. De nouvelles tours royales se dressent sur la crête. Les habitants sont déplacés de l\'autre côté de l\'Orbiel, là où est le village actuel.', src: 'Forteresses royales du Languedoc', url: 'https://forteressesroyalesdulanguedoc.fr/decouvrir/les-forteresses/lastours/' },
    { y: 1930, s: 6, titre: 'L\'Orbiel emporte tout', recit: 'Une crue terrible ravage la vallée, des Martys à Conques. Elle détruit des ponts, des maisons et l\'usine de draps, qui sera rebâtie. Sa cheminée est encore là. En 1931, le village compte 687 habitants, son record.', src: 'Guide de visite des châteaux de Lastours ; Insee pour la population', url: 'https://cdt11.media.tourinsoft.eu/upload/guide-de-visite-lastours-fr.pdf' },
    { y: 2026, s: 5, titre: 'Lastours au patrimoine mondial', recit: 'Le 26 juillet, l\'Unesco inscrit huit forteresses royales du Languedoc au patrimoine mondial. Les châteaux de Lastours en font partie, avec les remparts de Carcassonne.', src: 'Forteresses royales du Languedoc', url: 'https://forteressesroyalesdulanguedoc.fr/lunesco-inscrit-les-forteresses-royales-du-languedoc-sur-la-liste-du-patrimoine-mondial/' },
  ] },
  // Caunes-Minervois
  '11081': { L: [
    { y: 791, s: 0, titre: 'Le village est donné à l\'abbaye', recit: 'Le comte Milon donne Caunes à l\'abbaye et en fixe les limites. Elle en restera le seigneur pendant des siècles. Selon les sources, l\'abbaye a été fondée vers 780 ou vers 791.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1687, s: 10, titre: 'Le marbre rouge part pour Versailles', recit: 'Louis XIV fait bâtir le Grand Trianon. Une carrière de Caunes donne le marbre rouge de ses colonnes. Un sculpteur génois avait relancé les carrières au début du siècle, et le canal du Midi facilite le voyage des blocs.', src: 'AudHerau et Grand Carcassonne Tourisme', url: 'https://www.audherau.fr/le-marbre-qui-voyagea-jusqua-versailles/' },
    { y: 1791, s: 10, titre: 'L\'abbaye est vendue', recit: 'La Révolution a supprimé les ordres religieux. Les bâtiments des moines sont vendus le 7 avril. L\'église, elle, reste à la commune.', src: 'Jean-Marie Borghino, d\'après le ministère de la Culture', url: 'https://jeanmarieborghino.fr/les-temoins-du-passe-labbaye-de-caunes-minervois/' },
  ] },
  // Fanjeaux
  '11136': { L: [
    { y: 1206, s: 0, titre: 'Dominique arrive à Fanjeaux', recit: 'Dominique de Guzman, le futur saint Dominique, vient prêcher contre le catharisme, très présent ici. Il reste dans le pays une dizaine d\'années, et une communauté de religieuses naît tout près, à Prouilhe.', src: 'Office de tourisme Au cœur des collines cathares', url: 'https://collinescathares.com/decouvrir/des-villages-pittoresques/fanjeaux-cite-dominicaine/' },
    { y: 1209, s: 0, titre: 'Simon de Montfort s\'installe', recit: 'La croisade contre les cathares arrive. Son chef, Simon de Montfort, fait de Fanjeaux un de ses quartiers généraux.', src: 'Office de tourisme Au cœur des collines cathares', url: 'https://collinescathares.com/decouvrir/des-villages-pittoresques/fanjeaux-cite-dominicaine/' },
    { y: 1229, s: 0, titre: 'La ville perd ses murs', recit: 'La guerre contre les Albigeois s\'achève. Fanjeaux, que le comte de Toulouse avait voulu garder, voit ses fortifications démantelées. Elles seront rebâties à la fin du XIVe siècle.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1355, s: 0, titre: 'Le Prince Noir brûle la ville', recit: 'En novembre, pendant la guerre de Cent Ans, l\'armée du Prince Noir incendie Fanjeaux, une bonne ville qui avait vingt et un moulins à vent. Elle est vite reconstruite. Au siècle suivant, le pastel, une plante qui teint en bleu, l\'enrichit.', src: 'Pierre Fabre, Le Prince Noir, et office de tourisme', url: 'http://arbrebaz.free.fr/Baziege/HistBaz/4_Temps_malheurs/Prince_Noir.pdf' },
  ] },
  // Bram
  '11049': { L: [
    { y: 1210, s: 0, titre: 'Trois jours de siège', recit: 'Pendant la croisade contre les cathares, Simon de Montfort prend Bram en trois jours. Il fait crever les yeux d\'une centaine de prisonniers et les envoie à Cabaret, l\'actuel Lastours, pour effrayer ceux qui résistent encore.', src: 'Site de la ville de Bram', url: 'https://www.villedebram.fr/decouvrir-bram/decouvrir-notre-histoire/' },
    { y: 1632, s: 0, titre: 'Le roi passe à Bram', recit: 'Louis XIII passe au village le 20 octobre. Une pierre gravée dans le mur d\'une maison garde la date. Elle est protégée comme monument historique.', src: 'Ministère de la Culture, notice de l\'inscription', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102574' },
    { y: 1640, s: 0, titre: 'Les remparts tombent', recit: 'Le seigneur, Jean de Lordat, fait abattre les remparts pour bâtir son château en dehors de l\'enceinte. Le dessin rond du vieux village, lui, se voit toujours.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1939, s: 6, titre: 'Un camp pour les réfugiés d\'Espagne', recit: 'Des Espagnols fuient leur pays, où l\'armée de Franco gagne la guerre civile. Le 16 février, les 2 500 premiers réfugiés arrivent au camp, en lisière de Bram, sur la commune de Montréal. Le 22 mars, ils sont 17 000, derrière des barbelés.', src: 'Mémorial de la Retirada, ville de Bram', url: 'https://www.intramuros.org/bram/decouvrir/14739' },
  ] },
  // Narbonne
  '11262': { L: [
    { y: 759, s: 0, titre: 'Pépin le Bref prend la ville', recit: 'Depuis 719, un gouverneur musulman tient Narbonne. Pépin le Bref, père de Charlemagne, prend la ville et rattache la région à son royaume.', src: 'Encyclopædia Universalis, et Routes touristiques de France pour l\'année', url: 'https://www.universalis.fr/encyclopedie/narbonne/' },
    { y: 1355, s: 0, titre: 'Le Prince Noir pille la ville', recit: 'Pendant la guerre de Cent Ans, l\'armée anglaise arrive le 8 novembre et pille la ville. Mais la citadelle résiste et tire sur elle. Le 10, le Prince Noir repart vers l\'ouest.', src: 'Wikipédia en anglais, qui cite les historiens Burne, Sumption et Madden', url: 'https://en.wikipedia.org/wiki/Black_Prince%27s_chevauch%C3%A9e_of_1355' },
    { y: 1871, s: 6, titre: 'Une semaine de Commune', recit: 'Le 24 mars, des républicains prennent l\'hôtel de ville, en soutien à Paris. Une partie des soldats les rejoint. L\'armée met fin à la Commune le 31. Les 44 civils jugés à Rodez sont acquittés.', src: 'Wikipédia en anglais, qui cite l\'historien Marc César', url: 'https://en.wikipedia.org/wiki/Narbonne_Commune' },
    { y: 1907, s: 6, titre: 'Le vin ne se vend plus', recit: 'Le 5 mai, 80 000 personnes au moins manifestent ici. Le maire, Ernest Ferroul, soutient les vignerons. Il est arrêté le 19 juin. La troupe tire sur la foule, et des habitants sont tués.', src: 'Wikipédia en anglais, qui cite Bon, 2010', url: 'https://en.wikipedia.org/wiki/Revolt_of_the_Languedoc_winegrowers' },
  ] },
  // Carcassonne
  '11069': { image: CITEM, image5: CITE, decors: { 0: 18, 10: 19, 2: 20, 9: 20, 3: 21, 13: 19, 14: 18, 8: 19, 4: 18, 11: 22, 12: 23, 5: 15, 1: 18 }, L: [
    { y: 1209, s: 16, titre: 'La Cité tombe', recit: 'Le vicomte Trencavel est accusé de protéger les cathares. La croisade assiège la Cité, qui se rend le 15 août. Simon de Montfort devient vicomte.', src: 'Centre des monuments nationaux', url: 'https://www.monuments-nationaux.fr/var/cmn_inter/storage/original/application/04c4ac49032d69b1d28487e75f935011.pdf' },
    { y: 1247, s: 17, titre: 'Une ville neuve de l\'autre côté de l\'Aude', recit: 'En 1240, une révolte échoue et les faubourgs de la Cité sont rasés. Saint Louis permet ensuite aux habitants de bâtir une ville neuve sur l\'autre rive. C\'est la bastide, le centre d\'aujourd\'hui.', src: 'Office de tourisme de Carcassonne et Centre des monuments nationaux', url: 'https://www.tourisme-carcassonne.fr/en/discover/the-bastide-saint-louis/' },
    { y: 1355, s: 18, titre: 'La ville basse brûle', recit: 'Pendant la guerre de Cent Ans, le Prince Noir arrive en novembre. Les habitants se réfugient dans la Cité. Ils offrent de l\'argent pour sauver la ville basse. Le prince refuse et la fait brûler.', src: 'Wikipédia en anglais, qui cite les historiens Sumption et Burne', url: 'https://en.wikipedia.org/wiki/Black_Prince%27s_chevauch%C3%A9e_of_1355' },
    { y: 1659, s: 19, titre: 'La Cité ne garde plus la frontière', recit: 'Le traité des Pyrénées donne le Roussillon à la France. La frontière s\'éloigne, et la Cité ne sert plus. Ses remparts deviennent une réserve de pierres.', src: 'Centre des monuments nationaux', url: 'https://www.monuments-nationaux.fr/var/cmn_inter/storage/original/application/04c4ac49032d69b1d28487e75f935011.pdf' },
    { y: 1696, s: 19, titre: 'Des draps royaux à la Trivalle', recit: 'Guillaume Castanier a acheté le lieu deux ans plus tôt. En octobre, sa fabrique de draps devient manufacture royale. Ses draps partent vers le Levant. La production s\'arrête en 1789, à cause des dettes.', src: 'La manufacture royale de Carcassonne, collection Duo, ministère de la Culture', url: 'https://carcassonne.fr/sites/default/files/fichierattache/duo_manufacture_royale_web.pdf' },
    { y: 1853, s: 20, titre: 'La Cité est sauvée', recit: 'Les remparts ont failli être démolis. Jean-Pierre Cros-Mayrevieille, d\'ici, et Prosper Mérimée les ont défendus. Viollet-le-Duc commence la restauration.', src: 'Centre des monuments nationaux', url: 'https://www.monuments-nationaux.fr/var/cmn_inter/storage/original/application/04c4ac49032d69b1d28487e75f935011.pdf' },
    { y: 1997, s: 15, image: CITE, titre: 'La Cité au patrimoine mondial', recit: 'En décembre, l\'Unesco inscrit la ville fortifiée au patrimoine mondial, pour ses remparts et pour la restauration menée par Viollet-le-Duc.', src: 'Unesco, Centre du patrimoine mondial', url: 'https://whc.unesco.org/en/list/345' },
  ] },
  // Castelnaudary
  '11076': { L: [
    { y: 1211, s: 0, titre: 'Montfort assiégé dans la ville', recit: 'Pendant la croisade contre les cathares, le comte de Toulouse, Raymond VI, assiège Castelnaudary. Simon de Montfort s\'y est réfugié avec ses croisés.', src: 'Geneawiki, histoire de la commune', url: 'https://fr.geneawiki.com/wiki/11076_-_Castelnaudary' },
    { y: 1355, s: 0, titre: 'Le Prince Noir brûle la ville', recit: 'Le 31 octobre, pendant la guerre de Cent Ans, l\'armée anglaise prend la ville. Ses murs de terre crue la protègent mal. L\'église Saint-Michel est reconstruite à la fin du siècle.', src: 'Conférence de L. Ariès, AVF Castelnaudary, et ministère de la Culture', url: 'https://avf.asso.fr/castelnaudary/wp-content/uploads/sites/224/2022/04/Conf.-L.Aries-12-04-22-.pdf' },
    { y: 1632, s: 0, titre: 'Un duc contre le roi', recit: 'Le 1er septembre, le duc de Montmorency, révolté avec le frère du roi, est battu près de la ville par l\'armée de Louis XIII. Blessé et capturé, il est exécuté à Toulouse le 30 octobre.', src: 'Wikipédia en anglais, d\'après plusieurs historiens', url: 'https://en.wikipedia.org/wiki/Battle_of_Castelnaudary' },
    { y: 1681, s: 10, titre: 'La fête sur le Grand Bassin', recit: 'En mai, les premières barques passent sur le canal. La ville avait payé pour qu\'il passe chez elle et pour avoir un grand port. Le commerce du blé l\'enrichit.', src: 'Canal du Midi, page de Castelnaudary', url: 'https://www.canal-du-midi.com/en/explore/stopover-towns/castelnaudary' },
    { y: 1976, s: 6, titre: 'La Légion étrangère arrive', recit: 'La Légion doit quitter la Corse, où une partie des habitants ne veut plus d\'elle. Le 23 novembre, les premiers engagés s\'installent à la caserne Lapasset, au centre de la ville.', src: 'Foreign Legion Info, histoire de la Légion', url: 'https://foreignlegion.info/2013/10/12/1976-gile-corsica-castelnaudary/' },
  ] },
  // Limoux
  '11206': { L: [
    { y: 1317, s: 0, titre: 'Cathédrale pendant un an', recit: 'Le pape Jean XXII fait de l\'église Saint-Martin une cathédrale. Les religieuses de Prouille, à qui elle appartient, protestent. La décision est annulée en 1318.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102748' },
    { y: 1355, s: 0, titre: 'Le Prince Noir détruit Limoux', recit: 'Limoux est une ville riche. Après Carcassonne et Narbonne, l\'armée anglaise descend jusqu\'ici et la détruit, pendant la guerre de Cent Ans.', src: 'Wikipédia en anglais, qui cite les historiens Sumption et Madden', url: 'https://en.wikipedia.org/wiki/Black_Prince%27s_chevauch%C3%A9e_of_1355' },
    { y: 1891, s: 6, titre: 'L\'Aude déborde', recit: 'Le 25 octobre, la rivière envahit la ville. Un repère posé rue Blanquerie montre l\'eau environ 90 centimètres plus haut que lors de la crue de 1872.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/624860/site' },
    { y: 2013, s: 5, titre: 'Le carnaval reconnu', recit: 'Le carnaval de Limoux entre au patrimoine immatériel national. Il dure environ trois mois, les fins de semaine, de janvier à mars.', src: 'Aude Tourisme, page de Limoux', url: 'https://audetourisme.com/en/aude-in-brief/upper-aude-valley/limoux' },
  ] },
  // Lézignan-Corbières
  '11203': { L: [
    { y: 806, s: 0, titre: 'Charlemagne cite l\'église', recit: 'Le 5 avril, un acte de Charlemagne donne l\'église de Lézignan à l\'abbé de Lagrasse. Plus tard, les abbés s\'en servent pour réclamer toute la seigneurie, sans succès.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102743' },
    { y: 1907, s: 6, titre: 'Les vignerons se rassemblent', recit: 'Le vin ne se vend plus. Le 28 avril, 20 000 à 25 000 personnes manifestent à Lézignan. C\'est quatre fois plus qu\'à Coursan, deux semaines avant.', src: 'Wikipédia en anglais, qui cite Bon, 2010', url: 'https://en.wikipedia.org/wiki/Revolt_of_the_Languedoc_winegrowers' },
    { y: 1909, s: 6, titre: 'La première cave coopérative de l\'Aude', recit: 'Deux ans après la révolte, des vignerons s\'unissent pour faire et vendre leur vin ensemble. La façade de 1909 est toujours là, avec de grands foudres en chêne.', src: 'Guide Hachette des vins', url: 'https://www.hachette-vins.com/guide-vins/producteurs/9953/le-chai-des-vignerons-de-lezignan' },
    { y: 1999, s: 5, titre: 'L\'eau dans la ville', recit: 'Le 12 novembre, après des pluies terribles, l\'eau envahit le centre. Lézignan est l\'une des villes les plus touchées de l\'Aude. Des repères de crue montrent encore sa hauteur.', src: 'Repères de crues et Public Sénat', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/625319/site' },
  ] },
  // Port-la-Nouvelle
  '11266': { L: [
    { y: 1844, s: 10, titre: 'La Nouvelle devient une commune', recit: 'Le 21 juillet, une décision du roi Louis-Philippe crée la commune de La Nouvelle, née autour du port, au bout du canal de la Robine.', src: 'Canal du Midi, et dossier du débat public sur le port', url: 'https://canal-du-midi.com/en/explore/along-the-waters/canal-de-jonction-canal-de-la-robine/port-la-nouvelle' },
    { y: 1857, s: 6, titre: 'Le train remplace les barques', recit: 'La gare ouvre sur la ligne de Narbonne à Perpignan. Le canal perd ses marchandises. La Nouvelle se tourne aussi vers les bains de mer. Une autre source donne 1855.', src: 'Canal du Midi, et dossier du débat public sur le port', url: 'https://canal-du-midi.com/en/explore/along-the-waters/canal-de-jonction-canal-de-la-robine/port-la-nouvelle' },
  ] },
  // Coursan
  '11106': { L: [
    { y: 933, s: 0, titre: 'Coursan est cité', recit: 'Un texte parle du domaine de Coursan. C\'est la plus ancienne trace trouvée à ce jour. Un château fort est cité en 1195.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102665' },
    { y: 1632, s: 0, titre: 'La grande crue', recit: 'Du 14 au 16 octobre, un orage fait déborder l\'Aude. Plus de 250 personnes meurent, dont des soldats et des gens qui accompagnent le roi Louis XIII.', src: 'Livret de la paroisse, sur l\'histoire de Coursan', url: 'https://www.aude.catholique.fr/paroisses/notre-dame-de-la-clape/coursan-livret.pdf' },
    { y: 1706, s: 10, titre: 'Un pont sur l\'Aude', recit: 'Les crues emportaient les ponts de bois. En 1685, les États de Languedoc votent l\'argent d\'un vrai pont. Il ouvre vers 1706, après plus de vingt ans de travaux.', src: 'Livret de la paroisse, sur l\'histoire de Coursan', url: 'https://www.aude.catholique.fr/paroisses/notre-dame-de-la-clape/coursan-livret.pdf' },
    { y: 1834, s: 10, titre: 'Des signaux sur le clocher', recit: 'Le conseil municipal accepte l\'installation d\'un télégraphe optique sur le clocher. Ses grands bras envoient des messages que l\'on lit de loin.', src: 'Livret de la paroisse, sur l\'histoire de Coursan', url: 'https://www.aude.catholique.fr/paroisses/notre-dame-de-la-clape/coursan-livret.pdf' },
    { y: 1907, s: 6, titre: 'La révolte du vin passe par ici', recit: 'Le vin ne se vend plus. Le 14 avril, plus de 5 000 personnes manifestent à Coursan. Elles étaient environ 1 000 à Ouveillan, une semaine plus tôt.', src: 'Wikipédia en anglais, qui cite Bon, 2010', url: 'https://en.wikipedia.org/wiki/Revolt_of_the_Languedoc_winegrowers' },
  ] },
  // Sigean
  '11379': { L: [
    { y: 737, s: 0, titre: 'La bataille de la Berre', recit: 'Charles Martel assiège Narbonne. Une armée venue d\'Espagne arrive au secours de la ville. Charles Martel la bat près de la Berre, mais ne prend pas Narbonne. Le lieu exact est discuté.', src: 'Routes touristiques de France, la bataille de la Berre', url: 'https://www.routes-touristiques.com/actualite-touristique/histoire/la-bataille-de-la-berre-11.html' },
    { y: 1974, s: 6, titre: 'Des lions au bord des étangs', recit: 'Le 8 avril, la Réserve africaine ouvre au public. Le projet, accepté en 1972, devait aussi protéger ce coin de nature alors que la côte se bâtissait.', src: 'Réserve africaine de Sigean, son histoire', url: 'https://www.reserveafricainesigean.fr/en/history' },
  ] },
  // Trèbes
  '11397': { L: [
    { y: 1215, s: 0, titre: 'L\'église est citée', recit: 'Un acte parle de l\'église de Trèbes pour la première fois. En 1253, un texte du pape la cite comme église de paroisse.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102911' },
    { y: 1686, s: 0, titre: 'Vauban corrige le canal', recit: 'En visite, Vauban voit que les crues de l\'Orbiel peuvent boucher le canal. Il demande un pont pour le faire passer au-dessus. Le pont-canal est construit de 1688 à 1690.', src: 'Ministère de la Culture, et dossier de la ville de Trèbes', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102912' },
    { y: 1810, s: 10, titre: 'Trèbes n\'est plus le grand port', recit: 'Jusque-là, le canal évitait Carcassonne, et Trèbes était le port principal du pays. Fin mai, le canal passe enfin par Carcassonne. Le commerce y part.', src: 'Ville de Trèbes, De port en port en Carcassès', url: 'https://ville-trebes.com/app/uploads/sites/12/2026/04/De-port-en-port-en-Carcasses.pdf' },
    { y: 2018, s: 5, titre: 'L\'Aude monte de sept mètres', recit: 'Le 15 octobre, il tombe 350 mm de pluie en dix heures. Six personnes meurent à Trèbes. Depuis, 52 maisons ont été rachetées et rasées pour laisser de la place au fleuve.', src: 'Banque des Territoires', url: 'https://www.banquedesterritoires.fr/experience/trebes-donne-de-lespace-au-fleuve-et-davantage-de-securite-aux-habitants-11' },
  ] },
  // Gruissan
  '11170': { L: [
    { y: 1165, s: 0, titre: 'Le château est cité', recit: 'Un texte parle du château de Gruissan. Il appartient à l\'archevêque de Narbonne et surveille l\'arrivée par la mer. Les maisons se serrent en rond autour du rocher.', src: 'Ministère de la Culture et office de tourisme de Gruissan', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102701' },
    { y: 1973, s: 6, titre: 'Un port neuf', recit: 'En décembre, on pose la première pierre de Port-Gruissan. L\'État aménage alors la côte du Languedoc pour y attirer les vacanciers.', src: 'Office de tourisme de Gruissan', url: 'https://www.gruissan-mediterranee.com/en/news-a/Port-Gruissan-celebrates-its-50th-anniversary/' },
    { y: 1986, s: 6, titre: 'Les chalets au cinéma', recit: 'Le film « 37°2 le matin », de Jean-Jacques Beineix, rend célèbre la plage des Chalets. Ces maisons de bois sur pilotis étaient d\'abord des abris simples pour l\'été.', src: 'Tourisme Occitanie, page de Gruissan', url: 'https://www.tourisme-occitanie.com/fr/fiche/poi/gruissan-gruissan_TFOPOILAR0110000051/' },
  ] },
  // Leucate
  '11202': { L: [
    { y: 1590, s: 0, titre: 'Françoise de Cezelly tient la place', recit: 'Le mari de Françoise de Cezelly, gouverneur de Leucate, est prisonnier des Espagnols. Ils promettent de le libérer si elle livre la place. Elle refuse. Sa statue est sur la place de la République.', src: 'Office de tourisme de Leucate', url: 'https://en.tourisme-leucate.com/discover/leucate-in-the-mediterranean/leucate-a-whole-history/' },
    { y: 1637, s: 0, titre: 'Les Espagnols sont repoussés', recit: 'Pendant la guerre entre la France et l\'Espagne, l\'armée espagnole assiège Leucate fin août. L\'armée française arrive et la bat à la fin de septembre.', src: 'Wikipédia en anglais, qui cite les Archives de l\'Aude', url: 'https://en.wikipedia.org/wiki/Siege_of_Leucate' },
    { y: 1659, s: 0, titre: 'Le château ne sert plus', recit: 'Le traité des Pyrénées donne le Roussillon à la France. La frontière s\'éloigne de Leucate. Louis XIV fait ensuite raser le château.', src: 'Office de tourisme de Leucate', url: 'https://en.tourisme-leucate.com/discover/leucate-in-the-mediterranean/leucate-a-whole-history/' },
  ] },
  // Fleury
  '11145': { L: [
    { y: 1814, s: 10, titre: 'Fleury garde son nom', recit: 'La Révolution avait rendu au village son ancien nom, Pérignan. À partir de 1814, le village s\'appelle Fleury pour de bon.', src: 'Geneawiki, histoire administrative', url: 'https://fr.geneawiki.com/wiki/11145_-_Fleury' },
  ] },
  // Cuxac-d'Aude
  '11116': { L: [
    { y: 993, s: 0, titre: 'L\'église est citée', recit: 'Un texte parle de l\'église Saint-Martin pour la première fois. En 1212, l\'archevêque de Narbonne la donne aux chanoines de sa cathédrale.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102668' },
    { y: 1999, s: 5, titre: 'La digue cède', recit: 'Les 12 et 13 novembre, l\'Aude déborde et une digue se rompt. Cinq personnes meurent à Cuxac. L\'eau monte environ 2,50 mètres plus haut qu\'en 1996.', src: 'Public Sénat, et repères de crues', url: 'https://www.publicsenat.fr/actualites/societe/inondations-l-aude-deja-durement-touchee-il-y-a-a-peine-20-ans-134398' },
  ] },
  // Sallèles-d'Aude
  '11369': { L: [
    { y: 1787, s: 10, titre: 'Un canal vers Narbonne', recit: 'Après une dizaine d\'années de travaux, le canal de Jonction est terminé. Il passe par Sallèles et relie le canal du Midi à la Robine, qui va à Narbonne.', src: 'Canal du Midi, le canal de Jonction', url: 'https://www.canal-du-midi.com/en/explore/along-the-waters/canal-de-jonction-canal-de-la-robine/locks-canal-jonction' },
    { y: 1907, s: 6, titre: 'Une première réunion', recit: 'Le vin ne se vend plus. Le 24 mars, les vignerons d\'Argeliers tiennent ici leur première réunion, devant 300 personnes. Deux mois après, ils sont plus de 200 000 à Carcassonne.', src: 'Wikipédia en anglais, qui cite Bon, 2010', url: 'https://en.wikipedia.org/wiki/Revolt_of_the_Languedoc_winegrowers' },
    { y: 1976, s: 6, titre: 'Des potiers romains sous les champs', recit: 'Des tessons sortaient de terre pendant les labours. Les fouilles commencent et durent jusqu\'en 1997. On trouve 17 fours : ici, on fabriquait des amphores à vin. Un musée ouvre en 1992.', src: 'Narbo Via, dossier sur Amphoralis', url: 'https://arretetonchar.fr/wp-content/uploads/2024/10/NarboVia-11-Dossier-enseignant-Amphoralis.pdf' },
  ] },
  // Quillan
  '11304': { L: [
    { y: 1280, s: 0, titre: 'Un château au bord de l\'Aude', recit: 'Un texte cite le château de Quillan. La ville appartient aux archevêques de Narbonne. Les ruines du château sont toujours là.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102873' },
    { y: 1929, s: 6, titre: 'Chapeaux et rugby', recit: 'L\'usine de chapeaux Bourrel fait vivre la ville : 900 personnes y travaillent en 1930. Son patron préside aussi le club de rugby. Il recrute, et Quillan devient champion de France.', src: 'Ministère de la Culture, notice de l\'usine, et Grand Sud insolite', url: 'https://pop.culture.gouv.fr/notice/merimee/IA11001222' },
    { y: 1955, s: 6, titre: 'Après le chapeau, le Formica', recit: 'Le chapeau ne se vend plus, et l\'usine s\'arrête vers 1955. Formica reprend les lieux pour fabriquer des panneaux. Une autre source place son arrivée en 1952.', src: 'Ministère de la Culture, notice de l\'usine, et Grand Sud insolite', url: 'https://pop.culture.gouv.fr/notice/merimee/IA11001222' },
    { y: 2004, s: 5, titre: 'L\'usine Formica ferme', recit: 'La fermeture est annoncée le 5 décembre 2003. Elle touche 149 salariés. Les dernières machines partent le 30 juin 2004.', src: 'Grand Sud insolite', url: 'https://www.grandsudinsolite.fr/2314--.html' },
  ] },
  // Pennautier
  '11279': { L: [
    { y: 1620, s: 0, titre: 'Un château pour un homme d\'argent', recit: 'La famille de Reich a acheté la terre en 1580. Elle gère l\'argent des États de Languedoc. Elle fait bâtir le château, agrandi ensuite.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102852' },
    { y: 1789, s: 10, titre: 'La manufacture tient bon', recit: 'Une crise a ruiné beaucoup de fabricants de draps. La manufacture royale de Pennautier travaille encore, alors que celles de Cuxac et de Conques sont abandonnées.', src: 'La manufacture royale de Carcassonne, collection Duo, ministère de la Culture', url: 'https://carcassonne.fr/sites/default/files/fichierattache/duo_manufacture_royale_web.pdf' },
  ] },
  // Palaja
  '11272': { L: [
    { y: 917, s: 0, titre: 'Un autel est béni', recit: 'Une première église existe déjà : son autel est consacré cette année-là. Elle a disparu. L\'église actuelle date au plus tôt du XIVe siècle.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102846' },
    { y: 1575, s: 0, titre: 'Les remparts sont rasés', recit: 'Pendant les guerres de Religion, les protestants prennent le village. Il est repris en 1575, et ses fortifications sont rasées.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102846' },
  ] },
  // Ouveillan
  '11269': { L: [
    { y: 1907, s: 6, titre: 'Les vignerons se réunissent', recit: 'Le vin ne se vend plus. Le 7 avril, environ 1 000 personnes se rassemblent à Ouveillan. Le mouvement grossit chaque dimanche.', src: 'Wikipédia en anglais, la révolte des vignerons', url: 'https://en.wikipedia.org/wiki/Revolt_of_the_Languedoc_winegrowers' },
    { y: 1909, s: 6, titre: 'Le château du Terral est fini', recit: 'Il a fallu vingt ans pour bâtir ce grand château derrière une ancienne ferme. Dehors, il imite le XVIIe siècle. Dedans, le XVIIIe.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA11000027' },
    { y: 1983, s: 6, titre: 'Fontcalvy est protégée', recit: 'Cette grande ferme fortifiée appartenait aux moines de Fontfroide, qui vivaient de leurs terres. Elle est en ruine. L\'État la classe monument historique le 9 décembre.', src: 'Ministère de la Culture, notice de Fontcalvy', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102845' },
  ] },
  // Vinassan
  '11441': { L: [
    { y: 899, s: 0, titre: 'Un roi cite l\'église', recit: 'Un acte du roi Charles le Simple parle de l\'église de Vinassan. Il est fait en faveur de l\'archevêque de Narbonne.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102928' },
    { y: 1889, s: 6, titre: 'L\'église s\'agrandit', recit: 'On décide de restaurer et d\'agrandir l\'église, en gardant le chœur ancien. Le village comptait 519 habitants en 1881. Ils sont 717 en 1911.', src: 'Ministère de la Culture, notice de l\'église ; recensements', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102928' },
  ] },
  // Conques-sur-Orbiel
  '11099': { L: [
    { y: 1500, s: 0, titre: 'Les frères Saptes font du drap', recit: 'Vers 1500, ces drapiers achètent un moulin sur l\'Orbiel. Ils y réunissent tout le travail de la laine, du lavage au tissage. C\'est une première dans la région.', src: 'Ministère de la Culture, notice du château, et collection Duo', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102656' },
    { y: 1779, s: 10, titre: 'La fabrique disparaît', recit: 'Le château des Saptes est vendu à un médecin de Carcassonne. Il fait raser presque tous les ateliers et met un jardin à la place. Le lieu devient une ferme.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102656' },
    { y: 2018, s: 5, titre: 'L\'Orbiel déborde', recit: 'Le 15 octobre, des pluies très fortes tombent sur l\'Aude. L\'Orbiel sort de son lit. Un repère de crue au moulin des Saptes garde la trace de l\'eau.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/797612/site' },
  ] },
  // Montréal
  '11254': { L: [
    { y: 1207, s: 0, titre: 'Cathares et catholiques débattent', recit: 'Avant la croisade, on essaie encore de convaincre. Pendant plusieurs jours, le futur saint Dominique discute ici avec les cathares. Le débat se tient en 1206 ou 1207.', src: 'Encyclopædia Universalis', url: 'https://www.universalis.fr/encyclopedie/albigeois-reperes-chronologiques/' },
  ] },
  // Argeliers
  '11012': { L: [
    { y: 1154, s: 0, titre: 'Un château est cité', recit: 'Un texte parle du château d\'Argeliers, donné à l\'abbaye de Quarante. Le mur très épais d\'une cour pourrait en être un reste.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102537' },
    { y: 1907, s: 6, titre: 'La révolte part d\'ici', recit: 'Le vin ne se vend plus. Le 11 mars, Marcelin Albert et 87 vignerons d\'Argeliers partent pour Narbonne. Deux mois plus tard, plus de 200 000 personnes manifestent à Carcassonne.', src: 'Wikipédia, pages d\'Argeliers et de la révolte de 1907', url: 'https://fr.wikipedia.org/wiki/Argeliers' },
  ] },
  // Saint-Nazaire-d'Aude
  '11360': { L: [
    { y: 1257, s: 0, titre: 'Les moines achètent le village', recit: 'L\'abbaye de Fontfroide achète Saint-Nazaire. Saint Louis confirme la vente en juin. Les moines veulent aussi le bois du Somail, mais ne l\'obtiennent qu\'en 1539.', src: 'Geneawiki, histoire de la commune', url: 'https://fr.geneawiki.com/wiki/11360_-_Saint-Nazaire-d%27Aude' },
    { y: 1681, s: 10, titre: 'Le canal passe au Somail', recit: 'Le canal est inauguré en mai. Le hameau du Somail devient une étape pour les voyageurs, avec son port, son auberge et sa chapelle.', src: 'Canal du Midi, Le Somail, et Geneawiki', url: 'https://canal-du-midi.com/en/explore/along-the-waters/carcassonne-to-beziers/le-somail' },
    { y: 1787, s: 10, titre: 'Jefferson s\'arrête à l\'auberge', recit: 'Le 15 mai, Thomas Jefferson voyage sur le canal et fait halte au Somail. Il deviendra président des États-Unis en 1801.', src: 'Geneawiki, histoire de la commune', url: 'https://fr.geneawiki.com/wiki/11360_-_Saint-Nazaire-d%27Aude' },
    { y: 1857, s: 6, titre: 'Le train vide le port', recit: 'Le chemin de fer de Toulouse à Sète est ouvert. L\'année suivante, la barque des voyageurs s\'arrête. Le port du Somail perd son activité.', src: 'Canal du Midi, Le Somail', url: 'https://canal-du-midi.com/en/explore/along-the-waters/carcassonne-to-beziers/le-somail' },
  ] },
  // La Palme
  '11188': { L: [
    { y: 805, s: 0, titre: 'Charlemagne donne le village', recit: 'Le 28 juin, Charlemagne donne La Palme à l\'abbaye de Lagrasse. Le village existait déjà : il est bien placé, près de la voie Domitienne.', src: 'Circuit de découverte de La Palme', url: 'https://cdt11.media.tourinsoft.eu/upload/Circuit-de-decouverte-de-La-Palme-3.pdf' },
    { y: 1503, s: 0, titre: 'Le duc d\'Albe prend le village', recit: 'En octobre, pendant la guerre contre l\'Espagne, l\'armée du duc d\'Albe prend Leucate, puis La Palme. Elle brûle la plupart des villages sur son chemin. Les Français l\'arrêtent à Narbonne.', src: 'Circuit de découverte de La Palme', url: 'https://cdt11.media.tourinsoft.eu/upload/Circuit-de-decouverte-de-La-Palme-3.pdf' },
    { y: 1995, s: 5, titre: 'Lapalme devient La Palme', recit: 'Sur les papiers officiels, le nom du village s\'écrivait en un seul mot. À partir de 1995, il s\'écrit en deux.', src: 'Geneawiki, histoire administrative', url: 'https://fr.geneawiki.com/wiki/11188_-_La_Palme' },
  ] },
  // Espéraza
  '11129': { L: [
    { y: 1603, s: 0, titre: 'Le pont est réparé', recit: 'On refait une pile et la grande arche du pont, large de 19 mètres. Une seule grande arche laisse sans doute mieux passer l\'eau pendant les crues.', src: 'Ministère de la Culture, notice du pont', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102680' },
    { y: 1929, s: 6, titre: 'La capitale du chapeau', recit: 'Entre les deux guerres, 14 usines font des chapeaux de feutre. Environ 3 000 personnes y travaillent. Puis le chapeau passe de mode, et les usines ferment l\'une après l\'autre.', src: 'Wikipédia en anglais, et un article sur le musée de la Chapellerie', url: 'https://en.wikipedia.org/wiki/Esp%C3%A9raza' },
  ] },
  // Rieux-Minervois
  '11315': { L: [
    { y: 1591, s: 0, titre: 'Deux tours de plus au château', recit: 'Le château existe depuis le XIIe siècle. On l\'agrandit vers le nord, et deux tours sont bâties en 1591, pendant les guerres de Religion.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA11000010' },
    { y: 1840, s: 10, titre: 'L\'église ronde est protégée', recit: 'La France dresse sa première liste de monuments historiques, et l\'église de Rieux y figure. Elle est rare : tout est bâti autour de son centre, sous une coupole.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102874' },
  ] },
  // Canet
  '11067': { L: [
    { y: 1157, s: 0, titre: 'Un château est cité', recit: 'Un texte parle du château de Canet. C\'est l\'une des plus anciennes traces du village trouvées à ce jour.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1237, s: 0, titre: 'Le moulin de l\'archevêque', recit: 'Un texte cite le moulin de Canet, au bord de la rivière. Il appartient à l\'archevêque de Narbonne. Il est fortifié, et on voit encore ses murs.', src: 'Ministère de la Culture, notice du moulin', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102579' },
  ] },
  // Villegailhenc
  '11425': { L: [
    { y: 1269, s: 0, titre: 'L\'église est citée', recit: 'Un texte parle de l\'église Notre-Dame. Au siècle suivant, elle est l\'église de la paroisse. Trop petite, elle sera plus tard remplacée et vendue.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102918' },
    { y: 1589, s: 0, titre: 'Assiégés dans l\'église', recit: 'Pendant les guerres de Religion, des partisans du duc de Joyeuse s\'enferment dans l\'église. Les troupes de Mirepoix les assiègent, puis abandonnent. Des pierres noircies rappelleraient un feu allumé pour les enfumer.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102918' },
    { y: 2018, s: 5, titre: 'Le Trapel emporte le pont', recit: 'Le 15 octobre, le Trapel envahit le village. Quatre personnes meurent, 38 maisons et le pont sont détruits. L\'eau monte à deux mètres dans l\'église, contre 50 centimètres en 1897.', src: 'Banque des Territoires', url: 'https://www.banquedesterritoires.fr/201005-apres-la-crue-devastatrice-de-2018-le-village-de-villegailhenc-travaille-son-projet-de' },
  ] },
  // Cazilhac
  '11088': { L: [
    { y: 1101, s: 0, titre: 'Le village est donné à l\'abbaye', recit: 'Cazilhac est donné à l\'abbaye de Lagrasse. Elle en reste le seigneur pendant presque sept siècles.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1790, s: 10, titre: 'La fin des seigneurs', recit: 'Avec la Révolution, l\'abbaye de Lagrasse perd le village. Le château, lui, avait déjà été partagé en maisons vers 1750.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Bizanet
  '11040': { L: [
    { y: 978, s: 0, titre: 'Un château sur la colline', recit: 'Un texte cite le château de Saint-Martin-de-Toques. Il appartient aux vicomtes de Narbonne. Ses ruines sont toujours là, près de l\'abbaye de Fontfroide.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102567' },
    { y: 1791, s: 10, titre: 'La ferme des moines est vendue', recit: 'Les moines de Fontfroide avaient une ferme fortifiée à Gaussan depuis le XIIIe siècle. La Révolution supprime l\'abbaye, et ses biens sont vendus.', src: 'Ministère de la Culture, notice de la ferme de Gaussan', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102566' },
    { y: 1994, s: 5, titre: 'Des moines reviennent à Gaussan', recit: 'Deux siècles après la vente de la ferme, des bénédictins venus de Fontgombault, dans l\'Indre, s\'installent à Gaussan. Leur monastère devient une abbaye en 2004.', src: 'GCatholic, et Wikipédia en anglais', url: 'https://gcatholic.org/churches/france/52378' },
  ] },
  // Ginestas
  '11164': { L: [
    { y: 955, s: 0, titre: 'Le nom du lieu est écrit', recit: 'C\'est le plus ancien texte connu qui parle du village. En 1217, un autre le dit fortifié.', src: 'Site de la commune, un peu d\'histoire', url: 'https://www.ginestas.fr/decouvrir-ginestas/historique/un-peu-dhistoire' },
    { y: 1337, s: 0, titre: 'Ginestas choisit le roi', recit: 'Le village n\'a pas de seigneur à lui. Il rejoint de lui-même le domaine du roi de France.', src: 'Site de la commune, un peu d\'histoire', url: 'https://www.ginestas.fr/decouvrir-ginestas/historique/un-peu-dhistoire' },
    { y: 1682, s: 0, titre: 'Un port au Somail', recit: 'Le canal du Midi évite Narbonne. On construit donc un port au Somail, pour servir la ville. Après la Révolution, le hameau est partagé entre trois communes, dont Ginestas.', src: 'Canal du Midi, Le Somail', url: 'https://canal-du-midi.com/en/explore/along-the-waters/carcassonne-to-beziers/le-somail' },
  ] },
  // Capendu
  '11068': { L: [
    { y: 1063, s: 0, titre: 'Un premier château', recit: 'Un premier château aurait été bâti sur la hauteur. Les ruines que l\'on voit sont plus récentes : elles datent du XIVe siècle.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 2020, s: 5, titre: 'Des tombes de 4 000 ans', recit: 'Avant la construction d\'un centre commercial, des archéologues fouillent à la Roque del Die. Ils trouvent trois grandes tombes rondes, vieilles d\'environ 4 000 ans.', src: 'Inrap, communiqué du 11 septembre 2020', url: 'https://www.inrap.fr/sites/inrap.fr/files/atoms/files/2020.09.11_cp_fouille_capendu_v4.pdf' },
  ] },
  // Montredon-des-Corbières
  '11255': { L: [
    { y: 1970, s: 6, titre: 'Montredon change de nom', recit: 'Le village s\'appelait seulement Montredon. En 1970, il ajoute « des Corbières », le nom du massif voisin.', src: 'Geneawiki et Wikipédia', url: 'https://fr.geneawiki.com/wiki/11255_-_Montredon-des-Corbi%C3%A8res' },
    { y: 1976, s: 6, titre: 'Le drame du vin', recit: 'Le vin se vend mal, et deux vignerons viennent d\'être arrêtés. Le 4 mars, des milliers de vignerons bloquent la route et le train. Des coups de feu éclatent. Un vigneron et un commandant de CRS sont tués.', src: 'French History Society et Archives Larousse', url: 'https://frenchhistorysociety.co.uk/879/' },
  ] },
  // Bize-Minervois
  '11041': { L: [
    { y: 1827, s: 10, titre: 'Des traces d\'hommes très anciens', recit: 'Dans les grottes de Bize, Paul Tournal trouve des ossements humains de la préhistoire. Il est l\'un des premiers en France à étudier ces temps très anciens. Il est aussi le fondateur du musée de Narbonne.', src: 'Ministère de la Culture, et Wikipédia en anglais pour l\'année', url: 'https://archeologie.culture.gouv.fr/sources-archeologie/en/paul-tournal-1805-1872' },
    { y: 1936, s: 6, titre: 'Bize devient Bize-Minervois', recit: 'Le village s\'appelait seulement Bize. Cette année-là, il ajoute le nom de son pays, le Minervois.', src: 'Geneawiki, histoire administrative', url: 'https://fr.geneawiki.com/wiki/11041_-_Bize-Minervois' },
  ] },
  // Fabrezan
  '11132': { L: [
    { y: 1222, s: 0, titre: 'Un village fortifié', recit: 'Un texte cite la place forte de Fabrezan. Au Xe siècle, ce n\'était qu\'un domaine de l\'abbaye de Lagrasse. Une grosse tour du château est toujours debout, entre les maisons.', src: 'Ministère de la Culture, notice de la tour', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102683' },
    { y: 1842, s: 10, titre: 'Charles Cros naît ici', recit: 'Charles Cros, poète et inventeur, naît à Fabrezan le 1er octobre. En 1877, il décrit une machine pour garder les sons, juste avant le phonographe d\'Edison. Un musée lui est consacré au village.', src: 'Wikipédia en anglais, et Aude Tourisme pour le musée', url: 'https://en.wikipedia.org/wiki/Charles_Cros' },
  ] },
  // Alairac
  '11005': { L: [
    { y: 1115, s: 0, titre: 'L\'église est citée', recit: 'Un texte parle de l\'église Saint-Germain. Celle d\'aujourd\'hui date du XIVe siècle, mais elle garde un arc de l\'ancienne.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102513' },
    { y: 1366, s: 0, titre: 'Le château brûle', recit: 'Des bandes de soldats sans travail, les routiers, pillent le pays pendant la guerre de Cent Ans. Le château est incendié. Les sources ne sont pas d\'accord : par les routiers, ou pour qu\'ils ne le prennent pas.', src: 'Société d\'études scientifiques de l\'Aude, et Wikipédia', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Belpech
  '11033': { L: [
    { y: 1162, s: 0, titre: 'L\'année est gravée sur l\'église', recit: 'Une inscription au-dessus de la porte donne l\'année 1162 pour la construction de l\'église Saint-Saturnin.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102562' },
    { y: 1321, s: 0, titre: 'L\'église est trop petite', recit: 'Le village a grandi. On bâtit une église plus grande à la place d\'une partie de l\'ancienne. Elle ne sera jamais finie.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102562' },
    { y: 1338, s: 0, titre: 'Un cardinal a sa maison ici', recit: 'Guillaume de Curti, évêque de Nîmes, devient cardinal. Ses armes sont sculptées sur la porte d\'une des plus vieilles maisons du village.', src: 'Ministère de la Culture, notice de la maison', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102564' },
  ] },
  // Ferrals-les-Corbières
  '11140': { L: [
    { y: 1295, s: 0, titre: 'Un château est cité', recit: 'Un texte parle du château du seigneur de Ferrals. Le nom du village, lui, est connu depuis 951.', src: 'Société d\'études scientifiques de l\'Aude, et Wikipédia pour le nom', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1926, s: 6, titre: 'Ferrals ajoute « les Corbières »', recit: 'Le village s\'appelait seulement Ferrals. À partir de 1926, son nom dit aussi où il se trouve.', src: 'Geneawiki, histoire administrative', url: 'https://fr.geneawiki.com/wiki/11140_-_Ferrals-les-Corbi%C3%A8res' },
  ] },
  // Pexiora
  '11281': { L: [
    { y: 1102, s: 0, titre: 'Les Hospitaliers s\'installent', recit: 'Un texte cite pour la première fois la maison des Hospitaliers à Pexiora. C\'est un ordre religieux, appelé aussi Saint-Jean de Jérusalem.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/IA11000015' },
    { y: 1194, s: 0, titre: 'Des règles pour les habitants', recit: 'Le commandeur Pierre de Soubiran et deux seigneurs fixent les droits de ceux qui vivent autour du château qu\'ils ont bâti.', src: 'Société d\'études scientifiques de l\'Aude', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3525' },
    { y: 1348, s: 0, titre: 'L\'église est rebâtie', recit: 'Cette année-là, la peste noire ravage le pays. On reconstruit pourtant l\'église en gardant le chœur et le clocher déjà là.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/IA11000015' },
  ] },
  // Ornaisons
  '11267': { L: [
    { y: 1752, s: 10, titre: 'Un grand pont sur l\'Orbieu', recit: 'Les crues avaient emporté les ponts d\'avant. Trop cher pour les villages, celui-ci est payé par les États de Languedoc. Il a fallu six ans pour le bâtir.', src: 'Ministère de la Culture, notice du pont', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102843' },
    { y: 1999, s: 5, titre: 'L\'Orbieu entre dans le village', recit: 'Le 12 novembre, la rivière déborde. Avenue des Platanes, l\'eau arrive en haut d\'une porte. Un repère de crue en garde la trace.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/625006/site' },
  ] },
  // Portel-des-Corbières
  '11295': { L: [
    { y: 990, s: 0, titre: 'Un village aujourd\'hui disparu', recit: 'Un texte cite les Ouviels, un village voisin. Il a disparu depuis, mais les ruines de son église, Notre-Dame des Oubiels, montrent encore où il se trouvait.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102864' },
    { y: 1644, s: 0, titre: 'Une église dans le village', recit: 'L\'église Notre-Dame des Oubiels est loin des maisons. Vers 1644, pour plus de commodité, on en bâtit une nouvelle à Portel même. Elle garde le même nom.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102864' },
    { y: 1974, s: 6, titre: 'Portel ajoute « des Corbières »', recit: 'Le village s\'appelait seulement Portel. Cette année-là, il prend le nom du massif qui l\'entoure.', src: 'Geneawiki, histoire de la commune', url: 'https://fr.geneawiki.com/wiki/11295_-_Portel-des-Corbi%C3%A8res' },
  ] },
  // Villasavary
  '11418': { L: [
    { y: 1588, s: 0, titre: 'La chapelle de Besplas est détruite', recit: 'Pendant les guerres de Religion, la chapelle Saint-Martin, au hameau de Besplas, est en partie détruite. Elle est restaurée au siècle suivant.', src: 'Ministère de la Culture, notice de la chapelle', url: 'https://pop.culture.gouv.fr/notice/merimee/PA11000019' },
    { y: 1802, s: 10, titre: 'Besplas rejoint Villasavary', recit: 'La Révolution avait interdit la messe à Besplas en 1793. Quand le culte reprend, le hameau n\'a plus sa propre paroisse : il dépend de Villasavary.', src: 'Ministère de la Culture, notice de la chapelle', url: 'https://pop.culture.gouv.fr/notice/merimee/PA11000019' },
  ] },
  // Arzens
  '11018': { L: [
    { y: 1404, s: 0, titre: 'Un nouveau seigneur', recit: 'Arzens passe de la maison d\'Armagnac à la maison de Lévis, par un mariage. Les Lévis garderont le village presque trois cents ans.', src: 'Ministère de la Culture, et Société d\'études scientifiques de l\'Aude', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102541' },
    { y: 1591, s: 0, titre: 'Le château brûle', recit: 'Le château d\'Arzens est incendié, à la fin des guerres de Religion. Il est réparé ensuite. La Révolution le prendra à son dernier seigneur.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Pépieux
  '11280': { L: [
    { y: 1211, s: 0, titre: 'Montfort prend Pépieux', recit: 'Pendant la croisade contre les cathares, Simon de Montfort s\'empare du village. Pépieux appartient ensuite au chapitre de Narbonne, c\'est-à-dire aux chanoines de la cathédrale.', src: 'Ministère de la Culture, notice de la chapelle du Plô', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102853' },
    { y: 1355, s: 0, titre: 'Les Anglais brûlent le village', recit: 'Pendant la guerre de Cent Ans, l\'armée anglaise du Prince Noir ravage le pays. Pépieux est brûlé.', src: 'Ministère de la Culture, notice de la chapelle du Plô', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102853' },
    { y: 1586, s: 0, titre: 'Pris et repris', recit: 'Pendant les guerres de Religion, le duc de Montmorency s\'empare de Pépieux. Le maréchal de Joyeuse, qui combat dans l\'autre camp, reprend le village.', src: 'Ministère de la Culture, notice de la chapelle du Plô', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102853' },
  ] },
  // Puichéric
  '11301': { L: [
    { y: 1063, s: 0, titre: 'Un château est cité', recit: 'Un texte parle du château de Puichéric. C\'est l\'une des plus anciennes traces du village trouvées à ce jour.', src: 'Société d\'études scientifiques de l\'Aude', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3525' },
    { y: 1209, s: 0, titre: 'Montfort donne le village', recit: 'Pendant la croisade contre les cathares, Simon de Montfort prend Puichéric. Il le donne à l\'un de ses compagnons, Lambert de Thury.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102868' },
    { y: 1686, s: 0, titre: 'Les peintures sont cachées', recit: 'Les murs de l\'église portaient de grandes peintures du Moyen Âge, dont une descente de croix. D\'autres peintures les avaient déjà recouvertes. En 1686, on passe tout au blanc.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102869' },
  ] },
  // Fitou
  '11144': { L: [
    { y: 990, s: 0, titre: 'Fitou dans un testament', recit: 'La vicomtesse Adélaïde de Narbonne fait écrire ses dernières volontés. Elle laisse le domaine de Fitou à Ermengaud de Narbonne.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102688' },
    { y: 1495, s: 0, titre: 'Des soldats au château', recit: 'La France et l\'Espagne sont en guerre, et la frontière est toute proche. Guillaume de Narbonne, seigneur de Fitou, installe des soldats dans le château.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102688' },
    { y: 1637, s: 0, titre: 'Les Espagnols prennent le château', recit: 'L\'armée espagnole prend Fitou en allant assiéger Leucate. À la Révolution, le château est vendu. Il n\'en reste que des ruines.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1948, s: 6, titre: 'Le vin de Fitou est reconnu', recit: 'L\'État protège le nom « Fitou ». C\'est la plus ancienne appellation de vin rouge du Languedoc-Roussillon. Neuf communes ont le droit de l\'utiliser.', src: 'Institut national de l\'origine et de la qualité (INAO)', url: 'https://www.inao.gouv.fr/node/2219/printable/pdf' },
  ] },
  // Peyriac-de-Mer
  '11285': { L: [
    { y: 1080, s: 0, titre: 'Un château est cité', recit: 'Un texte parle du château de Peyriac, qui appartient à l\'archevêque de Narbonne. Il n\'en reste aucune trace.', src: 'Société d\'études scientifiques de l\'Aude', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3525' },
    { y: 1967, s: 6, titre: 'La fin du sel', recit: 'On récoltait le sel au bord de l\'étang depuis l\'Antiquité. En 1967, ce travail ne rapporte plus assez, et la récolte s\'arrête. On se promène aujourd\'hui sur des pontons, au milieu des anciens salins.', src: 'Préfecture de l\'Aude, et office de tourisme pour les pontons', url: 'https://www.aude.gouv.fr/contenu/telechargement/20280/138996/file/note_presentation_pprl_pdm_appro.pdf' },
  ] },
  // La Redorte
  '11190': { L: [
    { y: 1694, s: 0, titre: 'Vauban protège le canal', recit: 'Quand il pleut beaucoup, le canal du Midi peut déborder. Vauban fait bâtir un mur percé d\'arches, qui rejette l\'eau en trop dans l\'Argent-Double. Il est terminé vers 1694, et il est toujours là.', src: 'Grand Carcassonne Tourisme, et site du canal du Midi', url: 'https://rando-admin.grand-carcassonne-tourisme.fr/api/fr/touristiccontents/12415/epanchoir-de-largent-double.pdf' },
    { y: 2018, s: 5, titre: 'L\'Argent-Double déborde', recit: 'Le 15 octobre, de grandes crues frappent l\'Aude. À La Redorte, une trace relevée près du pont du canal garde la hauteur atteinte par l\'Argent-Double.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/809628/site' },
  ] },
  // Couiza
  '11103': { L: [
    { y: 1518, s: 0, titre: 'Un mariage fait entrer les Joyeuse', recit: 'L\'héritière de la famille de Voisins épouse Jean de Joyeuse. Couiza passe ainsi à une famille qui deviendra l\'une des plus puissantes du royaume.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1540, s: 0, titre: 'Un château de la Renaissance', recit: 'Jean de Joyeuse fait bâtir un grand château près de l\'Aude, entre 1540 et 1550 environ. Trop près : les crues rendent vite les caves inhabitables.', src: 'Ministère de la Culture, et Société d\'études scientifiques de l\'Aude', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102662' },
    { y: 1746, s: 10, titre: 'Le château est vendu', recit: 'Castanier d\'Auriac achète le château. À la Révolution, sa propriétaire quitte la France, et le château est vendu au profit de l\'État.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Saint-Martin-Lalande
  '11356': { L: [
    { y: 1197, s: 0, titre: 'L\'église est citée', recit: 'Un texte parle pour la première fois de l\'église Saint-Martin de la Lande. Elle est rebâtie au milieu du XIVe siècle.', src: 'Geneawiki, histoire de la commune', url: 'https://fr.geneawiki.com/wiki/11356_-_Saint-Martin-Lalande' },
    { y: 1211, s: 0, titre: 'Une bataille tout près d\'ici', recit: 'Simon de Montfort est assiégé dans Castelnaudary. Le comte de Foix attaque les renforts en route près de Saint-Martin, mais il est battu. Il fait pourtant courir le bruit que Montfort est mort.', src: 'Cathar Castles, et Wikipédia en anglais', url: 'https://catharcastles.info/castelnaudary.php' },
  ] },
  // Peyriac-Minervois
  '11286': { L: [
    { y: 1079, s: 0, titre: 'Les moines ont la moitié du château', recit: 'La moitié du château de Peyriac est donnée à l\'abbaye de Saint-Pons-de-Thomières. Les moines la gardent jusqu\'à la Révolution.', src: 'Société d\'études scientifiques de l\'Aude', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3525' },
    { y: 1599, s: 0, titre: 'Des peintures au château', recit: 'Un château a été rebâti au XVIe siècle. À l\'intérieur, des peintures portent la date de 1599. Paul Tournal, de Narbonne, les décrit lors d\'une visite en 1844.', src: 'Société d\'études scientifiques de l\'Aude', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3525' },
    { y: 1978, s: 6, titre: 'Les carnets du tonnelier', recit: 'Louis Barthas, tonnelier à Peyriac, a raconté sa guerre de 14-18 dans 19 cahiers. Ils sont publiés en 1978, après sa mort. Le livre est lu aujourd\'hui jusqu\'aux États-Unis.', src: 'Éditions de l\'université Yale, et Wikipédia en anglais', url: 'https://yalebooks.yale.edu/?p=54995' },
  ] },
  // Azille
  '11022': { L: [
    { y: 1240, s: 0, titre: 'Trencavel prend le château', recit: 'Raymond Trencavel veut reprendre les terres que la croisade a enlevées à sa famille. Pendant sa révolte, il s\'empare du château d\'Azille.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1361, s: 0, titre: 'Un couvent à Azille', recit: 'Isabelle de Lévis fonde un couvent de Clarisses, des religieuses qui suivent sainte Claire. Il est prévu pour quatorze sœurs et une abbesse.', src: 'Ministère de la Culture, notice de la chapelle des Clarisses', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102546' },
    { y: 1792, s: 10, titre: 'Le couvent est vendu', recit: 'La Révolution ferme les couvents. Les bâtiments des Clarisses, présentes depuis plus de quatre siècles, sont vendus.', src: 'Ministère de la Culture, notice de la chapelle des Clarisses', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102546' },
  ] },
  // Villeneuve-Minervois
  '11433': { L: [
    { y: 1890, s: 6, titre: 'Le dernier meunier', recit: 'Pierre Ourliac est le dernier à faire tourner le moulin à vent de Pech-Rouzaud. Il arrête en 1890.', src: 'Geneawiki, histoire de la commune', url: 'https://fr.geneawiki.com/wiki/11433_-_Villeneuve-Minervois' },
    { y: 1894, s: 6, titre: 'Le village change de nom', recit: 'Il s\'appelait Villeneuve-les-Chanoines. La Révolution avait déjà essayé Villeneuve-Minervois. En 1894, ce nom revient pour de bon.', src: 'Geneawiki, et Wikipédia qui cite l\'EHESS', url: 'https://fr.geneawiki.com/wiki/11433_-_Villeneuve-Minervois' },
  ] },
  // Caux-et-Sauzens
  '11084': { L: [
    { y: 1292, s: 0, titre: 'Une famille pour cinq siècles', recit: 'La famille de Roger de Cahuzac devient seigneur de Caux. Elle garde cette terre jusqu\'en 1792, pendant cinq cents ans.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1790, s: 10, titre: 'Deux villages n\'en font qu\'un', recit: 'Au début de la Révolution, entre 1790 et 1794, la commune de Caux absorbe sa voisine, Sauzens. Chacune avait son église, et les deux existent encore.', src: 'Geneawiki, histoire de la commune', url: 'https://fr.geneawiki.com/wiki/11084_-_Caux-et-Sauzens' },
  ] },
  // Cavanac
  '11085': { L: [
    { y: 1272, s: 0, titre: 'Le roi prend le château', recit: 'Le château de Cavanac est cité en 1259. Treize ans plus tard, le roi le confisque. Il le cède ensuite à une autre famille.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1658, s: 0, titre: 'Le château est restauré', recit: 'Jean Sébastien de Siran, seigneur de Cavanac, fait de grands travaux. Le château avait une tour avec un pigeonnier, des écuries et une basse-cour.', src: 'Société d\'études scientifiques de l\'Aude, et ministère de la Culture', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1793, s: 10, titre: 'Le château est confisqué', recit: 'Pendant la Révolution, l\'État prend le château à son dernier seigneur, monsieur de Poulhariez, et le vend.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Chalabre
  '11091': { L: [
    { y: 1162, s: 0, titre: 'Un château est cité', recit: 'Un texte parle du château de Chalabre. C\'est l\'une des plus anciennes traces trouvées à ce jour. La famille de Bruyères le restaure au XVe siècle.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1732, s: 10, titre: 'Un hôtel de ville tout neuf', recit: 'La ville finit de reconstruire sa mairie, au même endroit que l\'ancienne. Les travaux ont duré sept ans. La rampe de l\'escalier est protégée comme monument historique.', src: 'Ministère de la Culture, notice de l\'hôtel de ville', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102651' },
    { y: 1776, s: 10, titre: 'Une halle pour le blé', recit: 'Chalabre bâtit une halle, où l\'on vend le blé à l\'abri.', src: 'Geneawiki, histoire de la commune', url: 'https://fr.geneawiki.com/wiki/11091_-_Chalabre' },
  ] },
  // Pomas
  '11293': { L: [
    { y: 1319, s: 0, titre: 'Un village fortifié', recit: 'Un texte cite la place forte de Pomas. Le château d\'aujourd\'hui est plus récent : il est refait au XVIe siècle, avec trois petites tours rondes aux angles.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102863' },
    { y: 1589, s: 0, titre: 'Une trêve pour les paysans', recit: 'En pleine guerre de Religion, des députés se réunissent à Pomas le 22 décembre. Ils préparent la « trêve de labourage », pour que l\'on puisse travailler la terre.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102863' },
    { y: 2026, s: 5, titre: 'La tornade', recit: 'Le 24 août, une tornade très violente traverse Pomas. Elle abîme environ 400 maisons sur 500 et blesse une cinquantaine de personnes. C\'est la plus forte vue dans l\'Aude depuis 1969.', src: 'Keraunos, Observatoire français des tornades', url: 'https://www.keraunos.org/actualites/faits-marquants/2026/tornade-pomas-24-aout-2026-aude-occitanie-saint-hilaire-carcassonne' },
  ] },
  // Conilhac-Corbières
  '11098': { L: [
    { y: 1142, s: 0, titre: 'Un château est cité', recit: 'Un texte parle du château de Conilhac. Il n\'en reste rien. L\'ancienne porte fortifiée du village a été démolie au XVIIIe siècle.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1987, s: 6, titre: 'Le jazz s\'installe au village', recit: 'Un festival de jazz naît à Conilhac. Depuis, le village reçoit des artistes connus, chaque fin de semaine de novembre.', src: 'Tourisme Occitanie', url: 'https://www.tourisme-occitanie.com/festival-jazz-conilhac/conilhac-corbieres/fmaocci' },
  ] },
  // Berriac
  '11037': { L: [
    { y: 1119, s: 0, titre: 'Un château est cité', recit: 'Un texte parle du château de Berriac. Il n\'en reste aucune trace.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1213, s: 0, titre: 'Montfort donne le village', recit: 'Pendant la croisade contre les cathares, Simon de Montfort donne Berriac à l\'abbaye de Lagrasse. Les moines en deviennent les seigneurs.', src: 'Société d\'études scientifiques de l\'Aude, et Wikipédia', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1576, s: 0, titre: 'Les moines vendent Berriac', recit: 'Après plus de trois siècles et demi, l\'abbaye de Lagrasse vend le village à un bourgeois de Carcassonne, le sieur Pelatier.', src: 'Société d\'études scientifiques de l\'Aude, et Wikipédia', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Villepinte
  '11434': { L: [
    { y: 1807, s: 10, titre: 'Un clocher pour l\'église', recit: 'L\'église Saint-Jean-Baptiste avait été bâtie hors des murs vers 1500. En 1807, elle reçoit un clocher et un porche.', src: 'Geneawiki, et ministère de la Culture', url: 'https://fr.geneawiki.com/wiki/11434_-_Villepinte' },
    { y: 1966, s: 6, titre: 'La marine loin de la mer', recit: 'La marine nationale installe à La Lauzette un centre de transmissions. Ce centre assure les communications de la marine. Il y travaille encore une quarantaine de personnes en 2003.', src: 'Assemblée nationale, et La Dépêche, citée par Wikipédia, pour l\'année', url: 'https://questions.assemblee-nationale.fr/dyn/12/questions/QANR5L12QOSD104.pdf' },
  ] },
  // Labastide-d'Anjou
  '11178': { L: [
    { y: 1370, s: 0, titre: 'Un duc fonde le village', recit: 'Louis d\'Anjou, frère du roi Charles V, gouverne le Languedoc. Il crée ici une bastide, une ville neuve, qui porte encore son nom. Une autre source donne 1373.', src: 'Geneawiki, et Wikipédia pour 1373', url: 'https://fr.geneawiki.com/wiki/11178_-_Labastide-d%27Anjou' },
    { y: 1889, s: 6, titre: 'Une nouvelle église', recit: 'Onze ans plus tôt, un terrain a été donné à condition d\'y bâtir l\'église du village. En 1889, Saint-Jean-Baptiste devient l\'église de la paroisse.', src: 'Geneawiki, histoire de la commune', url: 'https://fr.geneawiki.com/wiki/11178_-_Labastide-d%27Anjou' },
  ] },
  // Villalier
  '11410': { L: [
    { y: 1870, s: 6, titre: 'Armand Barbès repose ici', recit: 'Ce républicain a passé 17 ans en prison pour ses idées, puis a dû quitter la France. Il meurt en 1870. Sa tombe est au domaine de Fourtou, sur la commune de Villalier.', src: 'Ministère de la Culture, notice du monument de Barbès', url: 'https://pop.culture.gouv.fr/notice/palissy/IM11000014' },
    { y: 1930, s: 6, titre: 'L\'Orbiel en crue', recit: 'Le 3 mars, l\'Orbiel sort de son lit. Une marque sur le mur d\'un hangar en garde la hauteur. Celle de la crue de novembre 1962 se trouve un peu plus haut.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/625314/site' },
    { y: 2018, s: 5, titre: 'Plus haut qu\'en 1999', recit: 'Le 15 octobre, l\'Orbiel déborde encore. Au stade, place Joë-Bousquet, l\'eau monte plus d\'un mètre au-dessus du niveau de la grande crue de 1999.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/797615/site' },
  ] },
  // Pieusse
  '11289': { L: [
    { y: 1119, s: 0, titre: 'Un village fortifié', recit: 'Un texte cite la place forte de Pieusse. Une bulle du pape, la même année, parle de l\'église Saint-André, dans la campagne voisine.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102858' },
    { y: 1229, s: 0, titre: 'Pieusse va à l\'archevêque', recit: 'La croisade contre les cathares s\'achève. Sur l\'ordre de Saint Louis, Pieusse est donné à l\'archevêque de Narbonne. Les archevêques le gardent jusqu\'à la Révolution.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102858' },
    { y: 1551, s: 0, titre: 'Un porche pour l\'église', recit: 'L\'église Saint-Genest date du XIVe siècle. Son porche porte l\'année 1551. Il a été muré au début du XIXe siècle, et on entre désormais par une autre porte.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA11000025' },
  ] },
  // Ventenac-Cabardès
  '11404': { L: [
    { y: 932, s: 0, titre: 'Ventenac dans l\'acte d\'un roi', recit: 'Un acte du roi Raoul, en faveur des moines de Montolieu, parle de Ventenac. C\'est l\'une des plus anciennes traces du village trouvées à ce jour.', src: 'Ministère de la Culture, notice du château de l\'Abbé', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102914' },
    { y: 1184, s: 0, titre: 'Deux seigneurs pour un village', recit: 'L\'abbé de Montolieu, Isarn, et Guillaume d\'Aragon possèdent Ventenac ensemble, sans l\'avoir partagé.', src: 'Ministère de la Culture, notice du château de l\'Abbé', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102914' },
    { y: 1245, s: 0, titre: 'L\'abbé achète le reste', recit: 'Pendant la croisade contre les cathares, le roi a saisi les biens de Pierre d\'Aragon. Son sénéchal les vend à l\'abbé de Montolieu. Le château garde le nom de château de l\'Abbé.', src: 'Ministère de la Culture, notice du château de l\'Abbé', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102914' },
  ] },
  // Cruscades
  '11111': { L: [
    { y: 1157, s: 0, titre: 'Un château est cité', recit: 'Un texte parle du château de Cruscades. Il n\'en reste aucune trace.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1752, s: 10, titre: 'Un grand pont sur l\'Orbieu', recit: 'Entre Cruscades et Ornaisons, les crues avaient emporté les ponts d\'avant. Les États de Languedoc en font bâtir un plus haut. Il a fallu six ans de travaux.', src: 'Ministère de la Culture, notice du pont', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102843' },
  ] },
  // Mas-Saintes-Puelles
  '11225': { L: [
    { y: 1245, s: 0, titre: 'Le village interrogé', recit: 'Les inquisiteurs, menés par le moine Bernard de Caux, cherchent les cathares. À partir de mai, ils font parler un très grand nombre d\'habitants du Mas. Leurs réponses ont été conservées.', src: 'Transcription du manuscrit 609 de Toulouse, Cathar.info', url: 'https://www.cathar.info/pdfs/ms609_a.pdf' },
    { y: 1947, s: 6, titre: 'Émile Not reprend la poterie', recit: 'Au bord du canal du Midi, on fait des poteries depuis le début du XIXe siècle. Émile Not prend la tête de l\'atelier, avec François Gleizes. La famille Not continue aujourd\'hui.', src: 'Tourisme Occitanie', url: 'https://www.tourisme-occitanie.com/fr/fiche/activite/poterie-not-mas-saintes-puelles_TFOASCLAR011FS0000I/' },
  ] },
  // Malves-en-Minervois
  '11215': { L: [
    { y: 1493, s: 0, titre: 'Un roi aurait dormi au château', recit: 'Selon la tradition, le roi Charles VIII aurait passé une nuit au château de Malves. Aucune preuve n\'a été trouvée à ce jour.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102757' },
    { y: 1970, s: 6, titre: 'Malves ajoute « en-Minervois »', recit: 'Le village s\'appelait seulement Malves. Cette année-là, il prend aussi le nom de son pays, le Minervois.', src: 'Geneawiki, histoire de la commune', url: 'https://fr.geneawiki.com/wiki/11215_-_Malves-en-Minervois' },
  ] },
  // Barbaira
  '11027': { L: [
    { y: 1081, s: 0, titre: 'Un château sur l\'Alaric', recit: 'Un texte cite le château de Miramont, sur la montagne d\'Alaric, au-dessus du village. Il servait de poste avancé à Carcassonne. Ses ruines sont toujours là.', src: 'Société d\'études scientifiques de l\'Aude, et ministère de la Culture', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1269, s: 0, titre: 'L\'église est citée', recit: 'L\'église de Barbaira est déjà celle de la paroisse. Le début de sa nef semble dater de cette époque. D\'autres parties ont été ajoutées ensuite.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102553' },
  ] },
  // Lasbordes
  '11192': { L: [
    { y: 1496, s: 0, titre: 'L\'église est citée', recit: 'Un texte parle de l\'église Saint-Christophe, qui passe à l\'évêque de Saint-Papoul. Elle est sûrement plus ancienne : son vieux clocher serait le donjon de l\'ancien château.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102726' },
    { y: 1993, s: 5, titre: 'Les peintures sont classées', recit: 'Dans le chœur de l\'église, des peintures du XVe siècle montrent des saints et la vie du Christ. L\'État les classe monument historique le 25 mars.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102726' },
  ] },
  // Saint-Papoul
  '11361': { L: [
    { y: 1317, s: 0, titre: 'Le village devient siège d\'évêque', recit: 'On découpe une partie du diocèse de Toulouse pour en créer un nouveau. L\'église de l\'abbaye de Saint-Papoul devient une cathédrale.', src: 'Ministère de la Culture, notice du palais épiscopal', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102889' },
    { y: 1565, s: 0, titre: 'Un château neuf à Ferrals', recit: 'À l\'écart du village, le château de Ferrals est en construction. Il serait voulu par François de Rogier, qui possède la terre.', src: 'Ministère de la Culture, notice du château de Ferrals', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102890' },
    { y: 1790, s: 10, titre: 'Plus d\'évêque à Saint-Papoul', recit: 'La Révolution supprime l\'évêché, après presque cinq siècles. La cathédrale redevient une église de paroisse, et le palais de l\'évêque est vendu.', src: 'Ministère de la Culture, notice du palais épiscopal', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102889' },
  ] },
  // Leuc
  '11201': { L: [
    { y: 1110, s: 0, titre: 'Le nom de Leuc est écrit', recit: 'Un texte parle du domaine de Leuc. En 1215, un autre cite sa place forte.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102740' },
    { y: 1589, s: 0, titre: 'La Ligue prend le château', recit: 'Pendant les guerres de Religion, le château de Leuc est pris par les Ligueurs, des catholiques en révolte contre le roi.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102740' },
    { y: 1791, s: 10, titre: 'Le château brûle', recit: 'Un incendie ravage le château pendant la Révolution. Il avait cinq tours. Il en reste trois, et la moitié des murs.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102740' },
  ] },
  // Salles-sur-l'Hers
  '11371': { L: [
    { y: 1271, s: 0, titre: 'Une ville neuve', recit: 'Alphonse de Poitiers, frère de Saint Louis, fonde ici une bastide, c\'est-à-dire une ville neuve.', src: 'Ministère de la Culture, notice du donjon', url: 'https://pop.culture.gouv.fr/notice/merimee/PA11000026' },
    { y: 1317, s: 0, titre: 'Salles change d\'évêque', recit: 'Le pape crée de nouveaux diocèses dans la région. L\'église de Salles dépend désormais de l\'évêque de Mirepoix.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102900' },
    { y: 1685, s: 0, titre: 'Une date gravée dans l\'église', recit: 'Une pierre du mur porte l\'année 1685. Elle rappelle sans doute de grands travaux de réparation.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102900' },
  ] },
  // Douzens
  '11122': { L: [
    { y: 1133, s: 0, titre: 'Un château est cité', recit: 'Un texte parle du château de Douzens. Le village devient le centre d\'une grande maison de Templiers. Leurs terres passent ensuite aux Hospitaliers.', src: 'Société d\'études scientifiques de l\'Aude, et Wikipédia pour les Templiers', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1790, s: 10, titre: 'La fin des Hospitaliers', recit: 'Les Hospitaliers étaient encore les seigneurs de Douzens. La Révolution leur prend le village.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Tuchan
  '11401': { L: [
    { y: 1261, s: 0, titre: 'Le roi achète Aguilar', recit: 'Olivier de Termes, ancien ennemi de la croisade, s\'est soumis au roi en 1241. Il vend son château d\'Aguilar à la couronne. Le château garde alors la frontière du royaume.', src: 'Guide de visite du château d\'Aguilar', url: 'https://cdt11.media.tourinsoft.eu/upload/aguilar-FR20.pdf' },
    { y: 1543, s: 0, titre: 'Un raid à Aguilar', recit: 'La frontière de l\'Espagne est toute proche. Une troupe venue d\'Aragon détruit la chapelle du château. Au siècle suivant, Aguilar est abandonné.', src: 'Guide de visite du château d\'Aguilar', url: 'https://cdt11.media.tourinsoft.eu/upload/aguilar-FR20.pdf' },
    { y: 1802, s: 10, titre: 'Un ermite à Notre-Dame de Faste', recit: 'Des habitants ont acheté cette église de pèlerinage, vendue à la Révolution. Ils y installent un ermite, un homme qui vit seul pour prier.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA11000032' },
  ] },
  // Badens
  '11023': { L: [
    { y: 1149, s: 0, titre: 'Un château est cité', recit: 'Un texte parle du château de Badens. C\'est l\'une des plus anciennes traces du village trouvées à ce jour.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1671, s: 0, titre: 'Une date sur une porte', recit: 'Une porte du château porte l\'année 1671. Deux tours carrées sont aussi toujours là. La famille Dupac garde Badens jusqu\'à la Révolution.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1793, s: 10, titre: 'Un château jamais fini', recit: 'Le seigneur a quitté la France pendant la Révolution. Son château, qu\'il venait de faire rebâtir, n\'est pas terminé. L\'État le prend et le vend.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Mirepeisset
  '11233': { L: [
    { y: 1690, s: 0, titre: 'Le canal passe au-dessus de la Cesse', recit: 'Les crues de la Cesse gênaient le canal du Midi. En deux ans, on bâtit un pont pour faire passer les bateaux par-dessus la rivière. C\'est l\'un des travaux voulus par Vauban.', src: 'Réseau des sites de Vauban', url: 'https://sites-vauban.org/en/node/7780' },
    { y: 1953, s: 6, titre: 'La Cesse dans les ruelles', recit: 'Le 5 décembre, la Cesse déborde dans le bas du village. Un repère, près de la ruelle de la Fontaine, garde la hauteur de l\'eau.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/624206/site' },
  ] },
  // Boutenac
  '11048': { L: [
    { y: 1089, s: 0, titre: 'Gasparets est cité', recit: 'Un texte parle du domaine de Gasparets, aujourd\'hui un hameau de Boutenac. Son église, Saint-Martin, est citée trente ans plus tard.', src: 'Ministère de la Culture, notice de l\'église de Gasparets', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102572' },
    { y: 1271, s: 0, titre: 'Deux châteaux pour un village', recit: 'Un texte cite deux châteaux à Boutenac : celui d\'en haut et celui d\'en bas. Une tour du XIIe siècle est toujours debout.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Ventenac-en-Minervois
  '11405': { L: [
    { y: 1681, s: 0, titre: 'Un pont pour les bateaux', recit: 'Pierre-Paul Riquet a fait passer le canal du Midi au-dessus d\'une petite rivière, le Répudre. Il meurt avant la fin. Les premières barques traversent le 23 mai.', src: 'Site du canal du Midi', url: 'https://www.canal-du-midi.com/en/explore/along-the-waters/carcassonne-to-beziers/repudre-aqueduct' },
    { y: 1966, s: 6, titre: 'Le village change de nom', recit: 'Il s\'appelait Ventenac-d\'Aude. Il devient Ventenac-en-Minervois, du nom du pays qui l\'entoure.', src: 'Geneawiki, histoire de la commune', url: 'https://fr.geneawiki.com/wiki/11405_-_Ventenac-en-Minervois' },
  ] },
  // Paraza
  '11273': { L: [
    { y: 1271, s: 0, titre: 'Un château est cité', recit: 'Un texte parle du château de Paraza. Il a disparu plus tard, démoli quand on a creusé le canal du Midi. Celui d\'aujourd\'hui date de la fin du XVIe siècle.', src: 'Société d\'études scientifiques de l\'Aude', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3525' },
    { y: 1677, s: 0, titre: 'Riquet lance le pont du Répudre', recit: 'Pierre-Paul Riquet loge au château de Paraza pendant le chantier du canal. Le 8 septembre, il confie à Emmanuel de l\'Estang un pont pour faire passer les bateaux au-dessus du Répudre.', src: 'Site du canal du Midi, et office de tourisme', url: 'https://www.canal-du-midi.com/en/explore/along-the-waters/carcassonne-to-beziers/repudre-aqueduct' },
  ] },
  // Fendeille
  '11138': { L: [
    { y: 1210, s: 0, titre: 'Un cadeau de Simon de Montfort', recit: 'Pendant la croisade contre les cathares, son chef, Simon de Montfort, donne Fendeille au chevalier de Fontaines. La famille de Fontaines y reste jusqu\'au XVIIe siècle.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1760, s: 10, titre: 'Le château change de visage', recit: 'François de Gauzy, marquis de Malespina, possède le château de Fendeille. À partir de cette année-là, il fait construire une nouvelle façade, du côté sud.', src: 'Christine Belcikowski, article sur l\'église et le château', url: 'http://belcikowski.org/publications2/a-leglise-et-au-chateau-de-fendeille-dans-laude/' },
  ] },
  // Bages
  '11024': { L: [
    { y: 1589, s: 0, titre: 'Le village assiégé', recit: 'Pendant les guerres de Religion, Bages a choisi le camp de la Ligue, des catholiques en révolte contre le roi. Le duc de Montmorency assiège le village de juillet à la fin d\'août.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1801, s: 10, titre: 'Les pêcheurs s\'organisent', recit: 'Les pêcheurs de l\'étang créent leur prud\'homie, une assemblée qui fixe les règles de la pêche. Elle existe toujours.', src: 'Cap au Sud, page sur Bages et son étang', url: 'http://capausud.wifeo.com/bages-et-son-etang.php' },
    { y: 1879, s: 6, titre: 'Le vent apporte l\'eau', recit: 'La source est à plus de 2 km de Bages. Une pompe, poussée par un moulin à vent, amène l\'eau au village. Un lavoir est construit deux ans plus tard.', src: 'Cap au Sud, page sur Bages et son étang', url: 'http://capausud.wifeo.com/bages-et-son-etang.php' },
  ] },
  // Marseillette
  '11220': { L: [
    { y: 1808, s: 10, titre: 'L\'étang devient une plaine', recit: 'Marie-Anne Coppinger, une veuve venue d\'Irlande, a acheté le grand étang de Marseillette. Après quatre ans de travaux, l\'eau est partie. Elle y fait bâtir des fermes, mais s\'y ruine.', src: 'Commune d\'Aigues-Vives, page sur l\'étang', url: 'https://aiguesvives11.fr/letang-asseche-de-marseillette' },
    { y: 1852, s: 10, titre: 'La terre partagée', recit: 'L\'ancien étang est vendu, puis divisé entre beaucoup de petits propriétaires des villages autour. Un tunnel de plus de 2 km, percé un an avant, amène l\'eau de l\'Aude pour laver le sel.', src: 'Commune d\'Aigues-Vives, page sur l\'étang', url: 'https://aiguesvives11.fr/letang-asseche-de-marseillette' },
    { y: 1999, s: 5, titre: 'L\'eau revient', recit: 'Le 12 novembre, une grande crue inonde de nouveau l\'ancien étang. L\'eau arrive jusqu\'à la façade d\'une maison, au lieu-dit Sainte-Marie.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/759181/site' },
  ] },
  // Cournanel
  '11105': { L: [
    { y: 889, s: 0, titre: 'Le nom de Cournanel est écrit', recit: 'Un texte parle de Cournanel. C\'est l\'une des plus anciennes traces du village trouvées à ce jour.', src: 'Ministère de la Culture, notice du château des évêques', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102663' },
    { y: 1119, s: 0, titre: 'Une place forte', recit: 'Un texte cite la place forte de Cournanel. Le village appartient à l\'abbé d\'Alet.', src: 'Ministère de la Culture, notice du château des évêques', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102663' },
    { y: 1607, s: 0, titre: 'Les évêques s\'installent ici', recit: 'Les guerres de Religion ont détruit le palais des évêques à Alet. Le 24 août, l\'évêque, Monseigneur de Polverel, vient vivre au château de Cournanel.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Preixan
  '11299': { L: [
    { y: 844, s: 0, titre: 'Le nom de Preixan est écrit', recit: 'Un texte parle du domaine de Preixan. C\'est l\'une des plus anciennes traces du village trouvées à ce jour.', src: 'Montolieu-village.com, page sur Preixan', url: 'http://www.montolieu-village.com/_autour_de_montolieu/les_circulades/preixan/_preixan.html' },
    { y: 1209, s: 0, titre: 'La croisade devant les murs', recit: 'Simon de Montfort, chef de la croisade contre les cathares, arrive devant le château de Preixan. Le comte de Foix, qui en est le seigneur, lui ouvre les portes. Il change de camp peu après.', src: 'Montolieu-village.com, page sur Preixan', url: 'http://www.montolieu-village.com/_autour_de_montolieu/les_circulades/preixan/_preixan.html' },
    { y: 1858, s: 6, titre: 'Une église dans le château', recit: 'Le château de Preixan, pris par l\'État à la Révolution, n\'existe plus. On bâtit la nouvelle église à sa place, dans ses anciens murs.', src: 'Société d\'études scientifiques de l\'Aude', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3525' },
  ] },
  // Durban-Corbières
  '11124': { L: [
    { y: 1020, s: 0, titre: 'Le château est cité', recit: 'Un texte parle du château de Durban. Ses ruines dominent toujours le village.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1390, s: 0, titre: 'Durban pris par un prince d\'Aragon', recit: 'La frontière est toute proche. Le prince Jean, fils du roi d\'Aragon, s\'empare de Durban.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 2015, s: 5, titre: 'Un arbre de 300 ans à l\'honneur', recit: 'À Durban pousse un cade, un genévrier sauvage, âgé d\'environ trois siècles. Il est élu Arbre de l\'Aude.', src: 'Commune de Durban-Corbières, dépliant', url: 'https://durban-corbieres.fr/wp-content/uploads/2024/04/depliant_durban_2024-1.pdf' },
  ] },
  // Villedaigne
  '11421': { L: [
    { y: 1940, s: 6, titre: 'L\'Orbieu en crue', recit: 'Le 17 octobre, l\'Orbieu envahit Villedaigne. Une marque sur un mur garde la hauteur de l\'eau.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/624986/site' },
    { y: 1999, s: 5, titre: 'L\'eau derrière la mairie', recit: 'Le 12 novembre, l\'Orbieu déborde de nouveau. La hauteur de l\'eau a été relevée sur une façade, côté rue, derrière la mairie.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/624986/site' },
    { y: 2018, s: 5, titre: 'Encore une grande crue', recit: 'Le 15 octobre, l\'eau traverse une nouvelle fois Villedaigne. Sa hauteur est relevée près d\'un petit pont.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/802860/site' },
  ] },
  // Saint-Hilaire
  '11344': { L: [
    { y: 970, s: 0, titre: 'L\'abbaye prend le nom d\'Hilaire', recit: 'On retrouve les restes de saint Hilaire, ancien évêque de Carcassonne. Le comte Roger et la comtesse Adélaïde donnent alors son nom à l\'abbaye.', src: 'Sacred Destinations, page sur l\'abbaye (en anglais)', url: 'https://www.sacred-destinations.com/france/saint-hilaire-aude' },
    { y: 1531, s: 0, titre: 'Un vin qui fait des bulles', recit: 'Selon la tradition, les moines de l\'abbaye découvrent ici la blanquette, un vin blanc pétillant. Ce serait le plus ancien du monde.', src: 'Tourisme Occitanie', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/abbaye-de-saint-hilaire-saint-hilaire_TFOPCULAR0110000016/' },
    { y: 1758, s: 10, titre: 'L\'abbaye devient l\'église du village', recit: 'L\'évêque de Carcassonne a fermé l\'abbaye dix ans plus tôt, et ses bâtiments ont été vendus. Son église devient celle de tous les habitants.', src: 'Sacred Destinations, page sur l\'abbaye (en anglais)', url: 'https://www.sacred-destinations.com/france/saint-hilaire-aude' },
  ] },
  // Trausse
  '11396': { L: [
    { y: 1791, s: 10, titre: 'La chapelle est vendue', recit: 'La Révolution vend la chapelle Saint-Roch. Son acheteur veut s\'en servir pour ses travaux des champs. Une pierre, au-dessus d\'une porte, porte l\'année 1774.', src: 'La Sauvegarde de l\'art français', url: 'https://www.sauvegardeartfrancais.fr/wp/wp-content/uploads/trausse-aude.pdf' },
    { y: 1812, s: 10, titre: 'Soixante habitants la rachètent', recit: 'Soixante habitants de Trausse se réunissent pour racheter la chapelle Saint-Roch. On peut de nouveau y prier. La fête du saint tombe le 16 août.', src: 'La Sauvegarde de l\'art français', url: 'https://www.sauvegardeartfrancais.fr/wp/wp-content/uploads/trausse-aude.pdf' },
    { y: 1932, s: 6, titre: 'Une cloche pour Saint-Roch', recit: 'On ajoute un petit clocher à la chapelle Saint-Roch. Une association d\'habitants s\'occupe d\'elle depuis 1981.', src: 'La Sauvegarde de l\'art français', url: 'https://www.sauvegardeartfrancais.fr/wp/wp-content/uploads/trausse-aude.pdf' },
  ] },
  // Campagne-sur-Aude
  '11063': { L: [
    { y: 1147, s: 0, titre: 'Campagne donné aux Templiers', recit: 'Avant de partir en croisade, le vicomte Roger Trencavel écrit son testament. Il laisse Campagne aux Templiers, des moines soldats. Ils renforcent le fort, tout en rond.', src: 'Commune de Campagne-sur-Aude', url: 'https://www.campagne-sur-aude.fr/histoire-et-patrimoine/' },
    { y: 1916, s: 6, titre: 'Un hôpital pour les soldats', recit: 'Au hameau de Campagne-les-Bains, l\'établissement thermal devient un hôpital militaire. On y soigne des soldats de la Grande Guerre blessés aux poumons. Il ferme en 1922.', src: 'Commune de Campagne-sur-Aude', url: 'https://www.campagne-sur-aude.fr/histoire-et-patrimoine/' },
  ] },
  // Sainte-Eulalie
  '11340': { L: [
    { y: 949, s: 0, titre: 'Un comte donne le village', recit: 'Le comte de Carcassonne donne Sainte-Eulalie à l\'abbaye de Montolieu. L\'abbé en reste le seigneur jusqu\'à la Révolution.', src: 'Société d\'études scientifiques de l\'Aude', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1940, s: 6, titre: 'Le Fresquel déborde', recit: 'En octobre, le Fresquel envahit ses rives. Une plaque de fonte, scellée dans un mur du pont, garde la trace de cette crue.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/625212/site' },
    { y: 2018, s: 5, titre: 'Le parc sous l\'eau', recit: 'Le 15 octobre, le Fresquel déborde encore. L\'eau recouvre le petit parc, en contrebas du pont.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/625212/site' },
  ] },
  // Montséret
  '11256': { L: [
    { y: 1060, s: 0, titre: 'Un seigneur de Montséret', recit: 'Le 14 mai, un acte nomme pour la première fois un seigneur de Montséret. Le village est alors perché sur les rochers, autour du château.', src: 'Ministère de la Culture, dossier sur le château', url: 'https://www.culture.gouv.fr/Media/medias-creation-rapide/telecharger-la-notice-detaillee-et-illustree4' },
    { y: 1134, s: 0, titre: 'Le château est détruit', recit: 'Bernard Amat, seigneur de Montséret, s\'est battu contre le vicomte de Narbonne. Le vicomte gagne. Bernard Amat perd ses terres et son château.', src: 'Ministère de la Culture, dossier sur le château', url: 'https://www.culture.gouv.fr/Media/medias-creation-rapide/telecharger-la-notice-detaillee-et-illustree4' },
    { y: 1592, s: 0, titre: '1 300 soldats au château', recit: 'Pendant les guerres de Religion, Jehan de Saint-Marsal installe ses troupes à Montséret, avec 1 300 tireurs, contre les protestants. Le vieux village sera ensuite abandonné.', src: 'Ministère de la Culture, dossier sur le château', url: 'https://www.culture.gouv.fr/Media/medias-creation-rapide/telecharger-la-notice-detaillee-et-illustree4' },
    { y: 2024, s: 5, titre: 'Les ruines sont protégées', recit: 'Le 15 mars, l\'État inscrit les restes du château parmi les monuments historiques. Le village d\'aujourd\'hui s\'est installé dans la plaine au XIXe siècle.', src: 'Ministère de la Culture, notice du château', url: 'https://pop.culture.gouv.fr/notice/merimee/PA11000066' },
  ] },
  // Homps
  '11172': { L: [
    { y: 1148, s: 0, titre: 'L\'église donnée aux Hospitaliers', recit: 'L\'archevêque de Narbonne donne l\'église Saint-Étienne aux Hospitaliers, des moines soldats qui soignent aussi les malades.', src: 'Ministère de la Culture, notice de l\'ancienne église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102703' },
    { y: 1237, s: 0, titre: 'Une maison de moines soldats', recit: 'Les Hospitaliers créent à Homps une commanderie. C\'est à la fois leur maison et le centre de leurs terres.', src: 'Ministère de la Culture, notice de l\'ancienne église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102703' },
    { y: 1830, s: 10, titre: 'Le port du vin', recit: 'Les vignes gagnent du terrain dans la région. Le port de Homps, sur le canal du Midi, travaille de plus en plus.', src: 'Site du canal du Midi', url: 'https://www.canal-du-midi.com/en/the-canal-du-midi/itinerary-and-ports/homps/' },
  ] },
  // Roullens
  '11327': { L: [
    { y: 1296, s: 0, titre: 'Roullens échangé avec le roi', recit: 'Le seigneur Guillaume de Voisins fait un échange avec le roi et reçoit les terres de Couffoulens. Roullens en fait partie, et son nom est écrit dans les actes.', src: 'Commune de Roullens', url: 'https://www.roullens.fr/histoire-de-la-ville' },
    { y: 1793, s: 10, titre: 'Les terres de la marquise', recit: 'La marquise de Poulpry a quitté la France pendant la Révolution. L\'État prend ses terres de Roullens.', src: 'Commune de Roullens', url: 'https://www.roullens.fr/histoire-de-la-ville' },
    { y: 1944, s: 6, titre: 'Le drame de Baudrigue', recit: 'Le 19 août, la libération de Carcassonne approche. Au domaine de Baudrigue, des soldats allemands fusillent des résistants, puis font sauter un dépôt de munitions.', src: 'Commune de Roullens', url: 'https://www.roullens.fr/histoire-de-la-ville' },
  ] },
  // Pouzols-Minervois
  '11296': { L: [
    { y: 1157, s: 0, titre: 'Le village de Saint-Sernin', recit: 'Un texte cite le village sous le nom de Saint-Sernin, en latin. Son église porte toujours ce nom. Le village passe ensuite aux moines de Fontfroide.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102865' },
    { y: 1786, s: 10, titre: 'Un château tout neuf', recit: 'Monsieur de Gaillac, officier du roi et seigneur de Pouzols, fait bâtir le château actuel. Il se trouve à la place de l\'ancien.', src: 'Société d\'études scientifiques de l\'Aude', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3525' },
  ] },
  // Cépie
  '11090': { L: [
    { y: 1215, s: 0, titre: 'Un château est cité', recit: 'Un texte parle du château de Cépie. Son seigneur est l\'abbé de Lagrasse. Plus tard, le château devient une maison.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1891, s: 6, titre: 'L\'Aude déborde', recit: 'Le 25 octobre, l\'Aude monte jusqu\'au domaine de l\'Horte. Une marque verte, sur la façade, garde la hauteur de l\'eau.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://formation-reperesdecrues.developpement-durable.gouv.fr/export/624635/site' },
    { y: 1940, s: 6, titre: 'Une nouvelle crue', recit: 'Le 17 octobre, l\'Aude revient jusqu\'à la façade du domaine de l\'Horte. Une plaque le rappelle.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://formation-reperesdecrues.developpement-durable.gouv.fr/export/624635/site' },
  ] },
  // Thézan-des-Corbières
  '11390': { L: [
    { y: 1910, s: 6, titre: 'Une horloge pour le village', recit: 'Thézan construit son clocher, avec ses cloches et son horloge.', src: 'Office de tourisme Corbières Minervois', url: 'https://www.tourisme-corbieres-minervois.com/en/?p=46331' },
    { y: 1970, s: 6, titre: 'Thézan devient des Corbières', recit: 'Le village s\'appelait seulement Thézan. Cette année-là, il ajoute à son nom celui de son pays, les Corbières.', src: 'Geneawiki, histoire de la commune', url: 'https://fr.geneawiki.com/wiki/11390_-_Th%C3%A9zan-des-Corbi%C3%A8res' },
  ] },
  // Val-du-Faby
  '11131': { L: [
    { y: 1134, s: 0, titre: 'Rouvenac est cité', recit: 'Un texte parle de Rouvenac. C\'est l\'une des plus anciennes traces trouvées à ce jour sur la commune. Le nom de Fa, lui, apparaît au siècle suivant.', src: 'Office de tourisme des Pyrénées audoises', url: 'https://www.pyreneesaudoises.com/nos-villages/val-du-faby/' },
    { y: 1585, s: 0, titre: 'Rouvenac détruit', recit: 'Beaucoup d\'habitants de Rouvenac sont protestants. Pendant les guerres de Religion, le village est détruit une première fois. Il le sera encore en 1598.', src: 'Office de tourisme des Pyrénées audoises', url: 'https://www.pyreneesaudoises.com/nos-villages/val-du-faby/' },
    { y: 1904, s: 6, titre: 'On détourne le ruisseau', recit: 'À Fa, le ruisseau du Rial inonde le village. On creuse un canal pour le faire passer ailleurs.', src: 'Office de tourisme des Pyrénées audoises', url: 'https://www.pyreneesaudoises.com/nos-villages/val-du-faby/' },
    { y: 2019, s: 5, titre: 'Fa et Rouvenac se réunissent', recit: 'Le 1er janvier, les deux villages forment une seule commune. Elle prend le nom de leur vallée, le val du Faby.', src: 'Geneawiki, et office de tourisme', url: 'https://fr.geneawiki.com/wiki/11131_-_Val-du-Faby' },
  ] },
  // Fontcouverte
  '11148': { L: [
    { y: 911, s: 0, titre: 'Une réunion d\'évêques', recit: 'L\'archevêque de Narbonne réunit les évêques de la région dans l\'église de Fontcouverte. Celle d\'aujourd\'hui l\'a remplacée au XIIe siècle.', src: 'Commune de Fontcouverte', url: 'http://www.fontcouverte11.fr/la-commune/le-patrimoine/' },
    { y: 1597, s: 0, titre: 'Naissance de Jean-François Régis', recit: 'Jean-François Régis naît à Fontcouverte le 31 janvier. Ce prêtre aide les malades et les pauvres. L\'Église catholique en fait un saint en 1737.', src: 'Encyclopédie catholique (en anglais)', url: 'https://www.newadvent.org/cathen/08464a.htm' },
    { y: 1937, s: 6, titre: 'La piscine ouvre', recit: 'En juin, Fontcouverte inaugure sa piscine, longue de 25 mètres. On y organise même des compétitions. Elle ferme en 1999.', src: 'Commune de Fontcouverte', url: 'http://www.fontcouverte11.fr/la-commune/le-patrimoine/' },
  ] },
  // Montferrand
  '11243': { L: [
    { y: 1095, s: 0, titre: 'Un pape à Saint-Pierre ?', recit: 'Le pape Urbain II aurait béni l\'église de Saint-Pierre-d\'Alzonne, au pied du village. Mais aucun texte ne parle d\'elle avant le XVe siècle.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102778' },
    { y: 1213, s: 0, titre: 'Un château est cité', recit: 'Un texte parle du château de Montferrand. Le village domine le passage entre Toulouse et la Méditerranée.', src: 'Société d\'études scientifiques de l\'Aude', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1827, s: 10, titre: 'Un obélisque pour Riquet', recit: 'Après deux ans de travaux, un obélisque de 20 mètres est terminé sur les rochers de Naurouze. Il rend hommage à Pierre-Paul Riquet, le créateur du canal du Midi.', src: 'Aude Tourisme', url: 'https://www.audetourisme.com/en/fiche/montferrand/obelisque-de-riquet_TFOPCULAR011V507NAF/' },
  ] },
  // Mailhac
  '11212': { L: [
    { y: 1119, s: 0, titre: 'L\'église et le château sont cités', recit: 'Un texte parle de l\'église et du château de Mailhac. Au XIIIe siècle, le château appartient aux vicomtes de Narbonne.', src: 'Société d\'études scientifiques de l\'Aude', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1933, s: 6, titre: 'Des tombes sous les vignes', recit: 'Deux tombes très anciennes, d\'avant les Romains, sont fouillées à Mailhac. Des centaines d\'autres suivront. Odette et Jean Taffanel, jeunes vignerons, y consacrent leur vie.', src: 'Étude archéologique, et ministère de la Culture', url: 'https://core.ac.uk/download/223913329.pdf' },
    { y: 1976, s: 6, titre: 'Un cadeau à tous', recit: 'Odette et Jean Taffanel donnent à l\'État leurs terrains et tout ce qu\'ils ont découvert à Mailhac. Leur travail est connu dans toute l\'Europe.', src: 'Ministère de la Culture', url: 'https://www.culture.gouv.fr/switchToLanguage/411509/fre-FR' },
  ] },
  // Sainte-Valière
  '11366': { L: [
    { y: 1245, s: 0, titre: 'Le village vendu aux moines', recit: 'Olivier de Termes, un seigneur des Corbières, vend le château de Sainte-Valière à l\'abbaye de Fontfroide. Les moines gardent le village plus de quatre siècles.', src: 'Mairie de Sainte-Valière', url: 'https://www.mairie-sainte-valiere.fr/vie-au-village/patrimoine' },
    { y: 1683, s: 0, titre: 'Un habitant achète le village', recit: 'L\'abbaye de Fontfroide vend Sainte-Valière à Pierre Bousquat, qui s\'occupait déjà du village pour elle.', src: 'Mairie de Sainte-Valière', url: 'https://www.mairie-sainte-valiere.fr/vie-au-village/patrimoine' },
    { y: 1793, s: 10, titre: 'Mont-Floréal', recit: 'La Révolution ne veut plus de noms de saints. Sainte-Valière s\'appelle pour un temps Mont-Floréal.', src: 'Mairie de Sainte-Valière', url: 'https://www.mairie-sainte-valiere.fr/vie-au-village/patrimoine' },
    { y: 1938, s: 6, titre: 'La cave des 13 vents', recit: 'Les vignerons de Sainte-Valière construisent leur cave coopérative. Elle fait du vin jusqu\'en 2010. Des entreprises et des artistes y travaillent maintenant.', src: 'Mairie de Sainte-Valière', url: 'https://www.mairie-sainte-valiere.fr/vie-au-village/patrimoine' },
  ] },
  // Rustiques
  '11330': { L: [
    { y: 1739, s: 10, titre: 'Un seigneur sous l\'église', recit: 'Jean de Fontaines, seigneur de Rustiques, est enterré dans le chœur de l\'église Saint-Martin. Il laisse de l\'argent pour refaire le carrelage.', src: 'Paroisse Sainte-Trinité-en-Alaric', url: 'https://www.aude.catholique.fr/paroisses/sainte-trinite-en-alaric/pdf/eglise-saint-martin-rustiques-1.pdf' },
    { y: 1943, s: 6, titre: 'Une très vieille cloche', recit: 'La cloche de l\'église de Rustiques sonne depuis la fin du XVe siècle. L\'État la classe monument historique.', src: 'Paroisse Sainte-Trinité-en-Alaric', url: 'https://www.aude.catholique.fr/paroisses/sainte-trinite-en-alaric/pdf/eglise-saint-martin-rustiques-1.pdf' },
    { y: 2008, s: 5, titre: 'Deux nouvelles cloches', recit: 'Le 26 avril, l\'évêque de Carcassonne bénit deux cloches neuves pour l\'église de Rustiques. L\'une est dédiée à saint Martin, l\'autre à la Vierge Marie.', src: 'Paroisse Sainte-Trinité-en-Alaric', url: 'https://www.aude.catholique.fr/paroisses/sainte-trinite-en-alaric/pdf/eglise-saint-martin-rustiques-1.pdf' },
  ] },
  // Aigues-Vives
  '11001': { L: [
    { y: 1269, s: 0, titre: 'Une église est citée', recit: 'Des textes parlent d\'une première église à Aigues-Vives. Une haute tour carrée, sans doute du XIIe siècle, se dresse juste à côté.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102507' },
    { y: 1530, s: 0, titre: 'Une nouvelle église', recit: 'On bâtit l\'église Saint-Alexandre, celle d\'aujourd\'hui. Ses voûtes ont été refaites en 1872.', src: 'Ministère de la Culture, notice de l\'église', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102507' },
    { y: 1808, s: 10, titre: 'L\'étang voisin est asséché', recit: 'Aigues-Vives possède une part du grand étang de Marseillette. Marie-Anne Coppinger, une veuve venue d\'Irlande, le fait vider en quatre ans. Des champs remplacent l\'eau.', src: 'Commune d\'Aigues-Vives, page sur l\'étang', url: 'https://aiguesvives11.fr/letang-asseche-de-marseillette' },
  ] },
  // Saint-Denis
  '11339': { L: [
    { y: 1293, s: 0, titre: 'Une bastide protégée par le roi', recit: 'Le plus ancien document qui cite Saint-Denis date de cette année-là : le roi a accordé des privilèges aux habitants de cette bastide, une petite ville neuve. Deux consuls en font la liste pour les protéger.', src: 'Commune de Saint-Denis', url: 'https://saintdenis-aude.fr/fondation-de-saint-denis/' },
    { y: 1300, s: 0, titre: 'Une forêt pour les habitants', recit: 'Le 7 février, le roi donne la forêt de la Serre aux habitants de Saint-Denis, sans rien leur demander en échange.', src: 'Commune de Saint-Denis', url: 'https://saintdenis-aude.fr/fondation-de-saint-denis/' },
    { y: 1631, s: 0, titre: 'Une moitié pour les habitants', recit: 'La seigneurie de Saint-Denis est partagée en deux : une moitié pour le marquis de Saissac, l\'autre pour la communauté des habitants. Plus tard, la communauté devient son propre seigneur.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
  ] },
  // Paziols
  '11276': { L: [
    { y: 1257, s: 0, titre: 'Un seigneur vend aux moines', recit: 'Olivier de Termes vend Paziols à l\'abbaye de Fontfroide. Les moines gardent le village jusqu\'en 1701.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3525' },
    { y: 1913, s: 6, titre: 'Les vignerons s\'unissent', recit: 'Le 24 décembre, les vignerons de Paziols fondent leur cave coopérative. Le bâtiment se construit de 1914 à 1917, pendant la guerre, et reçoit un toit en béton armé.', src: 'Caves coopératives de France', url: 'https://www.cavescooperatives.fr/article-22063345.html' },
  ] },
  // Escales
  '11126': { L: [
    { y: 979, s: 0, titre: 'Une première chapelle', recit: 'Un texte cite une chapelle à Escales. L\'église actuelle la remplace vers la fin du XIe siècle. Son autel est taillé dans un sarcophage de l\'époque romaine.', src: 'Mairie d\'Escales', url: 'https://www.mairie-escales.fr/patrimoine/2/leglise' },
    { y: 1231, s: 0, titre: 'Le village est vendu', recit: 'Les chanoines de Saint-Just, à Narbonne, vendent la seigneurie d\'Escales.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence' },
  ] },
  // Roubia
  '11324': { L: [
    { y: 858, s: 0, titre: 'Un cadeau du roi', recit: 'Le roi de France donne Roubia à un homme nommé Isembert. En 1038, le village passe à l\'abbaye de Lagrasse.', src: 'Commune de Roubia', url: 'https://www.roubia.fr/l%E2%80%99histoire' },
    { y: 1690, s: 0, titre: 'Un pont sur le canal', recit: 'Le canal du Midi passe à Roubia. Cette année-là, on construit l\'arche du pont en pierre de taille.', src: 'Commune de Roubia', url: 'https://www.roubia.fr/l%E2%80%99histoire' },
    { y: 1833, s: 10, titre: 'L\'école au-dessus du four', recit: 'Roubia construit sa maison d\'école, avec une classe et un logement pour l\'instituteur, juste au-dessus du four communal.', src: 'Commune de Roubia', url: 'https://www.roubia.fr/l%E2%80%99histoire' },
    { y: 1898, s: 6, titre: 'La poste arrive en bateau', recit: 'Un service de barques transporte le courrier sur le canal du Midi, et des barques de marchands passent à Roubia. L\'électricité arrive deux ans plus tard.', src: 'Commune de Roubia', url: 'https://www.roubia.fr/l%E2%80%99histoire' },
  ] },
  // Couffoulens
  '11102': { L: [
    { y: 1063, s: 0, titre: 'Un village fortifié', recit: 'Un texte cite pour la première fois le site fortifié de Couffoulens. Il dépend alors des comtes de Carcassonne.', src: 'Ministère de la Culture, notice PA00102659', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102659' },
    { y: 1215, s: 0, titre: 'Un nouveau maître', recit: 'Après la croisade contre les cathares, Couffoulens est donné à Simon de Montfort, le chef des croisés. Le village revient à l\'un de ses lieutenants, Pierre de Voisins.', src: 'Ministère de la Culture, notice PA00102659', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102659' },
    { y: 1793, s: 10, titre: 'Le château change de mains', recit: 'Confisqué pendant la Révolution, le château de Couffoulens est acheté par Étienne Sarrand. Sa famille se le transmet depuis huit générations.', src: 'Château de Couffoulens', url: 'https://chateaudecouffoulens.fr/' },
  ] },
  // Magrie
  '11211': { L: [
    { y: 1036, s: 0, titre: 'Le nom apparaît', recit: 'C\'est la plus ancienne trace écrite connue du nom de Magrie.', src: 'Commune de Magrie', url: 'https://magrie.fr/decouverte-du-village/patrimoine/' },
    { y: 1174, s: 0, titre: 'Donné aux Hospitaliers', recit: 'L\'archevêque Pons donne l\'église et le château de Magrie aux Hospitaliers de Saint-Jean de Jérusalem, des moines soldats.', src: 'Commune de Magrie', url: 'https://magrie.fr/decouverte-du-village/patrimoine/' },
    { y: 1857, s: 6, titre: 'Deux cadrans pour 22 francs', recit: 'Le 2 novembre, le peintre Villanou est chargé de peindre deux cadrans solaires à Magrie. Le travail est payé 22 francs.', src: 'Commune de Magrie', url: 'https://magrie.fr/decouverte-du-village/patrimoine/' },
    { y: 1882, s: 6, titre: 'La fontaine du 14 juillet', recit: 'Magrie inaugure la fontaine du village le jour de la fête nationale. Sa statue suit un modèle du sculpteur Carrier-Belleuse.', src: 'Commune de Magrie', url: 'https://magrie.fr/decouverte-du-village/patrimoine/' },
  ] },
  // Montazels
  '11240': { L: [
    { y: 1352, s: 0, titre: 'Un village fortifié', recit: 'Un registre cite le « castrum » de Montazels, c\'est-à-dire un village fortifié. Le lieu était sans doute habité bien avant.', src: 'Commune de Montazels', url: 'https://montazels.fr/le-village/' },
    { y: 1751, s: 10, titre: 'La fontaine du Griffoul', recit: 'Trois artisans du pays commencent la grande fontaine ronde de Montazels, appelée le Griffoul. Les travaux se terminent en 1784.', src: 'Ministère de la Culture, notice PA00102775', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102775' },
    { y: 1852, s: 10, titre: 'Un futur curé célèbre', recit: 'Bérenger Saunière naît à Montazels. Devenu curé de Rennes-le-Château, il inspire de nombreuses légendes de trésor.', src: 'Commune de Montazels', url: 'https://montazels.fr/le-village/' },
    { y: 1939, s: 6, titre: 'Six cents réfugiés à l\'abri', recit: 'Montazels accueille environ 600 réfugiés espagnols, surtout des femmes et des enfants, qui fuient la fin de la guerre d\'Espagne. Ils dorment sur la paille dans l\'ancienne usine de chapeaux, de février 1939 à mai 1940.', src: 'Commune de Montazels', url: 'https://montazels.fr/le-village/' },
  ] },
  // Villardonnel
  '11413': { L: [
    { y: 1725, s: 10, titre: 'La seigneurie est vendue', recit: 'La famille de Voisins vend la seigneurie de Villardonnel au seigneur de Canecaude, un hameau voisin. À l\'origine, le village appartenait à l\'abbaye de Montolieu.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1759, s: 10, titre: 'Le curé raconte l\'ancien fort', recit: 'Le curé de Villardonnel écrit que les restes d\'un vieux fort et d\'une tour ont été rasés deux ans plus tôt.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1786, s: 10, titre: 'Le dernier seigneur', recit: 'Antoine Mahul achète la seigneurie de Villardonnel. Trois ans avant la Révolution, c\'est le dernier seigneur du village.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
  ] },
  // Puivert
  '11303': { L: [
    { y: 1279, s: 0, titre: 'Le lac se vide d\'un coup', recit: 'Un lac s\'étendait au pied de Puivert. D\'après les chroniqueurs, son barrage naturel cède cette année-là et l\'eau ravage la vallée jusqu\'à Mirepoix.', src: 'Château de Puivert', url: 'https://chateau-de-puivert.com/' },
    { y: 1310, s: 0, titre: 'Le château des musiciens', recit: 'On date de cette année-là le grand donjon de Puivert. Dans une salle, des personnages sculptés jouent de la cornemuse, du luth ou du tambourin.', src: 'Château de Puivert', url: 'https://chateau-de-puivert.com/' },
    { y: 1907, s: 6, titre: 'Le château est protégé', recit: 'Le château de Puivert, en partie démoli, est classé monument historique.', src: 'Château de Puivert', url: 'https://chateau-de-puivert.com/' },
  ] },
  // La Digne-d'Aval
  '11120': { L: [
    { y: 1162, s: 0, titre: 'Le village apparaît', recit: 'C\'est la date des premiers écrits connus sur La Digne.', src: 'Site sur La Digne-d\'Aval, page patrimoine', url: 'https://digne-aval.pagesperso-orange.fr/pages/decouvertes/patrimoine.htm' },
    { y: 1232, s: 0, titre: 'Un château disparu', recit: 'Un texte cite le château de La Digne-d\'Aval. Il n\'en reste rien. Une porte de la première enceinte, le portail du Midi, est encore là.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence' },
    { y: 1789, s: 10, titre: 'Un nom définitif', recit: 'Pendant la Révolution, le village reçoit le nom qu\'il porte encore : La Digne-d\'Aval.', src: 'Site sur La Digne-d\'Aval, page patrimoine', url: 'https://digne-aval.pagesperso-orange.fr/pages/decouvertes/patrimoine.htm' },
  ] },
  // Castelnau-d'Aude
  '11077': { L: [
    { y: 1262, s: 0, titre: 'Le seigneur perd son village', recit: 'En avril, le sénéchal de Carcassonne, qui juge au nom du roi, confisque la seigneurie de Castelnau. Elle est donnée à Philippe de Montfort.', src: 'Commune de Castelnau-d\'Aude', url: 'https://www.castelnaudaude.fr/votre-ville/histoire-de-castelnau-daude' },
    { y: 1355, s: 0, titre: 'Le Prince Noir passe', recit: 'Le 7 novembre, l\'armée anglaise du Prince Noir passe près de Castelnau. Rien ne prouve que le village ait été ravagé.', src: 'Commune de Castelnau-d\'Aude', url: 'https://www.castelnaudaude.fr/votre-ville/histoire-de-castelnau-daude' },
    { y: 1761, s: 10, titre: 'Un étang devient un champ', recit: 'Le marquis de Castries hérite du domaine. Il fait assécher un ancien étang pour le mettre en culture.', src: 'Commune de Castelnau-d\'Aude', url: 'https://www.castelnaudaude.fr/votre-ville/histoire-de-castelnau-daude' },
  ] },
  // Saint-Michel-de-Lanès
  '11359': { L: [
    { y: 1175, s: 0, titre: 'Une église sur la hauteur', recit: 'Un texte cite pour la première fois une église à Saint-Michel-de-Lanès. Elle est reconstruite dans la seconde moitié du XVe siècle.', src: 'Ministère de la Culture, notice PA00102888', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102888' },
    { y: 1212, s: 0, titre: 'Simon de Montfort au château', recit: 'Pendant la croisade contre les cathares, son chef, Simon de Montfort, occupe le château de Saint-Michel-de-Lanès.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
  ] },
  // Issel
  '11175': { L: [
    { y: 1377, s: 0, titre: 'Le village des potiers', recit: 'Jean Gabalda, venu d\'une famille italienne, installe une fabrique de poteries à Issel. La terre du village supporte bien le feu. La cassole, le plat du cassoulet, y serait née.', src: 'Couleur Lauragais, article sur la poterie', url: 'https://couleur-lauragais.fr/pages/journaux/2009/cl111/special-decoration.html' },
    { y: 1621, s: 0, titre: 'Des gardes à la porte', recit: 'À Issel, on transforme la conciergerie, le bâtiment de l\'entrée, pour y loger des gardes.', src: 'Couleur Lauragais, balade à Issel', url: 'https://couleur-lauragais.fr/pages/journaux/2000/cl20/balade.htm' },
  ] },
  // Axat
  '11021': { L: [
    { y: 1900, s: 6, titre: 'L\'électricité part des gorges', recit: 'Le 25 décembre, l\'ingénieur Joachim Estrade met en route l\'usine Saint-Georges, près d\'Axat. L\'eau de l\'Aude y fabrique du courant. Dès 1901, plus de cent communes en profitent.', src: 'Site Teuliere, histoire de l\'usine Saint-Georges', url: 'https://teuliere.github.io/st-georges/usine-st-georges.html' },
    { y: 1904, s: 6, titre: 'Le train arrive', recit: 'Le 22 mai, la ligne de chemin de fer de Quillan à Saint-Paul-de-Fenouillet ouvre. Le train s\'arrête à Axat.', src: 'Site Teuliere, histoire de la voie ferrée', url: 'https://teuliere.github.io/voie-ferree-historique/voie-ferree-historique.html' },
  ] },
  // Fontiers-Cabardès
  '11150': { L: [
    { y: 1269, s: 0, titre: 'Une église loin du village', recit: 'Un texte cite l\'église de Fontiers. Elle se trouve à une demi-lieue du village, environ deux kilomètres. Peu à peu, les habitants cessent d\'y aller.', src: 'Ministère de la Culture, notice PA00102692', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102692' },
    { y: 1535, s: 0, titre: 'Une chapelle de plus', recit: 'On construit une chapelle dans l\'église Saint-Clément de Fontiers. Les travaux durent jusqu\'en 1537.', src: 'Site de Fontiers-Cabardès', url: 'https://www.fontiers-cabardes.com/le-patrimoine/' },
    { y: 1727, s: 10, titre: 'La fontaine de l\'Horloge', recit: 'Cette date est celle de la fontaine placée à côté de la tour de l\'Horloge. Le haut de la fontaine est refait en 1821.', src: 'Site de Fontiers-Cabardès', url: 'https://www.fontiers-cabardes.com/le-patrimoine/' },
    { y: 1974, s: 6, titre: 'Dix-sept cloches', recit: 'Le fondeur Dominique Bolife fabrique les dix-sept cloches qui sonnent dans le clocher de Fontiers-Cabardès.', src: 'Site de Fontiers-Cabardès', url: 'https://www.fontiers-cabardes.com/le-patrimoine/' },
  ] },
  // Peyrens
  '11284': { L: [
    { y: 1610, s: 0, titre: 'Le village revient au roi', recit: 'Louis XIII devient roi de France. Cette année-là, la seigneurie de Peyrens revient à la couronne.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3525' },
    { y: 1890, s: 6, titre: 'Le vieux château tombe', recit: 'Vers cette date, on démolit l\'ancien château de Peyrens, qui se trouvait devant la mairie.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3525' },
  ] },
  // Laurabuc
  '11195': { L: [
    { y: 1227, s: 0, titre: 'Le nom apparaît', recit: 'C\'est la plus ancienne trace écrite connue du village. Un texte en latin l\'appelle « Sanctus Petrus de Lauriaco Bug ».', src: 'Couleur Lauragais, histoire de Laurabuc', url: 'https://www.couleur-lauragais.fr/pages/journaux/2010/cl122/histoire.html' },
    { y: 1854, s: 10, titre: 'Un calvaire contre le choléra', recit: 'En 1835, une épidémie de choléra frappe le Lauragais et les habitants de Laurabuc font un vœu. Leur calvaire est inauguré cette année-là.', src: 'Couleur Lauragais, histoire de Laurabuc', url: 'https://www.couleur-lauragais.fr/pages/journaux/2010/cl122/histoire.html' },
    { y: 2000, s: 5, titre: 'La chapelle renaît', recit: 'Des apprentis reconstruisent à l\'identique la chapelle de Laurabuc, achevée en 1871 en haut de la colline.', src: 'Couleur Lauragais, histoire de Laurabuc', url: 'https://www.couleur-lauragais.fr/pages/journaux/2010/cl122/histoire.html' },
  ] },
  // Aragon
  '11011': { L: [
    { y: 1287, s: 0, titre: 'Un village fortifié', recit: 'Les textes citent le « castrum » d\'Aragon, c\'est-à-dire le village fortifié. Depuis la croisade contre les cathares, il appartient au roi, qui le confie à des seigneurs.', src: 'Ministère de la Culture, notice PA00102536', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102536' },
    { y: 1317, s: 0, titre: 'La paroisse dans une lettre du pape', recit: 'En avril, une lettre officielle du pape Jean XXII cite Aragon parmi les paroisses.', src: 'Aragon en Cabardès', url: 'https://aragonencabardes.fr/patrimoine-bati/' },
    { y: 1988, s: 6, titre: 'Un plafond peint retrouvé', recit: 'Dans l\'église d\'Aragon, on redécouvre le décor peint de la charpente. Il date du début du XIVe siècle.', src: 'Aragon en Cabardès', url: 'https://aragonencabardes.fr/patrimoine-bati/' },
  ] },
  // Verzeille
  '11408': { L: [
    { y: 1119, s: 0, titre: 'Le château des comtes', recit: 'Un texte cite le château de Verzeille, qui appartient aux comtes de Carcassonne. Il n\'en reste aujourd\'hui qu\'un pan de mur.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1215, s: 0, titre: 'Les moines de Lagrasse', recit: 'L\'abbaye de Lagrasse devient seigneur de Verzeille. Elle garde le village jusqu\'en 1790, pendant la Révolution.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 2018, s: 5, titre: 'Le Lauquet déborde', recit: 'Le 15 octobre, la rivière du Lauquet sort de son lit à Verzeille. Un repère garde la trace de la hauteur de l\'eau.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/site/route-du-lauquet-1' },
  ] },
  // Malras
  '11214': { L: [
    { y: 1264, s: 0, titre: 'Le seigneur de Puivert', recit: 'Vers cette date, Jean de Bruyères, seigneur de Puivert, tient aussi Malras. Sa famille garde le village plus d\'un siècle.', src: 'Site sur l\'histoire de Malras', url: 'https://malras.e-monsite.com/pages/histoire-de-malras.html' },
    { y: 1558, s: 0, titre: 'Limoux vote à Malras', recit: 'La peste frappe la région. Les habitants de Limoux se réunissent à Malras pour élire leurs consuls, les responsables de la ville.', src: 'Site sur l\'histoire de Malras', url: 'https://malras.e-monsite.com/pages/histoire-de-malras.html' },
    { y: 1717, s: 10, titre: 'Une nouvelle famille au château', recit: 'Vers cette date, la famille de Jarland achète la seigneurie de Malras. Elle agrandit l\'église et reste jusqu\'à la Révolution.', src: 'Site sur l\'histoire de Malras', url: 'https://malras.e-monsite.com/pages/histoire-de-malras.html' },
  ] },
  // Talairan
  '11386': { L: [
    { y: 1271, s: 0, titre: 'Un village fortifié', recit: 'Un texte cite pour la première fois le « castrum » de Talairan, c\'est-à-dire le village fortifié.', src: 'Communauté de communes, page sur Talairan', url: 'https://www.ccrlcm.fr/territoire/communes/annuaire-communes/talairan' },
    { y: 1665, s: 0, titre: 'La chapelle de l\'Aire', recit: 'C\'est la plus ancienne trace écrite de la chapelle Notre-Dame-de-l\'Aire, à Talairan. Le bâtiment est bien plus vieux : il remonte aux XIIIe et XIVe siècles.', src: 'Ministère de la Culture, notice PA00102906', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102906' },
    { y: 1794, s: 10, titre: 'Le château confisqué', recit: 'Pendant la Révolution, le château de Talairan est confisqué à son propriétaire, Davisard.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3528' },
  ] },
  // Sainte-Colombe-sur-l'Hers
  '11336': { L: [
    { y: 1845, s: 10, titre: 'Le pays des peignes', recit: 'Le 21 mars, le maire de Sainte-Colombe décrit au préfet l\'industrie du peigne. Une machine à tailler les dents, apparue en 1843, commence à remplacer le travail à la main.', src: 'Ministère de la Culture, fiche sur les peignes en corne', url: 'https://www.culture.gouv.fr/Media/Medias-creation-rapide/La-fabrication-de-peignes-de-toilette-en-corne-naturelle.pdf' },
    { y: 1947, s: 6, titre: 'Le feu à l\'usine', recit: 'Un incendie touche l\'usine de peignes Gramont, à Sainte-Colombe-sur-l\'Hers.', src: 'Ministère de la Culture, fiche sur les peignes en corne', url: 'https://www.culture.gouv.fr/Media/Medias-creation-rapide/La-fabrication-de-peignes-de-toilette-en-corne-naturelle.pdf' },
    { y: 1965, s: 6, titre: 'La fin des peignes en bois', recit: 'L\'usine Gramont ferme à Sainte-Colombe-sur-l\'Hers. Elle vendait ses peignes en bois jusqu\'au Maghreb, et ces ventes se sont arrêtées.', src: 'Ministère de la Culture, fiche sur les peignes en corne', url: 'https://www.culture.gouv.fr/Media/Medias-creation-rapide/La-fabrication-de-peignes-de-toilette-en-corne-naturelle.pdf' },
  ] },
  // Villesèquelande
  '11437': { L: [
    { y: 1355, s: 0, titre: 'Brûlé par le Prince Noir', recit: 'L\'armée anglaise du Prince Noir brûle le village, qui s\'appelle alors Villesèque. Les survivants le reconstruisent à l\'endroit où se trouve Villesèquelande aujourd\'hui.', src: 'Commune de Villesèquelande', url: 'https://www.villesequelande.com/notre-histoire/' },
    { y: 1438, s: 0, titre: 'Les routiers attaquent', recit: 'Le chef de guerre Rodrigue de Villandrando force l\'entrée du village avec ses soldats. L\'église Sainte-Marie est détruite.', src: 'Commune de Villesèquelande', url: 'https://www.villesequelande.com/notre-histoire/' },
    { y: 1744, s: 10, titre: 'Maire, une charge qui s\'achète', recit: 'Jean Escargueil achète la charge de maire de Villesèquelande. C\'est le roi qui l\'installe dans cette fonction.', src: 'Commune de Villesèquelande', url: 'https://www.villesequelande.com/notre-histoire/' },
  ] },
  // Saint-Couat-d'Aude
  '11337': { L: [
    { y: 814, s: 0, titre: 'Une petite église de moines', recit: 'Un texte cite pour la première fois l\'église Saint-Cucufat, à Saint-Couat. Elle dépend de l\'abbaye de Lagrasse.', src: 'Ministère de la Culture, notice PA00102881', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102881' },
    { y: 1215, s: 0, titre: 'Un château au village', recit: 'Un texte cite le château de Saint-Couat. Il a beaucoup changé depuis, et il en reste un mur avec une porte du XVIIe siècle.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1882, s: 6, titre: 'L\'église voit plus clair', recit: 'À Saint-Couat, on refait l\'extérieur du chœur de l\'église et on agrandit les fenêtres.', src: 'Ministère de la Culture, notice PA00102881', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102881' },
  ] },
  // Villespy
  '11439': { L: [
    { y: 1159, s: 0, titre: 'Le moulin de la Rouquette', recit: 'Les Hospitaliers, des moines soldats, construisent le moulin de la Rouquette à Villespy.', src: 'Mairie de Villespy', url: 'https://www.villespy.fr/histoire/histoire-d%C3%A9taill%C3%A9e/' },
    { y: 1565, s: 0, titre: 'Le roi passe au château', recit: 'Le 27 janvier, le jeune roi Charles IX et sa suite sont reçus au château de Villespy, pendant leur grand voyage en France.', src: 'Mairie de Villespy', url: 'https://www.villespy.fr/histoire/histoire-d%C3%A9taill%C3%A9e/' },
    { y: 1573, s: 0, titre: 'Le château est pris', recit: 'Pendant les guerres de Religion, les protestants s\'emparent du château de Villespy, le 6 juin. Le village est repris en 1575.', src: 'Mairie de Villespy', url: 'https://www.villespy.fr/histoire/histoire-d%C3%A9taill%C3%A9e/' },
    { y: 1775, s: 10, titre: 'Des toilettes pour tous', recit: 'Le 6 décembre, Villespy décide de créer ses premières toilettes publiques.', src: 'Mairie de Villespy', url: 'https://www.villespy.fr/histoire/histoire-d%C3%A9taill%C3%A9e/' },
    { y: 1881, s: 6, titre: 'L\'eau dans les rues', recit: 'Le 20 mars, la commune de Villespy vote la création de fontaines publiques, alimentées par la source de Fitou. En juillet, elle crée aussi une école de filles.', src: 'Mairie de Villespy', url: 'https://www.villespy.fr/histoire/histoire-d%C3%A9taill%C3%A9e/' },
  ] },
  // Argens-Minervois
  '11013': { L: [
    { y: 1880, s: 6, titre: 'Une nouvelle église', recit: 'Argens-Minervois construit son église paroissiale.', src: 'Les Cahiers de Minerve', url: 'http://cahiers.de.minerve.pagesperso-orange.fr/HTML/cdf_lezignancarcassonne.html' },
    { y: 1908, s: 6, titre: 'Un pont sur l\'Aude', recit: 'Le nouveau pont sur l\'Aude sort Argens-Minervois de son isolement. Un tramway passait déjà près du village depuis 1902.', src: 'Les Cahiers de Minerve', url: 'http://cahiers.de.minerve.pagesperso-orange.fr/HTML/cdf_lezignancarcassonne.html' },
  ] },
  // Labécède-Lauragais
  '11181': { L: [
    { y: 1227, s: 0, titre: 'Un siège terrible', recit: 'L\'armée du roi, menée par Humbert de Beaujeu, assiège Labécède, où vivent des cathares. Le village tombe. Des défenseurs sont massacrés et des cathares sont brûlés. Les femmes et les jeunes enfants sont épargnés.', src: 'Catharisme.eu, page sur Labécède', url: 'https://www.catharisme.eu/decouverte/tourisme-culturel/labecede-lauragais/' },
    { y: 1305, s: 0, titre: 'Les habitants emmenés', recit: 'Geoffroy d\'Ablis, juge de l\'Église contre les cathares, fait arrêter des habitants de Labécède. On les emmène à Carcassonne pour les interroger.', src: 'Catharisme.eu, page sur Labécède', url: 'https://www.catharisme.eu/decouverte/tourisme-culturel/labecede-lauragais/' },
    { y: 1932, s: 6, titre: 'Apprendre à planer', recit: 'On commence à former des pilotes de planeur dans la Montagne Noire, entre Labécède et Vaudreuille. Le centre devient une école nationale le 31 août 1944 et ferme en 1980.', src: 'Ministère de la Culture, notice PA11000040', url: 'https://pop.culture.gouv.fr/notice/merimee/PA11000040' },
  ] },
  // Salsigne
  '11372': { L: [
    { y: 1360, s: 0, titre: 'Une tour pour surveiller', recit: 'Un texte cite le château de Salsigne. Une petite tour de guet, prise aujourd\'hui dans une maison, en serait le reste. Le roi est alors le seigneur du pays.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1892, s: 6, titre: 'De l\'or dans la montagne', recit: 'On découvre de l\'or à Salsigne. La montagne va devenir une mine pour plus d\'un siècle.', src: 'Cour des comptes, rapport sur les mines d\'or de Salsigne', url: 'https://www.ccomptes.fr/sites/default/files/EzPublish/MinesOrSalsigne.pdf' },
    { y: 1924, s: 6, titre: 'Une grande société minière', recit: 'Des capitaux français et belges créent la Société des mines et produits chimiques de Salsigne.', src: 'Cour des comptes, rapport sur les mines d\'or de Salsigne', url: 'https://www.ccomptes.fr/sites/default/files/EzPublish/MinesOrSalsigne.pdf' },
    { y: 2004, s: 5, titre: 'La mine s\'arrête', recit: 'L\'arrêt définitif de la mine d\'or de Salsigne, la dernière de France, est prévu cette année-là. Elle laisse des sols et une rivière, l\'Orbiel, durablement pollués à l\'arsenic.', src: 'Cour des comptes, rapport sur les mines d\'or de Salsigne', url: 'https://www.ccomptes.fr/sites/default/files/EzPublish/MinesOrSalsigne.pdf' },
  ] },
  // Cenne-Monestiés
  '11089': { L: [
    { y: 1556, s: 0, titre: 'La reine vend le village', recit: 'Catherine de Médicis vend la seigneurie de Cenne à Jehan Roques. Elle garde le droit de la racheter.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3518' },
    { y: 1640, s: 0, titre: 'Le village vit du drap', recit: 'Cenne a été détruite deux fois pendant les guerres de Religion. À partir de cette date, elle renaît grâce à l\'industrie textile.', src: 'Commune de Cenne-Monestiés', url: 'https://www.cenne-monesties.com/patrimoine-industriel' },
    { y: 1758, s: 10, titre: 'Manufacture royale', recit: 'Une fabrique de drap de Cenne devient manufacture royale. Elle a le droit de vendre à l\'étranger.', src: 'Commune de Cenne-Monestiés', url: 'https://www.cenne-monesties.com/patrimoine-industriel' },
    { y: 1885, s: 6, titre: 'Un barrage pour les usines', recit: 'Chaque été, l\'eau manque et les ouvriers de Cenne-Monestiés sont au chômage. Un barrage est construit pour limiter le problème.', src: 'Commune de Cenne-Monestiés', url: 'https://www.cenne-monesties.com/patrimoine-industriel' },
  ] },
  // Villesèque-des-Corbières
  '11436': { L: [
    { y: 817, s: 0, titre: 'La chapelle de Gléon', recit: 'C\'est la date du plus ancien texte connu sur la chapelle de Gléon, près de Villesèque. Le bâtiment actuel est plus récent.', src: 'Ministère de la Culture, notice PA00102927', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102927' },
    { y: 1271, s: 0, titre: 'Un château au village', recit: 'Un texte cite le château de Villesèque. Il n\'en reste que quelques pans de mur.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1888, s: 6, titre: 'Une église sous la vigne', recit: 'Vers cette date, on découvre près de la chapelle de Gléon les fondations d\'une église plus ancienne. Elles ont disparu depuis, quand on a planté une vigne.', src: 'Ministère de la Culture, notice PA00102927', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102927' },
  ] },
  // Belcaire
  '11028': { L: [
    { y: 1574, s: 0, titre: 'Le château brûle', recit: 'Pendant les guerres de Religion, le château de Belcaire est incendié. On le rebâtit sous le roi Henri IV.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1695, s: 0, titre: 'Une date sur la porte', recit: 'Cette date est gravée sur la porte du petit manoir de Belcaire. Il a sans doute été bâti par des bourgeois devenus riches.', src: 'Ministère de la Culture, notice PA00102554', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102554' },
  ] },
  // Brousses-et-Villaret
  '11052': { L: [
    { y: 1270, s: 0, titre: 'Un château près du village', recit: 'Un texte cite le château de Brousses. En 1789, on voyait encore ses ruines au nord-ouest du village.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1698, s: 0, titre: 'Le premier papetier', recit: 'La famille Polère installe le premier papetier de Brousses, au bord de la rivière.', src: 'Fédération des moulins de France', url: 'https://fdmf.fr/moulins-de-france/liste-moulin/france/occitanie/aude/moulin-de-brousses/' },
    { y: 1877, s: 6, titre: 'La famille Chaïla au moulin', recit: 'La famille Chaïla s\'installe au moulin à papier de Brousses. Elle y est encore aujourd\'hui.', src: 'Fédération des moulins de France', url: 'https://fdmf.fr/moulins-de-france/liste-moulin/france/occitanie/aude/moulin-de-brousses/' },
    { y: 1981, s: 6, titre: 'La machine s\'arrête', recit: 'La machine à papier du moulin de Brousses s\'arrête. En avril 1994, une association rouvre le moulin et le fait visiter.', src: 'Fédération des moulins de France', url: 'https://fdmf.fr/moulins-de-france/liste-moulin/france/occitanie/aude/moulin-de-brousses/' },
  ] },
  // Montmaur
  '11252': { L: [
    { y: 1211, s: 0, titre: 'Pris par les croisés', recit: 'L\'armée de Simon de Montfort, le chef de la croisade contre les cathares, s\'empare de Montmaur. Elle doit le reprendre l\'année suivante.', src: 'Commune de Montmaur', url: 'https://commune-montmaur.fr/village/tourisme/le-chateau/' },
    { y: 1495, s: 0, titre: 'Un château aux quatre tours', recit: 'On commence à construire le château de Montmaur que l\'on voit aujourd\'hui.', src: 'Commune de Montmaur', url: 'https://commune-montmaur.fr/village/tourisme/le-chateau/' },
    { y: 1628, s: 0, titre: 'Sauvé pour 18 000 livres', recit: 'Le 16 mars, le château de Montmaur est pris d\'assaut. Richelieu veut le faire détruire. Raymond Cau et Germain Touzet paient 18 000 livres pour le sauver.', src: 'Commune de Montmaur', url: 'https://commune-montmaur.fr/village/tourisme/le-chateau/' },
  ] },
  // Camplong-d'Aude
  '11064': { L: [
    { y: 1118, s: 0, titre: 'Le château de l\'abbé', recit: 'Un texte cite le château de Camplong. Son seigneur est l\'abbé de Lagrasse.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3518' },
    { y: 1729, s: 10, titre: 'Un mariage et un village', recit: 'La seigneurie de Camplong passe de la famille Doustet de Cucugnan à la famille Degrave, grâce à un mariage.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3518' },
    { y: 1932, s: 6, titre: 'Les vignerons s\'unissent', recit: 'Les vignerons de Camplong fondent leur cave coopérative.', src: 'Caves coopératives de France', url: 'https://www.cavescooperatives.fr/article-20439990.html' },
  ] },
  // Souilhe
  '11383': { L: [
    { y: 1580, s: 0, titre: 'Pris puis repris', recit: 'Pendant les guerres de Religion, les protestants prennent Souilhe. Les catholiques le reprennent l\'année suivante.', src: 'Site sur Souilhe en cartes postales', url: 'https://sgdelestaing.pagesperso-orange.fr/Francais/CPSouilhe.htm' },
    { y: 1687, s: 0, titre: 'Un château pour le village', recit: 'On construit le château de Souilhe. Il appartient aujourd\'hui à la commune.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1818, s: 10, titre: 'Le dernier seigneur', recit: 'Bertrand de Molleville, ancien ministre de la Marine du roi Louis XVI et dernier seigneur de Souilhe, meurt cette année-là.', src: 'Site sur Souilhe en cartes postales', url: 'https://sgdelestaing.pagesperso-orange.fr/Francais/CPSouilhe.htm' },
  ] },
  // Floure
  '11146': { L: [
    { y: 1508, s: 0, titre: 'Un château et une prison', recit: 'Le 20 mars, Jean de Courcelles, seigneur de Floure, reçoit l\'autorisation de bâtir un château. Il doit aussi servir de prison.', src: 'Commune de Floure', url: 'https://floure.fr/le-chateau-de-floure/' },
    { y: 1993, s: 5, titre: 'Le château devient hôtel', recit: 'Après avoir été la maison de l\'écrivain Gaston Bonheur, le château de Floure devient un hôtel.', src: 'Commune de Floure', url: 'https://floure.fr/le-chateau-de-floure/' },
  ] },
  // Alet-les-Bains
  '11008': { L: [
    { y: 813, s: 0, titre: 'Une abbaye au bord de l\'Aude', recit: 'D\'après un acte de cette date, le comte de Barcelone et son épouse fondent l\'abbaye Notre-Dame d\'Alet.', src: 'Ministère de la Culture, notice PA00102514', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102514' },
    { y: 1318, s: 0, titre: 'Alet a son évêque', recit: 'Le pape Jean XXII crée un évêché à Alet. L\'église de l\'abbaye devient une cathédrale.', src: 'Guide de visite de l\'abbaye d\'Alet', url: 'https://cdt11.media.tourinsoft.eu/upload/guide-de-visite-alet-fr.pdf' },
    { y: 1577, s: 0, titre: 'L\'abbaye brûle', recit: 'Pendant les guerres de Religion, l\'abbaye d\'Alet est incendiée. Ses ruines sont toujours au cœur du village.', src: 'Région Occitanie, inventaire du patrimoine', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA11000274' },
    { y: 1637, s: 0, titre: 'L\'évêque bâtisseur', recit: 'Nicolas Pavillon devient évêque d\'Alet. Il fait construire un hôpital et le pont sur l\'Aude.', src: 'Guide de visite de l\'abbaye d\'Alet', url: 'https://cdt11.media.tourinsoft.eu/upload/guide-de-visite-alet-fr.pdf' },
    { y: 1774, s: 10, titre: 'Les premiers bains', recit: 'On construit un premier bâtiment sur une source d\'eau chaude d\'Alet. Les bains grandissent au XIXe siècle, puis l\'eau d\'Alet est vendue en bouteilles.', src: 'Région Occitanie, inventaire du patrimoine', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA11000274' },
  ] },
  // Souilhanels
  '11382': { L: [
    { y: 1271, s: 0, titre: 'Un village du roi', recit: 'Souilhanels est rattaché au royaume de France.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1609, s: 0, titre: 'Retour au roi', recit: 'Souilhanels avait rejoint le comté de Lauragais, créé en 1477. Le village revient sous l\'autorité directe du roi.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
  ] },
  // Montbrun-des-Corbières
  '11241': { L: [
    { y: 1351, s: 0, titre: 'Un château et un prieuré', recit: 'Des textes citent le château de Montbrun et une petite maison de moines, le prieuré Saint-Étienne.', src: 'Site de la chapelle Notre-Dame-de-Colombier', url: 'http://www.notredamedecolombier.com/Bienvenue-F/La-chapelle/Histoire/' },
    { y: 1355, s: 0, titre: 'Face au Prince Noir', recit: 'L\'armée anglaise du Prince Noir traverse le Languedoc. D\'après le site de la chapelle, le vicomte de Narbonne la repousse à Montbrun.', src: 'Site de la chapelle Notre-Dame-de-Colombier', url: 'http://www.notredamedecolombier.com/Bienvenue-F/La-chapelle/Histoire/' },
    { y: 1952, s: 6, titre: 'La chapelle est sauvée', recit: 'On restaure la chapelle Notre-Dame-de-Colombier, à Montbrun. Le clocher est réparé et l\'église reçoit un nouveau toit.', src: 'Site de la chapelle Notre-Dame-de-Colombier', url: 'http://www.notredamedecolombier.com/Bienvenue-F/La-chapelle/Histoire/' },
  ] },
  // Ricaud
  '11313': { L: [
    { y: 1190, s: 0, titre: 'Le nom apparaît', recit: 'C\'est la plus ancienne trace écrite connue du nom de Ricaud.', src: 'Mairie de Ricaud', url: 'https://www.mairiericaud11.fr/a-decouvrir/histoire-de-ricaud/' },
    { y: 1789, s: 10, titre: 'Le seul à dire non', recit: 'Le 20 juin, au début de la Révolution, le député Joseph Martin-Dauch est le seul à refuser le serment du Jeu de paume. Il possède deux fermes à Ricaud, où il devient conseiller municipal en 1800.', src: 'Mairie de Ricaud', url: 'https://www.mairiericaud11.fr/a-decouvrir/histoire-de-ricaud/' },
    { y: 1846, s: 10, titre: 'L\'église en feu', recit: 'Le 1er octobre, l\'église de Ricaud brûle. Les habitants paient une partie de la nouvelle, construite de 1848 à 1864.', src: 'Mairie de Ricaud', url: 'https://www.mairiericaud11.fr/a-decouvrir/histoire-de-ricaud/' },
    { y: 1923, s: 6, titre: 'Une mairie et une école', recit: 'Le 21 octobre, Ricaud inaugure sa mairie et son école. Le projet, prévu avant la guerre de 14-18, avait pris du retard.', src: 'Mairie de Ricaud', url: 'https://www.mairiericaud11.fr/a-decouvrir/histoire-de-ricaud/' },
  ] },
  // Alaigne
  '11004': { L: [
    { y: 1252, s: 0, titre: 'Un village fortifié', recit: 'Un texte cite le « castrum » d\'Alaigne, c\'est-à-dire le village fortifié. Il appartient à l\'archevêque de Narbonne.', src: 'Ministère de la Culture, notice PA00102510', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102510' },
    { y: 1878, s: 6, titre: 'Une nouvelle église', recit: 'L\'ancienne église d\'Alaigne a été démolie en 1869. La nouvelle est consacrée cette année-là.', src: 'Geneawiki, page sur Alaigne', url: 'https://fr.geneawiki.com/wiki/11004_-_Alaigne' },
  ] },
  // Carlipa
  '11070': { L: [
    { y: 1220, s: 0, titre: 'Le village est vendu', recit: 'En juin, le chevalier Pierre Singularius vend Carlipa à l\'abbaye de Villelongue pour 380 livres. Les moines gardent le village jusqu\'à la Révolution.', src: 'Commune de Carlipa', url: 'https://www.carlipa.fr/la-commune/' },
    { y: 1355, s: 0, titre: 'Carlipa brûle', recit: 'Le 2 novembre, l\'armée anglaise du Prince Noir pille et incendie Carlipa.', src: 'Commune de Carlipa', url: 'https://www.carlipa.fr/la-commune/' },
    { y: 1836, s: 10, titre: 'Des sœurs pour les malades', recit: 'Le curé Bastoul crée à Carlipa la communauté des sœurs de la Sainte-Famille. Elles seront décorées pour leur dévouement pendant une épidémie.', src: 'Commune de Carlipa', url: 'https://www.carlipa.fr/la-commune/' },
    { y: 1874, s: 6, titre: 'Une nouvelle église', recit: 'On construit l\'église actuelle de Carlipa.', src: 'Commune de Carlipa', url: 'https://www.carlipa.fr/la-commune/' },
  ] },
  // Comigne
  '11095': { L: [
    { y: 1215, s: 0, titre: 'Un nouveau seigneur, l\'abbé', recit: 'Le château de Comigne avait été pris à son seigneur, jugé hérétique. Cette année-là, il est donné à l\'abbé de Lagrasse. Ses successeurs le gardent jusqu\'à la Révolution.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1363, s: 0, titre: 'Face aux Grandes Compagnies', recit: 'Des bandes de soldats sans travail, les Grandes Compagnies, pillent le pays. À Comigne, on répare le château pour pouvoir se défendre.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1652, s: 0, titre: 'Une date dans la pierre', recit: 'Cette date est gravée sur ce qui reste du château de Comigne.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Villelongue-d'Aude
  '11427': { L: [
    { y: 1071, s: 0, titre: 'L\'église Saint-Félix', recit: 'C\'est la date donnée à l\'église Saint-Félix de Villelongue, avec son clocher à créneaux.', src: 'Geneawiki, page sur Villelongue-d\'Aude', url: 'https://fr.geneawiki.com/index.php/11427_-_Villelongue-d%27Aude' },
    { y: 1110, s: 0, titre: 'Un vicomte à Villelongue', recit: 'Bernard Aton, vicomte de Carcassonne, tient la seigneurie de Villelongue. Elle dépend de l\'abbaye de Lagrasse.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1933, s: 6, titre: 'Le village change de nom', recit: 'La commune s\'appelait Villelongues. Elle prend le nom de Villelongue-d\'Aude.', src: 'Geneawiki, page sur Villelongue-d\'Aude', url: 'https://fr.geneawiki.com/index.php/11427_-_Villelongue-d%27Aude' },
  ] },
  // Les Cassés
  '11074': { L: [
    { y: 1199, s: 0, titre: 'Une princesse assiège le château', recit: 'Vers janvier, Jeanne d\'Angleterre, femme du comte de Toulouse, assiège le château des Cassés. Trahie par une partie de ses hommes, elle doit abandonner.', src: 'Lauragais Patrimoine, Les Cassés au temps des croisades', url: 'https://www.lauragais-patrimoine.fr/VILLES_ET_VILLAGES/LES-CASSES/TEMPS-CROISADES/TEMPS-CROISADES.html' },
    { y: 1211, s: 0, titre: 'Le bûcher des Cassés', recit: 'Simon de Montfort, chef de la croisade contre les cathares, prend le château des Cassés. Environ soixante cathares sont brûlés. Leur nombre exact change selon les sources.', src: 'Lauragais Patrimoine, Les Cassés au temps des croisades', url: 'https://www.lauragais-patrimoine.fr/VILLES_ET_VILLAGES/LES-CASSES/TEMPS-CROISADES/TEMPS-CROISADES.html' },
    { y: 1865, s: 6, titre: 'Le moulin de Caunes', recit: 'Le moulin à vent de Caunes, aux Cassés, reçoit un nouveau mécanisme, avec des roues en bois dur. Il figurait déjà sur une carte de 1781.', src: 'Ministère de la Culture, notice PA00102621', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102621' },
  ] },
  // Brugairolles
  '11053': { L: [
    { y: 1232, s: 0, titre: 'Un château disparu', recit: 'Un texte cite le château de Brugairolles. Il n\'existe plus aujourd\'hui.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1588, s: 0, titre: 'Le village brûlé', recit: 'En janvier, pendant les guerres de Religion, le maréchal de Joyeuse prend Brugairolles. Le village est brûlé et ses murs sont abattus.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Ginoles
  '11165': { L: [
    { y: 1808, s: 10, titre: 'L\'eau reste à tout le monde', recit: 'Un acte signé chez le notaire le 4 janvier garantit l\'eau de la source aux habitants de Ginoles : ils peuvent y boire, s\'y baigner, laver le linge et faire boire les chevaux.', src: 'Région Occitanie, inventaire du patrimoine', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA11000257' },
    { y: 1881, s: 6, titre: 'Un grand hôtel pour les bains', recit: 'On construit à Ginoles l\'hôtel Sainte-Eulalie, avec 34 chambres, pour les personnes qui viennent prendre les eaux.', src: 'Région Occitanie, inventaire du patrimoine', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA11000257' },
    { y: 1940, s: 6, titre: 'Un écrivain à Ginoles', recit: 'L\'écrivain André Gide séjourne à Ginoles en juillet, au début de la guerre, sur le conseil de son médecin.', src: 'Région Occitanie, inventaire du patrimoine', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA11000257' },
    { y: 1958, s: 6, titre: 'Les bains ferment', recit: 'Le centre thermal de Ginoles ferme. Avant la guerre, il recevait environ mille personnes par saison.', src: 'Région Occitanie, inventaire du patrimoine', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA11000257' },
  ] },
  // Lasserre-de-Prouille
  '11193': { L: [
    { y: 1190, s: 0, titre: 'Une femme de Tonneins', recit: 'Vers cette date, Guillelme de Tonneins dirige une maison de femmes cathares à Fanjeaux. Tonneins était le village voisin, à l\'endroit de l\'actuel cimetière de Lasserre.', src: 'Les Amis des chemins de Saint-Jacques en terre d\'Aude', url: 'https://www.lesamisdescheminsdesaintjacquesenterredaude.com/lasserre-de-prouille' },
    { y: 1933, s: 6, titre: 'Le village change de nom', recit: 'La commune prend le nom de Lasserre-de-Prouille. Il rappelle qu\'elle appartenait autrefois au monastère de Prouille.', src: 'Les Amis des chemins de Saint-Jacques en terre d\'Aude', url: 'https://www.lesamisdescheminsdesaintjacquesenterredaude.com/lasserre-de-prouille' },
  ] },
  // Antugnac
  '11010': { L: [
    { y: 1573, s: 0, titre: 'Croux en flammes', recit: 'Pendant les guerres de Religion, les protestants échouent devant Antugnac. Ils pillent et brûlent alors l\'église et le château du hameau de Croux.', src: 'Mairie d\'Antugnac', url: 'https://mairie-antugnac.fr/la-commune/patrimoine/' },
    { y: 1580, s: 0, titre: 'Le seigneur brûle sa grange', recit: 'Le 19 février, les habitants d\'Antugnac se réfugient dans l\'église. Leur seigneur fait mettre le feu à sa propre grange, avec environ 800 moutons. Les attaquants reculent.', src: 'Mairie d\'Antugnac', url: 'https://mairie-antugnac.fr/la-commune/patrimoine/' },
    { y: 1891, s: 6, titre: 'L\'abbé Saunière à Antugnac', recit: 'Bérenger Saunière, le curé de Rennes-le-Château, s\'occupe aussi de la paroisse d\'Antugnac. Il raconte le pèlerinage de Croux, où l\'on prie contre la grêle.', src: 'Mairie d\'Antugnac', url: 'https://mairie-antugnac.fr/la-commune/patrimoine/' },
    { y: 1998, s: 5, titre: 'La chapelle revit', recit: 'La chapelle de Croux tombait en ruine. Une association, créée en 1994, l\'a fait restaurer. Elle est inaugurée cette année-là.', src: 'Mairie d\'Antugnac', url: 'https://mairie-antugnac.fr/la-commune/patrimoine/' },
  ] },
  // Tournissan
  '11392': { L: [
    { y: 1118, s: 0, titre: 'Le nom apparaît', recit: 'Une lettre du pape Gélase II cite Tournissan parmi les biens de l\'abbaye de Lagrasse.', src: 'Mairie de Tournissan', url: 'https://tournissan.com/decouvrir/histoire/' },
    { y: 1360, s: 0, titre: 'Des soldats au château', recit: 'Pendant la guerre de Cent Ans, les habitants de Tournissan paient un capitaine et ses hommes pour défendre le château.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3528' },
    { y: 1928, s: 6, titre: 'Les vignerons s\'unissent', recit: 'Les vignerons de Tournissan fondent leur cave coopérative. En 1955, elle compte cent adhérents.', src: 'Mairie de Tournissan', url: 'https://tournissan.com/decouvrir/histoire/' },
    { y: 2007, s: 5, titre: 'La cave se tait', recit: 'La cave coopérative de Tournissan ferme. Le bâtiment est vendu et transformé en appartements.', src: 'Mairie de Tournissan', url: 'https://tournissan.com/decouvrir/histoire/' },
  ] },
  // Villarzel-Cabardès
  '11416': { L: [
    { y: 1260, s: 0, titre: 'Deux châteaux pour un seigneur', recit: 'Le sénéchal de Carcassonne, qui agit au nom du roi, donne les châteaux de Villarzel et de Villarlong à Jourdain de Cabaret. Il n\'en reste rien.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1967, s: 6, titre: 'Des tombes très anciennes', recit: 'Louis Guiraud et Daniel-Pierre Cattaneo commencent à fouiller le Mourel dels Morts, à Villarzel. Ce cimetière date de la fin du Ve siècle au VIIe siècle.', src: 'Association Menerbés', url: 'https://association-menerbes.fr/visite-musee-claude-journet-et-mourel-dels-morts-villarzel/' },
  ] },
  // Verdun-en-Lauragais
  '11407': { L: [
    { y: 1152, s: 0, titre: 'Une place forte naît', recit: 'Le 7 août, les seigneurs de Saissac annoncent au vicomte Trencavel qu\'ils construisent une place forte à Verdun. C\'est la première trace écrite du village.', src: 'Mairie de Verdun-en-Lauragais', url: 'https://www.mairieverdunenlauragais.com/histoire/' },
    { y: 1305, s: 0, titre: 'Tout le village emmené', recit: 'Les juges de l\'Église cherchent les derniers cathares. Les habitants de Verdun sont conduits à Carcassonne pour être interrogés.', src: 'Mairie de Verdun-en-Lauragais', url: 'https://www.mairieverdunenlauragais.com/histoire/' },
    { y: 1394, s: 0, titre: 'Douze foyers', recit: 'Après la guerre, les maladies et les famines, un compte du 4 janvier ne trouve plus que douze foyers capables de payer l\'impôt à Verdun.', src: 'Mairie de Verdun-en-Lauragais', url: 'https://www.mairieverdunenlauragais.com/histoire/' },
  ] },
  // Villeneuve-les-Corbières
  '11431': { L: [
    { y: 1272, s: 0, titre: 'Un village fortifié', recit: 'Un texte cite le « castrum » de Villeneuve, c\'est-à-dire le village fortifié. Il n\'en reste aucune trace.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1892, s: 6, titre: 'Une commune toute neuve', recit: 'Le 15 décembre, Villeneuve-les-Corbières devient une commune. Le village faisait partie de Cascastel.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
  ] },
  // Treilles
  '11398': { L: [
    { y: 1579, s: 0, titre: 'Un repaire de brigands', recit: 'Le château de Treilles servait de refuge à des brigands. On le démolit pour ramener la paix.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3528' },
    { y: 2001, s: 5, titre: 'Le vent donne du courant', recit: 'Les éoliennes de Treilles-Souleilla se mettent à tourner au-dessus du village.', src: 'Connaissance des énergies, avec l\'AFP', url: 'https://www.connaissancedesenergies.org/afp/repowering-sur-ses-terres-historiques-leolien-repart-pour-un-tour-230602' },
    { y: 2023, s: 5, titre: 'De nouvelles éoliennes', recit: 'Après plus de vingt ans, les éoliennes de Treilles sont remplacées par seize machines neuves. Elles doivent donner du courant à environ 35 000 personnes.', src: 'Connaissance des énergies, avec l\'AFP', url: 'https://www.connaissancedesenergies.org/afp/repowering-sur-ses-terres-historiques-leolien-repart-pour-un-tour-230602' },
  ] },
  // La Digne-d'Amont
  '11119': { L: [
    { y: 943, s: 0, titre: 'L\'église Sainte-Colombe', recit: 'Un texte cite l\'église Sainte-Colombe, à La Digne-d\'Amont.', src: 'Ministère de la Culture, notice PA00102670', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102670' },
    { y: 1088, s: 0, titre: 'L\'archevêque bénit l\'église', recit: 'Dalmace, l\'archevêque de Narbonne, bénit l\'église Sainte-Colombe. Plus tard, son chœur est surélevé en forme de tour, sans doute pour défendre le château voisin.', src: 'Ministère de la Culture, notice PA00102670', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102670' },
  ] },
  // La Force
  '11153': { L: [
    { y: 1275, s: 0, titre: 'Le nom apparaît', recit: 'Un registre du monastère de Prouille cite La Force, sous le nom latin de « Fortia ».', src: 'Site La Force dans l\'Aude, liste des noms anciens', url: 'https://www.laforce.be/2_france/geo_aude.html' },
    { y: 1777, s: 10, titre: 'Le village de l\'abbesse', recit: 'L\'abbesse de Prouille compte La Force parmi ses biens. Le village porte alors un nom plus long : La Force Raymond Ferrand.', src: 'Site La Force dans l\'Aude, liste des noms anciens', url: 'https://www.laforce.be/2_france/geo_aude.html' },
  ] },
  // Roquefeuil
  '11320': { L: [
    { y: 1240, s: 0, titre: 'Un château sur la hauteur', recit: 'Roquefeuil a déjà son château. Le vieux village et sa première église se trouvaient près de lui.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
    { y: 1540, s: 0, titre: 'Une nouvelle église', recit: 'C\'est la date donnée à l\'église Saint-Jean-Baptiste, au centre de Roquefeuil.', src: 'Pyrénées audoises Tourisme', url: 'https://www.pyreneesaudoises.com/nos-villages/roquefeuil/' },
    { y: 1752, s: 10, titre: 'Le seigneur du village', recit: 'François d\'Hautpoul de Blanchefort est seigneur de Roquefeuil.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
  ] },
  // Saint-Jean-de-Barrou
  '11345': { L: [
    { y: 1218, s: 0, titre: 'Un château sur la hauteur', recit: 'Un texte cite le château de Saint-Jean-de-Barrou, au-dessus du village. Il a été entièrement détruit. Le lieu appartenait aux vicomtes de Narbonne.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1914, s: 6, titre: 'Les vignerons s\'unissent', recit: 'Le 5 janvier, les vignerons de Saint-Jean-de-Barrou créent leur cave coopérative, quelques mois avant la guerre.', src: 'Caves coopératives de France', url: 'https://www.cavescooperatives.fr/article-30248977.html' },
  ] },
  // Belvianes-et-Cavirac
  '11035': { L: [
    { y: 994, s: 0, titre: 'Des moines à Cavirac', recit: 'Un texte cite l\'église Saint-Jacques de Cavirac et la petite maison de moines construite à côté. Elles dépendent du monastère de Joucou.', src: 'Ministère de la Culture, notice PA00102565', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102565' },
    { y: 1318, s: 0, titre: 'Cavirac change de maison', recit: 'Les revenus de l\'église de Cavirac vont désormais aux prêtres de Saint-Paul-de-Fenouillet.', src: 'Ministère de la Culture, notice PA00102565', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102565' },
  ] },
  // Puilaurens
  '11302': { L: [
    { y: 1243, s: 0, titre: 'Un refuge pour les cathares', recit: 'Des cathares vivent au château de Puilaurens, sous la protection du chevalier Chabert de Barbaira.', src: 'Citadelles du vertige, Département de l\'Aude', url: 'https://citadellesduvertige.aude.fr/chateau-de-puilaurens/' },
    { y: 1255, s: 0, titre: 'La forteresse du roi', recit: 'En août, le roi Saint Louis ordonne de rebâtir le château de Puilaurens. Trois ans plus tard, il garde la frontière avec l\'Aragon, avec 25 soldats.', src: 'Citadelles du vertige, Département de l\'Aude', url: 'https://citadellesduvertige.aude.fr/chateau-de-puilaurens/' },
    { y: 1637, s: 0, titre: 'Pris par les Espagnols', recit: 'Les soldats de Puilaurens sont partis aider Leucate. Les troupes espagnoles en profitent pour prendre le château.', src: 'Citadelles du vertige, Département de l\'Aude', url: 'https://citadellesduvertige.aude.fr/chateau-de-puilaurens/' },
    { y: 1659, s: 0, titre: 'La frontière s\'éloigne', recit: 'La paix entre la France et l\'Espagne déplace la frontière vers le sud. Le château de Puilaurens ne sert presque plus et ne garde que dix hommes.', src: 'Citadelles du vertige, Département de l\'Aude', url: 'https://citadellesduvertige.aude.fr/chateau-de-puilaurens/' },
  ] },
  // Blomac
  '11042': { L: [
    { y: 1215, s: 0, titre: 'Un château à Blomac', recit: 'Un texte cite le château de Blomac. L\'ancien a disparu, remplacé par un château plus récent.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1251, s: 0, titre: 'L\'église Saint-Étienne', recit: 'Un texte cite l\'église de Blomac. Ses parties les plus vieilles datent du XIe ou du début du XIIe siècle.', src: 'Ministère de la Culture, notice PA00102569', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102569' },
  ] },
  // Bagnoles
  '11025': { L: [
    { y: 1416, s: 0, titre: 'Le château de l\'abbé', recit: 'Un texte cite le château de Bagnoles. Il appartient à l\'abbé de Caunes. Son donjon est toujours là.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1631, s: 0, titre: 'Une promesse contre la maladie', recit: 'Une maladie contagieuse menace Bagnoles. Les habitants font un vœu à Notre-Dame de Parazols. Ils vont ensuite en procession chaque 2 juin.', src: 'Commune de Bagnoles', url: 'https://mairiedebagnoles.pagesperso-orange.fr/lieux_batiments.html' },
    { y: 1842, s: 10, titre: 'Un nouveau pont', recit: 'La rivière avait emporté l\'ancien pont. Bagnoles en construit un nouveau, à trois arches, un peu plus haut sur la Clamoux. Il est fini en 1850.', src: 'Commune de Bagnoles', url: 'https://mairiedebagnoles.pagesperso-orange.fr/lieux_batiments.html' },
    { y: 1999, s: 5, titre: 'La Clamoux emporte le pont', recit: 'En novembre, une crue exceptionnelle de la Clamoux emporte le pont et la passerelle de Bagnoles.', src: 'Commune de Bagnoles', url: 'https://mairiedebagnoles.pagesperso-orange.fr/lieux_batiments.html' },
  ] },
  // Ribaute
  '11311': { L: [
    { y: 1285, s: 0, titre: 'Le château de l\'abbaye', recit: 'Un texte cite le château de Ribaute. Le village appartient à l\'abbaye de Lagrasse, qui le garde jusqu\'à la Révolution.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
    { y: 1682, s: 0, titre: 'Le château en ruine', recit: 'D\'après l\'historien Mahul, le château de Ribaute est détruit cette année-là.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
    { y: 2017, s: 5, titre: 'L\'église retrouve ses couleurs', recit: 'La restauration de l\'église de Ribaute, bâtie au XIIe siècle, est terminée. Un tableau ancien de saint Sébastien est réparé lui aussi.', src: 'Communauté de communes, page sur Ribaute', url: 'https://www.ccrlcm.fr/territoire/communes/annuaire-communes/ribaute' },
  ] },
  // Les Brunels
  '11054': { L: [
    { y: 1771, s: 10, titre: 'Un hameau sur la carte', recit: 'Une carte de la rigole, le petit canal qui apporte l\'eau au canal du Midi, montre Les Brunels. C\'est alors un hameau de Labécède-Lauragais.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1910, s: 6, titre: 'Les Brunels, une commune', recit: 'Le 12 février, Les Brunels se sépare de Labécède-Lauragais et devient une commune.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Bugarach
  '11055': { L: [
    { y: 889, s: 0, titre: 'Bugarach apparaît', recit: 'Un texte cite pour la première fois le domaine de Bugarach. C\'est la plus ancienne trace écrite du village.', src: 'Ministère de la Culture, notice PA00102576', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102576' },
    { y: 1586, s: 0, titre: 'Le château démantelé', recit: 'Pendant les guerres de Religion, les protestants quittent Bugarach. Pour les empêcher de revenir, les catholiques démolissent les défenses du village et du château.', src: 'Ministère de la Culture, notice PA00102576', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102576' },
    { y: 2012, s: 5, titre: 'La fin du monde n\'a pas lieu', recit: 'Une rumeur dit que Bugarach sera épargné par la fin du monde, annoncée pour le 21 décembre. L\'accès à la montagne est bloqué. Le monde, lui, continue.', src: 'Radio publique américaine NPR, 20 décembre 2012 (en anglais)', url: 'https://www.npr.org/2012/12/20/167664846/in-a-french-village-protection-from-the-apocalypse' },
  ] },
  // Nébias
  '11263': { L: [
    { y: 1347, s: 0, titre: 'Le village s\'écrit Nebianis', recit: 'C\'est la plus ancienne forme connue du nom de Nébias. Au même siècle, on construit l\'église et le mur qui protège le village.', src: 'Mairie de Nébias', url: 'https://mairie-nebias.com/decouvrir/' },
    { y: 1922, s: 6, titre: 'Le monument aux morts', recit: 'Le 22 octobre, après la grand-messe, Nébias inaugure son monument aux morts de la Grande Guerre.', src: 'Mairie de Nébias', url: 'https://mairie-nebias.com/decouvrir/' },
  ] },
  // Cailhau
  '11058': { L: [
    { y: 1234, s: 0, titre: 'Un château disparu', recit: 'Un texte cite le château de Cailhau. Il n\'en reste aucune trace aujourd\'hui.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1944, s: 6, titre: 'Le peintre de Cailhau', recit: 'Le peintre Achille Laugé meurt à Cailhau le 2 juin. Il a passé une grande partie de sa vie à peindre la campagne autour du village.', src: 'Galerie Rau, biographie d\'Achille Laugé (en anglais)', url: 'https://rauantiques.com/blogs/artists-bio/lauge-achille-bio' },
  ] },
  // Loupia
  '11207': { L: [
    { y: 1116, s: 0, titre: 'Le château de Loupia', recit: 'Un texte cite le château de Loupia. Le village est bâti en rond, avec deux murs l\'un dans l\'autre pour le protéger.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
    { y: 1162, s: 0, titre: 'Une église à Loupia', recit: 'C\'est la plus ancienne mention de l\'église de Loupia. Le village appartient à l\'abbé d\'Alet, puis à l\'évêque d\'Alet.', src: 'Ministère de la Culture, notice PA00102754', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102754' },
  ] },
  // Roquetaillade-et-Conilhac
  '11323': { L: [
    { y: 1210, s: 0, titre: 'Le château change de maître', recit: 'Vers cette date, Simon de Montfort, chef de la croisade contre les cathares, donne le château de Roquetaillade à Lambert de Thury, un de ses hommes.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
    { y: 1672, s: 0, titre: 'L\'enfant du château', recit: 'Bernard de Montfaucon a grandi au château de Roquetaillade. Cette année-là, on l\'envoie étudier à Limoux. Il deviendra moine et grand savant.', src: 'Comité des travaux historiques et scientifiques', url: 'https://cths.fr/an/savant.php?id=130345' },
    { y: 1719, s: 10, titre: 'Dix volumes sur l\'Antiquité', recit: 'Bernard de Montfaucon, qui a grandi à Roquetaillade, publie « L\'Antiquité expliquée ». Il est vu comme un pionnier de l\'archéologie.', src: 'Comité des travaux historiques et scientifiques', url: 'https://cths.fr/an/savant.php?id=130345' },
  ] },
  // Luc-sur-Aude
  '11209': { L: [
    { y: 889, s: 0, titre: 'Luc dans une charte du roi', recit: 'Le roi Eudes cite Luc parmi les biens de l\'abbaye de Saint-Polycarpe. Le village n\'a jamais eu de château.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
    { y: 2018, s: 5, titre: 'Le soleil des habitants', recit: 'Le 12 juin, Luc-sur-Aude inaugure un parc solaire payé en grande partie par plus de 250 personnes. Un quart d\'entre elles habitent le village.', src: 'Région Occitanie', url: 'https://www.laregion.fr/1-2-3-Soleil-premier-parc-solaire-citoyen-de-France-a-Luc-sur' },
  ] },
  // Espezel
  '11130': { L: [
    { y: 1594, s: 0, titre: 'Cinquante-cinq maisons', recit: 'Une enquête compte 55 maisons à Espezel, sur le plateau de Sault.', src: 'Revue Études héraultaises', url: 'https://www.etudesheraultaises.fr/publi/espezel-en-pays-de-sault-au-temps-des-rois-xviie-xviiie-siecles-croissance-et-opacite-recherche-dune-formulation-de-la-bonne-menagerie/' },
    { y: 1718, s: 10, titre: 'Le roi vend Espezel', recit: 'Espezel appartenait au roi. La seigneurie est vendue à la famille d\'Uston de Bonrepos.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 2024, s: 5, titre: 'La grande foire de l\'élevage', recit: 'En octobre, Espezel accueille sa 47e foire de l\'élevage. Elle a lieu quand les troupeaux redescendent de la montagne, avant l\'hiver.', src: 'Chambre d\'agriculture de l\'Aude', url: 'https://aude.chambres-agriculture.fr/fileadmin/user_upload/278_chambre_dagriculture_-_aude/Images/Actus/communication/CP_-_ESPEZEL_2024.pdf' },
  ] },
  // Monze
  '11257': { L: [
    { y: 1257, s: 0, titre: 'Des terres à Carbonac', recit: 'Le sénéchal, qui représente le roi, cède à l\'évêque de Carcassonne des revenus à Carbonac, près de Monze.', src: 'Ministère de la Culture, notice PA00102785', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102785' },
    { y: 1500, s: 0, titre: 'La vieille tour de Carbonac', recit: 'Un texte parle de la tour de Carbonac, à Monze, et la dit déjà ancienne. Elle servait peut-être à surveiller les environs.', src: 'Ministère de la Culture, notice PA00102785', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102785' },
    { y: 1789, s: 10, titre: 'Le dernier seigneur', recit: 'Joseph Farjonal est le dernier seigneur de Monze. Le château, au milieu du village, garde des murs épais d\'environ deux mètres.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
  ] },
  // Ladern-sur-Lauquet
  '11183': { L: [
    { y: 1162, s: 0, titre: 'L\'abbaye de Rieunette', recit: 'Un don est fait à l\'abbaye de Rieunette, près de Ladern. C\'est sa plus ancienne mention. Des religieuses y vivent.', src: 'Ministère de la Culture, notice PA00102710', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102710' },
    { y: 1426, s: 0, titre: 'Une date sur la cheminée', recit: 'Le château de Ladern est remis en état. L\'année est inscrite sur la grande cheminée de la cuisine.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
    { y: 1576, s: 0, titre: 'Le château pris à l\'échelle', recit: 'Le 14 janvier, pendant les guerres de Religion, le capitaine protestant Villa fait escalader les murs du château de Ladern et s\'en empare.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
    { y: 1998, s: 5, titre: 'Les religieuses reviennent', recit: 'Des religieuses s\'installent de nouveau à l\'abbaye de Rieunette, longtemps abandonnée.', src: 'Conseil de l\'Europe, itinéraires culturels (en anglais)', url: 'https://www.coe.int/en/web/cultural-routes/-/reuniette-abbey' },
  ] },
  // Rennes-les-Bains
  '11310': { L: [
    { y: 1826, s: 10, titre: 'Un médecin pour les bains', recit: 'Le premier médecin royal des bains est nommé à Rennes-les-Bains. On vient y soigner ses douleurs dans l\'eau chaude des sources.', src: 'BRGM, rapport sur la station thermale', url: 'http://infoterre.brgm.fr/rapports/RP-58623-FR.pdf' },
    { y: 1886, s: 6, titre: 'Le livre du curé', recit: 'L\'abbé Henri Boudet, curé de Rennes-les-Bains, publie un livre étonnant sur les pierres du pays et la langue des Celtes.', src: 'Midi-France, page sur Rennes-les-Bains', url: 'https://www.midi-france.info/030605_renneslb.htm' },
    { y: 1891, s: 6, titre: 'La Sals déborde', recit: 'Le 25 octobre, la rivière Sals détruit le cimetière de Rennes-les-Bains et abîme l\'église. Une marque à l\'entrée montre la hauteur de l\'eau.', src: 'Association RLCdoc, tempêtes et crues à Rennes-les-Bains', url: 'https://www.rennes-le-chateau-doc.fr/Villes%20Villages/ville%20rennes%20les%20bains/images1/Tempetes_cimetiere_rlb.pdf' },
    { y: 1992, s: 5, titre: 'La terrible crue', recit: 'Le 26 septembre, après un orage, la Sals monte de plusieurs mètres à Rennes-les-Bains. Elle fait des victimes, détruit des maisons et emporte des ponts.', src: 'Association RLCdoc, tempêtes et crues à Rennes-les-Bains', url: 'https://www.rennes-le-chateau-doc.fr/Villes%20Villages/ville%20rennes%20les%20bains/images1/Tempetes_cimetiere_rlb.pdf' },
  ] },
  // Arques
  '11015': { L: [
    { y: 1316, s: 0, titre: 'Le château est fini', recit: 'Gilles II de Voisins termine le château d\'Arques. Son donjon, haut d\'environ 24 mètres, est toujours debout.', src: 'Cathar Castles, page sur Arques (en anglais)', url: 'https://www.catharcastles.info/arques.php' },
    { y: 1877, s: 6, titre: 'Naissance de Déodat Roché', recit: 'Déodat Roché naît à Arques. Il passera sa vie à étudier les cathares. Sa maison natale leur est aujourd\'hui consacrée.', src: 'Aude Tourisme, maison Déodat Roché', url: 'https://www.audetourisme.com/en/fiche/arques/maison-deodat-roche_TFOPCULAR0110000056/' },
    { y: 1887, s: 6, titre: 'Le château protégé', recit: 'Le 16 août, le château d\'Arques est classé monument historique.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Serviès-en-Val
  '11378': { L: [
    { y: 951, s: 0, titre: 'Serviès apparaît', recit: 'Un texte cite le domaine de Serviès. C\'est la plus ancienne mention connue du village.', src: 'Ministère de la Culture, notice PA00102903', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102903' },
    { y: 1260, s: 0, titre: 'Serviès passe au roi', recit: 'Olivier de Termes, seigneur du pays, cède Serviès au roi de France. Un an plus tard, le roi le fait donner aux chanoines de Carcassonne.', src: 'Ministère de la Culture, notice PA00102903', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102903' },
    { y: 1525, s: 0, titre: 'Vendu pour sauver le roi', recit: 'François Ier est prisonnier. Pour aider à payer sa rançon, les chanoines de Carcassonne se séparent de Serviès.', src: 'Châteaux forts et manoirs, page sur Serviès-en-Val', url: 'http://www.chateau-fort-manoir-chateau.eu/chateaux-aude-chateau-a-servies-val-chateau-de-servies-val.html' },
  ] },
  // Soupex
  '11385': { L: [
    { y: 1668, s: 0, titre: 'Riquet passe en bateau', recit: 'Le 17 novembre, l\'eau arrive dans la rigole, le petit canal qui nourrira le canal du Midi. Pierre-Paul Riquet, son créateur, traverse les terres de Soupex en bateau.', src: 'Site du château de Soupex', url: 'https://chateausoupex.wixsite.com/chateausoupex/xviie' },
    { y: 1675, s: 0, titre: 'Une date sur la porte', recit: 'Cette année est gravée sur une porte du château de Soupex, transformé plusieurs fois depuis.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
  ] },
  // Molandier
  '11236': { L: [
    { y: 1142, s: 0, titre: 'Un château disparu', recit: 'Un texte cite le château de Molandier. Il n\'en reste aucune trace aujourd\'hui.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1784, s: 10, titre: 'Une nouvelle église', recit: 'On construit l\'église de Molandier. Les travaux durent jusqu\'en 1785.', src: 'Page locale sur Molandier', url: 'http://isaisons.free.fr/Molandier.htm' },
    { y: 1867, s: 6, titre: 'Le clocher grandit', recit: 'On ajoute trois pointes au clocher de Molandier, avec cinq nouvelles ouvertures pour les cloches. Il y en a maintenant onze.', src: 'Page locale sur Molandier', url: 'http://isaisons.free.fr/Molandier.htm' },
  ] },
  // Bouilhonnac
  '11043': { L: [
    { y: 901, s: 0, titre: 'Un cadeau du roi', recit: 'Le roi Charles le Simple donne Bouilhonnac aux moines de Lagrasse.', src: 'Ministère de la Culture, notice PA00102570', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102570' },
    { y: 1943, s: 6, titre: 'Les Allemands au château', recit: 'L\'armée allemande occupe le château de Bouilhonnac jusqu\'en 1944. Elle y installe un poste de radio et d\'observation.', src: 'Ministère de la Culture, notice PA00102570', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102570' },
  ] },
  // Rivel
  '11316': { L: [
    { y: 1211, s: 0, titre: 'L\'ancien village détruit', recit: 'Pendant la croisade contre les cathares, le village de Pendels est détruit avec son château. On le reconstruit plus bas, au bord du Riveillon : c\'est Rivel.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
    { y: 1818, s: 10, titre: 'Le village des sonnailles', recit: 'Un livre sur l\'Aude présente Rivel comme le seul endroit du département où l\'on fabrique des sonnailles, les cloches des troupeaux.', src: 'Sonnailles.net, page sur Rivel', url: 'https://www.sonnailles.net/rivel-aude/' },
    { y: 1953, s: 6, titre: 'Les marteaux se taisent', recit: 'Les derniers fabricants de sonnailles de Rivel arrêtent le travail. La famille Rives faisait ce métier depuis plusieurs générations.', src: 'Sonnailles.net, page sur Rivel', url: 'https://www.sonnailles.net/rivel-aude/' },
  ] },
  // Ajac
  '11003': { L: [
    { y: 1719, s: 10, titre: 'Un futur maréchal', recit: 'Le 20 août, François-Gaston de Lévis naît au château d\'Ajac. Il deviendra maréchal de France.', src: 'Répertoire du patrimoine culturel du Québec', url: 'https://www.patrimoine-culturel.gouv.qc.ca/rpcq/detail.do?methode=consulter&id=8410&type=pge' },
    { y: 1760, s: 10, titre: 'D\'Ajac jusqu\'à Québec', recit: 'En avril, François-Gaston de Lévis, né à Ajac, bat les Anglais près de Québec, au Canada. Mais il ne parvient pas à reprendre la ville.', src: 'Dictionnaire biographique du Canada (en anglais)', url: 'http://www.biographi.ca/en/bio.php?BioId=36156' },
  ] },
  // Airoux
  '11002': { L: [
    { y: 1310, s: 0, titre: 'Le roi confie Airoux', recit: 'Airoux appartient au roi. Il en confie la seigneurie à la famille des Fontaines.', src: 'Ministère de la Culture, notice PA00102508', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102508' },
    { y: 1762, s: 10, titre: 'Le moulin des Pontnau', recit: 'Le meunier Pontnau fait construire un moulin à vent à Airoux. Il tournera jusqu\'en 1914.', src: 'Couleur Lauragais, sur la route des moulins à vent', url: 'https://couleur-lauragais.fr/pages/journaux/2012/cl141/balade.html' },
  ] },
  // Cascastel-des-Corbières
  '11071': { L: [
    { y: 861, s: 0, titre: 'Cascastel apparaît', recit: 'Un acte du roi Charles le Chauve cite Cascastel. C\'est la plus ancienne trace écrite du village.', src: 'Site du château de Cascastel', url: 'https://cascastelchateau.fr/patrimoine/' },
    { y: 1349, s: 0, titre: 'Après la peste', recit: 'La peste et le mauvais temps ont frappé Cascastel. Le 3 juin, l\'abbé de Lagrasse baisse l\'impôt que les habitants lui doivent sur les olives.', src: 'Site du château de Cascastel', url: 'https://cascastelchateau.fr/patrimoine/' },
    { y: 1779, s: 10, titre: 'Des mines et des forges', recit: 'Joseph Gaspard Pailhoux, seigneur de Cascastel, obtient le droit d\'exploiter les mines des Corbières. On y travaille le fer.', src: 'Site du château de Cascastel', url: 'https://cascastelchateau.fr/patrimoine/' },
    { y: 1891, s: 6, titre: 'Villeneuve s\'en va', recit: 'En décembre, une loi sépare Villeneuve-les-Corbières de Cascastel. Il y a maintenant deux communes.', src: 'Site du château de Cascastel', url: 'https://cascastelchateau.fr/patrimoine/' },
  ] },
  // Saint-Martin-le-Vieil
  '11357': { L: [
    { y: 1170, s: 0, titre: 'L\'abbaye de Villelongue', recit: 'Des moines commencent à bâtir l\'abbaye de Villelongue, dans la vallée du Vernassonne, près de Saint-Martin-le-Vieil.', src: 'Abbaye de Villelongue (en anglais)', url: 'http://abbaye-de-villelongue.com/en/history-abbaye-villelongue.php' },
    { y: 1180, s: 0, titre: 'Le château de Saint-Martin', recit: 'Un texte cite le château. Il en reste un donjon carré de 17 mètres et une tour ronde, bâtis un peu plus tard.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1791, s: 10, titre: 'L\'abbaye est vendue', recit: 'Pendant la Révolution, l\'abbaye de Villelongue et ses terres sont vendues. Il n\'y restait que trois moines.', src: 'Abbaye de Villelongue (en anglais)', url: 'http://abbaye-de-villelongue.com/en/history-abbaye-villelongue.php' },
    { y: 1963, s: 6, titre: 'Un médecin sauve l\'abbaye', recit: 'Le docteur André Eloffe achète l\'abbaye de Villelongue et commence à protéger ses bâtiments.', src: 'Abbaye de Villelongue (en anglais)', url: 'http://abbaye-de-villelongue.com/en/history-abbaye-villelongue.php' },
  ] },
  // Payra-sur-l'Hers
  '11275': { L: [
    { y: 1119, s: 0, titre: 'L\'église de l\'abbaye', recit: 'L\'église de Payra appartient à l\'abbaye d\'Alet.', src: 'Ministère de la Culture, notice PA00102851', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102851' },
    { y: 1584, s: 0, titre: 'Un ami du futur roi', recit: 'Jacques de Marion, seigneur de Payra, gouverne la ville de Montréal pour Henri de Navarre, le futur Henri IV. Devenu roi, celui-ci lui écrira pour le remercier.', src: 'Mon village Payra, la seigneurie', url: 'https://payra-monvillage.fr/index.php/la-seigneurie-de-payra-sur-lhers/' },
    { y: 1933, s: 6, titre: 'Le village change de nom', recit: 'Au printemps, la commune de Payra prend le nom de Payra-sur-l\'Hers.', src: 'Mon village Payra, la seigneurie', url: 'https://payra-monvillage.fr/index.php/la-seigneurie-de-payra-sur-lhers/' },
  ] },
  // Castelreng
  '11078': { L: [
    { y: 1088, s: 0, titre: 'Une église consacrée', recit: 'L\'évêque de Narbonne, Dalmace, vient consacrer l\'église de Castelreng. Il en reste un mur, qui porte le clocher, et un grand porche.', src: 'Ministère de la Culture, notice PA00102636', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102636' },
    { y: 1119, s: 0, titre: 'Un village fortifié', recit: 'Un texte parle pour la première fois des défenses de Castelreng. Une porte fortifiée, construite plus tard, est toujours debout.', src: 'Christine Belcikowski, visite à Castelreng', url: 'http://belcikowski.org/publications/?p=6481' },
    { y: 1833, s: 10, titre: 'Les vieux murs remontés', recit: 'Les murs de l\'ancienne église de Castelreng s\'affaissent. On les remonte.', src: 'Christine Belcikowski, visite à Castelreng', url: 'http://belcikowski.org/publications/?p=6481' },
  ] },
  // Mireval-Lauragais
  '11234': { L: [
    { y: 1318, s: 0, titre: 'Un nouvel évêché', recit: 'La paroisse de Mireval passe sous l\'autorité du nouvel évêque de Saint-Papoul.', src: 'Ministère de la Culture, notice PA00102729', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102729' },
    { y: 1823, s: 10, titre: 'Le moulin de Saint-Jean', recit: 'On construit à Mireval le moulin à vent de Saint-Jean. Ses ailes et son toit en bois ont été refaits dans les années 1970.', src: 'Commune de Mireval-Lauragais', url: 'https://mireval-lauragais.fr/decouvrir/situation/' },
    { y: 1837, s: 10, titre: 'De gros travaux à l\'église', recit: 'L\'église de Mireval est largement réparée. Sa porte d\'entrée, à l\'ouest, n\'a pas été touchée.', src: 'Ministère de la Culture, notice PA00102729', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102729' },
  ] },
  // Lacombe
  '11182': { L: [
    { y: 1850, s: 10, titre: 'Lacombe devient une commune', recit: 'Lacombe, dans la Montagne Noire, devient une commune à part entière.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
    { y: 1944, s: 6, titre: 'L\'attaque du maquis', recit: 'Le 20 juillet, l\'armée allemande attaque les résistants de la Montagne Noire. Une partie des troupes serait passée par Lacombe pour atteindre leur camp de La Galaube.', src: 'Lauragais Patrimoine, le maquis de la Montagne Noire', url: 'http://www.lauragais-patrimoine.fr/HISTOIRE/LE_MAQUIS_DE_LA_MONTAGNE_NOIRE/MAQUIS01.html' },
  ] },
  // La Pomarède
  '11292': { L: [
    { y: 1211, s: 0, titre: 'Ils s\'échappent dans la nuit', recit: 'Simon de Montfort, chef de la croisade contre les cathares, assiège le château de La Pomarède. Les défenseurs s\'enfuient de nuit avant sa chute.', src: 'Commune de La Pomarède', url: 'https://www.la-pomarede.fr/histoire-jusqu-en-1950' },
    { y: 1316, s: 0, titre: 'Un pape passe deux nuits', recit: 'D\'après l\'histoire du village, le pape Jean XXII dort deux nuits à La Pomarède. Une tour du château porte son nom.', src: 'Commune de La Pomarède', url: 'https://www.la-pomarede.fr/histoire-jusqu-en-1950' },
    { y: 1950, s: 6, titre: 'Le château devient communal', recit: 'Madame de Brignac, la dernière châtelaine, vend le château à la commune de La Pomarède.', src: 'Commune de La Pomarède', url: 'https://www.la-pomarede.fr/histoire-jusqu-en-1950' },
  ] },
  // Cabrespine
  '11056': { L: [
    { y: 1215, s: 0, titre: 'Un château sur son rocher', recit: 'Un texte cite le château de Cabrespine. Le village appartient à l\'abbaye de Lagrasse, jusqu\'à la Révolution.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1636, s: 0, titre: 'Deux croix sculptées', recit: 'Cette date est gravée sur deux croix de pierre de Cabrespine. Depuis 1980, elles sont à l\'abri dans l\'église.', src: 'Ministère de la Culture, notice PA00102578', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102578' },
    { y: 1968, s: 6, titre: 'Le gouffre géant', recit: 'Pendant l\'été, les spéléologues Jean Guiraud et Gérard Brat franchissent une rivière souterraine et découvrent l\'immense salle du gouffre de Cabrespine.', src: 'Gouffre géant de Cabrespine, dossier de presse', url: 'https://www.gouffre-de-cabrespine.com/wp-content/uploads/2022/04/DP-Gouffre-Geant-de-Cabrespine-2022-V2.pdf' },
    { y: 1988, s: 6, titre: 'Le gouffre ouvre ses portes', recit: 'Après un an de travaux, le public peut enfin visiter le gouffre de Cabrespine.', src: 'Gouffre géant de Cabrespine, dossier de presse', url: 'https://www.gouffre-de-cabrespine.com/wp-content/uploads/2022/04/DP-Gouffre-Geant-de-Cabrespine-2022-V2.pdf' },
  ] },
  // Laurac
  '11196': { L: [
    { y: 1070, s: 0, titre: 'Le château de Laurac', recit: 'Un texte cite le château de Laurac. Le village donnera son nom à toute une région : le Lauragais.', src: 'Commune de Laurac', url: 'https://laurac-le-grand.fr/la-commune/histoire/' },
    { y: 1200, s: 0, titre: 'La maison de Blanche', recit: 'Vers cette date, Blanche de Laurac, devenue veuve, entre chez les cathares avec sa plus jeune fille. Elle dirige une maison de femmes à Laurac.', src: 'Catharisme.eu, page sur Laurac', url: 'https://www.catharisme.eu/decouverte/tourisme-culturel/laurac/' },
    { y: 1221, s: 0, titre: 'Les habitants se révoltent', recit: 'Hugues de Lacy avait reçu Laurac de Simon de Montfort, chef de la croisade. Les habitants se soulèvent et il doit s\'enfuir.', src: 'Commune de Laurac', url: 'https://laurac-le-grand.fr/la-commune/histoire/' },
    { y: 1555, s: 0, titre: 'Une date sur le clocher', recit: 'Cette année est inscrite sur la tour du clocher de Laurac.', src: 'Commune de Laurac', url: 'https://laurac-le-grand.fr/la-commune/histoire/' },
  ] },
  // Val de Lambronne
  '11080': { L: [
    { y: 1973, s: 6, titre: 'Le château de Caudeval', recit: 'Le château de Caudeval est protégé pour ses façades, son escalier et ses décors en plâtre. Ses parties les plus anciennes ont environ 800 ans.', src: 'Ministère de la Culture, notice PA00102637', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102637' },
    { y: 2016, s: 5, titre: 'Deux villages réunis', recit: 'Le 1er janvier, Caudeval et Gueytes-et-Labastide forment une seule commune : Val de Lambronne.', src: 'Geneawiki, page sur Caudeval', url: 'https://fr.geneawiki.com/index.php?title=11_-_Caudeval' },
  ] },
  // Montclar
  '11242': { L: [
    { y: 1212, s: 0, titre: 'Un nouveau seigneur', recit: 'Simon de Montfort, chef de la croisade contre les cathares, donne Montclar à un de ses lieutenants, Philippe de Golan.', src: 'Montolieu, village du livre, page sur Montclar', url: 'http://www.montolieu-village.com/_autour_de_montolieu/les_circulades/montclar/_montclar.html' },
    { y: 1265, s: 0, titre: 'Un château disparu', recit: 'Un texte cite le château de Montclar. Il n\'en reste aucune trace aujourd\'hui.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
  ] },
  // Saint-Polycarpe
  '11364': { L: [
    { y: 780, s: 0, titre: 'Une abbaye dans la vallée', recit: 'Vers cette date, Attala fonde l\'abbaye de Saint-Polycarpe et en devient le premier abbé. Certains placent sa fondation en 811.', src: 'Ministère de la Culture, notice PA00102894', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102894' },
    { y: 1324, s: 0, titre: 'Un château disparu', recit: 'Un texte cite un château à Saint-Polycarpe. Il n\'en reste aucune trace.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1771, s: 10, titre: 'L\'abbaye est supprimée', recit: 'L\'abbaye de Saint-Polycarpe ferme, après des années de conflits religieux. Ses revenus vont à l\'école des prêtres de Narbonne.', src: 'Christine Belcikowski, visite à l\'abbaye de Saint-Polycarpe', url: 'http://belcikowski.org/publications/?p=5041' },
  ] },
  // Belvis
  '11036': { L: [
    { y: 1276, s: 0, titre: 'Belvis en héritage', recit: 'La famille d\'Aniort partage ses terres. Pierre Roger d\'Aniort reçoit Belvis et son château, bâti sur un rocher.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1642, s: 0, titre: 'Des cloches datées', recit: 'Cette année est inscrite sur les cloches de l\'église de Belvis.', src: 'Commune de Belvis', url: 'https://www.belvis.fr/presentation-de-belvis-11' },
    { y: 1989, s: 6, titre: 'La grotte de la Cauna', recit: 'La grotte de la Cauna, à Belvis, est protégée. Des chasseurs de la Préhistoire y ont vécu il y a plus de 30 000 ans.', src: 'Ministère de la Culture, notice PA00102929', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102929' },
  ] },
  // Mas-Cabardès
  '11222': { L: [
    { y: 1319, s: 0, titre: 'Le château du Mas', recit: 'Un texte cite le château de Mas-Cabardès. Il se dresse sur un rocher, derrière des murs et un pont-levis.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1545, s: 0, titre: 'La croix des tisserands', recit: 'Cette date est sculptée sur une croix de pierre de Mas-Cabardès. On y voit une navette, l\'outil des tisserands, nombreux au village.', src: 'Ministère de la Culture, notice PA00102762', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102762' },
    { y: 1791, s: 10, titre: 'Le château vendu en morceaux', recit: 'Pendant la Révolution, le château de Mas-Cabardès est vendu. Les acheteurs le démolissent pour revendre ses pierres.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
  ] },
  // Embres-et-Castelmaure
  '11125': { L: [
    { y: 1404, s: 0, titre: 'L\'église de Castelmaure', recit: 'C\'est la plus ancienne mention connue de l\'église Saint-Félix de Castelmaure. Elle existait déjà depuis longtemps.', src: 'Ministère de la Culture, notice PA00102675', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102675' },
    { y: 1921, s: 6, titre: 'La cave des vignerons', recit: 'Les vignerons d\'Embres et de Castelmaure s\'unissent et ouvrent leur cave coopérative.', src: 'Caves coopératives, page sur Embres-et-Castelmaure', url: 'https://www.cavescooperatives.fr/article-30003758.html' },
    { y: 1967, s: 6, titre: 'Les premières bouteilles', recit: 'La cave de Castelmaure met pour la première fois son vin en bouteilles.', src: 'Vinalia, histoire de Castelmaure', url: 'https://www.vinalia.fr/blog/culture-du-vin/castelmaure-cave-cooperative-corbieres-histoire-carignan.html' },
  ] },
  // Villerouge-Termenès
  '11435': { L: [
    { y: 1110, s: 0, titre: 'Le château de l\'archevêque', recit: 'Un texte cite le château de Villerouge. Ses quatre tours sont toujours là. Il appartient à l\'archevêque de Narbonne.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1321, s: 0, titre: 'Le dernier des cathares', recit: 'Guilhem Bélibaste, le dernier « parfait » cathare connu du Languedoc, est brûlé à Villerouge-Termenès.', src: 'Guide de visite de Villerouge-Termenès', url: 'https://cdt11.media.tourinsoft.eu/upload/guide-de-visite-villerouge-fr.pdf' },
    { y: 1901, s: 6, titre: 'Le tramway arrive', recit: 'Un tramway relie Mouthoumet à Narbonne en passant par Villerouge-Termenès. Il roule jusqu\'en 1930.', src: 'Guide de visite de Villerouge-Termenès', url: 'https://cdt11.media.tourinsoft.eu/upload/guide-de-visite-villerouge-fr.pdf' },
  ] },
  // Baraigne
  '11026': { L: [
    { y: 1155, s: 0, titre: 'Baraigne apparaît', recit: 'Un texte cite le village sous le nom de Veranano. C\'est la plus ancienne mention connue de Baraigne.', src: 'Commune de Baraigne', url: 'https://baraigne.fr/histoire-patrimoine/' },
    { y: 1830, s: 10, titre: 'Un nouveau moulin', recit: 'Vers cette date, on construit le moulin à vent actuel de Baraigne. Il remplace un moulin plus ancien, aujourd\'hui disparu.', src: 'Commune de Baraigne', url: 'https://baraigne.fr/histoire-patrimoine/' },
    { y: 1975, s: 6, titre: 'Le château revit', recit: 'La restauration du château de Baraigne commence. Il avait été construit pour la famille de Buisson.', src: 'Commune de Baraigne', url: 'https://baraigne.fr/histoire-patrimoine/' },
  ] },
  // Davejean
  '11117': { L: [
    { y: 1261, s: 0, titre: 'Davejean passe au roi', recit: 'Olivier de Termes, seigneur du pays, cède Davejean au roi Louis IX, celui qu\'on appelle Saint Louis.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence' },
    { y: 1362, s: 0, titre: 'Un château disparu', recit: 'Un texte cite le château de Davejean. Il n\'en reste aucune trace aujourd\'hui.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence' },
  ] },
  // Pradelles-Cabardès
  '11297': { L: [
    { y: 1849, s: 10, titre: 'La glace de Pierre Piquemol', recit: 'Pierre Piquemol se lance dans le commerce de la glace à Pradelles. L\'hiver, on tasse la neige dans des puits. L\'été, on vend la glace dans la plaine.', src: 'Camping le Martinet Rouge, page sur les glacières (en anglais)', url: 'https://www.camping-martinet.fr/en/pradelles-cabardes-and-glaciers/' },
    { y: 1927, s: 6, titre: 'La dernière glacière', recit: 'La glace fabriquée en usine a pris la place de la neige tassée. La dernière glacière de Pradelles ferme.', src: 'La Belle Aude, l\'histoire des glacières', url: 'https://www.labelleaude.fr/articles/lhistoire-rafraichissante-sorbet/' },
  ] },
  // Mazerolles-du-Razès
  '11228': { L: [
    { y: 870, s: 0, titre: 'Un cadeau du roi', recit: 'Le roi Charles le Chauve donne Mazerolles au comte de Carcassonne.', src: 'Communauté de communes Razès-Malepère, le tour du Razès', url: 'https://www.yumpu.com/fr/document/view/20123331/tour-razespdf-communaute-de-communes-razes-malepere' },
    { y: 943, s: 0, titre: 'L\'église aux moines de Lagrasse', recit: 'L\'église de Mazerolles est rattachée au monastère de Lagrasse.', src: 'Ministère de la Culture, notice PA00102769', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102769' },
  ] },
  // Bellegarde-du-Razès
  '11032': { L: [
    { y: 1210, s: 0, titre: 'Le village résiste', recit: 'Simon de Montfort, chef de la croisade contre les cathares, prend Bellegarde après une forte résistance. Le village avait alors deux portes.', src: 'Communauté de communes Razès-Malepère, le tour du Razès', url: 'https://www.yumpu.com/fr/document/view/20123331/tour-razespdf-communaute-de-communes-razes-malepere' },
    { y: 1912, s: 6, titre: 'La mairie et l\'école', recit: 'C\'est l\'année de naissance du bâtiment qui réunit la mairie et l\'école de Bellegarde. La commune a annoncé la fête de ses cent ans pour 2012.', src: 'Bellegarde-du-Razès, mon village (blog local)', url: 'https://bellegardedurazes-monvillage.blogspot.com/2012/01/' },
  ] },
  // Cucugnan
  '11113': { L: [
    { y: 1255, s: 0, titre: 'Quéribus passe au roi', recit: 'Le château de Quéribus, perché au-dessus de Cucugnan, passe au roi Saint Louis. Il y place vingt hommes d\'armes pour garder le col.', src: 'Ministère de la Culture, notice PA00102667', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102667' },
    { y: 1692, s: 0, titre: 'Le moulin à vent', recit: 'C\'est la première trace écrite du moulin à vent de Cucugnan. Il appartient aux seigneurs du village jusqu\'à la Révolution.', src: 'Grand Sud Insolite, page sur Cucugnan', url: 'https://www.grandsudinsolite.fr/213-11-aude-cucugnan-bonjour-monsieur-le-cure.html' },
    { y: 2003, s: 5, titre: 'Le moulin tourne à nouveau', recit: 'Le moulin de Cucugnan, longtemps en ruine, est réparé. Ses ailes de bois et de toile se remettent à tourner.', src: 'Grand Sud Insolite, page sur Cucugnan', url: 'https://www.grandsudinsolite.fr/213-11-aude-cucugnan-bonjour-monsieur-le-cure.html' },
  ] },
  // Duilhac-sous-Peyrepertuse
  '11123': { L: [
    { y: 842, s: 0, titre: 'La pierre percée', recit: 'Un texte cite Peyrepertuse pour la première fois. Son nom veut dire « la pierre percée ».', src: 'Site du château de Peyrepertuse', url: 'https://www.peyrepertuse.com/monument/' },
    { y: 1240, s: 0, titre: 'Le seigneur se rend', recit: 'Guillaume de Peyrepertuse s\'était révolté contre le roi. Le 16 novembre, il se soumet, et sa forteresse, au-dessus de Duilhac, devient royale.', src: 'Site du château de Peyrepertuse', url: 'https://www.peyrepertuse.com/monument/' },
    { y: 1242, s: 0, titre: 'L\'escalier de Saint Louis', recit: 'Le roi Louis IX fait tailler un escalier dans le rocher pour monter à la partie haute de Peyrepertuse.', src: 'Site du château de Peyrepertuse', url: 'https://www.peyrepertuse.com/monument/' },
    { y: 1806, s: 10, titre: 'Le moulin reconstruit', recit: 'Une crue a emporté le moulin de Ribaute, à Duilhac. Vers cette date, il est reconstruit en planches. François Cartade l\'avait bâti et le fait tourner jusqu\'en 1826.', src: 'Site du château de Peyrepertuse, moulin de Ribaute', url: 'https://www.peyrepertuse.com/le-moulin-de-ribaute/' },
  ] },
  // Fontjoncouse
  '11152': { L: [
    { y: 793, s: 0, titre: 'Jean défriche la terre', recit: 'Jean, venu d\'Espagne, reçoit le droit de défricher ces terres sauvages et de les garder. Il construit une église : c\'est le début de Fontjoncouse.', src: 'Ministère de la Culture, notice PA00102695', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102695' },
    { y: 1106, s: 0, titre: 'Un village fortifié', recit: 'Un texte parle pour la première fois de la place forte de Fontjoncouse. Une porte des remparts pourrait dater de ce siècle.', src: 'Ministère de la Culture, notice PA00102695', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102695' },
    { y: 1992, s: 5, titre: 'L\'auberge du Vieux Puits', recit: 'En juin, Gilles et Marie-Christine Goujon ouvrent leur auberge à Fontjoncouse. Les clients sont rares au début. Elle deviendra une table célèbre.', src: 'Slate, portrait de Gilles Goujon', url: 'https://www.slate.fr/story/11493/gastronomie-chef-inconnu-gilles-goujon-fontjoncouse-aude' },
  ] },
  // Félines-Termenès
  '11137': { L: [
    { y: 1261, s: 0, titre: 'Félines et le roi', recit: 'Félines appartenait à Olivier de Termes. Le roi Louis IX l\'autorise à vendre le village.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1285, s: 0, titre: 'L\'église Notre-Dame', recit: 'C\'est la plus ancienne mention de l\'église de Félines. Elle dépendait sans doute des chevaliers de Saint-Jean.', src: 'Ministère de la Culture, notice PA00102686', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102686' },
  ] },
  // Lespinassière
  '11200': { L: [
    { y: 1183, s: 0, titre: 'Le château sur le rocher', recit: 'Un texte cite le château de Lespinassière. Sa tour carrée domine toujours le village.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
    { y: 1930, s: 6, titre: 'La rivière emporte l\'église', recit: 'En mars, l\'Argent-Double en crue emporte l\'église et le cimetière de Lespinassière.', src: 'Commune de Lespinassière', url: 'https://www.lespinassiere.com/pages/tourisme/a-decouvrir/les-eglises/ancienne-eglise.html' },
    { y: 1935, s: 6, titre: 'Une église Art déco', recit: 'Une nouvelle église est construite à Lespinassière. Noël Garrigue peint ses grandes fresques.', src: 'Fondation du patrimoine', url: 'https://www.fondation-patrimoine.org/les-projets/eglise-notre-dame-de-la-nativite-lespinassiere/63383' },
    { y: 1999, s: 5, titre: 'Les pierres reviennent', recit: 'En novembre, une nouvelle crue fait réapparaître des pierres de l\'église emportée en 1930. Des habitants les mettent à l\'abri.', src: 'Commune de Lespinassière', url: 'https://www.lespinassiere.com/pages/tourisme/a-decouvrir/les-eglises/ancienne-eglise.html' },
  ] },
  // Padern
  '11270': { L: [
    { y: 899, s: 0, titre: 'Un cadeau du roi', recit: 'Le roi Charles le Simple donne Padern à l\'abbaye de Lagrasse. Les moines le gardent près de 700 ans.', src: 'Châteaux forts et manoirs, page sur Padern', url: 'http://www.chateau-fort-manoir-chateau.eu/chateaux-aude-chateau-cathare-a-padern-chateau-de-padern.html' },
    { y: 1285, s: 0, titre: 'Le château de Padern', recit: 'Un texte cite le château de Padern, sur son rocher au-dessus du village.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3525' },
    { y: 1579, s: 0, titre: 'La famille de Vic', recit: 'Jean-Pierre de Vic, venu de Gérone, en Catalogne, devient seigneur de Padern. Sa famille reconstruit le château.', src: 'Châteaux forts et manoirs, page sur Padern', url: 'http://www.chateau-fort-manoir-chateau.eu/chateaux-aude-chateau-cathare-a-padern-chateau-de-padern.html' },
  ] },
  // Laroque-de-Fa
  '11191': { L: [
    { y: 1167, s: 0, titre: 'Un seigneur au village', recit: 'Bernard de Balbonne est seigneur de Laroque-de-Fa.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
    { y: 1240, s: 0, titre: 'Olivier de Termes se réfugie', recit: 'Olivier de Termes a attaqué Carcassonne avec les ennemis du roi. L\'armée royale le poursuit jusqu\'à Laroque-de-Fa et prend le château.', src: 'Site du village de Laroque-de-Fa', url: 'http://laroquedefa.fr/village/histoire.htm' },
    { y: 1905, s: 6, titre: 'Le petit train arrive', recit: 'Un tramway à vapeur relie Les Palais à Mouthoumet. À Laroque-de-Fa, la locomotive s\'arrête pour prendre de l\'eau.', src: 'Site du village de Laroque-de-Fa', url: 'http://laroquedefa.fr/village/histoire.htm' },
  ] },
  // Soulatgé
  '11384': { L: [
    { y: 1073, s: 0, titre: 'Soulatgé apparaît', recit: 'C\'est la première fois qu\'un texte cite Soulatgé.', src: 'Commune de Soulatgé', url: 'http://mairiesoulatge.blogspot.com/p/blog-page.html' },
    { y: 1655, s: 0, titre: 'Naissance d\'un savant', recit: 'Le 16 janvier, Bernard de Montfaucon naît au château de Soulatgé. Ce moine sera un des pionniers de l\'archéologie.', src: 'Commune de Soulatgé', url: 'http://mairiesoulatge.blogspot.com/p/blog-page.html' },
    { y: 1853, s: 10, titre: 'L\'orage frappe le clocher', recit: 'Un orage a abîmé le clocher de Soulatgé, qui menace de tomber. Il faut le reconstruire. Les travaux finissent en 1858.', src: 'Commune de Soulatgé', url: 'http://mairiesoulatge.blogspot.com/p/blog-page.html' },
    { y: 1899, s: 6, titre: 'Un prix pour l\'eau des jardins', recit: 'En mai, les habitants qui arrosent ensemble leurs terres gagnent un diplôme et 200 francs à un concours agricole.', src: 'Commune de Soulatgé', url: 'http://mairiesoulatge.blogspot.com/p/blog-page.html' },
  ] },
  // Roquecourbe-Minervois
  '11318': { L: [
    { y: 1217, s: 0, titre: 'Le château de Roquecourbe', recit: 'Un texte cite le château de Roquecourbe. Celui d\'aujourd\'hui a été rebâti plus tard.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
    { y: 1298, s: 0, titre: 'Les seigneurs de Montbrun', recit: 'La famille de Montbrun devient maîtresse de Roquecourbe. Elle le reste jusqu\'en 1558.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
    { y: 1925, s: 6, titre: 'Un peintre dans la chapelle', recit: 'Le peintre Henri-Justin Marrey complète le décor de la chapelle du château de Roquecourbe.', src: 'Ministère de la Culture, notice PA11000031', url: 'https://pop.culture.gouv.fr/notice/merimee/PA11000031' },
  ] },
  // Plavilla
  '11291': { L: [
    { y: 1207, s: 0, titre: 'L\'église de l\'Espinoux', recit: 'Un texte cite cette église, près de Plavilla. Vendue à la Révolution, elle a perdu son toit. Il en reste des ruines.', src: 'Ministère de la Culture, notice PA00102862', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102862' },
    { y: 1731, s: 10, titre: 'Le chœur réparé', recit: 'On répare le fond de l\'église de l\'Espinoux. La différence avec les murs d\'origine se voit encore.', src: 'Ministère de la Culture, notice PA00102862', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102862' },
  ] },
  // Gramazie
  '11167': { L: [
    { y: 932, s: 0, titre: 'Une église à Gramazie', recit: 'Un texte cite une église à Gramazie. C\'est sa plus ancienne mention.', src: 'Ministère de la Culture, notice PA00102698', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102698' },
    { y: 1609, s: 0, titre: 'Le clocher s\'écroule', recit: 'Le clocher de Gramazie tombe et abîme une partie de l\'église. Cette partie est ensuite reconstruite, sans doute plus large.', src: 'Ministère de la Culture, notice PA00102698', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102698' },
  ] },
  // Molleville
  '11238': { L: [
    { y: 1531, s: 0, titre: 'Les Molleville au château', recit: 'La famille de Molleville s\'installe au château. Elle y vit plus de trois siècles, jusqu\'en 1875.', src: 'Ministère de la Culture, notice PA00102772', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102772' },
    { y: 1757, s: 10, titre: 'Le château refait', recit: 'Le château de Molleville est refait. La plupart de ses portes et fenêtres datent de cette année.', src: 'Châteaux forts et manoirs, page sur Molleville', url: 'http://www.chateau-fort-manoir-chateau.eu/chateaux-aude-chateau-a-molleville-chateau-de-molleville.html' },
  ] },
  // Hounoux
  '11173': { L: [
    { y: 1213, s: 0, titre: 'Deux frères seigneurs', recit: 'Les frères Pierre et Guillaume Honoso sont seigneurs d\'Hounoux. Leur ancien château sert aujourd\'hui de mairie.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3521' },
    { y: 1522, s: 0, titre: 'Un archer pour le roi', recit: 'Quand le roi appelle son armée, le seigneur d\'Hounoux doit servir comme archer.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3521' },
  ] },
  // Villanière
  '11411': { L: [
    { y: 1360, s: 0, titre: 'Le château de Villanière', recit: 'Un texte cite le château de Villanière. Il a été très transformé, et partagé entre plusieurs propriétaires.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1793, s: 10, titre: 'Les terres du seigneur vendues', recit: 'Louis-Ambroise de Ferluc, seigneur de Villanière, meurt en août. Ses terres sont vendues en petits morceaux.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1912, s: 6, titre: 'L\'usine de la mine', recit: 'La Société des mines de l\'Aude met en route son usine de Villanière.', src: 'Salsigne, mines et mémoire', url: 'https://www.salsigneminesetmemoire.fr/historique/' },
    { y: 2004, s: 5, titre: 'La mine ferme', recit: 'En décembre, la mine d\'or de Salsigne et Villanière ferme pour de bon. La tour du puits Castan a été gardée.', src: 'Salsigne, mines et mémoire', url: 'https://www.salsigneminesetmemoire.fr/historique/' },
  ] },
  // Villebazy
  '11420': { L: [
    { y: 1034, s: 0, titre: 'Villebazy aux moines', recit: 'Villebazy, qui était aux comtes de Carcassonne, passe à l\'abbaye de Saint-Hilaire.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1748, s: 10, titre: 'Les moines s\'en vont', recit: 'Après sept siècles, l\'abbaye de Saint-Hilaire n\'est plus maîtresse de Villebazy.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
  ] },
  // Villefloure
  '11423': { L: [
    { y: 1300, s: 0, titre: 'Un chevalier à Gougounet', recit: 'Le chevalier Guillaume-Pierre de Saint-Félix est seigneur de Gougounet, un domaine de Villefloure.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1348, s: 0, titre: 'Un château disparu', recit: 'Un texte cite le château de Gougounet, à Villefloure. Il n\'en reste aucune trace.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
  ] },
  // Castans
  '11075': { L: [
    { y: 1584, s: 0, titre: 'Le château pris et repris', recit: 'Des huguenots, des protestants venus de Mazamet, prennent le château de Castans. Le 22 juillet, les catholiques du marquis de Mirepoix le reprennent.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1656, s: 0, titre: 'La chapelle Saint-Roch', recit: 'On construit une chapelle entre les hameaux de Laviale et Lafargue, à Castans. Elle est dédiée à saint Roch.', src: 'Commune de Castans', url: 'https://castans.fr/decouvrir-castans/' },
    { y: 1860, s: 6, titre: 'L\'église de Laviale', recit: 'L\'église Notre-Dame de l\'Assomption, au hameau de Laviale, à Castans, est restaurée.', src: 'Commune de Castans', url: 'https://castans.fr/decouvrir-castans/' },
  ] },
  // Laprade
  '11189': { L: [
    { y: 1591, s: 0, titre: 'La famille de Couderc', recit: 'La famille de Couderc fait partie des seigneurs de Laprade. Elle y est encore en 1655.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
    { y: 1818, s: 10, titre: 'Laprade devient une commune', recit: 'Laprade devient une commune à part entière.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
  ] },
  // Limousis
  '11205': { L: [
    { y: 1260, s: 0, titre: 'Le château de Limousis', recit: 'Un texte cite le château de Limousis. Une de ses tourelles porte aujourd\'hui l\'horloge du village.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
    { y: 1648, s: 0, titre: 'Le puits du village', recit: 'Cette date est gravée sur le vieux puits de la place de Limousis.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
    { y: 1811, s: 10, titre: 'La grotte de Limousis', recit: 'On découvre la grotte de Limousis.', src: 'Grand Sud Insolite, page sur la grotte de Limousis', url: 'https://www.grandsudinsolite.fr/203--.html' },
  ] },
  // Plaigne
  '11290': { L: [
    { y: 1270, s: 0, titre: 'Le château de Plaigne', recit: 'Un texte cite le château de Plaigne.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3525' },
    { y: 1683, s: 0, titre: 'Plaigne et l\'ordre de Malte', recit: 'Le 24 mars, Anne de Plaigne vend le village. Le même jour, il passe à François-Paul de Béon Cazaux, qui y installe une maison de l\'ordre de Malte.', src: 'Christine Belcikowski, À Plaigne, un jour de mars', url: 'http://belcikowski.org/publications/?p=4588' },
    { y: 1903, s: 6, titre: 'Le petit train passe', recit: 'Le tramway à vapeur de Castelnaudary à Belpech s\'arrête à Plaigne. Il roule jusqu\'en 1933.', src: 'Christine Belcikowski, À Plaigne, un jour de mars', url: 'http://belcikowski.org/publications/?p=4588' },
  ] },
  // Saint-Ferriol
  '11341': { L: [
    { y: 1155, s: 0, titre: 'Une église à Saint-Ferriol', recit: 'Un texte parle pour la première fois du lieu. Il cite une église dédiée à saint Ferréol, qui a donné son nom au village.', src: 'Site du château de Saint-Ferriol', url: 'https://www.st-ferriol.com/histoire.htm' },
    { y: 1393, s: 0, titre: 'Le village est vendu', recit: 'Étienne Marty achète les terres de Saint-Ferriol et d\'Espinet, et en devient le seigneur.', src: 'Site du château de Saint-Ferriol', url: 'https://www.st-ferriol.com/histoire.htm' },
    { y: 1586, s: 0, titre: 'Le seigneur blessé au combat', recit: 'François de Plaigne, seigneur de Saint-Ferriol, est blessé à mort à la bataille de Cruzy, pendant les guerres de Religion.', src: 'Site du château de Saint-Ferriol', url: 'https://www.st-ferriol.com/histoire.htm' },
    { y: 1630, s: 0, titre: 'La cheminée d\'Anne de Mauléon', recit: 'Une grande cheminée du château de Saint-Ferriol porte cette date, le nom d\'Anne de Mauléon et celui de l\'artisan, Ferrand.', src: 'Site du château de Saint-Ferriol', url: 'https://www.st-ferriol.com/histoire.htm' },
  ] },
  // Albières
  '11007': { L: [
    { y: 1131, s: 0, titre: 'Albières apparaît', recit: 'C\'est la première mention d\'Albières. Amiel d\'Auriac promet fidélité à l\'archevêque de Narbonne.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1557, s: 0, titre: 'Le seigneur d\'Albières', recit: 'Audoin de Châteauneuf, seigneur d\'Albières, promet à son tour fidélité à l\'archevêque de Narbonne.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
  ] },
  // Coustouge
  '11110': { L: [
    { y: 1271, s: 0, titre: 'Le château de Coustouge', recit: 'Un texte cite le château de Coustouge. Il en reste une salle voûtée, dans un angle du vieux village.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 2025, s: 5, titre: 'Le village fuit le feu', recit: 'Le 5 août, un immense incendie part de Ribaute et gagne les Corbières. Les habitants de Coustouge sont évacués.', src: 'Feux de forêt, article du 5 août 2025', url: 'https://feuxdeforet.fr/2025/08/05/violent-feu-dans-laude-la-situation-a-19h30/' },
  ] },
  // Mouthoumet
  '11260': { L: [
    { y: 1263, s: 0, titre: 'Olivier de Termes vend', recit: 'Olivier de Termes vend le village et le château de Mouthoumet à Raymond d\'Aban. Sa famille les garde près de trois siècles.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1580, s: 0, titre: 'Une nouvelle famille', recit: 'Mouthoumet passe à la famille de Casamajour.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1857, s: 6, titre: 'Une nouvelle église', recit: 'Le 17 mai, l\'évêque de Carcassonne, Mgr de la Bouillerie, bénit l\'église de Mouthoumet, qui vient d\'être reconstruite.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1905, s: 6, titre: 'Le bout de la ligne', recit: 'Un tramway à vapeur relie Les Palais à Mouthoumet. Il transporte à la fois des voyageurs et des marchandises.', src: 'Site du village de Laroque-de-Fa', url: 'http://laroquedefa.fr/village/histoire.htm' },
  ] },
  // Belflou
  '11030': { L: [
    { y: 1206, s: 0, titre: 'Belflou apparaît', recit: 'C\'est la plus ancienne mention de Belflou.', src: 'Ministère de la Culture, notice PA00102555', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102555' },
    { y: 1210, s: 0, titre: 'Belflou change de maître', recit: 'Simon de Montfort, chef de la croisade contre les cathares, donne Belflou au chevalier de Fontaines.', src: 'Ministère de la Culture, notice PA00102555', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102555' },
    { y: 1581, s: 0, titre: 'Un capitaine protestant', recit: 'Pendant les guerres de Religion, un capitaine protestant occupe Belflou.', src: 'Ministère de la Culture, notice PA00102555', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102555' },
  ] },
  // Sallèles-Cabardès
  '11368': { L: [
    { y: 1260, s: 0, titre: 'Le château de Sallèles', recit: 'Un texte cite le château de Sallèles-Cabardès. Il n\'en reste que des pans de mur.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1947, s: 6, titre: 'Les gravures de la grotte', recit: 'Dans la grotte du Gazel, on découvre des chevaux et des bouquetins gravés par des hommes de la préhistoire.', src: 'Ministère de la Culture, notice PA00102898', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102898' },
  ] },
  // Taurize
  '11387': { L: [
    { y: 1260, s: 0, titre: 'Le château de Taurize', recit: 'Un texte cite le château de Taurize. Il en reste la tour, qui fait maintenant partie de l\'église.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3528' },
    { y: 1778, s: 10, titre: 'La tour devient église', recit: 'On abat un mur de la vieille tour de Taurize pour la relier à une nouvelle nef, la grande salle de l\'église.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3528' },
  ] },
  // Feuilla
  '11143': { L: [
    { y: 1272, s: 0, titre: 'Le château de Feuilla', recit: 'Un texte cite le château de Feuilla.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1880, s: 6, titre: 'Le château aux habitants', recit: 'Vers cette date, la commune de Feuilla achète l\'ancien château des seigneurs.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Vignevieille
  '11409': { L: [
    { y: 1215, s: 0, titre: 'Un seigneur venu du Nord', recit: 'Après la croisade contre les cathares, Vignevieille est donné à Alain de Roucy. Il le tient de l\'abbaye de Lagrasse.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1261, s: 0, titre: 'Vignevieille vendu au roi', recit: 'Olivier de Termes, qui a repris Vignevieille, le vend au roi de France.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1708, s: 10, titre: 'Les platanes de la place', recit: 'On plante huit platanes sur la place de l\'église de Vignevieille.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
  ] },
  // Cazalrenoux
  '11087': { L: [
    { y: 1269, s: 0, titre: 'Le prieuré de Barsa', recit: 'Des moines ont un prieuré à Barsa, près de Cazalrenoux. C\'est aujourd\'hui une ferme, avec les ruines d\'un château.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1317, s: 0, titre: 'Un nouvel évêque', recit: 'L\'église de Cazalrenoux dépend maintenant de l\'évêque de Mirepoix. Avant, elle dépendait de Toulouse, puis de Pamiers.', src: 'Ministère de la Culture, notice PA00102649', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102649' },
  ] },
  // Bouisse
  '11044': { L: [
    { y: 842, s: 0, titre: 'Un cadeau du roi', recit: 'Le roi Charles le Chauve donne Bouisse à Milon, un de ses fidèles.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1260, s: 0, titre: 'Bouisse à vendre', recit: 'Olivier de Termes reçoit l\'autorisation de vendre Bouisse à Pierre de Voisins, seigneur d\'Arques.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1660, s: 0, titre: 'Le château de Bouisse', recit: 'Vers cette date, le château actuel est construit ou refait pour la famille de Saint-Jean, baron de Bouisse.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1951, s: 6, titre: 'La famille Nelli au château', recit: 'La famille Nelli, de Carcassonne, achète le château de Bouisse.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
  ] },
  // Fraisse-Cabardès
  '11156': { L: [
    { y: 1330, s: 0, titre: 'Le château de l\'évêque', recit: 'Un texte cite le château de Fraisse-Cabardès, bâti vers 1280. Il appartient aux évêques de Carcassonne.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1722, s: 10, titre: 'Le château démoli', recit: 'Trop vieux, le château de Fraisse-Cabardès est démoli.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Citou
  '11092': { L: [
    { y: 1183, s: 0, titre: 'Un château sur le rocher', recit: 'Un texte cite la place forte de Citou. Elle appartient à l\'abbaye de Caunes.', src: 'Ministère de la Culture, notice PA00102653', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102653' },
    { y: 1236, s: 0, titre: 'La paroisse Saint-Jean', recit: 'L\'église Saint-Jean devient celle de la paroisse de Citou. Elle est bâtie tout près de l\'Argent-Double.', src: 'Ministère de la Culture, notice PA00102652', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102652' },
    { y: 1854, s: 10, titre: 'Une église loin de l\'eau', recit: 'La rivière inonde trop souvent l\'église Saint-Jean. La paroisse de Citou s\'installe dans une nouvelle église. Les hameaux obtiennent de garder l\'ancienne.', src: 'Ministère de la Culture, notice PA00102652', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102652' },
    { y: 2018, s: 5, titre: 'La crue d\'octobre', recit: 'Le 15 octobre, l\'Argent-Double déborde à Citou. L\'État relève la trace de l\'eau.', src: 'Repères de crues, site de l\'État', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/809960/site' },
  ] },
  // Greffeil
  '11169': { L: [
    { y: 1119, s: 0, titre: 'La première église', recit: 'Un texte cite une église à Greffeil. Il n\'en reste rien.', src: 'Ministère de la Culture, notice PA00102699', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102699' },
    { y: 1724, s: 10, titre: 'On réclame un pont', recit: 'Le passage à gué du Lauquet est devenu dangereux. Chaque année, à partir de cette date, les habitants de Greffeil réclament un pont.', src: 'Ministère de la Culture, notice PA00102700', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102700' },
    { y: 1769, s: 10, titre: 'Le pont sur le Lauquet', recit: 'Après plusieurs accidents graves, Greffeil a enfin son pont. Il a fallu attendre plus de quarante ans.', src: 'Ministère de la Culture, notice PA00102700', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102700' },
  ] },
  // Villarzel-du-Razès
  '11417': { L: [
    { y: 1212, s: 0, titre: 'Simon de Montfort donne Villarzel', recit: 'Simon de Montfort, chef de la croisade contre les cathares, donne le château et les terres de Villarzel à un de ses hommes, Philippe Golloinh.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1263, s: 0, titre: 'Un frère et une sœur en procès', recit: 'Guillaume Petri de Villarzel et sa sœur Gaillarde se disputent le château. Un accord met fin à la querelle.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
  ] },
  // Rodome
  '11317': { L: [
    { y: 1573, s: 0, titre: 'Le château détruit', recit: 'Pendant les guerres de Religion, des protestants détruisent le château de Rodome.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
    { y: 1701, s: 10, titre: 'Il reste des murs', recit: 'Plus d\'un siècle après sa destruction, les murs du château de Rodome sont encore debout.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
  ] },
  // La Serpent
  '11376': { L: [
    { y: 1319, s: 0, titre: 'Le premier château', recit: 'Un texte cite le château de La Serpent. Celui-là a disparu.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1577, s: 0, titre: 'Un seigneur en guerre', recit: 'Le seigneur de La Serpent est un des lieutenants du vicomte de Joyeuse. Il combat avec les catholiques.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1661, s: 0, titre: 'Le château d\'aujourd\'hui', recit: 'On commence à reconstruire le château de La Serpent. Pendant les guerres de Religion, l\'ancien avait servi de prison.', src: 'Ministère de la Culture, notice PA00102901', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102901' },
  ] },
  // Lafage
  '11184': { L: [
    { y: 960, s: 0, titre: 'Lafage apparaît', recit: 'Un texte cite les terres de Lafage.', src: 'Ministère de la Culture, notice PA00102709', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102709' },
    { y: 1933, s: 6, titre: 'La tour garde l\'eau', recit: 'Il ne reste qu\'une tour du château de Lafage. La commune y installe un réservoir d\'eau.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
  ] },
  // Rennes-le-Château
  '11309': { L: [
    { y: 1185, s: 0, titre: 'L\'église Sainte-Marie-Madeleine', recit: 'Un texte cite l\'église de Rennes-le-Château.', src: 'Ministère de la Culture, notice PA00132609', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00132609' },
    { y: 1778, s: 10, titre: 'Le château aux quatre tours', recit: 'On décrit le château de Rennes : il a quatre tours, trois carrées et une ronde.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
    { y: 1887, s: 6, titre: 'Les travaux de l\'abbé Saunière', recit: 'Le curé, Bérenger Saunière, commence à refaire l\'église de Rennes-le-Château. Les travaux durent jusqu\'en 1897.', src: 'Diocèse de Carcassonne, Rennes-le-Château, rumeurs et vérités', url: 'https://www.aude.catholique.fr/paroisses/notre-dame-des-monts-de-la-haute-vallee/rennes-le-chateau-rumeurs-et-verites.pdf' },
    { y: 1967, s: 6, titre: 'La légende du trésor', recit: 'Gérard de Sède publie L\'Or de Rennes. Ce livre rend célèbre la légende du trésor de l\'abbé Saunière.', src: 'Diocèse de Carcassonne, Rennes-le-Château, rumeurs et vérités', url: 'https://www.aude.catholique.fr/paroisses/notre-dame-des-monts-de-la-haute-vallee/rennes-le-chateau-rumeurs-et-verites.pdf' },
  ] },
  // Serres
  '11377': { L: [
    { y: 1940, s: 6, titre: 'La grande crue', recit: 'Le 17 octobre, la Rialsesse déborde à Serres. Une plaque sur le vieux pont marque la hauteur de l\'eau.', src: 'Repères de crues, site de l\'État', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/624516/site' },
    { y: 1947, s: 6, titre: 'Le château protégé', recit: 'L\'État protège le château de Serres et sa tour carrée de cinq étages.', src: 'Ministère de la Culture, notice PA00102902', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102902' },
  ] },
  // Labastide-en-Val
  '11179': { L: [
    { y: 1210, s: 0, titre: 'Les seigneurs chassés', recit: 'Pendant la croisade contre les cathares, les seigneurs de Labastide-en-Val perdent leurs terres. On les accuse d\'hérésie.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
    { y: 1777, s: 10, titre: 'Le vieux pont', recit: 'Une liste des ponts cite celui de Labastide-en-Val. Il est déjà noté comme « ancien ». Il sert à relier le village à son église.', src: 'Ministère de la Culture, notice PA00102705', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102705' },
  ] },
  // Montfort-sur-Boulzane
  '11244': { L: [
    { y: 1496, s: 0, titre: 'Le château détruit', recit: 'Pendant la guerre contre l\'Espagne, le château de Montfort-sur-Boulzane est détruit.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1594, s: 0, titre: 'Seize maisons', recit: 'Un texte décrit Montfort-sur-Boulzane : un château en ruine et seize maisons ou cabanes de bois.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
  ] },
  // Arquettes-en-Val
  '11016': { L: [
    { y: 1110, s: 0, titre: 'Le vicomte et l\'abbé', recit: 'Bernard Aton, vicomte de Carcassonne, reconnaît qu\'il tient Arquettes-en-Val de l\'abbé de Lagrasse.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1300, s: 0, titre: 'Deux seigneurs à la fois', recit: 'Le roi et l\'abbaye de Lagrasse gouvernent ensemble Arquettes-en-Val.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Cubières-sur-Cinoble
  '11112': { L: [
    { y: 1215, s: 0, titre: 'Le château de Cubières', recit: 'Un texte cite le château de Cubières-sur-Cinoble, qui appartient à l\'archevêque de Narbonne. Il n\'en reste aucune trace.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1892, s: 6, titre: 'Une route dans la falaise', recit: 'La route des gorges de Galamus est finie. Des ouvriers suspendus à des cordes l\'ont creusée dans la roche, entre Cubières et Saint-Paul-de-Fenouillet.', src: 'Grand Sud Insolite, page sur les gorges de Galamus', url: 'https://www.grandsudinsolite.fr/2929--.html' },
  ] },
  // Belcastel-et-Buc
  '11029': { L: [
    { y: 1221, s: 0, titre: 'Le château de Belcastel', recit: 'Un texte cite le château de Belcastel.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1337, s: 0, titre: 'Les sœurs de Prouille', recit: 'Le monastère de Prouille achète une part de Belcastel. Ses religieuses en deviennent seigneurs, avec d\'autres.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Bessède-de-Sault
  '11038': { L: [
    { y: 1795, s: 10, titre: 'La forge de Gesse vendue', recit: 'Après la Révolution, la forge et les moulins de Gesse, à Bessède-de-Sault, sont vendus. La forge doit fournir du fer pour la guerre.', src: 'Ministère de la Culture, notice IA11001034', url: 'https://pop.culture.gouv.fr/notice/merimee/IA11001034' },
    { y: 1857, s: 6, titre: 'La forge devient scierie', recit: 'À Gesse, on ne fabrique plus de fer. Le bâtiment de la forge devient une scierie.', src: 'Ministère de la Culture, notice IA11001034', url: 'https://pop.culture.gouv.fr/notice/merimee/IA11001034' },
    { y: 1914, s: 6, titre: 'L\'usine électrique de Gesse', recit: 'L\'ingénieur Joachim Estrade et sa société construisent une usine à Gesse. L\'eau y fabrique de l\'électricité.', src: 'Ministère de la Culture, notice IA11001034', url: 'https://pop.culture.gouv.fr/notice/merimee/IA11001034' },
  ] },
  // Bourigeole
  '11046': { L: [
    { y: 1130, s: 0, titre: 'Le château de Tournebouix', recit: 'Un texte cite le château de Tournebouix, un hameau de Bourigeole. Ses ruines se voient encore sur la colline.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1609, s: 0, titre: 'Le seigneur de Bourigeole', recit: 'Arnaud de Bellissens est seigneur de Bourigeole.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Camps-sur-l'Agly
  '11065': { L: [
    { y: 1241, s: 0, titre: 'Le seigneur se soumet au roi', recit: 'En mai, Pierre de Cucugnan se soumet au roi de France. Le château de Camps apparaît alors dans les textes.', src: 'Pays de la Vallée de l\'Agly, page sur Camps', url: 'https://spibeo.com/communes-communes-camps-sur-lagly/' },
    { y: 1247, s: 0, titre: 'Le château rendu', recit: 'Le château de Camps est rendu à Pierre de Cucugnan.', src: 'Pays de la Vallée de l\'Agly, page sur Camps', url: 'https://spibeo.com/communes-communes-camps-sur-lagly/' },
  ] },
  // Cassaignes
  '11073': { L: [
    { y: 1080, s: 0, titre: 'Le village retourne aux moines', recit: 'Le monastère de Saint-Hilaire récupère Cassaignes, qui lui avait déjà appartenu.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1230, s: 0, titre: 'Un château sur le rocher blanc', recit: 'On dit que le château de Cassaignes date d\'environ cette année. Il en reste des ruines sur un rocher blanc, au sud du village.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Caunettes-en-Val
  '11083': { L: [
    { y: 1260, s: 0, titre: 'Le village rendu à l\'abbaye', recit: 'Olivier de Termes rend Caunettes-en-Val à l\'abbaye de Lagrasse.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1324, s: 0, titre: 'Le château de Caunettes', recit: 'Un texte cite le château de Caunettes-en-Val. C\'est peut-être l\'ancien presbytère, la maison du curé.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1647, s: 0, titre: 'Le curé achète une part', recit: 'Les religieuses de Lézignan vendent leur part de Caunettes-en-Val au curé, Dominique Baudema. Il la revend ensuite.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Counozouls
  '11104': { L: [
    { y: 1894, s: 6, titre: 'La forêt change de mains', recit: 'Le 30 juillet, la forêt de Counozouls passe du baron de la Rochefoucauld à un certain Jodot. Il conteste les droits des habitants sur les bois et les pâturages.', src: 'Commune de Counozouls', url: 'https://www.counozouls.fr/histoire/' },
    { y: 1903, s: 6, titre: 'Le village se révolte', recit: 'Le 17 juillet, les habitants de Counozouls chassent les experts envoyés à cause de la forêt. Ils achètent même des fusils.', src: 'Commune de Counozouls', url: 'https://www.counozouls.fr/histoire/' },
    { y: 1904, s: 6, titre: 'La forêt aux habitants', recit: 'En mai, les habitants de Counozouls créent un syndicat pour la forêt. Le 4 juin, Jodot vend. Le syndicat possède la forêt aujourd\'hui.', src: 'Commune de Counozouls', url: 'https://www.counozouls.fr/histoire/' },
  ] },
  // Coustaussa
  '11109': { L: [
    { y: 1157, s: 0, titre: 'Le château reconstruit', recit: 'En juin, le vicomte Raymond Trencavel donne la terre de Coustaussa à Pierre de Villar, qui reconstruit le château.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1807, s: 10, titre: 'Le château vendu', recit: 'Le château de Coustaussa est vendu. Quelques années plus tard, on le démolit pour en tirer des matériaux.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Escouloubre
  '11127': { L: [
    { y: 1793, s: 10, titre: 'Les premiers bains', recit: 'M. Courrent, officier de santé, fait construire les premiers bâtiments près des sources chaudes d\'Escouloubre.', src: 'Ministère de la Culture, notice IA11000261', url: 'https://pop.culture.gouv.fr/notice/merimee/IA11000261' },
    { y: 1853, s: 10, titre: 'L\'église refaite', recit: 'L\'église d\'Escouloubre menace de tomber. L\'abbé Esperonnat, qui revient de Rome, la fait refaire en s\'inspirant des églises de là-bas.', src: 'Ministère de la Culture, notice PA00102678', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102678' },
    { y: 1908, s: 6, titre: 'Les bains à la mode', recit: 'Cette année-là, 2 500 personnes viennent se soigner aux bains d\'Escouloubre.', src: 'Ministère de la Culture, notice IA11000261', url: 'https://pop.culture.gouv.fr/notice/merimee/IA11000261' },
    { y: 1984, s: 6, titre: 'La fin des bains', recit: 'Les bains d\'Escouloubre s\'arrêtent pour de bon.', src: 'Ministère de la Culture, notice IA11000261', url: 'https://pop.culture.gouv.fr/notice/merimee/IA11000261' },
  ] },
  // Fournes-Cabardès
  '11154': { L: [
    { y: 1260, s: 0, titre: 'Le château cédé au roi', recit: 'Jordan de Cabaret cède au roi de France le château de Fournes, qu\'il tenait de son père.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1644, s: 0, titre: 'Les habitants et le roi', recit: 'Les habitants de Fournes jurent fidélité au roi.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Les Ilhes
  '11174': { L: [
    { y: 1360, s: 0, titre: 'Le château des Ilhes', recit: 'Un texte cite le château des Ilhes. Il n\'existe plus.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3521' },
    { y: 1775, s: 10, titre: 'La maison du seigneur', recit: 'Vers cette date, M. Beynaguet de Pennautier, seigneur des Ilhes, a une belle maison dans le village.', src: 'Commune des Ilhes', url: 'https://mairielesilhescabardes.sitew.fr/' },
    { y: 1944, s: 6, titre: 'La stèle de La Grave', recit: 'Le 8 août, l\'armée allemande attaque les résistants du maquis de Trassanel. Sept d\'entre eux sont exécutés aux Ilhes. Une stèle rappelle leur mort, au lieu-dit La Grave.', src: 'Archives de l\'Aude, exposition Résistances et clandestinité', url: 'https://pupille-orphelin.fr/wp-content/uploads/2020/08/resistance_et_clandestinite1.pdf' },
    { y: 1968, s: 6, titre: 'L\'ancienne manufacture brûle', recit: 'En mai, le feu détruit l\'ancienne manufacture de draps des Ilhes, qui servait encore à travailler la laine.', src: 'Commune des Ilhes', url: 'https://mairielesilhescabardes.sitew.fr/' },
  ] },
  // Labastide-Esparbairenque
  '11180': { L: [
    { y: 1260, s: 0, titre: 'Le château cédé', recit: 'Jordan de Cabaret cède le château du village, qu\'il tenait de son père. Il n\'en reste rien.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
    { y: 1522, s: 0, titre: 'L\'église Saint-André', recit: 'Cette date est gravée dans l\'église Saint-André, à Labastide-Esparbairenque. C\'est l\'année de sa construction.', src: 'Ministère de la Culture, notice PA00102707', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102707' },
    { y: 1699, s: 0, titre: 'Une chapelle dans le village', recit: 'Une chapelle est bâtie dans Labastide-Esparbairenque. L\'église Saint-André est peu à peu abandonnée.', src: 'Ministère de la Culture, notice PA00102707', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102707' },
  ] },
  // Lairière
  '11186': { L: [
    { y: 1365, s: 0, titre: 'Le droit de faire du charbon', recit: 'Le 10 septembre, l\'abbé de Lagrasse permet aux habitants de Lairière de faire du charbon de bois.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1407, s: 0, titre: 'La tête du sanglier', recit: 'Un accord est signé : quand on prend un sanglier à Lairière, la tête et un quartier reviennent à l\'abbaye de Lagrasse.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1850, s: 10, titre: 'L\'église de Lairière', recit: 'On construit l\'église actuelle de Lairière.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1944, s: 6, titre: 'Le combat de Lairière', recit: 'Le 26 juillet, des résistants tombent sur une colonne allemande à l\'ouest de Lairière. Quatre d\'entre eux sont tués ou meurent de leurs blessures. Une stèle au bord de la route rappelle le combat.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
  ] },
  // Lanet
  '11187': { L: [
    { y: 1260, s: 0, titre: 'Lanet à vendre', recit: 'Olivier de Termes reçoit l\'autorisation de vendre le château de Lanet à Pierre de Voisins, seigneur d\'Arques.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1576, s: 0, titre: 'La famille de Grave', recit: 'Vers cette date, le château de Lanet quitte la famille d\'Arse et passe à la famille de Grave.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
  ] },
  // Maisons
  '11213': { L: [
    { y: 1215, s: 0, titre: 'Un seigneur venu du Nord', recit: 'Le village de Maisons, qui était à l\'abbaye de Lagrasse, est donné à Alain de Roucy, seigneur de Termes.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1653, s: 0, titre: 'Une vieille porte', recit: 'Cette date est gravée sur une vieille maison du village. C\'était peut-être celle du seigneur.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1838, s: 10, titre: 'La mine du Canal', recit: 'La mine du Canal ouvre à Maisons. Le village a alors trois moulins et vingt-sept bergeries.', src: 'Montrouch Organic, page sur le passé de Maisons (en anglais)', url: 'https://montrouchorganic.com/decline-maisons-hautes-corbieres/' },
  ] },
  // Marquein
  '11218': { L: [
    { y: 1464, s: 0, titre: 'Une maison forte', recit: 'Rogier de Roquefort déclare ses biens. Il a une maison fortifiée à Marquein, et un pigeonnier posé sur quatre piliers.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1539, s: 0, titre: 'Le château de Dauphine', recit: 'Dauphine de Montbrun, veuve de Jean de Roquefort, fait construire un nouveau château à Marquein.', src: 'Ministère de la Culture, notice PA00102759', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102759' },
    { y: 1579, s: 0, titre: 'Une reine en visite', recit: 'La reine Catherine de Médicis s\'arrête au château de Marquein. Henri de Navarre, le futur roi Henri IV, y vient aussi.', src: 'Ministère de la Culture, notice PA00102759', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102759' },
  ] },
  // Miraval-Cabardès
  '11232': { L: [
    { y: 1270, s: 0, titre: 'Le château de Miraval', recit: 'Un texte cite le château de Miraval-Cabardès. Un escalier taillé dans le rocher mène à ses ruines.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1975, s: 6, titre: 'L\'évêque de pierre', recit: 'La statue d\'un évêque, sculptée au XVIe siècle, est classée monument historique. On la voit dans l\'église de Miraval-Cabardès.', src: 'Communes du Cabardès, page sur Miraval', url: 'http://communesducabardes.wifeo.com/miraval-cabardes.php' },
  ] },
  // Rouffiac-des-Corbières
  '11326': { L: [
    { y: 1215, s: 0, titre: 'Rouffiac passe au roi', recit: 'Rouffiac-des-Corbières est réuni aux terres du roi de France.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
    { y: 1272, s: 0, titre: 'Le château de Rouffiac', recit: 'Un texte cite le château de Rouffiac-des-Corbières, à l\'entrée du village. Il n\'en reste rien.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
    { y: 1924, s: 6, titre: 'La cave des vignerons', recit: 'Soixante vignerons créent la cave coopérative de Rouffiac-des-Corbières. Ses bâtiments ont été rasés depuis.', src: 'Caves coopératives, page sur Rouffiac', url: 'https://www.cavescooperatives.fr/article-rouffiac-des-corbieres-aude-67347890.html' },
  ] },
  // Saint-Amans
  '11331': { L: [
    { y: 1477, s: 0, titre: 'Un comté', recit: 'Le roi fait de Saint-Amans un comté.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1609, s: 0, titre: 'Le retour au roi', recit: 'Saint-Amans revient sous l\'autorité du roi.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
  ] },
  // Saint-Just-et-le-Bézu
  '11350': { L: [
    { y: 1210, s: 0, titre: 'Le château est pris', recit: 'Pendant la croisade contre les cathares, le château du Bézu est pris.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1231, s: 0, titre: 'Un nom ancien', recit: 'Un texte appelle le château du Bézu « castrum de Abedum ». Le nom du village vient sans doute de là.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1573, s: 0, titre: 'Le manoir de Tripliés', recit: 'Pendant les guerres de Religion, des protestants détruisent une partie du manoir de Tripliés, à Saint-Just-et-le-Bézu.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
  ] },
  // Saint-Louis-et-Parahou
  '11352': { L: [
    { y: 1300, s: 0, titre: 'Un bourg pour le roi', recit: 'Le roi et Guillaume de Castelpore s\'entendent pour créer un bourg. Il s\'appellera Saint-Louis.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1536, s: 0, titre: 'Le château brûle', recit: 'Les Espagnols brûlent le château de Saint-Louis. Rebâti ensuite, il est devenu une ferme.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
  ] },
  // Salvezines
  '11373': { L: [
    { y: 954, s: 0, titre: 'L\'église du Caunil', recit: 'L\'église du Caunil, un hameau de Salvezines, appartient à l\'abbaye de Saint-Martin-Lys.', src: 'Pyrénées Audoises Tourisme, page sur Salvezines', url: 'https://www.pyreneesaudoises.com/nos-villages/salvezines/' },
    { y: 1867, s: 6, titre: 'Salvezines devient une commune', recit: 'Le 24 juillet, Salvezines devient une commune. C\'était un hameau de Puilaurens.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
  ] },
  // Termes
  '11388': { L: [
    { y: 1210, s: 0, titre: 'Quatre mois de siège', recit: 'Simon de Montfort, chef de la croisade contre les cathares, assiège le château de Termes de la fin juillet au 23 novembre, puis le prend.', src: 'Site du château de Termes', url: 'https://guide.chateau-termes.com/rappel-chronologique.html' },
    { y: 1653, s: 0, titre: 'Le château démoli', recit: 'Le roi fait démolir la forteresse de Termes. Un maçon de Limoux s\'en charge.', src: 'Site du château de Termes', url: 'https://guide.chateau-termes.com/rappel-chronologique.html' },
    { y: 1989, s: 6, titre: 'Un franc pour un château', recit: 'La commune de Termes achète les ruines du château pour un franc symbolique. Trois ans plus tard, elles ouvrent aux visiteurs.', src: 'Site du château de Termes', url: 'https://guide.chateau-termes.com/rappel-chronologique.html' },
  ] },
  // Haute-Garonne, lot 1
  // Toulouse
  '31555': { L: [
    { y: 250, s: 0, titre: 'Le martyre de Saturnin', recit: 'Vers cette année-là, l\'évêque Saturnin, appelé aussi Sernin, est tué à Toulouse pour sa foi chrétienne. La basilique Saint-Sernin porte son nom.', src: 'Larousse en ligne, article sur Toulouse', url: 'https://www.larousse.fr/encyclopedie/ville/wd/147167' },
    { y: 507, s: 0, titre: 'Clovis prend Toulouse', recit: 'Clovis, le roi des Francs, prend Toulouse. La ville était la capitale du roi des Wisigoths, qu\'il vient de battre à Vouillé.', src: 'Larousse en ligne, article sur Toulouse', url: 'https://www.larousse.fr/encyclopedie/ville/wd/147167' },
    { y: 721, s: 0, titre: 'Toulouse assiégée', recit: 'En juin, le duc Eudes repousse l\'armée arabe d\'al-Samh devant Toulouse.', src: 'Larousse en ligne, article sur Toulouse', url: 'https://www.larousse.fr/encyclopedie/ville/wd/147167' },
    { y: 1189, s: 0, titre: 'Les capitouls', recit: 'Les élus qui dirigent Toulouse prennent le nom de capitouls.', src: 'Larousse en ligne, article sur Toulouse', url: 'https://www.larousse.fr/encyclopedie/ville/wd/147167' },
    { y: 1324, s: 0, titre: 'Les Jeux floraux', recit: 'Le 3 mai, on fonde à Toulouse les Jeux floraux, un concours de poésie.', src: 'Larousse en ligne, article sur Toulouse', url: 'https://www.larousse.fr/encyclopedie/ville/wd/147167' },
    { y: 1443, s: 0, titre: 'Le parlement de Toulouse', recit: 'Le 4 juin, le parlement de Toulouse est rétabli. C\'est une grande cour de justice du roi.', src: 'Larousse en ligne, article sur Toulouse', url: 'https://www.larousse.fr/encyclopedie/ville/wd/147167' },
    { y: 1814, s: 10, titre: 'Les Anglais à Toulouse', recit: 'Le 10 avril, l\'armée anglaise de Wellington et l\'armée française du maréchal Soult se battent à Toulouse. Soult abandonne ensuite la ville.', src: 'Commune de Seilh, page d\'histoire', url: 'https://www.mairie-seilh.fr/ma-ville/decouvrir-seilh/histoire' },
    { y: 1856, s: 10, titre: 'Le train arrive', recit: 'Le chemin de fer relie Toulouse à Bordeaux. La ville compte environ 100 000 habitants.', src: 'Larousse en ligne, article sur Toulouse', url: 'https://www.larousse.fr/encyclopedie/ville/wd/147167' },
    { y: 1917, s: 6, titre: 'Les avions de Latécoère', recit: 'Pierre-Georges Latécoère s\'installe à Toulouse. La construction d\'avions commence.', src: 'Larousse en ligne, article sur Toulouse', url: 'https://www.larousse.fr/encyclopedie/ville/wd/147167' },
    { y: 1993, s: 5, titre: 'Le métro', recit: 'La première ligne du métro de Toulouse ouvre.', src: 'Larousse en ligne, article sur Toulouse', url: 'https://www.larousse.fr/encyclopedie/ville/wd/147167' },
  ] },
  // Colomiers
  '31149': { L: [
    { y: 1959, s: 6, titre: 'La ville nouvelle', recit: 'Le maire Eugène Montel, Alex Raymond et l\'architecte René Viguier préparent le plan qui va transformer Colomiers en ville.', src: 'Ville de Colomiers, exposition des archives', url: 'https://www.ville-colomiers.fr/fileadmin/user_upload/Fichiers_Pages/La_Ville_de_Colomiers/ExpoArchivesColomiers_Patrimoine.pdf' },
    { y: 1972, s: 6, titre: 'Le Tour de France arrive', recit: 'Le 11 juillet, une étape du Tour de France partie de Luchon arrive à Colomiers.', src: 'Ville de Colomiers, exposition des archives', url: 'https://www.ville-colomiers.fr/fileadmin/user_upload/Fichiers_Pages/La_Ville_de_Colomiers/ExpoArchivesColomiers_Patrimoine.pdf' },
    { y: 1999, s: 5, titre: 'Une finale à Dublin', recit: 'Le 31 janvier, le club de rugby de Colomiers joue la finale de la Coupe d\'Europe, à Dublin.', src: 'Ville de Colomiers, exposition des archives', url: 'https://www.ville-colomiers.fr/fileadmin/user_upload/Fichiers_Pages/La_Ville_de_Colomiers/ExpoArchivesColomiers_Patrimoine.pdf' },
  ] },
  // Tournefeuille
  '31557': { L: [
    { y: 1503, s: 0, titre: 'Une église qui dépend de Toulouse', recit: 'L\'église de Tournefeuille dépend de la paroisse Saint-Nicolas de Toulouse.', src: 'Ville de Tournefeuille, page Découvrir ma ville', url: 'https://www.mairie-tournefeuille.fr/ma-ville/decouvrir-ma-ville/' },
    { y: 1770, s: 10, titre: 'L\'église neuve', recit: 'On construit la nouvelle église de Tournefeuille, avec son clocher en forme de mur. Le centre du village commence à grandir.', src: 'Ville de Tournefeuille, page Découvrir ma ville', url: 'https://www.mairie-tournefeuille.fr/ma-ville/decouvrir-ma-ville/' },
    { y: 1931, s: 6, titre: 'Un président à Tournefeuille', recit: 'Gaston Doumergue, qui vient de finir son mandat de président de la République, se retire à Tournefeuille. On le rappelle au gouvernement en 1934.', src: 'Ville de Tournefeuille, page Découvrir ma ville', url: 'https://www.mairie-tournefeuille.fr/ma-ville/decouvrir-ma-ville/' },
  ] },
  // Blagnac
  '31069': { L: [
    { y: 1141, s: 0, titre: 'Des terres aux Hospitaliers', recit: 'Le comte de Toulouse Alphonse Jourdain donne des terres de Blagnac aux Hospitaliers, des moines soldats.', src: 'Amis des archives de la Haute-Garonne, étude sur les Hospitaliers', url: 'https://www.2a31.net/pb_numerisees/pb_175_txt.pdf' },
    { y: 1807, s: 10, titre: 'Blagnac et Toulouse échangent des terres', recit: 'Blagnac et Toulouse échangent des terrains. Blagnac n\'a plus rien sur l\'autre rive, au bout de son pont.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse, suite', url: 'https://www.2a31.net/pb_numerisees/pb_107_txt.pdf' },
    { y: 1860, s: 6, titre: 'Un couvent à Blagnac', recit: 'On commence à bâtir le couvent Sainte-Catherine de Sienne, sur les plans d\'Henry Bach. Des religieuses trappistines s\'y installent.', src: 'Ministère de la Culture, notice sur le couvent de Blagnac', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000046' },
    { y: 1875, s: 6, titre: 'La Garonne déborde', recit: 'Le 23 juin, la Garonne envahit Blagnac. Une plaque marque la hauteur de l\'eau.', src: 'Repères de crues, ministère de l\'Écologie, Blagnac', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/448481/site' },
  ] },
  // Muret
  '31395': { L: [
    { y: 1213, s: 0, titre: 'La bataille de Muret', recit: 'Le 12 septembre, Simon de Montfort, chef de la croisade contre les cathares, gagne la bataille de Muret. Le roi Pierre II d\'Aragon y est tué.', src: 'Herodote.net, 12 septembre 1213', url: 'https://www.herodote.net/12_septembre_1213-evenement-12130912.php' },
    { y: 1548, s: 0, titre: 'Les reliques de saint Germier', recit: 'On construit une crypte sous l\'église Saint-Jacques de Muret, pour garder les reliques de saint Germier.', src: 'Tourisme en Occitanie, page sur l\'église Saint-Jacques de Muret', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/eglise-saint-jacques-muret_TFOPCUMID031FS0009C/' },
    { y: 1750, s: 10, titre: 'Le château de Cadeilhac', recit: 'Vers cette année-là, François d\'Abolin, ancien apothicaire du roi de Naples, rebâtit le château de Cadeilhac, à Muret.', src: 'Ministère de la Culture, notice sur le château de Cadeilhac', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000062' },
    { y: 1930, s: 6, titre: 'Le parc Clément Ader', recit: 'Le 21 septembre, on inaugure un parc en l\'honneur de Clément Ader, pionnier de l\'aviation né à Muret. Le sculpteur Paul Landowski a fait le grand monument.', src: 'Ministère de la Culture, notice sur le parc Clément Ader', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000039' },
  ] },
  // Plaisance-du-Touch
  '31424': { L: [
    { y: 1164, s: 0, titre: 'Plaisance apparaît', recit: 'Un texte cite le village pour la première fois connue. Il se trouve sur la rive gauche du Touch.', src: 'Ville de Plaisance-du-Touch, page d\'histoire', url: 'https://www.plaisancedutouch.fr/lhistoire-de-plaisance-du-touch' },
    { y: 1285, s: 0, titre: 'La bastide', recit: 'Plaisance devient une bastide, une ville neuve aux rues tracées d\'avance.', src: 'Amis des archives de la Haute-Garonne, étude de Pierre Gérard sur les bastides', url: 'https://www.2a31.net/pb_numerisees/pb_102_txt.pdf' },
    { y: 1841, s: 10, titre: 'L\'école des garçons', recit: 'La commune de Plaisance achète une maison de la rue Maubec pour y mettre l\'école des garçons.', src: 'Ville de Plaisance-du-Touch, page d\'histoire', url: 'https://www.plaisancedutouch.fr/lhistoire-de-plaisance-du-touch' },
    { y: 1891, s: 6, titre: 'Plaisance du Touch', recit: 'La commune prend son nom définitif : Plaisance du Touch.', src: 'Ville de Plaisance-du-Touch, page d\'histoire', url: 'https://www.plaisancedutouch.fr/lhistoire-de-plaisance-du-touch' },
  ] },
  // Cugnaux
  '31157': { L: [
    { y: 1680, s: 0, titre: 'Le château de la Cassagnère', recit: 'Le baron Pierre de Papus fait bâtir le château de la Cassagnère, à Cugnaux.', src: 'Ville de Cugnaux, page d\'histoire', url: 'https://www.ville-cugnaux.fr/ma-ville/decouvrir-la-ville/histoire/' },
    { y: 1824, s: 10, titre: 'L\'église brûle', recit: 'L\'ancienne église Saint-Laurent, que Cugnaux partageait avec Villeneuve, est détruite par un incendie.', src: 'Ville de Cugnaux, page d\'histoire', url: 'https://www.ville-cugnaux.fr/ma-ville/decouvrir-la-ville/histoire/' },
    { y: 1827, s: 10, titre: 'La nouvelle église', recit: 'On inaugure la nouvelle église Saint-Laurent de Cugnaux, en briques roses.', src: 'Ville de Cugnaux, page d\'histoire', url: 'https://www.ville-cugnaux.fr/ma-ville/decouvrir-la-ville/histoire/' },
    { y: 1934, s: 6, titre: 'Les avions de Francazal', recit: 'La base aérienne de Francazal s\'installe près de Cugnaux.', src: 'Ville de Cugnaux, page d\'histoire', url: 'https://www.ville-cugnaux.fr/ma-ville/decouvrir-la-ville/histoire/' },
  ] },
  // Balma
  '31044': { L: [
    { y: 1194, s: 0, titre: 'Balma et Toulouse', recit: 'La rivière Hers marque la limite entre Balma et Toulouse.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse, suite', url: 'https://www.2a31.net/pb_numerisees/pb_107_txt.pdf' },
    { y: 1370, s: 0, titre: 'Le château de Thégra', recit: 'Un texte cite le château de Thégra, à Balma.', src: 'Ministère de la Culture, notice sur le château de Thégra', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094282' },
    { y: 1584, s: 0, titre: 'Un capitoul à Thégra', recit: 'Durand d\'Abbatia est capitoul, c\'est-à-dire un des élus de Toulouse. C\'est sans doute lui qui fait bâtir le château de Thégra que l\'on voit à Balma.', src: 'Ministère de la Culture, notice sur le château de Thégra', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094282' },
  ] },
  // Ramonville-Saint-Agne
  '31446': { L: [
    { y: 1766, s: 10, titre: 'Un ruisseau sous le canal', recit: 'L\'ingénieur François Garipuy dessine l\'aqueduc de Saint-Agne. Il fait passer un ruisseau sous le canal du Midi.', src: 'Canal-du-midi.com, page sur Ramonville (en anglais)', url: 'https://www.canal-du-midi.com/en/explore/along-the-waters/toulouse-to-naurouze/ramonville-ports-aqueduct/' },
    { y: 1808, s: 10, titre: 'Saint-Agne reprend son nom', recit: 'Pendant la Révolution, on avait supprimé le nom de Saint-Agne. Il est rendu au village.', src: 'Ville de Ramonville, page Le saviez-vous', url: 'https://www.ramonville.fr/votre-ville/actualite/item/76le-saviez-vous' },
    { y: 1840, s: 10, titre: 'Ramonville et Saint-Agne', recit: 'Le village de Ramonville est coupé en deux. Une partie va à Auzeville. L\'autre rejoint Saint-Agne, qui s\'appelle maintenant Ramonville-Saint-Agne.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse, suite', url: 'https://www.2a31.net/pb_numerisees/pb_107_txt.pdf' },
  ] },
  // Castanet-Tolosan
  '31113': { L: [
    { y: 1687, s: 0, titre: 'Un pont-canal à Castanet', recit: 'D. Gillade commence à bâtir un aqueduc voulu par Vauban : un ruisseau passe sous le canal du Midi. Les travaux durent jusqu\'en 1689.', src: 'Ministère de la Culture, notice sur l\'aqueduc de Castanet', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000021' },
    { y: 1842, s: 10, titre: 'L\'église de Castanet', recit: 'L\'église Saint-Gervais et Saint-Protais est terminée, après dix ans de travaux.', src: 'Ministère de la Culture, notice sur l\'église de Castanet', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00125565' },
    { y: 1857, s: 10, titre: 'Le clocher', recit: 'L\'église de Castanet reçoit son clocher et ses chapelles de côté.', src: 'Ministère de la Culture, notice sur l\'église de Castanet', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00125565' },
  ] },
  // Saint-Orens-de-Gameville
  '31506': { L: [
    { y: 1570, s: 0, titre: 'L\'église brûlée', recit: 'Vers cette année-là, pendant les guerres de Religion, un incendie touche l\'église de Saint-Orens. Elle est ensuite en partie rebâtie.', src: 'Ville de Saint-Orens, page sur l\'église', url: 'https://www.ville-saint-orens.fr/eglise/' },
    { y: 1578, s: 0, titre: 'La croix de fer', recit: 'Cette année-là, on plante à Saint-Orens une croix en fer forgé, avec le Christ, une lance et une éponge.', src: 'Ministère de la Culture, notice sur la croix de Saint-Orens', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094471' },
    { y: 1790, s: 10, titre: 'Trois villages réunis', recit: 'Le 31 décembre, Gameville, Lantourville et Cayras deviennent une seule commune. Leurs délégués s\'étaient réunis en avril sous le porche de l\'église.', src: 'Ville de Saint-Orens, page sur l\'église', url: 'https://www.ville-saint-orens.fr/eglise/' },
  ] },
  // L'Union
  '31561': { L: [
    { y: 1791, s: 10, titre: 'Deux villages réunis', recit: 'Le 12 mars, le département réunit Belbèze et Lacournaudric en une seule commune, appelée Saint-Jean de Kyrie Eleison. Les habitants de Belbèze n\'en veulent pas.', src: 'Amis des archives de la Haute-Garonne, histoire de L\'Union et de Saint-Jean', url: 'https://www.2a31.net/pb_numerisees/pb_154_txt.pdf' },
    { y: 1794, s: 10, titre: 'La commune s\'appelle L\'Union', recit: 'En janvier, le maire Jean Négrié propose un nouveau nom pour la commune : L\'Union.', src: 'Amis des archives de la Haute-Garonne, histoire de L\'Union et de Saint-Jean', url: 'https://www.2a31.net/pb_numerisees/pb_154_txt.pdf' },
    { y: 1868, s: 6, titre: 'L\'Union coupée en deux', recit: 'Le 4 décembre, Saint-Jean se sépare de L\'Union et devient une commune. L\'Union passe de 826 à 468 habitants.', src: 'Amis des archives de la Haute-Garonne, histoire de L\'Union et de Saint-Jean', url: 'https://www.2a31.net/pb_numerisees/pb_154_txt.pdf' },
  ] },
  // Fonsorbes
  '31187': { L: [
    { y: 1205, s: 0, titre: 'La charte de Fonsorbes', recit: 'Le 12 avril, le seigneur Bernard d\'Orbessan donne une charte aux habitants de Fonsorbes. Elle fixe leurs droits.', src: 'Amis des archives de la Haute-Garonne, étude sur les Hospitaliers', url: 'https://www.2a31.net/pb_numerisees/pb_175_txt.pdf' },
    { y: 1279, s: 0, titre: 'Les coutumes du village', recit: 'Guillaume de Villaret, chef des Hospitaliers de la région, donne ses règles écrites à Fonsorbes.', src: 'Amis des archives de la Haute-Garonne, étude sur les Hospitaliers', url: 'https://www.2a31.net/pb_numerisees/pb_175_txt.pdf' },
    { y: 1851, s: 10, titre: 'L\'église agrandie', recit: 'L\'architecte Adrien Saint-André commence à agrandir l\'église de Fonsorbes. Les travaux durent jusqu\'en 1867.', src: 'Tourisme en Occitanie, page sur l\'église de Fonsorbes', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/eglise-saint-jean-baptiste-fonsorbes_TFOPCUMID031V50LDU0/' },
  ] },
  // Saint-Gaudens
  '31483': { L: [
    { y: 1843, s: 10, titre: 'La halle aux grains', recit: 'La halle aux grains de Saint-Gaudens est terminée. L\'architecte Stupuy avait commencé les travaux en 1830.', src: 'Ministère de la Culture, notice sur la halle de Saint-Gaudens', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000067' },
    { y: 1923, s: 6, titre: 'Le maréchal Foch à Saint-Gaudens', recit: 'Le 28 octobre, le maréchal Foch inaugure le monument aux morts de Saint-Gaudens, du sculpteur Ducuing.', src: 'Amis des archives de la Haute-Garonne, le monument aux morts de Saint-Gaudens', url: 'https://www.2a31.net/pb_numerisees/pb_96_txt.pdf' },
    { y: 1951, s: 6, titre: 'Le monument des trois maréchaux', recit: 'Le 20 octobre, le président Vincent Auriol inaugure le monument aux maréchaux Foch, Joffre et Gallieni. Six cents invités déjeunent sous la halle.', src: 'Amis des archives de la Haute-Garonne, l\'inauguration de 1951', url: 'https://www.2a31.net/pb_numerisees/pb_105_txt.pdf' },
    { y: 1973, s: 6, titre: 'Saint-Gaudens et Lieoux', recit: 'Le 5 novembre, le village de Lieoux s\'associe à Saint-Gaudens.', src: 'Amis des archives de la Haute-Garonne, histoire des communes, par Jean Le Pottier', url: 'https://www.2a31.net/pb_numerisees/pb_151_txt.pdf' },
  ] },
  // Villeneuve-Tolosane
  '31588': { L: [
    { y: 1824, s: 10, titre: 'L\'église brûle', recit: 'L\'église Saint-Laurent, que Villeneuve partageait avec Cugnaux, est détruite par un incendie.', src: 'Ville de Cugnaux, page d\'histoire', url: 'https://www.ville-cugnaux.fr/ma-ville/decouvrir-la-ville/histoire/' },
    { y: 1839, s: 10, titre: 'Une paroisse à Villeneuve', recit: 'Villeneuve a enfin sa propre paroisse. Elle n\'avait qu\'une petite église dépendante depuis 1829.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse, suite', url: 'https://www.2a31.net/pb_numerisees/pb_107_txt.pdf' },
  ] },
  // Castelginest
  '31116': { L: [
    { y: 1137, s: 0, titre: 'Castelginest apparaît', recit: 'Le nom de Castelginest est écrit sur un parchemin. C\'est la première fois connue.', src: 'Ville de Castelginest, page d\'histoire', url: 'https://www.mairie-castelginest.fr/fr/la-mairie/decouvrir-la-commune/histoire/' },
    { y: 1367, s: 0, titre: 'Un fort contre la guerre', recit: 'Le 12 juin, pendant la guerre de Cent Ans, l\'abbé de Saint-Sernin et les habitants de Castelginest décident de bâtir un fort en terre.', src: 'Ville de Castelginest, page d\'histoire', url: 'https://www.mairie-castelginest.fr/fr/la-mairie/decouvrir-la-commune/histoire/' },
    { y: 1689, s: 0, titre: 'Le pilori arraché', recit: 'Dans la nuit du 26 décembre, des inconnus arrachent le pilori de Castelginest, le poteau où l\'on exposait les condamnés.', src: 'Ville de Castelginest, page d\'histoire', url: 'https://www.mairie-castelginest.fr/fr/la-mairie/decouvrir-la-commune/histoire/' },
    { y: 1853, s: 10, titre: 'La mairie', recit: 'On construit la mairie de Castelginest, sur les plans de l\'architecte Jacques-Jean Esquié.', src: 'Ville de Castelginest, page d\'histoire', url: 'https://www.mairie-castelginest.fr/fr/la-mairie/decouvrir-la-commune/histoire/' },
  ] },
  // Saint-Jean
  '31488': { L: [
    { y: 1866, s: 6, titre: 'Une nouvelle église', recit: 'Le 30 septembre, la nouvelle église Saint-Jean-Baptiste devient l\'église de la paroisse. Des habitants l\'avaient payée et donnée à la commune.', src: 'Amis des archives de la Haute-Garonne, histoire de L\'Union et de Saint-Jean', url: 'https://www.2a31.net/pb_numerisees/pb_154_txt.pdf' },
    { y: 1868, s: 6, titre: 'Saint-Jean devient une commune', recit: 'Le 4 décembre, Saint-Jean se sépare de L\'Union. La nouvelle commune compte 358 habitants.', src: 'Amis des archives de la Haute-Garonne, histoire de L\'Union et de Saint-Jean', url: 'https://www.2a31.net/pb_numerisees/pb_154_txt.pdf' },
  ] },
  // Seysses
  '31547': { L: [
    { y: 1778, s: 10, titre: 'Une église trop petite', recit: 'Le 15 décembre, l\'archevêque Loménie de Brienne visite Seysses. Il demande d\'agrandir l\'église.', src: 'Tourisme en Occitanie, page sur l\'église de Seysses', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/eglise-seysses_TFOPCUMID031V50LDY4/' },
    { y: 1790, s: 10, titre: 'L\'église agrandie ouvre', recit: 'L\'église de Seysses rouvre, agrandie par Jean Broquière, un maçon de Toulouse. Le baron de Guilhermin avait avancé l\'argent.', src: 'Tourisme en Occitanie, page sur l\'église de Seysses', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/eglise-seysses_TFOPCUMID031V50LDY4/' },
  ] },
  // Auterive
  '31033': { L: [
    { y: 1361, s: 0, titre: 'Une riche famille achète', recit: 'La famille Ysalguier, de Toulouse, achète des terrains dans la ville haute d\'Auterive à des religieux, les Dominicains.', src: 'Ministère de la Culture, notice sur la maison Malbosc', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000125' },
    { y: 1574, s: 0, titre: 'L\'église abîmée', recit: 'Pendant les guerres de Religion, l\'église Saint-Paul d\'Auterive est gravement abîmée.', src: 'Ministère de la Culture, notice sur l\'église d\'Auterive', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094271' },
    { y: 1618, s: 0, titre: 'L\'église relevée', recit: 'La nef de l\'église Saint-Paul d\'Auterive est rebâtie. Les travaux avaient commencé en 1599.', src: 'Ministère de la Culture, notice sur l\'église d\'Auterive', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094271' },
    { y: 1996, s: 5, titre: 'L\'Ariège déborde', recit: 'Le 1er décembre, l\'Ariège en crue monte dans Auterive. Un repère marque la hauteur de l\'eau.', src: 'Repères de crues, ministère de l\'Écologie, Auterive', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/449249/site' },
  ] },
  // Léguevin
  '31291': { L: [
    { y: 1121, s: 0, titre: 'Un village protégé', recit: 'Une charte de l\'évêque Amiel cite la sauveté de Léguevin. C\'est un village placé sous la protection de l\'Église, ici celle des Hospitaliers.', src: 'Amis des archives de la Haute-Garonne, étude sur les Hospitaliers', url: 'https://www.2a31.net/pb_numerisees/pb_175_txt.pdf' },
    { y: 1309, s: 0, titre: 'La bastide de Léguevin', recit: 'Jourdain de l\'Isle fonde la bastide de Léguevin, une ville neuve aux rues tracées d\'avance.', src: 'Amis des archives de la Haute-Garonne, étude sur les Hospitaliers', url: 'https://www.2a31.net/pb_numerisees/pb_175_txt.pdf' },
  ] },
  // Saint-Lys
  '31499': { L: [
    { y: 1280, s: 0, titre: 'La bastide de Saint-Lys', recit: 'Saint-Lys est fondée : c\'est une bastide, une ville neuve. Son nom vient des lys du roi de France.', src: 'Amis des archives de la Haute-Garonne, étude de Pierre Gérard sur les bastides', url: 'https://www.2a31.net/pb_numerisees/pb_102_txt.pdf' },
    { y: 1799, s: 10, titre: 'Les archives brûlées', recit: 'Le 6 août, des royalistes en révolte contre la République entrent dans Saint-Lys et brûlent les archives de la mairie.', src: 'Amis des archives de la Haute-Garonne, les archives du canton de Saint-Lys', url: 'https://www.2a31.net/pb_numerisees/pb_145_txt.pdf' },
    { y: 1846, s: 10, titre: 'La halle ovale', recit: 'La halle de Saint-Lys est terminée. Son architecte, Edmond Chambert, lui a donné une forme ovale.', src: 'Ministère de la Culture, notice sur la halle de Saint-Lys', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000068' },
    { y: 1877, s: 6, titre: 'L\'église s\'effondre', recit: 'Le 24 janvier, l\'église de Saint-Lys s\'écroule. La précédente était déjà tombée en 1714. Une nouvelle est construite en 1881.', src: 'Amis des archives de la Haute-Garonne, les archives du canton de Saint-Lys', url: 'https://www.2a31.net/pb_numerisees/pb_145_txt.pdf' },
    { y: 1948, s: 6, titre: 'La voix des marins', recit: 'En septembre, Saint-Lys Radio commence à relier par la voix les bateaux en mer et la terre. Le centre ferme en janvier 1998.', src: 'Amis des archives de la Haute-Garonne, les archives du canton de Saint-Lys', url: 'https://www.2a31.net/pb_numerisees/pb_145_txt.pdf' },
  ] },
  // Revel
  '31451': { L: [
    { y: 1342, s: 0, titre: 'La naissance de Revel', recit: 'Le 8 juin, on plante un pieu au milieu de la future ville : Revel est fondée, au nom du roi Philippe VI.', src: 'Ville de Revel, exposition de 2024', url: 'https://www.mairie-revel.fr/wp-content/uploads/2025/05/2024-10-Expo-palissades-Chantier.pdf' },
    { y: 1567, s: 0, titre: 'L\'église pillée', recit: 'Pendant les guerres de Religion, l\'église Notre-Dame-des-Grâces de Revel est pillée. Elle l\'est encore en 1576.', src: 'Tourisme en Occitanie, page sur l\'église de Revel', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/eglise-notre-dame-des-graces-revel_TFOPCUMID031V501ZFC/' },
    { y: 1667, s: 0, titre: 'Le canal du Midi commence', recit: 'Les travaux du canal du Midi de Pierre-Paul Riquet commencent. Près de Revel, le barrage de Saint-Ferréol gardera l\'eau dont le canal a besoin.', src: 'Ministère de la Culture, notice sur le barrage de Saint-Ferréol', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000008' },
    { y: 1834, s: 10, titre: 'Le beffroi change', recit: 'Les parties en bois du beffroi de Revel, la tour au milieu de la halle, sont refaites en pierre.', src: 'Ville de Revel, exposition de 2024', url: 'https://www.mairie-revel.fr/wp-content/uploads/2025/05/2024-10-Expo-palissades-Chantier.pdf' },
    { y: 1889, s: 6, titre: 'La nouvelle église', recit: 'L\'église Notre-Dame-des-Grâces de Revel, entièrement rebâtie, est terminée.', src: 'Tourisme en Occitanie, page sur l\'église de Revel', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/eglise-notre-dame-des-graces-revel_TFOPCUMID031V501ZFC/' },
  ] },
  // Aucamville
  '31022': { L: [
    { y: 1845, s: 10, titre: 'Une église et un curé', recit: 'Aucamville reçoit une église et un curé.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse, suite', url: 'https://www.2a31.net/pb_numerisees/pb_107_txt.pdf' },
    { y: 1846, s: 10, titre: 'Croix-Bénite rejoint Aucamville', recit: 'La commune de Croix-Bénite est réunie à Aucamville.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse, suite', url: 'https://www.2a31.net/pb_numerisees/pb_107_txt.pdf' },
  ] },
  // Frouzins
  '31203': { L: [
    { y: 1522, s: 0, titre: 'L\'église de Frouzins', recit: 'On commence à bâtir l\'église de Frouzins.', src: 'Histoires d\'antan et d\'à présent, blog de généalogie', url: 'https://magenealogie.eklablog.com/f-comme-frouzins-a130455018' },
    { y: 1784, s: 10, titre: 'Le village mesuré', recit: 'L\'arpenteur Sacareau, venu d\'Empeaux, dessine le plan de toutes les terres de Frouzins. Le village compte une centaine de maisons.', src: 'Histoires d\'antan et d\'à présent, blog de généalogie', url: 'https://magenealogie.eklablog.com/f-comme-frouzins-a130455018' },
  ] },
  // Portet-sur-Garonne
  '31433': { L: [
    { y: 961, s: 0, titre: 'Portet apparaît', recit: 'Un texte cite Portet pour la première fois connue.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse', url: 'https://www.2a31.net/pb_numerisees/pb_106_txt.pdf' },
    { y: 1558, s: 0, titre: 'La cloche de l\'église', recit: 'Cette année-là, on fond une cloche en bronze. L\'église Saint-Martin de Portet la garde encore.', src: 'Tourisme en Occitanie, page sur l\'église de Portet', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/eglise-saint-martin-portet-sur-garonne_TFOPCUMID031V50LDXI/' },
    { y: 1701, s: 10, titre: 'La pyramide frontière', recit: 'Une pyramide de pierre marque à Portet la limite entre deux provinces, la Guyenne et le Languedoc.', src: 'Ministère de la Culture, notice sur la pyramide de Portet', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094429' },
    { y: 2003, s: 5, titre: 'Le musée de la Mémoire', recit: 'Le 6 février, l\'écrivain Elie Wiesel, prix Nobel de la paix, inaugure le musée de la Mémoire. Il se trouve dans un bâtiment de l\'ancien camp du Récébédou, où l\'État français enfermait des étrangers et des juifs.', src: 'Tourisme en Occitanie, page sur le musée de la Mémoire', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/le-musee-de-la-memoire-portet-sur-garonne_TFOPCUMID031FS0004F/' },
  ] },
  // Saint-Jory
  '31490': { L: [
    { y: 1545, s: 0, titre: 'Le château', recit: 'Michel du Faur, un juge de Toulouse, fait bâtir un château à Saint-Jory par l\'architecte Nicolas Bachelier.', src: 'Ministère de la Culture, notice sur le château de Saint-Jory', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094463' },
    { y: 1814, s: 10, titre: 'Wellington à Saint-Jory', recit: 'En avril, le général anglais Wellington passe la Garonne et s\'installe à Saint-Jory, juste avant la bataille de Toulouse. Deux mois plus tôt, le pape Pie VII était passé par le village.', src: 'Amis des archives de la Haute-Garonne, le destin de trois communes', url: 'https://www.2a31.net/pb_numerisees/pb_156_txt.pdf' },
    { y: 1856, s: 10, titre: 'Le train arrive', recit: 'Le 31 août, on inaugure la ligne de chemin de fer de Bordeaux à Sète, qui passe à Saint-Jory.', src: 'Amis des archives de la Haute-Garonne, le destin de trois communes', url: 'https://www.2a31.net/pb_numerisees/pb_156_txt.pdf' },
    { y: 1875, s: 6, titre: 'L\'inondation', recit: 'En juin, la Garonne en crue inonde Saint-Jory.', src: 'Amis des archives de la Haute-Garonne, le destin de trois communes', url: 'https://www.2a31.net/pb_numerisees/pb_156_txt.pdf' },
  ] },
  // Cornebarrieu
  '31150': { L: [
    { y: 1128, s: 0, titre: 'Une vigne donnée', recit: 'Fin décembre, Pierre de Pibrac donne une vigne aux Hospitaliers, des moines soldats. C\'est le plus vieux parchemin connu sur Cornebarrieu.', src: 'Ville de Cornebarrieu, guide 2023-2024', url: 'https://www.cornebarrieu.fr/wdp/wp-content/uploads/2024/05/2023-2024-Guide-pratique_WEB.pdf' },
    { y: 1567, s: 0, titre: 'Un hôpital pour les pauvres', recit: 'Le seigneur Pierre de Voisins crée à Cornebarrieu un hôpital pour les pauvres.', src: 'Ville de Cornebarrieu, guide 2023-2024', url: 'https://www.cornebarrieu.fr/wdp/wp-content/uploads/2024/05/2023-2024-Guide-pratique_WEB.pdf' },
    { y: 1795, s: 10, titre: 'L\'église démolie', recit: 'L\'église Saint-Clément de Cornebarrieu menace de tomber. On la démolit.', src: 'Ville de Cornebarrieu, guide 2023-2024', url: 'https://www.cornebarrieu.fr/wdp/wp-content/uploads/2024/05/2023-2024-Guide-pratique_WEB.pdf' },
    { y: 1903, s: 6, titre: 'Le train', recit: 'Le train de Toulouse à Cadours traverse Cornebarrieu. Il s\'arrête en 1947, à cause des autobus.', src: 'Ville de Cornebarrieu, guide 2023-2024', url: 'https://www.cornebarrieu.fr/wdp/wp-content/uploads/2024/05/2023-2024-Guide-pratique_WEB.pdf' },
  ] },
  // Pibrac
  '31417': { L: [
    { y: 1540, s: 0, titre: 'Le château de Pibrac', recit: 'Le vieux manoir de Pibrac est transformé en château plus confortable.', src: 'Ministère de la Culture, notice sur le château de Pibrac', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094418' },
    { y: 1579, s: 0, titre: 'Naissance de Germaine', recit: 'Germaine Cousin naît à Pibrac. Elle garde les moutons et meurt à 22 ans, en 1601.', src: 'Encyclopédie catholique, article sur Germaine Cousin (en anglais)', url: 'https://www.newadvent.org/cathen/06474a.htm' },
    { y: 1644, s: 0, titre: 'Le tombeau ouvert', recit: 'On ouvre la tombe de Germaine Cousin, dans l\'église de Pibrac. Son corps est retrouvé bien conservé. Les pèlerins commencent à venir.', src: 'Encyclopédie catholique, article sur Germaine Cousin (en anglais)', url: 'https://www.newadvent.org/cathen/06474a.htm' },
    { y: 1794, s: 10, titre: 'Le château abîmé', recit: 'Pendant la Révolution, on abat le haut des tours du château de Pibrac et on casse ses sculptures à coups de marteau.', src: 'Ministère de la Culture, notice sur le château de Pibrac', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094418' },
    { y: 1867, s: 6, titre: 'Sainte Germaine', recit: 'Le 29 juin, à Rome, le pape Pie IX déclare sainte Germaine Cousin, la bergère de Pibrac.', src: 'Encyclopédie catholique, article sur Germaine Cousin (en anglais)', url: 'https://www.newadvent.org/cathen/06474a.htm' },
  ] },
  // Grenade
  '31232': { L: [
    { y: 1290, s: 0, titre: 'La naissance de Grenade', recit: 'Les moines de l\'abbaye de Grandselve et Eustache de Beaumarchais, représentant du roi, fondent la bastide de Grenade. Ils prévoient 3 000 emplacements : un tiers seulement est occupé.', src: 'Amis des archives de la Haute-Garonne, étude de Pierre Gérard sur les bastides, suite', url: 'https://www.2a31.net/pb_numerisees/pb_103_txt.pdf' },
    { y: 1624, s: 0, titre: 'Les Ursulines à Grenade', recit: 'Des religieuses de Toulouse, les Ursulines, s\'installent à Grenade. Le marchand Jean Dépuntis leur donne une maison.', src: 'Ministère de la Culture, notice sur le couvent des Ursulines de Grenade', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094349' },
    { y: 1794, s: 10, titre: 'Le couvent devient hôpital', recit: 'Pendant la Révolution, le couvent des Ursulines de Grenade devient un hôpital militaire.', src: 'Ministère de la Culture, notice sur le couvent des Ursulines de Grenade', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094349' },
    { y: 1955, s: 6, titre: 'Larra quitte Grenade', recit: 'Le 18 juin, le village de Larra se sépare de Grenade et devient une commune.', src: 'Amis des archives de la Haute-Garonne, histoire des communes, par Jean Le Pottier', url: 'https://www.2a31.net/pb_numerisees/pb_151_txt.pdf' },
  ] },
  // Beauzelle
  '31056': { L: [
    { y: 1307, s: 0, titre: 'Beauzelle et Blagnac', recit: 'Beauzelle dépend du seigneur de Blagnac.', src: 'Paroisse de Beauzelle, page d\'histoire', url: 'https://paroisses-constellation.fr/paroisses/paroisses/beauzelle' },
    { y: 1687, s: 0, titre: 'Une lettre du pape', recit: 'Le 17 juillet, le pape Innocent XI permet aux habitants de Beauzelle de créer une confrérie, un groupe de fidèles, en l\'honneur de saint Julien.', src: 'Paroisse de Beauzelle, page d\'histoire', url: 'https://paroisses-constellation.fr/paroisses/paroisses/beauzelle' },
    { y: 1898, s: 6, titre: 'Henri Matisse à Beauzelle', recit: 'En août, le peintre Henri Matisse s\'installe à Beauzelle, le village natal de sa femme Amélie. Il y reste jusqu\'en février 1899.', src: 'Paroisse de Beauzelle, page d\'histoire', url: 'https://paroisses-constellation.fr/paroisses/paroisses/beauzelle' },
  ] },
  // Launaguet
  '31282': { L: [
    { y: 1805, s: 10, titre: 'Le manoir brûle', recit: 'Un incendie détruit l\'ancien manoir de Launaguet.', src: 'Office de tourisme de Toulouse, livret sur Launaguet', url: 'https://www.toulouse-tourisme.com/assets/uploads/sites/3/2026/10/launaguet-2027.pdf' },
    { y: 1829, s: 10, titre: 'La briqueterie', recit: 'Les frères Virebent reçoivent le droit d\'ouvrir une briqueterie à Launaguet. Elle fabrique des décors pour les maisons et marche jusqu\'en 1965.', src: 'Ministère de la Culture, notice sur la briqueterie de Launaguet', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094367' },
    { y: 1845, s: 10, titre: 'Le château des Virebent', recit: 'L\'architecte Auguste Virebent bâtit un nouveau château à Launaguet, pour le baron Dufay. Les décors viennent de la briqueterie de la famille Virebent.', src: 'Ministère de la Culture, notice sur le château de Launaguet', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094690' },
    { y: 1991, s: 5, titre: 'Le château devient mairie', recit: 'La commune de Launaguet achète le château et y installe la mairie.', src: 'Office de tourisme de Toulouse, livret sur Launaguet', url: 'https://www.toulouse-tourisme.com/assets/uploads/sites/3/2026/10/launaguet-2027.pdf' },
  ] },
  // La Salvetat-Saint-Gilles
  '31526': { L: [
    { y: 1096, s: 0, titre: 'Le château du comte', recit: 'Le château de La Salvetat est terminé. Le comte de Toulouse Raymond de Saint-Gilles l\'avait fait commencer en 1088. Il part ensuite en croisade.', src: 'Fondation du patrimoine, page sur le château', url: 'https://www.fondation-patrimoine.org/les-projets/chateau-de-la-salvetat-saint-gilles/53103' },
    { y: 1481, s: 0, titre: 'Les capitouls fuient la peste', recit: 'La peste frappe Toulouse. Les capitouls, les élus de la ville, se réfugient au château de La Salvetat.', src: 'Fondation du patrimoine, page sur le château', url: 'https://www.fondation-patrimoine.org/les-projets/chateau-de-la-salvetat-saint-gilles/53103' },
    { y: 2016, s: 5, titre: 'Le château à la commune', recit: 'La commune de La Salvetat achète son château en mauvais état. Les travaux pour le sauver commencent en 2017.', src: 'Fondation du patrimoine, page sur le château', url: 'https://www.fondation-patrimoine.org/les-projets/chateau-de-la-salvetat-saint-gilles/53103' },
  ] },
  // Aussonne
  '31032': { L: [
    { y: 1306, s: 0, titre: 'Aussonne au roi', recit: 'Géraud Balène, un chevalier, doit de l\'argent au roi Philippe le Bel. Ils échangent des terres, dont Aussonne. C\'est le plus vieux texte connu sur le village.', src: 'Ville d\'Aussonne, page Découvrir Aussonne', url: 'https://www.aussonne.fr/ma-ville/aussonne/' },
    { y: 1794, s: 10, titre: 'Le dernier seigneur', recit: 'Pendant la Révolution, le dernier seigneur d\'Aussonne est condamné à mort par le tribunal de Paris.', src: 'Ville d\'Aussonne, page Découvrir Aussonne', url: 'https://www.aussonne.fr/ma-ville/aussonne/' },
  ] },
  // Merville
  '31341': { L: [
    { y: 1355, s: 0, titre: 'Merville brûle', recit: 'Pendant la guerre de Cent Ans, l\'armée du Prince Noir pille et brûle le premier village de Merville.', src: 'Cirkwi, histoire de Merville', url: 'https://www.cirkwi.com/fr/point-interet/373536-histoire-de-merville' },
    { y: 1363, s: 0, titre: 'Le village change de place', recit: 'Vers cette année-là, le seigneur Jean II Jourdain de l\'Isle rebâtit Merville dans un lieu plus sûr, au bord du plateau.', src: 'Cirkwi, histoire de Merville', url: 'https://www.cirkwi.com/fr/point-interet/373536-histoire-de-merville' },
    { y: 1743, s: 10, titre: 'Le château neuf', recit: 'Le marquis de Chalvet-Rochemonteix commence à bâtir le château de Merville, sur ses propres plans. Il est terminé en 1759.', src: 'Ministère de la Culture, notice sur le château de Merville', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094383' },
    { y: 1850, s: 10, titre: 'Le château de Beillard', recit: 'Le baron de Maynard de Ségoufielle fait rebâtir son domaine de Beillard, à Merville, avec un grand jardin.', src: 'Ministère de la Culture, notice sur le château de Beillard', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094693' },
  ] },
  // Escalquens
  '31169': { L: [
    { y: 1568, s: 0, titre: 'La famille Delpuech', recit: 'La famille Delpuech s\'installe au château d\'Escalquens. Elle y reste plus de deux cents ans, jusqu\'à la Révolution.', src: 'Ville d\'Escalquens, page d\'histoire', url: 'https://www.escalquens.fr/ma-ville/escalquens-se-presente/histoire-demographie-statistiques/' },
    { y: 1772, s: 10, titre: 'Un pont sur l\'Hers', recit: 'On pose les bases d\'un pont en briques sur l\'Hers, à Escalquens. Il est terminé vers 1776.', src: 'Ville d\'Escalquens, page d\'histoire', url: 'https://www.escalquens.fr/ma-ville/escalquens-se-presente/histoire-demographie-statistiques/' },
    { y: 1873, s: 6, titre: 'Le clocher', recit: 'L\'église Saint-Martin d\'Escalquens reçoit son clocher.', src: 'Ville d\'Escalquens, page d\'histoire', url: 'https://www.escalquens.fr/ma-ville/escalquens-se-presente/histoire-demographie-statistiques/' },
  ] },
  // Castelnau-d'Estrétefonds
  '31118': { L: [
    { y: 1159, s: 0, titre: 'Le château apparaît', recit: 'Un texte cite le château de Castelnau, qui appartient aux comtes de Toulouse.', src: 'Ministère de la Culture, notice sur le château de Castelnau', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094307' },
    { y: 1544, s: 0, titre: 'Le château agrandi', recit: 'L\'architecte Nicolas Bachelier travaille au château de Castelnau. Il lui ajoute de nouvelles ailes.', src: 'Ministère de la Culture, notice sur le château de Castelnau', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094307' },
    { y: 1646, s: 0, titre: 'L\'église s\'écroule', recit: 'La nef de l\'église Saint-Martin de Castelnau s\'effondre. La façade tombe à son tour en 1771, puis le chœur en 1812.', src: 'Ministère de la Culture, notice sur l\'église de Castelnau', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000048' },
    { y: 1850, s: 10, titre: 'L\'église réparée', recit: 'Après dix ans de travaux, l\'église Saint-Martin de Castelnau a de nouveau ses voûtes.', src: 'Ministère de la Culture, notice sur l\'église de Castelnau', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000048' },
  ] },
  // Labarthe-sur-Lèze
  '31248': { L: [
    { y: 965, s: 0, titre: 'Labarthe apparaît', recit: 'Un texte cite Labarthe pour la première fois connue.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse', url: 'https://www.2a31.net/pb_numerisees/pb_106_txt.pdf' },
    { y: 1875, s: 6, titre: 'La Lèze déborde', recit: 'Le 23 juin, la Lèze inonde toute sa vallée. Les dégâts sont importants à Labarthe.', src: 'Syndicat de la vallée de la Lèze, historique des inondations', url: 'https://www.smival.fr/inondations/les-crues-de-la-leze/historique-des-inondations' },
    { y: 2000, s: 5, titre: 'Des maisons évacuées', recit: 'Les 10 et 11 juin, la Lèze monte très haut. De nombreux habitants de Labarthe doivent quitter leur maison.', src: 'Syndicat de la vallée de la Lèze, historique des inondations', url: 'https://www.smival.fr/inondations/les-crues-de-la-leze/historique-des-inondations' },
  ] },
  // Fronton
  '31202': { L: [
    { y: 1119, s: 0, titre: 'Le pape à Fronton', recit: 'Le pape Calixte II consacre l\'église Saint-Jean-Baptiste de Fronton.', src: 'Amis des archives de la Haute-Garonne, étude sur les Hospitaliers', url: 'https://www.2a31.net/pb_numerisees/pb_175_txt.pdf' },
    { y: 1122, s: 0, titre: 'Un village neuf', recit: 'Les Hospitaliers reçoivent l\'église de Fronton. Trois cents emplacements sont donnés à bâtir autour d\'elle.', src: 'Amis des archives de la Haute-Garonne, étude sur les Hospitaliers', url: 'https://www.2a31.net/pb_numerisees/pb_175_txt.pdf' },
    { y: 1693, s: 0, titre: 'Le clocher s\'effondre', recit: 'Le clocher de l\'église de Fronton s\'écroule. On le remplace par une tour du château des Hospitaliers.', src: 'Ministère de la Culture, notice sur l\'église de Fronton', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094335' },
  ] },
  // Bruguières
  '31091': { L: [
    { y: 1382, s: 0, titre: 'Le droit de se fortifier', recit: 'Le 9 décembre, les habitants de Bruguières obtiennent le droit de fortifier leur village.', src: 'Amis des archives de la Haute-Garonne, le destin de trois communes', url: 'https://www.2a31.net/pb_numerisees/pb_156_txt.pdf' },
    { y: 1605, s: 0, titre: 'Notre-Dame de Grâce', recit: 'Le 29 novembre, les Dominicains reçoivent la chapelle Notre-Dame de Grâce, à Bruguières.', src: 'Amis des archives de la Haute-Garonne, le destin de trois communes', url: 'https://www.2a31.net/pb_numerisees/pb_156_txt.pdf' },
    { y: 1872, s: 6, titre: 'La tuilerie', recit: 'Une tuilerie ouvre à Bruguières. Elle fonctionne jusqu\'au début des années 1990.', src: 'Amis des archives de la Haute-Garonne, le destin de trois communes', url: 'https://www.2a31.net/pb_numerisees/pb_156_txt.pdf' },
    { y: 1908, s: 6, titre: 'Huit kilomètres à l\'heure', recit: 'Le 8 juillet, un arrêté limite la vitesse des voitures à 8 km/h dans Bruguières.', src: 'Amis des archives de la Haute-Garonne, le destin de trois communes', url: 'https://www.2a31.net/pb_numerisees/pb_156_txt.pdf' },
  ] },
  // Saint-Alban
  '31467': { L: [
    { y: 1612, s: 0, titre: 'Le château', recit: 'Le baron Jacques du Puget termine son château. Une seule aile est encore debout.', src: 'Ville de Saint-Alban, page d\'histoire', url: 'https://saint-alban31.fr/histoire/' },
    { y: 1675, s: 0, titre: 'Gaffelaze devient Saint-Alban', recit: 'Le roi Louis XIV permet à Pierre du Puget de changer le nom du village. Gaffelaze s\'appelle maintenant Saint-Alban.', src: 'Ville de Saint-Alban, page d\'histoire', url: 'https://saint-alban31.fr/histoire/' },
    { y: 1859, s: 10, titre: 'Castelginest veut Saint-Alban', recit: 'Castelginest demande à réunir les deux communes. Saint-Alban reste une commune à part.', src: 'Ville de Saint-Alban, page d\'histoire', url: 'https://saint-alban31.fr/histoire/' },
    { y: 1872, s: 6, titre: 'L\'église de Saint-Alban', recit: 'On construit l\'église. Son clocher arrive vingt ans plus tard, en 1892.', src: 'Ville de Saint-Alban, page d\'histoire', url: 'https://saint-alban31.fr/histoire/' },
  ] },
  // Eaunes
  '31165': { L: [
    { y: 1150, s: 0, titre: 'L\'abbaye d\'Eaunes', recit: 'Des moines cisterciens venus de Berdoues fondent une abbaye à Eaunes.', src: 'Tourisme en Occitanie, page sur l\'abbaye d\'Eaunes', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/abbaye-la-clarte-dieu-eaunes_TFOPCUMID031FS0008B/' },
    { y: 1776, s: 10, titre: 'Eaunes se sépare de Muret', recit: 'La paroisse d\'Eaunes ne dépend plus des consuls de Muret, les élus de l\'époque.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse', url: 'https://www.2a31.net/pb_numerisees/pb_106_txt.pdf' },
    { y: 1989, s: 5, titre: 'L\'abbaye aux habitants', recit: 'La commune d\'Eaunes achète l\'abbaye et ouvre son parc à tous.', src: 'Tourisme en Occitanie, page sur l\'abbaye d\'Eaunes', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/abbaye-la-clarte-dieu-eaunes_TFOPCUMID031FS0008B/' },
  ] },
  // Mondonville
  '31351': { L: [
    { y: 1646, s: 0, titre: 'Madame de Mondonville', recit: 'Jeanne de Juliard épouse Charles de Turle, seigneur de Mondonville. Devenue veuve, elle fonde à Toulouse une communauté de femmes, que le roi fera fermer.', src: 'Ville de Mondonville, page d\'histoire', url: 'https://www.mondonville.fr/decouvrir-mondonville/patrimoine1/' },
    { y: 1798, s: 10, titre: 'Les loups', recit: 'Des loups attaquent les troupeaux près de Mondonville. On donne une prime à ceux qui en tuent.', src: 'Ville de Mondonville, page d\'histoire', url: 'https://www.mondonville.fr/decouvrir-mondonville/patrimoine1/' },
    { y: 1873, s: 6, titre: 'Le camp de Bouconne', recit: 'L\'armée installe un champ de tir dans la forêt de Bouconne, près de Mondonville. Le camp sert jusqu\'en 1939.', src: 'Ville de Mondonville, page d\'histoire', url: 'https://www.mondonville.fr/decouvrir-mondonville/patrimoine1/' },
    { y: 1912, s: 6, titre: 'Le petit train', recit: 'La ligne de train de Cornebarrieu à Lévignac passe par Mondonville. Elle fonctionne jusqu\'en 1946.', src: 'Ville de Mondonville, page d\'histoire', url: 'https://www.mondonville.fr/decouvrir-mondonville/patrimoine1/' },
  ] },
  // Villemur-sur-Tarn
  '31584': { L: [
    { y: 1636, s: 0, titre: 'Une tour pour les draps', recit: 'La vieille tour de défense de Villemur devient un atelier : on y travaille les draps de laine avec la force de l\'eau.', src: 'Ministère de la Culture, notice sur la tour de Villemur', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094662' },
    { y: 1872, s: 6, titre: 'Les pâtes des frères Brusson', recit: 'Les frères Brusson installent leur premier atelier de pâtes dans la vieille tour de Villemur.', src: 'Tourisme en Occitanie, page sur la tour de Villemur', url: 'https://www.tourisme-occitanie.com/tour-de-defense/villemur-sur-tarn' },
    { y: 1889, s: 6, titre: 'L\'eau courante', recit: 'Une pompe placée au pied de la tour amène l\'eau du Tarn dans Villemur. C\'est l\'une des premières villes de la région à en avoir.', src: 'Tourisme en Occitanie, page sur la tour de Villemur', url: 'https://www.tourisme-occitanie.com/tour-de-defense/villemur-sur-tarn' },
    { y: 1930, s: 6, titre: 'Le Tarn déborde', recit: 'Le 3 mars, une énorme crue du Tarn inonde Villemur. Une plaque marque la hauteur de l\'eau sur l\'école.', src: 'Repères de crues, ministère de l\'Écologie, Villemur', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/449426/site' },
  ] },
  // Quint-Fonsegrives
  '31445': { L: [
    { y: 1596, s: 0, titre: 'L\'église brûlée', recit: 'Pendant les guerres de Religion, l\'église de Quint est pillée et brûlée.', src: 'Ville de Quint-Fonsegrives, page d\'histoire', url: 'https://www.quint-fonsegrives.fr/ma-ville/presentation/quint-fonsegrives-son-histoire/' },
    { y: 1856, s: 10, titre: 'L\'église rebâtie', recit: 'La nouvelle église de Quint est terminée, grâce à l\'aide des habitants. Un incendie avait détruit l\'ancienne en 1850.', src: 'Ville de Quint-Fonsegrives, page d\'histoire', url: 'https://www.quint-fonsegrives.fr/ma-ville/presentation/quint-fonsegrives-son-histoire/' },
    { y: 1937, s: 6, titre: 'Mairie et école à Fonsegrives', recit: 'Le maire Jean-Marie Fériol fait construire un bâtiment pour la mairie et l\'école, à Fonsegrives.', src: 'Ville de Quint-Fonsegrives, page d\'histoire', url: 'https://www.quint-fonsegrives.fr/ma-ville/presentation/quint-fonsegrives-son-histoire/' },
    { y: 1992, s: 5, titre: 'Quint-Fonsegrives', recit: 'La commune de Quint prend le nom de Quint-Fonsegrives.', src: 'Ville de Quint-Fonsegrives, page d\'histoire', url: 'https://www.quint-fonsegrives.fr/ma-ville/presentation/quint-fonsegrives-son-histoire/' },
  ] },
  // Fenouillet
  '31182': { L: [
    { y: 1292, s: 0, titre: 'Le roi tranche', recit: 'Fenouillet et Gagnac se disputent leurs limites. C\'est le roi Philippe le Bel qui doit décider.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse', url: 'https://www.2a31.net/pb_numerisees/pb_106_txt.pdf' },
    { y: 1860, s: 6, titre: 'L\'usine à papier', recit: 'On construit à Fenouillet les papeteries de Lacourtensourt.', src: 'Ville de Fenouillet, page Ma ville', url: 'https://www.fenouillet.fr/ma-ville/' },
    { y: 1898, s: 6, titre: 'Matisse peint Fenouillet', recit: 'Le peintre Henri Matisse peint les paysages et les maisons de Fenouillet, cette année-là et la suivante.', src: 'Ville de Fenouillet, page Ma ville', url: 'https://www.fenouillet.fr/ma-ville/' },
  ] },
  // Fontenilles
  '31188': { L: [
    { y: 1516, s: 0, titre: 'L\'église de Fontenilles', recit: 'On travaille à l\'église Saint-Martin de Fontenilles. Une autre date de travaux est connue : 1542.', src: 'Ministère de la Culture, notice sur l\'église de Fontenilles', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094331' },
    { y: 1535, s: 0, titre: 'Le plus vieux papier', recit: 'C\'est la date du plus vieux document des archives de Fontenilles.', src: 'Amis des archives de la Haute-Garonne, les archives du canton de Saint-Lys', url: 'https://www.2a31.net/pb_numerisees/pb_145_txt.pdf' },
  ] },
  // Roques
  '31458': { L: [
    { y: 1251, s: 0, titre: 'Roques donné à des moines', recit: 'Le 8 août, Bernard VI, comte de Comminges, donne la seigneurie de Roques aux moines de l\'abbaye des Feuillants.', src: 'Présentation du livre sur Roques, association Visuged', url: 'https://www.visuged.org/roques.pdf' },
    { y: 1786, s: 10, titre: 'La nouvelle église', recit: 'Le 1er mai, on bénit l\'église de Roques. La première pierre avait été posée en 1782.', src: 'Présentation du livre sur Roques, association Visuged', url: 'https://www.visuged.org/roques.pdf' },
    { y: 1814, s: 10, titre: 'Un pont de bateaux', recit: 'Le 31 mars, le général anglais Rowland Hill fait lancer un pont de bateaux sur la Garonne, entre Roques et Pinsaguel.', src: 'Présentation du livre sur Roques, association Visuged', url: 'https://www.visuged.org/roques.pdf' },
    { y: 1875, s: 6, titre: 'La Garonne détruit Roques', recit: 'Le 23 juin, la Garonne en crue détruit presque tout le village : 46 maisons.', src: 'Présentation du livre sur Roques, association Visuged', url: 'https://www.visuged.org/roques.pdf' },
    { y: 1957, s: 6, titre: 'L\'école', recit: 'Vincent Auriol, ancien président de la République, vient inaugurer l\'école de Roques.', src: 'Présentation du livre sur Roques, association Visuged', url: 'https://www.visuged.org/roques.pdf' },
  ] },
  // Carbonne
  '31107': { L: [
    { y: 1256, s: 0, titre: 'La bastide de Carbonne', recit: 'Carbonne est fondée : c\'est une bastide, une ville neuve aux rues tracées d\'avance.', src: 'Amis des archives de la Haute-Garonne, étude de Pierre Gérard sur les bastides', url: 'https://www.2a31.net/pb_numerisees/pb_102_txt.pdf' },
    { y: 1355, s: 0, titre: 'Carbonne brûlée', recit: 'Pendant la guerre de Cent Ans, les soldats anglais du Prince Noir assiègent et brûlent Carbonne.', src: 'Ministère de la Culture, notice sur l\'église de Carbonne', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094303' },
    { y: 1358, s: 0, titre: 'L\'aide du roi', recit: 'Le roi Jean le Bon donne des droits nouveaux à Carbonne, pour l\'aider à se relever. La ville est rebâtie et fortifiée.', src: 'Ministère de la Culture, notice sur l\'église de Carbonne', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094303' },
  ] },
  // Gratentour
  '31230': { L: [
    { y: 1814, s: 10, titre: 'Des hussards anglais', recit: 'En juin, des cavaliers anglais entrent dans Gratentour et prennent un convoi de bœufs. Le maire écrit un rapport.', src: 'Amis des archives de la Haute-Garonne, le destin de trois communes', url: 'https://www.2a31.net/pb_numerisees/pb_156_txt.pdf' },
    { y: 1882, s: 6, titre: 'L\'école neuve', recit: 'Une nouvelle école ouvre à Gratentour.', src: 'Amis des archives de la Haute-Garonne, le destin de trois communes', url: 'https://www.2a31.net/pb_numerisees/pb_156_txt.pdf' },
  ] },
  // Villefranche-de-Lauragais
  '31582': { L: [
    { y: 1355, s: 0, titre: 'Le Prince Noir', recit: 'Pendant la guerre de Cent Ans, l\'armée anglaise du Prince Noir pille et brûle Villefranche. L\'église est relevée vers 1365.', src: 'Paroisse de Villefranche-de-Lauragais, histoire de l\'église', url: 'https://villefranche31.catholique.fr/wp-content/uploads/2025/07/44_Villefranche-de-Lauragais.pdf' },
    { y: 1439, s: 0, titre: 'Les routiers de Villandrando', recit: 'Des soldats sans maître, menés par l\'Espagnol Rodrigue de Villandrando, pillent et brûlent Villefranche.', src: 'Paroisse de Villefranche-de-Lauragais, histoire de l\'église', url: 'https://villefranche31.catholique.fr/wp-content/uploads/2025/07/44_Villefranche-de-Lauragais.pdf' },
    { y: 1584, s: 0, titre: 'La cloche de Villefranche', recit: 'L\'église reçoit une cloche appelée « Sancta Dei Genitrix ». Elle sonne jusqu\'en 2000.', src: 'Paroisse de Villefranche-de-Lauragais, histoire de l\'église', url: 'https://villefranche31.catholique.fr/wp-content/uploads/2025/07/44_Villefranche-de-Lauragais.pdf' },
  ] },
  // Pechbonnieu
  '31410': { L: [
    { y: 1778, s: 10, titre: 'La chapelle du château', recit: 'Un artiste nommé Lacombe signe le décor de la chapelle du château de Pechbonnieu.', src: 'Ministère de la Culture, notice sur le château de Pechbonnieu', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00125568' },
    { y: 1866, s: 6, titre: 'L\'horloge de l\'église', recit: 'L\'église de Pechbonnieu reçoit un petit clocher fait pour l\'horloge.', src: 'Ministère de la Culture, notice sur l\'église de Pechbonnieu', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094416' },
  ] },
  // Auzeville-Tolosane
  '31035': { L: [
    { y: 1655, s: 0, titre: 'Les frères tailleurs', recit: 'Des frères tailleurs venus de Paris s\'installent dans une maison d\'Auzeville. On l\'appelle encore « Les Frères ».', src: 'Ministère de la Culture, notice sur le manoir des Frères', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094272' },
    { y: 1840, s: 10, titre: 'Ramonville partagée', recit: 'Le village de Ramonville est coupé en deux. Une partie va à Auzeville. L\'autre rejoint Saint-Agne, qui s\'appelle maintenant Ramonville-Saint-Agne.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse, suite', url: 'https://www.2a31.net/pb_numerisees/pb_107_txt.pdf' },
  ] },
  // Cazères
  '31135': { L: [
    { y: 1219, s: 0, titre: 'Le château pris', recit: 'Amaury de Montfort, chef de la croisade contre les cathares, prend le château des comtes de Comminges à Cazères.', src: 'Livret de visite de Cazères, 2022', url: 'https://cdt31.media.tourinsoft.eu/upload/maquette-brochure-VL-Cazeres2022.pdf' },
    { y: 1355, s: 0, titre: 'L\'église détruite', recit: 'Pendant la guerre de Cent Ans, les troupes anglaises détruisent l\'église de Cazères.', src: 'Livret de visite de Cazères, 2022', url: 'https://cdt31.media.tourinsoft.eu/upload/maquette-brochure-VL-Cazeres2022.pdf' },
    { y: 1630, s: 0, titre: 'Le vœu de la peste', recit: 'La peste ravage Cazères depuis 1629. Les habitants font un vœu et une procession marque la fin du mal.', src: 'Livret de visite de Cazères, 2022', url: 'https://cdt31.media.tourinsoft.eu/upload/maquette-brochure-VL-Cazeres2022.pdf' },
    { y: 1888, s: 6, titre: 'La façade de l\'église', recit: 'L\'architecte Hector d\'Espouy refait la façade de l\'église de Cazères.', src: 'Livret de visite de Cazères, 2022', url: 'https://cdt31.media.tourinsoft.eu/upload/maquette-brochure-VL-Cazeres2022.pdf' },
  ] },
  // Bouloc
  '31079': { L: [
    { y: 1242, s: 0, titre: 'La bastide de Bouloc', recit: 'Bouloc est fondée : c\'est une bastide, une ville neuve aux rues tracées d\'avance.', src: 'Amis des archives de la Haute-Garonne, étude de Pierre Gérard sur les bastides', url: 'https://www.2a31.net/pb_numerisees/pb_102_txt.pdf' },
    { y: 1855, s: 10, titre: 'Un orgue pour l\'église', recit: 'Le 15 avril, la paroisse de Bouloc achète un orgue pour 2 000 francs. Il avait servi à Toulouse.', src: 'Inventaire des orgues, page sur Bouloc', url: 'https://inventaire-des-orgues.fr/media/31/FR-31079-BOULO-ASSOMP1-X/fichiers/IOMP-Orgues_M%C3%A9ridionales-HG-actualisation_2003_Bouloc.pdf' },
    { y: 1986, s: 5, titre: 'L\'orgue réparé', recit: 'Le 21 août, la réparation de l\'orgue de Bouloc est terminée.', src: 'Inventaire des orgues, page sur Bouloc', url: 'https://inventaire-des-orgues.fr/media/31/FR-31079-BOULO-ASSOMP1-X/fichiers/IOMP-Orgues_M%C3%A9ridionales-HG-actualisation_2003_Bouloc.pdf' },
  ] },
  // Pins-Justaret
  '31421': { L: [
    { y: 1034, s: 0, titre: 'Justaret apparaît', recit: 'Le nom de Justaret est écrit pour la première fois connue. L\'évêque de Girone et son neveu Roger, comte de Foix, se partagent des terres.', src: 'Commune de Pins-Justaret, page d\'histoire', url: 'https://mairie-pinsjustaret.fr/_content/mon-village-article.pdf' },
    { y: 1124, s: 0, titre: 'Odon de Pins', recit: 'Le seigneur Odon de Pins donne une partie de ses terres à l\'Église.', src: 'Commune de Pins-Justaret, page d\'histoire', url: 'https://mairie-pinsjustaret.fr/_content/mon-village-article.pdf' },
    { y: 1296, s: 0, titre: 'La seigneurie de Pins', recit: 'Le comte de Comminges donne des terres près de Muret à un autre Odon de Pins. Elles forment la seigneurie de Pins.', src: 'Commune de Pins-Justaret, page d\'histoire', url: 'https://mairie-pinsjustaret.fr/_content/mon-village-article.pdf' },
  ] },
  // Castelmaurou
  '31117': { L: [
    { y: 1785, s: 10, titre: 'Le village est vendu', recit: 'L\'archevêque de Toulouse vend Castelmaurou à Jacques François Martin de Nicol, qui en devient le baron.', src: 'Commune de Castelmaurou, page d\'histoire', url: 'https://www.castelmaurou.fr/lhistoire-de-castelmaurou' },
    { y: 1840, s: 10, titre: 'La nouvelle église', recit: 'L\'église actuelle de Castelmaurou est terminée, après huit ans de travaux. L\'ancienne avait été détruite en 1801.', src: 'Commune de Castelmaurou, page d\'histoire', url: 'https://www.castelmaurou.fr/lhistoire-de-castelmaurou' },
    { y: 1867, s: 6, titre: 'Mairie et école ensemble', recit: 'On termine à Castelmaurou un bâtiment qui réunit la mairie et l\'école.', src: 'Commune de Castelmaurou, page d\'histoire', url: 'https://www.castelmaurou.fr/lhistoire-de-castelmaurou' },
  ] },
  // Montrabé
  '31389': { L: [
    { y: 1309, s: 0, titre: 'Le seigneur et l\'évêque', recit: 'Mancipius Maurand, seigneur de Montrabé, règle une dispute avec Galhard, l\'évêque de Toulouse. C\'est la première trace connue d\'un seigneur du village.', src: 'Commune de Montrabé, page Faits marquants', url: 'https://www.mairie-montrabe.fr/decouvrir-montrabe/histoire/faits-marquants/' },
    { y: 1510, s: 0, titre: 'La famille Bertier', recit: 'Le 8 janvier, Astrugue Boix épouse Simon Bertier, secrétaire du roi. Montrabé passe à la famille Bertier.', src: 'Commune de Montrabé, page Faits marquants', url: 'https://www.mairie-montrabe.fr/decouvrir-montrabe/histoire/faits-marquants/' },
    { y: 1864, s: 6, titre: 'Le chemin de fer', recit: 'La ligne de train de Toulouse à Capdenac est créée. Elle passe à Montrabé.', src: 'Commune de Montrabé, page Faits marquants', url: 'https://www.mairie-montrabe.fr/decouvrir-montrabe/histoire/faits-marquants/' },
    { y: 1887, s: 6, titre: 'La mairie et l\'école', recit: 'On inaugure à Montrabé un bâtiment qui réunit la mairie et l\'école.', src: 'Commune de Montrabé, page Faits marquants', url: 'https://www.mairie-montrabe.fr/decouvrir-montrabe/histoire/faits-marquants/' },
  ] },
  // Labège
  '31254': { L: [
    { y: 1372, s: 0, titre: 'Des loups à Labège', recit: 'Des loups dévorent une vache à Labège. Le seigneur, un collège de Toulouse, fait mieux garder les bêtes.', src: 'Amis des archives de la Haute-Garonne, histoire de Labège', url: 'https://www.2a31.net/pb_numerisees/pb_130_txt.pdf' },
    { y: 1426, s: 0, titre: 'Les pillards', recit: 'Le routier André de Ribes, un chef de pillards, ravage la région. Des soldats viennent garder Labège.', src: 'Amis des archives de la Haute-Garonne, histoire de Labège', url: 'https://www.2a31.net/pb_numerisees/pb_130_txt.pdf' },
    { y: 1539, s: 0, titre: 'L\'oratoire de pierre', recit: 'Le 5 mai, le consul Jacques Teulier commande un oratoire en pierre au sculpteur Jehan Talhant.', src: 'Amis des archives de la Haute-Garonne, histoire de Labège', url: 'https://www.2a31.net/pb_numerisees/pb_130_txt.pdf' },
    { y: 1570, s: 0, titre: 'L\'église brûlée', recit: 'Le 25 avril, des habitants de Labège racontent devant la justice comment leur église a été brûlée pendant les guerres de Religion.', src: 'Amis des archives de la Haute-Garonne, histoire de Labège', url: 'https://www.2a31.net/pb_numerisees/pb_130_txt.pdf' },
  ] },
  // Bessières
  '31066': { L: [
    { y: 1930, s: 6, titre: 'Le pont résiste', recit: 'Une grande crue du Tarn affaiblit le pont suspendu de Bessières, mais il tient bon.', src: 'Haute-Garonne Tourisme, page sur le pont de Bessières', url: 'https://www.hautegaronnetourisme.com/activites/pont-suspendu/' },
    { y: 1955, s: 6, titre: 'Le pont de métal', recit: 'Le ministre Maurice Bourgès-Maunoury inaugure le pont actuel de Bessières.', src: 'Haute-Garonne Tourisme, page sur le pont de Bessières', url: 'https://www.hautegaronnetourisme.com/activites/pont-suspendu/' },
  ] },
  // Nailloux
  '31396': { L: [
    { y: 1541, s: 0, titre: 'L\'église agrandie', recit: 'On finit de bâtir une nouvelle nef et un clocher à l\'église Saint-Martin de Nailloux. Les travaux avaient commencé en 1518.', src: 'Paroisse de Nailloux, histoire de l\'église', url: 'https://villefranche31.catholique.fr/wp-content/uploads/2025/07/Combine-Nailloux.pdf' },
    { y: 1731, s: 10, titre: 'La foudre', recit: 'La foudre tombe sur le clocher de Nailloux. Il s\'écroule en 1757 et n\'est rebâti qu\'en 1780.', src: 'Paroisse de Nailloux, histoire de l\'église', url: 'https://villefranche31.catholique.fr/wp-content/uploads/2025/07/Combine-Nailloux.pdf' },
    { y: 1917, s: 6, titre: 'Le moulin perd ses ailes', recit: 'Les ailes du vieux moulin de Nailloux s\'effondrent. Une copie est construite en 2005.', src: 'Lauragais Tourisme, le moulin à six ailes', url: 'https://www.lauragais-tourisme.fr/wp-content/uploads/2020/11/Moulin-a-six-ailes.pdf' },
  ] },
  // Roquettes
  '31460': { L: [
    { y: 1336, s: 0, titre: 'Une ferme à Roquettes', recit: 'Une liste des biens du château de Muret cite la ferme de Roquettes.', src: 'Commune de Roquettes, page d\'histoire', url: 'https://www.roquettes.fr/historique/' },
    { y: 1734, s: 10, titre: 'Les Chartreux', recit: 'Des moines de Toulouse, les Chartreux, deviennent seigneurs d\'une partie de Roquettes.', src: 'Commune de Roquettes, page d\'histoire', url: 'https://www.roquettes.fr/historique/' },
    { y: 1780, s: 10, titre: 'Un retable venu de Toulouse', recit: 'L\'église de Roquettes reçoit un grand décor d\'autel en bois doré. Les Chartreux de Toulouse l\'avaient commandé en 1611.', src: 'Commune de Roquettes, page d\'histoire', url: 'https://www.roquettes.fr/historique/' },
    { y: 1989, s: 5, titre: 'Le château pour tous', recit: 'Le 28 janvier, le château de Roquettes, réparé par la commune, ouvre aux habitants comme centre culturel.', src: 'Commune de Roquettes, page d\'histoire', url: 'https://www.roquettes.fr/historique/' },
  ] },
  // Verfeil
  '31573': { L: [
    { y: 1145, s: 0, titre: 'Saint Bernard chassé', recit: 'Le moine Bernard de Clairvaux vient prêcher à Verfeil contre les hérétiques. Les seigneurs du lieu le chassent. La légende dit qu\'il maudit la ville.', src: 'Amis des archives de la Haute-Garonne, histoire de Verfeil', url: 'https://www.2a31.net/pb_numerisees/pb_143_txt.pdf' },
    { y: 1214, s: 0, titre: 'Verfeil à l\'évêque', recit: 'Le 4 juin, Simon de Montfort, chef de la croisade contre les cathares, donne le château de Verfeil à Foulques, l\'évêque de Toulouse.', src: 'Amis des archives de la Haute-Garonne, histoire de Verfeil', url: 'https://www.2a31.net/pb_numerisees/pb_143_txt.pdf' },
    { y: 1595, s: 0, titre: 'La paix à Verfeil', recit: 'Le 1er décembre, une rencontre pour la paix se tient à Verfeil. La ville reconnaît Henri IV comme roi.', src: 'Amis des archives de la Haute-Garonne, histoire de Verfeil', url: 'https://www.2a31.net/pb_numerisees/pb_143_txt.pdf' },
    { y: 1631, s: 0, titre: 'La peste', recit: 'La peste touche Verfeil de mai à octobre. Les habitants font un vœu pour qu\'elle s\'arrête.', src: 'Amis des archives de la Haute-Garonne, histoire de Verfeil', url: 'https://www.2a31.net/pb_numerisees/pb_143_txt.pdf' },
    { y: 1925, s: 6, titre: 'Le clocher rebâti', recit: 'Le clocher de l\'église Saint-Blaise de Verfeil s\'était effondré. On le reconstruit.', src: 'Ministère de la Culture, notice sur l\'église de Verfeil', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094655' },
  ] },
  // Lavernose-Lacasse
  '31287': { L: [
    { y: 1236, s: 0, titre: 'L\'église de Lavernose', recit: 'L\'église Saint-Pierre et Saint-Paul de Lavernose est bénie et ouverte au culte.', src: 'Ministère de la Culture, notice sur l\'église de Lavernose', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094368' },
    { y: 1817, s: 10, titre: 'La chapelle rebâtie', recit: 'Une nouvelle chapelle est construite à Lavernose. L\'ancienne avait été détruite en 1794, pendant la Révolution.', src: 'Tourisme en Occitanie, page sur la chapelle de Lavernose', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/chapelle-saint-hubert-notre-dame-de-la-compassion-lavernose-lacasse_TFOPCUMID031V50LDVG/' },
    { y: 1964, s: 6, titre: 'Deux villages, une commune', recit: 'Lavernose et Lacasse se réunissent en une seule commune.', src: 'Amis des archives de la Haute-Garonne, histoire des communes, par Jean Le Pottier', url: 'https://www.2a31.net/pb_numerisees/pb_151_txt.pdf' },
  ] },
  // Lherm
  '31299': { L: [
    { y: 974, s: 0, titre: 'Lherm apparaît', recit: 'Un texte de l\'abbaye de Lézat cite une terre à Lherm. C\'est la première mention connue du village.', src: 'Livret de visite de Lherm, 2023', url: 'https://cdt31.media.tourinsoft.eu/upload/maquette-brochure-VL-V3Lherm2023.pdf' },
    { y: 1527, s: 0, titre: 'L\'église rebâtie', recit: 'On rebâtit l\'église Saint-André de Lherm, presque détruite pendant la guerre de Cent Ans.', src: 'Livret de visite de Lherm, 2023', url: 'https://cdt31.media.tourinsoft.eu/upload/maquette-brochure-VL-V3Lherm2023.pdf' },
    { y: 1848, s: 10, titre: 'Le nouveau clocher', recit: 'Le clocher actuel de l\'église de Lherm est terminé. Les travaux avaient commencé en 1844.', src: 'Livret de visite de Lherm, 2023', url: 'https://cdt31.media.tourinsoft.eu/upload/maquette-brochure-VL-V3Lherm2023.pdf' },
  ] },
  // Baziège
  '31048': { L: [
    { y: 1639, s: 0, titre: 'Le clocher de Baziège', recit: 'Le clocher en forme de mur de l\'église Saint-Eutrope de Baziège est terminé.', src: 'Ministère de la Culture, notice sur l\'église de Baziège', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094284' },
    { y: 1694, s: 0, titre: 'L\'année de la faim', recit: 'La famine frappe Baziège. En un an, les registres notent 119 enterrements pour 39 baptêmes.', src: 'Amis des archives de la Haute-Garonne, Baziège dans les années de misère', url: 'https://www.2a31.net/pb_numerisees/pb_80_txt.pdf' },
    { y: 1695, s: 0, titre: 'Trop pauvres pour l\'impôt', recit: 'Le roi crée un nouvel impôt. À Baziège, 53 foyers sur 269 sont trop pauvres pour le payer.', src: 'Amis des archives de la Haute-Garonne, Baziège dans les années de misère', url: 'https://www.2a31.net/pb_numerisees/pb_80_txt.pdf' },
  ] },
  // Montastruc-la-Conseillère
  '31358': { L: [
    { y: 1701, s: 10, titre: 'Les faux-monnayeurs', recit: 'Le 22 novembre, le consul Savy et dix gardes arrêtent trois hommes chez un aubergiste de Montastruc. On les accuse de fabriquer de la fausse monnaie. Ils sont jugés à Toulouse.', src: 'Amis des archives de la Haute-Garonne, l\'affaire de fausse monnaie de Montastruc', url: 'https://www.2a31.net/pb_numerisees/pb_138_txt.pdf' },
    { y: 1890, s: 6, titre: 'La Conseillère', recit: 'La commune s\'appelle maintenant Montastruc-la-Conseillère, pour ne plus la confondre avec d\'autres Montastruc.', src: 'Communauté de communes des Coteaux du Girou, page sur Montastruc', url: 'https://www.cc-coteaux-du-girou.fr/espace-tourisme/la-bastide-des-coteaux-du-girou-montastruc-la-conseillere/' },
  ] },
  // Lespinasse
  '31293': { L: [
    { y: 1114, s: 0, titre: 'La forêt de Lespinasse', recit: 'La duchesse Philippa donne la forêt de Lespinasse à l\'ordre de Fontevraud. Des paysans la défrichent et un village naît.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse', url: 'https://www.2a31.net/pb_numerisees/pb_106_txt.pdf' },
    { y: 1846, s: 10, titre: 'Novital-Viguerie partagée', recit: 'La commune de Novital-Viguerie disparaît. Lespinasse et Saint-Jory se la partagent.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse, suite', url: 'https://www.2a31.net/pb_numerisees/pb_107_txt.pdf' },
  ] },
  // Seilh
  '31541': { L: [
    { y: 1457, s: 0, titre: 'Une terre pour quarante écus', recit: 'Le 24 mai, Étienne de Nogaret cède la terre du Clusel, à Seilh, à Guillaume et Hugon Guizot pour 40 écus d\'or.', src: 'Commune de Seilh, page d\'histoire', url: 'https://www.mairie-seilh.fr/ma-ville/decouvrir-seilh/histoire' },
    { y: 1814, s: 10, titre: 'Wellington à Seilh', recit: 'En avril, le général anglais Wellington s\'installe au château de Rochemontès. Son armée passe la Garonne sur un pont fait de bateaux.', src: 'Commune de Seilh, page d\'histoire', url: 'https://www.mairie-seilh.fr/ma-ville/decouvrir-seilh/histoire' },
    { y: 1829, s: 10, titre: 'Pas d\'école à Seilh', recit: 'Le préfet propose d\'ouvrir une école à Seilh. Le conseil municipal refuse. Un instituteur est nommé vingt ans plus tard, en 1849.', src: 'Commune de Seilh, page d\'histoire', url: 'https://www.mairie-seilh.fr/ma-ville/decouvrir-seilh/histoire' },
  ] },
  // Vernet
  '31574': { L: [
    { y: 1271, s: 0, titre: 'Le seigneur du Vernet', recit: 'Les terres du Vernet appartiennent à Guillaume de Falgar.', src: 'Commune du Vernet, page d\'histoire', url: 'https://www.mairie-le-vernet-31.fr/la-commune/historique/' },
    { y: 1790, s: 10, titre: 'La première élection', recit: 'Le 15 février, les habitants du Vernet élisent leurs premiers responsables de la commune. Le vote a lieu dans l\'église.', src: 'Commune du Vernet, page d\'histoire', url: 'https://www.mairie-le-vernet-31.fr/la-commune/historique/' },
    { y: 1875, s: 6, titre: 'Le moulin ensablé', recit: 'La grande crue de l\'Ariège remplit de sable le moulin du Vernet. Il perd ses clients.', src: 'Commune du Vernet, page d\'histoire', url: 'https://www.mairie-le-vernet-31.fr/la-commune/historique/' },
    { y: 1889, s: 6, titre: 'L\'usine de chapeaux', recit: 'Une petite usine de chapeaux ouvre au Vernet. Une quinzaine d\'ouvriers y travaillent.', src: 'Commune du Vernet, page d\'histoire', url: 'https://www.mairie-le-vernet-31.fr/la-commune/historique/' },
  ] },
  // Rieumes
  '31454': { L: [
    { y: 1317, s: 0, titre: 'La bastide de Rieumes', recit: 'Rieumes devient une bastide, une ville neuve aux rues tracées d\'avance.', src: 'Amis des archives de la Haute-Garonne, étude de Pierre Gérard sur les bastides', url: 'https://www.2a31.net/pb_numerisees/pb_102_txt.pdf' },
    { y: 1825, s: 10, titre: 'La halle', recit: 'La halle de Rieumes est terminée. L\'architecte Antoine Cambon l\'a dessinée avec deux bouts arrondis.', src: 'Ministère de la Culture, notice sur la halle de Rieumes', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000066' },
  ] },
  // Longages
  '31303': { L: [
    { y: 1530, s: 0, titre: 'Le prieuré', recit: 'On bâtit le prieuré de Longages, une maison religieuse, avec deux tours rondes. L\'une d\'elles sert de prison.', src: 'Commune de Longages, page sur le prieuré', url: 'https://www.longages.fr/patrimoine/le-prieure/' },
    { y: 1794, s: 10, titre: 'Un curé en prison', recit: 'Pendant la Révolution, Gabriel Latour, le curé de Mauzac, est enfermé dans une tour du prieuré de Longages.', src: 'Commune de Longages, page sur le prieuré', url: 'https://www.longages.fr/patrimoine/le-prieure/' },
    { y: 1907, s: 6, titre: 'Une halle en béton', recit: 'On bâtit la halle de Longages en béton armé, une technique alors toute neuve. L\'ingénieur Pierre Bouchet fait les plans.', src: 'Commune de Longages, page sur la halle', url: 'https://www.longages.fr/patrimoine/la-halle-de-longages/' },
    { y: 1921, s: 6, titre: 'Un toit pour la halle', recit: 'La halle de Longages n\'avait pas de toit. La commune lui en donne un.', src: 'Commune de Longages, page sur la halle', url: 'https://www.longages.fr/patrimoine/la-halle-de-longages/' },
  ] },
  // Fonbeauzard
  '31186': { L: [
    { y: 1503, s: 0, titre: 'Fonbeauzard apparaît', recit: 'Un texte cite Fonbeauzard.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse', url: 'https://www.2a31.net/pb_numerisees/pb_106_txt.pdf' },
    { y: 1847, s: 10, titre: 'Une petite fille modèle', recit: 'Le parc du château de Fonbeauzard est refait à partir de cette année-là. Camille de Malaret, l\'une des « petites filles modèles » de la comtesse de Ségur, s\'en est occupée.', src: 'Ministère de la Culture, notice sur le château de Fonbeauzard', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00132668' },
  ] },
  // Lagardelle-sur-Lèze
  '31263': { L: [
    { y: 1773, s: 10, titre: 'Le pont s\'effondre', recit: 'Le 21 janvier, le pont en briques de Lagardelle tombe dans la Lèze. La construction d\'un nouveau pont est décidée en 1783.', src: 'Commune de Lagardelle-sur-Lèze, page Histoire et patrimoine', url: 'https://www.lagardellesurleze.fr/histoire-et-patrimoine/' },
    { y: 1788, s: 10, titre: 'La maison des consuls', recit: 'Les seigneurs de Lagardelle font bâtir une maison pour les consuls, les élus du village. Elle devient la mairie en 1789.', src: 'Commune de Lagardelle-sur-Lèze, page Histoire et patrimoine', url: 'https://www.lagardellesurleze.fr/histoire-et-patrimoine/' },
    { y: 1991, s: 5, titre: 'Le clocher prend feu', recit: 'Le feu d\'artifice du 14 juillet met le feu par accident au clocher de Lagardelle.', src: 'Commune de Lagardelle-sur-Lèze, page Histoire et patrimoine', url: 'https://www.lagardellesurleze.fr/histoire-et-patrimoine/' },
    { y: 2000, s: 5, titre: 'La Lèze déborde', recit: 'Les 10 et 11 juin, la Lèze en crue inonde sa vallée. Des habitants de Lagardelle doivent quitter leur maison.', src: 'Syndicat de la vallée de la Lèze, historique des inondations', url: 'https://www.smival.fr/inondations/les-crues-de-la-leze/historique-des-inondations' },
  ] },
  // Noé
  '31399': { L: [
    { y: 1224, s: 0, titre: 'Les droits des habitants', recit: 'Roger, le seigneur de Noé, donne aux habitants une charte qui fixe leurs droits.', src: 'Commune de Noé, page d\'histoire', url: 'https://www.mairie-noe.fr/notre-village/histoire.html' },
    { y: 1355, s: 0, titre: 'Le Prince Noir', recit: 'Pendant la guerre de Cent Ans, l\'armée anglaise du Prince Noir passe la Garonne à Noé. Elle saccage l\'église.', src: 'Commune de Noé, page d\'histoire', url: 'https://www.mairie-noe.fr/notre-village/histoire.html' },
    { y: 1573, s: 0, titre: 'Une belle maison', recit: 'La date est gravée sur la porte de la maison de Pardailhan, à Noé.', src: 'Ministère de la Culture, notice sur la maison de Pardailhan', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094409' },
    { y: 1814, s: 10, titre: 'Soult dort à Noé', recit: 'Le maréchal Soult, qui recule devant l\'armée anglaise de Wellington, passe une nuit au château de Noé.', src: 'Commune de Noé, page d\'histoire', url: 'https://www.mairie-noe.fr/notre-village/histoire.html' },
  ] },
  // Buzet-sur-Tarn
  '31094': { L: [
    { y: 1718, s: 10, titre: 'Le vieux pont s\'écroule', recit: 'Le pont de pierre de Buzet, bâti au Moyen Âge, tombe dans le Tarn. On en voit encore des restes.', src: 'Tourisme en Occitanie, page sur le pont de Buzet', url: 'https://www.visit-occitanie.com/en/fiche/patrimoine-culturel/pont-suspendu-buzet-sur-tarn_TFOPCUMID031V50GMMO' },
    { y: 1930, s: 6, titre: 'Le pont emporté', recit: 'Le 3 mars, une énorme crue du Tarn emporte le pont de Buzet.', src: 'Tourisme en Occitanie, page sur le pont de Buzet', url: 'https://www.visit-occitanie.com/en/fiche/patrimoine-culturel/pont-suspendu-buzet-sur-tarn_TFOPCUMID031V50GMMO' },
    { y: 1955, s: 6, titre: 'Le pont suspendu', recit: 'Le 15 août, on inaugure le pont suspendu actuel de Buzet.', src: 'Tourisme en Occitanie, page sur le pont de Buzet', url: 'https://www.visit-occitanie.com/en/fiche/patrimoine-culturel/pont-suspendu-buzet-sur-tarn_TFOPCUMID031V50GMMO' },
  ] },
  // Gagnac-sur-Garonne
  '31205': { L: [
    { y: 1292, s: 0, titre: 'Le roi tranche', recit: 'Gagnac et Fenouillet se disputent leurs limites. C\'est le roi Philippe le Bel qui doit décider.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse', url: 'https://www.2a31.net/pb_numerisees/pb_106_txt.pdf' },
    { y: 1865, s: 6, titre: 'Une paroisse à Gagnac', recit: 'Gagnac a enfin sa propre paroisse.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse, suite', url: 'https://www.2a31.net/pb_numerisees/pb_107_txt.pdf' },
  ] },
  // Lapeyrouse-Fossat
  '31273': { L: [
    { y: 1254, s: 0, titre: 'Lapeyrouse apparaît', recit: 'Un texte cite Lapeyrouse pour la première fois connue.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse', url: 'https://www.2a31.net/pb_numerisees/pb_106_txt.pdf' },
    { y: 1836, s: 10, titre: 'Lapeyrouse et Le Fossat réunis', recit: 'Les communes de Lapeyrouse et du Fossat n\'en font plus qu\'une.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse, suite', url: 'https://www.2a31.net/pb_numerisees/pb_107_txt.pdf' },
  ] },
  // Bérat
  '31065': { L: [
    { y: 946, s: 0, titre: 'Bérat apparaît', recit: 'En juin, une dame noble, Sictrude, donne une part de l\'église Saint-Pierre de Bérat à l\'abbaye de Lézat. C\'est le premier texte connu sur le village.', src: 'Tourisme Cœur de Garonne, page sur Bérat', url: 'https://tourismecoeurdegaronne.com/communes/berat/' },
    { y: 1194, s: 0, titre: 'Un mariage à Bérat', recit: 'Bernard IV, comte de Comminges, épouse Béatrix de Lomagne dans l\'église de Bérat.', src: 'Petite République, article du 9 décembre 2019', url: 'https://www.petiterepublique.com/2019/12/09/berat-la-municipalite-investi-1-million-pour-son-eglise/' },
    { y: 1850, s: 10, titre: 'Le clocher', recit: 'De riches propriétaires de Bérat se cotisent pour payer le clocher de l\'église.', src: 'Petite République, article du 9 décembre 2019', url: 'https://www.petiterepublique.com/2019/12/09/berat-la-municipalite-investi-1-million-pour-son-eglise/' },
  ] },
  // Venerque
  '31572': { L: [
    { y: 817, s: 0, titre: 'L\'église apparaît', recit: 'Un texte cite l\'église de Venerque pour la première fois connue.', src: 'Ministère de la Culture, notice sur l\'église de Venerque', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094653' },
    { y: 1875, s: 6, titre: 'L\'Ariège déborde', recit: 'Le 23 juin, une énorme crue de l\'Ariège inonde Venerque. Un repère marque la hauteur de l\'eau.', src: 'Repères de crues, ministère de l\'Écologie, Venerque', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/448921/site' },
    { y: 1893, s: 6, titre: 'Le chœur peint', recit: 'Un peintre nommé Augé décore le chœur de l\'église de Venerque.', src: 'Ministère de la Culture, notice sur l\'église de Venerque', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094653' },
  ] },
  // Brax
  '31088': { L: [
    { y: 1581, s: 0, titre: 'Le village est vendu', recit: 'Le 18 juin, le parlement de Toulouse juge une affaire sur la vente de Brax. Marie Ducos a vendu le village à Françoise de Seysses.', src: 'Commune de Brax, histoire du village', url: 'https://www.mairie-brax31.fr/_content/histoire-du-village-article.pdf' },
    { y: 1865, s: 6, titre: 'L\'église de Brax', recit: 'Le curé de Saint-Félix inaugure l\'église actuelle de Brax.', src: 'Commune de Brax, histoire du village', url: 'https://www.mairie-brax31.fr/_content/histoire-du-village-article.pdf' },
    { y: 1967, s: 6, titre: 'Le château des enfants', recit: 'L\'Association des enfants invalides achète le château de Brax.', src: 'Commune de Brax, histoire du village', url: 'https://www.mairie-brax31.fr/_content/histoire-du-village-article.pdf' },
  ] },
  // Cintegabelle
  '31145': { L: [
    { y: 1567, s: 0, titre: 'L\'abbaye de Boulbonne détruite', recit: 'Pendant les guerres de Religion, l\'abbaye de Boulbonne est détruite. Des moines y vivaient depuis le Moyen Âge.', src: 'Ministère de la Culture, notice sur l\'abbaye de Boulbonne', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094314' },
    { y: 1652, s: 0, titre: 'L\'abbaye rebâtie', recit: 'Les moines commencent à rebâtir l\'abbaye de Boulbonne, à Cintegabelle. Les travaux durent jusqu\'en 1738.', src: 'Ministère de la Culture, notice sur l\'abbaye de Boulbonne', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094314' },
    { y: 1803, s: 10, titre: 'Bertrand Clauzel au Secourieu', recit: 'Bertrand Clauzel, futur maréchal, achète le domaine du Secourieu, à Cintegabelle. Il fait rebâtir le château.', src: 'Ministère de la Culture, notice sur le parc du Secourieu', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094316' },
  ] },
  // Montesquieu-Volvestre
  '31375': { L: [
    { y: 1246, s: 0, titre: 'La bastide', recit: 'Montesquieu est fondée : c\'est une bastide, une ville neuve aux rues tracées d\'avance.', src: 'Amis des archives de la Haute-Garonne, étude de Pierre Gérard sur les bastides', url: 'https://www.2a31.net/pb_numerisees/pb_102_txt.pdf' },
    { y: 1376, s: 0, titre: 'L\'église dévastée', recit: 'Pendant la guerre de Cent Ans, l\'église fortifiée Saint-Victor de Montesquieu est dévastée.', src: 'Ministère de la Culture, notice sur l\'église de Montesquieu', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094391' },
    { y: 1550, s: 0, titre: 'Un nouveau portail', recit: 'L\'église Saint-Victor de Montesquieu reçoit un nouveau portail, sculpté à la mode de la Renaissance.', src: 'Ministère de la Culture, notice sur l\'église de Montesquieu', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094391' },
  ] },
  // Ayguesvives
  '31004': { L: [
    { y: 1687, s: 0, titre: 'Un ruisseau sous le canal', recit: 'Dominique Gillade commence un aqueduc à Ayguesvives, selon les idées de Vauban. Il fait passer un ruisseau sous le canal du Midi.', src: 'Ministère de la Culture, notice sur l\'aqueduc d\'Ayguesvives', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000019' },
    { y: 1752, s: 10, titre: 'La maison du garde', recit: 'On bâtit la maison du garde à l\'écluse du Sanglier, sur le canal du Midi.', src: 'Ministère de la Culture, notice sur l\'écluse du Sanglier', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000020' },
  ] },
  // Pinsaguel
  '31420': { L: [
    { y: 1875, s: 6, titre: 'La Garonne détruit le village', recit: 'Les 22 et 23 juin, une crue terrible détruit une grande partie de Pinsaguel. L\'église résiste, avec près de deux mètres d\'eau.', src: 'Tourisme en Occitanie, page sur l\'église de Pinsaguel', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/eglise-saint-pierre-pinsaguel_TFOPCUMID031V50VI3L/' },
    { y: 1937, s: 6, titre: 'L\'Ariège change de lit', recit: 'La rivière Ariège se déplace et prend un nouveau chemin à Pinsaguel.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse, suite', url: 'https://www.2a31.net/pb_numerisees/pb_107_txt.pdf' },
  ] },
  // Le Fauga
  '31181': { L: [
    { y: 1875, s: 6, titre: 'La Garonne déborde', recit: 'Le 23 juin, une énorme crue de la Garonne inonde Le Fauga. Un trait de peinture marque la hauteur de l\'eau sur la maison du passeur, qui faisait traverser le fleuve en bateau.', src: 'Repères de crues, ministère de l\'Écologie, maison du passeur', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/site/lieu-dit-laouach-maison-du-passeur-du-bac' },
    { y: 1977, s: 6, titre: 'L\'eau revient', recit: 'Le 20 mai, la Garonne en crue monte encore jusqu\'à la maison du passeur, au Fauga.', src: 'Repères de crues, ministère de l\'Écologie, maison du passeur', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/site/lieu-dit-laouach-maison-du-passeur-du-bac' },
  ] },
  // Miremont
  '31345': { L: [
    { y: 1536, s: 0, titre: 'Une petite ville', recit: 'Miremont compte 294 foyers, soit plus de 1 200 habitants.', src: 'Amis des archives de la Haute-Garonne, Louis Latour, le siège de Miremont', url: 'https://www.2a31.net/pb_numerisees/pb_42_txt.pdf' },
    { y: 1592, s: 0, titre: 'Le siège de Miremont', recit: 'Fin février, pendant les guerres de Religion, l\'armée du duc de Joyeuse assiège Miremont. La ville tombe et des défenseurs sont massacrés au château.', src: 'Amis des archives de la Haute-Garonne, Louis Latour, le siège de Miremont', url: 'https://www.2a31.net/pb_numerisees/pb_42_txt.pdf' },
    { y: 1596, s: 0, titre: 'Une ville en ruine', recit: 'Le 4 septembre, le père Martin Rouelle visite Miremont. Il décrit une ville ruinée.', src: 'Amis des archives de la Haute-Garonne, Louis Latour, le siège de Miremont', url: 'https://www.2a31.net/pb_numerisees/pb_42_txt.pdf' },
  ] },
  // Daux
  '31160': { L: [
    { y: 1046, s: 0, titre: 'Daux apparaît', recit: 'Un texte parle d\'habitants à Daux. C\'est la première trace écrite connue du village.', src: 'Histoire et patrimoine en Save et Garonne, page sur Daux', url: 'https://chapellesaintorensdethil.blog/2018/02/18/daux/' },
    { y: 1253, s: 0, titre: 'La charte de Daux', recit: 'Une charte fonde officiellement le village, sous le nom de Saint-Salvy de Daux.', src: 'Histoire et patrimoine en Save et Garonne, page sur Daux', url: 'https://chapellesaintorensdethil.blog/2018/02/18/daux/' },
    { y: 1554, s: 0, titre: 'Les droits confirmés', recit: 'Le roi Henri II confirme les coutumes des habitants de Daux et donne des armoiries au village.', src: 'Histoire et patrimoine en Save et Garonne, page sur Daux', url: 'https://chapellesaintorensdethil.blog/2018/02/18/daux/' },
    { y: 1693, s: 0, titre: 'Un maire à vie', recit: 'Le 15 août, Nicolas de Rabaudy devient maire de Daux. Le roi vient de créer cette charge.', src: 'Histoire et patrimoine en Save et Garonne, page sur Daux', url: 'https://chapellesaintorensdethil.blog/2018/02/18/daux/' },
  ] },
  // Gragnague
  '31228': { L: [
    { y: 1405, s: 0, titre: 'La vieille cloche', recit: 'On fond une cloche pour la chapelle du château de Gragnague. Elle existe encore, dans l\'église.', src: 'Commune de Gragnague, page Histoire et patrimoine', url: 'https://www.gragnague.fr/histoire-et-patrimoine/' },
    { y: 1570, s: 0, titre: 'La chapelle brûlée', recit: 'Pendant les guerres de Religion, des protestants brûlent la chapelle Saint-Vincent de Gragnague.', src: 'Commune de Gragnague, page Histoire et patrimoine', url: 'https://www.gragnague.fr/histoire-et-patrimoine/' },
    { y: 1832, s: 10, titre: 'La fleur de guimauve aux enchères', recit: 'Le 8 janvier, Gragnague loue aux enchères sa halle et la récolte de la fleur de guimauve. Bertrand Amouroux emporte la guimauve pour 21 francs.', src: 'Commune de Gragnague, page Histoire et patrimoine', url: 'https://www.gragnague.fr/histoire-et-patrimoine/' },
    { y: 1908, s: 6, titre: 'La mairie et l\'école', recit: 'On construit la mairie et l\'école de Gragnague.', src: 'Commune de Gragnague, page Histoire et patrimoine', url: 'https://www.gragnague.fr/histoire-et-patrimoine/' },
  ] },
  // Rieux-Volvestre
  '31455': { L: [
    { y: 1318, s: 0, titre: 'Une cathédrale à Rieux', recit: 'L\'église Sainte-Marie de Rieux devient une cathédrale, l\'église d\'un évêque.', src: 'Ministère de la Culture, notice sur la cathédrale de Rieux', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094436' },
    { y: 1517, s: 0, titre: 'La Tourasse', recit: 'Les habitants de Rieux achètent une vieille tour, la Tourasse, pour en faire leur mairie. Elle sert ensuite de prison, puis de théâtre.', src: 'Ministère de la Culture, notice sur la Tourasse', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094671' },
    { y: 1620, s: 0, titre: 'Le pont réparé', recit: 'Une arche du pont de Lajous, à Rieux, était tombée. L\'architecte Pierre Monge la reconstruit.', src: 'Ministère de la Culture, notice sur le pont de Lajous', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094441' },
  ] },
  // Montréjeau
  '31390': { L: [
    { y: 1272, s: 0, titre: 'La bastide de Montréjeau', recit: 'Montréjeau est fondée : c\'est une bastide, une ville neuve aux rues tracées d\'avance.', src: 'Amis des archives de la Haute-Garonne, étude de Pierre Gérard sur les bastides', url: 'https://www.2a31.net/pb_numerisees/pb_102_txt.pdf' },
    { y: 1760, s: 10, titre: 'L\'hôtel de Lassus', recit: 'Marc-Bertrand de Lassus-Nestier, juge au parlement de Toulouse, fait bâtir un grand hôtel à Montréjeau.', src: 'Ministère de la Culture, notice sur l\'hôtel de Lassus', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000073' },
    { y: 1893, s: 6, titre: 'Le château de Valmirande', recit: 'Le baron Bertrand de Lassus commence à bâtir le château de Valmirande, face aux Pyrénées.', src: 'Ministère de la Culture, notice sur le domaine de Valmirande', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094399' },
    { y: 1937, s: 6, titre: 'La halle en béton', recit: 'L\'architecte Noël Lemaresquier construit à Montréjeau une halle en béton à huit côtés.', src: 'Ministère de la Culture, notice sur la halle de Montréjeau', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000065' },
  ] },
  // Drémil-Lafage
  '31163': { L: [
    { y: 1291, s: 0, titre: 'Drémil apparaît', recit: 'Un texte cite Drémil et Montauriol.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse', url: 'https://www.2a31.net/pb_numerisees/pb_106_txt.pdf' },
    { y: 1847, s: 10, titre: 'Montauriol rejoint Drémil', recit: 'La commune de Montauriol est réunie à Drémil-Lafage.', src: 'Amis des archives de la Haute-Garonne, étude de Jean Coppolani sur les communes autour de Toulouse, suite', url: 'https://www.2a31.net/pb_numerisees/pb_107_txt.pdf' },
  ] },
  // Montgiscard
  '31381': { L: [
    { y: 1719, s: 10, titre: 'Le roi cède Montgiscard', recit: 'Le 27 mai, le roi donne Montgiscard à Charles-Auguste Fouquet de Belle-Isle, contre la terre de Beaucaire.', src: 'Amis des archives de la Haute-Garonne, les seigneurs de Montgiscard', url: 'https://www.2a31.net/pb_numerisees/pb_69_txt.pdf' },
    { y: 1723, s: 10, titre: 'Montgiscard est vendu', recit: 'Le 27 novembre, Fouquet de Belle-Isle vend Montgiscard 40 000 livres à deux acheteurs, Jacques de Martin d\'Ayguesvives et Jean-Raymond de Campunaut.', src: 'Amis des archives de la Haute-Garonne, les seigneurs de Montgiscard', url: 'https://www.2a31.net/pb_numerisees/pb_69_txt.pdf' },
  ] },
  // Calmont
  '31100': { L: [
    { y: 1641, s: 0, titre: 'Calmont est vendu', recit: 'La baronnie de Calmont et de Terraqueuse, c\'est-à-dire les terres du seigneur, change de mains.', src: 'Ministère de la Culture, notice sur le domaine de Terraqueuse', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000002' },
    { y: 1804, s: 10, titre: 'Une ville protestante', recit: 'Calmont devient le centre des églises protestantes de la région, avant Toulouse.', src: 'Ministère de la Culture, notice sur le temple de Calmont', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000094' },
    { y: 1835, s: 10, titre: 'Un nouveau temple', recit: 'Les protestants de Calmont demandent à l\'architecte Jean-Pierre Laffon de dessiner un nouveau temple. C\'est le quatrième.', src: 'Ministère de la Culture, notice sur le temple de Calmont', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000094' },
  ] },
  // Caraman
  '31106': { L: [
    { y: 1206, s: 0, titre: 'Dominique à Caraman', recit: 'Le prêtre Dominique, futur saint, passe huit jours à Caraman. Il essaie de convertir les cathares, sans succès.', src: 'Lauragais Tourisme, brochure sur Caraman', url: 'https://www.lauragais-tourisme.fr/wp-content/uploads/2023/03/Brochure-CARAMAN-2023_WEB.pdf' },
    { y: 1570, s: 0, titre: 'La ville brûlée', recit: 'Les troupes protestantes de l\'amiral de Coligny prennent Caraman. Elles tuent des habitants et brûlent les maisons.', src: 'Lauragais Tourisme, brochure sur Caraman', url: 'https://www.lauragais-tourisme.fr/wp-content/uploads/2023/03/Brochure-CARAMAN-2023_WEB.pdf' },
    { y: 1670, s: 0, titre: 'Riquet achète le comté', recit: 'Pierre-Paul Riquet, le créateur du canal du Midi, achète le comté de Caraman.', src: 'Lauragais Tourisme, brochure sur Caraman', url: 'https://www.lauragais-tourisme.fr/wp-content/uploads/2023/03/Brochure-CARAMAN-2023_WEB.pdf' },
    { y: 1905, s: 6, titre: 'Un clocher de 47 mètres', recit: 'Le clocher actuel de Caraman est terminé. Il mesure 47 mètres.', src: 'Lauragais Tourisme, brochure sur Caraman', url: 'https://www.lauragais-tourisme.fr/wp-content/uploads/2023/03/Brochure-CARAMAN-2023_WEB.pdf' },
  ] },
  // Saint-Geniès-Bellevue
  '31484': { L: [
    { y: 1595, s: 0, titre: 'Le château de Saint-Geniès', recit: 'C\'est la date donnée au petit château de briques de Saint-Geniès. Il a été beaucoup changé au XVIIIe siècle.', src: 'Ministère de la Culture, notice sur le château de Saint-Geniès', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094462' },
    { y: 1847, s: 10, titre: 'Laucate change de commune', recit: 'Le 28 juin, le quartier de Laucate et ses 42 habitants quittent L\'Union pour Saint-Geniès.', src: 'Amis des archives de la Haute-Garonne, histoire de L\'Union et de Saint-Jean', url: 'https://www.2a31.net/pb_numerisees/pb_154_txt.pdf' },
  ] },
  // Auriac
  '11020': { L: [
    { y: 1028, s: 0, titre: 'Le château d\'Auriac', recit: 'Un texte cite le château d\'Auriac. Il appartient alors aux terres des comtes de Carcassonne.', src: 'Ministère de la Culture, notice PA00102545', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102545' },
    { y: 1227, s: 0, titre: 'Le château rendu', recit: 'Simon de Montfort, chef de la croisade contre les cathares, avait pris le château d\'Auriac. Il est rendu à l\'archevêque de Narbonne.', src: 'Ministère de la Culture, notice PA00102545', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102545' },
    { y: 1776, s: 10, titre: 'Une forge', recit: 'Un texte parle d\'une forge à Auriac, un peu au-dessus de Lanet. On y fabrique du fer.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1907, s: 6, titre: 'Des pipes d\'Auriac', recit: 'Un habitant d\'Auriac fabrique des pipes.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
  ] },
  // Belfort-sur-Rebenty
  '11031': { L: [
    { y: 994, s: 0, titre: 'Le château de Belfort', recit: 'Le seigneur Bernard Odon donne à sa femme plusieurs châteaux de la région, dont celui de Belfort.', src: 'Mathieu Mir, Histoire du pays de Sault', url: 'https://docplayer.fr/27771245-Mathieu-mir-histoire-du-pays-de-sault.html' },
    { y: 1473, s: 0, titre: 'Le château détruit', recit: 'Des troupes espagnoles entrent dans le pays. Elles détruisent le château de Belfort-sur-Rebenty.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1809, s: 10, titre: 'Les moulins à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Belfort-sur-Rebenty, l\'enquête trouve trois moulins à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
    { y: 1986, s: 6, titre: 'La scierie change d\'énergie', recit: 'À Belfort-sur-Rebenty, la scierie marchait avec la force de la rivière. Cette année-là, elle arrête sa turbine à eau.', src: 'Étude Natura 2000 sur la vallée du Rébenty', url: 'https://www.occitanie.developpement-durable.gouv.fr/IMG/pdf/Etude_socio-eco_cle2ca878.pdf' },
  ] },
  // La Bezole
  '11039': { L: [
    { y: 1119, s: 0, titre: 'Le pape cite La Bezole', recit: 'Le pape Calixte II confirme que la place forte de La Bezole appartient au monastère d\'Alet.', src: 'Christine Belcikowski, article sur La Bezole', url: 'http://belcikowski.org/publications2/coup-doeil-sur-la-seigneurie-de-la-bezole-dans-laude/' },
    { y: 1684, s: 0, titre: 'Un nouveau seigneur', recit: 'Charles de Du de Lissac, seigneur de La Bezole, meurt. Jean de Nogaret hérite de la seigneurie.', src: 'Christine Belcikowski, article sur La Bezole', url: 'http://belcikowski.org/publications2/coup-doeil-sur-la-seigneurie-de-la-bezole-dans-laude/' },
  ] },
  // Le Bousquet
  '11047': { L: [
    { y: 1371, s: 0, titre: 'Le village change de seigneur', recit: 'Le Bousquet appartenait directement au roi. Il dépend désormais du seigneur d\'Escouloubre.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1735, s: 10, titre: 'Les contrebandiers du sel', recit: 'Le 17 décembre, des gardes arrêtent un homme qui passe du sel en cachette. Cinq hommes armés de haches et de bâtons les attaquent. Les contrebandiers s\'enfuient.', src: 'Université de Caen, base HiSCoD sur les révoltes', url: 'https://www.unicaen.fr/hiscod/fr/france/conflits_sociaux75.xml/ead/HISCOD_04217fr.pdf' },
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. Au Bousquet, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Cahuzac
  '11057': { L: [
    { y: 1755, s: 10, titre: 'Un bourgeois achète Cahuzac', recit: 'Justin d\'Acher, secrétaire du roi Louis XV, achète les terres et les droits du seigneur de Cahuzac.', src: 'Ministère de la Culture, notice PA00102930', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102930' },
    { y: 1776, s: 10, titre: 'Le château est fini', recit: 'Le château de Cahuzac est terminé. Justin d\'Acher l\'a fait bâtir à la place d\'une ferme noble.', src: 'Ministère de la Culture, notice PA00102930', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102930' },
  ] },
  // Campagna-de-Sault
  '11062': { L: [
    { y: 850, s: 0, titre: 'Un cadeau à l\'abbaye', recit: 'Vers cette année-là, un chevalier nommé Myron donne Campagna et son église à l\'abbaye de Joucou.', src: 'Mathieu Mir, Histoire du pays de Sault', url: 'https://docplayer.fr/27771245-Mathieu-mir-histoire-du-pays-de-sault.html' },
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Campagna-de-Sault, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Clermont-sur-Lauquet
  '11094': { L: [
    { y: 1110, s: 0, titre: 'Le château de Clermont', recit: 'Un texte cite le château de Clermont-sur-Lauquet. Il aurait été détruit au siècle suivant. Sa grosse tour est encore debout.', src: 'Ministère de la Culture, notice PA00102654', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102654' },
    { y: 1304, s: 0, titre: 'L\'église du village', recit: 'Un texte cite l\'église Saint-Loup de Clermont-sur-Lauquet parmi les paroisses du diocèse de Carcassonne.', src: 'Ministère de la Culture, notice PA00102655', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102655' },
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Clermont-sur-Lauquet, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Comus
  '11096': { L: [
    { y: 1594, s: 0, titre: 'Trente maisons', recit: 'Une enquête compte trente maisons à Comus.', src: 'Mathieu Mir, Histoire du pays de Sault', url: 'https://docplayer.fr/27771245-Mathieu-mir-histoire-du-pays-de-sault.html' },
    { y: 1718, s: 10, titre: 'Le roi vend Comus', recit: 'Comus appartenait au roi. Il est vendu à la famille d\'Usson de Bonrepos.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1809, s: 10, titre: 'Les moulins à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Comus, l\'enquête trouve deux moulins à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
    { y: 1813, s: 10, titre: 'Ils refusent la guerre', recit: 'Le 27 mai, on vient arrêter à Comus des hommes qui refusent de partir soldats pour Napoléon. L\'affaire tourne à la dispute : quatorze personnes y prennent part.', src: 'Université de Caen, base HiSCoD sur les révoltes', url: 'https://www.unicaen.fr/hiscod/fr/france/conflits_sociaux75.xml/ead/HISCOD_12532fr.pdf' },
  ] },
  // Corbières
  '11100': { L: [
    { y: 1214, s: 0, titre: 'L\'église Saint-André', recit: 'Un texte cite l\'église Saint-André de Corbières.', src: 'Robert Faure, page sur Corbières', url: 'http://robert.faure.pagesperso-orange.fr/CHERCORB/Corbieres.htm' },
    { y: 1653, s: 0, titre: 'Deux communautés, une paroisse', recit: 'La paroisse de Corbières réunit les habitants de Corbières et ceux du hameau de Balaguier.', src: 'Robert Faure, page sur Corbières', url: 'http://robert.faure.pagesperso-orange.fr/CHERCORB/Corbieres.htm' },
    { y: 1834, s: 10, titre: 'La cloche', recit: 'Un fondeur installé à Limoux, Vincenzo Baguetini, fabrique la cloche de l\'église de Corbières. Son nom est gravé dessus.', src: 'Robert Faure, page sur Corbières', url: 'http://robert.faure.pagesperso-orange.fr/CHERCORB/Corbieres.htm' },
    { y: 1984, s: 6, titre: 'L\'église réparée', recit: 'L\'église de Corbières est restaurée.', src: 'Robert Faure, page sur Corbières', url: 'http://robert.faure.pagesperso-orange.fr/CHERCORB/Corbieres.htm' },
  ] },
  // Cumiès
  '11114': { L: [
    { y: 1292, s: 0, titre: 'L\'église de Cumiès', recit: 'Un texte cite l\'église de Cumiès. Elle porte alors le nom de Saint-Pierre.', src: 'Commune de Cumiès', url: 'https://www.cumies.fr/vivre-a-cumies/histoire-du-village/' },
    { y: 1827, s: 10, titre: 'Le château transformé', recit: 'Cette année est gravée au-dessus de deux portes du château de Cumiès, avec le nom du tailleur de pierre, Berquière.', src: 'Commune de Cumiès', url: 'https://www.cumies.fr/vivre-a-cumies/histoire-du-village/' },
    { y: 1953, s: 6, titre: 'Le château brûle', recit: 'Un incendie touche le château de Cumiès. De grands travaux suivent vers 1968.', src: 'Commune de Cumiès', url: 'https://www.cumies.fr/vivre-a-cumies/histoire-du-village/' },
  ] },
  // Dernacueillette
  '11118': { L: [
    { y: 1355, s: 0, titre: 'Un seigneur maître des forêts', recit: 'Hugues d\'Arse est seigneur d\'« Arnecueillède », sans doute Dernacueillette. Il s\'occupe aussi des eaux et des forêts du roi.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1794, s: 10, titre: 'Le moulin à eau', recit: 'Pendant la Révolution, l\'État fait compter les moulins de France. À Dernacueillette, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // La Fajolle
  '11135': { L: [
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À La Fajolle, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
    { y: 1867, s: 6, titre: 'La route passe enfin', recit: 'La route de la vallée du Rébenty est terminée. Elle traverse La Fajolle et monte jusqu\'à Ax, en Ariège. On l\'attendait depuis 1838.', src: 'Mathieu Mir, Histoire du pays de Sault', url: 'https://docplayer.fr/27771245-Mathieu-mir-histoire-du-pays-de-sault.html' },
    { y: 1940, s: 6, titre: 'La grande crue', recit: 'Le 17 octobre, le Rébenty déborde à La Fajolle.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/624660/site' },
  ] },
  // Fontanès-de-Sault
  '11147': { L: [
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Fontanès-de-Sault, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
    { y: 1987, s: 6, titre: 'Une grotte protégée', recit: 'Le 17 août, l\'État crée une réserve naturelle sous la terre, à Fontanès-de-Sault, pour protéger la grotte TM 71.', src: 'Décret du 17 août 1987', url: 'https://aida.ineris.fr/reglementation/decret-ndeg-87-685-170887-portant-creation-reserve-naturelle-grotte-tm-71-aude' },
  ] },
  // Galinagues
  '11160': { L: [
    { y: 1307, s: 0, titre: 'Une terre donnée à l\'église', recit: 'Des terres de Galinagues sont données à l\'église Saint-Jean de Niort.', src: 'Mathieu Mir, Histoire du pays de Sault', url: 'https://docplayer.fr/27771245-Mathieu-mir-histoire-du-pays-de-sault.html' },
    { y: 1718, s: 10, titre: 'Le roi vend Galinagues', recit: 'Le 12 avril, Galinagues est vendu à la famille d\'Usson de Bonrepos.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3521' },
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Galinagues, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Gincla
  '11163': { L: [
    { y: 1263, s: 0, titre: 'Gincla passe au roi', recit: 'Gincla appartenait aux moines de Saint-Michel de Cuxa. Le village passe au roi de France.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3521' },
    { y: 1767, s: 10, titre: 'La famille des forges', recit: 'Le 14 septembre, Jacques Antoine de Rivals achète la seigneurie de Gincla. Il achète ensuite les forges du village et deux moulins.', src: 'Fenouillèdes, article sur les Rivals', url: 'https://fenouilledes.fr/tag/michel-adanson/' },
    { y: 1963, s: 6, titre: 'La Boulzane déborde', recit: 'Le 13 septembre, la rivière Boulzane déborde à Gincla. Une plaque sur le pont montre jusqu\'où l\'eau est montée.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/752095/repere' },
  ] },
  // Joucou
  '11177': { L: [
    { y: 873, s: 0, titre: 'L\'abbaye de Joucou', recit: 'Des textes parlent pour la première fois de l\'abbaye de Joucou. Elle dirige la vie du village pendant des siècles.', src: 'Site sur l\'histoire de Joucou', url: 'https://joucou.pagesperso-orange.fr/page2.htm' },
    { y: 1459, s: 0, titre: 'La fin de l\'abbaye', recit: 'Les moines sont sans doute peu nombreux. L\'abbaye de Joucou est rattachée à l\'église Saint-Paul de Fenouillet.', src: 'Site sur l\'histoire de Joucou', url: 'https://joucou.pagesperso-orange.fr/page2.htm' },
    { y: 1947, s: 6, titre: 'Les gorges protégées', recit: 'Le 4 avril, l\'État protège les gorges de Joucou, creusées par le Rébenty.', src: 'Étude Natura 2000 sur la vallée du Rébenty', url: 'https://www.occitanie.developpement-durable.gouv.fr/IMG/pdf/Etude_socio-eco_cle2ca878.pdf' },
    { y: 2020, s: 5, titre: 'L\'eau dans le village', recit: 'Le 22 janvier, le Rébenty déborde à Joucou. Il y a 44 centimètres d\'eau place du Cordonnier.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/888968/site' },
  ] },
  // Lignairolles
  '11204': { L: [
    { y: 1265, s: 0, titre: 'Le nom du village', recit: 'Un texte cite Lignairolles.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Commune-dont-le-nom-commence-par-L' },
    { y: 1809, s: 10, titre: 'Le moulin à vent', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Lignairolles, l\'enquête trouve un moulin à vent.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Marsa
  '11219': { L: [
    { y: 1208, s: 0, titre: 'L\'église Saint-Loup', recit: 'Un texte cite l\'église Saint-Loup de Marsa. Elle dépend de l\'abbaye de Joucou.', src: 'Ministère de la Culture, notice PA00102761', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102761' },
    { y: 1496, s: 0, titre: 'Le château de Castelport', recit: 'Les Espagnols détruisent le château de Castelport, à Marsa. Il n\'en reste que des ruines.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Marsa, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
    { y: 1940, s: 6, titre: 'La grande crue', recit: 'Le 17 octobre, le Rébenty déborde à Marsa.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/624657/site' },
  ] },
  // Mas-des-Cours
  '11223': { L: [
    { y: 1777, s: 10, titre: 'Le vieux pont', recit: 'Une liste des ponts cite celui de Mas-des-Cours, sur la Lauquette. On le dit déjà ancien.', src: 'Ministère de la Culture, notice PA00102764', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102764' },
    { y: 1940, s: 6, titre: 'La Lauquette déborde', recit: 'Le 18 octobre, la Lauquette monte très haut à Mas-des-Cours. Un repère est posé sur le vieux pont.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/634341/repere' },
    { y: 1999, s: 5, titre: 'Encore plus haut', recit: 'Le 13 novembre, la Lauquette déborde de nouveau à Mas-des-Cours. L\'eau passe 5 centimètres au-dessus du niveau de 1940.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/1224063/repere' },
  ] },
  // Massac
  '11224': { L: [
    { y: 1215, s: 0, titre: 'Massac change de mains', recit: 'Alain de Roucy, un chevalier de la croisade contre les cathares, reçoit Massac de l\'abbaye de Lagrasse.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1772, s: 10, titre: 'Une épidémie', recit: 'Une maladie appelée la suette touche Massac. Le curé du village, Pautard, en a laissé le récit.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1821, s: 10, titre: 'L\'église perd son curé', recit: 'L\'église de Massac est rattachée à la paroisse de Dernacueillette.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
  ] },
  // Mayronnes
  '11227': { L: [
    { y: 1993, s: 5, titre: 'Des sculptures dehors', recit: 'L\'artiste Bozo expose des sculptures en plein air à Mayronnes. L\'année suivante, on décide d\'en faire un sentier permanent.', src: 'Le Journal toulousain', url: 'https://www.lejournaltoulousain.fr/occitanie/aude/aude-actualites/visites-insolites-sentier-sculpturel-mayronnes-galerie-art-ciel-ouvert-occitanie-256730/' },
    { y: 2018, s: 5, titre: 'Trente œuvres sur le sentier', recit: 'Le sentier des sculptures de Mayronnes ouvre sa vingt-quatrième exposition. Trente œuvres y restent toute l\'année, entre vignes et garrigue.', src: 'Association Hérésies, programme de 2018', url: 'https://cdt11.media.tourinsoft.eu/Upload/sentier-2018.pdf' },
  ] },
  // Mazuby
  '11229': { L: [
    { y: 1016, s: 0, titre: 'Le nom du village', recit: 'Un texte cite Mazuby. Le village appartient aux moines de Saint-Michel de Cuxa, et son nom voudrait dire « maison de l\'abbé ».', src: 'Mathieu Mir, Histoire du pays de Sault', url: 'https://docplayer.fr/27771245-Mathieu-mir-histoire-du-pays-de-sault.html' },
    { y: 1594, s: 0, titre: 'Soixante maisons', recit: 'Une enquête compte soixante maisons à Mazuby.', src: 'Mathieu Mir, Histoire du pays de Sault', url: 'https://docplayer.fr/27771245-Mathieu-mir-histoire-du-pays-de-sault.html' },
  ] },
  // Mérial
  '11230': { L: [
    { y: 1275, s: 0, titre: 'L\'archevêque devient seigneur', recit: 'Le village de Gébets passe aux archevêques de Narbonne. Gébets a disparu depuis, et Mérial l\'a remplacé.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Mérial, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
    { y: 1940, s: 6, titre: 'La grande crue', recit: 'Le 17 octobre, le Rébenty déborde à Mérial, au pont de Laval.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://formation-reperesdecrues.developpement-durable.gouv.fr/export/624418/site' },
  ] },
  // Montgaillard
  '11245': { L: [
    { y: 1794, s: 10, titre: 'Le moulin à eau', recit: 'Pendant la Révolution, l\'État fait compter les moulins de France. À Montgaillard, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
    { y: 1957, s: 6, titre: 'La mine reprend', recit: 'La mine de Montgaillard rouvre. On en sort de la baryte, une pierre blanche très lourde.', src: 'Mines en Corbières, étude de 2004', url: 'https://www.minesencorbieres.fr/assets/medias/pdfs/projet-mines-des-corbieres-pat-2004.pdf' },
    { y: 1966, s: 6, titre: 'La mine s\'arrête', recit: 'On arrête de sortir de la baryte à Montgaillard.', src: 'Mines en Corbières, étude de 2004', url: 'https://www.minesencorbieres.fr/assets/medias/pdfs/projet-mines-des-corbieres-pat-2004.pdf' },
  ] },
  // Monthaut
  '11247': { L: [
    { y: 1130, s: 0, titre: 'Le château de Monthaut', recit: 'Un texte cite le château de Monthaut. Il en reste quelques ruines.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1245, s: 0, titre: 'Deux maîtres', recit: 'Le château de Monthaut appartient à la fois à Guy de Lévis, maréchal de Mirepoix, et au roi de France.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1809, s: 10, titre: 'Le moulin à vent', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Monthaut, l\'enquête trouve un moulin à vent.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Montjoi
  '11250': { L: [
    { y: 1232, s: 0, titre: 'Le château de Montjoi', recit: 'Un texte cite le château de Montjoi. Il n\'en reste rien.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1663, s: 0, titre: 'Un mariage', recit: 'Par un mariage, Montjoi passe à la famille de Saint-Jean.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1794, s: 10, titre: 'Les moulins à eau', recit: 'Pendant la Révolution, l\'État fait compter les moulins de France. À Montjoi, l\'enquête trouve deux moulins à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Niort-de-Sault
  '11265': { L: [
    { y: 1573, s: 0, titre: 'Le château brûle', recit: 'Pendant les guerres de Religion, des protestants prennent le château de Niort-de-Sault et le brûlent.', src: 'Mathieu Mir, Histoire du pays de Sault', url: 'https://docplayer.fr/27771245-Mathieu-mir-histoire-du-pays-de-sault.html' },
    { y: 1735, s: 10, titre: 'Dispute avec le curé', recit: 'Le curé prend une part des récoltes : c\'est la dîme. Le 20 septembre, les habitants se rassemblent sous sa fenêtre. Un laboureur l\'accuse de choisir les plus grosses gerbes.', src: 'Université de Caen, base HiSCoD sur les révoltes', url: 'https://www.unicaen.fr/hiscod/hiscod/fr/france/conflits_sociaux75.xml/ead/HISCOD_01165fr.pdf' },
    { y: 1809, s: 10, titre: 'Les moulins à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Niort-de-Sault, l\'enquête trouve deux moulins à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
    { y: 1940, s: 6, titre: 'La grande crue', recit: 'Le 17 octobre, le Rébenty déborde à Niort-de-Sault.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/624700/site' },
  ] },
  // Palairac
  '11271': { L: [
    { y: 1191, s: 0, titre: 'La mine d\'argent', recit: 'Un texte parle d\'une mine d\'argent à Palairac. C\'est la plus ancienne que l\'on connaisse par écrit dans les Corbières.', src: 'Mines en Corbières, étude de 2004', url: 'https://www.minesencorbieres.fr/assets/medias/pdfs/projet-mines-des-corbieres-pat-2004.pdf' },
    { y: 1283, s: 0, titre: 'Deux rois à Palairac', recit: 'Le 18 août, le roi de France et le roi de Majorque signent un accord à Palairac.', src: 'Routes touristiques de France, Les mines des Corbières', url: 'https://www.routes-touristiques.com/actualite-touristique/decouvrir/les-mines-des-corbieres-aude-11.html' },
    { y: 1655, s: 0, titre: 'Les soldats pillent', recit: 'Deux régiments, ceux de Candale et de Pilloy, ravagent Palairac.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1660, s: 0, titre: 'La mine rouvre', recit: 'Colbert, ministre de Louis XIV, fait chercher du métal dans les Corbières. César d\'Arçons rouvre la mine d\'argent de La Canal, à Palairac.', src: 'Mines en Corbières, étude de 2004', url: 'https://www.minesencorbieres.fr/assets/medias/pdfs/projet-mines-des-corbieres-pat-2004.pdf' },
  ] },
  // Sainte-Colombe-sur-Guette
  '11335': { L: [
    { y: 959, s: 0, titre: 'La paroisse', recit: 'Un texte cite la paroisse de Sainte-Colombe-sur-Guette pour la première fois.', src: 'Commune de Sainte-Colombe-sur-Guette', url: 'https://sainte-colombe-sur-guette.fr/le-village/histoire-situation/' },
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Sainte-Colombe-sur-Guette, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
    { y: 1860, s: 6, titre: 'La fin de la forge', recit: 'La forge de Sainte-Colombe-sur-Guette travaille encore dans les années 1860, puis elle s\'arrête. On en voit les restes.', src: 'Commune de Sainte-Colombe-sur-Guette', url: 'https://sainte-colombe-sur-guette.fr/le-village/histoire-situation/' },
  ] },
  // Saint-Martin-Lys
  '11358': { L: [
    { y: 1775, s: 10, titre: 'Un curé bâtisseur', recit: 'Félix Armand devient curé de Saint-Martin-Lys. Les gorges de la Pierre-Lys isolent le village. Il veut y ouvrir un chemin avec ses habitants.', src: 'Éric Teulière, page sur Félix Armand', url: 'https://teuliere.github.io/perso-felix-armand/perso-felix-armand.html' },
    { y: 1781, s: 10, titre: 'Le trou du curé', recit: 'En mai, Félix Armand et les habitants de Saint-Martin-Lys percent le rocher qui barre les gorges. On l\'appelle encore le « trou du curé ».', src: 'Limoux, biographie de Félix Armand', url: 'https://limoux.pagesperso-orange.fr/bioArmand.htm' },
    { y: 1814, s: 10, titre: 'La route est finie', recit: 'À la Toussaint, on fête la fin de la route au trou du curé, à Saint-Martin-Lys.', src: 'Éric Teulière, histoire de la route de la Pierre-Lys', url: 'https://teuliere.github.io/pierre-lys-historique/pierre-lys-historique.html' },
    { y: 1963, s: 6, titre: 'L\'Aude déborde', recit: 'Le 13 septembre, l\'Aude déborde à Saint-Martin-Lys, près de la rencontre avec le Rébenty.', src: 'Ministère de la Transition écologique, repères de crues', url: 'https://www.reperesdecrues.developpement-durable.gouv.fr/export/624493/site' },
  ] },
  // Saint-Sernin
  '11365': { L: [
    { y: 1352, s: 0, titre: 'Appel contre les Anglais', recit: 'En février, Jean de Lévis réunit ses nobles pour se battre contre les Anglais. Robert de Rivière, seigneur de Saint-Sernin, en fait partie.', src: 'Christine Belcikowski, article sur Saint-Sernin', url: 'http://belcikowski.org/publications3/a-saint-sernin-dans-laude-une-eglise-champetre-un-reste-de-chateau/' },
    { y: 1603, s: 0, titre: 'Un mariage', recit: 'Le 2 juillet, la dame de Saint-Sernin, Françoise de Nogerolles, épouse Gaspard de Villeneuve. Sa famille garde le village jusqu\'en 1732.', src: 'Christine Belcikowski, article sur Saint-Sernin', url: 'http://belcikowski.org/publications3/a-saint-sernin-dans-laude-une-eglise-champetre-un-reste-de-chateau/' },
    { y: 1687, s: 0, titre: 'Une maison pour le curé', recit: 'Le curé Bernard Douanes va en justice pour avoir une maison. Le juge ordonne d\'en bâtir une à Saint-Sernin en six mois.', src: 'Christine Belcikowski, article sur Saint-Sernin', url: 'http://belcikowski.org/publications3/a-saint-sernin-dans-laude-une-eglise-champetre-un-reste-de-chateau/' },
    { y: 1790, s: 10, titre: 'Les papiers du seigneur', recit: 'Le 12 octobre, la commune de Saint-Sernin a le droit de réclamer ses papiers à l\'ancien seigneur, Louis Cazemajou.', src: 'Christine Belcikowski, article sur Saint-Sernin', url: 'http://belcikowski.org/publications3/a-saint-sernin-dans-laude-une-eglise-champetre-un-reste-de-chateau/' },
  ] },
  // Salza
  '11374': { L: [
    { y: 1260, s: 0, titre: 'Vendu au roi', recit: 'Olivier de Termes vend au roi ses droits sur Salza.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1767, s: 10, titre: 'L\'église réparée', recit: 'On fait des réparations à l\'église de Salza.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
    { y: 1807, s: 10, titre: 'Un curé pour deux villages', recit: 'La paroisse de Salza est réunie à celle de Lanet.', src: 'Stéphane Guizard, Le canton de Mouthoumet', url: 'http://stephane-guizard.chez-alice.fr/lecantondemoutho/index.html' },
  ] },
  // La Tourette-Cabardès
  '11391': { L: [
    { y: 1594, s: 0, titre: 'La cloche', recit: 'On fabrique la cloche de La Tourette-Cabardès. Elle est dédiée à sainte Anne.', src: 'La Sauvegarde de l\'art français', url: 'https://www.sauvegardeartfrancais.fr/wp/wp-content/uploads/la-tourette-cabardes-aude.pdf' },
    { y: 1660, s: 0, titre: 'Une paroisse à soi', recit: 'La Tourette-Cabardès partageait une église avec Miraval. Le village devient une paroisse séparée.', src: 'La Sauvegarde de l\'art français', url: 'https://www.sauvegardeartfrancais.fr/wp/wp-content/uploads/la-tourette-cabardes-aude.pdf' },
    { y: 2016, s: 5, titre: 'Le clocher réparé', recit: 'On refait les toits et le clocher de l\'église Sainte-Anne, à La Tourette-Cabardès.', src: 'La Sauvegarde de l\'art français', url: 'https://www.sauvegardeartfrancais.fr/wp/wp-content/uploads/la-tourette-cabardes-aude.pdf' },
  ] },
  // Trassanel
  '11395': { L: [
    { y: 1260, s: 0, titre: 'Le seigneur de Trassanel', recit: 'Jordan de Cabaret est seigneur de Trassanel.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3528' },
    { y: 1661, s: 0, titre: 'L\'église Saint-Saturnin', recit: 'On construit l\'église Saint-Saturnin de Trassanel.', src: 'Communes du Cabardès, page sur Trassanel', url: 'http://communesducabardes.wifeo.com/trassanel.php' },
    { y: 1767, s: 10, titre: 'Le dernier seigneur', recit: 'Jean-Pierre de Rolland-Fourtou est seigneur de Trassanel. Il le reste jusqu\'à la Révolution.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3528' },
    { y: 1944, s: 6, titre: 'La grotte du maquis', recit: 'Le 8 août, des résistants s\'arrêtent à la grotte de Trassanel. Peu après leur départ, l\'armée allemande les attaque. Une trentaine d\'hommes sont faits prisonniers, puis fusillés.', src: 'Archives de l\'Aude, exposition Résistances et clandestinité', url: 'https://pupille-orphelin.fr/wp-content/uploads/2020/08/resistance_et_clandestinite1.pdf' },
  ] },
  // Véraza
  '11406': { L: [
    { y: 1283, s: 0, titre: 'Le château de Véraza', recit: 'Un texte cite le château de Véraza. Il n\'en reste rien.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1963, s: 6, titre: 'Des fouilles célèbres', recit: 'On fouille des grottes de Véraza, à La Valette. Les objets trouvés sont si importants qu\'une période de la Préhistoire porte le nom du village.', src: 'Bibliothèque nationale de France, Véraza et le Vérazien', url: 'https://catalogue.bnf.fr/ark:/12148/cb47409843s' },
  ] },
  // Villar-en-Val
  '11414': { L: [
    { y: 1272, s: 0, titre: 'Un nouveau seigneur', recit: 'Le roi Philippe le Hardi donne Villar-en-Val à Raymond d\'Aban. Saint Louis l\'avait pris au chevalier Pierre de Clermont.', src: 'Ministère de la Culture, notice PA00102916', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102916' },
    { y: 1569, s: 0, titre: 'Le château attaqué', recit: 'Pendant les guerres de Religion, des protestants s\'abritent au château de Villar-en-Val. Une armée venue du diocèse de Carcassonne s\'en empare.', src: 'Ministère de la Culture, notice PA00102916', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00102916' },
    { y: 1894, s: 6, titre: 'Naissance d\'un écrivain', recit: 'Le 20 avril, Joseph Delteil naît dans la forêt de Villar-en-Val, où son père fait du charbon de bois. Il deviendra écrivain et gagnera le prix Femina en 1925.', src: 'Tourisme Occitanie, Le sentier en poésie', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/le-sentier-en-poesie-villar-en-val_TFOPCULAR011V509MEY/' },
    { y: 1994, s: 5, titre: 'Le sentier en poésie', recit: 'Un sentier s\'ouvre dans la forêt de Villar-en-Val. On y marche avec les mots de Joseph Delteil.', src: 'Tourisme Occitanie, Le sentier en poésie', url: 'https://www.tourisme-occitanie.com/fr/fiche/patrimoine-culturel/le-sentier-en-poesie-villar-en-val_TFOPCULAR011V509MEY/' },
  ] },
  // Villetritouls
  '11440': { L: [
    { y: 1361, s: 0, titre: 'Le château de Villetritouls', recit: 'Un texte cite le château de Villetritouls. Il en reste une vieille tour en ruine.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1775, s: 10, titre: 'La famille de Nègre', recit: 'La famille de Nègre est à la tête de Villetritouls.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1889, s: 6, titre: 'L\'église réparée', recit: 'L\'église Saint-Jacques de Villetritouls était en très mauvais état. Elle est restaurée.', src: 'Diocèse de Carcassonne, page sur l\'église', url: 'https://www.aude.catholique.fr/paroisses/sainte-trinite-en-alaric/pdf/eglise-de-villetritouls-1.pdf' },
  ] },
  // Belvèze-du-Razès
  '11034': { L: [
    { y: 1809, s: 10, titre: 'Les deux moulins', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Belvèze-du-Razès, l\'enquête trouve un moulin à eau et un moulin à vent.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
    { y: 1921, s: 6, titre: 'Le monument aux morts', recit: 'Belvèze-du-Razès élève un monument à ses soldats morts pendant la Grande Guerre. C\'est une œuvre du sculpteur Évariste Jonchère.', src: 'Inventaire général, Région Occitanie', url: 'http://ressourcespatrimoines.laregion.fr/ark:/46855/inventaire_IM11000149' },
  ] },
  // Peyrefitte-du-Razès
  '11282': { L: [
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Peyrefitte-du-Razès, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
    { y: 1907, s: 6, titre: 'Le monument de la République', recit: 'Un monument à la République est installé à Peyrefitte-du-Razès. Il sort des fonderies de Tusey, dans la Meuse.', src: 'Inventaire général, Région Occitanie', url: 'http://ressourcespatrimoines.laregion.fr/ark:/46855/inventaire_IM11000142' },
  ] },
  // Albas
  '11006': { L: [
    { y: 1221, s: 0, titre: 'Le château d\'Albas', recit: 'Un texte cite le château d\'Albas. Il reste des morceaux de ses murs et de ses portes.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1794, s: 10, titre: 'Le moulin à eau', recit: 'Pendant la Révolution, l\'État fait compter les moulins de France. À Albas, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Brézilhac
  '11051': { L: [
    { y: 1391, s: 0, titre: 'Le château de Brézilhac', recit: 'Un texte cite le château de Brézilhac. Il reste des traces des murs et des fossés qui entouraient le village.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1809, s: 10, titre: 'Le moulin à vent', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Brézilhac, l\'enquête trouve un moulin à vent.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Cailla
  '11060': { L: [
    { y: 1150, s: 0, titre: 'Le château de Cailla', recit: 'Un texte cite le château de Cailla. Il n\'en reste rien.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Cailla, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Camurac
  '11066': { L: [
    { y: 1594, s: 0, titre: 'Soixante maisons', recit: 'Une enquête compte environ soixante maisons à Camurac.', src: 'Mathieu Mir, Histoire du pays de Sault', url: 'https://docplayer.fr/27771245-Mathieu-mir-histoire-du-pays-de-sault.html' },
    { y: 1718, s: 10, titre: 'Le roi vend Camurac', recit: 'Camurac appartenait au roi. Il est vendu à la famille d\'Usson de Bonrepos.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1809, s: 10, titre: 'Les moulins à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Camurac, l\'enquête trouve deux moulins à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Caudebronde
  '11079': { L: [
    { y: 1318, s: 0, titre: 'Le château de Caudebronde', recit: 'Un texte cite le château de Caudebronde. Il n\'en reste rien.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1794, s: 10, titre: 'Les moulins à eau', recit: 'Pendant la Révolution, l\'État fait compter les moulins de France. À Caudebronde, l\'enquête trouve trois moulins à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Courtauly
  '11107': { L: [
    { y: 1320, s: 0, titre: 'Le nom du village', recit: 'Un texte cite Courtauly.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Courtauly, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Escueillens-et-Saint-Just-de-Bélengard
  '11128': { L: [
    { y: 1276, s: 0, titre: 'Un échange de villages', recit: 'La famille de Lévis reçoit Escueillens. En échange, elle donne deux autres villages.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1809, s: 10, titre: 'Le moulin à vent', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Escueillens-et-Saint-Just-de-Bélengard, l\'enquête trouve un moulin à vent.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Ferran
  '11141': { L: [
    { y: 1809, s: 10, titre: 'Les deux moulins', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Ferran, l\'enquête trouve un moulin à eau et un moulin à vent.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
    { y: 1882, s: 6, titre: 'Le château agrandi', recit: 'Vers cette année-là, le vieux château de Ferran est agrandi et restauré. Il est toujours habité.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
  ] },
  // Fourtou
  '11155': { L: [
    { y: 1639, s: 0, titre: 'Le Castellas', recit: 'Un texte cite le château de Fourtou, appelé « Le Castellas ». Bâti sur le rocher, il gardait la vallée de l\'Orbieu.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/IMG/pdf/Boyer-chateauxl.pdf' },
    { y: 1809, s: 10, titre: 'Les moulins à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Fourtou, l\'enquête trouve deux moulins à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Gaja-la-Selve
  '11159': { L: [
    { y: 1672, s: 0, titre: 'Le seigneur de Gaja', recit: 'Raymond de Marion est seigneur de Gaja-la-Selve.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3521' },
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Gaja-la-Selve, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Gardie
  '11161': { L: [
    { y: 1790, s: 10, titre: 'La fin des moines seigneurs', recit: 'Jusqu\'à cette année, Gardie appartient à l\'abbaye de Saint-Hilaire. La Révolution y met fin.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3521' },
    { y: 1809, s: 10, titre: 'Les deux moulins', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Gardie, l\'enquête trouve un moulin à eau et un moulin à vent.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Granès
  '11168': { L: [
    { y: 782, s: 0, titre: 'Un jugement', recit: 'Le 3 juin, un jugement donne Granès à l\'archevêque de Narbonne.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3521' },
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Granès, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Missègre
  '11235': { L: [
    { y: 1200, s: 0, titre: 'Le château de Moncournié', recit: 'Un texte cite le château de Moncournié, à Missègre. À sa place, il y a une bergerie.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3524' },
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Missègre, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Quintillan
  '11305': { L: [
    { y: 1119, s: 0, titre: 'Le château de Quintillan', recit: 'Un texte cite le château de Quintillan. Il en reste une petite tour de guet, à l\'angle de deux rues.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
    { y: 1794, s: 10, titre: 'Les moulins à eau', recit: 'Pendant la Révolution, l\'État fait compter les moulins de France. À Quintillan, l\'enquête trouve deux moulins à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Roquefort-de-Sault
  '11321': { L: [
    { y: 1572, s: 0, titre: 'Le château incendié', recit: 'Pendant les guerres de Religion, des protestants brûlent le château de Roquefort-de-Sault. Il est rebâti au siècle suivant.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
    { y: 1809, s: 10, titre: 'Les moulins à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Roquefort-de-Sault, l\'enquête trouve quatre moulins à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Routier
  '11328': { L: [
    { y: 1130, s: 0, titre: 'Le château de Routier', recit: 'Un texte cite le château de Routier. Il n\'en reste rien.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3526' },
    { y: 1809, s: 10, titre: 'Le moulin à vent', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Routier, l\'enquête trouve un moulin à vent.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Saint-Jean-de-Paracol
  '11346': { L: [
    { y: 1320, s: 0, titre: 'Le château du village', recit: 'Un texte cite le château de Saint-Jean-de-Paracol. Il n\'en reste rien.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1809, s: 10, titre: 'Les moulins à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Saint-Jean-de-Paracol, l\'enquête trouve deux moulins à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Saint-Julia-de-Bec
  '11347': { L: [
    { y: 1290, s: 0, titre: 'Le château du village', recit: 'Un texte cite le château de Saint-Julia-de-Bec. Il n\'en reste rien.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1809, s: 10, titre: 'Les moulins à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Saint-Julia-de-Bec, l\'enquête trouve deux moulins à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Saint-Pierre-des-Champs
  '11363': { L: [
    { y: 1237, s: 0, titre: 'Le château du village', recit: 'Un texte cite le château de Saint-Pierre-des-Champs. Des maisons ont été faites dans ses ruines, au-dessus du village.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Communes-dont-le-nom-commence-par,3527' },
    { y: 1794, s: 10, titre: 'Le moulin à eau', recit: 'Pendant la Révolution, l\'État fait compter les moulins de France. À Saint-Pierre-des-Champs, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Villefort
  '11424': { L: [
    { y: 1152, s: 0, titre: 'Le château de Villefort', recit: 'Un texte cite le château de Villefort. Il en reste un petit morceau de mur sur la colline. Le village s\'est installé plus bas, au bord du Blau.', src: 'Société d\'études scientifiques de l\'Aude, étude sur les châteaux', url: 'http://www.sesa-aude.fr/Les-communes-dont-le-nom-commence,3529' },
    { y: 1809, s: 10, titre: 'Le moulin à eau', recit: 'Au temps de Napoléon, l\'État fait compter les moulins de France. À Villefort, l\'enquête trouve un moulin à eau.', src: 'Archives nationales, enquête sur les moulins', url: 'https://www.data.gouv.fr/datasets/enquetes-sur-les-moulins-de-1794-a-1809' },
  ] },
  // Haute-Garonne, lot 2
  // Montberon
  '31364': { L: [
    { y: 1122, s: 0, titre: 'Montberon apparaît', recit: 'Un recueil de vieux actes cite le nom de Montberon.', src: 'Paroisse d\'Aucamville et Saint-Loup-Cammas, page sur les églises', url: 'https://www.paroisse-aucamville-st-loup-cammas.fr/site/eglises/' },
    { y: 1769, s: 10, titre: 'L\'église bénie', recit: 'Le 30 août, la nouvelle église de Montberon est bénie. On avait décidé de la construire deux ans plus tôt.', src: 'Paroisse d\'Aucamville et Saint-Loup-Cammas, page sur les églises', url: 'https://www.paroisse-aucamville-st-loup-cammas.fr/site/eglises/' },
    { y: 1875, s: 6, titre: 'Le clocher', recit: 'L\'église de Montberon reçoit son clocher.', src: 'Paroisse d\'Aucamville et Saint-Loup-Cammas, page sur les églises', url: 'https://www.paroisse-aucamville-st-loup-cammas.fr/site/eglises/' },
  ] },
  // Cépet
  '31136': { L: [
    { y: 1575, s: 0, titre: 'L\'église réparée', recit: 'L\'église de Cépet est réparée pendant les guerres de Religion.', src: 'Paroisse d\'Aucamville et Saint-Loup-Cammas, page sur les églises', url: 'https://www.paroisse-aucamville-st-loup-cammas.fr/site/eglises/' },
    { y: 1617, s: 0, titre: 'Le clocher', recit: 'On construit le clocher de l\'église de Cépet.', src: 'Paroisse d\'Aucamville et Saint-Loup-Cammas, page sur les églises', url: 'https://www.paroisse-aucamville-st-loup-cammas.fr/site/eglises/' },
    { y: 2016, s: 5, titre: 'L\'église rouvre', recit: 'En octobre, l\'église de Cépet rouvre après de grands travaux.', src: 'Paroisse d\'Aucamville et Saint-Loup-Cammas, page sur les églises', url: 'https://www.paroisse-aucamville-st-loup-cammas.fr/site/eglises/' },
  ] },
  // Martres-Tolosane
  '31324': { L: [
    { y: 1309, s: 0, titre: 'L\'église Saint-Vidian', recit: 'On travaille à l\'église Saint-Vidian de Martres-Tolosane. Elle remplace une église plus ancienne.', src: 'Ministère de la Culture, notice sur l\'église de Martres', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094377' },
    { y: 1739, s: 10, titre: 'La faïence', recit: 'Martres-Tolosane commence à être connue pour sa faïence, une terre cuite émaillée et peinte.', src: 'Livret de visite de Martres-Tolosane, 2022', url: 'https://tourismecoeurdegaronne.com/wp-content/uploads/2026/03/maquette-brochure-VL-Martres2022.pdf' },
    { y: 1826, s: 10, titre: 'Les statues sous la terre', recit: 'Après un glissement de terrain, Alexandre Dumège découvre des bustes romains. Ils viennent de Chiragan, une immense villa de l\'époque romaine.', src: 'Livret de visite de Martres-Tolosane, 2022', url: 'https://tourismecoeurdegaronne.com/wp-content/uploads/2026/03/maquette-brochure-VL-Martres2022.pdf' },
    { y: 1865, s: 6, titre: 'Le clocher rebâti', recit: 'Le clocher de Martres-Tolosane est reconstruit. La foudre l\'avait frappé en 1856.', src: 'Livret de visite de Martres-Tolosane, 2022', url: 'https://tourismecoeurdegaronne.com/wp-content/uploads/2026/03/maquette-brochure-VL-Martres2022.pdf' },
  ] },
  // Saubens
  '31533': { L: [
    { y: 1473, s: 0, titre: 'La vieille cloche', recit: 'On fond une cloche pour l\'église de Saubens. Elle porte le nom du seigneur Bernard de Gramont.', src: 'Commune de Saubens, page sur l\'église', url: 'https://mairie-saubens.com/wdps/blog/leglise/' },
    { y: 1789, s: 10, titre: 'Deux cloches fondues', recit: 'On enlève deux cloches de l\'église de Saubens pour les faire fondre.', src: 'Commune de Saubens, page sur l\'église', url: 'https://mairie-saubens.com/wdps/blog/leglise/' },
    { y: 1892, s: 6, titre: 'Le clocher-mur', recit: 'On construit le clocher en forme de mur et le porche de l\'église Notre-Dame de Saubens.', src: 'Ministère de la Culture, notice sur l\'église de Saubens', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094486' },
  ] },
  // Larra
  '31592': { L: [
    { y: 1743, s: 10, titre: 'Le château', recit: 'Jean-François Tournier de Vaillac, un grand juge de Toulouse, fait reconstruire le château de Larra.', src: 'Site ALAC, monographie de Larra', url: 'https://www.alac.fr/Larra/Histoire/Monographie/hist08b.htm' },
    { y: 1955, s: 6, titre: 'Une nouvelle commune', recit: 'Le 18 juin, Larra devient une commune.', src: 'Commune de Larra, histoire d\'un village', url: 'https://larra.fr/decouvrir-larra/histoire-dun-village/' },
  ] },
  // Saint-Loup-Cammas
  '31497': { L: [
    { y: 1556, s: 0, titre: 'L\'église de Saint-Loup', recit: 'L\'église de Saint-Loup-Cammas est terminée, après quatre ans de travaux.', src: 'Paroisse d\'Aucamville et Saint-Loup-Cammas, page sur les églises', url: 'https://www.paroisse-aucamville-st-loup-cammas.fr/site/eglises/' },
    { y: 1570, s: 0, titre: 'L\'église brûlée', recit: 'Pendant les guerres de Religion, l\'église de Saint-Loup-Cammas est brûlée.', src: 'Paroisse d\'Aucamville et Saint-Loup-Cammas, page sur les églises', url: 'https://www.paroisse-aucamville-st-loup-cammas.fr/site/eglises/' },
    { y: 2003, s: 5, titre: 'L\'église réparée', recit: 'L\'église de Saint-Loup-Cammas est entièrement restaurée.', src: 'Paroisse d\'Aucamville et Saint-Loup-Cammas, page sur les églises', url: 'https://www.paroisse-aucamville-st-loup-cammas.fr/site/eglises/' },
  ] },
  // Saint-Sulpice-sur-Lèze
  '31517': { L: [
    { y: 1257, s: 0, titre: 'La bastide', recit: 'Alphonse de Poitiers, frère du roi Saint Louis, fonde la bastide de Saint-Sulpice, une ville neuve aux rues tracées d\'avance.', src: 'Ministère de la Culture, notice sur la place de Saint-Sulpice', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094479' },
    { y: 1356, s: 0, titre: 'Les remparts', recit: 'Pendant la guerre de Cent Ans, on entoure Saint-Sulpice de murs. L\'église reste en dehors.', src: 'Saint-Sulpice-sur-Lèze Patrimoine, page sur l\'église', url: 'https://saintsulpicesurlezepatrimoine.com/leglise/' },
    { y: 1845, s: 10, titre: 'L\'église peinte', recit: 'Le peintre italien Morelli décore les voûtes et le chœur de l\'église de Saint-Sulpice.', src: 'Saint-Sulpice-sur-Lèze Patrimoine, page sur l\'église', url: 'https://saintsulpicesurlezepatrimoine.com/leglise/' },
    { y: 1954, s: 6, titre: 'Les peintures cachées', recit: 'On découvre de vieilles peintures sur les murs d\'une chapelle, dans l\'église de Saint-Sulpice.', src: 'Saint-Sulpice-sur-Lèze Patrimoine, page sur l\'église', url: 'https://saintsulpicesurlezepatrimoine.com/leglise/' },
  ] },
  // Saint-Sauveur
  '31516': { L: [
    { y: 1127, s: 0, titre: 'L\'église donnée', recit: 'Le comte de Toulouse donne l\'église de Saint-Sauveur à l\'abbaye de Saint-Sernin.', src: 'Ministère de la Culture, notice sur l\'église de Saint-Sauveur', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094476' },
    { y: 1892, s: 6, titre: 'La grande sécheresse', recit: 'Après une grande sécheresse, on fait des travaux à la fontaine de Saint-Sauveur.', src: 'Commune de Saint-Sauveur, Saint-Sauveur à travers le temps', url: 'https://www.mairie-saint-sauveur.fr/_content/saint-sauveur-a-travers-le-temps-article.pdf' },
    { y: 1906, s: 6, titre: 'La statue de la paix', recit: 'Une statue est posée à la mairie de Saint-Sauveur, après les disputes sur la séparation de l\'Église et de l\'État. On y lit « Paix 1906 ».', src: 'Commune de Saint-Sauveur, Saint-Sauveur à travers le temps', url: 'https://www.mairie-saint-sauveur.fr/_content/saint-sauveur-a-travers-le-temps-article.pdf' },
    { y: 1993, s: 5, titre: 'L\'école au château', recit: 'L\'école de Saint-Sauveur s\'installe dans le château Massonnier.', src: 'Commune de Saint-Sauveur, Saint-Sauveur à travers le temps', url: 'https://www.mairie-saint-sauveur.fr/_content/saint-sauveur-a-travers-le-temps-article.pdf' },
  ] },
  // Lanta
  '31271': { L: [
    { y: 1196, s: 0, titre: 'Lanta apparaît', recit: 'Un texte cite le village fortifié de Lanta. C\'est sa plus ancienne trace connue. Il appartient à la famille Hunaud.', src: 'Commune de Lanta, page sur le village', url: 'https://www.lanta.fr/le-village/' },
    { y: 1569, s: 0, titre: 'L\'église abîmée', recit: 'Pendant les guerres de Religion, des protestants abîment l\'église de Lanta.', src: 'Commune de Lanta, page sur le village', url: 'https://www.lanta.fr/le-village/' },
    { y: 1799, s: 10, titre: 'La bataille de Lanta', recit: 'Les 5 et 6 août, des royalistes en révolte contre la République se battent à Lanta. Ils sont battus.', src: 'Commune de Lanta, page sur le village', url: 'https://www.lanta.fr/le-village/' },
    { y: 1852, s: 10, titre: 'La nouvelle église', recit: 'L\'église Notre-Dame-de-l\'Assomption de Lanta est terminée. L\'architecte toulousain Urbain Vitry en avait fait le projet.', src: 'Commune de Lanta, page sur le village', url: 'https://www.lanta.fr/le-village/' },
  ] },
  // Pompertuzat
  '31429': { L: [
    { y: 1243, s: 0, titre: 'Pompertuzat vendu', recit: 'Le village de Pompertuzat est vendu à Raymond VII, comte de Toulouse.', src: 'Commune de Pompertuzat, page Découvrir Pompertuzat', url: 'https://www.mairie-pompertuzat.fr/decouvrir-pompertuzat/' },
    { y: 1570, s: 0, titre: 'L\'église pillée', recit: 'En février, pendant les guerres de Religion, l\'église de Pompertuzat est pillée et brûlée. Le prêtre Pierre Sicard le raconte.', src: 'Commune de Pompertuzat, page Découvrir Pompertuzat', url: 'https://www.mairie-pompertuzat.fr/decouvrir-pompertuzat/' },
    { y: 1814, s: 10, titre: 'Le pont détruit', recit: 'En avril, les armées française et anglaise passent par Pompertuzat. Le pont de Deyme, sur le canal du Midi, est démoli.', src: 'Commune de Pompertuzat, page Découvrir Pompertuzat', url: 'https://www.mairie-pompertuzat.fr/decouvrir-pompertuzat/' },
    { y: 1855, s: 10, titre: 'L\'église peinte', recit: 'Les peintres Pedoya décorent l\'église de Pompertuzat pour 3 650 francs.', src: 'Commune de Pompertuzat, page Découvrir Pompertuzat', url: 'https://www.mairie-pompertuzat.fr/decouvrir-pompertuzat/' },
  ] },
  // Lévignac
  '31297': { L: [
    { y: 1834, s: 10, titre: 'Le télégraphe Chappe', recit: 'On construit une tour à Lévignac pour le télégraphe Chappe. Des bras de bois, vus de loin, envoient des messages entre Toulouse et Bordeaux.', src: 'Ministère de la Culture, notice sur le télégraphe de Lévignac', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094691' },
    { y: 1848, s: 10, titre: 'L\'orgue', recit: 'L\'église Saint-Maur de Lévignac a un orgue fabriqué par la famille Puget.', src: 'Rando-Storia, page sur Lévignac', url: 'https://rando-storia.fr/lieu/levignac' },
  ] },
  // Flourens
  '31184': { L: [
    { y: 1570, s: 0, titre: 'L\'église brûlée', recit: 'L\'église de Flourens est détruite par le feu. On la reconstruit à la fin du siècle.', src: 'Association Florus, page sur l\'église de Flourens', url: 'https://www.florus-flourens.org/eglise-saint-martin/' },
    { y: 1815, s: 10, titre: 'La naissance de Charles Vidal', recit: 'Le 11 octobre, Charles Vidal naît à Flourens. Il sera peintre, puis maire du village.', src: 'Association Florus, page sur l\'église de Flourens', url: 'https://www.florus-flourens.org/eglise-saint-martin/' },
    { y: 1884, s: 6, titre: 'L\'école et la mairie', recit: 'Le 1er octobre, Flourens a un nouveau bâtiment pour son école et sa mairie.', src: 'Association Florus, page sur l\'école et la mairie', url: 'https://www.florus-flourens.org/ecole-mairie/' },
    { y: 1935, s: 6, titre: 'Le clocher s\'effondre', recit: 'Le 19 mars, le clocher de Flourens s\'écroule. Un nouveau clocher est inauguré le 20 juin 1937.', src: 'Association Florus, page sur l\'église de Flourens', url: 'https://www.florus-flourens.org/eglise-saint-martin/' },
  ] },
  // Sainte-Foy-de-Peyrolières
  '31481': { L: [
    { y: 1255, s: 0, titre: 'Un accord entre un moine et un comte', recit: 'L\'abbé de Conques et Alphonse de Poitiers, comte de Toulouse, se partagent Sainte-Foy par un accord.', src: 'Commune de Sainte-Foy-de-Peyrolières, page d\'histoire', url: 'https://sainte-foy-de-peyrolieres.fr/loisirs-culture/decouvrir-la-ville/histoire/' },
    { y: 1326, s: 0, titre: 'Un maître d\'école', recit: 'Un texte parle d\'un maître d\'école à Sainte-Foy. C\'est un homme d\'Église.', src: 'Commune de Sainte-Foy-de-Peyrolières, page d\'histoire', url: 'https://sainte-foy-de-peyrolieres.fr/loisirs-culture/decouvrir-la-ville/histoire/' },
    { y: 1577, s: 0, titre: 'Le village pillé', recit: 'Pendant les guerres de Religion, des protestants pillent Sainte-Foy.', src: 'Commune de Sainte-Foy-de-Peyrolières, page d\'histoire', url: 'https://sainte-foy-de-peyrolieres.fr/loisirs-culture/decouvrir-la-ville/histoire/' },
    { y: 1900, s: 6, titre: 'Le train arrive', recit: 'Une ligne de train relie Toulouse à Sainte-Foy-de-Peyrolières.', src: 'Commune de Sainte-Foy-de-Peyrolières, page d\'histoire', url: 'https://sainte-foy-de-peyrolieres.fr/loisirs-culture/decouvrir-la-ville/histoire/' },
  ] },
  // Lacroix-Falgarde
  '31259': { L: [
    { y: 1568, s: 0, titre: 'Le marchand de pastel', recit: 'François Delpuech, qui vend du pastel, une plante pour teindre en bleu, achète la seigneurie de Falgarde.', src: 'Commune de Lacroix-Falgarde, page sur le château', url: 'https://www.lacroixfalgarde.fr/le-chateau' },
    { y: 1574, s: 0, titre: 'Le château commencé', recit: 'Le 24 janvier, François Delpuech fait commencer le château de Falgarde. Raymond de Vaulx et Raymond Huffernec dirigent les travaux.', src: 'Commune de Lacroix-Falgarde, page sur le château', url: 'https://www.lacroixfalgarde.fr/le-chateau' },
    { y: 1580, s: 0, titre: 'On habite le château', recit: 'En août, le nouveau château de Falgarde a son toit. On démolit l\'ancien.', src: 'Commune de Lacroix-Falgarde, page sur le château', url: 'https://www.lacroixfalgarde.fr/le-chateau' },
  ] },
  // Montaigut-sur-Save
  '31356': { L: [
    { y: 1568, s: 0, titre: 'La chapelle détruite', recit: 'Pendant les guerres de Religion, des protestants de Montauban détruisent la chapelle Notre-Dame d\'Alet.', src: 'Ministère de la Culture, notice sur la chapelle Notre-Dame d\'Alet', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094384' },
    { y: 1674, s: 0, titre: 'La chapelle rebâtie', recit: 'Les seigneurs de Montaigut font rebâtir la chapelle Notre-Dame d\'Alet.', src: 'Ministère de la Culture, notice sur la chapelle Notre-Dame d\'Alet', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094384' },
    { y: 1795, s: 10, titre: 'La chapelle vendue', recit: 'Pendant la Révolution, la chapelle Notre-Dame d\'Alet est vendue à des particuliers.', src: 'Ministère de la Culture, notice sur la chapelle Notre-Dame d\'Alet', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094384' },
  ] },
  // Bagnères-de-Luchon
  '31042': { L: [
    { y: 1759, s: 10, titre: 'La route de Luchon', recit: 'L\'intendant Antoine Mégret d\'Étigny, qui dirige la région pour le roi, fait commencer la route de Montréjeau à Luchon.', src: 'Escòla Gaston Febus, article sur Luchon', url: 'https://escolagastonfebus.com/economie/luchon-reine-des-pyrenees/' },
    { y: 1763, s: 10, titre: 'Le duc de Richelieu aux bains', recit: 'Le duc de Richelieu vient se soigner aux bains de Luchon. Il y revient en 1769 avec des gens de la Cour : c\'est la mode.', src: 'Escòla Gaston Febus, article sur Luchon', url: 'https://escolagastonfebus.com/economie/luchon-reine-des-pyrenees/' },
    { y: 1841, s: 10, titre: 'Les thermes brûlent', recit: 'Un incendie détruit les thermes de Luchon. L\'architecte Edmond Chambert construit ceux d\'aujourd\'hui.', src: 'Escòla Gaston Febus, article sur Luchon', url: 'https://escolagastonfebus.com/economie/luchon-reine-des-pyrenees/' },
    { y: 1873, s: 6, titre: 'Le train arrive', recit: 'Le 17 juin, le premier train arrive à Luchon.', src: 'Escòla Gaston Febus, article sur Luchon', url: 'https://escolagastonfebus.com/economie/luchon-reine-des-pyrenees/' },
    { y: 1880, s: 6, titre: 'Le casino', recit: 'Le casino de Luchon est terminé, sur les plans de l\'architecte Castex.', src: 'Ministère de la Culture, notice sur le casino de Luchon', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000035' },
    { y: 1910, s: 6, titre: 'Le Tour de France', recit: 'Le Tour de France fait étape à Luchon pour la première fois.', src: 'Escòla Gaston Febus, article sur Luchon', url: 'https://escolagastonfebus.com/economie/luchon-reine-des-pyrenees/' },
    { y: 1912, s: 6, titre: 'Le train de Superbagnères', recit: 'Un petit train à crémaillère monte de Luchon à Superbagnères. Il s\'arrête en 1965.', src: 'Escòla Gaston Febus, article sur Luchon', url: 'https://escolagastonfebus.com/economie/luchon-reine-des-pyrenees/' },
  ] },
  // Saint-Hilaire
  '31486': { L: [
    { y: 1442, s: 0, titre: 'L\'abbaye brûlée', recit: 'Des routiers, des soldats sans maître, pillent et brûlent l\'abbaye de Saint-Hilaire.', src: 'Commune de Saint-Hilaire, page Historique', url: 'https://www.mairie-sthilaire31.fr/historique/' },
    { y: 1865, s: 6, titre: 'L\'école des filles', recit: 'On construit une école pour les filles, à gauche de l\'église de Saint-Hilaire.', src: 'Commune de Saint-Hilaire, page Historique', url: 'https://www.mairie-sthilaire31.fr/historique/' },
    { y: 1878, s: 6, titre: 'L\'école des garçons', recit: 'On construit une école pour les garçons, à droite de l\'église de Saint-Hilaire.', src: 'Commune de Saint-Hilaire, page Historique', url: 'https://www.mairie-sthilaire31.fr/historique/' },
  ] },
  // Garidech
  '31212': { L: [
    { y: 1134, s: 0, titre: 'Garidech apparaît', recit: 'Le 20 septembre, Pierre et Raymond Aguassa donnent une part de leurs droits aux Hospitaliers, des moines soldats. C\'est la plus ancienne trace connue de Garidech.', src: 'Commune de Garidech, page d\'histoire', url: 'https://www.mairie-garidech.com/infos-pratiques/histoire-de-garidech/' },
    { y: 1534, s: 0, titre: 'L\'église de Garidech', recit: 'On travaille à l\'église Saint-Jean-Baptiste de Garidech. Elle dépend des Hospitaliers.', src: 'Ministère de la Culture, notice sur l\'église de Garidech', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094340' },
    { y: 1557, s: 0, titre: 'Le clocher', recit: 'L\'église de Garidech reçoit son clocher de trois étages.', src: 'Ministère de la Culture, notice sur l\'église de Garidech', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094340' },
  ] },
  // Saint-Paul-sur-Save
  '31507': { L: [
    { y: 1373, s: 0, titre: 'Une famille de seigneurs', recit: 'Les seigneurs du village prennent le nom de Saint-Paul de Bonneval. Certains seront juges au parlement de Toulouse.', src: 'Cirkwi, page sur l\'église de Saint-Paul-sur-Save', url: 'https://www.cirkwi.com/fr/point-interet/373582-eglise-saint-paul' },
    { y: 1840, s: 10, titre: 'Le château', recit: 'On construit le château en face de l\'église de Saint-Paul-sur-Save. Ses tours ont des toits d\'ardoise.', src: 'Commune de Saint-Paul-sur-Save, page sur le village', url: 'https://mairie-saintpaulsursave.fr/fr/ma-commune/accueil.html' },
  ] },
  // Labastide-Saint-Sernin
  '31252': { L: [
    { y: 1244, s: 0, titre: 'La première église', recit: 'On bâtit la première église de Labastide-Saint-Sernin.', src: 'Paroisse d\'Aucamville et Saint-Loup-Cammas, page sur les églises', url: 'https://www.paroisse-aucamville-st-loup-cammas.fr/site/eglises/' },
    { y: 1570, s: 0, titre: 'L\'église brûlée', recit: 'Le 22 janvier, pendant les guerres de Religion, l\'armée protestante brûle l\'église de Labastide-Saint-Sernin.', src: 'Paroisse d\'Aucamville et Saint-Loup-Cammas, page sur les églises', url: 'https://www.paroisse-aucamville-st-loup-cammas.fr/site/eglises/' },
    { y: 1695, s: 0, titre: 'Cinquante-deux foyers', recit: 'Le roi crée un nouvel impôt. À Labastide-Saint-Sernin, la liste compte 52 foyers.', src: 'Amis des archives de la Haute-Garonne, Labastide-Saint-Sernin', url: 'https://www.2a31.net/pb_numerisees/pb_84_txt.pdf' },
  ] },
  // Mons
  '31355': { L: [
    { y: 1577, s: 0, titre: 'L\'église rebâtie', recit: 'L\'église de Mons avait brûlé pendant les guerres de Religion. Le cardinal d\'Armagnac la fait reconstruire. Elle brûle encore en 1591.', src: 'Commune de Mons, page Histoire et patrimoine', url: 'https://mairie-mons.com/le-village/histoire-et-patrimoine/' },
    { y: 1792, s: 10, titre: 'Le premier maire', recit: 'Joseph Bru devient le premier maire de Mons.', src: 'Commune de Mons, page Histoire et patrimoine', url: 'https://mairie-mons.com/le-village/histoire-et-patrimoine/' },
    { y: 1878, s: 6, titre: 'Le clocher', recit: 'L\'église de Mons reçoit le clocher que l\'on voit aujourd\'hui.', src: 'Commune de Mons, page Histoire et patrimoine', url: 'https://mairie-mons.com/le-village/histoire-et-patrimoine/' },
    { y: 1937, s: 6, titre: 'Le dernier moulin', recit: 'Le dernier moulin à vent de Mons s\'arrête. On le démolit en 1946.', src: 'Commune de Mons, page Histoire et patrimoine', url: 'https://mairie-mons.com/le-village/histoire-et-patrimoine/' },
  ] },
  // Le Fousseret
  '31193': { L: [
    { y: 1530, s: 0, titre: 'La vieille halle', recit: 'Un registre des terres du Fousseret parle de la halle du village.', src: 'Office de tourisme Cœur de Garonne, circuit du Fousseret', url: 'https://tourismecoeurdegaronne.com/wp-content/uploads/2026/03/Circuit-Le-Fousseret.pdf' },
    { y: 1742, s: 10, titre: 'La naissance de l\'abbé Sicard', recit: 'Le 19 septembre, Roch-Ambroise Sicard naît au Fousseret. Il consacrera sa vie à l\'école des enfants sourds.', src: 'Office de tourisme Cœur de Garonne, circuit du Fousseret', url: 'https://tourismecoeurdegaronne.com/wp-content/uploads/2026/03/Circuit-Le-Fousseret.pdf' },
    { y: 1855, s: 10, titre: 'Un nouveau clocher', recit: 'L\'architecte Esquié construit un nouveau clocher pour l\'église du Fousseret.', src: 'Ministère de la Culture, notice sur l\'église du Fousseret', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000056' },
  ] },
  // Saint-Clar-de-Rivière
  '31475': { L: [
    { y: 1116, s: 0, titre: 'Une terre protégée par des croix', recit: 'Vers cette année-là, des seigneurs donnent à des moines soldats une terre marquée par des croix. Un village protégé par l\'Église y naît.', src: 'Amis des archives de la Haute-Garonne, histoire de Saint-Clar', url: 'https://www.2a31.net/pb_numerisees/pb_8_txt.pdf' },
    { y: 1248, s: 0, titre: 'Le château donné', recit: 'Le 18 février, Dona Sarrasina laisse le château de Saint-Clar aux Hospitaliers, des moines soldats.', src: 'Amis des archives de la Haute-Garonne, histoire de Saint-Clar', url: 'https://www.2a31.net/pb_numerisees/pb_8_txt.pdf' },
    { y: 1254, s: 0, titre: 'Les droits des habitants', recit: 'Le 9 janvier, les Hospitaliers donnent à Saint-Clar une charte qui fixe les droits des habitants.', src: 'Amis des archives de la Haute-Garonne, histoire de Saint-Clar', url: 'https://www.2a31.net/pb_numerisees/pb_8_txt.pdf' },
  ] },
  // Villeneuve-lès-Bouloc
  '31587': { L: [
    { y: 1596, s: 0, titre: 'Une église détruite', recit: 'Pendant les guerres de Religion, des protestants détruisent l\'église Saint-Cristal, à Villeneuve.', src: 'Commune de Villeneuve-lès-Bouloc, page d\'histoire', url: 'https://www.villeneuvelesbouloc.fr/fr/rb/1475333/histoire-du-village-13' },
    { y: 1816, s: 10, titre: 'Villeneuve et Bouloc réunis', recit: 'Le 18 juin, le roi Louis XVIII réunit Villeneuve à Bouloc. Les deux communes se séparent de nouveau en 1821.', src: 'Commune de Villeneuve-lès-Bouloc, page d\'histoire', url: 'https://www.villeneuvelesbouloc.fr/fr/rb/1475333/histoire-du-village-13' },
    { y: 1844, s: 10, titre: 'L\'école', recit: 'Le 8 février, Villeneuve-lès-Bouloc crée sa première école communale.', src: 'Commune de Villeneuve-lès-Bouloc, page d\'histoire', url: 'https://www.villeneuvelesbouloc.fr/fr/rb/1475333/histoire-du-village-13' },
  ] },
  // Villeneuve-de-Rivière
  '31585': { L: [
    { y: 1285, s: 0, titre: 'La charte de Villeneuve', recit: 'Le comte de Foix, Roger Bernard, donne une charte à la bastide de Villeneuve. Elle fixe les droits des habitants.', src: 'Commune de Villeneuve-de-Rivière, page d\'histoire', url: 'https://www.villeneuvederiviere.fr/page/histoire' },
    { y: 1333, s: 0, titre: 'Un nouveau seigneur', recit: 'Gaston de Foix cède Villeneuve à Arnaud d\'Espagne.', src: 'Commune de Villeneuve-de-Rivière, page d\'histoire', url: 'https://www.villeneuvederiviere.fr/page/histoire' },
    { y: 1761, s: 10, titre: 'Un marchand devient seigneur', recit: 'Le marchand Jean Estrémé achète la seigneurie de Villeneuve. Son fils Michel fera un procès à la commune.', src: 'Commune de Villeneuve-de-Rivière, page d\'histoire', url: 'https://www.villeneuvederiviere.fr/page/histoire' },
  ] },
  // Villaudric
  '31581': { L: [
    { y: 1776, s: 10, titre: 'Le château Caze', recit: 'Antoine Caze crée le domaine du château Caze, à Villaudric.', src: 'Commune de Villaudric, la balade au fil du temps', url: 'https://villaudric.fr/wp-content/uploads/2021/05/La_Balade_au_Fil_du_Temps_bd.pdf' },
    { y: 1791, s: 10, titre: 'Les Arcades', recit: 'Les marchés et les foires de Villaudric se tiennent maintenant sous les Arcades.', src: 'Commune de Villaudric, la balade au fil du temps', url: 'https://villaudric.fr/wp-content/uploads/2021/05/La_Balade_au_Fil_du_Temps_bd.pdf' },
    { y: 1912, s: 6, titre: 'Le Tortillard', recit: 'La gare de Villaudric ouvre. Un petit train, le Tortillard, y passe jusqu\'en 1937.', src: 'Commune de Villaudric, la balade au fil du temps', url: 'https://villaudric.fr/wp-content/uploads/2021/05/La_Balade_au_Fil_du_Temps_bd.pdf' },
    { y: 1947, s: 6, titre: 'La cave coopérative', recit: 'Le 14 décembre, les vignerons de Villaudric décident de créer une cave ensemble.', src: 'Commune de Villaudric, la balade au fil du temps', url: 'https://villaudric.fr/wp-content/uploads/2021/05/La_Balade_au_Fil_du_Temps_bd.pdf' },
  ] },
  // Belberaud
  '31057': { L: [
    { y: 1190, s: 0, titre: 'L\'église aux moines', recit: 'L\'église de Belberaud est rattachée à la Daurade, un prieuré de moines de Toulouse.', src: 'Commune de Belberaud, Sur les traces de Belberaud', url: 'https://belberaud.fr/app/uploads/sites/11/2024/04/Sur-les-traces-de-Belberaud-1.pdf' },
    { y: 1313, s: 0, titre: 'Belberaud apparaît', recit: 'Un texte utilise le nom de Belberaud. C\'est sa plus ancienne trace connue.', src: 'Commune de Belberaud, Sur les traces de Belberaud', url: 'https://belberaud.fr/app/uploads/sites/11/2024/04/Sur-les-traces-de-Belberaud-1.pdf' },
    { y: 1596, s: 0, titre: 'L\'église relevée', recit: 'L\'église Saint-Jean-Baptiste de Belberaud, ruinée par les guerres de Religion, est relevée.', src: 'Ministère de la Culture, notice sur l\'église de Belberaud', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094288' },
    { y: 1790, s: 10, titre: 'Le premier maire', recit: 'Jean-Louis Dumasbon devient le premier maire de Belberaud.', src: 'Commune de Belberaud, Sur les traces de Belberaud', url: 'https://belberaud.fr/app/uploads/sites/11/2024/04/Sur-les-traces-de-Belberaud-1.pdf' },
  ] },
  // Lamasquère
  '31269': { L: [
    { y: 1717, s: 10, titre: 'Une femme poète', recit: 'Marie-Claire Précille de Catellan, qui vit au château de Lamasquère, gagne un grand prix de poésie aux Jeux floraux de Toulouse.', src: 'Commune de Lamasquère, dossier patrimoine 2026', url: 'https://www.lamasquere.fr/media/data/paragraphes_documents/documents/file-172_3.pdf' },
    { y: 1843, s: 10, titre: 'Le château vendu', recit: 'La famille de Catellan vend le château de Lamasquère à Charles Gèze.', src: 'Commune de Lamasquère, dossier patrimoine 2026', url: 'https://www.lamasquere.fr/media/data/paragraphes_documents/documents/file-172_3.pdf' },
    { y: 2018, s: 5, titre: 'Le château brûle', recit: 'Les 21 et 22 juillet, un incendie ravage le château de Lamasquère.', src: 'Commune de Lamasquère, dossier patrimoine 2026', url: 'https://www.lamasquere.fr/media/data/paragraphes_documents/documents/file-172_3.pdf' },
    { y: 2022, s: 5, titre: 'Le château à la commune', recit: 'En avril, la commune de Lamasquère achète le château et son parc.', src: 'Commune de Lamasquère, dossier patrimoine 2026', url: 'https://www.lamasquere.fr/media/data/paragraphes_documents/documents/file-172_3.pdf' },
  ] },
  // Salies-du-Salat
  '31523': { L: [
    { y: 1769, s: 10, titre: 'La naissance de Compans', recit: 'Jean-Dominique Compans naît à Salies. Il deviendra général de Napoléon.', src: 'Commune de Salies-du-Salat, page d\'histoire', url: 'https://www.mairie-salies-salat.fr/culture-loisirs-animations/histoire/' },
    { y: 1907, s: 6, titre: 'La mairie', recit: 'La commune de Salies achète l\'hôtel Lasvignes pour en faire sa mairie.', src: 'Commune de Salies-du-Salat, page d\'histoire', url: 'https://www.mairie-salies-salat.fr/culture-loisirs-animations/histoire/' },
    { y: 1923, s: 6, titre: 'Les thermes', recit: 'L\'architecte Joseph Thillet construit les bains d\'eau salée de Salies.', src: 'Commune de Salies-du-Salat, page d\'histoire', url: 'https://www.mairie-salies-salat.fr/culture-loisirs-animations/histoire/' },
    { y: 1964, s: 6, titre: 'La nouvelle église', recit: 'On construit la nouvelle église de Salies, sur les plans de l\'architecte Vago.', src: 'Commune de Salies-du-Salat, page d\'histoire', url: 'https://www.mairie-salies-salat.fr/culture-loisirs-animations/histoire/' },
  ] },
  // Boulogne-sur-Gesse
  '31080': { L: [
    { y: 1283, s: 0, titre: 'La bastide de Boulogne', recit: 'Un abbé de l\'abbaye de Nizors fonde la bastide de Boulogne, une ville neuve aux rues tracées d\'avance.', src: 'Ministère de la Culture, notice sur l\'église de Boulogne', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094294' },
    { y: 1869, s: 6, titre: 'La halle et la mairie', recit: 'L\'architecte Achille Ambialet construit à Boulogne un bâtiment qui réunit la halle, la mairie et la justice.', src: 'Ministère de la Culture, notice sur la halle de Boulogne', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000063' },
  ] },
  // Beaumont-sur-Lèze
  '31052': { L: [
    { y: 1722, s: 10, titre: 'Le château en ruine', recit: 'Le 7 septembre, Antoine de Vignolles fait la liste de ses biens. Le château de Beaumont est alors en ruine.', src: 'Commune de Beaumont-sur-Lèze, page Beaumont, son histoire', url: 'https://beaumont-sur-leze.net/vie-culturelle/beaumont-son-histoire/' },
    { y: 1876, s: 6, titre: 'Une nouvelle église', recit: 'Le 28 mars, on bénit la première pierre de la nouvelle église de Beaumont. Elle ouvre au culte en 1884.', src: 'Commune de Beaumont-sur-Lèze, page Beaumont, son histoire', url: 'https://beaumont-sur-leze.net/vie-culturelle/beaumont-son-histoire/' },
    { y: 1921, s: 6, titre: 'Beaumont-sur-Lèze', recit: 'En juin, le nom de Beaumont-sur-Lèze devient officiel.', src: 'Commune de Beaumont-sur-Lèze, page Beaumont, son histoire', url: 'https://beaumont-sur-leze.net/vie-culturelle/beaumont-son-histoire/' },
  ] },
  // Auzielle
  '31036': { L: [
    { y: 1213, s: 0, titre: 'Auzielle apparaît', recit: 'Un texte en latin cite Auzielle sous son ancien nom, Osvilla.', src: 'Commune d\'Auzielle, page d\'histoire', url: 'https://www.auzielle.fr/auzielle-mon-village/histoire-d%C3%A9mographie-statistiques/' },
    { y: 1226, s: 0, titre: 'Un centre de pouvoir', recit: 'Auzielle devient le centre d\'une châtellenie, un petit territoire dirigé au nom du comte de Toulouse.', src: 'Commune d\'Auzielle, page d\'histoire', url: 'https://www.auzielle.fr/auzielle-mon-village/histoire-d%C3%A9mographie-statistiques/' },
    { y: 1272, s: 0, titre: 'L\'église dans un livre', recit: 'Un livre cite l\'église d\'Auzielle. C\'est sa plus ancienne trace connue.', src: 'Commune d\'Auzielle, page d\'histoire', url: 'https://www.auzielle.fr/auzielle-mon-village/histoire-d%C3%A9mographie-statistiques/' },
    { y: 1527, s: 0, titre: 'Le clocher à refaire', recit: 'On signe un contrat pour reconstruire le clocher de l\'église d\'Auzielle.', src: 'Paroisse Notre-Dame d\'Autan, page sur Auzielle', url: 'https://www.notredamedautan.fr/eglises/auzielle' },
  ] },
  // L'Isle-en-Dodon
  '31239': { L: [
    { y: 1307, s: 0, titre: 'L\'église fortifiée', recit: 'Le comte de Comminges fait sans doute bâtir l\'église Saint-Adrien de L\'Isle-en-Dodon, pour son château.', src: 'Ministère de la Culture, notice sur l\'église de L\'Isle-en-Dodon', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094354' },
    { y: 1854, s: 10, titre: 'La mairie', recit: 'La mairie de L\'Isle-en-Dodon est terminée, après deux ans de travaux.', src: 'Commune de L\'Isle-en-Dodon, page Patrimoine et histoire', url: 'https://www.lisleendodon.com/vie-culturelle/tourisme/patrimoine-et-histoire/' },
    { y: 1888, s: 6, titre: 'L\'usine électrique', recit: 'Une petite usine électrique s\'installe à L\'Isle-en-Dodon, sur le canal de la Save. Elle marche jusqu\'en 1946.', src: 'Commune de L\'Isle-en-Dodon, page Patrimoine et histoire', url: 'https://www.lisleendodon.com/vie-culturelle/tourisme/patrimoine-et-histoire/' },
    { y: 1897, s: 6, titre: 'Le pont emporté', recit: 'La Save en crue emporte le vieux pont à trois arches de L\'Isle-en-Dodon. Un nouveau pont est construit en 1901.', src: 'Commune de L\'Isle-en-Dodon, page Patrimoine et histoire', url: 'https://www.lisleendodon.com/vie-culturelle/tourisme/patrimoine-et-histoire/' },
  ] },
  // Lasserre-Pradère
  '31277': { L: [
    { y: 1264, s: 0, titre: 'L\'église Saint-Martin', recit: 'On bâtit une nouvelle église Saint-Martin à Lasserre, près du cimetière.', src: 'Commune de Lasserre-Pradère, historique de l\'église', url: 'https://mairie-lasserrepradere.fr/fr/decouvrir-lasserre/historique-du-village-2.html' },
    { y: 1541, s: 0, titre: 'L\'église d\'aujourd\'hui', recit: 'Le 13 août, l\'église de Lasserre est terminée et bénie, après sept ans de travaux.', src: 'Commune de Lasserre-Pradère, historique de l\'église', url: 'https://mairie-lasserrepradere.fr/fr/decouvrir-lasserre/historique-du-village-2.html' },
    { y: 1679, s: 0, titre: 'La vieille église s\'effondre', recit: 'L\'ancienne église Saint-Martin de Lasserre s\'écroule.', src: 'Commune de Lasserre-Pradère, historique de l\'église', url: 'https://mairie-lasserrepradere.fr/fr/decouvrir-lasserre/historique-du-village-2.html' },
  ] },
  // Lauzerville
  '31284': { L: [
    { y: 1337, s: 0, titre: 'Lauzerville apparaît', recit: 'Un texte cite Lauzerville. C\'est sa plus ancienne trace connue.', src: 'Commune de Lauzerville, page d\'histoire', url: 'https://www.mairie-lauzerville.fr/fr/la-commune-2/un-peu-d-histoire.html' },
    { y: 1570, s: 0, titre: 'L\'église brûlée', recit: 'Pendant les guerres de Religion, des protestants brûlent l\'église Saint-Michel de Lauzerville. Les habitants la reconstruisent.', src: 'Commune de Lauzerville, page d\'histoire', url: 'https://www.mairie-lauzerville.fr/fr/la-commune-2/un-peu-d-histoire.html' },
    { y: 1790, s: 10, titre: 'Le premier maire', recit: 'Le 5 mars, le premier conseil de Lauzerville se réunit. Le maire est monsieur de Laforcade.', src: 'Commune de Lauzerville, page d\'histoire', url: 'https://www.mairie-lauzerville.fr/fr/la-commune-2/un-peu-d-histoire.html' },
    { y: 2006, s: 5, titre: 'La statue sous la terre', recit: 'On trouve par hasard une statue enterrée à Lauzerville. Elle date du 16e siècle et montre Marie, Jésus et sainte Anne.', src: 'Commune de Lauzerville, page d\'histoire', url: 'https://www.mairie-lauzerville.fr/fr/la-commune-2/un-peu-d-histoire.html' },
  ] },
  // Avignonet-Lauragais
  '31037': { L: [
    { y: 1355, s: 0, titre: 'Avignonet brûlé', recit: 'Pendant la guerre de Cent Ans, l\'armée anglaise du Prince Noir brûle Avignonet.', src: 'Ministère de la Culture, notice sur la tour d\'Avignonet', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094274' },
    { y: 1356, s: 0, titre: 'Les murs relevés', recit: 'On relève les murs d\'Avignonet. Une petite tour est encore debout.', src: 'Ministère de la Culture, notice sur la tour d\'Avignonet', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094274' },
  ] },
  // Vacquiers
  '31563': { L: [
    { y: 1701, s: 10, titre: 'Trois moulins à vent', recit: 'Un texte montre que Vacquiers a trois moulins à vent.', src: 'Commune de Vacquiers, page d\'histoire', url: 'https://mairievacquiers.sitego.fr/histoire.html' },
    { y: 1790, s: 10, titre: 'Le premier maire', recit: 'Le 13 février, Vacquiers a son premier maire, Bertrand Debax.', src: 'Commune de Vacquiers, page d\'histoire', url: 'https://mairievacquiers.sitego.fr/histoire.html' },
    { y: 1841, s: 10, titre: 'L\'école', recit: 'Vacquiers crée son école communale.', src: 'Commune de Vacquiers, page d\'histoire', url: 'https://mairievacquiers.sitego.fr/histoire.html' },
    { y: 1892, s: 6, titre: 'Le clocher s\'effondre', recit: 'Le 3 juin, un ouragan fait tomber le clocher de Vacquiers sur l\'église. Un nouveau clocher est inauguré à Noël 1906.', src: 'Commune de Vacquiers, page d\'histoire', url: 'https://mairievacquiers.sitego.fr/histoire.html' },
  ] },
  // Deyme
  '31161': { L: [
    { y: 1734, s: 10, titre: 'Un ruisseau sous le canal', recit: 'On commence l\'aqueduc de la Joncasse, à Deyme. Il fait passer deux ruisseaux sous le canal du Midi.', src: 'Ministère de la Culture, notice sur l\'aqueduc de la Joncasse', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000023' },
    { y: 1814, s: 10, titre: 'Le pont détruit', recit: 'Après la bataille de Toulouse du 10 avril, l\'armée du maréchal Soult détruit le pont de Deyme, sur le canal du Midi.', src: 'Ministère de la Culture, notice sur le pont de Deyme', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000024' },
    { y: 1821, s: 10, titre: 'Le pont réparé', recit: 'Le pont de Deyme, sur le canal du Midi, est réparé.', src: 'Ministère de la Culture, notice sur le pont de Deyme', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000024' },
  ] },
  // Launac
  '31281': { L: [
    { y: 1229, s: 0, titre: 'Le château démoli', recit: 'La croisade contre les cathares se termine par un traité de paix. Les défenses du château de Launac sont démolies.', src: 'Ministère de la Culture, notice sur le château de Launac', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094366' },
    { y: 1362, s: 0, titre: 'La bataille de Launac', recit: 'Le 5 décembre, Gaston Fébus, comte de Foix, bat les Armagnacs à Launac. Il fait beaucoup de prisonniers et les échange contre de l\'argent.', src: 'Château de Mauvezin, page sur Gaston Fébus', url: 'https://www.chateaudemauvezin.fr/en/castle-history/gaston-febus-the-sun-count' },
  ] },
  // Gaillac-Toulza
  '31206': { L: [
    { y: 1270, s: 0, titre: 'La bastide de Gaillac', recit: 'Bernard de Bosco, abbé de Calers, et Alphonse de Poitiers, comte de Toulouse, s\'accordent pour fonder la bastide de Gaillac, une ville neuve.', src: 'Mémoire de 1865 sur la fondation de Gaillac-Toulza', url: 'https://www.gaillac-toulza.com/gaillac-toulza/fondation-gaillac-toulza' },
    { y: 1277, s: 0, titre: 'Le comte de Foix réclame Gaillac', recit: 'Le comte de Foix demande qu\'on lui rende la bastide de Gaillac.', src: 'Mémoire de 1865 sur la fondation de Gaillac-Toulza', url: 'https://www.gaillac-toulza.com/gaillac-toulza/fondation-gaillac-toulza' },
    { y: 1290, s: 0, titre: 'La dispute de Calers', recit: 'Le roi envoie des sergents garder les biens de l\'abbaye de Calers. Le comte de Foix, Roger-Bernard, les fait maltraiter.', src: 'Mémoire de 1865 sur la fondation de Gaillac-Toulza', url: 'https://www.gaillac-toulza.com/gaillac-toulza/fondation-gaillac-toulza' },
  ] },
  // Gardouch
  '31210': { L: [
    { y: 1612, s: 0, titre: 'Le château aux quatre tours', recit: 'Louis Giscard de Varagne a un château à quatre tours à Gardouch.', src: 'Couleur Lauragais, n° 37, 2001, Gardouch', url: 'https://www.couleur-lauragais.fr/pages/journaux/2001/cl37/village.htm' },
    { y: 1688, s: 0, titre: 'L\'Hers sous le canal', recit: 'Jean Barrière et Pierre Berquière commencent un grand aqueduc à Gardouch, voulu par Vauban. La rivière Hers passe sous le canal du Midi.', src: 'Ministère de la Culture, notice sur l\'aqueduc des Voûtes', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000025' },
  ] },
  // Mauzac
  '31334': { L: [
    { y: 1262, s: 0, titre: 'Les droits des habitants', recit: 'Le seigneur Guilhem Hunaud de Lanta donne une charte aux habitants de Mauzac. Elle fixe leurs droits.', src: 'Commune de Mauzac, page d\'histoire', url: 'https://www.mairie-mauzac.fr/notre-village/histoire-patrimoine/l-histoire-de-mauzac.html' },
    { y: 1487, s: 0, titre: 'Le bac', recit: 'Un bateau, le bac, fait passer la Garonne aux gens de Mauzac.', src: 'Commune de Mauzac, page d\'histoire', url: 'https://www.mairie-mauzac.fr/notre-village/histoire-patrimoine/l-histoire-de-mauzac.html' },
    { y: 1865, s: 6, titre: 'La halle et la mairie', recit: 'Sylvain de Saint-Geniès fait construire la halle-mairie de Mauzac.', src: 'Commune de Mauzac, page d\'histoire', url: 'https://www.mairie-mauzac.fr/notre-village/histoire-patrimoine/l-histoire-de-mauzac.html' },
    { y: 1875, s: 6, titre: 'La grande inondation', recit: 'La Garonne en crue emporte le moulin de Mauzac et deux arches du pont que l\'on construit.', src: 'Commune de Mauzac, page d\'histoire', url: 'https://www.mairie-mauzac.fr/notre-village/histoire-patrimoine/l-histoire-de-mauzac.html' },
  ] },
  // Aigrefeuille
  '31003': { L: [
    { y: 1342, s: 0, titre: 'Un seigneur juge', recit: 'Guillaume Hunaud de Lanta reçoit le droit de juger les petites affaires à Aigrefeuille.', src: 'Commune d\'Aigrefeuille, page d\'histoire', url: 'https://aigrefeuille31.fr/aigrefeuille/histoire-du-village/' },
    { y: 1438, s: 0, titre: 'Les consuls', recit: 'Aigrefeuille a maintenant des consuls, des habitants qui gèrent le village.', src: 'Commune d\'Aigrefeuille, page d\'histoire', url: 'https://aigrefeuille31.fr/aigrefeuille/histoire-du-village/' },
    { y: 1610, s: 0, titre: 'Un avocat achète Aigrefeuille', recit: 'Pierre de Caumels, avocat à Toulouse, achète la seigneurie d\'Aigrefeuille.', src: 'Commune d\'Aigrefeuille, page d\'histoire', url: 'https://aigrefeuille31.fr/aigrefeuille/histoire-du-village/' },
    { y: 1990, s: 5, titre: 'L\'école rouvre', recit: 'En septembre, l\'école d\'Aigrefeuille rouvre, onze ans après sa fermeture. Le ministre Lionel Jospin vient l\'inaugurer le 8 octobre.', src: 'Commune d\'Aigrefeuille, page d\'histoire', url: 'https://aigrefeuille31.fr/aigrefeuille/histoire-du-village/' },
  ] },
  // Labarthe-Rivière
  '31247': { L: [
    { y: 1744, s: 10, titre: 'Le registre du village', recit: 'Le 8 janvier, l\'assemblée des habitants de Labarthe commence un registre pour noter ses décisions.', src: 'Commune de Labarthe-Rivière, page d\'histoire', url: 'https://www.labarthe-riviere.fr/decouvrir/son-histoire/' },
    { y: 1785, s: 10, titre: 'La naissance de Dominique Pourtau', recit: 'Le 10 février, Dominique Pourtau naît à Labarthe-Rivière. Devenu soldat, il se battra en Argentine avec le général San Martín.', src: 'Commune de Labarthe-Rivière, page d\'histoire', url: 'https://www.labarthe-riviere.fr/decouvrir/son-histoire/' },
    { y: 1893, s: 6, titre: 'La pierre aux petits creux', recit: 'On découvre à Labarthe-Rivière une pierre très ancienne, creusée de petits trous ronds par les hommes.', src: 'Commune de Labarthe-Rivière, page d\'histoire', url: 'https://www.labarthe-riviere.fr/decouvrir/son-histoire/' },
  ] },
  // Labastide-Beauvoir
  '31249': { L: [
    { y: 1720, s: 10, titre: 'Le château réparé', recit: 'Le château de Labastide-Beauvoir, longtemps en ruine, est réparé. Les travaux avaient commencé en 1713.', src: 'Ministère de la Culture, notice sur le château de Labastide-Beauvoir', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094358' },
    { y: 1769, s: 10, titre: 'La tour de l\'horloge', recit: 'Le château de Labastide-Beauvoir a une nouvelle tour, avec une horloge.', src: 'Ministère de la Culture, notice sur le château de Labastide-Beauvoir', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094358' },
  ] },
  // Vieille-Toulouse
  '31575': { L: [
    { y: 1886, s: 6, titre: 'Le récit de l\'instituteur', recit: 'Ernest Méric, instituteur à Vieille-Toulouse, écrit l\'histoire de son village.', src: 'Commune de Vieille-Toulouse, page Notre histoire', url: 'https://www.vieille-toulouse.fr/notre-histoire/' },
    { y: 2007, s: 5, titre: 'Les archéologues', recit: 'Philippe Gardes dirige des fouilles à Vieille-Toulouse. On y étudie Tolosa, la ville gauloise qui se trouvait là avant Toulouse.', src: 'Commune de Vieille-Toulouse, page Notre histoire', url: 'https://www.vieille-toulouse.fr/notre-histoire/' },
    { y: 2024, s: 5, titre: 'Le parcours du patrimoine', recit: 'Le 12 novembre, Vieille-Toulouse ouvre un parcours pour découvrir son passé à pied.', src: 'Commune de Vieille-Toulouse, page Notre histoire', url: 'https://www.vieille-toulouse.fr/notre-histoire/' },
  ] },
  // La Magdelaine-sur-Tarn
  '31311': { L: [
    { y: 1776, s: 10, titre: 'L\'église change de place', recit: 'L\'église de La Magdelaine était au bord du Tarn, dans un lieu trop humide. On la reconstruit plus loin. Les travaux finissent en 1785.', src: 'Haute-Garonne Tourisme, page sur l\'église de La Magdelaine', url: 'https://www.hautegaronnetourisme.com/activites/eglise-sainte-marie-madeleine-2/' },
    { y: 1882, s: 6, titre: 'La Magdelaine devient commune', recit: 'La Magdelaine se sépare de Villemur et devient une commune.', src: 'Amis des archives de la Haute-Garonne, histoire des communes, par Jean Le Pottier', url: 'https://www.2a31.net/pb_numerisees/pb_151_txt.pdf' },
    { y: 1897, s: 6, titre: 'Le plafond de l\'église', recit: 'L\'architecte Robert décore l\'église de La Magdelaine d\'un nouveau plafond.', src: 'Haute-Garonne Tourisme, page sur l\'église de La Magdelaine', url: 'https://www.hautegaronnetourisme.com/activites/eglise-sainte-marie-madeleine-2/' },
  ] },
  // Pin-Balma
  '31418': { L: [
    { y: 1218, s: 0, titre: 'Un cadeau à l\'évêque', recit: 'Simon de Montfort, chef de la croisade, donne à l\'évêque Foulques le domaine d\'Ayguevives. Il est aujourd\'hui à Pin-Balma.', src: 'Commune de Pin-Balma, page Histoire et patrimoine', url: 'https://www.mairie-pin-balma.fr/histoire-patrimoine' },
    { y: 1791, s: 10, titre: 'Aufréry rejoint Pin-Balma', recit: 'Le 25 février, le château d\'Aufréry est rattaché à la commune de Pin-Balma.', src: 'Commune de Pin-Balma, page Histoire et patrimoine', url: 'https://www.mairie-pin-balma.fr/histoire-patrimoine' },
    { y: 1862, s: 6, titre: 'Le château du maréchal', recit: 'Le maréchal Niel fait construire le château d\'Aufréry que l\'on voit aujourd\'hui.', src: 'Commune de Pin-Balma, page Histoire et patrimoine', url: 'https://www.mairie-pin-balma.fr/histoire-patrimoine' },
    { y: 1931, s: 6, titre: 'La porte retrouvée', recit: 'En réparant l\'église de Pin-Balma, on retrouve une porte du 12e siècle.', src: 'Commune de Pin-Balma, page Histoire et patrimoine', url: 'https://www.mairie-pin-balma.fr/histoire-patrimoine' },
  ] },
  // Beaupuy
  '31053': { L: [
    { y: 1648, s: 0, titre: 'Le château féodal', recit: 'Un registre des terres cite le château de Beaupuy. Pierre-Paul Riquet, le créateur du canal du Midi, en a été propriétaire.', src: 'Commune de Beaupuy, page d\'histoire', url: 'https://www.ville-beaupuy.fr/histoire/' },
    { y: 1865, s: 6, titre: 'Une nouvelle église', recit: 'On construit l\'église Saint-Michel de Beaupuy, sur les plans de l\'architecte Esquié.', src: 'Commune de Beaupuy, page d\'histoire', url: 'https://www.ville-beaupuy.fr/histoire/' },
    { y: 1870, s: 6, titre: 'L\'église inaugurée', recit: 'Le 8 mai, l\'église Saint-Michel de Beaupuy est inaugurée.', src: 'Commune de Beaupuy, page d\'histoire', url: 'https://www.ville-beaupuy.fr/histoire/' },
  ] },
  // Saint-Félix-Lauragais
  '31478': { L: [
    { y: 1318, s: 0, titre: 'Les chanoines de Saint-Félix', recit: 'Une lettre du pape installe à Saint-Félix un groupe de prêtres, les chanoines. On bâtit ensuite l\'église.', src: 'Ministère de la Culture, notice sur l\'église de Saint-Félix', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094455' },
    { y: 1873, s: 6, titre: 'La naissance de Déodat de Séverac', recit: 'Le musicien Déodat de Séverac naît à Saint-Félix. Sa maison est toujours là.', src: 'Ministère de la Culture, notice sur la maison de Déodat de Séverac', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094672' },
  ] },
  // Paulhac
  '31407': { L: [
    { y: 960, s: 0, titre: 'Paulhac apparaît', recit: 'L\'évêque de Toulouse, Hugues, cite Paulhac dans son testament. C\'est sa plus ancienne trace connue.', src: 'Commune de Paulhac, 2 000 ans d\'histoire', url: 'https://paulhac.fr/wp-content/uploads/2021/11/2000-ans-histoire-paulhac.pdf' },
    { y: 1204, s: 0, titre: 'Une femme cathare', recit: 'Cortèse Tondut devient parfaite à Paulhac. Les parfaits sont les religieux des cathares, des chrétiens que l\'Église combat.', src: 'Commune de Paulhac, 2 000 ans d\'histoire', url: 'https://paulhac.fr/wp-content/uploads/2021/11/2000-ans-histoire-paulhac.pdf' },
    { y: 1570, s: 0, titre: 'L\'église détruite', recit: 'Pendant les guerres de Religion, des soldats protestants brûlent toute l\'église de Paulhac.', src: 'Commune de Paulhac, 2 000 ans d\'histoire', url: 'https://paulhac.fr/wp-content/uploads/2021/11/2000-ans-histoire-paulhac.pdf' },
    { y: 1775, s: 10, titre: 'L\'horloge', recit: 'Le 1er juin, l\'horloge de Paulhac sonne pour la première fois.', src: 'Commune de Paulhac, 2 000 ans d\'histoire', url: 'https://paulhac.fr/wp-content/uploads/2021/11/2000-ans-histoire-paulhac.pdf' },
  ] },
  // Bonrepos-sur-Aussonnelle
  '31075': { L: [
    { y: 1597, s: 0, titre: 'La cloche', recit: 'Une cloche est fondue pour la vieille église de Bonrepos. Elle sonne la note fa.', src: 'Commune de Bonrepos-sur-Aussonnelle, page sur l\'église', url: 'https://bonrepos-sur-aussonnelle.fr/notre-village/infrastructures/eglise/' },
    { y: 1735, s: 10, titre: 'La maison du curé', recit: 'Vers cette année-là, on construit une maison pour le curé, à côté de l\'église de Bonrepos.', src: 'Commune de Bonrepos-sur-Aussonnelle, page sur l\'église', url: 'https://bonrepos-sur-aussonnelle.fr/notre-village/infrastructures/eglise/' },
    { y: 1891, s: 6, titre: 'Le clocher', recit: 'L\'église de Bonrepos était en mauvais état. On construit ses voûtes et son clocher, avec une place pour trois cloches.', src: 'Commune de Bonrepos-sur-Aussonnelle, page sur l\'église', url: 'https://bonrepos-sur-aussonnelle.fr/notre-village/infrastructures/eglise/' },
    { y: 2021, s: 5, titre: 'Le château à la commune', recit: 'En juillet, la commune de Bonrepos devient propriétaire du château.', src: 'Commune de Bonrepos-sur-Aussonnelle, article sur le château', url: 'https://bonrepos-sur-aussonnelle.fr/scoop-chateau-de-bonrepos-copy/' },
  ] },
  // Saint-Léon
  '31495': { L: [
    { y: 1271, s: 0, titre: 'Le serment au roi', recit: 'Guillaume de Gavarret, seigneur de Saint-Léon et de Caussidières, promet d\'être fidèle au roi.', src: 'Commune de Saint-Léon, page d\'histoire', url: 'https://saintleon31.fr/fr/ma-commune/histoire.html' },
    { y: 1579, s: 0, titre: 'L\'église brûlée', recit: 'Pendant les guerres de Religion, l\'église Saint-Jacques de Saint-Léon est brûlée.', src: 'Commune de Saint-Léon, page d\'histoire', url: 'https://saintleon31.fr/fr/ma-commune/histoire.html' },
    { y: 1794, s: 10, titre: 'Un nom pour la Révolution', recit: 'Pendant la Révolution, Saint-Léon change de nom et devient Mont-la-Hize.', src: 'Commune de Saint-Léon, page d\'histoire', url: 'https://saintleon31.fr/fr/ma-commune/histoire.html' },
  ] },
  // Montjoire
  '31383': { L: [
    { y: 1876, s: 6, titre: 'La chapelle', recit: 'La directrice de l\'école des filles de Montjoire fait construire une chapelle.', src: 'Communauté de communes des Coteaux du Girou, page sur Montjoire', url: 'https://www.cc-coteaux-du-girou.fr/espace-tourisme/une-vue-360-montjoire/' },
    { y: 1892, s: 6, titre: 'La nouvelle église', recit: 'L\'église Saint-Saturnin de Montjoire est terminée, après six ans de travaux.', src: 'Communauté de communes des Coteaux du Girou, page sur Montjoire', url: 'https://www.cc-coteaux-du-girou.fr/espace-tourisme/une-vue-360-montjoire/' },
    { y: 1895, s: 6, titre: 'L\'institut des bains', recit: 'Un institut ouvre à Montjoire pour soigner les gens avec de l\'eau. Il ferme en 1920.', src: 'Communauté de communes des Coteaux du Girou, page sur Montjoire', url: 'https://www.cc-coteaux-du-girou.fr/espace-tourisme/une-vue-360-montjoire/' },
    { y: 2008, s: 5, titre: 'Les silos à grains', recit: 'Des archéologues trouvent à Montjoire de vieux silos, des trous creusés pour garder le grain.', src: 'Communauté de communes des Coteaux du Girou, page sur Montjoire', url: 'https://www.cc-coteaux-du-girou.fr/espace-tourisme/une-vue-360-montjoire/' },
  ] },
  // Aurignac
  '31028': { L: [
    { y: 1852, s: 10, titre: 'L\'abri aux ossements', recit: 'Jean-Baptiste Bonnemaison trouve des os dans un terrier de lapin, près d\'Aurignac. En creusant, il découvre un abri de la Préhistoire.', src: 'Musée de l\'Aurignacien, page sur l\'abri d\'Aurignac', url: 'https://www.musee-aurignacien.com/fr/labri-prehistorique-daurignac' },
    { y: 1860, s: 6, titre: 'Les outils d\'Aurignac', recit: 'Édouard Lartet fouille l\'abri d\'Aurignac. Il trouve des outils en silex et en os, avec des restes de mammouth et d\'ours.', src: 'Musée de l\'Aurignacien, page sur l\'abri d\'Aurignac', url: 'https://www.musee-aurignacien.com/fr/labri-prehistorique-daurignac' },
    { y: 1906, s: 6, titre: 'Un nom pour la Préhistoire', recit: 'Aurignac donne son nom à une époque de la Préhistoire : l\'Aurignacien.', src: 'Musée de l\'Aurignacien, page sur l\'abri d\'Aurignac', url: 'https://www.musee-aurignacien.com/fr/labri-prehistorique-daurignac' },
  ] },
  // Villematier
  '31583': { L: [
    { y: 1073, s: 0, titre: 'L\'église de Villematier', recit: 'Un texte cite l\'église de Villematier. Elle appartient à l\'abbaye de Moissac.', src: 'Commune de Villematier, patrimoine du village', url: 'https://mairie-villematier31.fr/_content/patrimoine-de-mon-village-article.pdf' },
    { y: 1616, s: 0, titre: 'L\'église rebâtie', recit: 'L\'église de Villematier, brûlée pendant les guerres de Religion, est reconstruite.', src: 'Commune de Villematier, patrimoine du village', url: 'https://mairie-villematier31.fr/_content/patrimoine-de-mon-village-article.pdf' },
    { y: 1885, s: 6, titre: 'La crue du ruisseau', recit: 'Le 18 septembre, une forte crue abîme le pont de Villematier. On le reconstruit l\'année suivante.', src: 'Commune de Villematier, patrimoine du village', url: 'https://mairie-villematier31.fr/_content/patrimoine-de-mon-village-article.pdf' },
    { y: 1907, s: 6, titre: 'Villematier devient commune', recit: 'En juillet, Villematier se sépare de Villemur et devient une commune.', src: 'Commune de Villematier, patrimoine du village', url: 'https://mairie-villematier31.fr/_content/patrimoine-de-mon-village-article.pdf' },
  ] },
  // Gourdan-Polignan
  '31224': { L: [
    { y: 1772, s: 10, titre: 'Le pont emporté', recit: 'La Garonne en crue emporte le pont de bois entre Gourdan et Montréjeau. On le reconstruit l\'année suivante.', src: 'Ministère de la Culture, notice sur le pont de Gourdan', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094346' },
    { y: 1787, s: 10, titre: 'Le pont encore détruit', recit: 'Une nouvelle inondation de la Garonne détruit le pont de Gourdan.', src: 'Ministère de la Culture, notice sur le pont de Gourdan', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094346' },
  ] },
  // Thil
  '31553': { L: [
    { y: 1246, s: 0, titre: 'Les droits des habitants', recit: 'Le 1er mai, le seigneur de Thil donne une charte aux habitants. Elle fixe leurs droits pour presque six siècles.', src: 'Histoire et patrimoine en Save et Garonne, page sur l\'église de Thil', url: 'https://chapellesaintorensdethil.blog/2017/04/11/leglise-de-thil/' },
    { y: 1703, s: 10, titre: 'Le clocher s\'effondre', recit: 'Le haut du clocher de Thil tombe et écrase deux chapelles. On le rebâtit pareil.', src: 'Histoire et patrimoine en Save et Garonne, page sur l\'église de Thil', url: 'https://chapellesaintorensdethil.blog/2017/04/11/leglise-de-thil/' },
    { y: 1794, s: 10, titre: 'Le temple de la Raison', recit: 'Pendant la Révolution, l\'église de Thil devient un temple de la Raison. Puis elle ferme pendant des années.', src: 'Histoire et patrimoine en Save et Garonne, page sur l\'église de Thil', url: 'https://chapellesaintorensdethil.blog/2017/04/11/leglise-de-thil/' },
    { y: 1848, s: 10, titre: 'La foudre', recit: 'La foudre fend le haut du clocher de Thil. On le répare.', src: 'Histoire et patrimoine en Save et Garonne, page sur l\'église de Thil', url: 'https://chapellesaintorensdethil.blog/2017/04/11/leglise-de-thil/' },
  ] },
  // Lafitte-Vigordane
  '31261': { L: [
    { y: 1846, s: 10, titre: 'Un écrivain de Lafitte', recit: 'Le 8 janvier, Charles de Rémusat entre à l\'Académie française. Cet écrivain et homme politique a vécu au château de Lafitte avec sa famille.', src: 'Commune de Lafitte-Vigordane, page Mon village', url: 'https://lafitte-vigordane.fr/fr/rb/609806/mon-village' },
    { y: 1875, s: 6, titre: 'La fin de Charles de Rémusat', recit: 'Le 6 juin, Charles de Rémusat meurt. Il avait été ministre des Affaires étrangères. Une allée de Lafitte porte son nom.', src: 'Commune de Lafitte-Vigordane, page Mon village', url: 'https://lafitte-vigordane.fr/fr/rb/609806/mon-village' },
  ] },
  // Donneville
  '31162': { L: [
    { y: 1469, s: 0, titre: 'L\'église de Donneville', recit: 'L\'église Saint-Pierre et Saint-Paul de Donneville est bénie et ouverte au culte.', src: 'Ministère de la Culture, notice sur l\'église de Donneville', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094325' },
    { y: 1844, s: 10, titre: 'Le porche refait', recit: 'On refait le porche de l\'église de Donneville.', src: 'Ministère de la Culture, notice sur l\'église de Donneville', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094325' },
  ] },
  // Mirepoix-sur-Tarn
  '31346': { L: [
    { y: 1271, s: 0, titre: 'Mirepoix apparaît', recit: 'Un texte cite Mirepoix, un lieu fortifié au bord du Tarn. C\'est sa plus ancienne trace connue.', src: 'Commune de Mirepoix-sur-Tarn, page Notre histoire', url: 'https://mirepoixsurtarn.fr/' },
    { y: 1930, s: 6, titre: 'L\'inondation du Tarn', recit: 'Le Tarn en crue emporte le pont de Mirepoix et des maisons du village.', src: 'Commune de Mirepoix-sur-Tarn, page Notre histoire', url: 'https://mirepoixsurtarn.fr/' },
    { y: 1934, s: 6, titre: 'Le foyer communal', recit: 'Le foyer communal de Mirepoix est terminé, après l\'inondation. C\'est la mairie d\'aujourd\'hui.', src: 'Commune de Mirepoix-sur-Tarn, page Notre histoire', url: 'https://mirepoixsurtarn.fr/' },
  ] },
  // Boussens
  '31084': { L: [
    { y: 1915, s: 6, titre: 'L\'usine de chlore', recit: 'Une usine commence à fabriquer du chlore à Boussens. Elle utilise l\'eau salée de Salies-du-Salat.', src: 'Commune de Boussens, histoire industrielle', url: 'https://mairie-boussens.fr/fr/mon-village-2/histoire-industrielle-de-boussens.html' },
    { y: 1941, s: 6, titre: 'L\'usine Sidobre', recit: 'L\'usine chimique Sidobre s\'installe à Boussens.', src: 'Commune de Boussens, histoire industrielle', url: 'https://mairie-boussens.fr/fr/mon-village-2/histoire-industrielle-de-boussens.html' },
    { y: 1949, s: 6, titre: 'Le gaz', recit: 'On construit à Boussens une usine pour traiter le gaz naturel, trouvé près de là, à Saint-Marcet, en 1939.', src: 'Commune de Boussens, histoire industrielle', url: 'https://mairie-boussens.fr/fr/mon-village-2/histoire-industrielle-de-boussens.html' },
    { y: 1983, s: 5, titre: 'Une nouvelle usine', recit: 'L\'usine chimique est fermée depuis quatre ans. L\'entreprise Renix arrive à Boussens pour fabriquer des pièces de voiture.', src: 'Commune de Boussens, histoire industrielle', url: 'https://mairie-boussens.fr/fr/mon-village-2/histoire-industrielle-de-boussens.html' },
  ] },
  // Cadours
  '31098': { L: [
    { y: 1723, s: 10, titre: 'L\'église de Cadours', recit: 'On construit l\'église Notre-Dame de Vie, à Cadours.', src: 'Commune de Cadours, page Histoire et patrimoine', url: 'https://mairie-cadours.fr/fr/presentation-de-la-commune/histoire-1/histoire-1.html' },
    { y: 1833, s: 10, titre: 'La halle', recit: 'La halle de Cadours est terminée. L\'architecte Antoine Cambon avait commencé les travaux en 1825.', src: 'Ministère de la Culture, notice sur la halle de Cadours', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000064' },
    { y: 1903, s: 6, titre: 'Le train arrive', recit: 'Une ligne de train relie Toulouse à Cadours. Jean Cruppi s\'est battu dix ans pour l\'obtenir.', src: 'Commune de Cadours, page Histoire et patrimoine', url: 'https://mairie-cadours.fr/fr/presentation-de-la-commune/histoire-1/histoire-1.html' },
    { y: 1948, s: 6, titre: 'La course de voitures', recit: 'La première course de voitures a lieu sur le circuit de Cadours.', src: 'Commune de Cadours, page Histoire et patrimoine', url: 'https://mairie-cadours.fr/fr/presentation-de-la-commune/histoire-1/histoire-1.html' },
    { y: 1950, s: 6, titre: 'La mort de Raymond Sommer', recit: 'Le 2 septembre, le pilote Raymond Sommer se tue sur le circuit de Cadours. Le champion Fangio inaugure sa stèle l\'année suivante.', src: 'Commune de Cadours, page Histoire et patrimoine', url: 'https://mairie-cadours.fr/fr/presentation-de-la-commune/histoire-1/histoire-1.html' },
  ] },
  // Bourg-Saint-Bernard
  '31082': { L: [
    { y: 1606, s: 0, titre: 'Le clocher', recit: 'On construit le haut du clocher de Bourg-Saint-Bernard, à huit côtés.', src: 'Ministère de la Culture, notice sur l\'église de Bourg-Saint-Bernard', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094295' },
    { y: 1794, s: 10, titre: 'Le clocher abîmé', recit: 'Pendant la Révolution, on démolit une partie de la flèche du clocher de Bourg-Saint-Bernard.', src: 'Ministère de la Culture, notice sur l\'église de Bourg-Saint-Bernard', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094295' },
  ] },
  // Vigoulet-Auzil
  '31578': { L: [
    { y: 1783, s: 10, titre: 'L\'argent pour les pauvres', recit: 'Vers cette année-là, Suzanne de Sers laisse de l\'argent pour aider chaque année les pauvres de Vigoulet.', src: 'Commune de Vigoulet-Auzil, page d\'histoire', url: 'https://mairie-vigoulet-auzil.fr/ma-commune/vigoulet-auzil/histoire-de-la-commune/' },
    { y: 1812, s: 10, titre: 'L\'Empereur tranche', recit: 'Le 12 septembre, en pleine guerre de Russie, Napoléon signe une décision sur l\'argent de Suzanne de Sers. Elle donne raison à Vigoulet.', src: 'Commune de Vigoulet-Auzil, page d\'histoire', url: 'https://mairie-vigoulet-auzil.fr/ma-commune/vigoulet-auzil/histoire-de-la-commune/' },
    { y: 1842, s: 10, titre: 'Vigoulet et Auzil réunis', recit: 'Les communes de Vigoulet et d\'Auzil n\'en font plus qu\'une.', src: 'Commune de Vigoulet-Auzil, page d\'histoire', url: 'https://mairie-vigoulet-auzil.fr/ma-commune/vigoulet-auzil/histoire-de-la-commune/' },
    { y: 1963, s: 6, titre: 'L\'église restaurée', recit: 'On restaure l\'église de Vigoulet. Les travaux font apparaître des parties anciennes.', src: 'Commune de Vigoulet-Auzil, page d\'histoire', url: 'https://mairie-vigoulet-auzil.fr/ma-commune/vigoulet-auzil/histoire-de-la-commune/' },
  ] },
  // Aureville
  '31025': { L: [
    { y: 1564, s: 0, titre: 'Un château en dot', recit: 'Marie d\'Ysalguier épouse Jacques de Rochechouart. Il reçoit le château et les terres d\'Aureville.', src: 'Commune d\'Aureville, page Histoire et patrimoine', url: 'https://www.aureville.fr/le-village/histoire-et-patrimoine' },
    { y: 1876, s: 6, titre: 'La statue de la Vierge', recit: 'Aureville inaugure une statue de Notre-Dame de Lourdes.', src: 'Commune d\'Aureville, page Histoire et patrimoine', url: 'https://www.aureville.fr/le-village/histoire-et-patrimoine' },
    { y: 1879, s: 6, titre: 'L\'école', recit: 'L\'école d\'Aureville est construite. Elle sert encore aujourd\'hui.', src: 'Commune d\'Aureville, page Histoire et patrimoine', url: 'https://www.aureville.fr/le-village/histoire-et-patrimoine' },
    { y: 1988, s: 5, titre: 'L\'église rouvre', recit: 'L\'église d\'Aureville rouvre. Une corniche s\'était écroulée à Noël 1984.', src: 'Commune d\'Aureville, page Histoire et patrimoine', url: 'https://www.aureville.fr/le-village/histoire-et-patrimoine' },
  ] },
  // Landorthe
  '31270': { L: [
    { y: 1139, s: 0, titre: 'Les troupeaux des moines', recit: 'Le seigneur Raymond Guilhem laisse les moines de Bonnefont mener leurs troupeaux dans les bois de Landorthe.', src: 'Commune de Landorthe, page d\'histoire', url: 'https://mairie-landorthe.fr/fr/decouvrir-landorthe/histoire.html' },
    { y: 1543, s: 0, titre: 'Un nouveau seigneur', recit: 'Gaston de Latour rachète au roi la seigneurie de Landorthe.', src: 'Commune de Landorthe, page d\'histoire', url: 'https://mairie-landorthe.fr/fr/decouvrir-landorthe/histoire.html' },
    { y: 1773, s: 10, titre: 'La route royale', recit: 'On construit la route royale à Landorthe. De nouveaux habitants viennent défricher les terres.', src: 'Commune de Landorthe, page d\'histoire', url: 'https://mairie-landorthe.fr/fr/decouvrir-landorthe/histoire.html' },
    { y: 1936, s: 6, titre: 'L\'orage détruit l\'église', recit: 'Une nuit d\'orage détruit presque toute l\'église de Landorthe. On garde le clocher et le portail, et on rebâtit le reste en béton.', src: 'Commune de Landorthe, page d\'histoire', url: 'https://mairie-landorthe.fr/fr/decouvrir-landorthe/histoire.html' },
  ] },
  // Pechbusque
  '31411': { L: [
    { y: 1222, s: 0, titre: 'Pechbusque apparaît', recit: 'Un texte cite Pechbusque sous son ancien nom, Padio Buscano.', src: 'Commune de Pechbusque, page d\'histoire', url: 'https://pechbusque.fr/fr/decouvrir-le-village/histoire-du-village.html' },
    { y: 1646, s: 0, titre: 'La foudre', recit: 'La foudre abat le clocher de la vieille église Saint-Sernin, à Pechbusque.', src: 'Commune de Pechbusque, page d\'histoire', url: 'https://pechbusque.fr/fr/decouvrir-le-village/histoire-du-village.html' },
    { y: 1886, s: 6, titre: 'Le récit de l\'instituteur', recit: 'L\'instituteur de Pechbusque décrit le village. Il compte 144 habitants et 45 foyers.', src: 'Commune de Pechbusque, page d\'histoire', url: 'https://pechbusque.fr/fr/decouvrir-le-village/histoire-du-village.html' },
  ] },
  // Montesquieu-Lauragais
  '31374': { L: [
    { y: 1688, s: 0, titre: 'Un ruisseau sous le canal', recit: 'Dominique Gillade bâtit un aqueduc à Négra, à Montesquieu. Il fait passer une rivière sous le canal du Midi.', src: 'Ministère de la Culture, notice sur l\'aqueduc de Négra', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000027' },
    { y: 1750, s: 10, titre: 'La halte de Négra', recit: 'Cette date est écrite sur le portail d\'une grange, à l\'écluse de Négra. Les voyageurs du canal s\'y arrêtaient pour manger.', src: 'Ministère de la Culture, notice sur l\'écluse de Négra', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000028' },
  ] },
  // Saint-Martory
  '31503': { L: [
    { y: 1136, s: 0, titre: 'L\'abbaye de Bonnefont', recit: 'L\'abbaye de Bonnefont est fondée, près de Saint-Martory. Les comtes de Comminges y seront enterrés.', src: 'Ministère de la Culture, notice sur la façade de Bonnefont à Saint-Martory', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094466' },
    { y: 1568, s: 0, titre: 'Le pont détruit', recit: 'Pendant les guerres de Religion, les consuls de Saint-Martory détruisent le pont pour arrêter les protestants.', src: 'Commune de Saint-Martory, visite guidée du village', url: 'https://www.commune-saintmartory.fr/visite-guidee-du-village/' },
    { y: 1724, s: 10, titre: 'Le nouveau pont', recit: 'On commence à construire un pont à trois arches sur la Garonne, à Saint-Martory.', src: 'Commune de Saint-Martory, visite guidée du village', url: 'https://www.commune-saintmartory.fr/visite-guidee-du-village/' },
    { y: 1877, s: 6, titre: 'Le canal', recit: 'Le canal de Saint-Martory est terminé, après onze ans de travaux. Il prend son eau dans la Garonne.', src: 'Commune de Saint-Martory, visite guidée du village', url: 'https://www.commune-saintmartory.fr/visite-guidee-du-village/' },
    { y: 1897, s: 6, titre: 'La naissance de Norbert Casteret', recit: 'Norbert Casteret naît à Saint-Martory. Il deviendra un grand explorateur de grottes.', src: 'Commune de Saint-Martory, visite guidée du village', url: 'https://www.commune-saintmartory.fr/visite-guidee-du-village/' },
  ] },
  // Grépiac
  '31233': { L: [
    { y: 1684, s: 0, titre: 'L\'orage et les malheurs', recit: 'En octobre, un orage de grêle et sept décès frappent les terres de Grépiac.', src: 'Amis des archives de la Haute-Garonne, une tutelle à Grépiac au temps de Louis XIV', url: 'https://www.2a31.net/pb_numerisees/pb_56_txt.pdf' },
    { y: 1687, s: 0, titre: 'Les revenus aux enchères', recit: 'Le 6 juillet, on loue aux enchères les revenus du seigneur de Grépiac. Le notaire Jean-Baptiste Trilhou les prend pour 1 600 livres.', src: 'Amis des archives de la Haute-Garonne, une tutelle à Grépiac au temps de Louis XIV', url: 'https://www.2a31.net/pb_numerisees/pb_56_txt.pdf' },
  ] },
  // Poucharramet
  '31435': { L: [
    { y: 1112, s: 0, titre: 'Les Hospitaliers à Poucharramet', recit: 'Les Hospitaliers, des moines soldats, deviennent seigneurs d\'une partie de Poucharramet.', src: 'Ministère de la Culture, notice sur l\'église de Poucharramet', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094430' },
    { y: 1252, s: 0, titre: 'L\'église fortifiée', recit: 'Cette date est gravée en haut de la voûte de l\'église de Poucharramet, bâtie comme une forteresse.', src: 'Ministère de la Culture, notice sur l\'église de Poucharramet', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094430' },
  ] },
  // Auriac-sur-Vendinelle
  '31026': { L: [
    { y: 1071, s: 0, titre: 'Le château vendu', recit: 'Raimond, comte de Barcelone, achète le château d\'Auriac.', src: 'Commune d\'Auriac-sur-Vendinelle, page Notre histoire', url: 'https://www.auriac-sur-vendinelle.com/notre-histoire/' },
    { y: 1568, s: 0, titre: 'L\'église brûlée', recit: 'Le 8 septembre, pendant les guerres de Religion, l\'armée des Princes, des chefs protestants, brûle l\'église d\'Auriac.', src: 'Commune d\'Auriac-sur-Vendinelle, page Notre histoire', url: 'https://www.auriac-sur-vendinelle.com/notre-histoire/' },
    { y: 1591, s: 0, titre: 'Auriac pillé', recit: 'Les soldats du duc de Joyeuse, un chef catholique, pillent et brûlent Auriac.', src: 'Commune d\'Auriac-sur-Vendinelle, page Notre histoire', url: 'https://www.auriac-sur-vendinelle.com/notre-histoire/' },
    { y: 1857, s: 10, titre: 'L\'orgue', recit: 'L\'église d\'Auriac reçoit son premier orgue, fabriqué à Toulouse.', src: 'Commune d\'Auriac-sur-Vendinelle, page Notre histoire', url: 'https://www.auriac-sur-vendinelle.com/notre-histoire/' },
  ] },
  // Fourquevaux
  '31192': { L: [
    { y: 1794, s: 10, titre: 'La dame de Fourquevaux arrêtée', recit: 'Le 8 février, pendant la Révolution, Marie-Angélique de Fourquevaux est arrêtée. On vend ses biens, puis elle est libérée en novembre.', src: 'Amis des archives de la Haute-Garonne, l\'affaire de Fourquevaux', url: 'https://www.2a31.net/pb_numerisees/pb_123_txt.pdf' },
    { y: 1821, s: 10, titre: 'Un long procès', recit: 'Le 10 août, le tribunal donne raison aux héritiers de Marie-Angélique de Fourquevaux. Le procès durait depuis la Révolution.', src: 'Amis des archives de la Haute-Garonne, l\'affaire de Fourquevaux', url: 'https://www.2a31.net/pb_numerisees/pb_123_txt.pdf' },
  ] },
  // Mane
  '31315': { L: [
    { y: 1844, s: 10, titre: 'Le pont', recit: 'On construit à Mane un pont à quatre arches sur la rivière Arbas.', src: 'Communauté de communes Cagire Garonne Salat, page sur Mane', url: 'https://cagiregaronnesalat.fr/communes/mane/' },
    { y: 1867, s: 6, titre: 'Les poteries', recit: 'Les Poteries Clarous fabriquent leurs premières briques et leurs premières tuiles à Mane.', src: 'Communauté de communes Cagire Garonne Salat, page sur Mane', url: 'https://cagiregaronnesalat.fr/communes/mane/' },
    { y: 1924, s: 6, titre: 'L\'église terminée', recit: 'L\'église Saint-Barthélemy de Mane est enfin terminée. Les travaux avaient commencé au siècle précédent.', src: 'Communauté de communes Cagire Garonne Salat, page sur Mane', url: 'https://cagiregaronnesalat.fr/communes/mane/' },
    { y: 1947, s: 6, titre: 'La laiterie', recit: 'Une laiterie ouvre à Mane. Jusqu\'à 120 personnes y travaillent. Elle ferme en 1992.', src: 'Communauté de communes Cagire Garonne Salat, page sur Mane', url: 'https://cagiregaronnesalat.fr/communes/mane/' },
  ] },
  // Roquesérière
  '31459': { L: [
    { y: 1595, s: 0, titre: 'L\'église pillée', recit: 'Pendant les guerres de Religion, des hommes venus de Buzet prennent et pillent l\'église de Roquesérière.', src: 'Commune de Roquesérière, page Patrimoine', url: 'https://roqueseriere.fr/fr/la-commune/patrimoine.html' },
    { y: 1724, s: 10, titre: 'La cloche', recit: 'Une cloche de l\'église de Roquesérière date de cette année-là. La Révolution ne l\'a pas fondue.', src: 'Commune de Roquesérière, page Patrimoine', url: 'https://roqueseriere.fr/fr/la-commune/patrimoine.html' },
    { y: 1883, s: 6, titre: 'L\'école', recit: 'On construit l\'école de Roquesérière, avec un logement pour l\'instituteur.', src: 'Commune de Roquesérière, page Patrimoine', url: 'https://roqueseriere.fr/fr/la-commune/patrimoine.html' },
    { y: 1956, s: 6, titre: 'La maison du village', recit: 'Le 27 avril, la commune de Roquesérière achète la grande maison à l\'entrée du village. La mairie s\'y installe en 1959.', src: 'Commune de Roquesérière, page Patrimoine', url: 'https://roqueseriere.fr/fr/la-commune/patrimoine.html' },
  ] },
  // Saint-Pierre-de-Lages
  '31512': { L: [
    { y: 1914, s: 6, titre: 'Les cloches protégées', recit: 'Les cloches de l\'église de Saint-Pierre-de-Lages deviennent monuments historiques. Il faut désormais les protéger.', src: 'Commune de Saint-Pierre-de-Lages, page Son église', url: 'https://saintpierredelages.fr/fr/vie-pratique/mon-village/son-eglise.html' },
    { y: 1978, s: 6, titre: 'L\'église restaurée', recit: 'On restaure l\'église Saint-Barthélemy de Saint-Pierre-de-Lages.', src: 'Commune de Saint-Pierre-de-Lages, page Son église', url: 'https://saintpierredelages.fr/fr/vie-pratique/mon-village/son-eglise.html' },
  ] },
  // Saint-Élix-le-Château
  '31476': { L: [
    { y: 1548, s: 0, titre: 'Le château', recit: 'Le château de Saint-Élix est terminé. L\'architecte Laurent Clary l\'a bâti pour Pierre Potier, un des élus de Toulouse.', src: 'Ministère de la Culture, notice sur le château de Saint-Élix', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094452' },
    { y: 1847, s: 10, titre: 'Les toits refaits', recit: 'On refait le toit de deux tours du château de Saint-Élix. La Révolution les avait abîmées.', src: 'Ministère de la Culture, notice sur le château de Saint-Élix', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094452' },
  ] },
  // Villariès
  '31579': { L: [
    { y: 1559, s: 0, titre: 'La famille De Jean', recit: 'Vers cette année-là, la famille De Jean achète le château de Villariès.', src: 'Ministère de la Culture, notice sur le château de Villariès', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000017' },
    { y: 1570, s: 0, titre: 'Le château détruit', recit: 'Pendant les guerres de Religion, le château fort de Villariès est détruit. La famille De Jean le rebâtit au siècle suivant.', src: 'Ministère de la Culture, notice sur le château de Villariès', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000017' },
  ] },
  // Le Burgaud
  '31093': { L: [
    { y: 1214, s: 0, titre: 'Le Burgaud donné aux moines soldats', recit: 'Le 14 septembre, Bertrand de Cobirac laisse ses terres du Burgaud aux Hospitaliers, des moines soldats.', src: 'Commune du Burgaud, Le Burgaud quelle histoire', url: 'https://mairie-le-burgaud.fr/_content/histoire-article-4.pdf' },
    { y: 1225, s: 0, titre: 'La commanderie', recit: 'Les Hospitaliers créent une commanderie au Burgaud. C\'est un domaine dirigé par un des leurs.', src: 'Commune du Burgaud, Le Burgaud quelle histoire', url: 'https://mairie-le-burgaud.fr/_content/histoire-article-4.pdf' },
    { y: 1522, s: 0, titre: 'L\'église voûtée', recit: 'Honoré de Grâce fait construire la voûte en pierre de l\'église du Burgaud.', src: 'Commune du Burgaud, Le Burgaud quelle histoire', url: 'https://mairie-le-burgaud.fr/_content/histoire-article-4.pdf' },
    { y: 1812, s: 10, titre: 'La pluie de pierres', recit: 'Le 10 avril, vers huit heures du soir, des pierres tombent du ciel sur Le Burgaud. Ce sont des météorites.', src: 'Commune du Burgaud, Le Burgaud quelle histoire', url: 'https://mairie-le-burgaud.fr/_content/histoire-article-4.pdf' },
  ] },
  // Pointis-Inard
  '31427': { L: [
    { y: 1569, s: 0, titre: 'Le village brûle', recit: 'Un incendie frappe Pointis-Inard. Les seigneurs construisent ensuite une nouvelle maison plus bas.', src: 'Monographie de Pointis-Inard, Magali Fuchs et Élisabeth Martin, 2011', url: 'https://side.developpement-durable.gouv.fr/Default/digitalCollection/DigitalCollectionAttachmentDownloadHandler.ashx?parentDocumentId=336937&documentId=633264&skipWatermark=true&skipCopyright=true' },
    { y: 1845, s: 10, titre: 'Le château d\'en haut', recit: 'On construit le château « d\'en haut » à Pointis-Inard.', src: 'Monographie de Pointis-Inard, Magali Fuchs et Élisabeth Martin, 2011', url: 'https://side.developpement-durable.gouv.fr/Default/digitalCollection/DigitalCollectionAttachmentDownloadHandler.ashx?parentDocumentId=336937&documentId=633264&skipWatermark=true&skipCopyright=true' },
    { y: 1875, s: 6, titre: 'La crue du Ger', recit: 'Le Ger, la rivière de Pointis-Inard, déborde. Il emporte des maisons, des usines et la moitié du pont.', src: 'Monographie de Pointis-Inard, Magali Fuchs et Élisabeth Martin, 2011', url: 'https://side.developpement-durable.gouv.fr/Default/digitalCollection/DigitalCollectionAttachmentDownloadHandler.ashx?parentDocumentId=336937&documentId=633264&skipWatermark=true&skipCopyright=true' },
    { y: 1943, s: 6, titre: 'La promenade protégée', recit: 'Le 21 octobre, le pré commun de Pointis-Inard, planté de grands arbres, devient un site protégé.', src: 'Monographie de Pointis-Inard, Magali Fuchs et Élisabeth Martin, 2011', url: 'https://side.developpement-durable.gouv.fr/Default/digitalCollection/DigitalCollectionAttachmentDownloadHandler.ashx?parentDocumentId=336937&documentId=633264&skipWatermark=true&skipCopyright=true' },
  ] },
  // Odars
  '31402': { L: [
    { y: 1389, s: 0, titre: 'Odars apparaît', recit: 'Un texte cite le village sous le nom de Dodars.', src: 'Commune d\'Odars, page Histoire et patrimoine', url: 'https://odars.fr/fr/notre-village/un-peu-d-histoire.html' },
    { y: 1526, s: 0, titre: 'Quatre-vingt-sept foyers', recit: 'On compte 87 foyers à Odars, que l\'on écrit alors Audars.', src: 'Commune d\'Odars, page Histoire et patrimoine', url: 'https://odars.fr/fr/notre-village/un-peu-d-histoire.html' },
    { y: 1830, s: 10, titre: 'Le château de Bergues', recit: 'On construit le château de Bergues, à Odars.', src: 'Commune d\'Odars, page Histoire et patrimoine', url: 'https://odars.fr/fr/notre-village/un-peu-d-histoire.html' },
    { y: 1867, s: 6, titre: 'Une école en cadeau', recit: 'Le 8 mai, dans son testament, Augustin Labouille donne à Odars une école et 8 000 francs.', src: 'Commune d\'Odars, page Histoire et patrimoine', url: 'https://odars.fr/fr/notre-village/un-peu-d-histoire.html' },
  ] },
  // Corronsac
  '31151': { L: [
    { y: 1673, s: 0, titre: 'Les registres', recit: 'Les plus vieux registres de Corronsac commencent cette année-là. On y note les baptêmes, les mariages et les décès.', src: 'Monographie de Corronsac par Julia Delprat, institutrice, 1886', url: 'https://corronsac.fr/_content/monographie-de-l-institutrice-article.pdf' },
    { y: 1865, s: 6, titre: 'L\'école', recit: 'Le 18 octobre, la commune de Corronsac achète une maison pour en faire son école.', src: 'Monographie de Corronsac par Julia Delprat, institutrice, 1886', url: 'https://corronsac.fr/_content/monographie-de-l-institutrice-article.pdf' },
    { y: 1883, s: 6, titre: 'Le clocher', recit: 'Corronsac construit le clocher en briques de son église. Il rappelle celui de Saint-Sernin, à Toulouse.', src: 'Commune de Corronsac, page sur l\'église', url: 'https://corronsac.fr/fr/le-village/l-histoire-du-village/l-eglise.html' },
    { y: 1886, s: 6, titre: 'Le récit de l\'institutrice', recit: 'Julia Delprat, institutrice à Corronsac, écrit l\'histoire de son village.', src: 'Monographie de Corronsac par Julia Delprat, institutrice, 1886', url: 'https://corronsac.fr/_content/monographie-de-l-institutrice-article.pdf' },
  ] },
  // Gratens
  '31229': { L: [
    { y: 1775, s: 10, titre: 'La croix de la Passion', recit: 'On forge une grande croix de fer pour l\'église Saint-Michel de Gratens. Un coq est posé tout en haut.', src: 'Office de tourisme Cœur de Garonne, page sur Gratens', url: 'https://tourismecoeurdegaronne.com/communes/gratens/' },
    { y: 1926, s: 6, titre: 'L\'église protégée', recit: 'Le 18 novembre, l\'église de Gratens devient monument historique. Il faut désormais la protéger.', src: 'Ministère de la Culture, notice sur l\'église de Gratens', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094348' },
  ] },
  // Aspet
  '31020': { L: [
    { y: 1636, s: 0, titre: 'La chapelle brûle', recit: 'Un incendie détruit une partie de la chapelle de Miègecoste, à Aspet.', src: 'Commune d\'Aspet, page Bâtiments et patrimoine', url: 'https://www.mairie-aspet31.fr/fr/decouvrir-la-commune/batiment-et-patrimoine/patrimoine-religieux.html' },
    { y: 1898, s: 6, titre: 'La mairie', recit: 'Aspet construit sa mairie à la place de deux halles. Le maire, Joseph Ruau, deviendra ministre de l\'Agriculture en 1904.', src: 'Commune d\'Aspet, page Bâtiments et patrimoine', url: 'https://www.mairie-aspet31.fr/fr/decouvrir-la-commune/batiment-et-patrimoine/patrimoine-religieux.html' },
    { y: 1906, s: 6, titre: 'Le Faucheur', recit: 'Le 20 octobre, Aspet reçoit une statue d\'Henri Bouchard, Le Faucheur. Elle est fondue pendant la guerre de 39-45.', src: 'Commune d\'Aspet, page Bâtiments et patrimoine', url: 'https://www.mairie-aspet31.fr/fr/decouvrir-la-commune/batiment-et-patrimoine/patrimoine-religieux.html' },
    { y: 2007, s: 5, titre: 'Le retour du Faucheur', recit: 'Aspet fait refaire la statue du Faucheur, fondue pendant la guerre.', src: 'Commune d\'Aspet, page Bâtiments et patrimoine', url: 'https://www.mairie-aspet31.fr/fr/decouvrir-la-commune/batiment-et-patrimoine/patrimoine-religieux.html' },
  ] },
  // Goyrans
  '31227': { L: [
    { y: 1809, s: 10, titre: 'Le général achète Creuse', recit: 'Jean-Marie Ritay, général de Napoléon, achète le château de Creuse, à Goyrans.', src: 'Commune de Goyrans, page Histoire de Goyrans', url: 'https://www.goyrans.fr/category/mon-village/histoire-de-goyrans/' },
    { y: 1853, s: 10, titre: 'Un curé à Goyrans', recit: 'Goyrans a de nouveau un curé qui habite le village.', src: 'Commune de Goyrans, page Histoire de Goyrans', url: 'https://www.goyrans.fr/category/mon-village/histoire-de-goyrans/' },
    { y: 1893, s: 6, titre: 'La fontaine retrouvée', recit: 'En octobre, l\'abbé Viraben fait creuser près de la fontaine Saint-Jean-Baptiste de Goyrans. Il retrouve un vieux bassin.', src: 'Commune de Goyrans, page Histoire de Goyrans', url: 'https://www.goyrans.fr/category/mon-village/histoire-de-goyrans/' },
  ] },
  // Mondavezan
  '31349': { L: [
    { y: 1745, s: 10, titre: 'Une idée pour les champs', recit: 'Vers cette année-là, un paysan de Mondavezan mélange une terre spéciale, la marne, à son champ. Cela marche, et ses voisins font pareil.', src: 'Commune de Mondavezan, page La commune', url: 'https://mondavezan.fr/fr/la-commune.html' },
    { y: 1791, s: 10, titre: 'Le bâtiment de l\'impôt', recit: 'Le 6 mars, pendant la Révolution, on vend le bâtiment où Mondavezan gardait les récoltes dues à l\'Église.', src: 'Commune de Mondavezan, page La commune', url: 'https://mondavezan.fr/fr/la-commune.html' },
  ] },
  // Labarthe-Inard
  '31246': { L: [
    { y: 1761, s: 10, titre: 'Le clocher', recit: 'On construit le clocher en forme de mur de Labarthe-Inard. La date est gravée deux fois sur l\'église.', src: 'Commune de Labarthe-Inard, page Histoire et patrimoine', url: 'https://labarthe-inard.fr/__trashed/histoire-et-patrimoine/' },
    { y: 1838, s: 10, titre: 'La chapelle Saint-Genest', recit: 'On reconstruit la chapelle Saint-Genest, à Labarthe-Inard.', src: 'Commune de Labarthe-Inard, page Histoire et patrimoine', url: 'https://labarthe-inard.fr/__trashed/histoire-et-patrimoine/' },
    { y: 1922, s: 6, titre: 'Le monument de Landowski', recit: 'Labarthe-Inard a un monument aux morts. Il est sculpté par Paul Landowski, l\'auteur du grand Christ de Rio.', src: 'Commune de Labarthe-Inard, page Histoire et patrimoine', url: 'https://labarthe-inard.fr/__trashed/histoire-et-patrimoine/' },
  ] },
  // Valentine
  '31565': { L: [
    { y: 1864, s: 6, titre: 'Une mosaïque romaine', recit: 'Un chercheur nommé Morel creuse à Valentine. Il trouve des bains romains et une mosaïque.', src: 'Site archéologique de Valentine, généralités', url: 'http://valentine.archeo.free.fr/archeo/generalites/page1.php' },
    { y: 1931, s: 6, titre: 'Le canal abîme les ruines', recit: 'En creusant un canal à Valentine, on détruit une partie des ruines romaines. Une grande mosaïque est en partie sauvée.', src: 'Site archéologique de Valentine, généralités', url: 'http://valentine.archeo.free.fr/archeo/generalites/page1.php' },
    { y: 1949, s: 6, titre: 'Les grandes fouilles', recit: 'Le 15 juillet, Georges Fouet commence les fouilles de la grande maison romaine de Valentine. Norbert Casteret en a eu l\'idée.', src: 'Site archéologique de Valentine, généralités', url: 'http://valentine.archeo.free.fr/archeo/generalites/page1.php' },
    { y: 1967, s: 6, titre: 'Le musée', recit: 'Le musée de Valentine ouvre. Il montre ce que les fouilles ont fait découvrir.', src: 'Site archéologique de Valentine, généralités', url: 'http://valentine.archeo.free.fr/archeo/generalites/page1.php' },
  ] },
  // Ondes
  '31403': { L: [
    { y: 1841, s: 10, titre: 'L\'église de Virebent', recit: 'L\'architecte Virebent travaille à l\'église d\'Ondes, payée par des dons.', src: 'Ministère de la Culture, notice sur l\'église d\'Ondes', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094410' },
    { y: 1852, s: 10, titre: 'L\'église agrandie', recit: 'La nouvelle nef de l\'église d\'Ondes est bâtie.', src: 'Ministère de la Culture, notice sur l\'église d\'Ondes', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094410' },
  ] },
  // Gargas
  '31211': { L: [
    { y: 1569, s: 0, titre: 'L\'église brûlée', recit: 'Pendant les guerres de Religion, des protestants pillent l\'église de Gargas. Elle est ensuite brûlée.', src: 'Commune de Gargas, page sur l\'église', url: 'https://mairie-gargas31.fr/fr/vivre-a-gargas/patrimoine/eglise.html' },
    { y: 1645, s: 0, titre: 'La cloche', recit: 'Une cloche de l\'église de Gargas porte cette date. Elle est fendue.', src: 'Commune de Gargas, page sur l\'église', url: 'https://mairie-gargas31.fr/fr/vivre-a-gargas/patrimoine/eglise.html' },
    { y: 1906, s: 6, titre: 'La nouvelle église', recit: 'Le 23 septembre, le père Marie-Antoine bénit la nouvelle église de Gargas.', src: 'Commune de Gargas, page sur l\'église', url: 'https://mairie-gargas31.fr/fr/vivre-a-gargas/patrimoine/eglise.html' },
    { y: 1911, s: 6, titre: 'Mademoiselle Lagasse', recit: 'Mademoiselle Lagasse, 20 ans, devient institutrice à Gargas. Elle y fait la classe pendant 35 ans.', src: 'Commune de Gargas, page d\'histoire', url: 'https://mairie-gargas31.fr/fr/vivre-a-gargas/patrimoine/histoire.html' },
  ] },
  // Menville
  '31338': { L: [
    { y: 1405, s: 0, titre: 'Menville vendu', recit: 'Jean II de l\'Isle vend Menville au duc de Bourbon.', src: 'Histoire et patrimoine en Save et Garonne, page sur Menville', url: 'https://chapellesaintorensdethil.blog/2017/12/05/menville/' },
    { y: 1587, s: 0, titre: 'La peste', recit: 'La peste frappe Menville et ses environs. Elle dure jusqu\'à la fin de 1588.', src: 'Histoire et patrimoine en Save et Garonne, page sur Menville', url: 'https://chapellesaintorensdethil.blog/2017/12/05/menville/' },
    { y: 1689, s: 0, titre: 'Un nouveau seigneur', recit: 'Jean Richard devient seigneur de Menville. Son père est baron de Launac.', src: 'Histoire et patrimoine en Save et Garonne, page sur Menville', url: 'https://chapellesaintorensdethil.blog/2017/12/05/menville/' },
  ] },
  // Le Castéra
  '31120': { L: [
    { y: 1220, s: 0, titre: 'Larmont aux Templiers', recit: 'Les terres de Larmont, au Castéra, sont données aux Templiers, des moines soldats.', src: 'Commune du Castéra, page Histoire et patrimoine', url: 'https://mairie-lecastera31.fr/fr/decouvrir-le-castera/histoire-et-patrimoine.html' },
    { y: 1466, s: 0, titre: 'Un capitaine au Castéra', recit: 'Le roi Louis XI garde Le Castéra. Un capitaine du roi en devient seigneur pour la vie.', src: 'Commune du Castéra, page Histoire et patrimoine', url: 'https://mairie-lecastera31.fr/fr/decouvrir-le-castera/histoire-et-patrimoine.html' },
    { y: 1525, s: 0, titre: 'Le président achète Le Castéra', recit: 'Jacques de Minut, premier président du parlement de Toulouse, achète la seigneurie du Castéra.', src: 'Commune du Castéra, page Histoire et patrimoine', url: 'https://mairie-lecastera31.fr/fr/decouvrir-le-castera/histoire-et-patrimoine.html' },
  ] },
  // Haute-Garonne, lot 3
  // Roquefort-sur-Garonne
  '31457': { L: [
    { y: 1213, s: 0, titre: 'Le château pris', recit: 'Pendant la croisade contre les cathares, des croisés prennent sans doute le château de Roquefort. C\'est peu avant la bataille de Muret.', src: 'Volvestre Patrimoine, page sur Roquefort-sur-Garonne', url: 'http://volvestre-patrimoine.info/717-2/' },
    { y: 1854, s: 10, titre: 'La nouvelle église', recit: 'On prépare les plans d\'une grande église à Roquefort. Elle est bâtie sur les murs de l\'ancienne.', src: 'Volvestre Patrimoine, page sur Roquefort-sur-Garonne', url: 'http://volvestre-patrimoine.info/717-2/' },
  ] },
  // Lavalette
  '31285': { L: [
    { y: 1597, s: 0, titre: 'La visite du cardinal', recit: 'Le cardinal de Joyeuse visite l\'église Saint-Laurent de Lavalette. Il y voit plusieurs chapelles.', src: 'Ministère de la Culture, notice sur un tableau de l\'église de Lavalette', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002603' },
    { y: 1867, s: 6, titre: 'La vieille Vierge de Lavalette', recit: 'Le vicomte de Juillac-Vignolles décrit une statue de la Vierge, à Lavalette. Il pense qu\'elle a cinq ou six cents ans.', src: 'Ministère de la Culture, notice sur la Vierge de Lavalette', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002612' },
  ] },
  // Saiguède
  '31466': { L: [
    { y: 1283, s: 0, titre: 'La naissance de Saiguède', recit: 'Le village de Saiguède est fondé, au temps du roi Philippe III.', src: 'Commune de Saiguède, historique du village', url: 'https://mairiedesaiguede.fr/fr/acceuil-1-2/historique-du-village.html' },
    { y: 1792, s: 10, titre: 'La dernière dame de Saiguède', recit: 'Claire Lecompte, qui dirigeait la seigneurie de Saiguède, laisse la place au premier maire élu.', src: 'Commune de Saiguède, historique du village', url: 'https://mairiedesaiguede.fr/fr/acceuil-1-2/historique-du-village.html' },
  ] },
  // Bondigoux
  '31073': { L: [
    { y: 1810, s: 10, titre: 'Le moulin du Souhet', recit: 'Vers cette année-là, on construit un moulin sur le ruisseau du Souhet, à Bondigoux. Il tourne jusqu\'en 1935.', src: 'Commune de Bondigoux, page Patrimoine', url: 'https://bondigoux.fr/patrimoine/' },
    { y: 1869, s: 6, titre: 'Bondigoux devient commune', recit: 'Bondigoux devient une commune à part entière.', src: 'Amis des archives de la Haute-Garonne, histoire des communes, par Jean Le Pottier', url: 'https://www.2a31.net/pb_numerisees/pb_151_txt.pdf' },
    { y: 1875, s: 6, titre: 'L\'église agrandie', recit: 'La nef et le chœur de l\'église de Bondigoux sont terminés. Le clocher suit en 1899.', src: 'Commune de Bondigoux, page Patrimoine', url: 'https://bondigoux.fr/patrimoine/' },
    { y: 1988, s: 5, titre: 'L\'arbre de la Liberté', recit: 'Le sculpteur Yves Lagarde taille l\'orme de Bondigoux, l\'arbre de la Liberté.', src: 'Commune de Bondigoux, page Patrimoine', url: 'https://bondigoux.fr/patrimoine/' },
  ] },
  // Palaminy
  '31406': { L: [
    { y: 1260, s: 0, titre: 'La bastide', recit: 'Vers cette année-là, Alphonse de Poitiers, frère du roi Saint Louis, fait bâtir à Palaminy une ville neuve entourée de murs.', src: 'Commune de Palaminy, page d\'histoire', url: 'https://palaminy.fr/histoire-de-palaminy/' },
    { y: 1499, s: 0, titre: 'Le château pris de force', recit: 'Paul de Fontaine s\'empare du château de Palaminy.', src: 'Commune de Palaminy, page d\'histoire', url: 'https://palaminy.fr/histoire-de-palaminy/' },
    { y: 1691, s: 0, titre: 'Un bateau pour passer la Garonne', recit: 'Les consuls de Palaminy, qui gèrent le village, créent un passage en bateau sur la Garonne.', src: 'Commune de Palaminy, page d\'histoire', url: 'https://palaminy.fr/histoire-de-palaminy/' },
    { y: 1727, s: 10, titre: 'Un seigneur à Toulouse', recit: 'Samuel Eimar, seigneur de Palaminy, devient capitoul. Les capitouls dirigent la ville de Toulouse.', src: 'Commune de Palaminy, page d\'histoire', url: 'https://palaminy.fr/histoire-de-palaminy/' },
  ] },
  // Montbrun-Lauragais
  '31366': { L: [
    { y: 1680, s: 0, titre: 'Le moulin à vent', recit: 'Cette date est gravée sur le moulin à vent de Montbrun, au-dessus d\'une de ses deux portes.', src: 'Ministère de la Culture, notice sur le moulin de Montbrun', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094387' },
    { y: 1950, s: 6, titre: 'Le moulin repart', recit: 'Le charpentier Raymond Pastre a réparé le moulin de Montbrun. Marius Hébrard le fait tourner de nouveau.', src: 'Ministère de la Culture, notice sur le moulin de Montbrun', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094387' },
    { y: 2000, s: 5, titre: 'Le moulin restauré', recit: 'La commune de Montbrun fait restaurer son moulin à vent. Elle l\'avait acheté en 1991.', src: 'Ministère de la Culture, notice sur le moulin de Montbrun', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094387' },
  ] },
  // Peyssies
  '31416': { L: [
    { y: 1301, s: 0, titre: 'La bastide', recit: 'Le 15 janvier, l\'abbé des Feuillants fonde la bastide de Peyssies, une ville neuve.', src: 'Lettre des amis des archives de la Haute-Garonne, n° 101', url: 'https://www.2a31.net/lettres/Lettre_101.pdf' },
    { y: 1791, s: 10, titre: 'Les terres de l\'abbaye vendues', recit: 'Pendant la Révolution, on vend les terres de l\'abbaye des Feuillants. Celles de Peyssies en font partie.', src: 'Lettre des amis des archives de la Haute-Garonne, n° 101', url: 'https://www.2a31.net/lettres/Lettre_101.pdf' },
  ] },
  // Miramont-de-Comminges
  '31344': { L: [
    { y: 1748, s: 10, titre: 'Le roi fait réparer le pont', recit: 'Le 27 février, le roi ordonne de réparer le pont de bois de Miramont. Pierre Laffrance fait les travaux.', src: 'Commune de Miramont-de-Comminges, page Histoire et patrimoine', url: 'https://www.miramont-de-comminges.fr/histoire-et-patrimoine/' },
    { y: 1772, s: 10, titre: 'La crue emporte le pont', recit: 'La Garonne en crue détruit le pont de Miramont. Pendant douze ans, on traverse en barque ou à pied dans l\'eau.', src: 'Commune de Miramont-de-Comminges, page Histoire et patrimoine', url: 'https://www.miramont-de-comminges.fr/histoire-et-patrimoine/' },
    { y: 1886, s: 6, titre: 'Le pont d\'aujourd\'hui', recit: 'On commence à construire à Miramont le pont que l\'on voit encore.', src: 'Commune de Miramont-de-Comminges, page Histoire et patrimoine', url: 'https://www.miramont-de-comminges.fr/histoire-et-patrimoine/' },
    { y: 1906, s: 6, titre: 'Le petit train', recit: 'Un tunnel ouvre à Miramont pour le petit train d\'Aspet à Saint-Gaudens. Il sert une trentaine d\'années.', src: 'Commune de Miramont-de-Comminges, page Histoire et patrimoine', url: 'https://www.miramont-de-comminges.fr/histoire-et-patrimoine/' },
  ] },
  // Labastide-Clermont
  '31250': { L: [
    { y: 1144, s: 0, titre: 'L\'abbaye des Feuillants', recit: 'Des moines fondent l\'abbaye des Feuillants, à Labastide.', src: 'Commune de Labastide-Clermont, présentation', url: 'https://www.mairie-labastide-clermont.fr/presentation-de-la-commune/' },
    { y: 1300, s: 0, titre: 'La bastide', recit: 'Vers cette année-là, Bernard IV, comte de Comminges, fonde la bastide de Labastide, une ville neuve.', src: 'Commune de Labastide-Clermont, présentation', url: 'https://www.mairie-labastide-clermont.fr/presentation-de-la-commune/' },
    { y: 1577, s: 0, titre: 'Un nouvel ordre de moines', recit: 'Jean de la Barrière change les règles de l\'abbaye des Feuillants, à Labastide. Un nouvel ordre de moines naît ici.', src: 'Commune de Labastide-Clermont, présentation', url: 'https://www.mairie-labastide-clermont.fr/presentation-de-la-commune/' },
    { y: 1794, s: 10, titre: 'Un nouveau nom', recit: 'Pendant la Révolution, Labastide-des-Feuillants devient Labastide-Clermont.', src: 'Commune de Labastide-Clermont, présentation', url: 'https://www.mairie-labastide-clermont.fr/presentation-de-la-commune/' },
  ] },
  // Sauveterre-de-Comminges
  '31535': { L: [
    { y: 1766, s: 10, titre: 'L\'église de Barry', recit: 'On embellit l\'église du hameau de Barry, à Sauveterre. Les prêtres de Saint-Bertrand paient une partie des travaux.', src: 'Ministère de la Culture, notice sur l\'autel de l\'église de Barry', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002031' },
    { y: 1936, s: 6, titre: 'Un nom plus long', recit: 'Sauveterre devient Sauveterre-de-Comminges, pour ne plus être confondu avec d\'autres villages.', src: 'Pyrénées 31, page sur Sauveterre-de-Comminges', url: 'https://www.pyrenees31.com/communes/sauveterre-de-comminges' },
  ] },
  // Beauchalot
  '31050': { L: [
    { y: 1324, s: 0, titre: 'La bastide', recit: 'Le 8 mars, l\'abbé de Bonnefont et un envoyé du roi, Raoul Chaillot, fondent la bastide de Beauchalot, une ville neuve.', src: 'Monographie de Beauchalot, Magali Fuchs et Élisabeth Martin, 2011', url: 'https://side.developpement-durable.gouv.fr/Default/digitalCollection/DigitalCollectionAttachmentDownloadHandler.ashx?parentDocumentId=339699&documentId=635272&skipWatermark=true&skipCopyright=true' },
    { y: 1329, s: 0, titre: 'Les droits des habitants', recit: 'Beauchalot reçoit une charte. Elle fixe les droits des habitants.', src: 'Monographie de Beauchalot, Magali Fuchs et Élisabeth Martin, 2011', url: 'https://side.developpement-durable.gouv.fr/Default/digitalCollection/DigitalCollectionAttachmentDownloadHandler.ashx?parentDocumentId=339699&documentId=635272&skipWatermark=true&skipCopyright=true' },
    { y: 1894, s: 6, titre: 'L\'horloge', recit: 'On installe une horloge tout en haut du clocher de Beauchalot.', src: 'Monographie de Beauchalot, Magali Fuchs et Élisabeth Martin, 2011', url: 'https://side.developpement-durable.gouv.fr/Default/digitalCollection/DigitalCollectionAttachmentDownloadHandler.ashx?parentDocumentId=339699&documentId=635272&skipWatermark=true&skipCopyright=true' },
    { y: 1946, s: 6, titre: 'Un site protégé', recit: 'Le 10 janvier, le site de l\'église de Beauchalot et de sa grosse tour est classé.', src: 'Monographie de Beauchalot, Magali Fuchs et Élisabeth Martin, 2011', url: 'https://side.developpement-durable.gouv.fr/Default/digitalCollection/DigitalCollectionAttachmentDownloadHandler.ashx?parentDocumentId=339699&documentId=635272&skipWatermark=true&skipCopyright=true' },
  ] },
  // Bretx
  '31089': { L: [
    { y: 1246, s: 0, titre: 'Les droits des habitants', recit: 'Le seigneur Raymond Jourdain donne une charte aux habitants de Bretx. Elle fixe leurs droits.', src: 'Commune de Bretx, histoire', url: 'https://mairie-bretx31.fr/_content/histoire-de-bretx-article.pdf' },
    { y: 1405, s: 0, titre: 'Le village vendu', recit: 'Jean de L\'Isle, le seigneur de Bretx, est ruiné. Il vend ses terres 34 000 pièces d\'or.', src: 'Commune de Bretx, histoire', url: 'https://mairie-bretx31.fr/_content/histoire-de-bretx-article.pdf' },
    { y: 1876, s: 6, titre: 'L\'église', recit: 'On construit l\'église Saint-Jean-Baptiste de Bretx.', src: 'Commune de Bretx, histoire', url: 'https://mairie-bretx31.fr/_content/histoire-de-bretx-article.pdf' },
    { y: 1898, s: 6, titre: 'La fontaine', recit: 'On construit la fontaine Saint-Jean, à Bretx. La famille Adam-Cazeneuve paie les travaux.', src: 'Commune de Bretx, histoire', url: 'https://mairie-bretx31.fr/_content/histoire-de-bretx-article.pdf' },
  ] },
  // Montgaillard-Lauragais
  '31377': { L: [
    { y: 1930, s: 6, titre: 'Le moulin s\'arrête', recit: 'Vers cette année-là, un moulin à vent de Montgaillard s\'arrête de tourner.', src: 'Couleur Lauragais, n° 152, 2013, balade des moulins', url: 'https://www.couleur-lauragais.fr/pages/journaux/2013/cl152/balade.html' },
    { y: 1997, s: 5, titre: 'Un moulin en moins', recit: 'Le moulin qui se trouvait près de l\'église de Montgaillard est détruit.', src: 'Couleur Lauragais, n° 152, 2013, balade des moulins', url: 'https://www.couleur-lauragais.fr/pages/journaux/2013/cl152/balade.html' },
  ] },
  // Capens
  '31104': { L: [
    { y: 1807, s: 10, titre: 'Le clocher', recit: 'On bâtit le clocher en forme de mur de l\'église de Capens.', src: 'Commune de Capens, page Patrimoine de mon village', url: 'https://www.mairie-capens31.fr/fr/village/patrimoine-de-mon-village.html' },
    { y: 1843, s: 10, titre: 'Le pont suspendu', recit: 'Un pont suspendu de 159 mètres ouvre à Capens. Avant, on passait la Garonne en bac, un bateau plat.', src: 'Commune de Capens, page Patrimoine de mon village', url: 'https://www.mairie-capens31.fr/fr/village/patrimoine-de-mon-village.html' },
    { y: 1930, s: 6, titre: 'L\'accident de Mermoz', recit: 'Le 30 août, l\'avion de Jean Mermoz a un accident à Capens. Le célèbre pilote s\'en sort, et il écrit à sa mère pour tout raconter.', src: 'Commune de Capens, page Patrimoine de mon village', url: 'https://www.mairie-capens31.fr/fr/village/patrimoine-de-mon-village.html' },
  ] },
  // Lavelanet-de-Comminges
  '31286': { L: [
    { y: 1250, s: 0, titre: 'Une terre aux moines soldats', recit: 'Vers cette année-là, les consuls de Lavelanet laissent la terre de Serres aux Hospitaliers, des moines soldats.', src: 'Commune de Lavelanet-de-Comminges, historique', url: 'https://lavelanetdecomminges.fr/vie-communale/histoire/historique/' },
    { y: 1419, s: 0, titre: 'L\'église brûle', recit: 'Vers cette année-là, un incendie détruit l\'église de Lavelanet. On la reconstruit.', src: 'Commune de Lavelanet-de-Comminges, historique', url: 'https://lavelanetdecomminges.fr/vie-communale/histoire/historique/' },
    { y: 1842, s: 10, titre: 'Saint-Cizy s\'en va', recit: 'Le hameau de Saint-Cizy quitte Lavelanet. Il est rattaché à Cazères.', src: 'Commune de Lavelanet-de-Comminges, historique', url: 'https://lavelanetdecomminges.fr/vie-communale/histoire/historique/' },
    { y: 1884, s: 6, titre: 'L\'école d\'agriculture', recit: 'Une école ouvre à la ferme des Nauzes, à Lavelanet. Des jeunes y apprennent le travail de la terre.', src: 'Commune de Lavelanet-de-Comminges, historique', url: 'https://lavelanetdecomminges.fr/vie-communale/histoire/historique/' },
  ] },
  // Saint-Thomas
  '31518': { L: [
    { y: 1136, s: 0, titre: 'Deux familles se disputent le village', recit: 'La famille Jourdain et les comtes de Comminges se disputent Saint-Thomas, appelé alors Saint-Thomas-du-Désert.', src: 'Commune de Saint-Thomas, historique', url: 'https://www.saint-thomas-31.fr/historique.html' },
    { y: 1876, s: 6, titre: 'La dispute avec Empeaux', recit: 'Saint-Thomas et le village voisin d\'Empeaux se disputent. Saint-Thomas demande de réunir les deux communes.', src: 'Commune de Saint-Thomas, historique', url: 'https://www.saint-thomas-31.fr/historique.html' },
  ] },
  // Cassagne
  '31110': { L: [
    { y: 1681, s: 0, titre: 'La fontaine du Barry', recit: 'On construit la fontaine du Barry, à Cassagne.', src: 'Cagire Garonne Salat, page sur Cassagne', url: 'https://cagiregaronnesalat.fr/communes/cassagne/' },
    { y: 1773, s: 10, titre: 'Le pont de Carraou', recit: 'Cette date est écrite sur le pont de Carraou, à Cassagne. Il passe au-dessus du Lens.', src: 'Ministère de la Culture, notice sur le pont de Carraou', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094305' },
    { y: 1930, s: 6, titre: 'Les carrières ferment', recit: 'On arrête de tirer la pierre des carrières de Furne, à Cassagne.', src: 'Cagire Garonne Salat, page sur Cassagne', url: 'https://cagiregaronnesalat.fr/communes/cassagne/' },
  ] },
  // Mazères-sur-Salat
  '31336': { L: [
    { y: 1906, s: 6, titre: 'La mort de Léonide Lacroix', recit: 'Léonide Lacroix, le patron du papier à cigarettes, meurt. Son usine de Mazères continue sous le nom de Lacroix fils.', src: 'Inventaire du patrimoine, usine Lacroix de Mazères-sur-Salat', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA31006503' },
    { y: 1936, s: 6, titre: 'Les bureaux de l\'usine', recit: 'L\'usine de papier à cigarettes Lacroix inaugure ses nouveaux bureaux, à Mazères.', src: 'Inventaire du patrimoine, usine Lacroix de Mazères-sur-Salat', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA31006503' },
    { y: 1994, s: 5, titre: 'Le musée du papier', recit: 'Le 1er juillet, l\'usine de Mazères ouvre un musée sur son histoire.', src: 'Inventaire du patrimoine, usine Lacroix de Mazères-sur-Salat', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA31006503' },
    { y: 2002, s: 5, titre: 'L\'usine ferme', recit: 'L\'usine de papier à cigarettes de Mazères ferme pour toujours. La commune achète les bâtiments pour un euro.', src: 'Inventaire du patrimoine, usine Lacroix de Mazères-sur-Salat', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA31006503' },
  ] },
  // Estancarbon
  '31175': { L: [
    { y: 1387, s: 0, titre: 'Le moulin de Linos', recit: 'Le bois qui porte les meules du moulin de Linos, à Estancarbon, date de cette année-là.', src: 'Fédération des moulins de France, le moulin de Linos', url: 'https://fdmf.fr/le-moulin-de-linos-a-estancarbon-haute-garonne/' },
    { y: 1554, s: 0, titre: 'Le maître du moulin', recit: 'Le 9 avril, Jean de Mauléon déclare ce que ses terres lui rapportent. C\'est le plus ancien propriétaire connu du moulin de Linos.', src: 'Fédération des moulins de France, le moulin de Linos', url: 'https://fdmf.fr/le-moulin-de-linos-a-estancarbon-haute-garonne/' },
    { y: 1930, s: 6, titre: 'Le canal à sec', recit: 'Un nouveau barrage prend l\'eau. Le canal du moulin de Linos, à Estancarbon, se vide.', src: 'Fédération des moulins de France, le moulin de Linos', url: 'https://fdmf.fr/le-moulin-de-linos-a-estancarbon-haute-garonne/' },
  ] },
  // Renneville
  '31450': { L: [
    { y: 1213, s: 0, titre: 'Renneville aux moines soldats', recit: 'Après la bataille de Muret, Hugues de Lasces donne Renneville aux Hospitaliers, des moines soldats.', src: 'Couleur Lauragais, n° 85, 2006, Renneville', url: 'https://couleur-lauragais.fr/pages/journaux/2006/cl%2085/village.html' },
    { y: 1291, s: 0, titre: 'Les droits des habitants', recit: 'Le chef des Hospitaliers donne une charte aux habitants de Renneville. Elle fixe leurs droits.', src: 'Couleur Lauragais, n° 85, 2006, Renneville', url: 'https://couleur-lauragais.fr/pages/journaux/2006/cl%2085/village.html' },
    { y: 1568, s: 0, titre: 'Les habitants prennent le château', recit: 'Le 15 janvier, les gens de Renneville pillent le château et enferment ceux qui l\'habitent.', src: 'Couleur Lauragais, n° 85, 2006, Renneville', url: 'https://couleur-lauragais.fr/pages/journaux/2006/cl%2085/village.html' },
    { y: 1884, s: 6, titre: 'La fontaine', recit: 'On construit la fontaine de Renneville. Un buste de Marianne, symbole de la République, est posé dessus.', src: 'Haute-Garonne Tourisme, page sur Renneville', url: 'https://www.hautegaronnetourisme.com/activites/renneville/' },
    { y: 1992, s: 5, titre: 'L\'église s\'effondre', recit: 'Une tempête fait tomber l\'église Saint-Jacques de Renneville. Elle est en partie reconstruite.', src: 'Haute-Garonne Tourisme, page sur Renneville', url: 'https://www.hautegaronnetourisme.com/activites/renneville/' },
  ] },
  // Montgeard
  '31380': { L: [
    { y: 1317, s: 0, titre: 'La bastide', recit: 'Guy Guiard, qui dirige la région pour le roi, et Hugues Peytavin fondent la bastide de Montgeard, une ville neuve.', src: 'Commune de Montgeard, page d\'histoire', url: 'https://www.montgeard.fr/histoire/' },
    { y: 1522, s: 0, titre: 'La grande église', recit: 'On commence la grande église de Montgeard. Elle est finie en 1561.', src: 'Commune de Montgeard, page d\'histoire', url: 'https://www.montgeard.fr/histoire/' },
    { y: 1554, s: 0, titre: 'Le marchand de pastel', recit: 'Guillaume Durand, riche marchand de pastel, une plante pour teindre en bleu, construit son château à Montgeard.', src: 'Commune de Montgeard, page d\'histoire', url: 'https://www.montgeard.fr/histoire/' },
    { y: 1927, s: 6, titre: 'Le dernier moulin', recit: 'Le dernier moulin à vent de Montgeard s\'arrête. On le restaure en 2004.', src: 'Commune de Montgeard, page d\'histoire', url: 'https://www.montgeard.fr/histoire/' },
  ] },
  // Montbrun-Bocage
  '31365': { L: [
    { y: 1085, s: 0, titre: 'L\'église donnée aux moines', recit: 'Vers cette année-là, un certain Amélius donne l\'église de Montbrun aux moines du Mas d\'Azil.', src: 'Ministère de la Culture, notice sur l\'église de Montbrun-Bocage', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094385' },
    { y: 1280, s: 0, titre: 'Les droits des habitants', recit: 'Anglaise de Montagut, dame de Montbrun, donne une charte aux habitants. Elle fixe leurs droits.', src: 'Commune de Montbrun-Bocage, L\'église Saint-Jean', url: 'https://mairie-montbrun-bocage.fr/wp-content/uploads/sites/42/2022/02/Leglise-saint-jean.pdf' },
    { y: 1965, s: 6, titre: 'Des peintures cachées', recit: 'On découvre de très vieilles peintures sur un mur de l\'église de Montbrun.', src: 'Commune de Montbrun-Bocage, L\'église Saint-Jean', url: 'https://mairie-montbrun-bocage.fr/wp-content/uploads/sites/42/2022/02/Leglise-saint-jean.pdf' },
    { y: 2008, s: 5, titre: 'Des sculpteurs au village', recit: 'Montbrun-Bocage accueille son premier rassemblement de sculpteurs.', src: 'Visite de Montbrun-Bocage, Office de tourisme du Volvestre', url: 'https://www.domaineescons.fr/wp-content/uploads/2023/03/MONTBRUN-BOCAGE.pdf' },
  ] },
  // Puydaniel
  '31442': { L: [
    { y: 1659, s: 0, titre: 'La sacristie', recit: 'On bâtit la sacristie de l\'église de Puydaniel, la pièce où le curé se prépare.', src: 'Ministère de la Culture, notice sur l\'église de Puydaniel', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094432' },
    { y: 1816, s: 10, titre: 'Réuni deux ans à Mauressac', recit: 'Puydaniel et Mauressac ne font plus qu\'une commune. Deux ans plus tard, elles se séparent.', src: 'Commune de Mauressac, son histoire', url: 'https://mauressac.fr/fr/le-village/son-histoire.html' },
  ] },
  // Encausse-les-Thermes
  '31167': { L: [
    { y: 1611, s: 0, titre: 'Un livre sur les eaux', recit: 'Pierre Gassen de Plantin publie un livre sur les bienfaits des eaux d\'Encausse.', src: 'Société des études du Comminges, l\'eau thermale d\'Encausse', url: 'https://comminges.org/le-8-fevrier-leau-thermale-dencausse-les-thermes-une-renaissance-attendue/' },
    { y: 1882, s: 6, titre: 'Les thermes', recit: 'On construit les thermes d\'Encausse. L\'architecte Terrade a fait les plans.', src: 'Ministère de la Culture, notice sur les thermes d\'Encausse', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000071' },
    { y: 1921, s: 6, titre: 'Un nouveau nom', recit: 'Encausse-les-Bains devient Encausse-les-Thermes.', src: 'O\'Pyrénées, ancien établissement thermal d\'Encausse', url: 'https://opyrenees.fr/ancien-etablissement-thermal-dencausse/' },
    { y: 1968, s: 6, titre: 'La fin des cures', recit: 'Les thermes d\'Encausse s\'arrêtent. On venait surtout y soigner le paludisme, une maladie des pays chauds.', src: 'Société des études du Comminges, l\'eau thermale d\'Encausse', url: 'https://comminges.org/le-8-fevrier-leau-thermale-dencausse-les-thermes-une-renaissance-attendue/' },
  ] },
  // Saint-Julien-sur-Garonne
  '31492': { L: [
    { y: 1862, s: 6, titre: 'Le train', recit: 'Le 9 juin, la gare de Saint-Julien ouvre, sur la ligne de Toulouse à Bayonne.', src: 'Commune de Saint-Julien-sur-Garonne, Un peu d\'histoire', url: 'https://saintjuliensurgaronne.fr/_content/village-article-2-2.pdf' },
    { y: 2005, s: 5, titre: 'Un nouveau nom', recit: 'Le 12 septembre, Saint-Julien devient Saint-Julien-sur-Garonne.', src: 'Commune de Saint-Julien-sur-Garonne, Un peu d\'histoire', url: 'https://saintjuliensurgaronne.fr/_content/village-article-2-2.pdf' },
  ] },
  // Saint-Mamet
  '31500': { L: [
    { y: 1711, s: 10, titre: 'L\'attaque surprise', recit: 'Pendant la guerre de Succession d\'Espagne, des soldats ennemis attaquent Saint-Mamet par surprise, puis repartent.', src: 'Commune de Saint-Mamet, page Histoire', url: 'https://saint-mamet31.fr/fr/la-commune/nouvelle-page-histoire.html' },
    { y: 1829, s: 10, titre: 'L\'eau de la fontaine', recit: 'Pierre Sacarrère fait venir l\'eau jusqu\'à la fontaine de Saint-Mamet.', src: 'Commune de Saint-Mamet, page Histoire', url: 'https://saint-mamet31.fr/fr/la-commune/nouvelle-page-histoire.html' },
    { y: 1897, s: 6, titre: 'La mairie et l\'école', recit: 'On construit la mairie-école de Saint-Mamet, avec des pierres du pays et un toit en ardoise.', src: 'Commune de Saint-Mamet, page Histoire', url: 'https://saint-mamet31.fr/fr/la-commune/nouvelle-page-histoire.html' },
    { y: 1931, s: 6, titre: 'La cascade Sidonie', recit: 'Le 19 juin, la cascade Sidonie, à Saint-Mamet, devient un site protégé.', src: 'Commune de Saint-Mamet, page Histoire', url: 'https://saint-mamet31.fr/fr/la-commune/nouvelle-page-histoire.html' },
  ] },
  // Lagrâce-Dieu
  '31264': { L: [
    { y: 1150, s: 0, titre: 'Des religieuses s\'installent', recit: 'Vers cette année-là, des religieuses fondent le couvent de la Grâce-Dieu. Mathilde d\'Anjou dirige alors leur ordre.', src: 'Prieurés fontevristes, La Grâce-Dieu', url: 'https://prieuresfontevristes.fr/france/occitanie/31-haute-garonne/prieure-fontevriste-de-la-grace-dieu/' },
    { y: 1209, s: 0, titre: 'Soixante-douze religieuses', recit: 'Un registre compte 72 religieuses au couvent de la Grâce-Dieu.', src: 'Prieurés fontevristes, La Grâce-Dieu', url: 'https://prieuresfontevristes.fr/france/occitanie/31-haute-garonne/prieure-fontevriste-de-la-grace-dieu/' },
    { y: 1569, s: 0, titre: 'Le couvent détruit', recit: 'Pendant les guerres de Religion, l\'armée de Montgomery détruit le couvent de la Grâce-Dieu.', src: 'Prieurés fontevristes, La Grâce-Dieu', url: 'https://prieuresfontevristes.fr/france/occitanie/31-haute-garonne/prieure-fontevriste-de-la-grace-dieu/' },
    { y: 1790, s: 10, titre: 'L\'orage', recit: 'Le 6 mai, un orage inonde le village et l\'église de Lagrâce-Dieu.', src: 'Prieurés fontevristes, La Grâce-Dieu', url: 'https://prieuresfontevristes.fr/france/occitanie/31-haute-garonne/prieure-fontevriste-de-la-grace-dieu/' },
    { y: 1841, s: 10, titre: 'L\'église à refaire', recit: 'La commune de Lagrâce-Dieu décide de démolir la vieille église et de la reconstruire.', src: 'Prieurés fontevristes, La Grâce-Dieu', url: 'https://prieuresfontevristes.fr/france/occitanie/31-haute-garonne/prieure-fontevriste-de-la-grace-dieu/' },
  ] },
  // Trébons-sur-la-Grasse
  '31560': { L: [
    { y: 1596, s: 0, titre: 'La cloche', recit: 'Cette année-là est inscrite sur la cloche de l\'église de Trébons. En 1914, la cloche devient monument historique.', src: 'Commune de Trébons-sur-la-Grasse, page La commune', url: 'https://www.trebons.fr/la-commune/' },
    { y: 1847, s: 10, titre: 'Esquilles rejoint Trébons', recit: 'Le 6 février, le petit village d\'Esquilles est rattaché à Trébons.', src: 'Commune de Trébons-sur-la-Grasse, page La commune', url: 'https://www.trebons.fr/la-commune/' },
    { y: 1914, s: 6, titre: 'Les moulins s\'arrêtent', recit: 'Vers cette année-là, le meunier Rivière arrête les moulins à vent de Trébons.', src: 'Couleur Lauragais, n° 152, 2013, balade des moulins', url: 'https://www.couleur-lauragais.fr/pages/journaux/2013/cl152/balade.html' },
  ] },
  // Rebigue
  '31448': { L: [
    { y: 1578, s: 0, titre: 'Le curé Veyrede', recit: 'Le curé Ramond Veyrede fait graver son nom et cette année sur la cuve des baptêmes de l\'église de Rebigue.', src: 'Paroisse Notre-Dame d\'Autan, église de Rebigue', url: 'https://www.notredamedautan.fr/eglises/rebigue' },
    { y: 1986, s: 5, titre: 'Une pierre pour la paix', recit: 'Une pierre sculptée par M. Monier est dressée pour la paix dans le cimetière de Rebigue.', src: 'Paroisse Notre-Dame d\'Autan, église de Rebigue', url: 'https://www.notredamedautan.fr/eglises/rebigue' },
  ] },
  // Estadens
  '31174': { L: [
    { y: 1403, s: 0, titre: 'Les droits des habitants', recit: 'Le 11 janvier, le seigneur Arnaud de Coarraze donne une charte à Estadens. Elle fixe les droits des habitants.', src: 'L\'histoire d\'Estadens, d\'après Jules Dupin et la Revue de Comminges', url: 'https://famillelebois.over-blog.com/pages/LHistoire_dEstadens_The_History_of_Estadens-1099469.html' },
    { y: 1610, s: 0, titre: 'Le château brûle', recit: 'Un incendie détruit le château d\'Estadens.', src: 'L\'histoire d\'Estadens, d\'après Jules Dupin et la Revue de Comminges', url: 'https://famillelebois.over-blog.com/pages/LHistoire_dEstadens_The_History_of_Estadens-1099469.html' },
    { y: 1830, s: 10, titre: 'Le clocher', recit: 'On reconstruit le clocher de l\'église d\'Estadens.', src: 'L\'histoire d\'Estadens, d\'après Jules Dupin et la Revue de Comminges', url: 'https://famillelebois.over-blog.com/pages/LHistoire_dEstadens_The_History_of_Estadens-1099469.html' },
    { y: 1907, s: 6, titre: 'La fontaine de Pujos', recit: 'Le hameau de Pujos, à Estadens, reçoit une fontaine grâce au ministre Joseph Ruau.', src: 'L\'histoire d\'Estadens, d\'après Jules Dupin et la Revue de Comminges', url: 'https://famillelebois.over-blog.com/pages/LHistoire_dEstadens_The_History_of_Estadens-1099469.html' },
  ] },
  // Vallègue
  '31566': { L: [
    { y: 1273, s: 0, titre: 'Le village fortifié', recit: 'Un texte parle du village fortifié de Vallègue. Son château est encore là.', src: 'Ministère de la Culture, notice sur le château de Vallègue', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000059' },
    { y: 1839, s: 10, titre: 'La première école', recit: 'La première école de Vallègue ouvre.', src: 'Commune de Vallègue, En parcourant le village', url: 'https://www.mairie-vallegue.fr/le-village' },
    { y: 1902, s: 6, titre: 'La nouvelle église', recit: 'L\'église Saint-Étienne de Vallègue est terminée. L\'horloge est posée en 1907.', src: 'Commune de Vallègue, En parcourant le village', url: 'https://www.mairie-vallegue.fr/le-village' },
    { y: 1904, s: 6, titre: 'Le lavoir', recit: 'Le maire Félix Castagné fait construire le lavoir de Vallègue.', src: 'Commune de Vallègue, En parcourant le village', url: 'https://www.mairie-vallegue.fr/le-village' },
    { y: 1964, s: 6, titre: 'L\'eau dans les maisons', recit: 'L\'eau potable arrive dans les maisons de Vallègue.', src: 'Commune de Vallègue, En parcourant le village', url: 'https://www.mairie-vallegue.fr/le-village' },
  ] },
  // Barbazan
  '31045': { L: [
    { y: 1842, s: 10, titre: 'Le donjon rasé', recit: 'Le vieux donjon du château de Barbazan menace de tomber. On le rase.', src: 'Ministère de la Culture, notice sur le château de Barbazan', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094283' },
    { y: 1863, s: 6, titre: 'Les bains', recit: 'Les bains de Barbazan, construits par Joachim Bellan, ont une quinzaine de salles de bains et dix chambres.', src: 'Inventaire du patrimoine, les bains de Barbazan', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA31005910' },
    { y: 1885, s: 6, titre: 'Les bains agrandis', recit: 'Le Toulousain Bernard Fourcade a acheté les bains de Barbazan. Il les fait agrandir.', src: 'Inventaire du patrimoine, les bains de Barbazan', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA31005910' },
    { y: 1911, s: 6, titre: 'De nouveaux thermes', recit: 'On construit de nouveaux thermes à Barbazan. L\'ancien bâtiment devient un hôtel.', src: 'Inventaire du patrimoine, les bains de Barbazan', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA31005910' },
  ] },
  // Cambernard
  '31101': { L: [
    { y: 1692, s: 0, titre: 'La cloche', recit: 'La vieille cloche de l\'église de Cambernard date de cette année-là.', src: 'Ministère de la Culture, notice sur la cloche de Cambernard', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000079' },
    { y: 1942, s: 6, titre: 'Le spectacle de Pentecôte', recit: 'Les habitants de Cambernard montent un spectacle à la Pentecôte. Il revient ensuite chaque année.', src: 'Cœur de Garonne Tourisme, Cambernard', url: 'https://tourismecoeurdegaronne.com/communes/cambernard/' },
  ] },
  // Montespan
  '31372': { L: [
    { y: 1555, s: 0, titre: 'La fin d\'une famille', recit: 'Roger d\'Espagne, seigneur de Montespan, meurt sans héritier. Le château passe ensuite à une autre famille.', src: 'Grand Sud Insolite, le château de Montespan', url: 'https://www.grandsudinsolite.fr/2780-31-haute-garonne-le-chateau-moins-connu-que-la-marquise-de-montespan.html' },
    { y: 1663, s: 0, titre: 'La marquise de Montespan', recit: 'Louis de Pardaillan, marquis de Montespan, épouse Françoise Athénaïs de Rochechouart. Elle sera aimée du roi Louis XIV.', src: 'Grand Sud Insolite, le château de Montespan', url: 'https://www.grandsudinsolite.fr/2780-31-haute-garonne-le-chateau-moins-connu-que-la-marquise-de-montespan.html' },
    { y: 1922, s: 6, titre: 'La grotte de Casteret', recit: 'Norbert Casteret découvre la grotte de Montespan, où des hommes sont venus pendant la Préhistoire.', src: 'Grand Sud Insolite, le château de Montespan', url: 'https://www.grandsudinsolite.fr/2780-31-haute-garonne-le-chateau-moins-connu-que-la-marquise-de-montespan.html' },
    { y: 1995, s: 5, titre: 'Le château à la commune', recit: 'La commune de Montespan devient propriétaire des ruines du château.', src: 'Grand Sud Insolite, le château de Montespan', url: 'https://www.grandsudinsolite.fr/2780-31-haute-garonne-le-chateau-moins-connu-que-la-marquise-de-montespan.html' },
  ] },
  // Saint-Marcel-Paulel
  '31501': { L: [
    { y: 1727, s: 10, titre: 'L\'église s\'écroule', recit: 'L\'église de Saint-Marcel tombe. Son clocher en forme de mur est refait en 1729.', src: 'Communauté de communes des Coteaux du Girou, page sur Saint-Marcel-Paulel', url: 'https://www.cc-coteaux-du-girou.fr/espace-tourisme/au-fil-du-girou-saint-marcel-paulel/' },
    { y: 1835, s: 10, titre: 'Deux villages réunis', recit: 'Le 26 février, Saint-Marcel et Paulel deviennent une seule commune.', src: 'Communauté de communes des Coteaux du Girou, page sur Saint-Marcel-Paulel', url: 'https://www.cc-coteaux-du-girou.fr/espace-tourisme/au-fil-du-girou-saint-marcel-paulel/' },
    { y: 2014, s: 5, titre: 'L\'église protégée', recit: 'Le 6 octobre, l\'église de Saint-Marcel-Paulel, toute peinte à l\'intérieur, est inscrite aux monuments historiques.', src: 'Communauté de communes des Coteaux du Girou, page sur Saint-Marcel-Paulel', url: 'https://www.cc-coteaux-du-girou.fr/espace-tourisme/au-fil-du-girou-saint-marcel-paulel/' },
  ] },
  // Clermont-le-Fort
  '31148': { L: [
    { y: 1659, s: 0, titre: 'Les cloches', recit: 'Cette année-là est écrite sur une cloche de l\'église de Clermont. Une autre cloche est de 1682.', src: 'Ministère de la Culture, notice sur les cloches de Clermont-le-Fort', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000160' },
    { y: 1988, s: 5, titre: 'Un autel au bord du chemin', recit: 'À l\'entrée de Clermont, une pierre est posée au pied d\'une croix. Des habitants la signalent : c\'est un autel du Moyen Âge.', src: 'Ministère de la Culture, notice sur l\'autel de Clermont-le-Fort', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31001413' },
  ] },
  // Mauressac
  '31330': { L: [
    { y: 859, s: 0, titre: 'Une église très ancienne', recit: 'Ermentrude et son fils Egofrède fondent une église à Mauressac. L\'évêque de Toulouse est d\'accord.', src: 'Commune de Mauressac, son histoire', url: 'https://mauressac.fr/fr/le-village/son-histoire.html' },
    { y: 1569, s: 0, titre: 'Le village brûle', recit: 'Pendant les guerres de Religion, Mauressac est incendié et pillé.', src: 'Commune de Mauressac, son histoire', url: 'https://mauressac.fr/fr/le-village/son-histoire.html' },
    { y: 1816, s: 10, titre: 'Réuni deux ans à Puydaniel', recit: 'Mauressac et Puydaniel ne font plus qu\'une commune. Deux ans plus tard, elles se séparent.', src: 'Commune de Mauressac, son histoire', url: 'https://mauressac.fr/fr/le-village/son-histoire.html' },
    { y: 1892, s: 6, titre: 'L\'église en brique', recit: 'L\'église de Mauressac est trop petite et abîmée. On la reconstruit en brique.', src: 'Commune de Mauressac, son histoire', url: 'https://mauressac.fr/fr/le-village/son-histoire.html' },
  ] },
  // Le Cuing
  '31159': { L: [
    { y: 1219, s: 0, titre: 'Le chevalier et son fils', recit: 'Le chevalier Raymond du Cun fait la paix avec son fils Arnaud, à l\'abbaye de Bonnefont. Il laisse des terres aux moines pour leurs bêtes.', src: 'Commune du Cuing, présentation', url: 'https://www.lecuing.fr/le-cuing/la-mairie/' },
    { y: 1949, s: 6, titre: 'Des peintures plein l\'église', recit: 'L\'abbé Ajustron demande au peintre Nicolaï Greschny de décorer l\'église du Cuing. C\'est fait en moins d\'un an.', src: 'Petite République, 23 juin 2020', url: 'https://www.petiterepublique.com/2020/06/23/le-cuing-leglise-au-catechisme-en-icones/' },
  ] },
  // Le Cabanial
  '31097': { L: [
    { y: 1426, s: 0, titre: 'Un château fort', recit: 'Un texte parle du château du Cabanial. C\'est la plus ancienne trace que cite la mairie.', src: 'Commune du Cabanial, page Histoire', url: 'https://mairie-le-cabanial.fr/fr/le-village/histoire.html' },
    { y: 1723, s: 10, titre: 'L\'argent du Canada', recit: 'Philippe de Rigaud gouverne la Nouvelle-France, au Canada. Il prête 450 livres aux habitants du Cabanial, où il a des terres.', src: 'Commune du Cabanial, page Histoire', url: 'https://mairie-le-cabanial.fr/fr/le-village/histoire.html' },
    { y: 1851, s: 10, titre: 'L\'église menace de tomber', recit: 'L\'église du Cabanial risque de s\'écrouler. Le maire Benjamin Guiraud et son conseil décident de la reconstruire.', src: 'Commune du Cabanial, page Patrimoine', url: 'https://mairie-le-cabanial.fr/_content/patrimoine-article.pdf' },
    { y: 1933, s: 6, titre: 'La lumière', recit: 'L\'éclairage électrique arrive au Cabanial.', src: 'Commune du Cabanial, page Histoire', url: 'https://mairie-le-cabanial.fr/fr/le-village/histoire.html' },
  ] },
  // Marignac-Lasclares
  '31317': { L: [
    { y: 1100, s: 0, titre: 'L\'église donnée aux moines soldats', recit: 'Vers cette année-là, le seigneur Lavidan de Gratens donne l\'église de Marignac aux Hospitaliers, des moines soldats.', src: 'Commune de Marignac-Lasclares, l\'église Saint-Martin', url: 'https://www.marignac-lasclares.fr/_content/l-eglise-saint-martin-article-2.pdf' },
    { y: 1636, s: 0, titre: 'Un nouveau seigneur', recit: 'Le baron d\'Ossung, seigneur de Longages, devient aussi celui de Marignac.', src: 'Commune de Marignac-Lasclares, l\'église Saint-Martin', url: 'https://www.marignac-lasclares.fr/_content/l-eglise-saint-martin-article-2.pdf' },
    { y: 1999, s: 5, titre: 'Champions de quilles', recit: 'Le championnat de France de quilles au maillet se joue à Marignac-Lasclares. Des joueurs du village gagnent.', src: 'Cœur de Garonne Tourisme, Marignac-Lasclares', url: 'https://tourismecoeurdegaronne.com/communes/marignac-lasclares/' },
  ] },
  // Mérenvielle
  '31339': { L: [
    { y: 1200, s: 0, titre: 'Le testament de Jourdain', recit: 'Le seigneur Jourdain partage ses sept villages fortifiés entre ses héritiers. Mérenvielle en fait partie.', src: 'Commune de Mérenvielle, histoire du village', url: 'https://www.mairie-merenvielle.fr/_content/histoire-du-village-article-2.pdf' },
    { y: 1569, s: 0, titre: 'Le château détruit', recit: 'Vers cette année-là, pendant les guerres de Religion, l\'armée de Montgomery détruit le château de Mérenvielle.', src: 'Commune de Mérenvielle, histoire du village', url: 'https://www.mairie-merenvielle.fr/_content/histoire-du-village-article-2.pdf' },
    { y: 1877, s: 6, titre: 'Le train', recit: 'Le 22 octobre, les premiers trains roulent sur la ligne de Toulouse à Auch, qui passe à Mérenvielle.', src: 'Commune de Mérenvielle, histoire du village', url: 'https://www.mairie-merenvielle.fr/_content/histoire-du-village-article-2.pdf' },
    { y: 1994, s: 5, titre: 'L\'église sauvée', recit: 'On fait de grands travaux à l\'église de Mérenvielle, dehors et dedans.', src: 'Commune de Mérenvielle, histoire du village', url: 'https://www.mairie-merenvielle.fr/_content/histoire-du-village-article-2.pdf' },
  ] },
  // Beaufort
  '31051': { L: [
    { y: 1291, s: 0, titre: 'La naissance de Beaufort', recit: 'Le 5 octobre, le roi Philippe le Bel et l\'abbé Odon de Casal fondent Beaufort ensemble.', src: 'Commune de Beaufort, historique', url: 'https://mairie-beaufort31.fr/fr/le-village/historique.html' },
    { y: 1548, s: 0, titre: 'La plus vieille cloche', recit: 'Cette année-là est celle de la plus vieille cloche de l\'église de Beaufort. Les deux autres sont de 1872 et 1923.', src: 'Commune de Beaufort, historique', url: 'https://mairie-beaufort31.fr/fr/le-village/historique.html' },
    { y: 1899, s: 6, titre: 'Le docteur Castelneau', recit: 'Le docteur Jean-Pierre Castelneau meurt à Beaufort. Sa famille a donné la fontaine Saint-Paul au village.', src: 'Commune de Beaufort, historique', url: 'https://mairie-beaufort31.fr/fr/le-village/historique.html' },
  ] },
  // Gensac-sur-Garonne
  '31219': { L: [
    { y: 1634, s: 0, titre: 'Un pré au milieu du village', recit: 'Les registres de Gensac montrent un grand pré commun, entouré de maisons.', src: 'Commune de Gensac-sur-Garonne, histoire', url: 'https://mairie-gensac-sur-garonne.fr/fr/village/histoire.html' },
    { y: 1815, s: 10, titre: 'Un bac sur la Garonne', recit: 'Le 15 mars, un bac, un bateau plat, commence à traverser la Garonne à Gensac. Il porte les gens, les bêtes et les charrettes.', src: 'Commune de Gensac-sur-Garonne, histoire', url: 'https://mairie-gensac-sur-garonne.fr/fr/village/histoire.html' },
  ] },
  // Saint-Jean-Lherm
  '31489': { L: [
    { y: 1273, s: 0, titre: 'La famille Garrigues', recit: 'La famille Garrigues est alors seigneur de Saint-Jean-Lherm.', src: 'Commune de Saint-Jean-Lherm, histoire', url: 'https://saint-jean-lherm.fr/vie-communale/histoire/' },
    { y: 1570, s: 0, titre: 'L\'église brûle', recit: 'Pendant les guerres de Religion, les protestants incendient l\'église de Saint-Jean-Lherm.', src: 'Communauté de communes des Coteaux du Girou, page sur Saint-Jean-Lherm', url: 'https://www.cc-coteaux-du-girou.fr/espace-tourisme/sur-les-hauteurs-des-coteaux-saint-jean-lherm/' },
    { y: 1892, s: 6, titre: 'L\'incendie du château', recit: 'Un grand incendie touche le château de Lagarde, à Saint-Jean-Lherm. On le reconstruit.', src: 'Commune de Saint-Jean-Lherm, histoire', url: 'https://saint-jean-lherm.fr/vie-communale/histoire/' },
    { y: 1898, s: 6, titre: 'La nouvelle église', recit: 'La nouvelle église de Saint-Jean-Lherm est finie. Dom Saturnin de Gauléjac a donné de l\'argent pour la bâtir.', src: 'Commune de Saint-Jean-Lherm, histoire', url: 'https://saint-jean-lherm.fr/vie-communale/histoire/' },
  ] },
  // Saint-Rustice
  '31515': { L: [
    { y: 1833, s: 10, titre: 'Une villa romaine', recit: 'Jules Soulage et plus de trente ouvriers fouillent un champ de Saint-Rustice. Ils trouvent une riche maison romaine et de grandes mosaïques.', src: 'Mémoires de la Société archéologique du Midi, Éric Morvillez', url: 'https://societearcheologiquedumidi.fr/_samf/memoires/T_57/01_Morvillez.pdf' },
    { y: 1865, s: 6, titre: 'La nouvelle église', recit: 'On construit une nouvelle église à Saint-Rustice. On y remonte de belles pierres sculptées de l\'ancienne.', src: 'Ministère de la Culture, notice sur l\'église de Saint-Rustice', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094475' },
    { y: 1892, s: 6, titre: 'Les deux tourelles', recit: 'Deux petites tours sont ajoutées à la façade de l\'église de Saint-Rustice.', src: 'Ministère de la Culture, notice sur l\'église de Saint-Rustice', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094475' },
  ] },
  // Gauré
  '31215': { L: [
    { y: 1583, s: 0, titre: 'L\'église brûle', recit: 'Vers cette année-là, l\'église Saint-Julien de Gauré est incendiée.', src: 'Communauté de communes des Coteaux du Girou, page sur Gauré', url: 'http://www.cc-coteaux-du-girou.fr/tourisme-loisirs/echappees-belles/le-patrimoine/gaure' },
    { y: 1848, s: 10, titre: 'La mairie et l\'école', recit: 'La commune de Gauré ouvre un bâtiment qui sert à la fois de mairie et d\'école.', src: 'Communauté de communes des Coteaux du Girou, page sur Gauré', url: 'http://www.cc-coteaux-du-girou.fr/tourisme-loisirs/echappees-belles/le-patrimoine/gaure' },
    { y: 1955, s: 6, titre: 'L\'accordéoniste', recit: 'Le célèbre accordéoniste Édouard Duleu s\'installe à Gauré avec sa femme.', src: 'Communauté de communes des Coteaux du Girou, page sur Gauré', url: 'http://www.cc-coteaux-du-girou.fr/tourisme-loisirs/echappees-belles/le-patrimoine/gaure' },
  ] },
  // Latrape
  '31280': { L: [
    { y: 1533, s: 0, titre: 'La cloche', recit: 'La vieille cloche de l\'église de Latrape date de cette année-là.', src: 'Ministère de la Culture, notice sur la cloche de Latrape', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000317' },
    { y: 1856, s: 10, titre: 'Mille habitants', recit: 'Latrape compte 1 009 habitants. Le village n\'a jamais été aussi peuplé.', src: 'Commune de Latrape, page d\'accueil', url: 'https://mairielatrape.fr/' },
  ] },
  // Le Grès
  '31234': { L: [
    { y: 1837, s: 10, titre: 'L\'église', recit: 'On reconstruit l\'église Notre-Dame du Grès.', src: 'Office de tourisme des Hauts Tolosans, guide des chemins', url: 'https://tourisme.hautstolosans.fr/sites/site.fr/files/upload/pratique/brochures/topoguide_complet_hautstolosans_version_web_credit_office_de_tourisme_des_hauts_tolosans.pdf' },
    { y: 1929, s: 6, titre: 'Le château brûle', recit: 'Un incendie ravage le château du Grès. La famille Guitard l\'avait reconstruit à la fin du 19e siècle.', src: 'Office de tourisme des Hauts Tolosans, guide des chemins', url: 'https://tourisme.hautstolosans.fr/sites/site.fr/files/upload/pratique/brochures/topoguide_complet_hautstolosans_version_web_credit_office_de_tourisme_des_hauts_tolosans.pdf' },
  ] },
  // Le Plan
  '31425': { L: [
    { y: 1366, s: 0, titre: 'La bastide', recit: 'Jean, comte de Comminges, fonde Le Plan. C\'est une bastide, une ville neuve, avec son église.', src: 'Cœur de Garonne Tourisme, Le Plan', url: 'https://tourismecoeurdegaronne.com/communes/le-plan/' },
    { y: 1648, s: 0, titre: 'La porte de la ville', recit: 'Cette année-là est gravée sur l\'ancienne porte du Plan.', src: 'Cœur de Garonne Tourisme, Le Plan', url: 'https://tourismecoeurdegaronne.com/communes/le-plan/' },
    { y: 1881, s: 6, titre: 'La bascule', recit: 'On construit la bascule du Plan. On y pèse les charrettes de bois et le bétail.', src: 'Cœur de Garonne Tourisme, Le Plan', url: 'https://tourismecoeurdegaronne.com/communes/le-plan/' },
  ] },
  // Loubens-Lauragais
  '31304': { L: [
    { y: 1096, s: 0, titre: 'La croisade', recit: 'Guillaume de Loubens part à la première croisade avec Raymond de Saint-Gilles, comte de Toulouse.', src: 'Commune de Loubens-Lauragais, page Histoire', url: 'https://www.loubens-lauragais.fr/decouvrir-loubens/histoire-et-patrimoine/histoire/' },
    { y: 1582, s: 0, titre: 'Le chef de l\'ordre de Malte', recit: 'Hugues de Loubens, d\'une grande famille du village, devient grand maître de l\'ordre de Malte.', src: 'Commune de Loubens-Lauragais, page Histoire', url: 'https://www.loubens-lauragais.fr/decouvrir-loubens/histoire-et-patrimoine/histoire/' },
    { y: 1585, s: 0, titre: 'Le château refait', recit: 'Jacques de Loubens reconstruit le château de Loubens.', src: 'Commune de Loubens-Lauragais, page Histoire', url: 'https://www.loubens-lauragais.fr/decouvrir-loubens/histoire-et-patrimoine/histoire/' },
    { y: 1965, s: 6, titre: 'La fin des foires', recit: 'Les foires et les marchés de Loubens s\'arrêtent.', src: 'Commune de Loubens-Lauragais, page Histoire', url: 'https://www.loubens-lauragais.fr/decouvrir-loubens/histoire-et-patrimoine/histoire/' },
  ] },
  // Montsaunès
  '31391': { L: [
    { y: 1142, s: 0, titre: 'Les Templiers', recit: 'Fourtanier de Toulouse fait un don aux Templiers de Montsaunès. Ces moines soldats sont donc déjà installés ici.', src: 'Site Templiers.org, la maison de Montsaunès', url: 'https://templiers.org/montsaunes.html' },
    { y: 1397, s: 0, titre: 'Des murs autour de la maison', recit: 'Raymond de Lescure, chef des Hospitaliers de la région, commence à faire fortifier la maison de Montsaunès.', src: 'Site Templiers.org, la maison de Montsaunès', url: 'https://templiers.org/montsaunes.html' },
    { y: 1846, s: 10, titre: 'L\'église des Templiers', recit: 'L\'église des Templiers de Montsaunès est classée monument historique.', src: 'Ministère de la Culture, notice sur l\'église des Templiers', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094401' },
    { y: 1993, s: 5, titre: 'La chapelle réparée', recit: 'On fait de grands travaux à la chapelle Sainte-Matrone de Montsaunès.', src: 'Site Templiers.org, la maison de Montsaunès', url: 'https://templiers.org/montsaunes.html' },
  ] },
  // Saint-Julia
  '31491': { L: [
    { y: 1396, s: 0, titre: 'La grande cloche', recit: 'La grande cloche du clocher de Saint-Julia date de cette année-là.', src: 'Lauragais Patrimoine, Saint-Julia de Gras Capou', url: 'http://www.lauragais-patrimoine.fr/VILLES_ET_VILLAGES/SAINT%20JULIA/STJULIA01.htm' },
    { y: 1720, s: 10, titre: 'La grêle', recit: 'Le 22 juin, juste avant la moisson, la grêle détruit les récoltes de Saint-Julia.', src: 'Lauragais Patrimoine, Saint-Julia de Gras Capou', url: 'http://www.lauragais-patrimoine.fr/VILLES_ET_VILLAGES/SAINT%20JULIA/STJULIA01.htm' },
    { y: 1792, s: 10, titre: 'Mont-Civique', recit: 'Pendant la Révolution, Saint-Julia change de nom et devient Mont-Civique.', src: 'Lauragais Patrimoine, Saint-Julia de Gras Capou', url: 'http://www.lauragais-patrimoine.fr/VILLES_ET_VILLAGES/SAINT%20JULIA/STJULIA01.htm' },
    { y: 1793, s: 10, titre: 'Les cloches cachées', recit: 'On veut faire fondre les cloches de Saint-Julia. Les habitants les cachent dans un champ pendant la nuit.', src: 'Lauragais Patrimoine, Saint-Julia de Gras Capou', url: 'http://www.lauragais-patrimoine.fr/VILLES_ET_VILLAGES/SAINT%20JULIA/STJULIA01.htm' },
  ] },
  // Saint-Cézert
  '31473': { L: [
    { y: 940, s: 0, titre: 'Des moines', recit: 'Des moines bénédictins fondent un prieuré, un petit monastère, à Saint-Cézert.', src: 'Commune de Saint-Cézert, histoire', url: 'https://mairie-saintcezert.fr/fr/commune/histoire-situation.html' },
    { y: 1857, s: 10, titre: 'L\'église reconstruite', recit: 'Le 18 décembre, les travaux de l\'église Saint-Orens, à Saint-Cézert, sont terminés. Ils ont duré environ trois ans.', src: 'Inventaire du patrimoine, église de Saint-Cézert', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA31010701' },
  ] },
  // Toutens
  '31558': { L: [
    { y: 1226, s: 0, titre: 'La plus ancienne trace', recit: 'Le comte de Toulouse donne Toutens au comte de Foix. C\'est la plus ancienne trace connue du village.', src: 'Commune de Toutens, page d\'histoire', url: 'https://mairie-toutens31.fr/fr/notre-village/histoire.html' },
    { y: 1318, s: 0, titre: 'Le château', recit: 'On construit le château de Toutens, sur une butte de terre.', src: 'Commune de Toutens, page d\'histoire', url: 'https://mairie-toutens31.fr/fr/notre-village/histoire.html' },
    { y: 1580, s: 0, titre: 'Le château brûlé', recit: 'Le 29 juin, pendant les guerres de Religion, l\'armée du vicomte de Turenne brûle et rase le château de Toutens.', src: 'Commune de Toutens, page d\'histoire', url: 'https://mairie-toutens31.fr/fr/notre-village/histoire.html' },
    { y: 1860, s: 6, titre: 'Un sénateur au château', recit: 'Edmond Caze, qui a été sénateur, achète le château de Toutens.', src: 'Commune de Toutens, page d\'histoire', url: 'https://mairie-toutens31.fr/fr/notre-village/histoire.html' },
  ] },
  // Lestelle-de-Saint-Martory
  '31296': { L: [
    { y: 1772, s: 10, titre: 'L\'ancienne église', recit: 'L\'église de Lestelle date de cette année-là. Cent ans plus tard, elle est trop petite.', src: 'Commune de Lestelle-de-Saint-Martory, l\'église Saint-Michel', url: 'https://mairie-lestelle-de-saint-martory.fr/fr/le-village/patrimoine/eglise-saint-michel.html' },
    { y: 1872, s: 6, titre: 'L\'église agrandie', recit: 'On commence à réparer et à agrandir l\'église de Lestelle.', src: 'Commune de Lestelle-de-Saint-Martory, l\'église Saint-Michel', url: 'https://mairie-lestelle-de-saint-martory.fr/fr/le-village/patrimoine/eglise-saint-michel.html' },
  ] },
  // Martres-de-Rivière
  '31323': { L: [
    { y: 1387, s: 0, titre: 'Un curé pour deux villages', recit: 'Un registre montre que Martres et Ardiège ont le même curé.', src: 'Commune de Martres-de-Rivière, histoire et patrimoine', url: 'https://martres-de-riviere.fr/fr/le-village/histoire-et-patrimoine.html' },
    { y: 1644, s: 0, titre: 'La peste', recit: 'Une forte peste touche la région. La date est écrite sur le monument à saint Roch de Martres.', src: 'Commune de Martres-de-Rivière, histoire et patrimoine', url: 'https://martres-de-riviere.fr/fr/le-village/histoire-et-patrimoine.html' },
    { y: 1867, s: 6, titre: 'Le château', recit: 'Le vicomte d\'Ustou termine la construction du château de Martres.', src: 'Commune de Martres-de-Rivière, histoire et patrimoine', url: 'https://martres-de-riviere.fr/fr/le-village/histoire-et-patrimoine.html' },
  ] },
  // Lagarde
  '31262': { L: [
    { y: 1140, s: 0, titre: 'La Garde du Lauragais', recit: 'Un texte parle de La Garde du Lauragais. C\'est la plus ancienne trace connue de Lagarde.', src: 'Commune de Lagarde, page d\'histoire', url: 'https://mairie-lagarde31.fr/fr/decouvrir-lagarde/histoire.html' },
    { y: 1240, s: 0, titre: 'L\'Inquisition', recit: 'Des juges de l\'Église viennent interroger les habitants de Lagarde. Ils cherchent les cathares.', src: 'Commune de Lagarde, page d\'histoire', url: 'https://mairie-lagarde31.fr/fr/decouvrir-lagarde/histoire.html' },
    { y: 1573, s: 0, titre: 'Le fort détruit', recit: 'Vers cette année-là, le roi Charles IX fait détruire le fort de Lagarde.', src: 'Commune de Lagarde, page d\'histoire', url: 'https://mairie-lagarde31.fr/fr/decouvrir-lagarde/histoire.html' },
    { y: 1864, s: 6, titre: 'La nouvelle église', recit: 'On construit l\'église actuelle de Lagarde.', src: 'Commune de Lagarde, page d\'histoire', url: 'https://mairie-lagarde31.fr/fr/decouvrir-lagarde/histoire.html' },
    { y: 1958, s: 6, titre: 'L\'eau au village', recit: 'L\'eau arrive par des tuyaux à Lagarde. Quatre ans plus tard, plus personne ne va à la fontaine.', src: 'Commune de Lagarde, page d\'histoire', url: 'https://mairie-lagarde31.fr/fr/decouvrir-lagarde/histoire.html' },
  ] },
  // Blajan
  '31070': { L: [
    { y: 1864, s: 6, titre: 'Un tableau pour l\'église', recit: 'Le peintre Lainé termine La Résurrection, un grand tableau de l\'église Saint-Roch de Blajan.', src: 'Ministère de la Culture, notice sur un tableau de l\'église de Blajan', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002245' },
    { y: 1869, s: 6, titre: 'Le paralytique guéri', recit: 'Le peintre Lainé termine un autre tableau pour Blajan. Il montre Jésus qui guérit un homme paralysé.', src: 'Ministère de la Culture, notice sur un tableau de l\'église de Blajan', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002246' },
  ] },
  // Gibel
  '31220': { L: [
    { y: 1667, s: 0, titre: 'Les protestants interdits', recit: 'Deux envoyés du roi interdisent la religion protestante à Gibel.', src: 'Commune de Gibel, page Histoire', url: 'https://gibel.fr/village/histoire/' },
    { y: 1690, s: 0, titre: 'Un maire qui paie', recit: 'Louis XIV vend la place de maire de Gibel à Jean Martimor. Il fait ensuite construire le château de Coulom.', src: 'Commune de Gibel, page Histoire', url: 'https://gibel.fr/village/histoire/' },
    { y: 1822, s: 10, titre: 'Le temple', recit: 'On construit un temple protestant à Gibel. C\'est aujourd\'hui le foyer du village.', src: 'Commune de Gibel, page Histoire', url: 'https://gibel.fr/village/histoire/' },
    { y: 2012, s: 5, titre: 'L\'église restaurée', recit: 'On restaure l\'église de Gibel.', src: 'Commune de Gibel, page Histoire', url: 'https://gibel.fr/village/histoire/' },
  ] },
  // Vaudreuille
  '31569': { L: [
    { y: 1932, s: 6, titre: 'Un planeur dans un potager', recit: 'Le 6 juin, Jean Thomas fait le premier vol en planeur de la Montagne Noire. Il se pose dans un potager de Vaudreuille.', src: 'Inventaire du patrimoine, centre de vol à voile de la Montagne Noire', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA11009465' },
    { y: 1942, s: 6, titre: '38 heures en l\'air', recit: 'Le 20 juin, Éric Nessler vole 38 heures et 21 minutes en planeur, au centre de la Montagne Noire, tout près de Vaudreuille. C\'est un record du monde.', src: 'Inventaire du patrimoine, centre de vol à voile de la Montagne Noire', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA11009465' },
    { y: 1980, s: 5, titre: 'La fin du centre', recit: 'Le centre de planeurs de la Montagne Noire, en partie à Vaudreuille, ferme pour toujours.', src: 'Inventaire du patrimoine, centre de vol à voile de la Montagne Noire', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA11009465' },
  ] },
  // Cox
  '31156': { L: [
    { y: 1591, s: 0, titre: 'Les potiers de Cox', recit: 'Vers cette année-là, des textes citent deux peintres de pots de terre à Cox : Jeham Baldarra et Jacques Ferriol.', src: 'Mémoires de la Société archéologique du Midi, les potiers de Cox', url: 'https://societearcheologiquedumidi.fr/_samf/memoires/t_64/lassure.pdf' },
    { y: 1865, s: 6, titre: 'L\'atelier Laballe', recit: 'On construit l\'atelier Laballe, à Cox. On y habite et on y fabrique des pots. C\'est aujourd\'hui un musée.', src: 'Ministère de la Culture, notice sur l\'ancienne poterie Laballe', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000055' },
    { y: 1880, s: 6, titre: 'Trente-six fabriques', recit: 'Cox compte environ trente-six fabriques de poterie.', src: 'Mémoires de la Société archéologique du Midi, les potiers de Cox', url: 'https://societearcheologiquedumidi.fr/_samf/memoires/t_64/lassure.pdf' },
    { y: 1952, s: 6, titre: 'La dernière poterie', recit: 'La dernière poterie ancienne de Cox s\'arrête. Une usine de pots à fleurs la remplace jusqu\'en 1972.', src: 'Mémoires de la Société archéologique du Midi, les potiers de Cox', url: 'https://societearcheologiquedumidi.fr/_samf/memoires/t_64/lassure.pdf' },
  ] },
  // Saint-Plancard
  '31513': { L: [
    { y: 1250, s: 0, titre: 'Le centre du Nébouzan', recit: 'Saint-Plancard est le centre du Nébouzan, un petit pays qui se sépare du Comminges.', src: 'Site du village de Saint-Plancard, page Histoire', url: 'https://saintplancard.wordpress.com/histoire/' },
    { y: 1391, s: 0, titre: 'Une charte copiée', recit: 'Saint-Plancard a déjà une charte, qui fixe les droits des habitants. Lannemezan s\'en sert pour écrire la sienne.', src: 'Site du village de Saint-Plancard, page Histoire', url: 'https://saintplancard.wordpress.com/histoire/' },
    { y: 1794, s: 10, titre: 'Vallon-Libre', recit: 'Pendant la Révolution, Saint-Plancard change de nom et devient Vallon-Libre.', src: 'Site du village de Saint-Plancard, page Histoire', url: 'https://saintplancard.wordpress.com/histoire/' },
    { y: 1946, s: 6, titre: 'Des peintures de mille ans', recit: 'On découvre de très vieilles peintures sur un mur de la chapelle Saint-Jean, à Saint-Plancard.', src: 'Site du village de Saint-Plancard, page Histoire', url: 'https://saintplancard.wordpress.com/histoire/' },
  ] },
  // Caignac
  '31099': { L: [
    { y: 1140, s: 0, titre: 'Un village donné aux moines soldats', recit: 'Les seigneurs de Laurac donnent Caignac et son église aux Hospitaliers, des moines soldats.', src: 'Haute-Garonne Tourisme, page sur Caignac', url: 'https://www.hautegaronnetourisme.com/activites/caignac/' },
    { y: 1534, s: 0, titre: 'Le pigeonnier', recit: 'Le grand pigeonnier en brique des Hospitaliers de Caignac est bâti entre 1513 et 1534.', src: 'Ministère de la Culture, notice sur le pigeonnier de Caignac', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094300' },
  ] },
  // Montégut-Lauragais
  '31371': { L: [
    { y: 1226, s: 0, titre: 'Le village de Mazières', recit: 'Le 18 mai, Raymond VII, comte de Toulouse, donne Mazières au comte de Foix. C\'est l\'ancien nom de Montégut.', src: 'Lauragais Patrimoine, Montégut-Lauragais', url: 'http://www.lauragais-patrimoine.fr/PATRIMOINE/WINTER/MONTEGUT.htm' },
    { y: 1271, s: 0, titre: 'Montégut', recit: 'Les textes ne parlent plus de Mazières, mais de Montégut.', src: 'Lauragais Patrimoine, Montégut-Lauragais', url: 'http://www.lauragais-patrimoine.fr/PATRIMOINE/WINTER/MONTEGUT.htm' },
    { y: 1869, s: 6, titre: 'La nouvelle église', recit: 'L\'église actuelle de Montégut est construite, puis bénie par l\'archevêque de Toulouse.', src: 'Lauragais Patrimoine, Montégut-Lauragais', url: 'http://www.lauragais-patrimoine.fr/PATRIMOINE/WINTER/MONTEGUT.htm' },
    { y: 1923, s: 6, titre: 'Un nom plus long', recit: 'Montégut devient Montégut-Lauragais.', src: 'Lauragais Patrimoine, Montégut-Lauragais', url: 'http://www.lauragais-patrimoine.fr/PATRIMOINE/WINTER/MONTEGUT.htm' },
  ] },
  // Noueilles
  '31401': { L: [
    { y: 960, s: 0, titre: 'Noüellanes', recit: 'Un texte cite Noueilles sous le nom de Noüellanes. C\'est sa plus ancienne trace connue.', src: 'Commune de Noueilles, histoire du village', url: 'https://www.noueilles.fr/la-commune/histoire-du-village' },
    { y: 1822, s: 10, titre: 'L\'église s\'effondre', recit: 'La vieille église de Noueilles tombe. On commence à la reconstruire en 1826.', src: 'Commune de Noueilles, histoire du village', url: 'https://www.noueilles.fr/la-commune/histoire-du-village' },
    { y: 1852, s: 10, titre: 'Le clocher aussi', recit: 'Le clocher de Noueilles s\'est effondré. On le reconstruit.', src: 'Commune de Noueilles, histoire du village', url: 'https://www.noueilles.fr/la-commune/histoire-du-village' },
    { y: 1885, s: 6, titre: 'L\'école et la mairie', recit: 'Noueilles a un nouveau bâtiment, qui sert d\'école et de mairie.', src: 'Commune de Noueilles, histoire du village', url: 'https://www.noueilles.fr/la-commune/histoire-du-village' },
  ] },
  // Ardiège
  '31013': { L: [
    { y: 1387, s: 0, titre: 'Un curé pour deux villages', recit: 'Un registre montre qu\'Ardiège et Martres ont le même curé.', src: 'Commune de Martres-de-Rivière, histoire et patrimoine', url: 'https://martres-de-riviere.fr/fr/le-village/histoire-et-patrimoine.html' },
    { y: 1409, s: 0, titre: 'Les droits des habitants', recit: 'Le seigneur d\'Ardiège donne une charte aux habitants. Elle fixe leurs droits et leurs devoirs.', src: 'Commune d\'Ardiège, page Histoire', url: 'https://mairie-ardiege.fr/fr/mon-village-2/mon-village.html' },
  ] },
  // Saint-Béat-Lez
  '31471': { L: [
    { y: 1003, s: 0, titre: 'Le monastère de Saint-Béat', recit: 'Le monastère de Saint-Béat est donné aux moines de Lézat.', src: 'Ministère de la Culture, notice sur l\'église de Saint-Béat', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094446' },
    { y: 1914, s: 6, titre: 'Un enfant du village sauve Paris', recit: 'Joseph Gallieni, né à Saint-Béat, commande l\'armée à Paris. En septembre, il envoie des soldats au front dans des taxis.', src: 'À l\'encre violette, article sur Saint-Béat', url: 'http://encreviolette.unblog.fr/2016/01/25/saint-beat-un-village-qui-ne-laisse-pas-de-marbre/' },
    { y: 1971, s: 6, titre: 'Le Tour de France', recit: 'Le 12 juillet, le champion Luis Ocaña tombe dans la descente du col de Menté, près de Saint-Béat. Il doit abandonner le Tour.', src: 'À l\'encre violette, article sur Saint-Béat', url: 'http://encreviolette.unblog.fr/2016/01/25/saint-beat-un-village-qui-ne-laisse-pas-de-marbre/' },
    { y: 2013, s: 5, titre: 'La Garonne dans les maisons', recit: 'Le 18 juin, une énorme crue de la Garonne inonde Saint-Béat.', src: 'À l\'encre violette, article sur Saint-Béat', url: 'http://encreviolette.unblog.fr/2016/01/25/saint-beat-un-village-qui-ne-laisse-pas-de-marbre/' },
  ] },
  // Bonrepos-Riquet
  '31074': { L: [
    { y: 1570, s: 0, titre: 'L\'église brûle', recit: 'Pendant les guerres de Religion, les protestants incendient l\'église de Bonrepos. Ils recommencent en 1593.', src: 'Communauté de communes des Coteaux du Girou, page sur Bonrepos-Riquet', url: 'https://www.cc-coteaux-du-girou.fr/espace-tourisme/une-vision-pour-un-canal-bonrepos-riquet/' },
    { y: 1651, s: 0, titre: 'Riquet achète Bonrepos', recit: 'Pierre-Paul Riquet achète les terres de Bonrepos. Il y fait bâtir son château à partir de 1654.', src: 'Ministère de la Culture, notice sur le château de Bonrepos', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000036' },
    { y: 1921, s: 6, titre: 'Le nom de Riquet', recit: 'Bonrepos devient Bonrepos-Riquet, en souvenir de l\'homme du canal du Midi.', src: 'Communauté de communes des Coteaux du Girou, page sur Bonrepos-Riquet', url: 'https://www.cc-coteaux-du-girou.fr/espace-tourisme/une-vision-pour-un-canal-bonrepos-riquet/' },
    { y: 2007, s: 5, titre: 'Le château aux habitants', recit: 'Le 28 décembre, la commune de Bonrepos-Riquet devient propriétaire du château.', src: 'Communauté de communes des Coteaux du Girou, page sur Bonrepos-Riquet', url: 'https://www.cc-coteaux-du-girou.fr/espace-tourisme/une-vision-pour-un-canal-bonrepos-riquet/' },
  ] },
  // Mauremont
  '31328': { L: [
    { y: 1570, s: 0, titre: 'L\'église dévastée', recit: 'Pendant les guerres de Religion, les protestants dévastent l\'église de Mauremont. Une nouvelle est bâtie en 1582.', src: 'Commune de Mauremont, le village en histoire', url: 'https://mairie-mauremont.fr/' },
    { y: 1660, s: 0, titre: 'Le château', recit: 'On commence à reconstruire le château de Mauremont. Richelieu avait fait abattre l\'ancien.', src: 'Ministère de la Culture, notice sur le château de Mauremont', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094670' },
    { y: 1876, s: 6, titre: 'L\'ouragan de Noël', recit: 'La commune de Mauremont décide de refaire la flèche du clocher. Un ouragan la détruit peu après, la nuit de Noël.', src: 'Commune de Mauremont, le village en histoire', url: 'https://mairie-mauremont.fr/' },
  ] },
  // Aunat
  '11019': { L: [
    { y: 1943, s: 6, titre: 'Un maquis à Aunat', recit: 'En mai, des Audois forment un groupe de résistants en montagne, le maquis du Roc Blanc. Plus tard, un autre naît dans la région : le maquis d\'Aunat.', src: 'Archives de l\'Aude, exposition Résistances et clandestinité', url: 'https://pupille-orphelin.fr/wp-content/uploads/2020/08/resistance_et_clandestinite1.pdf' },
    { y: 1944, s: 6, titre: 'Des parachutes pour le maquis', recit: 'Les 6 et 13 août, des avions parachutent du matériel aux résistants, sur un terrain d\'Aunat. Le 17, ils partent aider à libérer l\'Aude.', src: 'BMGénéalogie, page sur le maquis d\'Aunat', url: 'https://bmgenealogie.com/maquis-daunat/' },
  ] },
  // Haute-Garonne, lot 4
  // Brignemont
  '31090': { L: [
    { y: 1740, s: 10, titre: 'Le moulin à vent', recit: 'On construit le moulin à vent de Brignemont.', src: 'Fédération des moulins de France, article sur Brignemont', url: 'https://fdmf.fr/brignemont-haute-garonne-il-y-a-20-ans-le-moulin-de-brignemont-etait-restaure/' },
    { y: 1991, s: 5, titre: 'Le moulin protégé', recit: 'Le moulin de Brignemont est classé monument historique.', src: 'Fédération des moulins de France, article sur Brignemont', url: 'https://fdmf.fr/brignemont-haute-garonne-il-y-a-20-ans-le-moulin-de-brignemont-etait-restaure/' },
    { y: 1996, s: 5, titre: 'Le moulin restauré', recit: 'Gilles Korczyk, son propriétaire, fait restaurer le moulin de Brignemont. Les Compagnons du Devoir l\'aident.', src: 'Fédération des moulins de France, article sur Brignemont', url: 'https://fdmf.fr/brignemont-haute-garonne-il-y-a-20-ans-le-moulin-de-brignemont-etait-restaure/' },
  ] },
  // Saint-Marcet
  '31502': { L: [
    { y: 1939, s: 6, titre: 'Le premier gaz de France', recit: 'On découvre du gaz à Latoue, à Saint-Marcet et à Aulon. C\'est le premier gisement français.', src: 'Journées du patrimoine, page sur le village d\'Aulon', url: 'https://www.journees-du-patrimoine.com/SITE/village-aulon--aulon-382890.htm' },
    { y: 1956, s: 6, titre: 'L\'année record', recit: 'La crise de Suez prive la France de pétrole. Le gaz de Saint-Marcet atteint sa plus forte production.', src: 'Commune de Latoue, page Historique', url: 'https://mairie-latoue.fr/historique/' },
  ] },
  // Juzet-de-Luchon
  '31244': { L: [
    { y: 1540, s: 0, titre: 'La crue emporte l\'église', recit: 'Une crue emporte l\'église Saint-Blaise de Juzet.', src: 'Commune de Juzet-de-Luchon, page Patrimoine', url: 'http://www.juzet-de-luchon.fr/fr/information/50466/patrimoine' },
    { y: 1711, s: 10, titre: 'Le village mis à sac', recit: 'Les Miquelets, des soldats venus d\'Espagne, pillent Juzet.', src: 'Commune de Juzet-de-Luchon, page Patrimoine', url: 'http://www.juzet-de-luchon.fr/fr/information/50466/patrimoine' },
    { y: 1860, s: 6, titre: 'L\'église rebâtie', recit: 'On reconstruit l\'église de Juzet. Achille Fould, ministre de Napoléon III, aide le village.', src: 'Commune de Juzet-de-Luchon, page Patrimoine', url: 'http://www.juzet-de-luchon.fr/fr/information/50466/patrimoine' },
  ] },
  // Aulon
  '31023': { L: [
    { y: 1566, s: 0, titre: 'La porte de l\'église', recit: 'Cette date se lit sur la porte de l\'église d\'Aulon.', src: 'Ministère de la Culture, notice sur l\'église d\'Aulon', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094263' },
    { y: 1842, s: 10, titre: 'La fontaine', recit: 'Un sculpteur du village décore la fontaine d\'Aulon. Il y représente Napoléon.', src: 'Journées du patrimoine, page sur le village d\'Aulon', url: 'https://www.journees-du-patrimoine.com/SITE/village-aulon--aulon-382890.htm' },
    { y: 1939, s: 6, titre: 'Le gaz', recit: 'On découvre du gaz à Latoue, à Saint-Marcet et à Aulon. C\'est le premier gisement français.', src: 'Journées du patrimoine, page sur le village d\'Aulon', url: 'https://www.journees-du-patrimoine.com/SITE/village-aulon--aulon-382890.htm' },
    { y: 2019, s: 5, titre: 'Un arbre remarquable', recit: 'Le chêne du Caubéron, à Aulon, reçoit le titre d\'« Arbre remarquable de France ».', src: 'Journées du patrimoine, page sur le village d\'Aulon', url: 'https://www.journees-du-patrimoine.com/SITE/village-aulon--aulon-382890.htm' },
  ] },
  // Lux
  '31310': { L: [
    { y: 1792, s: 10, titre: 'Le premier maire', recit: 'Guillaume Sansus, un cultivateur, est le premier maire de Lux.', src: 'Geneawiki, page sur Lux', url: 'https://fr.geneawiki.com/wiki/31310_-_Lux' },
    { y: 1872, s: 6, titre: 'L\'autel venu de Toulouse', recit: 'L\'église de Lux achète un autel à Notre-Dame du Taur, à Toulouse. Il vient de la chapelle des Pénitents gris.', src: 'Ministère de la Culture, notice sur l\'autel de Lux', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002437' },
  ] },
  // Labruyère-Dorsa
  '31256': { L: [
    { y: 1700, s: 10, titre: 'La cloche', recit: 'C\'est la date de la cloche de l\'église de Labruyère-Dorsa.', src: 'Ministère de la Culture, notice sur la cloche de Labruyère-Dorsa', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000303' },
    { y: 1952, s: 6, titre: 'Le projet de halle', recit: 'Le 29 juin, la mairie de Labruyère-Dorsa décide de construire une halle. Elle est finie un ou deux ans plus tard.', src: 'Commune de Labruyère-Dorsa, page Patrimoine', url: 'https://mairie-labruyeredorsa.fr/fr/territoire/patrimoine.html' },
  ] },
  // Vieillevigne
  '31576': { L: [
    { y: 1640, s: 0, titre: 'La famille Garaud', recit: 'Le château de Vieillevigne et ses terres appartiennent à la famille Garaud. Elle les garde environ 80 ans.', src: 'Commune de Vieillevigne, page Le château', url: 'https://mairie-vieillevigne-31.fr/le-chateau/' },
    { y: 1720, s: 10, titre: 'Les terres vendues', recit: 'Après cette année-là, on vend les terres de Vieillevigne. Il ne reste au château qu\'une dizaine d\'hectares.', src: 'Commune de Vieillevigne, page Le château', url: 'https://mairie-vieillevigne-31.fr/le-chateau/' },
  ] },
  // Layrac-sur-Tarn
  '31288': { L: [
    { y: 1271, s: 0, titre: 'La bastide', recit: 'Vers cette année-là, Alphonse de Poitiers, frère du roi Saint Louis, fait de Layrac une bastide, une ville neuve.', src: 'Commune de Layrac-sur-Tarn, page d\'histoire', url: 'https://layracsurtarn.fr/fr/la-commune/histoire-1/histoire.html' },
    { y: 1568, s: 0, titre: 'Layrac prise par les protestants', recit: 'Pendant les guerres de Religion, les huguenots, c\'est-à-dire les protestants, s\'emparent de Layrac.', src: 'Commune de Layrac-sur-Tarn, page d\'histoire', url: 'https://layracsurtarn.fr/fr/la-commune/histoire-1/histoire.html' },
    { y: 1849, s: 10, titre: 'L\'église rebâtie', recit: 'On commence à reconstruire l\'église Saint-Blaise de Layrac. Les travaux durent cinq ans.', src: 'Commune de Layrac-sur-Tarn, page d\'histoire', url: 'https://layracsurtarn.fr/fr/la-commune/histoire-1/histoire.html' },
    { y: 1930, s: 6, titre: 'Le pont emporté', recit: 'Le Tarn en crue emporte le premier pont de Layrac.', src: 'Commune de Layrac-sur-Tarn, page d\'histoire', url: 'https://layracsurtarn.fr/fr/la-commune/histoire-1/histoire.html' },
  ] },
  // Aurin
  '31029': { L: [
    { y: 1950, s: 6, titre: 'Les peintures de l\'église', recit: 'François Bernadi peint les murs de l\'église d\'Aurin. Le jeune Carlos Pradal l\'aide. On y voit les paysages du Lauragais.', src: 'Ministère de la Culture, notice sur l\'église d\'Aurin', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000045' },
    { y: 1996, s: 5, titre: 'Bernadi revient', recit: 'François Bernadi restaure ses peintures de l\'église d\'Aurin. Il en ajoute dans la nef et sous le porche.', src: 'Ministère de la Culture, notice sur l\'église d\'Aurin', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000045' },
  ] },
  // Saleich
  '31521': { L: [
    { y: 1569, s: 0, titre: 'Le passage de Montgomery', recit: 'Fin juillet, les soldats protestants de Montgomery passent par Saleich. Ils brûlent et pillent.', src: 'Commune de Saleich, Histoire du village', url: 'https://www.saleich.fr/fr/education-jeunesse-1/restauration-scolaire.html' },
    { y: 1794, s: 10, titre: 'La chapelle mise à sac', recit: 'Pendant la Terreur, des agents venus de Saint-Gaudens mettent à sac la chapelle de Vallatès, à Saleich.', src: 'Commune de Saleich, Histoire du village', url: 'https://www.saleich.fr/fr/education-jeunesse-1/restauration-scolaire.html' },
    { y: 1854, s: 10, titre: 'Le choléra', recit: 'En octobre et novembre, le choléra frappe Saleich. Un journal de Saint-Gaudens compte 75 décès.', src: 'Commune de Saleich, Histoire du village', url: 'https://www.saleich.fr/fr/education-jeunesse-1/restauration-scolaire.html' },
    { y: 1922, s: 6, titre: 'L\'électricité', recit: 'L\'électricité arrive à Saleich.', src: 'Commune de Saleich, Histoire du village', url: 'https://www.saleich.fr/fr/education-jeunesse-1/restauration-scolaire.html' },
  ] },
  // Latoue
  '31278': { L: [
    { y: 1581, s: 0, titre: 'La tourelle du château', recit: 'Vers cette année-là, Simon de Latour fait bâtir une tourelle au château de Latoue. Un incendie l\'avait abîmé vers 1500.', src: 'Commune de Latoue, page Historique', url: 'https://mairie-latoue.fr/historique/' },
    { y: 1939, s: 6, titre: 'Le gaz jaillit', recit: 'Le 23 mai, un forage trouve du gaz à Latoue, au lieu-dit Pinat. C\'est le gisement dit de Saint-Marcet.', src: 'Commune de Latoue, page Historique', url: 'https://mairie-latoue.fr/historique/' },
    { y: 1972, s: 6, titre: 'La tour à péage démolie', recit: 'On démolit à Latoue une tour du treizième siècle. On y payait le péage, puis elle a servi de prison.', src: 'Commune de Latoue, page Historique', url: 'https://mairie-latoue.fr/historique/' },
  ] },
  // Sabonnères
  '31464': { L: [
    { y: 1027, s: 0, titre: 'L\'église donnée aux moines', recit: 'L\'église de Sabonnères est donnée à l\'abbaye de Lézat. C\'est la plus ancienne trace connue du village.', src: 'Commune de Sabonnères, page Histoire', url: 'https://www.sabonneres.fr/fr/le-village/histoire.html' },
    { y: 1240, s: 0, titre: 'La bastide et le château', recit: 'On construit la bastide et le château de Sabonnères.', src: 'Commune de Sabonnères, page Histoire', url: 'https://www.sabonneres.fr/fr/le-village/histoire.html' },
    { y: 1814, s: 10, titre: 'Wellington au Tardan', recit: 'Selon la tradition, le général anglais Wellington loge en mars au Tardan, à Sabonnères. C\'est peu avant la bataille de Toulouse.', src: 'Commune de Sabonnères, page Histoire', url: 'https://www.sabonneres.fr/fr/le-village/histoire.html' },
    { y: 1937, s: 6, titre: 'Le château retrouvé', recit: 'Des travaux font réapparaître les fondations du château de Sabonnères.', src: 'Commune de Sabonnères, page Histoire', url: 'https://www.sabonneres.fr/fr/le-village/histoire.html' },
  ] },
  // Esperce
  '31173': { L: [
    { y: 1591, s: 0, titre: 'La cloche', recit: 'C\'est la date de la cloche de l\'église d\'Esperce.', src: 'Ministère de la Culture, notice sur la cloche d\'Esperce', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000185' },
    { y: 1850, s: 10, titre: 'Le village des potiers', recit: 'Esperce compte trois ateliers de tuiles et de poteries, et 806 habitants.', src: 'Commune d\'Esperce, page de présentation', url: 'https://www.mairie-esperce.fr/esperce/' },
  ] },
  // Vaux
  '31570': { L: [
    { y: 1530, s: 0, titre: 'Une chapelle', recit: 'Une plaque gravée rappelle la construction d\'une chapelle dans l\'église de Vaux. Elle est aujourd\'hui dans l\'entrée de la mairie.', src: 'Ministère de la Culture, notice sur la plaque de l\'église de Vaux', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31001024' },
    { y: 1953, s: 6, titre: 'La nef rebâtie', recit: 'On détruit la nef de l\'église de Vaux, puis on la reconstruit.', src: 'Ministère de la Culture, notice sur la plaque de l\'église de Vaux', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31001024' },
  ] },
  // Izaut-de-l'Hôtel
  '31241': { L: [
    { y: 1640, s: 0, titre: 'Le village épargné par la peste', recit: 'Vers cette année-là, la peste ravage la région, mais pas Izaut. On bâtit alors une chapelle à saint Roch.', src: 'Monographie d\'Izaut-de-l\'Hôtel, par l\'instituteur J.-B. Moura, 1885', url: 'https://chateauizautdelhotel.fr/wp-content/uploads/2020/10/MONOGRAPHIE-Izaut-1885.pdf' },
    { y: 1836, s: 10, titre: 'L\'école des garçons', recit: 'Izaut ouvre son école communale de garçons. Celle des filles suit en 1881.', src: 'Monographie d\'Izaut-de-l\'Hôtel, par l\'instituteur J.-B. Moura, 1885', url: 'https://chateauizautdelhotel.fr/wp-content/uploads/2020/10/MONOGRAPHIE-Izaut-1885.pdf' },
    { y: 1875, s: 6, titre: 'Le Job déborde', recit: 'La rivière du Job déborde et inonde Izaut. La même année, on construit la mairie.', src: 'Monographie d\'Izaut-de-l\'Hôtel, par l\'instituteur J.-B. Moura, 1885', url: 'https://chateauizautdelhotel.fr/wp-content/uploads/2020/10/MONOGRAPHIE-Izaut-1885.pdf' },
    { y: 1885, s: 6, titre: 'L\'instituteur raconte', recit: 'Le 1er avril, l\'instituteur J.-B. Moura écrit l\'histoire d\'Izaut à la demande de l\'État.', src: 'Monographie d\'Izaut-de-l\'Hôtel, par l\'instituteur J.-B. Moura, 1885', url: 'https://chateauizautdelhotel.fr/wp-content/uploads/2020/10/MONOGRAPHIE-Izaut-1885.pdf' },
  ] },
  // Mervilla
  '31340': { L: [
    { y: 1577, s: 0, titre: 'Les Fieubet arrivent', recit: 'La famille Fieubet s\'installe à Mervilla. Elle achète la seigneurie.', src: 'Commune de Mervilla, page Histoire', url: 'https://mervilla.fr/fr/notre-village/histoire.html' },
    { y: 1603, s: 0, titre: 'La pierre des Fieubet', recit: 'C\'est la date de la pierre tombale d\'Arnaud de Fieubet et de sa femme, dans l\'église de Mervilla.', src: 'Ministère de la Culture, notice sur la dalle des Fieubet', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000376' },
  ] },
  // Figarol
  '31183': { L: [
    { y: 1251, s: 0, titre: 'Aux Templiers', recit: 'En décembre, Arnaud de Villeneuve et sa femme cèdent leurs droits sur Figarol aux Templiers de Montsaunès.', src: 'Hospitaliers de Saint-Jean, pages sur la Haute-Garonne', url: 'https://www.hospitaliers-saint-jean.com/departements/index.php?page=31' },
    { y: 1337, s: 0, titre: 'Les droits des habitants', recit: 'Le 20 octobre, Guillaume de la Tour accorde une charte aux consuls de Figarol. Les habitants peuvent se servir des bois du Vernet.', src: 'Hospitaliers de Saint-Jean, pages sur la Haute-Garonne', url: 'https://www.hospitaliers-saint-jean.com/departements/index.php?page=31' },
  ] },
  // Empeaux
  '31166': { L: [
    { y: 1607, s: 0, titre: 'Un nouveau seigneur', recit: 'François Cathala est seigneur d\'Empeaux et de Lamasquère.', src: 'Commune d\'Empeaux, L\'histoire de notre village', url: 'http://www.mairie-empeaux.fr/pages/le-village/l-histoire-de-notre-village.html' },
    { y: 1851, s: 10, titre: 'Le calvaire', recit: 'On dresse le calvaire d\'Empeaux.', src: 'Commune d\'Empeaux, L\'histoire de notre village', url: 'http://www.mairie-empeaux.fr/pages/le-village/l-histoire-de-notre-village.html' },
    { y: 1860, s: 6, titre: 'Le puits du village', recit: 'Vers cette année-là, on creuse le puits communal d\'Empeaux.', src: 'Commune d\'Empeaux, L\'histoire de notre village', url: 'http://www.mairie-empeaux.fr/pages/le-village/l-histoire-de-notre-village.html' },
  ] },
  // Montastruc-de-Salies
  '31357': { L: [
    { y: 1387, s: 0, titre: 'L\'église dans un vieux livre', recit: 'L\'église de Montastruc est citée dans une liste des paroisses.', src: 'Commune de Montastruc-de-Salies, page Patrimoine', url: 'https://www.mairie-montastruc-de-salies.fr/fr/mon-village-2/patrimoine-de-mon-village.html' },
    { y: 1768, s: 10, titre: 'La cloche', recit: 'C\'est la date de la cloche d\'une chapelle de Montastruc-de-Salies.', src: 'Ministère de la Culture, notice sur la cloche de Montastruc-de-Salies', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000398' },
    { y: 1996, s: 5, titre: 'Une amphore géante', recit: 'Une poterie de Montastruc fabrique une amphore de 1 200 kilos. Elle entre dans le livre Guinness des Records.', src: 'Commune de Montastruc-de-Salies, page Patrimoine', url: 'https://www.mairie-montastruc-de-salies.fr/fr/mon-village-2/patrimoine-de-mon-village.html' },
  ] },
  // Alan
  '31005': { L: [
    { y: 1270, s: 0, titre: 'La bastide', recit: 'Vers cette année-là, l\'évêque de Comminges et le sénéchal de Toulouse, qui représente le roi, créent la bastide d\'Alan, une ville neuve.', src: 'Volvestre Patrimoine, page sur Alan', url: 'https://volvestre-patrimoine.info/56-alan-le-village-et-le-chateau/' },
    { y: 1501, s: 0, titre: 'La mort de l\'évêque Jean de Foix', recit: 'Jean de Foix meurt cette année-là. Il avait fait de sa maison d\'Alan un palais de la Renaissance.', src: 'Volvestre Patrimoine, page sur Alan', url: 'https://volvestre-patrimoine.info/56-alan-le-village-et-le-chateau/' },
    { y: 1792, s: 10, titre: 'La halle', recit: 'On élève à Alan une grande halle. Elle prend la place du fossé du sud.', src: 'Volvestre Patrimoine, page sur Alan', url: 'https://volvestre-patrimoine.info/56-alan-le-village-et-le-chateau/' },
    { y: 1794, s: 10, titre: 'L\'hôpital de Lorette', recit: 'C\'est la date de l\'hôpital Notre-Dame de Lorette, à Alan, d\'après sa fiche. Des frères hospitaliers s\'y occupaient des malades.', src: 'Ministère de la Culture, notice sur l\'hôpital d\'Alan', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094261' },
  ] },
  // Espanès
  '31171': { L: [
    { y: 1560, s: 0, titre: 'Le château', recit: 'Vers cette année-là, Pierre Delpech commence le château d\'Espanès. Le village se forme autour.', src: 'Commune d\'Espanès, page Histoire et blason', url: 'https://espanes.fr/vivre-a-espanes/histoire-et-blason/' },
    { y: 1589, s: 0, titre: 'La cloche du château', recit: 'C\'est la date de la cloche du château d\'Espanès, faite par Louison, de Toulouse.', src: 'Commune d\'Espanès, page Histoire et blason', url: 'https://espanes.fr/vivre-a-espanes/histoire-et-blason/' },
    { y: 1639, s: 0, titre: 'Le moulin à vent', recit: 'Un texte signale un moulin à vent à Espanès. Les habitants devaient y moudre leur grain. Sa tour est encore là.', src: 'Ministère de la Culture, notice sur le château d\'Espanès', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094328' },
    { y: 1936, s: 6, titre: 'Le pigeonnier s\'écroule', recit: 'Le toit du pigeonnier du château d\'Espanès tombe.', src: 'Ministère de la Culture, notice sur le château d\'Espanès', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094328' },
  ] },
  // Arbas
  '31011': { L: [
    { y: 1247, s: 0, titre: 'Les droits des habitants', recit: 'Les religieuses de Longages donnent aux habitants d\'Arbas une charte. Ce texte fixe leurs droits.', src: 'Commune d\'Arbas, page Histoire et patrimoine', url: 'https://arbas.fr/?page_id=120' },
    { y: 1608, s: 0, titre: 'Le manoir', recit: 'On fonde le manoir d\'Arbas, la maison de la famille Maylin.', src: 'Commune d\'Arbas, page Histoire et patrimoine', url: 'https://arbas.fr/?page_id=120' },
    { y: 1772, s: 10, titre: 'Deux villages s\'en vont', recit: 'Fougaron et Herran se détachent d\'Arbas.', src: 'Commune d\'Arbas, page Histoire et patrimoine', url: 'https://arbas.fr/?page_id=120' },
    { y: 1908, s: 6, titre: 'Le nouveau clocher', recit: 'Un clocher en forme de tour remplace l\'ancien clocher-mur de l\'église d\'Arbas.', src: 'Commune d\'Arbas, page Histoire et patrimoine', url: 'https://arbas.fr/?page_id=120' },
    { y: 1921, s: 6, titre: 'Le monument aux morts', recit: 'Albert Ferran et Jean Money, deux Américains originaires d\'Arbas, font le monument aux morts de l\'église.', src: 'Ministère de la Culture, notice sur le monument aux morts d\'Arbas', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002196' },
  ] },
  // Ganties
  '31208': { L: [
    { y: 1829, s: 10, titre: 'Les premiers bains', recit: 'Le sieur Chaton ouvre un établissement de bains à Ganties, avec l\'accord du ministère.', src: 'Inventaire du patrimoine d\'Occitanie, dossier sur les bains de Couret et Ganties', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA31005882' },
    { y: 1900, s: 6, titre: 'Ganties-les-Bains', recit: 'Le propriétaire des bains de Ganties rachète ceux de Couret. Les deux ne font plus qu\'une station.', src: 'Inventaire du patrimoine d\'Occitanie, dossier sur les bains de Couret et Ganties', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA31005882' },
    { y: 1911, s: 6, titre: 'Mille cent curistes', recit: 'La station de Ganties-les-Bains reçoit 1 100 personnes venues se soigner. Elle ferme au début de la Grande Guerre.', src: 'Inventaire du patrimoine d\'Occitanie, dossier sur les bains de Couret et Ganties', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA31005882' },
  ] },
  // Cier-de-Rivière
  '31143': { L: [
    { y: 1825, s: 10, titre: 'La pierre d\'Andostein', recit: 'Une plaque de marbre antique trouvée à Cier entre au musée Saint-Raymond de Toulouse. Elle porte le nom d\'Andostein.', src: 'Village de Cier-de-Rivière, page Patrimoine', url: 'https://cierderiviere.jimdofree.com/le-village/patrimoine/' },
    { y: 1857, s: 10, titre: 'La chapelle de Germaine', recit: 'Après une épidémie de choléra, l\'abbé Omer Bernadet fait bâtir à Cier une chapelle pour Germaine, la bergère de Pibrac.', src: 'Village de Cier-de-Rivière, page Patrimoine', url: 'https://cierderiviere.jimdofree.com/le-village/patrimoine/' },
    { y: 1879, s: 6, titre: 'Le lavoir', recit: 'On construit le lavoir de Cier. C\'est le maire, M. Cazaux, qui l\'a voulu.', src: 'Village de Cier-de-Rivière, page Patrimoine', url: 'https://cierderiviere.jimdofree.com/le-village/patrimoine/' },
  ] },
  // Saint-Bertrand-de-Comminges
  '31472': { L: [
    { y: 585, s: 0, titre: 'La ville assiégée', recit: 'Gondovald veut devenir roi. L\'armée du roi Gontran l\'assiège dans la ville. Gondovald est trahi et tué.', src: 'Escòla Gaston Febus, article sur Saint-Bertrand-de-Comminges', url: 'https://escolagastonfebus.com/histoire/de-lugdunum-convenarum-a-saint-bertrand/' },
    { y: 1083, s: 0, titre: 'L\'évêque Bertrand', recit: 'Bertrand de l\'Isle devient évêque. Il fait bâtir la cathédrale. La ville porte aujourd\'hui son nom.', src: 'Comité du tourisme de la Haute-Garonne, brochure sur Saint-Bertrand-de-Comminges', url: 'https://cdt31.media.tourinsoft.eu/upload/SAINT-BERTRAND-DE-COMMINGES-web-2.pdf' },
    { y: 1222, s: 0, titre: 'Un nouveau nom', recit: 'La ville prend le nom de Saint-Bertrand-de-Comminges. L\'évêque Bertrand était devenu saint quatre ans plus tôt.', src: 'Escòla Gaston Febus, article sur Saint-Bertrand-de-Comminges', url: 'https://escolagastonfebus.com/histoire/de-lugdunum-convenarum-a-saint-bertrand/' },
    { y: 1305, s: 0, titre: 'Un évêque devient pape', recit: 'Bertrand de Got, ancien évêque de Comminges, devient le pape Clément V. Il a lancé la grande église gothique.', src: 'Escòla Gaston Febus, article sur Saint-Bertrand-de-Comminges', url: 'https://escolagastonfebus.com/histoire/de-lugdunum-convenarum-a-saint-bertrand/' },
    { y: 1535, s: 0, titre: 'Les stalles en bois sculpté', recit: 'On finit les stalles de la cathédrale, les sièges sculptés du chœur. L\'évêque Jean de Mauléon les avait demandées.', src: 'Comité du tourisme de la Haute-Garonne, brochure sur Saint-Bertrand-de-Comminges', url: 'https://cdt31.media.tourinsoft.eu/upload/SAINT-BERTRAND-DE-COMMINGES-web-2.pdf' },
    { y: 1586, s: 0, titre: 'La ville prise', recit: 'Pendant les guerres de Religion, les huguenots, c\'est-à-dire les protestants, occupent Saint-Bertrand pendant sept semaines.', src: 'Escòla Gaston Febus, article sur Saint-Bertrand-de-Comminges', url: 'https://escolagastonfebus.com/histoire/de-lugdunum-convenarum-a-saint-bertrand/' },
    { y: 1790, s: 10, titre: 'La fin de l\'évêché', recit: 'L\'évêché de Comminges est supprimé.', src: 'Escòla Gaston Febus, article sur Saint-Bertrand-de-Comminges', url: 'https://escolagastonfebus.com/histoire/de-lugdunum-convenarum-a-saint-bertrand/' },
    { y: 1926, s: 6, titre: 'Le trésor des Romains', recit: 'Les fouilles menées par l\'instituteur Bertrand Sapène font réapparaître un trophée du temps de l\'empereur Auguste.', src: 'Escòla Gaston Febus, article sur Saint-Bertrand-de-Comminges', url: 'https://escolagastonfebus.com/histoire/de-lugdunum-convenarum-a-saint-bertrand/' },
    { y: 1975, s: 6, titre: 'Le festival', recit: 'Le festival du Comminges est créé à Saint-Bertrand.', src: 'Comité du tourisme de la Haute-Garonne, brochure sur Saint-Bertrand-de-Comminges', url: 'https://cdt31.media.tourinsoft.eu/upload/SAINT-BERTRAND-DE-COMMINGES-web-2.pdf' },
  ] },
  // Vendine
  '31571': { L: [
    { y: 1942, s: 6, titre: 'Une maison refuge', recit: 'En juin, des sœurs prêtent leur maison de Vendine au réseau de l\'archevêque Saliège. Une quarantaine d\'enfants espagnols et juifs sortis des camps y vivent à l\'abri.', src: 'Haute-Garonne Tourisme, page sur la Maison de Vendine', url: 'https://www.hautegaronnetourisme.com/activites/maison-de-vendine/' },
    { y: 1943, s: 6, titre: 'La maison ferme', recit: 'En octobre, la Gestapo menace. La maison de Vendine ferme. Les enfants sont placés ailleurs pour être protégés.', src: 'Haute-Garonne Tourisme, page sur la Maison de Vendine', url: 'https://www.hautegaronnetourisme.com/activites/maison-de-vendine/' },
    { y: 2024, s: 5, titre: 'La plaque', recit: 'Le 2 juin, on pose une plaque sur la mairie de Vendine. Elle rappelle la maison refuge.', src: 'Haute-Garonne Tourisme, page sur la Maison de Vendine', url: 'https://www.hautegaronnetourisme.com/activites/maison-de-vendine/' },
  ] },
  // Varennes
  '31568': { L: [
    { y: 1398, s: 0, titre: 'Un nouveau seigneur', recit: 'Le roi Charles VI a confisqué les terres de Varennes. Pierre-Raimond de Puybusque les reçoit.', src: 'Commune des Varennes, page La commune', url: 'https://varennes31450.fr/la-commune/' },
    { y: 1596, s: 0, titre: 'Le château', recit: 'Claude de Saint-Félix fait construire le château de Varennes. Une autre source dit 1582.', src: 'Commune des Varennes, page La commune', url: 'https://varennes31450.fr/la-commune/' },
    { y: 1778, s: 10, titre: 'La porte de l\'église', recit: 'Cette date se lit sur l\'entrée de l\'église de Varennes. Le reste a été rebâti en 1856.', src: 'Commune des Varennes, page La commune', url: 'https://varennes31450.fr/la-commune/' },
    { y: 1793, s: 10, titre: 'Les tours à abattre', recit: 'Pendant la Révolution, Malarmé, envoyé en Haute-Garonne, ordonne d\'abattre les tours du château de Varennes.', src: 'Commune des Varennes, page La commune', url: 'https://varennes31450.fr/la-commune/' },
  ] },
  // Mauvaisin
  '31332': { L: [
    { y: 1783, s: 10, titre: 'Un calice', recit: 'C\'est la date du calice de l\'église de Mauvaisin, une coupe pour la messe. Jean-Baptiste Arthaud l\'a fait à Toulouse.', src: 'Ministère de la Culture, notice sur le calice de Mauvaisin', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002443' },
    { y: 1790, s: 10, titre: 'Jean Albert, maire', recit: 'Pendant la Révolution, Jean Albert est maire de Mauvaisin.', src: 'Geneawiki, page sur Mauvaisin', url: 'https://fr.geneawiki.com/wiki/31332_-_Mauvaisin' },
  ] },
  // Sainte-Livrade
  '31496': { L: [
    { y: 1604, s: 0, titre: 'Le curé donne aux pauvres', recit: 'Le curé de Sainte-Livrade laisse aux pauvres son château, son pigeonnier et ses terres. Ses héritiers font un long procès.', src: 'Commune de Sainte-Livrade, page d\'histoire', url: 'https://sainte-livrade31.fr/?art=37&page=5' },
    { y: 1801, s: 10, titre: 'Pas de pont sur la Save', recit: 'Sainte-Livrade demande à changer de canton. Les habitants n\'ont pas de pont pour passer la Save.', src: 'Commune de Sainte-Livrade, De l\'Empire à nos jours', url: 'https://www.sainte-livrade31.fr/?page=5&art=36' },
  ] },
  // Fos
  '31190': { L: [
    { y: 1772, s: 10, titre: 'L\'inondation', recit: 'Une inondation abîme l\'ancienne église de Fos.', src: 'Ministère de la Culture, notice sur l\'église de Fos', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094332' },
    { y: 1777, s: 10, titre: 'La nouvelle église', recit: 'On construit une nouvelle église à Fos, au même endroit que l\'ancienne.', src: 'Ministère de la Culture, notice sur l\'église de Fos', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094332' },
    { y: 1907, s: 6, titre: 'L\'église change', recit: 'On transforme l\'église de Fos. Elle perd son bas-côté nord.', src: 'Ministère de la Culture, notice sur l\'église de Fos', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094332' },
  ] },
  // Roumens
  '31463': { L: [
    { y: 1249, s: 0, titre: 'Les premiers consuls', recit: 'Roumens obtient ses propres consuls, des habitants qui gèrent le village.', src: 'Commune de Roumens, page Histoire', url: 'https://www.mairie-roumens.fr/decouvrir-roumens/roumens-en-bref/histoire-de-roumens/' },
    { y: 1387, s: 0, titre: 'Le village acheté', recit: 'Guilhem de la Baille achète la seigneurie de Roumens.', src: 'Commune de Roumens, page Histoire', url: 'https://www.mairie-roumens.fr/decouvrir-roumens/roumens-en-bref/histoire-de-roumens/' },
    { y: 1694, s: 0, titre: 'Les travaux de l\'église', recit: 'On fait de grands travaux à l\'église de Roumens. Une cloche est dédiée à saint Roch.', src: 'Commune de Roumens, page Histoire', url: 'https://www.mairie-roumens.fr/decouvrir-roumens/roumens-en-bref/histoire-de-roumens/' },
    { y: 1782, s: 10, titre: 'À la place du château', recit: 'Louis de Falguerolles cède l\'emplacement du château de Roumens à Pierre Ramond, le forgeron.', src: 'Commune de Roumens, page Histoire', url: 'https://www.mairie-roumens.fr/decouvrir-roumens/roumens-en-bref/histoire-de-roumens/' },
    { y: 1910, s: 6, titre: 'Une nouvelle cloche', recit: 'Une nouvelle cloche est posée à Roumens. Une autre la rejoint en 1911. Elles viennent des frères Vinel, de Toulouse.', src: 'Commune de Roumens, page Histoire', url: 'https://www.mairie-roumens.fr/decouvrir-roumens/roumens-en-bref/histoire-de-roumens/' },
  ] },
  // Cambiac
  '31102': { L: [
    { y: 1669, s: 0, titre: 'La cloche', recit: 'C\'est la date de la cloche de l\'église de Cambiac.', src: 'Ministère de la Culture, notice sur la cloche de Cambiac', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000080' },
    { y: 1691, s: 0, titre: 'Le moulin à vent', recit: 'On construit le moulin à vent de Cambiac.', src: 'Journées du patrimoine, page sur le village de Cambiac', url: 'https://www.journees-du-patrimoine.com/SITE/village-cambiac--cambiac-342866.htm' },
    { y: 1960, s: 6, titre: 'Le moulin s\'arrête', recit: 'Le moulin à vent de Cambiac cesse de tourner.', src: 'Journées du patrimoine, page sur le village de Cambiac', url: 'https://www.journees-du-patrimoine.com/SITE/village-cambiac--cambiac-342866.htm' },
  ] },
  // Aignes
  '31002': { L: [
    { y: 1230, s: 0, titre: 'Les terres données', recit: 'En août, Raymond de Baulan et sa femme Sausse donnent leurs droits aux chevaliers de Saint-Jean.', src: 'Village d\'Aignes, page d\'histoire', url: 'https://aignes.org/histoire-de-notre-village/' },
    { y: 1242, s: 0, titre: 'Les droits des habitants', recit: 'En mai, Guillaume de Barèges, prieur de Toulouse, accorde à Aignes une charte. Ce texte donne des droits aux habitants.', src: 'Village d\'Aignes, page d\'histoire', url: 'https://aignes.org/histoire-de-notre-village/' },
    { y: 1523, s: 0, titre: 'L\'église à rebâtir', recit: 'Le parlement de Toulouse condamne le commandeur Gérard de Massas à reconstruire l\'église d\'Aignes.', src: 'Village d\'Aignes, page d\'histoire', url: 'https://aignes.org/histoire-de-notre-village/' },
    { y: 1688, s: 0, titre: 'Le peintre du Capitole', recit: 'Guillaume Cammas naît cette année-là. C\'est lui qui dessine plus tard la façade du Capitole de Toulouse.', src: 'Village d\'Aignes, page d\'histoire', url: 'https://aignes.org/histoire-de-notre-village/' },
    { y: 1882, s: 6, titre: 'Aignes redevient commune', recit: 'En juillet, Aignes redevient une commune, avec Lapeyre.', src: 'Village d\'Aignes, page d\'histoire', url: 'https://aignes.org/histoire-de-notre-village/' },
  ] },
  // Sengouagnet
  '31544': { L: [
    { y: 1835, s: 10, titre: 'Sengouagnet devient commune', recit: 'Vers cette année-là, Sengouagnet se sépare d\'Aspet et devient une commune.', src: 'Geneawiki, page sur Sengouagnet', url: 'https://fr.geneawiki.com/index.php/31544_-_Sengouagnet' },
    { y: 1945, s: 6, titre: 'L\'oratoire', recit: 'On bâtit à Sengouagnet l\'oratoire de Notre-Dame d\'Esplas, un petit lieu de prière.', src: 'Communauté de communes Cagire Garonne Salat, page sur Sengouagnet', url: 'https://cagiregaronnesalat.fr/communes/sengouagnet/' },
  ] },
  // Boutx
  '31085': { L: [
    { y: 1965, s: 6, titre: 'Le Mourtis', recit: 'La station de ski du Mourtis est créée à Boutx, à l\'initiative des communes locales.', src: 'Alti-Mag, page sur la station du Mourtis', url: 'https://www.alti-mag.com/stations/le-mourtis' },
    { y: 1974, s: 6, titre: 'Couledoux rejoint Boutx', recit: 'La commune de Couledoux est réunie à Boutx.', src: 'Insee, fiche de la commune de Couledoux', url: 'https://www.insee.fr/fr/metadonnees/cog/commune/COM31154-couledoux' },
  ] },
  // Couret
  '31155': { L: [
    { y: 1523, s: 0, titre: 'La cloche', recit: 'C\'est la date de la cloche de l\'église Saint-Jean-Baptiste de Couret.', src: 'Ministère de la Culture, notice sur la cloche de Couret', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002345' },
    { y: 1836, s: 10, titre: 'Les bains de Couret', recit: 'Le sieur Ribet ouvre des bains à Couret, à côté de ceux de Ganties.', src: 'Inventaire du patrimoine d\'Occitanie, dossier sur les bains de Couret et Ganties', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA31005882' },
    { y: 1843, s: 10, titre: 'La chapelle des bains', recit: 'Ribet fait construire une chapelle près des bains de Couret. Elle est finie en 1846.', src: 'Inventaire du patrimoine d\'Occitanie, dossier sur les bains de Couret et Ganties', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA31005882' },
    { y: 1869, s: 6, titre: 'L\'hôtel et les bains rebâtis', recit: 'On reconstruit les bains de Couret et leur hôtel.', src: 'Inventaire du patrimoine d\'Occitanie, dossier sur les bains de Couret et Ganties', url: 'https://inventaire.patrimoines.laregion.fr/dossier/IA31005882' },
  ] },
  // Caragoudes
  '31105': { L: [
    { y: 1598, s: 0, titre: 'La cloche', recit: 'C\'est la date de la cloche de l\'église de Caragoudes.', src: 'Ministère de la Culture, notice sur la cloche de Caragoudes', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000082' },
    { y: 1769, s: 10, titre: 'Le moulin de la Paillasse', recit: 'La famille Jonquières devient propriétaire du moulin à vent de Caragoudes. Elle le garde jusqu\'en 1963.', src: 'Ministère de la Culture, notice sur le moulin de Caragoudes', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094302' },
    { y: 1796, s: 10, titre: 'Une date dans le moulin', recit: 'Cette date se lit sur une pièce du mécanisme du moulin de la Paillasse, à Caragoudes.', src: 'Ministère de la Culture, notice sur le moulin de Caragoudes', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094302' },
    { y: 1993, s: 5, titre: 'Le moulin consolidé', recit: 'On consolide la tour du moulin de la Paillasse, à Caragoudes.', src: 'Ministère de la Culture, notice sur le moulin de Caragoudes', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094302' },
  ] },
  // Touille
  '31554': { L: [
    { y: 1865, s: 6, titre: 'Les pierres de Bonnefont', recit: 'Touille achète une partie de la façade de l\'abbaye de Bonnefont, en ruine. Il faut 88 voyages pour apporter les pierres. Elles ornent l\'église.', src: 'Ô Pyrénées, page sur l\'église de Touille', url: 'https://opyrenees.fr/eglise-saint-fereol-touille/' },
    { y: 1926, s: 6, titre: 'L\'église protégée', recit: 'Le 9 novembre, l\'église de Touille est protégée comme monument historique.', src: 'Ministère de la Culture, notice sur l\'église de Touille', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094493' },
  ] },
  // Castelnau-Picampeau
  '31119': { L: [
    { y: 1254, s: 0, titre: 'L\'église des Hospitaliers', recit: 'Le 4 mai, l\'église de Sainte-Barbe, près de Castelnau, passe aux Hospitaliers, des moines soldats.', src: 'Castelnau-Picampeau, son histoire', url: 'http://castelnau.picampeau.pagesperso-orange.fr/Commune/historique.html' },
    { y: 1567, s: 0, titre: 'L\'église', recit: 'On décide de construire l\'église de Castelnau-Picampeau.', src: 'Castelnau-Picampeau, son histoire', url: 'http://castelnau.picampeau.pagesperso-orange.fr/Commune/historique.html' },
    { y: 1788, s: 10, titre: 'Les derniers consuls', recit: 'Le seigneur de Siregand fait élire quatre consuls pour gérer le village. Deux ans après, Jean Cassaigne devient le premier maire.', src: 'Castelnau-Picampeau, son histoire', url: 'http://castelnau.picampeau.pagesperso-orange.fr/Commune/historique.html' },
    { y: 1831, s: 10, titre: 'L\'instituteur', recit: 'Un instituteur s\'installe à Castelnau-Picampeau.', src: 'Castelnau-Picampeau, son histoire', url: 'http://castelnau.picampeau.pagesperso-orange.fr/Commune/historique.html' },
  ] },
  // Saint-Christaud
  '31474': { L: [
    { y: 1500, s: 0, titre: 'La deuxième église', recit: 'Vers cette année-là, on construit une nouvelle église à Saint-Christaud. Il en reste le clocher-mur et la crypte.', src: 'Volvestre Patrimoine, L\'église de Saint-Christaud', url: 'http://volvestre-patrimoine.info/03leglise-de-saint-christaud/' },
    { y: 1880, s: 6, titre: 'L\'église plus haute', recit: 'Vers cette année-là, on rehausse l\'église de Saint-Christaud. On lui donne une voûte en briques.', src: 'Volvestre Patrimoine, L\'église de Saint-Christaud', url: 'http://volvestre-patrimoine.info/03leglise-de-saint-christaud/' },
    { y: 2005, s: 5, titre: 'L\'église restaurée', recit: 'De grands travaux changent la voûte de l\'église de Saint-Christaud.', src: 'Volvestre Patrimoine, L\'église de Saint-Christaud', url: 'http://volvestre-patrimoine.info/03leglise-de-saint-christaud/' },
  ] },
  // Auzas
  '31034': { L: [
    { y: 1545, s: 0, titre: 'Les bois du village', recit: 'L\'abbaye de Bonnefont donne à Auzas les bois communaux.', src: 'Commune d\'Auzas, Histoire d\'Auzas', url: 'https://auzas.fr/_attachment/histoire-article/histoire%20d\'auzas.pdf?download=true' },
    { y: 1745, s: 10, titre: 'La deuxième église', recit: 'Le 5 décembre, on bénit la deuxième église d\'Auzas.', src: 'Commune d\'Auzas, Histoire d\'Auzas', url: 'https://auzas.fr/_attachment/histoire-article/histoire%20d\'auzas.pdf?download=true' },
    { y: 1836, s: 10, titre: 'Partir en Amérique', recit: 'À partir de cette année-là, 27 enfants d\'Auzas partent vivre en Amérique, jusqu\'en 1859.', src: 'Commune d\'Auzas, Histoire d\'Auzas', url: 'https://auzas.fr/_attachment/histoire-article/histoire%20d\'auzas.pdf?download=true' },
    { y: 1902, s: 6, titre: 'L\'église rebâtie', recit: 'On reconstruit l\'église d\'Auzas. L\'archevêque Mgr Germain vient la consacrer le 27 mai.', src: 'Commune d\'Auzas, Histoire d\'Auzas', url: 'https://auzas.fr/_attachment/histoire-article/histoire%20d\'auzas.pdf?download=true' },
    { y: 2011, s: 5, titre: 'Des amis en Mongolie', recit: 'En octobre, Auzas se jumelle avec Bulgan, en Mongolie.', src: 'Commune d\'Auzas, Histoire d\'Auzas', url: 'https://auzas.fr/_attachment/histoire-article/histoire%20d\'auzas.pdf?download=true' },
  ] },
  // Sepx
  '31545': { L: [
    { y: 1136, s: 0, titre: 'L\'abbaye de Bonnefont', recit: 'Des moines fondent l\'abbaye de Bonnefont. Ses restes sont sur les communes de Sepx et de Proupiary.', src: 'Commune de Sepx, page sur l\'abbaye de Bonnefont', url: 'https://www.sepx.fr/2113-l-abbaye-de-bonnefont.html' },
    { y: 1877, s: 6, titre: 'L\'église agrandie', recit: 'On commence de longs travaux à l\'église de Sepx. On l\'agrandit et on refait sa voûte.', src: 'Ministère de la Culture, notice sur l\'église de Sepx', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094491' },
    { y: 1890, s: 6, titre: 'La porte de l\'église', recit: 'On perce le portail de l\'église de Sepx.', src: 'Ministère de la Culture, notice sur l\'église de Sepx', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094491' },
  ] },
  // Arnaud-Guilhem
  '31018': { L: [
    { y: 1136, s: 0, titre: 'Le village des moines', recit: 'On fonde l\'abbaye de Bonnefont. Arnaud-Guilhem en dépend jusqu\'en 1790.', src: 'Commune d\'Arnaud-Guilhem, page Un peu d\'histoire', url: 'https://www.arnaud-guilhem.fr/mairie-darnaud-guilhem/histoire-dag/' },
    { y: 1793, s: 10, titre: 'Mont-Raisin', recit: 'Pendant la Révolution, le village change de nom. Arnaud-Guilhem devient Mont-Raisin. Il reprend son nom en décembre 1794.', src: 'Commune d\'Arnaud-Guilhem, page Un peu d\'histoire', url: 'https://www.arnaud-guilhem.fr/mairie-darnaud-guilhem/histoire-dag/' },
    { y: 1859, s: 10, titre: 'Picheloup', recit: 'Le 23 juin, quatre jeunes paysannes disent voir la Vierge à Picheloup. L\'archevêque de Toulouse n\'y croit pas.', src: 'Commune d\'Arnaud-Guilhem, page Un peu d\'histoire', url: 'https://www.arnaud-guilhem.fr/mairie-darnaud-guilhem/histoire-dag/' },
    { y: 1885, s: 6, titre: 'L\'école', recit: 'On commence à construire l\'école d\'Arnaud-Guilhem.', src: 'Commune d\'Arnaud-Guilhem, page Un peu d\'histoire', url: 'https://www.arnaud-guilhem.fr/mairie-darnaud-guilhem/histoire-dag/' },
  ] },
  // Albiac
  '31006': { L: [
    { y: 1271, s: 0, titre: 'Les seigneurs d\'Albiac', recit: 'Des textes citent deux seigneurs du lieu, Armaldus Guillelmi et Atho d\'Albiac.', src: 'Commune d\'Albiac, L\'histoire d\'Albiac', url: 'https://mairie-albiac31.fr/lhistoire-dalbiac/' },
    { y: 1306, s: 0, titre: 'Albiac change de maître', recit: 'Albiac appartenait au roi. Le village passe aux vicomtes de Caraman.', src: 'Commune d\'Albiac, L\'histoire d\'Albiac', url: 'https://mairie-albiac31.fr/lhistoire-dalbiac/' },
    { y: 1418, s: 0, titre: 'Amiel de Villèle', recit: 'Amiel de Villèle est le seigneur d\'Albiac.', src: 'Commune d\'Albiac, L\'histoire d\'Albiac', url: 'https://mairie-albiac31.fr/lhistoire-dalbiac/' },
  ] },
  // Mondouzil
  '31352': { L: [
    { y: 1570, s: 0, titre: 'L\'église abîmée', recit: 'Pendant les guerres de Religion, des soldats protestants abîment l\'église de Mondouzil.', src: 'Commune de Mondouzil, L\'histoire de notre village', url: 'https://www.mairie-mondouzil.fr/l-histoire-de-notre-village' },
    { y: 1869, s: 6, titre: 'La paroisse s\'en va', recit: 'L\'église de Mondouzil perd sa place. La paroisse passe à Beaupuy, où l\'on bâtit une église neuve.', src: 'Commune de Mondouzil, L\'histoire de notre village', url: 'https://www.mairie-mondouzil.fr/l-histoire-de-notre-village' },
    { y: 1922, s: 6, titre: 'L\'église rouvre', recit: 'L\'église de Mondouzil rouvre. On y dit de nouveau la messe.', src: 'Commune de Mondouzil, L\'histoire de notre village', url: 'https://www.mairie-mondouzil.fr/l-histoire-de-notre-village' },
  ] },
  // Boussan
  '31083': { L: [
    { y: 1757, s: 10, titre: 'La cloche', recit: 'C\'est la date de la cloche de l\'église de Boussan.', src: 'Ministère de la Culture, notice sur la cloche de Boussan', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002232' },
    { y: 1818, s: 10, titre: 'Le château vendu', recit: 'Cyrus de Timbrune vend le château de la Nine, à Boussan. Jean-Dominique Laudet, un négociant de Mirande, l\'achète.', src: 'Ministère de la Culture, notice sur le château de la Nine', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000128' },
    { y: 1861, s: 6, titre: 'Un maire au conseil général', recit: 'Julien Laudet, maire de Boussan, devient conseiller général du canton d\'Aurignac.', src: 'Ministère de la Culture, notice sur le château de la Nine', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000128' },
  ] },
  // Castelbiague
  '31114': { L: [
    { y: 1613, s: 0, titre: 'Le moulin de Sarrieu', recit: 'Jean de Sarrieu fonde le moulin qui porte son nom, à Castelbiague.', src: 'Communauté de communes Cagire Garonne Salat, page sur Castelbiague', url: 'https://cagiregaronnesalat.fr/communes/castelbiague/' },
    { y: 1849, s: 10, titre: 'La chapelle', recit: 'On finit la chapelle Notre-Dame de Pitié, à Castelbiague. Elle sert aujourd\'hui aux mariages et aux élections.', src: 'Communauté de communes Cagire Garonne Salat, page sur Castelbiague', url: 'https://cagiregaronnesalat.fr/communes/castelbiague/' },
    { y: 1873, s: 6, titre: 'Le pont des Murrets', recit: 'Un pont remplace la vieille passerelle en bois de Castelbiague.', src: 'Communauté de communes Cagire Garonne Salat, page sur Castelbiague', url: 'https://cagiregaronnesalat.fr/communes/castelbiague/' },
    { y: 1887, s: 6, titre: 'L\'église neuve', recit: 'On inaugure l\'église Notre-Dame de l\'Assomption, à Castelbiague.', src: 'Communauté de communes Cagire Garonne Salat, page sur Castelbiague', url: 'https://cagiregaronnesalat.fr/communes/castelbiague/' },
    { y: 1910, s: 6, titre: 'La fontaine des Gaouats', recit: 'C\'est la date de cette fontaine de pierre, à Castelbiague.', src: 'Communauté de communes Cagire Garonne Salat, page sur Castelbiague', url: 'https://cagiregaronnesalat.fr/communes/castelbiague/' },
  ] },
  // Drudas
  '31164': { L: [
    { y: 1584, s: 0, titre: 'La cloche', recit: 'C\'est la date de la plus ancienne des deux cloches classées de l\'église de Drudas. L\'autre est de 1653.', src: 'Ministère de la Culture, notice sur les cloches de Drudas', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000177' },
    { y: 1771, s: 10, titre: 'L\'église neuve', recit: 'On construit l\'église de Drudas. Son architecte a aussi dessiné le château.', src: 'Communauté de communes des Hauts Tolosans, page sur Drudas', url: 'https://www.hautstolosans.fr/nous-connaitre/territoire/29-communes/drudas/' },
    { y: 1774, s: 10, titre: 'Le château', recit: 'Le château de Drudas est terminé. Il appartient à la famille de Rességuier. D\'autres sources le datent un peu plus tard.', src: 'Haute-Garonne Tourisme, page sur le château de Drudas', url: 'https://www.hautegaronnetourisme.com/activites/chateau-de-drudas/' },
  ] },
  // Maurens
  '31329': { L: [
    { y: 1521, s: 0, titre: 'Le porche de l\'église', recit: 'C\'est la date du porche de l\'église de Maurens.', src: 'Ministère de la Culture, notice sur l\'église de Maurens', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094378' },
    { y: 1845, s: 10, titre: 'Le clocher et les voûtes', recit: 'On refait le clocher et les voûtes de l\'église de Maurens. Elle avait souffert des guerres de Religion.', src: 'Ministère de la Culture, notice sur l\'église de Maurens', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094378' },
  ] },
  // Seilhan
  '31542': { L: [
    { y: 1768, s: 10, titre: 'La route du roi', recit: 'On commence la route royale du Bazert à Valentine. Des opposants gênent les travaux.', src: 'Commune de Seilhan, page Histoire', url: 'https://mairie-seilhan31.fr/fr/la-commune/histoire.html' },
    { y: 1773, s: 10, titre: 'Le pèlerin arrêté', recit: 'Benoît-Joseph Labre va à Compostelle. Il aide un blessé. On le met pourtant en prison, puis on le libère. Il devient saint en 1881.', src: 'Commune de Seilhan, page Histoire', url: 'https://mairie-seilhan31.fr/fr/la-commune/histoire.html' },
    { y: 1848, s: 10, titre: 'L\'église', recit: 'On construit l\'église de Seilhan, avec l\'aide du baron de Lassus.', src: 'Commune de Seilhan, page Histoire', url: 'https://mairie-seilhan31.fr/fr/la-commune/histoire.html' },
    { y: 1896, s: 6, titre: 'Seilhan devient commune', recit: 'Le 27 novembre, une loi fait de Seilhan une commune.', src: 'Commune de Seilhan, page Histoire', url: 'https://mairie-seilhan31.fr/fr/la-commune/histoire.html' },
  ] },
  // Cabanac-Séguenville
  '31096': { L: [
    { y: 1818, s: 10, titre: 'Lamotte-Cabanne rejoint Cabanac', recit: 'La petite commune de Lamotte-Cabanne est réunie à Cabanac.', src: 'Geneawiki, page sur Cabanac-Séguenville', url: 'https://fr.geneawiki.com/wiki/31096_-_Cabanac-S%C3%A9guenville' },
    { y: 1833, s: 10, titre: 'Séguenville rejoint Cabanac', recit: 'La commune de Séguenville est réunie à son tour à Cabanac.', src: 'Geneawiki, page sur Cabanac-Séguenville', url: 'https://fr.geneawiki.com/wiki/31096_-_Cabanac-S%C3%A9guenville' },
    { y: 1929, s: 6, titre: 'Le nom d\'aujourd\'hui', recit: 'Cabanac prend le nom de Cabanac-Séguenville.', src: 'Geneawiki, page sur Cabanac-Séguenville', url: 'https://fr.geneawiki.com/wiki/31096_-_Cabanac-S%C3%A9guenville' },
  ] },
  // Bellegarde-Sainte-Marie
  '31061': { L: [
    { y: 1117, s: 0, titre: 'Marie Desclassan', recit: 'Marie Desclassan meurt cette année-là. Selon la tradition, elle vivait seule dans le vallon. Des pèlerins y viennent ensuite.', src: 'Comptoir des Abbayes, page sur Sainte-Marie du Désert', url: 'https://comptoir-des-abbayes.fr/abbaye-de-le-desert/' },
    { y: 1819, s: 10, titre: 'La chapelle', recit: 'En avril, l\'abbé Lasserre commence à rebâtir la chapelle du Désert.', src: 'Comptoir des Abbayes, page sur Sainte-Marie du Désert', url: 'https://comptoir-des-abbayes.fr/abbaye-de-le-desert/' },
    { y: 1852, s: 10, titre: 'L\'arrivée des moines', recit: 'Le 21 décembre, le père Bernard et quatre frères arrivent de l\'abbaye d\'Aiguebelle. Ils s\'installent à Sainte-Marie du Désert.', src: 'Comptoir des Abbayes, page sur Sainte-Marie du Désert', url: 'https://comptoir-des-abbayes.fr/abbaye-de-le-desert/' },
    { y: 1861, s: 6, titre: 'L\'abbaye', recit: 'Le 15 février, la maison des moines devient une abbaye.', src: 'Comptoir des Abbayes, page sur Sainte-Marie du Désert', url: 'https://comptoir-des-abbayes.fr/abbaye-de-le-desert/' },
    { y: 2020, s: 5, titre: 'Le départ des moines', recit: 'Le 4 octobre, les huit moines quittent l\'abbaye. Ils la confient au Village de François.', src: 'Comptoir des Abbayes, page sur Sainte-Marie du Désert', url: 'https://comptoir-des-abbayes.fr/abbaye-de-le-desert/' },
  ] },
  // Saint-Frajou
  '31482': { L: [
    { y: 1701, s: 10, titre: 'Un chirurgien célèbre', recit: 'Jacques Daran naît à Saint-Frajou. Il devient chirurgien, et il est anobli en 1755.', src: 'Escòla Gaston Febus, article sur Saint-Frajou', url: 'https://escolagastonfebus.com/histoire/saint-frajou-petit-village-grands-personnages/' },
    { y: 1762, s: 10, titre: 'À la tête des chirurgiens', recit: 'Gilles-Bertrand de Pibrac, originaire de Saint-Frajou, dirige l\'Académie royale de chirurgie.', src: 'Escòla Gaston Febus, article sur Saint-Frajou', url: 'https://escolagastonfebus.com/histoire/saint-frajou-petit-village-grands-personnages/' },
    { y: 1803, s: 10, titre: 'Un soldat devenu colonel', recit: 'Jean Saint-Raymond, parti comme simple soldat, devient colonel. Deux ans après, il se bat à Austerlitz.', src: 'Escòla Gaston Febus, article sur Saint-Frajou', url: 'https://escolagastonfebus.com/histoire/saint-frajou-petit-village-grands-personnages/' },
    { y: 2010, s: 5, titre: 'Le musée de peinture', recit: 'Le musée de Saint-Frajou ouvre, grâce aux tableaux donnés par la peintre Ksenia Milicevic.', src: 'Escòla Gaston Febus, article sur Saint-Frajou', url: 'https://escolagastonfebus.com/histoire/saint-frajou-petit-village-grands-personnages/' },
  ] },
  // Marignac-Laspeyres
  '31318': { L: [
    { y: 1737, s: 10, titre: 'La première faïencerie', recit: 'La faïencerie Lafue ouvre à Marignac. C\'est la première du Comminges. La faïence est une terre cuite émaillée.', src: 'Cœur de Garonne Tourisme, page sur Marignac-Laspeyres', url: 'https://tourismecoeurdegaronne.com/communes/marignac-laspeyres/' },
    { y: 1989, s: 5, titre: 'Des milliers de morceaux', recit: 'Des fouilles à Marignac-Laspeyres font sortir de terre des milliers de morceaux de vaisselle.', src: 'Cœur de Garonne Tourisme, page sur Marignac-Laspeyres', url: 'https://tourismecoeurdegaronne.com/communes/marignac-laspeyres/' },
  ] },
  // Auribail
  '31027': { L: [
    { y: 1518, s: 0, titre: 'Les seigneurs condamnés', recit: 'Les habitants d\'Auribail portent plainte contre leurs seigneurs, Jean et Pierre de La Fite. Le 13 août, à Toulouse, on les condamne à mort.', src: 'Commune d\'Auribail, Patrimoine et histoire du terroir', url: 'https://mairie-auribail.fr/fr/auribail/patrimoine.html' },
    { y: 1862, s: 6, titre: 'Le presbytère', recit: 'On construit le presbytère d\'Auribail, la maison du curé.', src: 'Commune d\'Auribail, Histoire du village', url: 'https://mairie-auribail.fr/fr/auribail/histoire-du-village.html' },
  ] },
  // Milhas
  '31342': { L: [
    { y: 1835, s: 10, titre: 'Milhas devient commune', recit: 'Vers cette année-là, Milhas se sépare d\'Aspet et devient une commune. Le hameau de Razecueillé en fait partie.', src: 'Geneawiki, page sur Milhas', url: 'https://fr.geneawiki.com/wiki/31342_-_Milhas' },
    { y: 1870, s: 6, titre: 'Razecueillé s\'en va', recit: 'Milhas perd le hameau de Razecueillé.', src: 'Geneawiki, page sur Milhas', url: 'https://fr.geneawiki.com/wiki/31342_-_Milhas' },
  ] },
  // Haute-Garonne, lot 5
  // Mauran
  '31327': { L: [
    { y: 1722, s: 10, titre: 'Les terres du roi vendues', recit: 'Le 27 septembre, Jean Louis d\'Anceau, conseiller au parlement de Toulouse, achète les domaines du roi à Mauran.', src: 'Commune de Mauran, page Histoire', url: 'https://mairie-mauran31.fr/fr/le-village/historique.html' },
    { y: 1776, s: 10, titre: 'La faïencerie de Coutz', recit: 'Une fabrique de faïence ouvre à Coutz. Elle travaille pendant 95 ans.', src: 'Commune de Mauran, page Histoire', url: 'https://mairie-mauran31.fr/fr/le-village/historique.html' },
    { y: 1831, s: 10, titre: 'Le village au plus haut', recit: 'Mauran compte 455 habitants. Le village n\'en aura jamais autant ensuite.', src: 'Commune de Mauran, page Histoire', url: 'https://mairie-mauran31.fr/fr/le-village/historique.html' },
    { y: 1875, s: 6, titre: 'La Garonne en crue', recit: 'Les 22, 23 et 24 juin, l\'inondation abîme les deux fabriques de faïence. Une cinquantaine d\'ouvriers se retrouvent sans travail.', src: 'Commune de Mauran, page Histoire', url: 'https://mairie-mauran31.fr/fr/le-village/historique.html' },
  ] },
  // Fabas
  '31178': { L: [
    { y: 1653, s: 0, titre: 'Le fer à hosties', recit: 'C\'est la date d\'un moule à hosties de Fabas. Il porte le nom de la paroisse, ce qui est rare.', src: 'Ministère de la Culture, notice sur le fer à hosties de Fabas', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31001624' },
    { y: 1696, s: 0, titre: 'Le plafond de fleurs', recit: 'On fait le plafond de bois de l\'église de Saint-Pé-d\'Arès. Ses petits caissons sont peints de fleurs.', src: 'Ministère de la Culture, notice sur l\'église de Saint-Pé-d\'Arès', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094330' },
    { y: 1785, s: 10, titre: 'La cloche', recit: 'C\'est la date de la cloche de Fabas.', src: 'Ministère de la Culture, notice sur la cloche de Fabas', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000195' },
  ] },
  // Montmaurin
  '31385': { L: [
    { y: 1949, s: 6, titre: 'Une mâchoire très ancienne', recit: 'Le 18 juin, Raoul Cammas trouve une mâchoire humaine dans la grotte de la Niche. Elle aurait plus de 200 000 ans.', src: 'Commission européenne, Cordis, article sur la mâchoire de Montmaurin', url: 'https://cordis.europa.eu/article/id/136139-the-montmaurinla-niche-mandible-reveals-the-complexity-of-the-neanderthals-origin/fr' },
    { y: 1953, s: 6, titre: 'La villa romaine sauvée', recit: 'L\'État achète la villa Lassalles, une grande maison de campagne de l\'époque romaine. L\'archéologue Georges Fouet y mène des fouilles.', src: 'Site archéologique de Montmaurin, page sur son histoire', url: 'https://www.montmaurin-archeo.fr/en/discover/history-of-the-montmaurin-archaeological-site' },
    { y: 1965, s: 6, titre: 'La Hillère', recit: 'L\'État achète aussi le domaine de la Hillère. On y venait déjà à la préhistoire, puis en pèlerinage au Moyen Âge.', src: 'Site archéologique de Montmaurin, page sur son histoire', url: 'https://www.montmaurin-archeo.fr/en/discover/history-of-the-montmaurin-archaeological-site' },
  ] },
  // Montgazin
  '31379': { L: [
    { y: 1533, s: 0, titre: 'La cloche', recit: 'C\'est la date d\'une cloche de l\'église de Montgazin.', src: 'Ministère de la Culture, notice sur les cloches de Montgazin', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000424' },
    { y: 1588, s: 0, titre: 'Une date dans la pierre', recit: 'On grave cette date sur des pierres, à l\'intérieur de l\'église Sainte-Catherine.', src: 'Communauté de communes du Volvestre, page sur Montgazin', url: 'https://www.volvestre.fr/les-communes/montgazin/' },
  ] },
  // Saint-Laurent
  '31494': { L: [
    { y: 1151, s: 0, titre: 'Les religieuses s\'installent', recit: 'Roger de Noé donne ses droits sur l\'église à l\'ordre de Fontevraud. Un premier couvent de femmes s\'ouvre à Saint-Laurent.', src: 'Commune de Saint-Laurent, page Patrimoine', url: 'https://mairie-saintlaurentsursave.fr/fr/patrimoine.html' },
    { y: 1791, s: 10, titre: 'Le couvent vendu', recit: 'On fait partir les dernières religieuses. Leurs biens sont vendus aux enchères.', src: 'Commune de Saint-Laurent, page Patrimoine', url: 'https://mairie-saintlaurentsursave.fr/fr/patrimoine.html' },
    { y: 1935, s: 6, titre: 'Le fer forgé', recit: 'Les Desbarax, père et fils, font la chaire de l\'église en fer forgé.', src: 'Ministère de la Culture, notice sur l\'église de Saint-Laurent', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000052' },
    { y: 1938, s: 6, titre: 'Les peintures', recit: 'Le peintre René Gaston-Lagorre commence à décorer l\'église. Il y travaille jusqu\'en 1942.', src: 'Ministère de la Culture, notice sur l\'église de Saint-Laurent', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000052' },
    { y: 1977, s: 6, titre: 'L\'inondation', recit: 'Le 24 mai et le 8 juillet, de violents orages inondent et dévastent le village. Le vieux couvent s\'effondre.', src: 'Commune de Saint-Laurent, page Patrimoine', url: 'https://mairie-saintlaurentsursave.fr/fr/patrimoine.html' },
  ] },
  // Balesta
  '31043': { L: [
    { y: 1730, s: 10, titre: 'L\'assemblée des habitants', recit: 'Le 23 avril, les habitants décident de faire mesurer leurs terres. Ils choisissent eux-mêmes leur arpenteur et le paient 120 livres.', src: 'Rando-Storia, page sur Balesta, d\'après la monographie de 1885', url: 'https://rando-storia.fr/lieu/balesta' },
    { y: 1891, s: 6, titre: 'Le village au plus haut', recit: 'Balesta compte 605 habitants. Le village n\'en aura jamais autant ensuite.', src: 'Rando-Storia, page sur Balesta, d\'après la monographie de 1885', url: 'https://rando-storia.fr/lieu/balesta' },
  ] },
  // Mascarville
  '31325': { L: [
    { y: 1648, s: 0, titre: 'Le moulin d\'En Carretou', recit: 'Cette date se lit tout en haut de la tour du moulin à vent d\'En Carretou.', src: 'Ministère de la Culture, notice sur le moulin d\'En Carretou', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094687' },
    { y: 1774, s: 10, titre: 'La cloche', recit: 'Le fondeur Mirepoix fait la cloche de l\'église de Mascarville.', src: 'Ministère de la Culture, notice sur la cloche de Mascarville', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000362' },
    { y: 1832, s: 10, titre: 'Un deuxième moulin', recit: 'C\'est la date du second moulin à vent, bâti à côté du premier.', src: 'Ministère de la Culture, notice sur le moulin d\'En Carretou', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094687' },
    { y: 1963, s: 6, titre: 'Le moulin s\'arrête', recit: 'Hippolyte Cazeneuve, le meunier, meurt. Le moulin d\'En Carretou s\'arrête de tourner.', src: 'Ministère de la Culture, notice sur le moulin d\'En Carretou', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094687' },
  ] },
  // Castagnède
  '31112': { L: [
    { y: 1652, s: 0, titre: 'Le calice', recit: 'L\'orfèvre Thierry Joos fait un calice, gardé à l\'église de Castagnède. Il porte la marque de Toulouse.', src: 'Ministère de la Culture, notice sur le calice de Castagnède', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31001949' },
    { y: 1791, s: 10, titre: 'La cloche', recit: 'On fond la cloche de Castagnède, pendant la Révolution.', src: 'Ministère de la Culture, notice sur la cloche de Castagnède', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000096' },
  ] },
  // Beauville
  '31055': { L: [
    { y: 1257, s: 0, titre: 'Le nom de Beauville', recit: 'Le nom de Beauville apparaît pour la première fois. C\'est dans une liste de biens confisqués pour hérésie.', src: 'Couleur Lauragais, article sur Beauville (2005)', url: 'https://couleur-lauragais.fr/pages/journaux/2005/cl76/village.html' },
    { y: 1271, s: 0, titre: 'Le serment au roi', recit: 'Les trois consuls du village, c\'est-à-dire ses élus, jurent fidélité au roi.', src: 'Couleur Lauragais, article sur Beauville (2005)', url: 'https://couleur-lauragais.fr/pages/journaux/2005/cl76/village.html' },
    { y: 1580, s: 0, titre: 'Le château pris', recit: 'Le 30 juin, pendant les guerres de Religion, des troupes venues de Castres prennent le château. L\'église Saint-Jean est pillée et détruite.', src: 'Couleur Lauragais, article sur Beauville (2005)', url: 'https://couleur-lauragais.fr/pages/journaux/2005/cl76/village.html' },
    { y: 1997, s: 5, titre: 'Quatre mille arbres', recit: 'Plus de 60 personnes plantent 4 000 arbres en quelques jours. L\'opération s\'appelle « Beauville en vert ».', src: 'Couleur Lauragais, article sur Beauville (2005)', url: 'https://couleur-lauragais.fr/pages/journaux/2005/cl76/village.html' },
  ] },
  // Mourvilles-Hautes
  '31393': { L: [
    { y: 1329, s: 0, titre: 'L\'église', recit: 'On commence à bâtir l\'église de Mourvilles-Hautes. Le chantier semble durer jusqu\'à la fin du siècle.', src: 'Lauragais Revel Sorézois, page sur Mourvilles-Hautes', url: 'https://www.revel-lauragais.com/la-communaute-de-communes/le-territoire/commune-de-mourvilles-hautes/' },
    { y: 1571, s: 0, titre: 'Le moulin à vent', recit: 'On bâtit un moulin à vent. C\'est le plus ancien du Sud-Ouest.', src: 'Ministère de la Culture, notice sur le moulin de Mourvilles-Hautes', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094403' },
    { y: 1771, s: 10, titre: 'De nouvelles voûtes', recit: 'On pose des voûtes de brique dans l\'église. La nef devient moins haute.', src: 'Ministère de la Culture, notice sur l\'église de Mourvilles-Hautes', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094402' },
    { y: 1789, s: 10, titre: 'Un deuxième moulin', recit: 'On construit un second moulin à vent à Mourvilles-Hautes.', src: 'Lauragais Revel Sorézois, page sur Mourvilles-Hautes', url: 'https://www.revel-lauragais.com/la-communaute-de-communes/le-territoire/commune-de-mourvilles-hautes/' },
  ] },
  // Valcabrère
  '31564': { L: [
    { y: 1200, s: 0, titre: 'La basilique bénie', recit: 'L\'évêque Raymond-Arnaud de Labarthe consacre la basilique aux saints Just et Pasteur.', src: 'Le Jour du Seigneur, page sur la basilique de Valcabrère', url: 'https://www.lejourduseigneur.com/patrimoine-religieux/basilique-saint-just-valcabrere' },
    { y: 1840, s: 10, titre: 'Un monument protégé', recit: 'La basilique de Valcabrère est classée monument historique.', src: 'Le Jour du Seigneur, page sur la basilique de Valcabrère', url: 'https://www.lejourduseigneur.com/patrimoine-religieux/basilique-saint-just-valcabrere' },
    { y: 1998, s: 5, titre: 'Le patrimoine mondial', recit: 'La basilique entre au patrimoine mondial de l\'Unesco, avec les chemins de Saint-Jacques-de-Compostelle.', src: 'Le Jour du Seigneur, page sur la basilique de Valcabrère', url: 'https://www.lejourduseigneur.com/patrimoine-religieux/basilique-saint-just-valcabrere' },
  ] },
  // Laréole
  '31275': { L: [
    { y: 1579, s: 0, titre: 'Le château', recit: 'On commence le château de Laréole, sur les plans de Dominique Bachelier. Il est fini en quatre ans.', src: 'Ministère de la Culture, notice sur le château de Laréole', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094362' },
    { y: 1984, s: 5, titre: 'Le château sauvé', recit: 'Le château est en danger. Le conseil général de la Haute-Garonne décide de l\'acheter.', src: 'Grand Sud Insolite, page sur le château de Laréole', url: 'https://www.grandsudinsolite.fr/1319-31-haute-garonne-le-chateau-de-lareole--comme-au-temps-des-pasteliers.html' },
  ] },
  // Régades
  '31449': { L: [
    { y: 1770, s: 10, titre: 'L\'ouragan', recit: 'Dans la nuit du 7 novembre, un ouragan abîme les arbres et les bâtiments de Régades.', src: 'Site de Régades, monographie de l\'instituteur Grand (1886)', url: 'https://ville-de-regades.e-monsite.com/pages/menuaffiche/un-peu-d-histoire/monographie-transcrite.html' },
    { y: 1781, s: 10, titre: 'Le village contre le baron', recit: 'Les habitants de Régades font un procès à leur baron. Il dure jusqu\'en 1783.', src: 'Site de Régades, monographie de l\'instituteur Grand (1886)', url: 'https://ville-de-regades.e-monsite.com/pages/menuaffiche/un-peu-d-histoire/monographie-transcrite.html' },
    { y: 1790, s: 10, titre: 'Le premier maire', recit: 'Le 3 février, les habitants élisent Bertrand d\'Encausse comme maire, avec deux adjoints.', src: 'Site de Régades, monographie de l\'instituteur Grand (1886)', url: 'https://ville-de-regades.e-monsite.com/pages/menuaffiche/un-peu-d-histoire/monographie-transcrite.html' },
    { y: 1860, s: 6, titre: 'L\'église agrandie', recit: 'On agrandit l\'église de Régades. L\'autel est redoré.', src: 'Site de Régades, monographie de l\'instituteur Grand (1886)', url: 'https://ville-de-regades.e-monsite.com/pages/menuaffiche/un-peu-d-histoire/monographie-transcrite.html' },
  ] },
  // Massabrac
  '31326': { L: [
    { y: 1561, s: 0, titre: 'La cloche', recit: 'C\'est la date de l\'ancienne cloche de Massabrac, écrite en lettres gothiques.', src: 'Ministère de la Culture, notice sur l\'ancienne cloche de Massabrac', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31001439' },
    { y: 1881, s: 6, titre: 'La première école', recit: 'Massabrac ouvre sa première école, pour les filles et les garçons. Le maire prête une salle sans rien demander, pendant trois ans.', src: 'Rando-Storia, page sur Massabrac, d\'après la monographie de 1886', url: 'https://rando-storia.fr/lieu/massabrac' },
    { y: 1883, s: 6, titre: 'La maison d\'école', recit: 'On construit une maison d\'école à Massabrac.', src: 'Rando-Storia, page sur Massabrac, d\'après la monographie de 1886', url: 'https://rando-storia.fr/lieu/massabrac' },
    { y: 1915, s: 6, titre: 'Le clocher s\'effondre', recit: 'Le clocher de Massabrac tombe. Sa vieille cloche de 1561 est perdue.', src: 'Ministère de la Culture, notice sur l\'ancienne cloche de Massabrac', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31001439' },
  ] },
  // Lilhac
  '31301': { L: [
    { y: 1208, s: 0, titre: 'Les abbesses de Fabas', recit: 'Les religieuses de l\'abbaye de la Lumière-Dieu, à Fabas, deviennent seigneurs de Lilhac. Elles y ont aussi un couvent.', src: 'Commune de Lilhac, page Un peu d\'histoire', url: 'https://mairie-lilhac.fr/fr/histore-et-patrimoine/un-peu-d-histoire.html' },
    { y: 1454, s: 0, titre: 'Lilhac revient au roi', recit: 'Le Comminges est rattaché à la couronne de France. Le roi prend à Lilhac les droits du comte.', src: 'Commune de Lilhac, page Un peu d\'histoire', url: 'https://mairie-lilhac.fr/fr/histore-et-patrimoine/un-peu-d-histoire.html' },
    { y: 1668, s: 0, titre: 'Les registres du curé', recit: 'C\'est l\'année des plus anciens registres de Lilhac. La mairie les garde encore.', src: 'Commune de Lilhac, page Un peu d\'histoire', url: 'https://mairie-lilhac.fr/fr/histore-et-patrimoine/un-peu-d-histoire.html' },
    { y: 1782, s: 10, titre: 'La cloche', recit: 'C\'est la date de la cloche de l\'église de Lilhac.', src: 'Ministère de la Culture, notice sur la cloche de Lilhac', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000325' },
  ] },
  // Marsoulas
  '31321': { L: [
    { y: 1803, s: 10, titre: 'La cloche', recit: 'Le fondeur Berta fait la cloche de l\'église de Marsoulas.', src: 'Ministère de la Culture, notice sur la cloche de Marsoulas', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000351' },
    { y: 1897, s: 6, titre: 'Des bisons sur la roche', recit: 'Félix Regnault découvre des peintures et des gravures sur les parois de la grotte de Marsoulas. Elles datent de la préhistoire.', src: 'Hominides, page sur la grotte de Marsoulas', url: 'https://www.hominides.com/musees-et-sites/la-grotte-de-marsoulas/' },
    { y: 1904, s: 6, titre: 'Enfin reconnues', recit: 'Le 4 août, le savant Émile Cartailhac confirme que les peintures de la grotte sont bien très anciennes.', src: 'Hominides, page sur la grotte de Marsoulas', url: 'https://www.hominides.com/musees-et-sites/la-grotte-de-marsoulas/' },
    { y: 1931, s: 6, titre: 'Le coquillage', recit: 'On trouve un gros coquillage à l\'entrée de la grotte. En 2021, des chercheurs l\'étudient de nouveau.', src: 'Hominides, page sur la grotte de Marsoulas', url: 'https://www.hominides.com/musees-et-sites/la-grotte-de-marsoulas/' },
  ] },
  // Antichan-de-Frontignes
  '31009': { L: [
    { y: 1773, s: 10, titre: 'Le décor de l\'église', recit: 'On appelle Mathieu Rouède, sculpteur de Valentine, pour faire l\'autel et le retable, le grand décor placé derrière. Il reçoit 500 livres.', src: 'Ministère de la Culture, notice sur le retable d\'Antichan', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31001932' },
    { y: 1833, s: 10, titre: 'La Vierge redorée', recit: 'Le doreur Claverie redore la statue de la Vierge et celle d\'un saint évêque.', src: 'Ministère de la Culture, notice sur la Vierge d\'Antichan', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31001928' },
  ] },
  // Marliac
  '31319': { L: [
    { y: 1247, s: 0, titre: 'L\'hommage à l\'abbé', recit: 'Pierre de Justiniac rend hommage à l\'abbé de Lézat pour des terres près de Marliac. L\'église s\'appelle alors Sainte-Marie.', src: 'Commune de Marliac, document d\'histoire', url: 'https://mairiedemarliac.fr/uploads/documents/marliac-1786461366095.pdf' },
    { y: 1876, s: 6, titre: 'Les traces du château', recit: 'On creuse pour bâtir le presbytère. On découvre les restes du château des seigneurs.', src: 'Commune de Marliac, document d\'histoire', url: 'https://mairiedemarliac.fr/uploads/documents/marliac-1786461366095.pdf' },
    { y: 1890, s: 6, titre: 'L\'église réparée', recit: 'On restaure l\'église Saint-Jean-Baptiste de Marliac.', src: 'Commune de Marliac, document d\'histoire', url: 'https://mairiedemarliac.fr/uploads/documents/marliac-1786461366095.pdf' },
  ] },
  // Garin
  '31213': { L: [
    { y: 1682, s: 0, titre: 'Le grand décor de l\'autel', recit: 'On fait le retable de la chapelle Saint-Pé-de-la-Moraine. C\'est le grand décor placé derrière l\'autel.', src: 'Ministère de la Culture, notice sur le retable de Garin', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31001373' },
    { y: 1683, s: 0, titre: 'La cloche', recit: 'C\'est la date d\'une cloche de l\'église de Garin.', src: 'Ministère de la Culture, notice sur la cloche de Garin', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000245' },
    { y: 1739, s: 10, titre: 'Le calice', recit: 'L\'orfèvre Jean Lacère fait un calice pour l\'église de Garin.', src: 'Ministère de la Culture, notice sur le calice de Garin', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000247' },
  ] },
  // Saint-Germier
  '31485': { L: [
    { y: 1246, s: 0, titre: 'Vendu au comte', recit: 'Le 18 octobre, Raymond VII, comte de Toulouse, achète la seigneurie de Saint-Germier pour 2 500 sous.', src: 'Commune de Saint-Germier, page Histoire', url: 'https://saintgermier31.fr/histoire-geographie-patrimoine/' },
    { y: 1567, s: 0, titre: 'La nouvelle église', recit: 'On finit l\'église de Saint-Germier. Sa construction avait été décidée en 1538.', src: 'Commune de Saint-Germier, page Histoire', url: 'https://saintgermier31.fr/histoire-geographie-patrimoine/' },
    { y: 1858, s: 10, titre: 'L\'école', recit: 'On finit l\'école de Saint-Germier, sur les plans de l\'architecte Piette. En 1889, on la surélève pour loger l\'instituteur et la mairie.', src: 'Commune de Saint-Germier, page Histoire', url: 'https://saintgermier31.fr/histoire-geographie-patrimoine/' },
    { y: 2014, s: 5, titre: 'Les cloches réparées', recit: 'On répare les cloches de Saint-Germier. La plus ancienne date de 1662.', src: 'Commune de Saint-Germier, page Histoire', url: 'https://saintgermier31.fr/histoire-geographie-patrimoine/' },
  ] },
  // Seyre
  '31546': { L: [
    { y: 1940, s: 6, titre: 'Une centaine d\'enfants réfugiés', recit: 'Une centaine d\'enfants juifs allemands arrivent à Seyre. Ils ont de 3 à 15 ans et ont fui la Belgique envahie. Le maire les prend en charge.', src: 'Chemins de mémoire, ministère des Armées, page sur Seyre', url: 'https://www.cheminsdememoire.gouv.fr/fr/seyre' },
    { y: 1941, s: 6, titre: 'Le départ des enfants', recit: 'L\'hiver a été très dur. La Croix-Rouge suisse conduit les enfants dans un lieu plus confortable, le château de la Hille, en Ariège.', src: 'Chemins de mémoire, ministère des Armées, page sur Seyre', url: 'https://www.cheminsdememoire.gouv.fr/fr/seyre' },
    { y: 2000, s: 5, titre: 'Le retour', recit: 'En septembre, les anciens enfants réfugiés reviennent à Seyre. L\'année d\'avant, on a retrouvé des dessins sur les murs d\'une grange du village.', src: 'Couleur Lauragais, article de Jean Odol (2001)', url: 'https://couleur-lauragais.fr/pages/journaux/2001/cl31/histoire.htm' },
  ] },
  // Saint-Araille
  '31469': { L: [
    { y: 1856, s: 10, titre: 'Le manoir', recit: 'C\'est la date du manoir de Saint-Araille, bâti en pierres et en briques.', src: 'Cœur de Garonne Tourisme, page sur Saint-Araille', url: 'https://tourismecoeurdegaronne.com/communes/saint-araille/' },
    { y: 1875, s: 6, titre: 'Le moulin à vent', recit: 'C\'est la date du moulin à vent de Saint-Araille.', src: 'Cœur de Garonne Tourisme, page sur Saint-Araille', url: 'https://tourismecoeurdegaronne.com/communes/saint-araille/' },
  ] },
  // Lieoux
  '31300': { L: [
    { y: 1974, s: 6, titre: 'Réuni à Saint-Gaudens', recit: 'Lieoux n\'est plus une commune à part : le village est réuni à la ville de Saint-Gaudens.', src: 'Geneawiki, page sur Lieoux', url: 'https://fr.geneawiki.com/wiki/31300_-_Lieoux' },
    { y: 2008, s: 5, titre: 'De nouveau une commune', recit: 'Lieoux se sépare de Saint-Gaudens et redevient une commune.', src: 'Geneawiki, page sur Lieoux', url: 'https://fr.geneawiki.com/wiki/31300_-_Lieoux' },
  ] },
  // Falga
  '31180': { L: [
    { y: 1681, s: 0, titre: 'Les Caffarelli au château', recit: 'Le 31 décembre, Philippe de Caffarelli achète le château du Falga.', src: 'Lauragais Patrimoine, page sur Le Falga', url: 'http://www.lauragais-patrimoine.fr/PATRIMOINE/WINTER/LE-FALGA.htm' },
    { y: 1780, s: 10, titre: 'L\'église déplacée', recit: 'On démolit la vieille église et on en installe une nouvelle. Elle est bénie le 19 novembre.', src: 'Lauragais Patrimoine, page sur Le Falga', url: 'http://www.lauragais-patrimoine.fr/PATRIMOINE/WINTER/LE-FALGA.htm' },
    { y: 1876, s: 6, titre: 'L\'horloge', recit: 'En décembre, la commune offre une horloge. C\'est Andraud qui la fabrique.', src: 'Lauragais Patrimoine, page sur Le Falga', url: 'http://www.lauragais-patrimoine.fr/PATRIMOINE/WINTER/LE-FALGA.htm' },
    { y: 1982, s: 5, titre: 'La foudre, puis la tempête', recit: 'Le 19 avril, la foudre tombe sur le clocher. Le 7 novembre, une violente tempête aggrave les dégâts.', src: 'Lauragais Patrimoine, page sur Le Falga', url: 'http://www.lauragais-patrimoine.fr/PATRIMOINE/WINTER/LE-FALGA.htm' },
  ] },
  // Urau
  '31562': { L: [
    { y: 1819, s: 10, titre: 'Une église neuve', recit: 'On commence à construire l\'église Saint-Maurice d\'Urau.', src: 'Cagire Garonne Salat, page sur Urau', url: 'https://cagiregaronnesalat.fr/communes/urau/' },
    { y: 1870, s: 6, titre: 'Urau sans Saleich', recit: 'Jusque-là, Urau dépendait du village de Saleich. Cette année-là, c\'est fini.', src: 'Cagire Garonne Salat, page sur Urau', url: 'https://cagiregaronnesalat.fr/communes/urau/' },
    { y: 1876, s: 6, titre: 'L\'église agrandie', recit: 'En mai, on commence à réparer et à agrandir l\'église. Les travaux durent jusqu\'en décembre 1877.', src: 'Cagire Garonne Salat, page sur Urau', url: 'https://cagiregaronnesalat.fr/communes/urau/' },
  ] },
  // Ore
  '31405': { L: [
    { y: 1840, s: 10, titre: 'La statue redorée', recit: 'Le doreur Claverie redore une statue de saint évêque, à l\'église d\'Ore.', src: 'Ministère de la Culture, notice sur la statue d\'Ore', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002004' },
    { y: 1864, s: 6, titre: 'Le cadeau de l\'empereur', recit: 'Napoléon III offre un objet d\'orfèvrerie à l\'église. Il remercie les habitants : ils ont réparé la voiture de l\'impératrice, en route pour Luchon.', src: 'Ministère de la Culture, notice sur l\'ostensoir d\'Ore', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002002' },
  ] },
  // Montoussin
  '31387': { L: [
    { y: 1270, s: 0, titre: 'Le nom de Montoussin', recit: 'Le nom du village apparaît dans une charte, un texte qui fixe les règles de la vie commune.', src: 'Mosaïques d\'Histoire(s), article sur Montoussin (2025)', url: 'https://mosaiquesdhistoires.over-blog.com/2025/02/montoussin-entre-nature-et-patrimoine.html' },
    { y: 1839, s: 10, titre: 'L\'église rebâtie', recit: 'On reconstruit entièrement l\'église Sainte-Anne. Ses fondations sont du douzième siècle.', src: 'Mosaïques d\'Histoire(s), article sur Montoussin (2025)', url: 'https://mosaiquesdhistoires.over-blog.com/2025/02/montoussin-entre-nature-et-patrimoine.html' },
  ] },
  // Montgras
  '31382': { L: [
    { y: 1860, s: 6, titre: 'L\'église Saint-Barthélemy', recit: 'C\'est la date de l\'église Saint-Barthélemy de Montgras.', src: 'Commune de Montgras, rapport du plan d\'urbanisme (2024)', url: 'https://data.geopf.fr/annexes/gpu/documents/DU_31382/28531ad1ec154e5753d321188cd308c5/31382_rapport_20240208.pdf' },
    { y: 1903, s: 6, titre: 'La croix des Anglais', recit: 'On plante une croix sur la butte appelée « cimetière des Anglais ». On y a trouvé des os humains, sans doute du Moyen Âge.', src: 'Commune de Montgras, rapport du plan d\'urbanisme (2024)', url: 'https://data.geopf.fr/annexes/gpu/documents/DU_31382/28531ad1ec154e5753d321188cd308c5/31382_rapport_20240208.pdf' },
  ] },
  // Bélesta-en-Lauragais
  '31060': { L: [
    { y: 1271, s: 0, titre: 'Le nom de Bélesta', recit: 'On parle du village pour la première fois. Cette année-là, le comté de Toulouse passe au roi de France.', src: 'Lauragais Revel Sorézois, page sur Bélesta-en-Lauragais', url: 'https://www.revel-lauragais.com/la-communaute-de-communes/le-territoire/commune-de-belesta-en-lauragais/' },
    { y: 1585, s: 0, titre: 'Le château abîmé', recit: 'Le château de Bélesta est endommagé pendant les guerres de Religion.', src: 'Lauragais Revel Sorézois, page sur Bélesta-en-Lauragais', url: 'https://www.revel-lauragais.com/la-communaute-de-communes/le-territoire/commune-de-belesta-en-lauragais/' },
    { y: 1895, s: 6, titre: 'Le clocher réparé', recit: 'On restaure le clocher, touché par la foudre.', src: 'Lauragais Revel Sorézois, page sur Bélesta-en-Lauragais', url: 'https://www.revel-lauragais.com/la-communaute-de-communes/le-territoire/commune-de-belesta-en-lauragais/' },
  ] },
  // Melles
  '31337': { L: [
    { y: 1996, s: 5, titre: 'Le retour de l\'ours', recit: 'Le 19 mai, on relâche à Melles une ourse appelée Ziva. Une autre, Mellba, la rejoint le 6 juin.', src: 'Ferus et Pays de l\'ours, dossier de presse (2016)', url: 'https://www.ferus.fr/wp-content/uploads/2016/05/Dossier-de-presse_19_mai_2016.pdf' },
    { y: 1997, s: 5, titre: 'Pyros', recit: 'Le 2 mai, on relâche à Melles un troisième ours, un mâle appelé Pyros.', src: 'Ferus et Pays de l\'ours, dossier de presse (2016)', url: 'https://www.ferus.fr/wp-content/uploads/2016/05/Dossier-de-presse_19_mai_2016.pdf' },
  ] },
  // Nizan-Gesse
  '31398': { L: [
    { y: 1546, s: 0, titre: 'La croix de procession', recit: 'C\'est la date d\'une croix que l\'on portait en procession à Nizan.', src: 'Ministère de la Culture, notice sur la croix de Nizan-Gesse', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000456' },
    { y: 2022, s: 5, titre: 'L\'église en travaux', recit: 'L\'église est réparée : le toit était abîmé et une partie du plancher moisie. Le chantier coûte 150 000 euros.', src: 'Petite République, article du 25 mars 2022', url: 'https://www.petiterepublique.com/2022/03/25/nizan-sur-gesse-leglise-se-refait-une-beaute/' },
  ] },
  // Malvezie
  '31313': { L: [
    { y: 1118, s: 0, titre: 'Les seigneurs de Malvezie', recit: 'On parle pour la première fois des seigneurs de Malvezie. Ils servent le comte de Comminges.', src: 'Commune de Malvezie, page d\'histoire', url: 'https://www.malvezie.fr/qui-sommes-nous' },
    { y: 1491, s: 0, titre: 'De nouveau une baronnie', recit: 'Le village avait été déclaré vide à la fin du siècle d\'avant, après la guerre et la peste. Malvezie redevient une baronnie.', src: 'Commune de Malvezie, page d\'histoire', url: 'https://www.malvezie.fr/qui-sommes-nous' },
    { y: 1840, s: 10, titre: 'Plus de 540 habitants', recit: 'Vers cette année-là, Malvezie compte plus de 540 habitants. Beaucoup partent une partie de l\'année, comme moissonneurs ou colporteurs.', src: 'Commune de Malvezie, page d\'histoire', url: 'https://www.malvezie.fr/qui-sommes-nous' },
  ] },
  // Fougaron
  '31191': { L: [
    { y: 1719, s: 10, titre: 'Le portail de marbre', recit: 'On construit le portail en marbre de l\'église Saint-Bertrand.', src: 'Commune de Fougaron, page Village et patrimoine', url: 'https://fougaron.fr/village-et-patrimoine/' },
    { y: 1772, s: 10, titre: 'Fougaron quitte Arbas', recit: 'Fougaron et Herran se séparent d\'Arbas.', src: 'Commune de Fougaron, page Village et patrimoine', url: 'https://fougaron.fr/village-et-patrimoine/' },
    { y: 1851, s: 10, titre: 'Plus de mille habitants', recit: 'Fougaron compte environ 1 090 habitants. Le village n\'en aura jamais autant ensuite.', src: 'Commune de Fougaron, page Village et patrimoine', url: 'https://fougaron.fr/village-et-patrimoine/' },
    { y: 1871, s: 6, titre: 'Herran s\'en va', recit: 'Herran se sépare à son tour de Fougaron.', src: 'Commune de Fougaron, page Village et patrimoine', url: 'https://fougaron.fr/village-et-patrimoine/' },
    { y: 2014, s: 5, titre: 'Quatre vaches écossaises', recit: 'En mars, la commune achète quatre vaches Highland. Elles nettoient les terrains pleins de broussailles.', src: 'Commune de Fougaron, page Village et patrimoine', url: 'https://fougaron.fr/village-et-patrimoine/' },
  ] },
  // Burgalays
  '31092': { L: [
    { y: 1675, s: 0, titre: 'La croix du château', recit: 'C\'est la date de la croix du château, en marbre de Saint-Béat.', src: 'Commune de Burgalays, page Histoire et patrimoine', url: 'https://burgalays.fr/fr/mon-village/histoire-patrimoine.html' },
    { y: 1866, s: 6, titre: 'Le village au plus haut', recit: 'Burgalays compte 433 habitants. Le village n\'en aura jamais autant ensuite.', src: 'Commune de Burgalays, page Histoire et patrimoine', url: 'https://burgalays.fr/fr/mon-village/histoire-patrimoine.html' },
  ] },
  // Oô
  '31404': { L: [
    { y: 1820, s: 10, titre: 'La pierre d\'Oô', recit: 'Le sous-préfet remarque une vieille pierre sculptée dans l\'église. Elle part au musée des Augustins, à Toulouse.', src: 'Mairie d\'Oô, page sur le village', url: 'https://oo.fr/village.html' },
    { y: 1921, s: 6, titre: 'Le barrage du lac', recit: 'On termine le barrage du lac d\'Oô. Il relève le niveau du lac pour faire de l\'électricité.', src: 'Mairie d\'Oô, page sur le village', url: 'https://oo.fr/village.html' },
    { y: 1927, s: 6, titre: 'Le lac protégé', recit: 'Au mois de mai, le lac d\'Oô est classé parmi les grands paysages.', src: 'Mairie d\'Oô, page sur le village', url: 'https://oo.fr/village.html' },
    { y: 2013, s: 5, titre: 'L\'inondation', recit: 'En juin, des torrents d\'eau frappent durement le village.', src: 'Luchon d\'antan, livret sur la vallée d\'Oô', url: 'https://luchon.dantan.guide/doc/La_Vallee_dOo-Le_Long_du_Lac_et_de_la_Neste_dOo.pdf' },
  ] },
  // Sajas
  '31520': { L: [
    { y: 1882, s: 6, titre: 'L\'église réparée', recit: 'On répare le porche et la façade de l\'église de Sajas. Le chantier avait commencé en 1878.', src: 'Ministère de la Culture, notice sur l\'église de Sajas', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094481' },
    { y: 1896, s: 6, titre: 'Le clocher', recit: 'On répare le clocher fortifié de Sajas.', src: 'Ministère de la Culture, notice sur l\'église de Sajas', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094481' },
  ] },
  // Plagne
  '31422': { L: [
    { y: 1303, s: 0, titre: 'La ville neuve des Templiers', recit: 'Les Templiers de Montsaunès et Raimond d\'Aspet, un petit seigneur, fondent Plagne ensemble.', src: 'Volvestre Patrimoine, page sur Plagne', url: 'http://volvestre-patrimoine.info/07-de-plagne-au-vallon-de-poueges/' },
    { y: 1530, s: 0, titre: 'Le village des potiers', recit: 'Vers cette année-là, les premiers potiers travaillent à Plagne. Le métier y fait vivre le village jusque vers 1840.', src: 'Volvestre Patrimoine, page sur Plagne', url: 'http://volvestre-patrimoine.info/07-de-plagne-au-vallon-de-poueges/' },
    { y: 1895, s: 6, titre: 'L\'église change de place', recit: 'On démolit la vieille église du Moyen Âge. La nouvelle est bâtie ailleurs.', src: 'Volvestre Patrimoine, page sur Plagne', url: 'http://volvestre-patrimoine.info/07-de-plagne-au-vallon-de-poueges/' },
  ] },
  // Casties-Labrande
  '31122': { L: [
    { y: 1537, s: 0, titre: 'Une femme seigneur', recit: 'Le 23 mars, le parlement de Toulouse donne toute la seigneurie de Casties à Jeanne de Vacques.', src: 'Cœur de Garonne, brochure sur Casties-Labrande (2023)', url: 'https://cdt31.media.tourinsoft.eu/upload/maquette-brochure-VL-V3Casties-Labrande2023.pdf' },
    { y: 1791, s: 10, titre: 'Casties et Labrande réunies', recit: 'Un mariage réunit les deux seigneuries de Casties et de Labrande.', src: 'Cœur de Garonne, brochure sur Casties-Labrande (2023)', url: 'https://cdt31.media.tourinsoft.eu/upload/maquette-brochure-VL-V3Casties-Labrande2023.pdf' },
    { y: 1856, s: 10, titre: 'Le village au plus haut', recit: 'Casties-Labrande compte 430 habitants. Le village n\'en aura jamais autant ensuite.', src: 'Cœur de Garonne, brochure sur Casties-Labrande (2023)', url: 'https://cdt31.media.tourinsoft.eu/upload/maquette-brochure-VL-V3Casties-Labrande2023.pdf' },
    { y: 1877, s: 6, titre: 'La croix de mission', recit: 'On dresse la croix de mission de Casties-Labrande.', src: 'Cœur de Garonne, brochure sur Casties-Labrande (2023)', url: 'https://cdt31.media.tourinsoft.eu/upload/maquette-brochure-VL-V3Casties-Labrande2023.pdf' },
  ] },
  // Nogaret
  '31400': { L: [
    { y: 1137, s: 0, titre: 'Le prieuré', recit: 'Arnald Izarn donne une terre à l\'abbaye de Sorèze, pour y bâtir un prieuré, une petite maison de moines.', src: 'Lauragais Patrimoine, page sur Nogaret', url: 'http://lauragais-patrimoine.fr/PATRIMOINE/WINTER/NOGARET.htm' },
    { y: 1367, s: 0, titre: 'Le droit de bâtir un fort', recit: 'Le 14 février, les habitants reçoivent le droit de bâtir un fort. Le village s\'appelle alors Nogaret-le-Fort.', src: 'Lauragais Patrimoine, page sur Nogaret', url: 'http://lauragais-patrimoine.fr/PATRIMOINE/WINTER/NOGARET.htm' },
    { y: 1585, s: 0, titre: 'La procession attaquée', recit: 'Le 4 août, pendant les guerres de Religion, des protestants attaquent la procession. Ils tuent le vicaire, deux consuls et plusieurs habitants.', src: 'Lauragais Patrimoine, page sur Nogaret', url: 'http://lauragais-patrimoine.fr/PATRIMOINE/WINTER/NOGARET.htm' },
    { y: 1774, s: 10, titre: 'Une paroisse à part', recit: 'Le 5 janvier, Nogaret devient une paroisse. Jusque-là, le village dépendait de Montégut.', src: 'Lauragais Patrimoine, page sur Nogaret', url: 'http://lauragais-patrimoine.fr/PATRIMOINE/WINTER/NOGARET.htm' },
    { y: 1845, s: 10, titre: 'Les fossés comblés', recit: 'On comble les fossés de l\'ancien fort. Il avait été détruit à la Révolution.', src: 'Lauragais Patrimoine, page sur Nogaret', url: 'http://lauragais-patrimoine.fr/PATRIMOINE/WINTER/NOGARET.htm' },
  ] },
  // Cazeaux-de-Larboust
  '31133': { L: [
    { y: 1796, s: 10, titre: 'La cloche', recit: 'C\'est la date de la cloche de l\'église de Cazeaux.', src: 'Ministère de la Culture, notice sur la cloche de Cazeaux', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000122' },
    { y: 1824, s: 10, titre: 'La lanterne', recit: 'Une lanterne de procession de l\'église porte cette date. Il y en avait deux : l\'autre a été perdue.', src: 'Ministère de la Culture, notice sur les lanternes de Cazeaux', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000121' },
    { y: 1850, s: 10, titre: 'Les forêts gagnées', recit: 'Le 15 juillet, la cour d\'appel de Toulouse donne raison aux communes contre le préfet. Elles gardent les forêts de la vallée du Lys.', src: 'Commune de Cazeaux-de-Larboust, monographie de l\'instituteur Jourtau (1885)', url: 'https://cazeauxdelarboust.fr/assets/doc/Monographie.pdf' },
    { y: 1873, s: 6, titre: 'Les peintures retrouvées', recit: 'Le peintre Bertrand Bernard retrouve de vieilles peintures sur les murs de l\'église. Elles étaient cachées sous du blanc.', src: 'Fondation du patrimoine, page sur l\'église de Cazeaux', url: 'https://www.fondation-patrimoine.org/les-projets/eglise-sainte-anne-a-cazeaux-de-larboust/105389' },
  ] },
  // Peyrissas
  '31414': { L: [
    { y: 1249, s: 0, titre: 'L\'abbaye change de maître', recit: 'L\'abbaye de Peyrissas est placée sous l\'autorité de celle de Lézat.', src: 'Ministère de la Culture, notice sur l\'église de Peyrissas', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094417' },
    { y: 1926, s: 6, titre: 'Sauver les chapiteaux', recit: 'Vers cette année-là, le maire veut vendre deux chapiteaux, des pierres sculptées de l\'église. Des villageois s\'y opposent.', src: 'Sauvegarde de l\'art français, page sur Peyrissas', url: 'https://www.sauvegardeartfrancais.fr/projets/peyrissas-eglise-saint-roch/' },
    { y: 2004, s: 5, titre: 'Le clocher', recit: 'L\'association Sauvegarde de l\'art français donne 4 000 euros pour restaurer le clocher.', src: 'Sauvegarde de l\'art français, page sur Peyrissas', url: 'https://www.sauvegardeartfrancais.fr/projets/peyrissas-eglise-saint-roch/' },
  ] },
  // Castillon-de-Larboust
  '31123': { L: [
    { y: 1579, s: 0, titre: 'La vieille cloche', recit: 'C\'est la date de la plus ancienne cloche de Castillon.', src: 'Ministère de la Culture, notice sur la cloche de 1579', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000101' },
    { y: 1789, s: 10, titre: 'Une autre cloche', recit: 'Le fondeur Solano fait une autre cloche pour l\'église de Castillon.', src: 'Ministère de la Culture, notice sur la cloche de 1789', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000102' },
  ] },
  // Haute-Garonne, lot 6
  // Bouzin
  '31086': { L: [
    { y: 1728, s: 10, titre: 'La cloche', recit: 'C\'est la date de la cloche de l\'église Saint-Jean-Baptiste.', src: 'Ministère de la Culture, notice sur la cloche de Bouzin', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002694' },
    { y: 1844, s: 10, titre: 'L\'église rebâtie', recit: 'On commence à reconstruire l\'église de Bouzin.', src: 'Ministère de la Culture, notice sur la cloche de Bouzin', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002694' },
  ] },
  // Juzes
  '31243': { L: [
    { y: 1230, s: 0, titre: 'Juzes apparaît', recit: 'On connaît le nom du village par un procès. Guillaume Rogas, de Juzes, est jugé pour hérésie.', src: 'Lauragais Patrimoine, page sur Juzes', url: 'http://www.lauragais-patrimoine.fr/PATRIMOINE/WINTER/JUZES.HTM' },
    { y: 1384, s: 0, titre: 'Trois consuls', recit: 'Trois consuls, c\'est-à-dire des élus, dirigent le village.', src: 'Lauragais Patrimoine, page sur Juzes', url: 'http://www.lauragais-patrimoine.fr/PATRIMOINE/WINTER/JUZES.HTM' },
    { y: 1569, s: 0, titre: 'L\'église brûlée', recit: 'Pendant les guerres de Religion, les protestants pillent et brûlent l\'église. Cela recommence en 1570.', src: 'Lauragais Patrimoine, page sur Juzes', url: 'http://www.lauragais-patrimoine.fr/PATRIMOINE/WINTER/JUZES.HTM' },
    { y: 1879, s: 6, titre: 'L\'église refaite', recit: 'Les travaux de l\'église se terminent. Elle est plus haute, avec une voûte et un toit neufs.', src: 'Lauragais Patrimoine, page sur Juzes', url: 'http://www.lauragais-patrimoine.fr/PATRIMOINE/WINTER/JUZES.HTM' },
  ] },
  // Coueilles
  '31152': { L: [
    { y: 1864, s: 6, titre: 'La première cloche', recit: 'C\'est la date d\'une des deux cloches de l\'église Saint-André.', src: 'Ministère de la Culture, notice sur les cloches de Coueilles', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31001677' },
    { y: 1869, s: 6, titre: 'La deuxième cloche', recit: 'Cinq ans plus tard, l\'église de Coueilles reçoit sa deuxième cloche.', src: 'Ministère de la Culture, notice sur les cloches de Coueilles', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31001677' },
  ] },
  // Poubeau
  '31434': { L: [
    { y: 1710, s: 10, titre: 'Un vase d\'argent', recit: 'Jean Lacère, orfèvre à Toulouse, fait un ciboire, un vase pour la messe. Il est pour l\'église de Poubeau.', src: 'Ministère de la Culture, notice sur le ciboire de Poubeau', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000502' },
    { y: 1871, s: 6, titre: 'Une croix sur la pierre', recit: 'Le curé fait fixer une croix sur la grosse pierre d\'Arriba Pardin. Il veut arrêter les vieilles coutumes qui s\'y déroulent.', src: 'T4T35, page sur le Cailhaou d\'Arriba Pardin', url: 'https://www.t4t35.fr/Megalithes/AfficheSite.aspx?NumSite=28137' },
  ] },
  // Arguenos
  '31014': { L: [
    { y: 1707, s: 10, titre: 'Les jésuites, seigneurs', recit: 'La famille d\'Ustou n\'a pas d\'enfants. Elle laisse aux jésuites la seigneurie dont dépend Arguenos.', src: 'Site d\'Arguenos, page d\'histoire', url: 'https://www.arguenos.fr/france/fr-historique.htm' },
    { y: 1823, s: 10, titre: 'L\'église rebâtie', recit: 'On reconstruit l\'église d\'Arguenos. Elle sera agrandie trente ans plus tard.', src: 'Site d\'Arguenos, page Patrimoine', url: 'https://www.arguenos.fr/france/fr-patrimoine.htm' },
    { y: 1838, s: 10, titre: 'Non à la fusion', recit: 'Arguenos refuse d\'être réuni à Moncaup, le village voisin.', src: 'Commune de Moncaup, page sur la mairie et la population', url: 'https://mairie-moncaup.fr/fr/histoire-patrimoine/moncaup-sa-mairie-et-sa-population.html' },
    { y: 1850, s: 10, titre: 'Un village peuplé', recit: 'Arguenos compte 650 habitants.', src: 'Site d\'Arguenos, page d\'histoire', url: 'https://www.arguenos.fr/france/fr-historique.htm' },
    { y: 1891, s: 6, titre: 'L\'église d\'aujourd\'hui', recit: 'L\'architecte Castex, d\'Aulon, rend l\'église plus haute. Elle prend la forme qu\'on lui connaît.', src: 'Site d\'Arguenos, page Patrimoine', url: 'https://www.arguenos.fr/france/fr-patrimoine.htm' },
    { y: 1908, s: 6, titre: 'Le lavoir', recit: 'On construit le lavoir d\'Arguenos. Son eau vient du Goueil de Gros.', src: 'Site d\'Arguenos, page Patrimoine', url: 'https://www.arguenos.fr/france/fr-patrimoine.htm' },
  ] },
  // Herran
  '31236': { L: [
    { y: 1772, s: 10, titre: 'Séparés d\'Arbas', recit: 'Herran et Fougaron ne dépendent plus d\'Arbas.', src: 'Commune de Fougaron, page Village et patrimoine', url: 'https://fougaron.fr/village-et-patrimoine/' },
    { y: 1871, s: 6, titre: 'Herran tout seul', recit: 'Herran se sépare à son tour de Fougaron, le village voisin.', src: 'Commune de Fougaron, page Village et patrimoine', url: 'https://fougaron.fr/village-et-patrimoine/' },
    { y: 1943, s: 6, titre: 'Le gouffre résiste', recit: 'Des explorateurs descendent dans le gouffre de la Henne Morte, près de Herran. Ils doivent renoncer avant le fond.', src: 'Pyrénées magazine, article sur le réseau Trombe', url: 'https://cdt31.media.tourinsoft.eu/upload/Pyrenees-Mag-PYRN0185-056-062-SPELEO.pdf' },
    { y: 1947, s: 6, titre: 'Au fond de la Henne Morte', recit: 'En août, une grande expédition part explorer le gouffre, avec Félix Trombe et Norbert Casteret. On atteint le fond, un record à l\'époque.', src: 'Pyrénées magazine, article sur le réseau Trombe', url: 'https://cdt31.media.tourinsoft.eu/upload/Pyrenees-Mag-PYRN0185-056-062-SPELEO.pdf' },
  ] },
  // Escoulis
  '31591': { L: [
    { y: 1921, s: 6, titre: 'Belbèze-Escoulis', recit: 'La commune de Belbèze, dont Escoulis fait partie, prend le nom de Belbèze-Escoulis.', src: 'Geneawiki, page sur Belbèze-en-Comminges', url: 'https://fr.geneawiki.com/wiki/31059_-_Belb%C3%A8ze-en-Comminges' },
    { y: 1952, s: 6, titre: 'Escoulis devient une commune', recit: 'Escoulis se sépare de Belbèze et devient un village à part.', src: 'Geneawiki, page sur Escoulis', url: 'https://fr.geneawiki.com/wiki/31591_-_Escoulis' },
  ] },
  // Lespugue
  '31295': { L: [
    { y: 1911, s: 6, titre: 'Les premières fouilles', recit: 'René et Suzanne de Saint-Périer commencent à fouiller les grottes de Lespugue. Ils y travaillent jusqu\'en 1937.', src: 'Musée d\'Archéologie nationale, panneau Les grottes de Lespugue', url: 'https://musee-archeologienationale.fr/sites/archeonat/files/documents/ODM-2020-10-Panneau_BD.pdf' },
    { y: 1922, s: 6, titre: 'La Vénus de Lespugue', recit: 'Le 9 août, dans la grotte des Rideaux, on découvre une petite statue de femme en ivoire de mammouth. Elle a environ 25 000 ans.', src: 'Muséum national d\'Histoire naturelle, page sur la Vénus de Lespugue', url: 'https://www.mnhn.fr/fr/venus-de-lespugue' },
    { y: 1923, s: 6, titre: 'L\'os aux serpents', recit: 'Dans la même grotte, les Saint-Périer trouvent une côte d\'animal où sont gravés deux serpents.', src: 'Musée d\'Archéologie nationale, panneau Les grottes de Lespugue', url: 'https://musee-archeologienationale.fr/sites/archeonat/files/documents/ODM-2020-10-Panneau_BD.pdf' },
  ] },
  // Saint-Aventin
  '31470': { L: [
    { y: 1467, s: 0, titre: 'La cloche', recit: 'C\'est la date d\'une cloche de l\'église de Saint-Aventin.', src: 'Ministère de la Culture, notice sur la cloche de Saint-Aventin', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000563' },
    { y: 1840, s: 10, titre: 'Un des premiers monuments', recit: 'L\'église romane de Saint-Aventin est classée monument historique. Elle fait partie de la toute première liste de France.', src: 'Ministère de la Culture, notice sur l\'église de Saint-Aventin', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094445' },
    { y: 1880, s: 6, titre: 'La pompe à incendie', recit: 'Vers cette année-là, la maison Thirion fabrique la pompe à bras du village, avec son réservoir en cuivre.', src: 'Ministère de la Culture, notice sur la pompe à incendie de Saint-Aventin', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002548' },
    { y: 1912, s: 6, titre: 'Le train de Superbagnères', recit: 'En été, un petit train à crémaillère commence à monter de Luchon jusqu\'au plateau de Superbagnères.', src: 'Commune de Saint-Aventin, page sur Superbagnères', url: 'https://www.saint-aventin.fr/superbagneres/' },
    { y: 1922, s: 6, titre: 'Le Grand Hôtel', recit: 'Le Grand Hôtel de Superbagnères ouvre ses portes. On avait posé la première pierre en 1913.', src: 'Commune de Saint-Aventin, page sur Superbagnères', url: 'https://www.saint-aventin.fr/superbagneres/' },
    { y: 1965, s: 6, titre: 'La fin du petit train', recit: 'Une route mène à Superbagnères depuis 1962. Le petit train s\'arrête pour toujours à la fin de l\'été.', src: 'Commune de Saint-Aventin, page sur Superbagnères', url: 'https://www.saint-aventin.fr/superbagneres/' },
  ] },
  // Cazaunous
  '31131': { L: [
    { y: 1214, s: 0, titre: 'Un don aux moines', recit: 'Le seigneur Pierre de Malvezie donne un terrain aux moines de l\'abbaye de la Casedieu.', src: 'Commune de Cazaunous, page Patrimoine', url: 'https://www.cazaunous.fr/decouvrir/patrimoine/' },
    { y: 1240, s: 0, titre: 'Le prieuré de Sainte-Anne', recit: 'C\'est la date donnée par les archives pour la fondation de ce petit monastère.', src: 'Commune de Cazaunous, page Patrimoine', url: 'https://www.cazaunous.fr/decouvrir/patrimoine/' },
    { y: 1774, s: 10, titre: 'La chapelle rebâtie', recit: 'On reconstruit la chapelle Sainte-Anne. Elle sera encore refaite en 1870.', src: 'Commune de Cazaunous, page Patrimoine', url: 'https://www.cazaunous.fr/decouvrir/patrimoine/' },
    { y: 1869, s: 6, titre: 'Une église trop petite', recit: 'L\'église Sainte-Marguerite ne peut plus accueillir tout le monde. On la reconstruit presque entièrement.', src: 'Commune de Cazaunous, page Patrimoine', url: 'https://www.cazaunous.fr/decouvrir/patrimoine/' },
    { y: 1930, s: 6, titre: 'Huit cloches', recit: 'On demande aux habitants de participer à un carillon. L\'église reçoit huit cloches.', src: 'Commune de Cazaunous, page Patrimoine', url: 'https://www.cazaunous.fr/decouvrir/patrimoine/' },
    { y: 1972, s: 6, titre: 'Le départ des sœurs', recit: 'Les dernières religieuses quittent le prieuré de Sainte-Anne.', src: 'Commune de Cazaunous, page Patrimoine', url: 'https://www.cazaunous.fr/decouvrir/patrimoine/' },
  ] },
  // Mourvilles-Basses
  '31392': { L: [
    { y: 1700, s: 10, titre: 'Le château agrandi', recit: 'Vers cette année-là, on agrandit le château. La première maison datait des années 1580.', src: 'Ministère de la Culture, notice sur le château de Mourvilles-Basses', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA31000051' },
    { y: 1822, s: 10, titre: 'Un ministre au château', recit: 'Joseph de Villèle, qui a habité ce château, devient chef du gouvernement du roi Louis XVIII.', src: 'Lauragais Tourisme, page sur le château de Mourvilles', url: 'https://www.lauragais-tourisme.fr/en/patrimoine-culturel/chateau-de-mourvilles/' },
  ] },
  // Castelgaillard
  '31115': { L: [
    { y: 1368, s: 0, titre: 'Une charte signée ici', recit: 'Le 22 février, depuis Castelgaillard, le comte de Comminges donne des droits aux habitants de Castillon.', src: 'Commune de Castelgaillard, page Le château', url: 'https://mairie-castelgaillard31.fr/fr/patrimoine/le-chateau.html' },
    { y: 1743, s: 10, titre: 'Les ruines du château', recit: 'Dominique Pagan, un bourgeois de L\'Isle-en-Dodon, achète les ruines du château des comtes.', src: 'Commune de Castelgaillard, page Le château', url: 'https://mairie-castelgaillard31.fr/fr/patrimoine/le-chateau.html' },
    { y: 1851, s: 10, titre: 'Le premier instituteur', recit: 'Le 31 mai, Castelgaillard reçoit son premier instituteur.', src: 'Commune de Castelgaillard, rapport de l\'instituteur (1885)', url: 'https://mairie-castelgaillard31.fr/fr/histoire1/castelgaillard-en-1885.html' },
    { y: 1861, s: 6, titre: 'La maison d\'école', recit: 'On construit la maison d\'école de Castelgaillard.', src: 'Commune de Castelgaillard, rapport de l\'instituteur (1885)', url: 'https://mairie-castelgaillard31.fr/fr/histoire1/castelgaillard-en-1885.html' },
  ] },
  // Portet-d'Aspet
  '31431': { L: [
    { y: 1910, s: 6, titre: 'Le Tour de France passe', recit: 'Le Tour de France monte pour la première fois dans les Pyrénées. Octave Lapize passe en tête au col de Portet-d\'Aspet.', src: 'À l\'encre violette, article sur les cols de Menté et de Portet-d\'Aspet', url: 'http://encreviolette.unblog.fr/2008/04/03/les-cols-buissonniers-en-pyrenees-le-mente-et-le-portet-daspet/' },
    { y: 1973, s: 6, titre: 'Poulidor dans le ravin', recit: 'Pendant le Tour de France, Raymond Poulidor tombe dans un ravin en descendant le col.', src: 'À l\'encre violette, article sur les cols de Menté et de Portet-d\'Aspet', url: 'http://encreviolette.unblog.fr/2008/04/03/les-cols-buissonniers-en-pyrenees-le-mente-et-le-portet-daspet/' },
    { y: 1995, s: 5, titre: 'L\'accident de Casartelli', recit: 'Le 18 juillet, le coureur italien Fabio Casartelli tombe dans la descente du col. Il meurt quelques heures plus tard. Un monument de marbre rappelle son souvenir.', src: 'Haute-Garonne Tourisme, page sur Portet-d\'Aspet et son patrimoine', url: 'https://www.hautegaronnetourisme.com/activites/portet-daspet-et-son-patrimoine/' },
  ] },
  // Canens
  '31103': { L: [
    { y: 1668, s: 0, titre: 'Un calice d\'argent', recit: 'Pierre Desnos, orfèvre à Toulouse, fait un calice, le vase du vin de messe, pour l\'église de Canens. Il a été volé depuis.', src: 'Ministère de la Culture, notice sur le calice de Canens', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002602' },
    { y: 1841, s: 10, titre: 'La Nogarède s\'en va', recit: 'Canens cède la Nogarède à Sieuras, un village de l\'Ariège.', src: 'Geneawiki, page sur Canens', url: 'https://fr.geneawiki.com/wiki/31103_-_Canens' },
  ] },
  // Proupiary
  '31440': { L: [
    { y: 1136, s: 0, titre: 'L\'abbaye de Bonnefont', recit: 'Des moines venus de Morimond, en Champagne, fondent l\'abbaye de Bonnefont, à Proupiary.', src: 'Hadès Archéologie, page sur l\'abbaye de Bonnefont', url: 'https://www.hades-archeologie.com/operation/abbaye-de-bonnefont/' },
    { y: 1246, s: 0, titre: 'La grange des moines', recit: 'Un texte cite la grange de la Peyrère, une ferme de l\'abbaye.', src: 'Ministère de la Culture, notice sur la grange de Proupiary', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00135703' },
    { y: 1791, s: 10, titre: 'L\'abbaye vendue', recit: 'Pendant la Révolution, les bâtiments de l\'abbaye sont vendus.', src: 'Hadès Archéologie, page sur l\'abbaye de Bonnefont', url: 'https://www.hades-archeologie.com/operation/abbaye-de-bonnefont/' },
    { y: 1833, s: 10, titre: 'Les pierres s\'en vont', recit: 'À partir de cette année-là surtout, on démonte l\'abbaye et on vend ses pierres.', src: 'Hadès Archéologie, page sur l\'abbaye de Bonnefont', url: 'https://www.hades-archeologie.com/operation/abbaye-de-bonnefont/' },
    { y: 1983, s: 5, titre: 'Sauver Bonnefont', recit: 'Une association pour la sauvegarde de l\'abbaye et la Société des études du Comminges rachètent le site.', src: 'Hadès Archéologie, page sur l\'abbaye de Bonnefont', url: 'https://www.hades-archeologie.com/operation/abbaye-de-bonnefont/' },
  ] },
  // Saint-Rome
  '31514': { L: [
    { y: 1837, s: 10, titre: 'Un grand domaine', recit: 'Alexandre-César de la Panouse commence à former le domaine de Saint-Rome.', src: 'Grand Sud insolite, page sur Saint-Rome', url: 'https://www.grandsudinsolite.fr/1426-31-haute-garonne-saint-rome--village-extraordinaire.html' },
    { y: 1874, s: 6, titre: 'Un village de fantaisie', recit: 'Un aristocrate parisien commence un étonnant village autour du château. On y voit des maisons suisses, des bains turcs et des beffrois flamands.', src: 'Ministère de la Culture, notice sur le domaine de Saint-Rome', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094673' },
    { y: 1893, s: 6, titre: 'Le village terminé', recit: 'Les travaux du domaine de Saint-Rome s\'achèvent, après presque vingt ans.', src: 'Ministère de la Culture, notice sur le domaine de Saint-Rome', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094673' },
  ] },
  // Saint-Ferréol-de-Comminges
  '31479': { L: [
    { y: 1319, s: 0, titre: 'La cuve de baptême', recit: 'C\'est la date des fonts baptismaux, la cuve de l\'église qui sert aux baptêmes.', src: 'Ministère de la Culture, notice sur les fonts baptismaux de Saint-Ferréol', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000638' },
    { y: 1533, s: 0, titre: 'La croix de procession', recit: 'C\'est la date d\'une croix que l\'on portait en procession à Saint-Ferréol.', src: 'Ministère de la Culture, notice sur la croix de Saint-Ferréol', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000639' },
    { y: 2003, s: 5, titre: 'Un nom plus long', recit: 'Le 1er août, Saint-Ferréol devient Saint-Ferréol-de-Comminges.', src: 'Geneawiki, page sur Saint-Ferréol-de-Comminges', url: 'https://fr.geneawiki.com/wiki/31479_-_Saint-Ferr%C3%A9ol-de-Comminges' },
  ] },
  // Cazaux-Layrisse
  '31132': { L: [
    { y: 1369, s: 0, titre: 'L\'église apparaît', recit: 'Un texte parle pour la première fois de l\'église Saint-Étienne.', src: 'Commune de Cazaux-Layrisse, dossier d\'Alain Chevalier (2024)', url: 'https://mairie-cazaux-layrisse.fr/_resource/Sa%20pr%C3%A9sentation/Dossier_CazauxLayrisse_alain_chevalier_janv24.pdf?download=true' },
    { y: 1763, s: 10, titre: 'La route de la vallée', recit: 'On construit la route qui passe dans la vallée.', src: 'Commune de Cazaux-Layrisse, dossier d\'Alain Chevalier (2024)', url: 'https://mairie-cazaux-layrisse.fr/_resource/Sa%20pr%C3%A9sentation/Dossier_CazauxLayrisse_alain_chevalier_janv24.pdf?download=true' },
    { y: 1881, s: 6, titre: 'La maison d\'école', recit: 'Cazaux-Layrisse a maintenant une belle maison d\'école.', src: 'Commune de Cazaux-Layrisse, dossier d\'Alain Chevalier (2024)', url: 'https://mairie-cazaux-layrisse.fr/_resource/Sa%20pr%C3%A9sentation/Dossier_CazauxLayrisse_alain_chevalier_janv24.pdf?download=true' },
    { y: 1897, s: 6, titre: 'La crue de juillet', recit: 'Le 3 juillet, la rivière monte d\'un coup. L\'eau envahit le pont de Cazaux et l\'école.', src: 'Commune de Cazaux-Layrisse, dossier d\'Alain Chevalier (2024)', url: 'https://mairie-cazaux-layrisse.fr/_resource/Sa%20pr%C3%A9sentation/Dossier_CazauxLayrisse_alain_chevalier_janv24.pdf?download=true' },
    { y: 1925, s: 6, titre: 'Le pont emporté', recit: 'Le 22 juillet, une nouvelle crue emporte le pont de Cazaux-Layrisse.', src: 'Commune de Cazaux-Layrisse, dossier d\'Alain Chevalier (2024)', url: 'https://mairie-cazaux-layrisse.fr/_resource/Sa%20pr%C3%A9sentation/Dossier_CazauxLayrisse_alain_chevalier_janv24.pdf?download=true' },
    { y: 1974, s: 6, titre: 'La Vierge volée', recit: 'Le 10 août, on vole la statue de la Vierge de l\'oratoire. Elle est rendue au village en 2012.', src: 'Commune de Cazaux-Layrisse, dossier d\'Alain Chevalier (2024)', url: 'https://mairie-cazaux-layrisse.fr/_resource/Sa%20pr%C3%A9sentation/Dossier_CazauxLayrisse_alain_chevalier_janv24.pdf?download=true' },
  ] },
  // Bezins-Garraux
  '31067': { L: [
    { y: 1140, s: 0, titre: 'L\'église de Bezins', recit: 'L\'église est rattachée au prieuré de Saint-Béat, un petit monastère de la vallée.', src: 'Ministère de la Culture, notice sur l\'église de Bezins-Garraux', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094290' },
    { y: 1756, s: 10, titre: 'Un vase d\'argent', recit: 'Jean Lacère, orfèvre à Toulouse, fait un ciboire pour la messe. L\'église de Bezins le garde encore.', src: 'Ministère de la Culture, notice sur le ciboire de Bezins-Garraux', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31001948' },
    { y: 1823, s: 10, titre: 'La porte de marbre', recit: 'C\'est la date de la porte en marbre de l\'église.', src: 'Ministère de la Culture, notice sur l\'église de Bezins-Garraux', url: 'https://www.pop.culture.gouv.fr/notice/merimee/PA00094290' },
    { y: 1840, s: 10, titre: 'Bezins et Garraux réunis', recit: 'Les deux villages deviennent une seule commune : Bezins-Garraux.', src: 'Geneawiki, page sur Bezins-Garraux', url: 'https://fr.geneawiki.com/wiki/31067_-_Bezins-Garraux' },
  ] },
  // Saint-Paul-d'Oueil
  '31508': { L: [
    { y: 1545, s: 0, titre: 'La plus vieille cloche', recit: 'C\'est la date d\'une cloche de l\'église de Saint-Paul.', src: 'Ministère de la Culture, notice sur une cloche de Saint-Paul-d\'Oueil', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000674' },
    { y: 1625, s: 0, titre: 'Une deuxième cloche', recit: 'C\'est la date d\'une autre cloche de Saint-Paul.', src: 'Ministère de la Culture, notice sur une cloche de Saint-Paul-d\'Oueil', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000675' },
  ] },
  // Binos
  '31590': { L: [
    { y: 1840, s: 10, titre: 'Binos et Bachos réunis', recit: 'Binos perd sa mairie : le village est réuni à Bachos.', src: 'Geneawiki, page sur Bachos', url: 'https://fr.geneawiki.com/wiki/31040_-_Bachos' },
    { y: 1948, s: 6, titre: 'Binos retrouve sa liberté', recit: 'Binos se sépare de Bachos et redevient une commune.', src: 'Geneawiki, page sur Bachos', url: 'https://fr.geneawiki.com/wiki/31040_-_Bachos' },
  ] },
  // Moncaup
  '31348': { L: [
    { y: 1672, s: 0, titre: 'Le premier registre', recit: 'Le 4 février, on note un mariage. C\'est le plus ancien acte connu des registres de Moncaup.', src: 'Commune de Moncaup, page sur la mairie et la population', url: 'https://mairie-moncaup.fr/fr/histoire-patrimoine/moncaup-sa-mairie-et-sa-population.html' },
    { y: 1838, s: 10, titre: 'La fusion manquée', recit: 'Moncaup ne sera pas réuni à Arguenos : le village voisin refuse.', src: 'Commune de Moncaup, page sur la mairie et la population', url: 'https://mairie-moncaup.fr/fr/histoire-patrimoine/moncaup-sa-mairie-et-sa-population.html' },
    { y: 1855, s: 10, titre: 'Le cimetière déménage', recit: 'On installe le cimetière sur les hauteurs du village, au pied du Calem.', src: 'Commune de Moncaup, page sur l\'église et le cimetière', url: 'https://mairie-moncaup.fr/fr/histoire-patrimoine/moncaup-son-eglise-son-monument-aux-morts-et-son-cimetiere.html' },
    { y: 1903, s: 6, titre: 'L\'église interdite', recit: 'L\'église de Moncaup est devenue dangereuse. On n\'a plus le droit d\'y dire la messe.', src: 'Commune de Moncaup, page sur l\'église et le cimetière', url: 'https://mairie-moncaup.fr/fr/histoire-patrimoine/moncaup-son-eglise-son-monument-aux-morts-et-son-cimetiere.html' },
    { y: 1922, s: 6, titre: 'L\'église réparée', recit: 'La commune paie 15 000 francs pour refaire le plancher et la voûte de l\'église.', src: 'Commune de Moncaup, page sur l\'église et le cimetière', url: 'https://mairie-moncaup.fr/fr/histoire-patrimoine/moncaup-son-eglise-son-monument-aux-morts-et-son-cimetiere.html' },
    { y: 1982, s: 5, titre: 'La nouvelle mairie', recit: 'Moncaup inaugure sa mairie. C\'était une vieille grange, achetée en 1977.', src: 'Commune de Moncaup, page sur la mairie et la population', url: 'https://mairie-moncaup.fr/fr/histoire-patrimoine/moncaup-sa-mairie-et-sa-population.html' },
  ] },
  // Signac
  '31548': { L: [
    { y: 1973, s: 6, titre: 'Réunis à Cierp-Gaud', recit: 'Signac n\'est plus une commune à part : le village est réuni à Cierp-Gaud.', src: 'Geneawiki, page sur Signac', url: 'https://fr.geneawiki.com/wiki/31548_-_Signac' },
    { y: 1983, s: 5, titre: 'Signac revient', recit: 'Dix ans plus tard, Signac se sépare de Cierp-Gaud et redevient une commune.', src: 'Geneawiki, page sur Signac', url: 'https://fr.geneawiki.com/wiki/31548_-_Signac' },
  ] },
  // Gouaux-de-Larboust
  '31221': { L: [
    { y: 1509, s: 0, titre: 'La cloche', recit: 'C\'est la date d\'une cloche de l\'église de Gouaux.', src: 'Ministère de la Culture, notice sur la cloche de Gouaux-de-Larboust', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000259' },
    { y: 1793, s: 10, titre: 'Une horloge venue d\'Espagne', recit: 'Juan Péré Claveria, horloger à Vielha, dans le Val d\'Aran, fait l\'horloge de l\'église.', src: 'Ministère de la Culture, notice sur l\'horloge de Gouaux-de-Larboust', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002514' },
    { y: 1960, s: 6, titre: 'L\'avalanche', recit: 'Le 23 décembre, une avalanche abîme l\'église et ce qu\'elle contient.', src: 'Ministère de la Culture, notice sur une statue de Gouaux-de-Larboust', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31001414' },
  ] },
  // Lège
  '31290': { L: [
    { y: 1760, s: 10, titre: 'La cloche', recit: 'C\'est la date d\'une cloche de l\'église Saint-Jean-Baptiste.', src: 'Ministère de la Culture, notice sur la cloche de Lège', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002415' },
    { y: 1891, s: 6, titre: 'L\'horloge du clocher', recit: 'Après cette année-là, l\'église reçoit une horloge. Elle est sans doute de Dominique Mengarduque, de Saccourvielle.', src: 'Ministère de la Culture, notice sur l\'horloge de Lège', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002527' },
  ] },
  // Bachos
  '31040': { L: [
    { y: 1840, s: 10, titre: 'Bachos et Binos réunis', recit: 'Bachos et Binos, le village voisin, deviennent une seule commune.', src: 'Geneawiki, page sur Bachos', url: 'https://fr.geneawiki.com/wiki/31040_-_Bachos' },
    { y: 1948, s: 6, titre: 'Chacun chez soi', recit: 'Après plus de cent ans ensemble, Binos redevient une commune. Bachos aussi est de nouveau seul.', src: 'Geneawiki, page sur Bachos', url: 'https://fr.geneawiki.com/wiki/31040_-_Bachos' },
  ] },
  // Mayrègne
  '31335': { L: [
    { y: 1518, s: 0, titre: 'La cloche', recit: 'C\'est la date d\'une cloche de l\'église de Mayrègne.', src: 'Ministère de la Culture, notice sur la cloche de Mayrègne', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000374' },
    { y: 1876, s: 6, titre: 'L\'horloge du clocher', recit: 'Les frères Mengarduque, forgerons et horlogers à Saccourvielle, font l\'horloge de l\'église.', src: 'Ministère de la Culture, notice sur l\'horloge de Mayrègne', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002529' },
  ] },
  // Cathervielle
  '31125': { L: [
    { y: 1546, s: 0, titre: 'La cloche', recit: 'C\'est la date d\'une cloche de l\'église de Cathervielle.', src: 'Ministère de la Culture, notice sur la cloche de Cathervielle', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000105' },
    { y: 1839, s: 10, titre: 'Non à la fusion', recit: 'Le 14 juillet, Cathervielle refuse d\'être réuni à Poubeau, ou à tout autre village.', src: 'Site de Trébons-de-Luchon, article Les mystères de Cathervielle', url: 'https://www.trebons-de-luchon.fr/les-mysteres-de-cathervielle/nggallery/image/cazarilht3/' },
    { y: 1883, s: 6, titre: 'Une maison pour l\'école', recit: 'Le 12 mai, la commune décide d\'acheter une maison pour faire l\'école. Chaque famille est invitée à donner 50 francs.', src: 'Site de Trébons-de-Luchon, article Les mystères de Cathervielle', url: 'https://www.trebons-de-luchon.fr/les-mysteres-de-cathervielle/nggallery/image/cazarilht3/' },
  ] },
  // Saccourvielle
  '31465': { L: [
    { y: 1750, s: 10, titre: 'Des forgerons horlogers', recit: 'Vers ces années-là, la famille Mengarduque, des forgerons de Saccourvielle, commence à faire des horloges. Elle équipe les clochers des vallées du Larboust et d\'Oueil.', src: 'Ministère de la Culture, notice sur l\'horloge de Saccourvielle', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002547' },
    { y: 1901, s: 6, titre: 'L\'horloge du village', recit: 'Antoine Mengarduque et son fils font l\'horloge de l\'église de Saccourvielle.', src: 'Ministère de la Culture, notice sur l\'horloge de Saccourvielle', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002547' },
    { y: 1916, s: 6, titre: 'La fin des horlogers', recit: 'La famille Mengarduque arrête de faire des horloges, après plus de 150 ans.', src: 'Ministère de la Culture, notice sur l\'horloge de Saccourvielle', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31002547' },
  ] },
  // Bourg-d'Oueil
  '31081': { L: [
    { y: 1509, s: 0, titre: 'La plus vieille cloche', recit: 'C\'est la date d\'une cloche de l\'église de Bourg-d\'Oueil.', src: 'Ministère de la Culture, notice sur une cloche de Bourg-d\'Oueil', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000074' },
    { y: 1765, s: 10, titre: 'Une deuxième cloche', recit: 'Le fondeur Matheus de Laioya fait une autre cloche pour le village.', src: 'Ministère de la Culture, notice sur une cloche de Bourg-d\'Oueil', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000075' },
  ] },
  // Cazarilh-Laspènes
  '31129': { L: [
    { y: 1635, s: 0, titre: 'Les registres du curé', recit: 'À partir de cette année-là, on garde les registres de la paroisse de Cazarilh. Trébons en fait partie.', src: 'Site de Trébons-de-Luchon, monographie de 1886 sur Trébons et Cazarilh', url: 'https://www.trebons-de-luchon.fr/trebons-et-cazaril-monographie-1886/' },
    { y: 1875, s: 6, titre: 'Le pont emporté', recit: 'La rivière déborde et emporte le pont de Mousquères, qui relie Cazarilh à Luchon.', src: 'Site de Trébons-de-Luchon, monographie de 1886 sur Trébons et Cazarilh', url: 'https://www.trebons-de-luchon.fr/trebons-et-cazaril-monographie-1886/' },
    { y: 1966, s: 6, titre: 'L\'école ferme', recit: 'L\'école de Cazarilh ferme. Elle accueillait aussi les enfants de Trébons.', src: 'Site de Trébons-de-Luchon, article L\'école de Trébons 1810-1897', url: 'https://www.trebons-de-luchon.fr/lecole-de-trebons-1810-1897/' },
    { y: 2014, s: 5, titre: 'Le retour du h', recit: 'Le 3 décembre, un décret rend au village son h : Cazaril redevient Cazarilh-Laspènes.', src: 'Site de Trébons-de-Luchon, monographie de 1886 sur Trébons et Cazarilh', url: 'https://www.trebons-de-luchon.fr/trebons-et-cazaril-monographie-1886/' },
  ] },
  // Trébons-de-Luchon
  '31559': { L: [
    { y: 1823, s: 10, titre: 'Le premier instituteur connu', recit: 'Fabien Jouaneton, 22 ans, fait la classe à Trébons. C\'est le premier instituteur dont on connaît le nom.', src: 'Site de Trébons-de-Luchon, article L\'école de Trébons 1810-1897', url: 'https://www.trebons-de-luchon.fr/lecole-de-trebons-1810-1897/' },
    { y: 1867, s: 6, titre: 'L\'école rouvre', recit: 'À la rentrée, filles et garçons ont de nouveau une école à Trébons. La classe se fait dans une maison du village.', src: 'Site de Trébons-de-Luchon, article L\'école de Trébons 1810-1897', url: 'https://www.trebons-de-luchon.fr/lecole-de-trebons-1810-1897/' },
    { y: 1966, s: 6, titre: 'Plus d\'école', recit: 'L\'école de Cazarilh, où allaient les enfants de Trébons, ferme. Il ne restait que quatre élèves.', src: 'Site de Trébons-de-Luchon, article L\'école de Trébons 1810-1897', url: 'https://www.trebons-de-luchon.fr/lecole-de-trebons-1810-1897/' },
  ] },
  // Cirès
  '31146': { L: [
    { y: 1472, s: 0, titre: 'La plus vieille cloche', recit: 'C\'est la date d\'une cloche de l\'église de Cirès.', src: 'Ministère de la Culture, notice sur une cloche de Cirès', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000155' },
    { y: 1533, s: 0, titre: 'Une deuxième cloche', recit: 'C\'est la date d\'une autre cloche de Cirès.', src: 'Ministère de la Culture, notice sur une cloche de Cirès', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000156' },
    { y: 1662, s: 0, titre: 'Un calice d\'argent', recit: 'L\'orfèvre Jean Saint-Raymond fait un calice, le vase du vin de messe, pour l\'église de Cirès.', src: 'Ministère de la Culture, notice sur le calice de Cirès', url: 'https://www.pop.culture.gouv.fr/notice/palissy/PM31000157' },
    { y: 1895, s: 6, titre: 'L\'avalanche', recit: 'Le 3 janvier, à 9 heures du matin, une avalanche détruit quatre écuries et une maison à Cirès.', src: 'Site de Bourg-d\'Oueil, page Petites histoires', url: 'https://bourgdoueil.fr/fr/histoire/petite-histoire.html' },
  ] },
};
const nb = (n) => n.toLocaleString('fr-FR');
export const decorDe = (y) => y < 1700 ? 0 : y < 1860 ? 10 : y < 1919 ? 2 : y < 1930 ? 3 : y < 1939 ? 13 : y < 1945 ? 8 : y < 1960 ? 12 : 5;
// Date calculée : le recensement où la commune a compté le plus d'habitants
export function sommet(f, prises) {
  if (!f || f.p.length < 6) return null; const m = f.p.reduce((a, q) => q[1] > a[1] ? q : a), d = f.p.at(-1); if (m === d || prises.some((y) => Math.abs(y - m[0]) < 4)) return null;
  return { y: m[0], s: decorDe(m[0]), titre: 'Le plus d\'habitants', recit: `${nb(m[1])} habitants : c'est le plus haut chiffre connu depuis 1876.${d[1] < m[1] * 0.95 ? ` La commune en compte ${nb(d[1])} en ${d[0]}.` : ''}`, src: 'Insee, recensements depuis 1876' };
}
