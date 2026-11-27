# Emojidex — Front (proposition de correction)

Ce dépôt contient **une** version possible du front d'Emojidex. Elle reprend tout ce que nous avons vu en cours : modules, construction du DOM, appels à une API, gestion des erreurs, authentification par jeton et SASS.

Ce n'est pas **la** bonne réponse. Chaque développeur a son propre style de code : des noms différents, un autre découpage des fichiers, d'autres choix de mise en page. Si votre projet fonctionne, respecte les user stories et reste lisible, il est tout aussi valable. Servez-vous de ce code pour **comparer** et pour **débloquer une notion**, pas pour le recopier : c'est maintenant à vous de développer votre propre style.

---

## Lancer le projet

- [Lien de l'API](https://github.com/andre-formateur/emojidex-api)

1. Démarrez l'API : dans le dossier `api/`, `npm install` puis `npm start`.
2. Ouvrez `index.html` avec **Live Server**.
3. Connectez-vous avec `demo@emojidex.fr` / `demo1234`.

L'adresse de l'API se trouve dans `js/utils/global.js`.

---

## Organisation des fichiers

```
emojidex/
├── index.html          Connexion (page d'accueil)
├── register.html       Inscription
├── collection.html     Collection et filtres
├── game.html           Pierre-feuille-ciseaux
├── shop.html           Boutique
├── boosters.html       Boosters à ouvrir et ouverture
│
├── style.css           CSS compilé (ne pas modifier à la main)
├── scss/               Sources SASS
│
└── js/
    ├── models/         Appels à l'API (un fichier par thème)
    ├── builders/       Création des éléments HTML
    ├── utils/          Fonctions partagées par plusieurs pages
    └── views/          Un fichier par page HTML : événements et affichage
```

Chaque page HTML charge **un seul** fichier JavaScript, sa vue :

```html
<script src="./js/views/collection.js" type="module"></script>
```

La vue importe ensuite ce dont elle a besoin : les models pour parler à l'API, les builders pour créer le HTML, les utils pour le reste.

### Qui fait quoi ?

| Dossier | Rôle | Ce qu'il ne fait **pas** |
|---|---|---|
| `models/` | Envoie les requêtes à l'API, renvoie les données ou lève une erreur | Ne touche jamais au DOM |
| `builders/` | Reçoit des données, renvoie un élément HTML prêt à insérer | Ne fait aucun appel à l'API |
| `views/` | Écoute les événements, appelle les models, insère ce que renvoient les builders, affiche les erreurs | Ne contient ni `fetch` ni gros bloc de `createElement` |
| `utils/` | Petites fonctions réutilisées : jeton, erreurs, format des dates et des crédits, en-tête | — |

C'est le découpage **Modèle / Vue** vu en cours : le modèle s'occupe des données, la vue de l'affichage.