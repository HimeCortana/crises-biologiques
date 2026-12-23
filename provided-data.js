const PROVIDED_DOCUMENTS = [
  {
    "key": "ord-stries",
    "crisis": "ordovicien",
    "file": "assets/provided/ord-stries-glaciaires-libye.webp",
    "title": "Stries glaciaires, Libye",
    "note": "Surface striée de Libye, présentée dans le dossier comme une archive glaciaire de l’Ordovicien supérieur. Échelle : 10 cm. Attribution et localité issues du document fourni ; source photographique à préciser.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "ord-galets",
    "crisis": "ordovicien",
    "file": "assets/provided/ord-galets-facettes-hodh-mauritanie.webp",
    "title": "Galets facettés et striés, site du Hodh",
    "note": "Galets facettés et striés du Hodh, Mauritanie, d’après le montage fourni. Échelle du détail : 2 cm. Leur contexte géologique est nécessaire à l’attribution glaciaire et à la datation.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "ord-roches",
    "crisis": "ordovicien",
    "file": "assets/provided/ord-roches-moutonnees-mauritanie.webp",
    "title": "Roches moutonnées, Mauritanie",
    "note": "Roches moutonnées en Mauritanie, d’après le document fourni. Échelle : 20 cm. La photographie seule ne permet pas de dater la forme.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "ord-aerial",
    "crisis": "ordovicien",
    "file": "assets/provided/ord-vue-aerienne-frontiere-algero-libyenne.webp",
    "title": "Vue aérienne de la frontière algéro-libyenne",
    "note": "Vue aérienne de la frontière algéro-libyenne, d’après le montage fourni. Échelle : 10 m. Le paysage est interprété dans son contexte géologique.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "ord-map",
    "crisis": "ordovicien",
    "file": "assets/provided/ord-sahara-carte-localites.webp",
    "title": "Carte du Sahara et quatre localités",
    "note": "Localisation des quatre exemples sahariens du montage fourni : Hodh et roches moutonnées en Mauritanie, stries de Libye et vue aérienne à la frontière algéro-libyenne.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "ord-analog",
    "crisis": "ordovicien",
    "file": "assets/provided/ord-montage-comparaison-glaciers.webp",
    "title": "Comparaison avec des traces glaciaires récentes",
    "note": "Comparaisons avec des glaciers et des traces glaciaires récents. Ce sont des analogues pour comprendre les mécanismes, pas des photographies de glaciers ordoviciens.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "ord-diversity",
    "crisis": "ordovicien",
    "file": "assets/provided/general-faunes-niveau-marin-glaciations.webp",
    "title": "Faunes marines, niveau marin et glaciations",
    "note": "Document de synthèse : nombre de genres marins, glaciation et niveau des océans. La baisse de diversité accompagne la fin de l’Ordovicien. Les genres ne sont pas des familles ; les dates et subdivisions de ce document sont historiques.",
    "credit": "© Ciavatti, 2016 · document fourni par le professeur",
    "license": "Droits à préciser"
  },
  {
    "key": "dev-blackshale",
    "crisis": "devonien",
    "file": "assets/provided/dev-kellwasser-affleurement-noir.webp",
    "title": "Horizon sombre dans une succession calcaire",
    "note": "Photographie fournie pour l’événement de Kellwasser (Allemagne), vers 372 Ma, à la transition Frasnien–Famennien. Localité exacte et auteur à préciser. Elle montre un niveau sombre entre des roches plus claires.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "dev-map",
    "crisis": "devonien",
    "file": "assets/provided/dev-kellwasser-paleogeographie.webp",
    "title": "Répartition des sites étudiés pour Kellwasser",
    "note": "Points noirs : sites avec roches riches en matière organique (argilites ou calcaires bitumineux). Points blancs : sites sans cet enrichissement. Cette carte concerne Kellwasser et ne représente pas tous les épisodes du Dévonien supérieur.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "dev-vertebrates",
    "crisis": "devonien",
    "file": "assets/provided/dev-vertebres-machoires-diversite.webp",
    "title": "Diversité des vertébrés à mâchoires",
    "note": "Nombre de genres de six groupes de vertébrés à mâchoires, du Givétien au Serpoukhovien. Le document montre des pertes et des renouvellements différenciés. Les placodermes disparaissent à la fin du Dévonien ; ces genres ne sont pas les familles de la courbe principale.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "perm-trapps-photo",
    "crisis": "permien",
    "file": "assets/provided/pt-trapps-siberie-photo-cascade.webp",
    "title": "Plateau basaltique et cascade, image fournie pour Sibérie",
    "note": "Empilement de coulées et relief étagé des trapps de Sibérie, selon le dossier fourni. Localité exacte et auteur de la photographie à préciser.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "perm-map",
    "crisis": "permien",
    "file": "assets/provided/pt-trapps-siberie-carte.webp",
    "title": "Étendue des trapps de Sibérie",
    "note": "Carte des dépôts basaltiques conservés des trapps de Sibérie : environ 2 millions de km² et des épaisseurs locales atteignant plusieurs kilomètres. La surface cartographiée n’est pas le volume des roches.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "perm-ammonoids",
    "crisis": "permien",
    "file": "assets/provided/pt-ammonites-crise-diversite.webp",
    "title": "Ammonites : crise et renouvellement",
    "note": "Nombre de genres d’ammonoïdes : les lignées permiennes sont fortement affectées, puis des cératites se diversifient au Trias. La chronologie du document est arrondie ; les genres ne sont pas des familles.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "perm-fishes",
    "crisis": "permien",
    "file": "assets/provided/pt-poissons-diversite-schema.webp",
    "title": "Renouvellement des poissons au Permien–Trias",
    "note": "Schéma de l’évolution du nombre de genres de poissons cartilagineux et osseux. Deux événements sont distingués : Permien moyen et fin du Permien. L’absence de graduations verticales interdit une lecture chiffrée précise.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "trias-camp-map",
    "crisis": "trias",
    "file": "assets/provided/tj-camp-repartition-carte.webp",
    "title": "Répartition des roches de la CAMP",
    "note": "Les coulées sont en bleu, les sills en jaune, les dykes en hachures et la limite de la CAMP en tirets. Les continents sont rapprochés pour reconstituer la province.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "trias-pangea",
    "crisis": "trias",
    "file": "assets/provided/tj-camp-pangee-carte.webp",
    "title": "Principaux vestiges de la CAMP sur la Pangée",
    "note": "Extension du magmatisme du CAMP dans la Pangée et principaux vestiges conservés. Carte de synthèse, à rapprocher des datations autour de 201 Ma.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "trias-bivalves",
    "crisis": "trias",
    "file": "assets/provided/pt-bivalves-disparitions-apparitions.webp",
    "title": "Disparition et apparition de genres de bivalves",
    "note": "Pourcentages de genres disparus et nouveaux chez les bivalves. R–H correspond à la transition Rhétien–Hettangien, entre Trias et Jurassique. Les pertes atteignent 43,4 % de l’ensemble des genres étudiés ; ce chiffre n’est pas le pourcentage global d’espèces disparues. N : Norien ; S : Sinémurien.",
    "credit": "Ferrari et Hautmann (2022), PLOS ONE, fig. 2 · document adapté fourni par le professeur",
    "license": "Droits à préciser"
  },
  {
    "key": "kp-boundary",
    "crisis": "cretace",
    "file": "assets/provided/kpg-coupe-limite-argile-iridium.webp",
    "title": "Coupe légendée de la limite K–Pg",
    "note": "Coupe légendée par H. Coubart : Maastrichtien sous la limite et Danien au-dessus. La couche enrichie en iridium est repérée. « K–T » est l’ancienne dénomination de la limite aujourd’hui appelée K–Pg. Localité non précisée dans le fichier.",
    "credit": "H. Coubart · document fourni par le professeur",
    "license": "Droits à préciser"
  },
  {
    "key": "kp-crater",
    "crisis": "cretace",
    "file": "assets/provided/kpg-chicxulub-carte-gravimetrie.webp",
    "title": "Carte du cratère de Chicxulub",
    "note": "Anomalies gravimétriques révélant la structure du cratère de Chicxulub, dans la région du Yucatán au Mexique. Cette image géophysique n’est pas une photographie aérienne d’un cratère visible en surface.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "kp-deccan-photo",
    "crisis": "cretace",
    "file": "assets/provided/kpg-deccan-photo-relief.webp",
    "title": "Paysage étagé fourni pour les trapps du Deccan",
    "note": "Relief en marches des trapps du Deccan, en Inde, selon le document fourni. Les marches reflètent l’érosion d’un empilement de roches volcaniques ; auteur et localité exacte à préciser.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "kp-deccan-map",
    "crisis": "cretace",
    "file": "assets/provided/kpg-deccan-carte-inde.webp",
    "title": "Carte géologique de l’Inde et trapps du Deccan",
    "note": "Carte géologique de l’Inde : les trapps du Deccan sont figurés en bleu. Les autres couleurs correspondent à d’autres terrains, sans légende détaillée dans l’extrait.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "kp-volumes",
    "crisis": "cretace",
    "file": "assets/provided/kpg-volumes-deccan-impact.webp",
    "title": "Volcanisme du Deccan avant et après l’impact",
    "note": "Volumes de lave attribués aux formations du Deccan : environ 450 × 10³ km³ avant le repère d’impact et 1 800 × 10³ km³ après, d’après ce document fourni. Ces chiffres ne sont pas des volumes de matériaux projetés par l’impact. La juxtaposition chronologique ne démontre pas un déclenchement du volcanisme par l’astéroïde ; la référence primaire du graphique reste à préciser.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "kp-radiation",
    "crisis": "cretace",
    "file": "assets/provided/kpg-dinosaures-mammiferes-diversification.webp",
    "title": "Dinosaures et diversification des mammifères",
    "note": "Schéma conceptuel, sans axe de diversité chiffré. Il évoque la diversification des mammifères après la disparition des dinosaures non aviens. Mise à jour : limite vers 66 Ma, et non 65 ; les oiseaux survivent et les mammifères existaient déjà. L’apparition de tous les groupes actuels en quelques millions d’années est une simplification à ne pas retenir.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "general-diversity",
    "crisis": "general",
    "file": "assets/provided/general-diversite-familles-cinq-crises.webp",
    "title": "Diversité des familles et cinq crises",
    "note": "Document de synthèse du nombre de familles au cours du temps. Les cinq repères signalent les grandes crises. La source et le périmètre des organismes comptés ne sont pas indiqués ; la courbe sert ici à lire une tendance, pas à calculer un pourcentage d’espèces disparues. « Tertiaire », « Primaire » et « Secondaire » relèvent d’une nomenclature ancienne.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "general-climate",
    "crisis": "general",
    "file": "assets/provided/general-temperature-globale.webp",
    "title": "Température moyenne mondiale et cinq flèches",
    "note": "Reconstitution fournie des températures globales, de 540 Ma au présent. Les flèches situent approximativement les cinq crises. La source, la méthode et les incertitudes n’étant pas indiquées, les valeurs ne doivent pas être considérées comme des mesures exactes. La ligne à 18 °C n’est pas un seuil universel de présence des calottes glaciaires.",
    "credit": "Document fourni par l’utilisateur ; auteur et droits non renseignés",
    "license": "Droits à préciser"
  },
  {
    "key": "ord-after-trilobite",
    "crisis": "ordovicien",
    "file": "assets/fossils/post-ord-calymene-silurien.jpg",
    "title": "Fossile de Calymene blumenbachii",
    "note": "Silurien moyen, Wenlock, Homerien · Wren’s Nest, Dudley, Angleterre · Spécimen représentatif postérieur à la crise ; ne constitue pas un échantillon de la coupe étudiée ni une mesure de biodiversité.",
    "credit": "James St. John",
    "license": "CC BY 2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Calymene_blumenbachii_(fossil_trilobite)_(Much_Wenlock_Limestone,_Middle_Silurian;_Wrens_Nest,_Dudley,_England)_5.jpg",
    "licenseURL": "https://creativecommons.org/licenses/by/2.0/"
  },
  {
    "key": "perm-after",
    "crisis": "permien",
    "file": "assets/fossils/post-pt-ceratites-nodosus.jpg",
    "title": "Fossile de Ceratites nodosus",
    "note": "Trias, Muschelkalk (Trias moyen) · Niederbronn, Alsace, France · Museu Geològic del Seminari de Barcelona · Spécimen représentatif postérieur à la crise ; ne constitue pas un échantillon de la coupe étudiée ni une mesure de biodiversité.",
    "credit": "Jordiferrer",
    "license": "CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Fossils_-_Museu_Geol%C3%B2gic_del_Seminari_de_Barcelona_24.JPG",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  {
    "key": "trias-after",
    "crisis": "trias",
    "file": "assets/fossils/post-tj-psiloceras-planorbis.jpg",
    "title": "Fossile de Psiloceras planorbis",
    "note": "Hettangien, Jurassique inférieur · Watchet, Royaume-Uni · Spécimen représentatif postérieur à la crise ; ne constitue pas un échantillon de la coupe étudiée ni une mesure de biodiversité.",
    "credit": "Savant-fou",
    "license": "CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Psiloceras_Planorbis.jpg",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  {
    "key": "dev-after",
    "crisis": "devonien",
    "file": "assets/fossils/post-dev-brachiopode-carbonifere.jpg",
    "title": "Fossile de Brachiopode (genre non déterminé)",
    "note": "Carbonifère · Nord du pays de Galles, Royaume-Uni · Wrexham Museum · Spécimen représentatif postérieur à la crise ; ne constitue pas un échantillon de la coupe étudiée ni une mesure de biodiversité.",
    "credit": "Rept0n1x",
    "license": "CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Carboniferous_Brachiopod,_Wrexham_Museum.JPG",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  {
    "key": "kp-after-bivalve",
    "crisis": "cretace",
    "file": "assets/fossils/post-kpg-ostrea-paleocene.jpg",
    "title": "Fossile de Ostrea alepidota",
    "note": "Paléocène · Charles County, Maryland, États-Unis · Spécimen représentatif postérieur à la crise ; ne constitue pas un échantillon de la coupe étudiée ni une mesure de biodiversité.",
    "credit": "U.S. Geological Survey — Florence Bascom Geoscience Center",
    "license": "Public Domain",
    "source": "https://www.usgs.gov/media/images/paleocene-bivalve-mollusc-shells-aquina-formation-charles-county-maryland",
    "licenseURL": "https://www.usgs.gov/media/images/paleocene-bivalve-mollusc-shells-aquina-formation-charles-county-maryland"
  },
  {
    "key": "ord-assemblage",
    "crisis": "ordovicien",
    "file": "assets/fossils/before-ord-isotelus-maximus.jpg",
    "title": "Fossile de Isotelus maximus",
    "note": "Ordovicien supérieur, Cincinnatien supérieur, Richmondien inférieur · Flat Run Trilobite Quarry, Highland County, Ohio, États-Unis · Orton Geology Museum, Ohio State University, Columbus · Spécimen représentatif de trilobite antérieur à la crise de fin Ordovicien. Ne constitue pas un échantillon de la coupe étudiée ni une mesure de biodiversité.",
    "credit": "James St. John",
    "license": "CC BY 2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Isotelus_maximus_fossil_trilobite_with_healed_bite_mark_(Flat_Run_Trilobite_Lagerstatte,_Arnheim_Formation,_Upper_Ordovician;_Flat_Run_Quarry,_far-southwestern_Highland_County,_southwestern_Ohio,_USA)_1_(15262673675).jpg",
    "licenseURL": "https://creativecommons.org/licenses/by/2.0/"
  }
];

const CHART_METHODS = {"ordovicien": {"id": "ordovicien", "title": "Crise Ordovicien–Silurien", "unit": "familles", "scope": "groupes marins", "bins": [{"name": "Ordovicien inférieur–moyen regroupés", "original_intervals": ["Tremadoc", "Arenig", "Llanvirn", "Llandeilo"], "older_Ma": 486.85, "younger_Ma": 458.2, "midpoint_Ma": 472.525}, {"name": "Ordovicien supérieur regroupé", "original_intervals": ["Caradoc", "Ashgill"], "older_Ma": 458.2, "younger_Ma": 443.1, "midpoint_Ma": 450.65}, {"name": "Llandovery", "original_intervals": ["Llandovery"], "older_Ma": 443.1, "younger_Ma": 432.9, "midpoint_Ma": 438.0}, {"name": "Wenlock", "original_intervals": ["Wenlock"], "older_Ma": 432.9, "younger_Ma": 426.7, "midpoint_Ma": 429.79999999999995}, {"name": "Ludlow", "original_intervals": ["Ludlow"], "older_Ma": 426.7, "younger_Ma": 422.7, "midpoint_Ma": 424.7}, {"name": "Pridoli", "original_intervals": ["Pridoli"], "older_Ma": 422.7, "younger_Ma": 419.62, "midpoint_Ma": 421.15999999999997}], "method": "Familles nommées distinctes de la compilation historique Benton (1993), matrices fournies par le professeur. Seules les cases numériques 1 sont retenues ; « ? » est ignoré. Les durées des intervalles sont inégales : une union longue peut cumuler davantage de familles. Chaque point est placé au milieu de son intervalle ; les segments relient les points sans reconstituer une évolution instantanée. Une famille peut survivre tout en perdant de nombreuses espèces. Les valeurs ne sont donc pas des pourcentages d’espèces disparues ni des taux d’extinction.", "specific_method": "Les anciens Tremadoc, Arenig, Llanvirn et Llandeilo sont réunis dans un intervalle inférieur–moyen ; Caradoc et Ashgill dans un intervalle supérieur. Corrélation approximative de grands ensembles, d’après Bergström et al. (2008), sans redistribution dans les étages modernes plus fins. La crise hirnantienne n’est pas résolue à l’intérieur du dernier ensemble ordovicien.", "references": ["https://stratigraphy.org/chart/", "https://stratigraphy.org/correlations", "https://doi.org/10.1111/j.1502-3931.2008.00136.x", "https://link.springer.com/book/9780412393808"], "source_compilation": "Benton (1993), The Fossil Record 2 ; ages originaux Harland et al. (1990), A Geologic Time Scale 1989. Recalage large ICS 2026/06.", "reconstructions": "Illustrations artistiques générées, détails et couleurs hypothétiques ; sans valeur de preuve anatomique."}, "devonien": {"id": "devonien", "title": "Crises du Dévonien supérieur", "unit": "familles", "scope": "groupes marins", "bins": [{"name": "Eifélien", "original_intervals": ["Eifelian"], "older_Ma": 393.47, "younger_Ma": 387.95, "midpoint_Ma": 390.71000000000004}, {"name": "Givétien", "original_intervals": ["Givetian"], "older_Ma": 387.95, "younger_Ma": 382.31, "midpoint_Ma": 385.13}, {"name": "Frasnien", "original_intervals": ["Frasnian"], "older_Ma": 382.31, "younger_Ma": 372.15, "midpoint_Ma": 377.23}, {"name": "Famennien", "original_intervals": ["Famennian"], "older_Ma": 372.15, "younger_Ma": 358.86, "midpoint_Ma": 365.505}, {"name": "Tournaisien", "original_intervals": ["Tournaisian"], "older_Ma": 358.86, "younger_Ma": 346.7, "midpoint_Ma": 352.78}, {"name": "Viséen", "original_intervals": ["Visean"], "older_Ma": 346.7, "younger_Ma": 330.3, "midpoint_Ma": 338.5}, {"name": "Serpukhovien", "original_intervals": ["Serpukhovian"], "older_Ma": 330.3, "younger_Ma": 323.4, "midpoint_Ma": 326.85}], "method": "Familles nommées distinctes de la compilation historique Benton (1993), matrices fournies par le professeur. Seules les cases numériques 1 sont retenues ; « ? » est ignoré. Les durées des intervalles sont inégales : une union longue peut cumuler davantage de familles. Chaque point est placé au milieu de son intervalle ; les segments relient les points sans reconstituer une évolution instantanée. Une famille peut survivre tout en perdant de nombreuses espèces. Les valeurs ne sont donc pas des pourcentages d’espèces disparues ni des taux d’extinction.", "specific_method": "Deux épisodes sont repérés : limite Frasnien–Famennien (Kellwasser, ≈372 Ma), puis fin du Famennien (Hangenberg, ≈359 Ma). Le Famennien, long de plus de 13 Ma, peut réunir pertes et diversification : sa richesse ne mesure pas le nombre de familles au moment de la crise.", "references": ["https://stratigraphy.org/chart/", "https://stratigraphy.org/correlations", "https://doi.org/10.1111/j.1502-3931.2008.00136.x", "https://link.springer.com/book/9780412393808"], "source_compilation": "Benton (1993), The Fossil Record 2 ; ages originaux Harland et al. (1990), A Geologic Time Scale 1989. Recalage large ICS 2026/06.", "reconstructions": "Illustrations artistiques générées, détails et couleurs hypothétiques ; sans valeur de preuve anatomique."}, "permien": {"id": "permien", "title": "Crise Permien–Trias", "unit": "familles", "scope": "groupes marins", "bins": [{"name": "Assélien", "original_intervals": ["Asselian"], "older_Ma": 298.9, "younger_Ma": 293.52, "midpoint_Ma": 296.21}, {"name": "Sakmarien", "original_intervals": ["Sakmarian"], "older_Ma": 293.52, "younger_Ma": 290.1, "midpoint_Ma": 291.81}, {"name": "Artinskien", "original_intervals": ["Artinskian"], "older_Ma": 290.1, "younger_Ma": 283.3, "midpoint_Ma": 286.70000000000005}, {"name": "Kungurien regroupé", "original_intervals": ["Kungurian", "Ufimian"], "older_Ma": 283.3, "younger_Ma": 274.4, "midpoint_Ma": 278.85}, {"name": "Guadalupien–Lopingien regroupés", "original_intervals": ["Kazanian", "Tatarian"], "older_Ma": 274.4, "younger_Ma": 251.902, "midpoint_Ma": 263.15099999999995}, {"name": "Trias inférieur", "original_intervals": ["Scythian"], "older_Ma": 251.902, "younger_Ma": 247, "midpoint_Ma": 249.451}, {"name": "Anisien", "original_intervals": ["Anisian"], "older_Ma": 247, "younger_Ma": 241.464, "midpoint_Ma": 244.232}, {"name": "Ladinien", "original_intervals": ["Ladinian"], "older_Ma": 241.464, "younger_Ma": 237, "midpoint_Ma": 239.232}, {"name": "Carnien", "original_intervals": ["Carnian"], "older_Ma": 237, "younger_Ma": 227.3, "midpoint_Ma": 232.15}, {"name": "Norien", "original_intervals": ["Norian"], "older_Ma": 227.3, "younger_Ma": 205.7, "midpoint_Ma": 216.5}, {"name": "Rhétien", "original_intervals": ["Rhaetian"], "older_Ma": 205.7, "younger_Ma": 201.4, "midpoint_Ma": 203.55}], "method": "Familles nommées distinctes de la compilation historique Benton (1993), matrices fournies par le professeur. Seules les cases numériques 1 sont retenues ; « ? » est ignoré. Les durées des intervalles sont inégales : une union longue peut cumuler davantage de familles. Chaque point est placé au milieu de son intervalle ; les segments relient les points sans reconstituer une évolution instantanée. Une famille peut survivre tout en perdant de nombreuses espèces. Les valeurs ne sont donc pas des pourcentages d’espèces disparues ni des taux d’extinction.", "specific_method": "Les anciens Kungurien et Ufimien sont réunis ; les anciens Kazanien et Tatarien sont réunis. Le Scythien correspond ici au Trias inférieur regroupé. Le point du Trias inférieur intègre plusieurs millions d’années de reprise ; il ne mesure pas le minimum de la crise.", "references": ["https://stratigraphy.org/chart/", "https://stratigraphy.org/correlations", "https://doi.org/10.1111/j.1502-3931.2008.00136.x", "https://link.springer.com/book/9780412393808"], "source_compilation": "Benton (1993), The Fossil Record 2 ; ages originaux Harland et al. (1990), A Geologic Time Scale 1989. Recalage large ICS 2026/06.", "reconstructions": "Illustrations artistiques générées, détails et couleurs hypothétiques ; sans valeur de preuve anatomique."}, "trias": {"id": "trias", "title": "Crise Trias–Jurassique", "unit": "familles", "scope": "groupes marins", "bins": [{"name": "Ladinien", "original_intervals": ["Ladinian"], "older_Ma": 241.464, "younger_Ma": 237, "midpoint_Ma": 239.232}, {"name": "Carnien", "original_intervals": ["Carnian"], "older_Ma": 237, "younger_Ma": 227.3, "midpoint_Ma": 232.15}, {"name": "Norien", "original_intervals": ["Norian"], "older_Ma": 227.3, "younger_Ma": 205.7, "midpoint_Ma": 216.5}, {"name": "Rhétien", "original_intervals": ["Rhaetian"], "older_Ma": 205.7, "younger_Ma": 201.4, "midpoint_Ma": 203.55}, {"name": "Hettangien", "original_intervals": ["Hettangian"], "older_Ma": 201.4, "younger_Ma": 199.5, "midpoint_Ma": 200.45}, {"name": "Sinémurien", "original_intervals": ["Sinemurian"], "older_Ma": 199.5, "younger_Ma": 192.9, "midpoint_Ma": 196.2}, {"name": "Pliensbachien", "original_intervals": ["Pliensbachian"], "older_Ma": 192.9, "younger_Ma": 184.2, "midpoint_Ma": 188.55}, {"name": "Toarcien", "original_intervals": ["Toarcian"], "older_Ma": 184.2, "younger_Ma": 174.7, "midpoint_Ma": 179.45}], "method": "Familles nommées distinctes de la compilation historique Benton (1993), matrices fournies par le professeur. Seules les cases numériques 1 sont retenues ; « ? » est ignoré. Les durées des intervalles sont inégales : une union longue peut cumuler davantage de familles. Chaque point est placé au milieu de son intervalle ; les segments relient les points sans reconstituer une évolution instantanée. Une famille peut survivre tout en perdant de nombreuses espèces. Les valeurs ne sont donc pas des pourcentages d’espèces disparues ni des taux d’extinction.", "specific_method": "Les familles sont décomptées dans les intervalles Ladinien à Toarcien. Un nombre de familles de bivalves stable à la transition peut masquer un renouvellement des genres et des espèces à l’intérieur des familles.", "references": ["https://stratigraphy.org/chart/", "https://stratigraphy.org/correlations", "https://doi.org/10.1111/j.1502-3931.2008.00136.x", "https://link.springer.com/book/9780412393808"], "source_compilation": "Benton (1993), The Fossil Record 2 ; ages originaux Harland et al. (1990), A Geologic Time Scale 1989. Recalage large ICS 2026/06.", "reconstructions": "Illustrations artistiques générées, détails et couleurs hypothétiques ; sans valeur de preuve anatomique."}, "cretace": {"id": "cretace", "title": "Crise Crétacé–Paléogène", "unit": "familles", "scope": "groupes marins", "bins": [{"name": "Turonien", "original_intervals": ["Turonian"], "older_Ma": 93.9, "younger_Ma": 89.8, "midpoint_Ma": 91.85}, {"name": "Coniacien", "original_intervals": ["Coniacian"], "older_Ma": 89.8, "younger_Ma": 85.7, "midpoint_Ma": 87.75}, {"name": "Santonien", "original_intervals": ["Santonian"], "older_Ma": 85.7, "younger_Ma": 83.6, "midpoint_Ma": 84.65}, {"name": "Campanien", "original_intervals": ["Campanian"], "older_Ma": 83.6, "younger_Ma": 72.2, "midpoint_Ma": 77.9}, {"name": "Maastrichtien", "original_intervals": ["Maastrichtian"], "older_Ma": 72.2, "younger_Ma": 66, "midpoint_Ma": 69.1}, {"name": "Paléocène regroupé", "original_intervals": ["Danian", "Thanetian"], "older_Ma": 66, "younger_Ma": 56, "midpoint_Ma": 61.0}, {"name": "Yprésien", "original_intervals": ["Ypresian"], "older_Ma": 56, "younger_Ma": 48.07, "midpoint_Ma": 52.035}, {"name": "Lutétien", "original_intervals": ["Lutetian"], "older_Ma": 48.07, "younger_Ma": 41.03, "midpoint_Ma": 44.55}], "method": "Familles nommées distinctes de la compilation historique Benton (1993), matrices fournies par le professeur. Seules les cases numériques 1 sont retenues ; « ? » est ignoré. Les durées des intervalles sont inégales : une union longue peut cumuler davantage de familles. Chaque point est placé au milieu de son intervalle ; les segments relient les points sans reconstituer une évolution instantanée. Une famille peut survivre tout en perdant de nombreuses espèces. Les valeurs ne sont donc pas des pourcentages d’espèces disparues ni des taux d’extinction.", "specific_method": "Les anciennes colonnes Danien et Thanétien sont réunies dans le Paléocène (66–56 Ma), car le tableau ne distingue pas le Sélandien. Cela évite de laisser un intervalle fictivement vide ou d’attribuer des présences à un étage plus fin. Les trois courbes concernent uniquement des groupes marins ; les mammifères ne sont pas représentés.", "references": ["https://stratigraphy.org/chart/", "https://stratigraphy.org/correlations", "https://doi.org/10.1111/j.1502-3931.2008.00136.x", "https://link.springer.com/book/9780412393808"], "source_compilation": "Benton (1993), The Fossil Record 2 ; ages originaux Harland et al. (1990), A Geologic Time Scale 1989. Recalage large ICS 2026/06.", "reconstructions": "Illustrations artistiques générées, détails et couleurs hypothétiques ; sans valeur de preuve anatomique."}};
