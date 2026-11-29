# Armandev — Modes clair et sombre

## Accord préalable
Le complément demande de valider une spécification avant de modifier le site. La spécification complète `theme-spec.md` est disponible avec son tableau de couleurs, ses rapports WCAG calculés, ses décisions section par section, le croquis du bouton et la chronologie de la transition.

**Aucun changement de thème n’a encore été appliqué.** Après approbation, réaliser les étapes suivantes sans modifier les contenus, la structure des sections ou le formulaire.

## Design proposé
- Mode clair : fond blanc cassé, cartes claires, accueil / avant-après / pied de page en îlots bleu nuit.
- Mode sombre : fond bleu nuit, cartes et îlots sur des paliers bleus plus clairs, sans grandes surfaces blanches ni noires pures.
- Papier toujours clair avec encre bleu nuit, même en sombre. Captures de projets atténuées à 0,92 en sombre, sans animation de filtre.
- Orange de marque sur les boutons, texte bleu nuit. Petit texte orange foncé sur clair.
- Logo adapté à sa surface, deux versions superposées avec fondu. Favicon adapté à la préférence système.
- Bouton de 44 px : soleil à rayons diagonaux, lune par masque coulissant ; aucune animation permanente.

## Contrastes calculés
Rapports minimums sur fond / surface / surface-haute :

| Paire | Clair | Sombre |
|---|---:|---:|
| Texte principal | 15,88:1 | 12,59:1 |
| Texte secondaire | 9,21:1 | 7,21:1 |
| Accent textuel / focus | 4,61:1 | 5,28:1 |
| Contours fonctionnels | 4,23:1 | 3,80:1 |

Texte bleu nuit sur orange : 6,37:1. Les contours fonctionnels sont renforcés par rapport aux bordures décoratives du brief. Ces valeurs valident la palette proposée, pas encore le rendu réel ; l’audit du navigateur suivra.

## Étapes après accord
1. **Infrastructure** : préférence système par défaut, mémorisation protégée, trois choix Automatique / Clair / Sombre, suivi système et synchronisation entre onglets.
2. **Couleurs** : migration de toutes les sections vers les jetons sémantiques, papier conservé, surfaces et états lisibles dans les deux thèmes ; fournir l’inventaire exact des remplacements.
3. **Mouvement** : bouton GSAP réversible de 0,55 s ; révélation circulaire de la page de 0,80 s, verrou anti-clics répétés, conservation du scroll et des saisies.
4. **Revue** : captures de chaque section à 375, 768 et 1440 px dans les deux thèmes, contrôles ouverts, sélectionnés et focus.
5. **Audit et documentation** : tests des préférences, stockage bloqué, onglets, clavier, sans JavaScript, mouvement réduit, couleurs forcées, impression et performance CPU ×4/×6 avec Slow 4G. Rapporter les preuves et les limites, sans inventer de résultat.

## Détails techniques
- Projet TanStack Start : script pré-hydratation dans le document racine avant les styles, et non dans un `index.html` absent.
- `ThemeProvider` et `useTheme` avec `useSyncExternalStore`, clé `armandev-theme`, attribut `data-theme`, `theme-color`, Tailwind v4 et repli CSS système sans JavaScript.
- View Transitions + Web Animations pour la page ; repli par calque circulaire GSAP. Fondu de 0,25 s pour système / onglet / mode allégé ; mode réduit instantané.
- Les animations existantes restent en place : aucune migration générale vers GSAP et aucun nouveau panneau, scène épinglée ou espace admin inexistant.
- Aucune refonte du formulaire ou connexion de service. Les fichiers complets restent dans le projet.

**Approuver la spécification pour commencer l’étape 1.**
