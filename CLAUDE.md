# Superfights

App de Saïkou (coach MMA, club Les Gaulois MMA) pour organiser ses superfights hebdomadaires (grappling, lutte…) : élèves, tirage au sort animé Bleus/Rouges, formats Gagnants contre gagnants, Dernier debout, Tableau, Poule, Groupes (MMA), avec l'interrupteur Par équipes (Bleus et Rouges), résultats, historique, fiches élèves.

## Technique
- Un seul fichier `index.html`, JavaScript sans framework, hébergé sur GitHub Pages (branche `main`, racine).
- Données : cache dans le navigateur + synchronisation avec la feuille Google Sheets « Superfights » via Apps Script (`Code.gs`, déployé par Saïkou ; URL dans `API_URL`). Un code d'accès est demandé une fois par appareil. Si Code.gs change, Saïkou doit le recoller et faire Déployer > Gérer les déploiements > Nouvelle version.
- À chaque publication, augmenter `APP_V` dans index.html : l'app compare avec la version en ligne et se recharge toute seule (sinon l'iPhone garde l'ancienne en cache).
- Une copie existe aussi en page Claude (artifact « Superfights ») utilisée pour la première séance du 11/12/2026.

## Règles de Saïkou
- Toujours en français, simple, direct. Ne jamais dire que ça marche sans avoir testé ; dire ce qui n'a pas été vérifié.
- Publier directement sur `main` les changements terminés et testés ; poser une courte question seulement pour un gros changement (refonte d'écran, suppression de données).
- Design épuré, premium, uniforme, inspiré des apps Google. Jamais d'emojis. Pas de texte d'aide ou d'explication dans l'app. Orthographe et majuscules correctes. La mise en page ne saute jamais.
- Pas de boutons +/− : il tape les nombres. Tout doit être gérable depuis l'app, sans repasser par Claude. Appui long sur une zone = mode modification façon iPhone : « − » rouge pour supprimer, toucher un élément pour le modifier, « Terminé » en haut à droite de l'en-tête et à la place du bouton principal en bas ; toucher n'importe où ailleurs quitte aussi le mode ; petite vibration à l'appui long. Glisser à gauche = supprimer. Reprendre les derniers réglages. Listes de choix en ordre alphabétique.
- iPhone et ordinateur identiques.
- Les boutons importants (Retour, actions) doivent être bien visibles et évidents : Retour en pastille blanche pleine avec flèche, boutons secondaires remplis avec bordure marquée.
- Le nom de l'app s'écrit « Superfights » (un seul mot), et « superfight » pour un événement.
- Élèves : prénom et nom dans deux champs séparés. On crée un élève uniquement dans l'onglet Élèves.
- La page Présents n'affiche que les présents (pensée pour 40+ élèves). Bouton « Ajouter des élèves » → liste de tous les autres élèves à cocher (avec recherche), puis « Ajouter N élèves ». On peut y revenir à tout moment.
- L'app doit être fun et refléter le coin bleu / coin rouge (bandeau et boutons bleu/rouge), pas un design tout noir.
- Esprit des superfights : du fun, du hasard ; pas d'équilibrage par poids ou niveau. Résultat = finition ou match nul (pas de points de combat).
- Quand il exprime une règle durable (« toujours », « jamais », correction répétée), l'ajouter ici tout de suite.
- MMA : Saïkou compose lui-même les groupes (par catégorie de poids) : format « Groupes », chaque groupe en Poule, Gagnants contre gagnants ou Tableau (mêmes noms que les formats principaux). Toujours un gagnant (pas de match nul), façons de gagner : KO, TKO, Soumission, Décision. Pas de poids dans l'app pour l'instant. On ne garde pas les groupes d'une fois sur l'autre.
- Ordre des combats : toujours tiré au sort, avec au moins un autre combat entre deux combats d'un même élève (repos). Il doit toujours pouvoir changer l'ordre à la main (toucher un combat « À suivre »).
- Principe général : tout est aléatoire par défaut, mais il peut toujours modifier à la main selon son humeur.
- Formats par discipline : appui long sur un format pour passer en mode modification (− pour masquer, + pour remettre). En MMA, Dernier debout et Tableau sont masqués par défaut ; le Tableau existe à l'intérieur d'un groupe.
- Ajouter une discipline : un petit « + », pas le mot « Ajouter ».
- Mêmes noms partout (renommables dans l'app : appui long sur un format, puis le toucher ; « − » pour masquer) : formats Poule, Gagnants contre gagnants, Tableau, Dernier debout, Groupes ; les groupes reprennent Poule, Gagnants contre gagnants, Tableau avec le même fonctionnement. « Par équipes » (anciennement « Bleus contre Rouges ») n'est qu'un interrupteur d'équipes (toujours actif en Dernier debout).
- Cohérence : même en-tête (même hauteur, même taille de titre) sur toutes les pages ; le bouton principal (démarrer, ajouter, lancer) toujours fixé en bas, au même endroit.
- Chaque discipline a sa page (appui long sur la discipline puis toucher) : nom, match nul autorisé, réglage par défaut (format + équipes), formats affichés, façons de gagner. Défauts : Grappling et Lutte = Par équipes + Gagnants contre gagnants ; MMA = Chacun pour soi + Groupes.
- Style Google (Material 3), le même que Coaching (modèle commun de ses applis) : police Roboto 400/500, fond #131314 en sombre (clair automatique selon l'iPhone), accent bleu #A8C7FA / #0B57D0, boutons en pilule, choix sélectionnés en bleu tonal, cartes plates sans contour, titres de section en petit bleu. En-tête simple : titre sur le fond, flèche ← ronde pour revenir, pas de logo ni de bandeau coloré (23/12/2026).
- Le bleu et le rouge servent seulement à ce qui touche aux équipes (tirage, écran VS, coins des combats, score, choix « Par équipes », résultat) ; découpe bleu/rouge = ligne verticale pile au milieu.
- Logo : mêmes couleurs que l'appli : hache blanche centrée sur fond coupé verticalement, bleu #0B57D0 à gauche, rouge #B3261E à droite (les couleurs des équipes dans l'appli) ; hache placée et dimensionnée exactement comme le logo d'origine validé (fer bien centré, ligne du milieu à la jonction fer/manche). Ne plus déplacer la hache sans qu'il le demande.
- Ordre modifiable : en mode modification, on déplace en glissant (disciplines et formats en glissant l'élément, façons de gagner, groupes et combats « À suivre » avec la poignée ≡). L'app s'ouvre toujours sur la première discipline de la liste (MMA, puis Lutte, puis Grappling). L'ordre choisi par Saïkou prime sur l'ordre alphabétique (les élèves restent par ordre alphabétique).
- Jamais deux fois le même combat dans un superfight (aucun élève ne réaffronte quelqu'un qu'il a déjà affronté, combat décisif compris). Jamais deux combats d'affilée pour un élève, même d'un tour à l'autre.
- Pendant les combats, « Nouveau tirage » refait le tour en cours (s'il n'a pas commencé) ou remélange l'ordre ; appui long sur le combat en cours : Mettre en suivant, Mettre à la fin, Supprimer.
- Pendant un superfight, tout reste modifiable : page « Réglages » (combats maximum, égalité, points du nul, finale, victoires d'affilée…) et « Ajouter un combat » ; les combats en trop sont retirés, la suite se recalcule.
- Noms des combattants : le nom de famille en grand, le prénom en petit (on appelle les fighters par leur nom). Aucun nom n'est jamais coupé (pas de « … ») : le texte rétrécit, puis passe à la ligne si besoin.
- Toutes les pages ont exactement le même en-tête (64 px, titre 22 px au même endroit) ; le contenu commence toujours à la même hauteur et le bouton principal est toujours au même endroit en bas. Vérifier en mesurant chaque page avant de publier.
- Après un retrait (présent, membre d'un groupe, façon de gagner), une petite barre « Annuler » apparaît en bas pendant quelques secondes, comme dans les applis Google.
- Les présents sont gardés pour la journée : après un superfight, on peut en relancer un tout de suite sans recocher les élèves.
- Appui long partout : historique (discipline, date, supprimer), membres d'un groupe (changer de groupe, nouveau groupe, retirer), en plus des disciplines, formats, façons de gagner, groupes, combats, élèves et présents.
