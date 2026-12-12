# Trente, au bord de la Sarthe

Le site du week-end des 30 ans : 17 au 19 septembre 2027, base de plein air Préférence Plein Air, face à Saint-Céneri-le-Gérei.

Site statique (HTML, CSS, un peu de JavaScript), sans base de données : les réponses arrivent dans un Google Form et sa feuille Google Sheets.

## Brancher le formulaire

1. Va sur [script.google.com](https://script.google.com), crée un nouveau projet et colle le contenu de `google-form/creer-formulaire.gs`.
2. Exécute la fonction `creerFormulaire` et accepte l'autorisation demandée par Google.
3. Dans le journal d'exécution, copie le lien d'intégration (il finit par `viewform?embedded=true`).
4. Colle-le dans `config.js`, à la ligne `formUrl`, puis pousse la modification.

Le formulaire s'affiche alors dans la section « Répondre à l'invitation ». Tant que `formUrl` est vide, le site affiche « Le formulaire arrive très bientôt ».

## Modifier les textes

- Date limite de réponse : `config.js`, ligne `dateLimite`.
- Tout le reste (programme, activités, liste des choses à apporter) : directement dans `index.html`.

## Mise en ligne

GitHub Pages, branche `main`, dossier racine. Le site est en `noindex` : il n'apparaît pas dans les moteurs de recherche, mais toute personne qui a le lien peut l'ouvrir.

## Fichiers

- `index.html` : la page
- `styles.css` : la mise en forme
- `config.js` : les réglages (lien du formulaire, date limite)
- `main.js` : insère le formulaire et la date limite
- `google-form/creer-formulaire.gs` : script qui crée le Google Form et sa feuille de réponses
