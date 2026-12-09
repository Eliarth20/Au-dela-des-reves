
const boutonCommencer = document.getElementById("start-quiz");
const introduction = document.getElementById("quiz-intro");
const zoneQuiz = document.getElementById("quiz-content");
const zoneResultat = document.getElementById("quiz-result");

let questionActuelle = 0;
let scores = { H: 0, N: 0, E: 0 };

// LES 10 QUESTIONS

const questions = [
  {
    question: "Si tu pouvais passer une journée libre, tu ferais quoi ?",
    reponses: [
      { texte: "Retrouver les personnes que j’aime", H: 2, N: 0, E: 1 },
      { texte: "Partir dans un monde inconnu", H: 0, N: 2, E: 1 },
      { texte: "Avoir une journée tranquille, loin du bruit", H: 1, N: 0, E: 2 }
    ]
  },
  {
    question: "On te propose de partir dans une destination inconnue, quelle est ta réaction ?",
    reponses: [
      { texte: "Oui j’en meurs d’envie !", H: 0, N: 2, E: 1 },
      { texte: "Avec qui ? Vers où ?", H: 1, N: 0, E: 2 },
      { texte: "Je ne suis pas sûr, j’aime bien mes repères.", H: 2, N: 0, E: 1 },
      { texte: "Pourquoi pas ?", H: 0, N: 1, E: 2 }
    ]
  },
  {
    question: "Dans quel environnement es-tu le plus à l’aise ?",
    reponses: [
      { texte: "Dans un endroit animé", H: 1, N: 2, E: 0 },
      { texte: "Dans la nature", H: 1, N: 2, E: 0 },
      { texte: "Un endroit calme à l’écart, seul", H: 0, N: 1, E: 2 },
      { texte: "Un lieu changeant qui me surprend", H: 1, N: 2, E: 0 }
    ]
  },
  {
    question: "Tu découvres quelque chose que tu n’avais jamais vu avant, tu fais quoi ?",
    reponses: [
      { texte: "Je vais rester à trois mètres pour observer mes chances de survie", H: 2, N: 1, E: 0 },
      { texte: "OMG JE VEUX SAVOIR", H: 1, N: 2, E: 0 },
      { texte: "C’est dangereux ?", H: 1, N: 0, E: 2 }
    ]
  },
  {
    question: "Qu’est-ce qui te rend le plus heureux ?",
    reponses: [
      { texte: "Je veux être libre", H: 0, N: 1, E: 2 },
      { texte: "Je veux toujours apprendre", H: 1, N: 1, E: 1 },
      { texte: "Je voudrais être à ma place", H: 2, N: 0, E: 1 }
    ]
  },
  {
    question: "Quelle est ta soirée idéale ?",
    reponses: [
      { texte: "Autour d’un repas avec les amours de ma vie (ton chat compte)", H: 2, N: 1, E: 0 },
      { texte: "À contempler le ciel, la lune et les étoiles", H: 0, N: 2, E: 1 },
      { texte: "Profiter du silence dans un endroit paisible", H: 0, N: 1, E: 2 }
    ]
  },
  {
    question: "Tu dois faire un choix, qu’est-ce qui t’aide le plus ?",
    reponses: [
      { texte: "Appel à un ami", H: 2, N: 1, E: 0 },
      { texte: "Écouter mon intuition", H: 1, N: 0, E: 2 },
      { texte: "Réfléchir à toutes les possibilités", H: 2, N: 0, E: 1 }
    ]
  },
  {
    question: "Laquelle de ces phrases te correspond le mieux ?",
    reponses: [
      { texte: "Je veux prévoir les choses.", H: 2, N: 0, E: 1 },
      { texte: "J’aime vivre au jour le jour", H: 1, N: 1, E: 1 },
      { texte: "J’ai souvent l’impression d’être ailleurs", H: 0, N: 1, E: 2 }
    ]
  },
  {
    question: "Tu peux modifier un aspect de ton quotidien, tu choisis quoi ?",
    reponses: [
      { texte: "J’ai besoin de plus de temps", H: 2, N: 0, E: 1 },
      { texte: "Je veux découvrir de nouvelles choses", H: 0, N: 2, E: 1 }
    ]
  },
  {
    question: "Quelqu’un te confie un secret important, tu réagis comment ?",
    reponses: [
      { texte: "Je le garde pour moi", H: 0, N: 1, E: 2 },
      { texte: "Pourquoi elle me le dit à moi ?", H: 1, N: 2, E: 0 },
      { texte: "Si je le dis à 1 personne, c’est toujours secret hein ?", H: 2, N: 1, E: 0 }
    ]
  }
];

// QUESTION DE DEPARTAGE

const questionDepartage = {
  question: "Tu peux rester dans un endroit pour une durée indéterminée. Tu ne sais pas ce qui t’attend. Qu’est-ce qui te ferait choisir ?",
  reponses: [
    { texte: "La certitude de retrouver ce qui m’est familier", H: 2, N: 0, E: 0 },
    { texte: "La promesse de découvrir des choses extraordinaires", H: 0, N: 2, E: 0 },
    { texte: "Pouvoir aller ailleurs sans contrainte", H: 0, N: 0, E: 2 }
  ]
};
// LES RESULTATS

const resultats = {
  H: {
    titre: "Hélios",
    symbole: "☀️",
    texte: "Bravo ! Le monde réel te convient, accompagné des couchers de soleil, de tes activités préférées et des gens que tu connais, tu ne manqueras de rien ! C’est peut-être dans ce monde que se trouvent tes plus beaux rêves."
  },

  N: {
    titre: "Nyx",
    symbole: "🌙",
    texte: "Bravo ! Le monde de la nuit et des rêves est fait pour toi. À la rencontre de Séléné, tu découvriras une aventure fantastique inoubliable où l’imagination n’a pas de limite."
  },

  E: {
    titre: "Entre deux mondes",
    symbole: "⭐",
    texte: "Entre Hélios et Nyx, le monde est suspendu. Il te faut calme et sérénité en te laissant le choix de ta destination. Tu peux prendre le temps de rêver !"
  }
};
// COMMENCER LE QUIZ

boutonCommencer.addEventListener("click", function() {
  introduction.hidden = true;
  zoneQuiz.hidden = false;

  document.body.classList.add("quiz-en-cours");

  afficherQuestion();
});

// AFFICHER UNE QUESTION


function afficherQuestion() {
  const question = questions[questionActuelle];
  const progression = ((questionActuelle + 1) / questions.length) * 100;

  zoneQuiz.innerHTML = `
    <div class="progression-quiz">
      <p class="compteur-question">
        Question ${questionActuelle + 1} / ${questions.length}
      </p>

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

  zoneQuiz.querySelectorAll(".reponse").forEach(function(bouton) {
    bouton.addEventListener("click", function() {
      const choix = question.reponses[Number(bouton.dataset.index)];

      enregistrerScore(choix);

      questionActuelle++;

      if (questionActuelle < questions.length) {
        afficherQuestion();
      } else {
        verifierResultat();
      }
    });
  });
}


// AJOUTER LES POINTS

function enregistrerScore(reponse) {
  scores.H += reponse.H;
  scores.N += reponse.N;
  scores.E += reponse.E;
}

// VERIFIER SI UN DEPARTAGE EST NECESSAIRE

function verifierResultat() {
  const maximum = Math.max(scores.H, scores.N, scores.E);

  const gagnants = Object.keys(scores).filter(function(monde) {
    return scores[monde] === maximum;
  });

  if (gagnants.length > 1) {
    afficherDepartage(gagnants);
  } else {
    afficherResultat(gagnants[0]);
  }
}

// AFFICHER LA QUESTION DE DEPARTAGE

function afficherDepartage(gagnants) {
  zoneQuiz.innerHTML = `
    <h2>Un dernier choix...</h2>
    <p>${questionDepartage.question}</p>

    <div id="reponses">
      ${questionDepartage.reponses.map((reponse, index) => `
        <button class="reponse" data-index="${index}">
          ${reponse.texte}
        </button>
      `).join("")}
    </div>
  `;

  zoneQuiz.querySelectorAll(".reponse").forEach(function(bouton) {
    bouton.addEventListener("click", function() {
      const choix = questionDepartage.reponses[Number(bouton.dataset.index)];

      enregistrerScore(choix);

      const maximum = Math.max(scores.H, scores.N, scores.E);

      const nouveauxGagnants = Object.keys(scores).filter(function(monde) {
        return scores[monde] === maximum;
      });

      // Si une égalité persiste, on départage parmi les mondes concernés.

      const gagnant = nouveauxGagnants.length > 1
        ? nouveauxGagnants[Math.floor(Math.random() * nouveauxGagnants.length)]
        : nouveauxGagnants[0];

      afficherResultat(gagnant);
    });
  });
}

// AFFICHER LE RESULTAT FINAL

function afficherResultat(monde) {
  zoneQuiz.hidden = true;
  zoneResultat.hidden = false;
zoneResultat.innerHTML = `
  <div class="symbole-resultat">${resultats[monde].symbole}</div>
  <h2>${resultats[monde].titre}</h2>
  <p>${resultats[monde].texte}</p>

  <div class="boutons-resultat">
    <button id="recommencer">Recommencer</button>

    <a href="index.html" class="retour-accueil">
      Retour à l'univers
    </a>
  </div>
`;

  document.getElementById("recommencer").addEventListener("click", function() {
    document.body.classList.remove("quiz-en-cours");
    scores = { H: 0, N: 0, E: 0 };
    questionActuelle = 0;

    zoneResultat.hidden = true;
    introduction.hidden = false;
  });
}
