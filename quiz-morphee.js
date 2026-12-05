const questions = [
  {
    texte: "Tu as une soirée libre devant toi. Qu’est-ce qui te ferait plaisir ?",
    reponses: [
      { texte: "M’allonger avec de la musique dans les oreilles", resultat: "M" },
      { texte: "Me poser dans mon lit pour lire", resultat: "L" },
      { texte: "Regarder le ciel", resultat: "E" },
      { texte: "Refaire la déco de ma chambre", resultat: "F" },
      { texte: "Souffler en regardant par la fenêtre", resultat: "N" }
    ]
  },
  {
    texte: "Quel genre d’endroit te donne envie de t’attarder ?",
    reponses: [
      { texte: "Une soirée à danser", resultat: "M" },
      { texte: "N’importe où où il y a du silence", resultat: "L" },
      { texte: "Au sommet d’une montagne", resultat: "N" },
      { texte: "Une nouvelle boutique", resultat: "F" },
      { texte: "Je veux juste rester dans mon lit", resultat: "E" }
    ]
  },
  {
    texte: "Si tu pouvais conserver une sensation, laquelle choisirais-tu ?",
    reponses: [
      { texte: "Le réconfort après une longue journée", resultat: "M" },
      { texte: "La joie d’apprendre quelque chose de nouveau", resultat: "L" },
      { texte: "Le bonheur d’un rire", resultat: "E" },
      { texte: "L’excitation d’ouvrir un cadeau", resultat: "F" },
      { texte: "La sensation d’avoir le temps", resultat: "N" }
    ]
  },
  {
    texte: "Tu découvres un endroit que personne ne connaît, que fais-tu ?",
    reponses: [
      { texte: "Je chantonne en marchant", resultat: "M" },
      { texte: "J’imagine tout ce qui a pu se passer", resultat: "L" },
      { texte: "J’emmène mes amis tout de suite !", resultat: "E" },
      { texte: "Je m’arrête pour regarder ce qu’il y a autour de moi", resultat: "F" },
      { texte: "Je reste focalisé sur les détails de la branche à mes pieds", resultat: "N" }
    ]
  },
  {
    texte: "Tu peux entrer dans un rêve et y rester autant que tu veux, qu’espères-tu y trouver ?",
    reponses: [
      { texte: "Un endroit où je peux jouer de la musique !", resultat: "M" },
      { texte: "Une aventure où je peux vivre ce que je veux", resultat: "L" },
      { texte: "Une course dans les étoiles !", resultat: "E" },
      { texte: "Des personnages à rencontrer !", resultat: "F" },
      { texte: "Un paysage qui se modifie selon ce que je pense", resultat: "N" }
    ]
  },
  {
    texte: "Si tu pouvais donner une ambiance à ta chambre, laquelle choisirais-tu ?",
    reponses: [
      { texte: "Il y aurait des posters, un tourne-disque, mon bureau et une console", resultat: "M" },
      { texte: "Il y aurait des Playmobil, des cadres et une bibliothèque", resultat: "L" },
      { texte: "Des posters, une fenêtre ronde et un télescope", resultat: "E" },
      { texte: "Il n’y aurait pas un espace de libre, et j’aurais des étagères thématiques ! Et des Lego !", resultat: "F" },
      { texte: "Des souvenirs de mes voyages, un globe terrestre et des peintures aux murs.", resultat: "N" }
    ]
  },
  {
    texte: "Morphée te demande ce qui t’aide à te sentir bien après une longue journée, que lui réponds-tu ?",
    reponses: [
      { texte: "Danser", resultat: "M" },
      { texte: "Pause lecture avec une tasse chaude", resultat: "L" },
      { texte: "Sourire pour n’importe quoi", resultat: "E" },
      { texte: "Retrouver ma chambre", resultat: "F" },
      { texte: "Manger devant mon film préféré", resultat: "N" }
    ]
  },
  {
    texte: "Tu peux découvrir un phénomène merveilleux pendant quelques minutes, que choisirais-tu ?",
    reponses: [
      { texte: "Mon humeur peut changer toute l’ambiance de ce que je vis", resultat: "M" },
      { texte: "Je peux donner vie à n’importe quelle histoire", resultat: "L" },
      { texte: "C’est possible de toucher les étoiles", resultat: "E" },
      { texte: "Je peux parler avec mes personnages préférés", resultat: "F" },
      { texte: "Le temps peut s’arrêter pendant quelques secondes", resultat: "N" }
    ]
  }
];

const cadeaux = {
  M: {
    nom: "Une boîte à musique",
    description: "J’ai pensé qu’elle pourrait t’accompagner quand le silence est trop long."
  },
  L: {
    nom: "Un livre",
    description: "Je l’aime bien, alors je me suis dit que tu devrais l’apprécier aussi ?"
  },
  E: {
    nom: "Une étoile",
    description: "Elle rit, et elle brille, je pense que tu en as besoin."
  },
  F: {
    nom: "Une figurine",
    description: "C’est une belle décoration, et je suis sûr que le personnage t’aimerait bien."
  },
  N: {
    nom: "Une boule à neige",
    description: "Voir tous les flocons tomber et rester devant pour les contempler m’aide à me concentrer. J’espère que tu l’aimeras !"
  }
};

const questionDepartage = {
  texte: "Si tu pouvais garder une seule chose de la journée passée avec lui, qu’aimerais-tu retrouver ?",
  reponses: [
    { texte: "Ce qu’il m’a dit", resultat: "M" },
    { texte: "Les aventures qu’on a faites ensemble", resultat: "L" },
    { texte: "Les couleurs et la lumière de ce qu’on a vu", resultat: "E" },
    { texte: "Garder un souvenir matériel", resultat: "F" },
    { texte: "On fait une photo ensemble !", resultat: "N" }
  ]
};

let scores = { M: 0, L: 0, E: 0, F: 0, N: 0 };
let questionActuelle = 0;

const intro = document.getElementById("quiz-intro");
const contenu = document.getElementById("quiz-content");
const resultat = document.getElementById("quiz-result");
const boutonCommencer = document.getElementById("start-quiz");

boutonCommencer.addEventListener("click", commencerQuiz);

function commencerQuiz() {
  scores = { M: 0, L: 0, E: 0, F: 0, N: 0 };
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
      <p class="compteur-question">Question ${questionActuelle + 1} sur ${questions.length}</p>
      <div class="barre-progression">
        <div class="barre-remplissage" style="width: ${(questionActuelle / questions.length) * 100}%"></div>
      </div>
    </div>

    <h2>${question.texte}</h2>

    <div id="reponses">
      ${reponsesMelangees.map(reponse => `
        <button class="quiz-button" data-resultat="${reponse.resultat}">
          ${reponse.texte}
        </button>
      `).join("")}
    </div>
  `;

  contenu.querySelectorAll(".quiz-button").forEach(bouton => {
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
  const gagnants = Object.keys(scores).filter(code => scores[code] === scoreMaximum);

  if (gagnants.length === 1) {
    afficherCadeau(gagnants[0]);
  } else {
    afficherQuestionDepartage(gagnants);
  }
}

function afficherQuestionDepartage(gagnants) {
  const reponsesDisponibles = questionDepartage.reponses.filter(
    reponse => gagnants.includes(reponse.resultat)
  );

  resultat.hidden = false;

  resultat.innerHTML = `
    <section class="quiz-card">
      <h2>${questionDepartage.texte}</h2>
      <div id="reponses">
        ${reponsesDisponibles.map(reponse => `
          <button class="quiz-button" data-resultat="${reponse.resultat}">
            ${reponse.texte}
          </button>
        `).join("")}
      </div>
    </section>
  `;

  resultat.querySelectorAll(".quiz-button").forEach(bouton => {
    bouton.addEventListener("click", () => {
      afficherCadeau(bouton.dataset.resultat);
    });
  });
}

function afficherCadeau(code) {
  const cadeau = cadeaux[code];

  contenu.hidden = true;
  resultat.hidden = false;

  resultat.innerHTML = `
    <section class="quiz-card">
      <h2>Morphée a choisi de t’offrir...</h2>
      <h1>${cadeau.nom}</h1>
      <p>${cadeau.description}</p>

      <div class="boutons-resultat">
        <button id="recommencer">Recommencer</button>
        <a href="index.html" class="retour-accueil">Retour à l’accueil</a>
      </div>
    </section>
  `;

  document.getElementById("recommencer").addEventListener("click", commencerQuiz);
}
