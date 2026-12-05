
const questions = [
  {
    texte: "Léa te propose de passer l’après-midi ensemble. Qu’est-ce qui te ferait plaisir ?",
    reponses: [
      { texte: "Peu importe tant qu’on est ensemble !", resultat: "B" },
      { texte: "On va se promener !", resultat: "F" },
      { texte: "Si on s’allonge et qu’on discute ensemble ?", resultat: "P" },
      { texte: "Regarder un film sous des couvertures !", resultat: "S" },
      { texte: "Faire un truc débile et partir en courant !", resultat: "T" }
    ]
  },
  {
    texte: "Léa panique à cause du retard que vous avez pris. Que lui dis-tu ?",
    reponses: [
      { texte: "C’est rien, on va trouver une solution ensemble.", resultat: "B" },
      { texte: "Je connais un chemin plus court !", resultat: "F" },
      { texte: "Je vais la faire rire, ça ira.", resultat: "T" },
      { texte: "Je trouve la solution pendant qu’elle fait les 100 pas.", resultat: "P" },
      { texte: "Je lui promets qu’à la fin, on se posera au champ des étoiles.", resultat: "S" }
    ]
  },
  {
    texte: "Vous faites du shopping ensemble, qu’est-ce qui risque le plus d’attirer ton attention ?",
    reponses: [
      { texte: "Un objet matchy-matchy, c’est essentiel dans toute relation !", resultat: "B" },
      { texte: "Quelque chose qui me rappelle le champ des fleurs et Hélios.", resultat: "F" },
      { texte: "Des librairies !", resultat: "P" },
      { texte: "Tant qu’on mange quelque part, ça me va !", resultat: "S" },
      { texte: "Si on peut se moquer de tous les articles moches, ça me va !", resultat: "T" }
    ]
  },
  {
    texte: "Quelle phrase pourrait le mieux décrire vos moments ensemble ?",
    reponses: [
      { texte: "On a toujours quelque chose à découvrir.", resultat: "S" },
      { texte: "Je me sens bien quand on est ensemble.", resultat: "P" },
      { texte: "On rit pour n’importe quoi.", resultat: "T" },
      { texte: "C’est comme un rayon de soleil.", resultat: "F" },
      { texte: "On peut tout affronter si on est ensemble.", resultat: "B" }
    ]
  },
  {
    texte: "Vous vous retrouvez dans un endroit où vous ne connaissez personne. Comment réagis-tu ?",
    reponses: [
      { texte: "Je reste avec Léa.", resultat: "P" },
      { texte: "On peut aller explorer !", resultat: "F" },
      { texte: "Léa parle à tout le monde alors je la suis.", resultat: "B" },
      { texte: "Y A UN BUFFET !", resultat: "S" },
      { texte: "On peut juger les gens ?", resultat: "T" }
    ]
  },
  {
    texte: "Léa a une idée folle, quelle est ta réaction ?",
    reponses: [
      { texte: "Je fonce !", resultat: "B" },
      { texte: "D’accord, mais on prévoit tout avant.", resultat: "F" },
      { texte: "Tu veux pas prévenir Hypnos d’abord ?", resultat: "P" },
      { texte: "D’accord, mais on rentre tôt.", resultat: "S" },
      { texte: "Je renchéris, on va avoir nos meilleurs fous rires !", resultat: "T" }
    ]
  },
  {
    texte: "Quelle est votre tradition ?",
    reponses: [
      { texte: "Un check spécial.", resultat: "B" },
      { texte: "Une promenade dans le même parc.", resultat: "F" },
      { texte: "S’allonger en regardant le plafond de sa chambre.", resultat: "P" },
      { texte: "On regarde des films tous les soirs.", resultat: "S" },
      { texte: "S’offrir des objets qui nous font penser à l’autre.", resultat: "T" }
    ]
  },
  {
    texte: "Elle a fait une bêtise et te l’avoue. Comment réagis-tu ?",
    reponses: [
      { texte: "C’est rien, maintenant qu’elle me l’a dit on peut la réparer.", resultat: "B" },
      { texte: "On peut la refaire pour être grondées ensemble !", resultat: "F" },
      { texte: "Je veux être sûre qu’elle ne s’est pas blessée.", resultat: "P" },
      { texte: "Je lui demande ce dont elle a besoin.", resultat: "S" },
      { texte: "Je ris tellement que je ne peux pas lui répondre.", resultat: "T" }
    ]
  }
];

const cadeaux = {
  B: {
    titre: "Léa t’offrirait un bracelet !",
    description: "Il symbolisera votre amitié. Elle a demandé de l’aide à Ariane pour le choisir et lui a même demandé ta couleur préférée !"
  },
  F: {
    titre: "Léa t’offrirait un bouquet de fleurs !",
    description: "Pour que tu prennes le temps de les regarder et de les sentir. Elles décoreront ta chambre !"
  },
  P: {
    titre: "Léa t’offrirait une peluche !",
    description: "Pour qu’elle te fasse rire et te réconforte quand Léa ne peut pas être là."
  },
  S: {
    titre: "Léa t’offrirait des bonbons !",
    description: "Mange-les devant ton meilleur dessin animé !"
  },
  T: {
    titre: "Léa t’offrirait une tasse !",
    description: "Un truc pratique avec écrit « meilleur.e ami.e de tous les temps ! ». C’est moche et drôle !"
  }
};

const questionDepartage = {
  texte: "Quel mot décrit le mieux votre amitié ?",
  reponses: [
    { texte: "Éternelle.", resultat: "B" },
    { texte: "Colorée.", resultat: "F" },
    { texte: "Réconfortante.", resultat: "P" },
    { texte: "Conviviale.", resultat: "S" },
    { texte: "Rire !", resultat: "T" }
  ]
};

let scores = { B: 0, F: 0, P: 0, S: 0, T: 0 };
let questionActuelle = 0;

const intro = document.getElementById("quiz-intro");
const contenu = document.getElementById("quiz-content");
const resultat = document.getElementById("quiz-result");
const boutonCommencer = document.getElementById("start-quiz");

boutonCommencer.addEventListener("click", commencerQuiz);

function commencerQuiz() {
  scores = { B: 0, F: 0, P: 0, S: 0, T: 0 };
  questionActuelle = 0;

  intro.hidden = true;
  resultat.hidden = true;
  contenu.hidden = false;

  document.body.classList.add("quiz-en-cours");

  afficherQuestion();
}

function afficherQuestion() {
  const question = questions[questionActuelle];

  const reponsesMelangees = [...question.reponses]
    .sort(() => Math.random() - 0.5);

  const progression = ((questionActuelle + 1) / questions.length) * 100;

  contenu.innerHTML = `
    <div class="progression-quiz">
      <p class="compteur-question">
        Question ${questionActuelle + 1} / ${questions.length}
      </p>
      <div class="barre-progression">
        <div class="barre-remplissage" style="width: ${progression}%"></div>
      </div>
    </div>

    <h2>${question.texte}</h2>

    <div id="reponses">
      ${reponsesMelangees.map((reponse, index) => `
        <button class="quiz-button" data-index="${index}">
          ${reponse.texte}
        </button>
      `).join("")}
    </div>
  `;

  contenu.querySelectorAll("button").forEach((bouton, index) => {
    bouton.addEventListener("click", () => {
      scores[reponsesMelangees[index].resultat]++;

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
  resultat.hidden = false;

  const scoreMax = Math.max(...Object.values(scores));

  const gagnants = Object.keys(scores).filter(
    cadeau => scores[cadeau] === scoreMax
  );

  if (gagnants.length === 1) {
    afficherCadeau(gagnants[0]);
  } else {
    afficherQuestionDepartage(gagnants);
  }
}

function afficherQuestionDepartage(gagnants) {
  const reponsesPossibles = questionDepartage.reponses.filter(
    reponse => gagnants.includes(reponse.resultat)
  );

  resultat.innerHTML = `
    <section class="quiz-card">
      <h2>${questionDepartage.texte}</h2>

      <div id="reponses">
        ${reponsesPossibles.map((reponse, index) => `
          <button class="quiz-button" data-index="${index}">
            ${reponse.texte}
          </button>
        `).join("")}
      </div>
    </section>
  `;

  resultat.querySelectorAll("button").forEach((bouton, index) => {
    bouton.addEventListener("click", () => {
      afficherCadeau(reponsesPossibles[index].resultat);
    });
  });
}

function afficherCadeau(code) {
  const cadeau = cadeaux[code];

  resultat.innerHTML = `
    <section class="quiz-card">
      <h1>${cadeau.titre}</h1>
      <p>${cadeau.description}</p>

      <div class="boutons-resultat">
        <button id="recommencer" class="quiz-button">
          Recommencer
        </button>

        <a href="index.html" class="retour-accueil">
          Retour à l’accueil
        </a>
      </div>
    </section>
  `;

  document.getElementById("recommencer").addEventListener(
    "click",
    commencerQuiz
  );
}
