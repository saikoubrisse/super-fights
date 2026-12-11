# Super Fights

App de Saïkou (coach MMA, club Les Gaulois MMA) pour organiser ses super fights hebdomadaires (grappling, lutte…) : élèves, tirage au sort animé Bleus/Rouges, formats Bleus contre Rouges, Dernier debout, Tableau, Poule, résultats, historique, fiches élèves.

## Technique
- Un seul fichier `index.html`, JavaScript sans framework, hébergé sur GitHub Pages (branche `main`, racine).
- Données : cache dans le navigateur + synchronisation avec la feuille Google Sheets « Super Fights » via Apps Script (`Code.gs`, déployé par Saïkou ; URL dans `API_URL`). Un code d'accès est demandé une fois par appareil. Si Code.gs change, Saïkou doit le recoller et faire Déployer > Gérer les déploiements > Nouvelle version.
- Une copie existe aussi en page Claude (artifact « Super Fights ») utilisée pour la première séance du 11/12/2026.

## Règles de Saïkou
- Toujours en français, simple, direct. Ne jamais dire que ça marche sans avoir testé ; dire ce qui n'a pas été vérifié.
- Publier directement sur `main` les changements terminés et testés ; poser une courte question seulement pour un gros changement (refonte d'écran, suppression de données).
- Design épuré, premium, uniforme, inspiré des apps Google. Jamais d'emojis. Pas de texte d'aide ou d'explication dans l'app. Orthographe et majuscules correctes. La mise en page ne saute jamais.
- Pas de boutons +/− : il tape les nombres. Tout est modifiable dans l'app (appui long = Renommer/Supprimer, glisser à gauche = supprimer). Reprendre les derniers réglages. Listes de choix en ordre alphabétique.
- iPhone et ordinateur identiques.
- Esprit des super fights : du fun, du hasard ; pas d'équilibrage par poids ou niveau. Résultat = finition ou match nul (pas de points de combat).
- Quand il exprime une règle durable (« toujours », « jamais », correction répétée), l'ajouter ici tout de suite.
