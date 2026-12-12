/**
 * Crée le Google Form de réponse au week-end « Trente », avec sa feuille de réponses.
 *
 * Mode d'emploi :
 *   1. Va sur https://script.google.com et clique sur « Nouveau projet ».
 *   2. Remplace tout le contenu par ce fichier, puis enregistre.
 *   3. Choisis la fonction creerFormulaire et clique sur « Exécuter ».
 *      Google te demande d'autoriser le script : accepte (il crée seulement un formulaire et une feuille dans ton Drive).
 *   4. Ouvre le « Journal d'exécution » : copie le lien d'intégration et colle-le dans config.js (formUrl).
 *
 * Lance-le une seule fois : chaque exécution crée un nouveau formulaire.
 */

var ACTIVITES = [
  "Canoë-kayak",
  "Accrobranche",
  "Escalade",
  "Tir à l'arc",
  "Course d'orientation",
  "Disc golf",
  "Aucune, je profite du bord de l'eau"
];

function creerFormulaire() {
  var form = FormApp.create("Trente : réponse à l'invitation");
  form.setDescription(
    "Week-end du 17 au 19 septembre 2027 au bord de la Sarthe, face à Saint-Céneri-le-Gérei.\n" +
    "Une réponse par personne. Ça nous prend deux minutes à compter, et à toi deux minutes à remplir."
  );
  form.setProgressBar(true);
  form.setAllowResponseEdits(true);
  form.setCollectEmail(false);
  form.setConfirmationMessage(
    "Merci, ta réponse est bien enregistrée. On revient vers toi avec les infos pratiques avant le week-end."
  );

  // Page 1 : qui es-tu, viens-tu ?
  form.addTextItem()
    .setTitle("Prénom et nom")
    .setRequired(true);

  form.addTextItem()
    .setTitle("Email ou téléphone")
    .setHelpText("Pour t'envoyer les infos pratiques et l'organisation du covoiturage.")
    .setRequired(true);

  var presence = form.addMultipleChoiceItem()
    .setTitle("Tu viens ?")
    .setRequired(true);

  // Page 2 : les détails (seulement si tu viens ou si tu hésites)
  var pageDetails = form.addPageBreakItem()
    .setTitle("Les détails")
    .setHelpText("Pour qu'on compte les tentes, les assiettes et les places en canoë.");

  form.addMultipleChoiceItem()
    .setTitle("Quand arrives-tu ?")
    .setHelpText(
      "On te conseille le vendredi soir : arriver le samedi, c'est rater la première soirée et le début des activités, qui commencent samedi matin."
    )
    .setChoiceValues([
      "Vendredi 17 en fin de journée",
      "Samedi 18 au matin",
      "Samedi 18 dans l'après-midi ou plus tard"
    ])
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle("Quelles nuits dors-tu sur place ?")
    .setChoiceValues([
      "Nuit du vendredi au samedi",
      "Nuit du samedi au dimanche"
    ])
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle("Ton régime alimentaire")
    .setChoiceValues([
      "Je mange de tout",
      "Végétarien",
      "Végétalien",
      "Sans gluten",
      "Sans porc"
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addTextItem()
    .setTitle("Allergies ou précisions sur ce que tu manges")
    .setHelpText("Laisse vide si rien à signaler.");

  form.addCheckboxItem()
    .setTitle("Quelles activités te tentent ?")
    .setHelpText(
      "Encadrées par Préférence Plein Air et à ta charge, à régler sur place : environ 10 à 20 € par personne selon l'activité. Ça nous aide à réserver les créneaux."
    )
    .setChoiceValues(ACTIVITES)
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle("Comment viens-tu ?")
    .setChoiceValues([
      "En voiture, et j'ai des places à proposer",
      "En voiture, mais c'est complet",
      "Je cherche une place en covoiturage",
      "En train jusqu'à Alençon"
    ])
    .setRequired(true);

  form.addTextItem()
    .setTitle("Covoiturage : d'où pars-tu, et combien de places ?")
    .setHelpText("Par exemple : Paris 18e, 2 places. Laisse vide si tu n'es pas concerné.");

  // Page 3 : un dernier mot (tout le monde arrive ici)
  var pageFin = form.addPageBreakItem()
    .setTitle("Un dernier mot");

  form.addParagraphTextItem()
    .setTitle("Remarques, questions, chanson à passer à la soirée")
    .setHelpText("Facultatif.");

  // Embranchement : si tu ne viens pas, on saute directement à la fin.
  presence.setChoices([
    presence.createChoice("Oui, évidemment", pageDetails),
    presence.createChoice("Je ne sais pas encore", pageDetails),
    presence.createChoice("Non, malheureusement", pageFin)
  ]);

  // Feuille de réponses
  var feuille = SpreadsheetApp.create("Trente : réponses");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, feuille.getId());

  var lienPublic = form.getPublishedUrl();
  var lienIntegration = lienPublic + (lienPublic.indexOf("?") === -1 ? "?" : "&") + "embedded=true";

  Logger.log("Lien d'intégration à coller dans config.js (formUrl) :\n" + lienIntegration);
  Logger.log("Modifier le formulaire :\n" + form.getEditUrl());
  Logger.log("Feuille des réponses :\n" + feuille.getUrl());
}
