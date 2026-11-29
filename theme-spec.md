# Armandev — Spécification des thèmes clair et sombre

**Statut : proposition à approuver, avant toute modification du site.**

Ce complément conserve les textes, l’ordre des sections, les liens, le formulaire et le simulateur. Il ajoute uniquement les thèmes et leur mouvement. Aucun branchement du formulaire ni autre changement de fonctionnement ne fait partie de cette intervention.

## 1. Palette et contrastes calculés

Les valeurs sont issues de la palette de marque. Elles seront converties en `oklch` dans le système de styles ; les valeurs hexadécimales ci-dessous servent à la revue. Les rapports sont calculés selon WCAG, à partir de la luminance sRGB, sans transparence.

| Jeton sémantique | Clair | Sombre | Usage / justification |
|---|---|---|---|
| fond | #F8FAFC | #0F172A | Fond général, blanc cassé et bleu nuit de marque |
| surface | #FFFFFF | #151F36 | Cartes, panneaux et champs ; bleu nuit relevé en sombre |
| surface-haute | #EEF2F7 | #1C2742 | Niveau supérieur, sélection et panneaux actifs |
| ligne | #64748B | #71829E | Contours fonctionnels, renforcés pour dépasser 3:1 |
| texte | #0F172A | #E8EDF4 | Titres et texte principal ; blanc atténué en sombre |
| texte-secondaire | #334155 | #A9B6C9 | Paragraphes et indications |
| accent | #F97316 | #F97316 | Aplats orange de marque, inchangés |
| texte-sur-accent | #0F172A | #0F172A | Texte et icônes sur les boutons orange |
| accent-texte | #C2410C | #F97316 | Orange foncé sur clair, orange de marque sur sombre |
| focus | #C2410C | #F97316 | Anneau de focus de 2 px, décalé de 3 px |
| sélection | #C2410C | #F97316 | Fond de sélection du texte |
| texte-sélection | #F8FAFC | #0F172A | Texte sélectionné, contrasté |
| papier | #F8FAFC | #E6EBF2 | Les objets de papier restent clairs |
| encre-papier | #0F172A | #0F172A | Encre des objets de papier, jamais inversée |
| ligne-décorative | #CBD5E1 | #2A3652 | Séparateurs non fonctionnels ; ne remplace pas un contour de champ |
| îlot-marque | #0F172A | #1C2742 | Accueil, avant/après et pied de page |
| texte-îlot | #E8EDF4 | #E8EDF4 | Texte des îlots, indépendant du thème général |
| accent-texte-îlot | #F97316 | #F97316 | Petits accents sur les îlots sombres |
| ombre | Bleu nuit à 12 %, ombre douce | Aucune | En sombre : une bordure et un palier de surface remplacent les ombres |

Le blanc pur est réservé aux surfaces claires. Aucune grande surface noire ou blanche pure en sombre. Les nuances ajoutées sont uniquement des dérivés des bleus, gris et orange de marque. Le vert WhatsApp déjà présent reste réservé à WhatsApp, sans nouvelle couleur verte.

### Rapports calculés (fond / surface / surface-haute)

| Élément | Clair | Sombre | Minimum requis |
|---|---|---|---|
| Texte principal | 17,06 / 17,85 / 15,88 | 15,18 / 13,93 / 12,59 | 4,5:1 |
| Texte secondaire | 9,90 / 10,35 / 9,21 | 8,69 / 7,98 / 7,21 | 4,5:1 |
| Accent textuel | 4,95 / 5,18 / 4,61 | 6,37 / 5,85 / 5,28 | 4,5:1 |
| Focus | 4,95 / 5,18 / 4,61 | 6,37 / 5,85 / 5,28 | 3:1 |
| Contours fonctionnels | 4,55 / 4,76 / 4,23 | 4,58 / 4,21 / 3,80 | 3:1 |

Texte bleu nuit sur orange : **6,37:1** dans les deux modes. Encre bleu nuit sur papier sombre atténué : **14,90:1**. Texte sélectionné : **4,95:1** en clair et **6,37:1** en sombre.

Ces calculs valident les paires proposées, **pas encore les éléments rendus**. Les transparences, dégradés et états de composants seront audités dans le navigateur. Les textes actuellement à faible opacité devront être remplacés par les jetons de texte secondaire appropriés.

## 2. Décisions section par section

| Partie existante | Clair | Sombre |
|---|---|---|
| Animation d’entrée | Fond clair, symbole bleu nuit/orange | Fond bleu nuit, symbole clair/orange |
| En-tête | Logo clair sur l’accueil ; logo bleu nuit sur une surface claire après défilement | Surface sombre, logo clair ; contraste stable après défilement |
| Accueil | Îlot bleu nuit conservé ; maquettes et interfaces suivent leurs jetons | Îlot bleu relevé ; maquettes sur paliers de surface |
| Chiffres et technologies | Fond clair, chiffres bleu nuit, accents orange foncé | Fond bleu nuit, texte atténué, contrastes contrôlés |
| Services | Cartes claires, contours visibles | Surfaces bleues, bordures au lieu des ombres |
| Avant / Après | Îlot sombre ; cahier clair, interface lisible | Îlot bleu relevé ; cahier #E6EBF2 et encre bleu nuit ; interface sombre |
| Réalisations | Surfaces claires et captures inchangées | Surfaces bleues et captures à luminosité 0,92, sans animation de filtre |
| Simulateur | Surface claire, champs bordés, options sélectionnées contrastées | Surface bleue, champs et options avec contours fonctionnels visibles |
| Formules | Cartes claires, formule mise en avant par la surface et le contour | Paliers bleus ; bouton orange avec texte bleu nuit |
| Processus | Fond clair, tracé et repères orange foncé | Surface bleue, tracé orange et texte clair |
| À propos / secteurs | Fond clair, photo conservée | Fond bleu nuit, photo conservée, badges et icônes adaptés |
| Témoignages | Cartes claires si de vrais avis existent | Surfaces bleues ; section toujours masquée quand la liste est vide |
| FAQ | Fond clair, accordéon et focus contrastés | Surfaces bleues, ouvertures et contours visibles |
| Contact | Fond clair, champs clairs, mêmes contenus | Fond bleu nuit, champs bordés, erreurs et succès lisibles |
| Pied de page | Îlot bleu nuit, logo clair | Îlot bleu relevé, logo clair |
| WhatsApp / progression | Positions et valeurs inchangées | Positions et valeurs inchangées |

Les halos, néons et multiples effets de verre ne seront pas renforcés. Pour ce changement, les surfaces concernées seront remplacées par des aplats sémantiques ; aucun nouveau décor coûteux. Les motifs utilisent des lignes discrètes propres à chaque mode.

**Limites du site actuel :** il n’existe pas de scène d’accueil épinglée, de panneau de projet ni de document papier dans le simulateur. Nous ne les inventerons pas pour ce complément. Les tests porteront sur les éléments réellement présents : maquettes, cahier avant/après, menu mobile, FAQ et étapes du simulateur. Aucun espace admin n’existe.

## 3. Bouton personnalisé — croquis des états

Bouton circulaire d’au moins 44 × 44 px, bordure réelle, fond surface et focus visible. Soleil/lune dessinés en SVG, sans icône de bibliothèque. Les rayons reprennent l’inclinaison du « / » du logo.

```text
CLAIR / REPOS          SURVOL                 SOMBRE / REPOS
   /   /               /     /                  ___
 /   (●)   /         /   (●)   /                (  ◜ )
   /   /              /     /                   ‾‾‾
rayons diagonaux      rotation +12°          masque coulissant
                                             dans le disque
```

- Repos : aucune boucle.
- Survol/focus : rayons légèrement écartés, rotation de 12° en 0,20 s ; retour inverse.
- Appui : échelle 0,94 pendant 0,12 s.
- Bascule : une timeline GSAP réversible de 0,55 s ; rayons rentrés avec décalage de 0,03 s, masque coulissant, léger dépassement puis stabilisation. Retour lune → soleil par `reverse()`.
- Étiquette d’action : « Passer au thème sombre » ou « Passer au thème clair ». Pas de `aria-pressed`.
- Infobulle au survol/focus ; annonce masquée polie après changement.
- Contrôle radio « Automatique / Clair / Sombre » dans le menu mobile et le pied de page ; Automatique indique le thème résolu.

Les deux versions du logo sont superposées dans un emplacement stable. Elles se fondent selon la surface sur laquelle elles se trouvent : un logo ne devient pas foncé sur un îlot sombre simplement parce que le thème général est clair. La version bleu nuit sera dérivée du fichier fourni, sans modifier son dessin ni son orange. Le favicon SVG suit la préférence système du navigateur.

## 4. Storyboard de la transition

| Temps | Mouvement |
|---|---|
| 0,00 s | Verrouillage anti-double-clic ; origine au centre du bouton ; capture de la page actuelle |
| 0,00–0,12 s | Anticipation de l’appui |
| 0,00–0,55 s | Soleil → lune, ou animation inverse ; le bouton se pose avant la page |
| 0,00–0,80 s | Nouveau thème dévoilé depuis le bouton, jusqu’au coin le plus éloigné de l’écran |
| Pendant le passage | Fondu synchronisé du logo et des petits accents, 0,30 s ; aucun saut de taille |
| À la fin | Suppression de `theme-switching`, déverrouillage, restitution du focus et contrôle du scroll |

Mécanisme principal : API View Transitions et Web Animations, nouveau thème au-dessus dans les deux sens, cercle de rayon calculé, pas d’animation de filtre ni d’ombre.

Repli sans l’API : calque de fond du thème cible, cercle animé avec GSAP, application du thème dessous en fin de dévoilement, disparition du calque en 0,15 s. Sans origine (système ou autre onglet) : fondu simple de 0,25 s. Préférence de mouvement réduit : instantané. Mode allégé : fondu de 0,25 s. Aucun clic accepté pendant une transition ; nettoyage garanti même si une animation échoue.

Le scroll, les champs, les étapes, le menu et les accordéons ne seront ni réinitialisés ni remontés. Les animations existantes ne seront pas migrées vers GSAP : GSAP sera utilisé pour ce bouton et son repli, sans refonte hors périmètre. Aucun ScrollTrigger n’existe actuellement à rafraîchir.

## 5. Infrastructure et comportement

- Trois préférences : aucune (système), `light`, `dark`. Clé : `armandev-theme`. Accès au stockage protégés par `try/catch`, préférence en mémoire si le stockage est bloqué.
- Bascule rapide : opposé du thème affiché ; écrire la cible si différente du système, sinon supprimer la préférence. Une préférence explicite ne sera jamais effacée lors d’un simple changement du système.
- Écoute système uniquement en mode automatique ; synchronisation via `storage` entre onglets.
- `ThemeProvider` / `useTheme` avec `useSyncExternalStore`, instantané serveur stable, aucune logique du thème dispersée dans les sections.
- Script avant les styles, dans le `<head>` du document racine TanStack Start : ce projet ne possède pas d’`index.html` à modifier. Utiliser le mécanisme de script pré-hydratation de TanStack et éviter toute divergence d’hydratation.
- Attribut `data-theme`, `color-scheme`, deux balises `theme-color` et mise à jour du choix manuel.
- Tailwind v4 : variante basée sur `[data-theme="dark"]`, jetons par rôle, pas de `dark:` éparpillés.
- Sans JavaScript : repli CSS par `prefers-color-scheme` sur `:root:not([data-theme])`.
- Impression claire, et contrôles/focus/bordures réels dans `forced-colors`.

## 6. Validation et livrables après accord

1. Infrastructure et tests unitaires des règles système/stockage/bascule/verrou.
2. Migration des couleurs : classes `bg-white`, couleurs par teinte des sections, petits textes orange, opacités de texte, styles SVG/maquettes et motifs ; inventaire exact après modification.
3. Bouton animé et transition principale/repli.
4. Captures de toutes les sections à 375, 768 et 1440 px dans les deux thèmes ; état ouvert, sélectionné, focus, erreur et succès lorsque disponibles.
5. Audit automatique de contraste et d’accessibilité, complété par les rapports calculés. Les résultats réellement observés seront distingués des tests impossibles ou non applicables.
6. Tests système clair/sombre sans stockage, préférence opposée mémorisée, changement manuel, retour automatique, stockage bloqué, synchronisation entre deux onglets, clics répétés, saisie conservée, menu/FAQ ouverts, scroll rapide, sans JavaScript, mouvement réduit, couleurs forcées et impression.
7. Mesures CPU ×4/×6 et réseau Slow 4G ; mesure de fluidité du dévoilement. Si le seuil de 45 images/s n’est pas tenu, repli vers le fondu simple. Aucun score ou taux de fluidité ne sera annoncé avant mesure.
8. Document final : jetons réellement utilisés, captures clair/sombre, inventaire des couleurs remplacées, preuves des tests, limitations et explication des réglages.

Les fichiers complets de chaque étape seront conservés dans le projet, pas uniquement des extraits. Aucun test de réception email ni modification du formulaire ne sera ajouté dans ce complément.

**Décision attendue : approuver cette spécification pour commencer l’étape 1.**
