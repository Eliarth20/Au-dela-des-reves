
const questions = [
  {
    question: "Peter te propose de partir explorer Nyx avec lui. Qu'est-ce qui te ferait le plus plaisir ?",
    reponses: [
      { texte: "Découvrir les endroits cachés de la forêt et de l'arbre de Séléné.", resultat: "A" },
      { texte: "Partir à la recherche de secrets tenus par Hypnos.", resultat: "T" },
      { texte: "Observer ensemble l'Entre-deux-Mondes.", resultat: "TL" },
      { texte: "Ramener quelque chose de cette sortie.", resultat: "S" },
      { texte: "Pouvoir tout raconter à quelqu'un ensuite.", resultat: "V" }
    ]
  },
  {
    question: "Peter découvre quelque chose d'extraordinaire et veut absolument te le montrer. Comment réagis-tu ?",
    reponses: [
      { texte: "Il faut en garder une trace !", resultat: "A" },
      { texte: "Comment t'as découvert ça ?", resultat: "T" },
      { texte: "Je veux tout savoir sur ça !", resultat: "TL" },
      { texte: "Je veux le ramener à la maison !", resultat: "S" },
      { texte: "Est-ce que ça existe ailleurs ?", resultat: "V" }
    ]
  },
  {
    question: "Vous avez passé une journée entière à explorer Nyx. Qu'aimerais-tu faire avant de rentrer ?",
    reponses: [
      { texte: "Je veux y retourner demain !", resultat: "A" },
      { texte: "Peut-être qu'il y a une dernière destination ?", resultat: "T" },
      { texte: "Je veux aller voir la rivière de Morphée !", resultat: "TL" },
      { texte: "On peut ramener quelque chose ?", resultat: "S" },
      { texte: "Je dois tout retranscrire maintenant pour que ce soit fidèle à l'émotion !", resultat: "V" }
    ]
  },
  {
    question: "Peter te confie qu'il aimerait découvrir quelque chose qu'il n'a encore jamais vu. Que lui proposes-tu ?",
    reponses: [
      { texte: "On va se concentrer sur tous les détails qu'on n'a pas encore remarqués.", resultat: "A" },
      { texte: "Et si on allait vers une destination inconnue ?", resultat: "T" },
      { texte: "On va se perdre super loin dans le monde de Nyx.", resultat: "TL" },
      { texte: "Peut-être que l'arbre de Séléné a des pièces secrètes ?", resultat: "S" },
      { texte: "On va aller quelque part au hasard, ça fera une belle anecdote !", resultat: "V" }
    ]
  },
  {
    question: "Peter te raconte une de ses aventures préférées. Qu'aimerais-tu qu'il te montre ?",
    reponses: [
      { texte: "Les images qu'il en a gardées.", resultat: "A" },
      { texte: "Le chemin qu'il a emprunté.", resultat: "T" },
      { texte: "L'endroit où il est arrivé avant de faire demi-tour.", resultat: "TL" },
      { texte: "Ce qu'il a rapporté.", resultat: "S" },
      { texte: "Qu'il me raconte tout.", resultat: "V" }
    ]
  },
  {
    question: "Si Peter voulait te préparer une surprise après une aventure, qu'aimerais-tu recevoir ?",
    reponses: [
      { texte: "Un album photo de ce qu'on a fait.", resultat: "A" },
      { texte: "Une nouvelle aventure !", resultat: "T" },
      { texte: "Ce qu'on a observé ensemble.", resultat: "TL" },
      { texte: "Un objet ramené de l'expédition.", resultat: "S" },
      { texte: "Un journal où il raconte tout ce qu'on a vécu.", resultat: "V" }
    ]
  },
  {
    question: "Vous retrouvez un endroit que vous aviez découvert ensemble il y a longtemps. Qu'est-ce qui te touche le plus ?",
    reponses: [
      { texte: "Revoir les images.", resultat: "A" },
      { texte: "Y retourner !", resultat: "T" },
      { texte: "Me concentrer sur les détails de ce qu'on a vu.", resultat: "TL" },
      { texte: "Retrouver un objet laissé là-bas.", resultat: "S" },
      { texte: "Nous remémorer les histoires qu'on y a vécues.", resultat: "V" }
    ]
  },
  {
    question: "Peter te demande ce que tu aimerais faire lors de votre prochaine aventure. Que lui réponds-tu ?",
    reponses: [
      { texte: "Découvrir de nouveaux paysages.", resultat: "A" },
      { texte: "Aller dans un endroit inconnu.", resultat: "T" },
      { texte: "Plonger dans l'Entre-deux-Mondes.", resultat: "TL" },
      { texte: "Il faut trouver un caillou à ramasser !", resultat: "S" },
      { texte: "On doit en faire un podcast !", resultat: "V" }
    ]
  }
];

const cadeaux = {
  A: {
    titre: "Peter t'offrirait un appareil photo !",
    description: "Pour immortaliser tout ce que tu trouves extraordinaire."
  },
  T: {
    titre: "Peter t'offrirait une carte au trésor !",
    description: "Pour trouver tes meilleures quêtes et partir à l'aventure."
  },
  TL: {
    titre: "Peter t'offrirait un télescope !",
    description: "Pour observer même les choses les plus lointaines."
  },
  S: {
    titre: "Peter t'offrirait une boîte à souvenirs !",
    description: "Pour conserver tout ce que tu as trouvé précieux autour de toi."
  },
  V: {
    titre: "Peter t'offrirait un carnet de voyage !",
    description: "Pour raconter tes meilleurs voyages et les souvenirs que tu t'y es faits."
  }
};

const questionDepartage = {
  question: "Peter te propose de garder un souvenir de votre aventure. Qu'aimerais-tu faire ?",
  reponses: [
    { texte: "Photographier le moment pour pouvoir le revoir.", resultat: "A" },
    { texte: "Garder une carte qui te permettra de retrouver cet endroit.", resultat: "T" },
    { texte: "Observer une dernière fois le paysage avant de partir.", resultat: "TL" },
    { texte: "Emporter un petit objet qui te rappellera cette journée.", resultat: "S" },
    { texte: "Écrire le récit de votre aventure pour ne jamais l'oublier.", resultat: "V" }
  ]
};

let scores = { A: 0, T: 0, TL: 0, S: 0, V: 0 };
let questionActuelle = 0;

const intro = document.getElementById("quiz-intro");
const contenu = document.getElementById("quiz-content");
const resultat = document.getElementById("quiz-result");
const boutonCommencer = document.getElementById("start-quiz");

boutonCommencer.addEventListener("click", commencerQuiz);

function commencerQuiz() {
  scores = { A: 0, T: 0, TL: 0, S: 0, V: 0 };
  questionActuelle = 0;

  intro.hidden = true;
  resultat.hidden = true;
  contenu.hidden = false;

  document.body.classList.add("quiz-en-cours");

  afficherQuestion();
}

function afficherQuestion() {
  const question = questions[questionActuelle];
  const reponsesMelangees = [...question.reponses].sort(() => Math.random() - 0.5);

  contenu.innerHTML = `
    <div class="progression-quiz">
      <p class="compteur-question">Question ${questionActuelle + 1} / ${questions.length}</p>
      <div class="barre-progression">
        <div class="barre-remplissage" style="width: ${(questionActuelle / questions.length) * 100}%"></div>
      </div>
    </div>

    <h2>${question.question}</h2>

    <div id="reponses">
      ${reponsesMelangees.map(reponse => `
        <button class="reponse" data-resultat="${reponse.resultat}">
          ${reponse.texte}
        </button>
      `).join("")}
    </div>
  `;

  contenu.querySelectorAll(".reponse").forEach(bouton => {
    bouton.addEventListener("click", () => {
      scores[bouton.dataset.resultat]++;
      questionActuelle++;

      if (questionActuelle < questions.length) {
        afficherQuestion();
      } else {
        afficherResultat();
      }
    });
  });
}

function afficherResultat() {
  contenu.hidden = true;

  const scoreMaximum = Math.max(...Object.values(scores));
  const gagnants = Object.keys(scores).filter(cadeau => scores[cadeau] === scoreMaximum);

  if (gagnants.length === 1) {
    afficherCadeau(gagnants[0]);
  } else {
    afficherQuestionDepartage(gagnants);
  }
}

function afficherQuestionDepartage(gagnants) {
  contenu.hidden = false;

  const reponsesPossibles = questionDepartage.reponses
    .filter(reponse => gagnants.includes(reponse.resultat))
    .sort(() => Math.random() - 0.5);

  contenu.innerHTML = `
    <h2>${questionDepartage.question}</h2>
    <p>Une dernière question pour départager les cadeaux...</p>

    <div id="reponses">
      ${reponsesPossibles.map(reponse => `
        <button class="reponse" data-resultat="${reponse.resultat}">
          ${reponse.texte}
        </button>
      `).join("")}
    </div>
  `;

  contenu.querySelectorAll(".reponse").forEach(bouton => {
    bouton.addEventListener("click", () => {
      afficherCadeau(bouton.dataset.resultat);
    });
  });
}

function afficherCadeau(cadeau) {
  contenu.hidden = true;
  resultat.hidden = false;

  const cadeauChoisi = cadeaux[cadeau];

  resultat.innerHTML = `
    <section class="quiz-card">
      <h2>${cadeauChoisi.titre}</h2>
      <p>${cadeauChoisi.description}</p>

      <div class="boutons-resultat">
        <button id="recommencer" class="quiz-button">Recommencer</button>
        <a href="index.html" class="retour-accueil">Retour à l'accueil</a>
      </div>
    </section>
  `;

  document.getElementById("recommencer").addEventListener("click", () => {
    resultat.hidden = true;
    commencerQuiz();
  });
}
