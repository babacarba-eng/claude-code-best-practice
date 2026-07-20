/**
 * createSurveyForm.gs
 *
 * Crée automatiquement le formulaire Google "Enquête interne : Optimisation de notre
 * quotidien et de nos outils" dans le Google Drive de l'utilisateur connecté.
 *
 * Pour l'exécuter :
 *   1. Ouvrez script.google.com et collez ce fichier.
 *   2. Cliquez sur "Exécuter" (fonction : createSurveyForm).
 *   3. Acceptez les autorisations OAuth demandées.
 *   4. Consultez View → Execution log pour obtenir les URLs.
 */

function createSurveyForm() {

  // ── Création du formulaire ──────────────────────────────────────────────────
  var form = FormApp.create("Enquête interne : Optimisation de notre quotidien et de nos outils");

  form.setDescription(
    "Bonjour à tous ! Dans le cadre de mon stage, je mène une courte réflexion sur nos " +
    "processus internes et nos outils de travail. L'objectif est d'identifier ce qui " +
    "fonctionne bien et, surtout, ce qui pourrait être amélioré ou simplifié pour vous " +
    "faire gagner du temps au quotidien. Ce questionnaire est anonyme et ne vous prendra " +
    "que 3 minutes. Merci d'avance pour votre aide !"
  );

  // Désactive la collecte d'adresses e-mail pour garantir l'anonymat
  form.setCollectEmail(false);


  // ── SECTION 1 : Contexte et Outils actuels ─────────────────────────────────
  form.addSectionHeaderItem()
    .setTitle("Section 1 : Contexte et Outils actuels");

  // Q1 — Choix multiple : département
  form.addMultipleChoiceItem()
    .setTitle("Dans quel département ou pôle travaillez-vous ?")
    .setChoiceValues(["Ventes", "Marketing", "Opérations", "Tech/IT", "RH", "Autre"])
    .setRequired(true);

  // Q2 — Échelle linéaire 1-5 : fluidité des outils
  form.addScaleItem()
    .setTitle("Comment évaluez-vous la fluidité de vos outils de travail actuels ?")
    .setBounds(1, 5)
    .setLabels("Très complexes/Lents", "Très fluides/Performants")
    .setRequired(true);

  // Q3 — Paragraphe : outils posant problème
  form.addParagraphTextItem()
    .setTitle(
      "Quels sont les outils ou logiciels que vous utilisez le plus souvent " +
      "et qui vous posent parfois problème ?"
    )
    .setRequired(false);


  // ── SECTION 2 : Identification des "Douleurs" (Pain Points) ────────────────
  form.addPageBreakItem()
    .setTitle("Section 2 : Identification des \"Douleurs\" (Pain Points)");

  // Q4 — Paragraphe : tâche chronophage sans valeur ajoutée
  form.addParagraphTextItem()
    .setTitle(
      "Au quotidien, quelle tâche vous prend le plus de temps " +
      "avec le moins de valeur ajoutée ?"
    )
    .setRequired(false);

  // Q5 — Choix multiple avec option "Autre" : source d'erreur principale
  form.addMultipleChoiceItem()
    .setTitle(
      "Quel est le point de blocage ou la source d'erreur la plus fréquente " +
      "dans votre service ?"
    )
    .setChoiceValues([
      "Mauvaise communication entre équipes",
      "Processus de validation trop longs",
      "Données éparpillées",
      "Tâches répétitives non automatisées",
      "Outils inadaptés"
    ])
    .showOtherOption(true)  // active l'option "Autre" libre
    .setRequired(false);

  // Q6 — Paragraphe : changement magique
  form.addParagraphTextItem()
    .setTitle(
      "Si vous aviez une baguette magique, quel problème ou tâche " +
      "changeriez-vous immédiatement ?"
    )
    .setRequired(false);


  // ── SECTION 3 : Clôture et Suivi ───────────────────────────────────────────
  form.addPageBreakItem()
    .setTitle("Section 3 : Clôture et Suivi");

  // Q7 — Paragraphe : autres frustrations / idées
  form.addParagraphTextItem()
    .setTitle(
      "Y a-t-il un autre sujet de frustration ou une idée d'amélioration " +
      "que vous aimeriez partager ?"
    )
    .setRequired(false);

  // Q8 — Choix multiple : disponibilité pour un entretien
  form.addMultipleChoiceItem()
    .setTitle(
      "Seriez-vous ouvert(e) à en discuter 5 minutes autour d'un café " +
      "pour approfondir ?"
    )
    .setChoiceValues([
      "Oui, avec plaisir ! (Laissez votre prénom)",
      "Non, pas pour le moment."
    ])
    .setRequired(true);


  // ── Affichage des URLs dans le journal d'exécution ─────────────────────────
  Logger.log("=== Formulaire créé avec succès ! ===");
  Logger.log("URL d'édition  : " + form.getEditUrl());
  Logger.log("URL de réponse : " + form.getPublishedUrl());
}
