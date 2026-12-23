# Graphiques de richesse familiale

Les cinq figures PNG et SVG sont affichées dans les dossiers. Les points sont des nombres de familles distinctes, pas des pourcentages d'espèces disparues. Les illustrations sont des reconstitutions artistiques hypothétiques.

## Réplication et traçabilité

`python scripts/build-family-charts.py /chemin/vers/les/ODS` reconstruit les quatre nouvelles figures et les cinq jeux de données à partir des matrices originales. Les figures Permien–Trias `permien.png` et `permien.svg`, déjà validées avec le professeur, sont conservées sans modification. Leurs valeurs sont recomptées par ce script.

`family-richness.csv` contient les valeurs, intervalles, bornes et familles. Chaque JSON de crise contient également les cellules sources présentes, les regroupements et la méthode. `source-files.json` fournit les empreintes SHA-256 des fichiers utilisés. Le classeur composite `reptiles marins.ods` n'est pas ajouté aux comptages : il répète notamment plusieurs tableaux déjà employés.

Les noms familiaux sont normalisés pour le dédoublonnage : par exemple, les deux lignes Davidsoniidae du fichier Brachiopoda ne constituent qu'une famille. Seuls les noms en -idae/-aceae sont retenus ; seule une présence numérique égale à 1 est comptée, jamais un « ? ». Pour les bivalves, seule la classe Bivalvia est retenue.

## Contrôle des totaux

467 totaux sources sur 468 sont confirmés par recomptage des cases. Une cellule de total du tableau Brachiopoda au Givétien indique 84 ; le recomptage des lignes donne 73 présences brutes. Après dédoublonnage de Davidsoniidae, le nombre de familles distinctes est 72, valeur affichée dans la figure. `source-total-checks.csv` conserve cet écart explicitement. Les figures sont calculées à partir des lignes de présence, jamais des totaux mis en cache.

## Recalage temporel

Âges et couleurs : ICS 2026/06, https://stratigraphy.org/chart/ (CC BY 4.0). Les matrices originales citent Benton (1993), *The Fossil Record 2*, et Harland et al. (1990), *A Geologic Time Scale 1989*. Les anciens intervalles régionaux ne sont pas redistribués dans des étages plus fins sans données.

Ordovicien : union Tremadoc+Arenig+Llanvirn+Llandeilo, puis Caradoc+Ashgill ; grands ensembles inférieur–moyen et supérieur, corrélation approximative de Bergström et al. (2008), https://doi.org/10.1111/j.1502-3931.2008.00136.x, tableau diffusé par https://stratigraphy.org/correlations. Le détail de l'Hirnantien n'est pas résolu.

Permien : unions Kungurien+Ufimien et Kazanien+Tatarien, conformément au graphique validé ; Scythien = Trias inférieur regroupé.

Paléogène : union des anciennes colonnes Danien+Thanétien en un Paléocène complet (66–56 Ma), car aucun Sélandien n'est distingué dans les matrices.

Les intervalles ont des durées différentes : une union longue peut cumuler plus de familles. Les segments sont des guides entre points placés au milieu des intervalles. Ils ne constituent pas une interpolation observée, un taux d'extinction ou une reconstitution instantanée.
