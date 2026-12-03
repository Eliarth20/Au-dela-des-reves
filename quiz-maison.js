
const introduction = document.getElementById("quiz-intro");
const zoneQuiz = document.getElementById("quiz-content");
const zoneResultat = document.getElementById("quiz-result");

let questionActuelle = 0;

let scores = {
  R: 0,
  A: 0,
  E: 0,
  F: 0
};

const lieux = {
  R: {
    titre: "Ton refuge serait la rivière de Morphée !",
    texte: "Tu as besoin de calme, de silence et de moments rien qu'à toi. La rivière de Morphée serait ton petit havre de paix, un endroit où tu pourrais contempler le monde, rêver et simplement profiter de l'instant présent."
  },
  A: {
    titre: "Ton refuge serait l'arbre de Séléné !",
    texte: "Tu as besoin de mouvement, de projets et de responsabilités. L'arbre de Séléné serait ton refuge : un lieu vivant où tu aurais toujours quelque chose à accomplir, à découvrir ou à protéger."
  },
  E: {
    titre: "Ton refuge serait le champ d'étoiles !",
    texte: "Tu es attaché aux souvenirs et aux moments qui ont marqué ton histoire. Le champ d'étoiles serait ton refuge, un immense espace où tu pourrais te perdre dans tes pensées, te rappeler le passé et rêver à l'infini."
  },
  F: {
    titre: "Ton refuge serait le champ de fleurs !",
    texte: "Tu as besoin de joie, de compagnie et de partage. Le champ de fleurs serait ton refuge : un endroit chaleureux et vivant, rempli de discussions, de rencontres et de fous rires."
  }
};

const questions = [
  {
    question: "Après une longue journée, qu'est-ce qui te ferait le plus de bien ?",
    reponses: [
      { texte: "Être tranquille.", lieu: "R" },
      { texte: "Je n'ai pas quelque chose à faire, moi ?", lieu: "A" },
      { texte: "J'ai besoin de retrouver de vieilles photos…", lieu: "E" },
      { texte: "J'ai des tas de gens à voir !", lieu: "F" }
    ]
  },
  {
    question: "Tu as une journée libre. Comment l'imagines-tu ?",
    reponses: [
      { texte: "Seul, dans mon lit, avec de la musique et les yeux fermés.", lieu: "R" },
      { texte: "Mon emploi du temps est chargé, j'ai quelque chose à faire !", lieu: "A" },
      { texte: "Il y a un parc où j'aimerais aller depuis quelques semaines…", lieu: "E" },
      { texte: "J'ai déjà préparé mon planning avec mes activités préférées !", lieu: "F" }
    ]
  },
  {
    question: "Quel paysage te donne envie de t'arrêter ?",
    reponses: [
      { texte: "La mer, avec un coucher de soleil si possible, et le bruit des vagues.", lieu: "R" },
      { texte: "Le ciel et les formes des nuages.", lieu: "A" },
      { texte: "Une longue plaine sous un ciel étoilé.", lieu: "E" },
      { texte: "Un champ infini, rempli d'animaux et de fleurs.", lieu: "F" }
    ]
  },
  {
    question: "Qu'est-ce qui te manque le plus quand tu pars loin de chez toi ?",
    reponses: [
      { texte: "Le silence et la tranquillité d'être seul.", lieu: "R" },
      { texte: "Rien, j'ai des choses à faire ailleurs !", lieu: "A" },
      { texte: "Si j'ai emporté une photo de mes proches, tout va bien.", lieu: "E" },
      { texte: "Je peux enfermer quelqu'un dans ma valise ?", lieu: "F" }
    ]
  },
  {
    question: "Si tu pouvais aménager un espace rien qu'à toi…",
    reponses: [
      { texte: "J'ai besoin d'une bibliothèque.", lieu: "R" },
      { texte: "Tant que j'ai mon ordinateur et un bureau…", lieu: "A" },
      { texte: "J'accrocherais des photos et des posters.", lieu: "E" },
      { texte: "Il y aurait ma meilleure amie, et ce serait suffisant !", lieu: "F" }
    ]
  },
  {
    question: "Quel moment de la journée préfères-tu ?",
    reponses: [
      { texte: "J'aime l'aube, le lever du soleil, quand personne n'est encore debout.", lieu: "R" },
      { texte: "Vers 10 h, c'est parfait, les activités commencent !", lieu: "A" },
      { texte: "Le soir, vers 19 h, c'est bien : on mange et la journée est terminée.", lieu: "E" },
      { texte: "Vers 14 h, tout le monde est disponible et je peux regarder un film sans culpabiliser.", lieu: "F" }
    ]
  },
  {
    question: "Tu découvres un passage secret près de chez toi. Tu espères qu'il mène où ?",
    reponses: [
      { texte: "À un endroit avec la mer et des cascades, où je pourrais être seul.", lieu: "R" },
      { texte: "À un endroit mystique où quelque chose reste à découvrir.", lieu: "A" },
      { texte: "À une plaine immense et infinie.", lieu: "E" },
      { texte: "À un champ merveilleux rempli de milliers de fleurs.", lieu: "F" }
    ]
  },
  {
    question: "Une maison idéale, c'est…",
    reponses: [
      { texte: "Une maison avec un petit jardin, une balançoire et un cabanon.", lieu: "R" },
      { texte: "Une maison près de mon travail et du centre-ville.", lieu: "A" },
      { texte: "Une maison à la campagne, gardée de génération en génération.", lieu: "E" },
      { texte: "Une maison là où il y a de la vie, du passage et des fêtes de village !", lieu: "F" }
    ]
  }
];

document.getElementById("start-quiz").addEventListener("click", function() {
  introduction.hidden = true;
  zoneQuiz.hidden = false;
  document.body.classList.add("quiz-en-cours");

  afficherQuestion();
});

function afficherQuestion() {
  const question = questions[questionActuelle];
  const numero = questionActuelle + 1;
  const progression = (numero / questions.length) * 100;

  zoneQuiz.innerHTML = `
    <div class="progression-quiz">
      <p class="compteur-question">Question ${numero} / ${questions.length}</p>
      <div class="barre-progression">
        <div class="barre-remplissage" style="width: ${progression}%"></div>
      </div>
    </div>

    <h2>${question.question}</h2>

    <div id="reponses">
      ${question.reponses.map((reponse, index) => `
        <button class="reponse" data-index="${index}">
          ${reponse.texte}
        </button>
      `).join("")}
    </div>
  `;

  document.querySelectorAll(".reponse").forEach(bouton => {
    bouton.addEventListener("click", function() {
      const choix = question.reponses[Number(this.dataset.index)];
      scores[choix.lieu]++;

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
  zoneQuiz.hidden = true;

  const meilleurScore = Math.max(...Object.values(scores));

  const gagnants = Object.keys(scores).filter(
    lieu => scores[lieu] === meilleurScore
  );

  if (gagnants.length === 1) {
    afficherLieu(gagnants[0]);
    return;
  }

  afficherQuestionDepartage(gagnants);
}

function afficherQuestionDepartage(gagnants) {
  zoneQuiz.hidden = false;
  zoneResultat.hidden = true;

  const reponsesDepartage = [
    { lieu: "R", texte: "Un coin paisible au bord de l'eau, où je pourrais enfin ne penser à rien." },
    { lieu: "A", texte: "Un endroit rempli de mystères, où une nouvelle mission m'attend." },
    { lieu: "E", texte: "Un immense paysage sous les étoiles, rempli de souvenirs à imaginer." },
    { lieu: "F", texte: "Un lieu merveilleux où je pourrais réunir tous ceux que j'aime." }
  ];

  const choixPossibles = reponsesDepartage.filter(
    reponse => gagnants.includes(reponse.lieu)
  );

  zoneQuiz.innerHTML = `
    <h2>Une dernière question pour trouver ton refuge…</h2>
    <p>Tu peux passer une nuit dans un endroit magique. Lequel choisis-tu ?</p>

    <div id="reponses">
      ${choixPossibles.map((reponse, index) => `
        <button class="reponse" data-index="${index}">
          ${reponse.texte}
        </button>
      `).join("")}
    </div>
  `;

  document.querySelectorAll(".reponse").forEach(bouton => {
    bouton.addEventListener("click", function() {
      const choix = choixPossibles[Number(this.dataset.index)];
      afficherLieu(choix.lieu);
    });
  });
}

function afficherLieu(lieu) {
  zoneQuiz.hidden = true;
  zoneResultat.hidden = false;

  zoneResultat.innerHTML = `
    <div class="resultat-personnage">
      <h2>${lieux[lieu].titre}</h2>
      <p>${lieux[lieu].texte}</p>
    </div>

    <div class="boutons-resultat">
      <button id="recommencer">Recommencer</button>
      <a href="index.html" class="retour-accueil">Retour à l'univers</a>
    </div>
  `;

  document.getElementById("recommencer").addEventListener("click", function() {
    questionActuelle = 0;

    scores = {
      R: 0,
      A: 0,
      E: 0,
      F: 0
    };

    zoneResultat.hidden = true;
    introduction.hidden = false;
  });
}
