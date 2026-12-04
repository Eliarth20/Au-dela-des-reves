
const introduction = document.getElementById("quiz-intro");
const zoneQuiz = document.getElementById("quiz-content");
const zoneResultat = document.getElementById("quiz-result");

let questionActuelle = 0;

let scores = {
  F: 0,
  N: 0,
  R: 0,
  S: 0
};

const capacites = {
  F: {
    titre: "Convaincre les fleurs de se tourner vers le soleil",
    texte: "Tu apportes de la joie, tes amis te définissent comme un rayon de soleil ! Ton plus grand atout est ta bonne humeur et ton optimisme à toute épreuve !"
  },

  N: {
    titre: "Tisser les fils de la nuit",
    texte: "Calme et contemplatif, tu es assez perfectionniste pour te voir confier la lourde tâche de créer la nuit dans le monde d’Hélios."
  },

  R: {
    titre: "Récolter les rêves",
    texte: "Nostalgique, tu t’accroches à chaque souvenir que tu crées. Pour toi, tout peut devenir exceptionnel si on s’y attarde."
  },

  S: {
    titre: "Répondre aux demandes de Séléné",
    texte: "Tu as besoin d’une quête et d’une tâche à accomplir. En compagnie d’Hypnos, tu répondras aux missions que Séléné te confiera ! On te fait confiance naturellement et tu inspires ceux qui t’entourent."
  }
};

const questions = [
  {
    question: "Si tu pouvais offrir quelque chose au monde, qu'aimerais-tu lui apporter ?",
    reponses: [
      { texte: "De la paix.", capacite: "N" },
      { texte: "La force de continuer, même quand c'est long et difficile.", capacite: "S" },
      { texte: "Une façon optimiste de voir les choses, un peu de lumière.", capacite: "F" },
      { texte: "Que chacun puisse se souvenir de ce qui compte le plus.", capacite: "R" }
    ]
  },

  {
    question: "Tu découvres un endroit de Nyx que personne ne semble connaître. Que fais-tu ?",
    reponses: [
      { texte: "Je vais demander à quelqu'un s'il sait quelque chose à ce sujet…", capacite: "R" },
      { texte: "Découvrir et explorer ! Il ne peut rien m'arriver, de toute façon.", capacite: "F" },
      { texte: "Je me demande ce qu'on pourrait en faire.", capacite: "S" },
      { texte: "Je vais regarder un peu, puis prévenir quelqu'un.", capacite: "N" }
    ]
  },

  {
    question: "Séléné te confie un objet mystérieux. Tu…",
    reponses: [
      { texte: "Je vais l'analyser avant de faire n'importe quoi.", capacite: "N" },
      { texte: "On devrait m'expliquer les règles de ce truc avant que je puisse l'ouvrir.", capacite: "S" },
      { texte: "Je veux l'ouvrir et l'utiliser !", capacite: "F" },
      { texte: "On risque vraiment quelque chose ? Au pire, ça fera une anecdote.", capacite: "R" }
    ]
  },

  {
    question: "Quelle serait ta plus grande force dans une situation difficile ?",
    reponses: [
      { texte: "Je vais trouver une solution.", capacite: "S" },
      { texte: "Je suis patient et calme.", capacite: "N" },
      { texte: "Je crois que je suis optimiste ?", capacite: "R" },
      { texte: "Je rassure plutôt bien les gens. Je sais que tout ira bien.", capacite: "F" }
    ]
  },

  {
    question: "Si tu pouvais conserver une chose de tes aventures à Nyx, laquelle choisirais-tu ?",
    reponses: [
      { texte: "Le sentiment d'avoir existé pour quelque chose.", capacite: "S" },
      { texte: "Les fous rires avec chacun d'eux.", capacite: "R" },
      { texte: "La beauté des paysages.", capacite: "N" },
      { texte: "Les moments passés ensemble à découvrir des choses inattendues.", capacite: "F" }
    ]
  },

  {
    question: "Quelque chose ne va plus dans le monde d'Hélios. Que fais-tu ?",
    reponses: [
      { texte: "Je voudrais rétablir un équilibre.", capacite: "N" },
      { texte: "Je vais y aller ! Il doit bien y avoir quelque chose à faire.", capacite: "S" },
      { texte: "J'essaie de me concentrer sur ce qui va.", capacite: "F" },
      { texte: "Rien ne peut disparaître, on devrait pouvoir arranger ça.", capacite: "R" }
    ]
  },

  {
    question: "Dans ton groupe d'amis, tu voudrais être…",
    reponses: [
      { texte: "Celui ou celle qui prend des photos et des vidéos : on a besoin de souvenirs !", capacite: "R" },
      { texte: "Celui ou celle qui veille à ce que tout aille bien. Ils ont besoin d'un tuteur !", capacite: "N" },
      { texte: "Celui ou celle qui prend les décisions pour le groupe.", capacite: "S" },
      { texte: "Celui ou celle qui anime le groupe et fait rire tout le monde.", capacite: "F" }
    ]
  },

  {
    question: "Séléné te propose de rester à Nyx pour toujours. Qu'est-ce qui pourrait te convaincre ?",
    reponses: [
      { texte: "L'accès aux rêves et aux aventures qui prennent vie ici.", capacite: "R" },
      { texte: "Chaque jour, quelque chose de nouveau arrive.", capacite: "F" },
      { texte: "Je peux protéger les deux mondes. C'est tout ce que je demande.", capacite: "S" },
      { texte: "L'harmonie du monde.", capacite: "N" }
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

  zoneQuiz.innerHTML = `
    <div class="progression-quiz">
      <p class="compteur-question">Question ${questionActuelle + 1} / ${questions.length}</p>
      <div class="barre-progression">
        <div class="barre-remplissage" style="width: ${(questionActuelle / questions.length) * 100}%"></div>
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

      scores[choix.capacite]++;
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
    capacite => scores[capacite] === meilleurScore
  );

  if (gagnants.length === 1) {
    afficherCapacite(gagnants[0]);
    return;
  }

  afficherQuestionDepartage(gagnants);
}


function afficherQuestionDepartage(gagnants) {
  const reponsesDepartage = [
    {
      capacite: "F",
      texte: "Organiser une petite fête improvisée avec les habitants de Nyx."
    },
    {
      capacite: "N",
      texte: "M'installer dans un endroit tranquille et regarder le ciel changer de couleur."
    },
    {
      capacite: "R",
      texte: "Revoir les endroits que j'ai découverts et me remémorer les aventures vécues."
    },
    {
      capacite: "S",
      texte: "Accompagner quelqu'un qui a besoin d'aide, même si je ne sais pas encore où cela me mènera."
    }
  ];

  const choixPossibles = reponsesDepartage.filter(
    reponse => gagnants.includes(reponse.capacite)
  );

  zoneQuiz.hidden = false;

  zoneQuiz.innerHTML = `
    <h2>Une dernière question pour te départager…</h2>
    <p>Tu as une soirée entière à passer dans Nyx, sans aucune obligation. Qu'est-ce qui te ferait le plus plaisir ?</p>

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
      afficherCapacite(choix.capacite);
    });
  });
}

function afficherCapacite(capacite) {
  zoneQuiz.hidden = true;
  zoneResultat.hidden = false;

  zoneResultat.innerHTML = `
    <div class="resultat-personnage">
      <h2>${capacites[capacite].titre}</h2>
      <p>${capacites[capacite].texte}</p>
    </div>

    <div class="boutons-resultat">
      <button id="recommencer">Recommencer</button>
      <a href="index.html" class="retour-accueil">Retour à l'univers</a>
    </div>
  `;

  document.getElementById("recommencer").addEventListener("click", function() {
    questionActuelle = 0;

    scores = {
      F: 0,
      N: 0,
      R: 0,
      S: 0
    };

    zoneResultat.hidden = true;
    introduction.hidden = false;
  });
}
