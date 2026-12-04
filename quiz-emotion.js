
const zoneIntro = document.getElementById("quiz-intro");
const zoneQuiz = document.getElementById("quiz-content");
const zoneResultat = document.getElementById("quiz-result");
const boutonCommencer = document.getElementById("start-quiz");

let questionActuelle = 0;

let scores = {
  P: 0,
  C: 0,
  E: 0,
  J: 0
};

const emotions = {
  P: {
    nom: "La peur",
    description: "Tu as besoin de t'assurer que tout ira bien avant de prendre une décision. Tu préfères éviter les risques et, parfois, cette prudence t'empêche même de te lancer."
  },
  C: {
    nom: "Le courage",
    description: "Peu importe le résultat, tu auras essayé. Pour toi, c'est déjà l'essentiel : ne pas laisser la peur décider à ta place."
  },
  E: {
    nom: "L'envie",
    description: "Tu penses à tout ce que tu pourrais manquer. Ton cœur te pousse à réaliser tes rêves et à saisir les occasions qui se présentent. Parfois, suivre ton instinct est la meilleure décision."
  },
  J: {
    nom: "La joie",
    description: "Si, sur le moment, c'est ce qui te rend heureux, alors pourquoi attendre ? Tu préfères profiter de l'instant présent et voir les conséquences plus tard !"
  }
};

const questions = [
  {
    texte: "Face à une porte inconnue, que fais-tu ?",
    reponses: [
      { texte: "Je préfère fuir… Peut-être qu'il y a quelque chose de dangereux derrière.", emotion: "P" },
      { texte: "Je l'ouvre, on verra bien !", emotion: "C" },
      { texte: "Il pourrait y avoir des choses merveilleuses derrière !", emotion: "E" },
      { texte: "C'est excitant, je veux savoir !", emotion: "J" }
    ]
  },
  {
    texte: "On te propose une aventure dont l'issue est incertaine. Ta première réaction est…",
    reponses: [
      { texte: "Je vais rester sous ma couverture…", emotion: "P" },
      { texte: "Allons-y !", emotion: "C" },
      { texte: "Il pourrait y avoir mille choses à découvrir !", emotion: "E" },
      { texte: "Ça va être amusant !", emotion: "J" }
    ]
  },
  {
    texte: "Lorsque tu dois prendre une décision importante, qu'est-ce qui t'aide le plus ?",
    reponses: [
      { texte: "Être certain de ne pas faire le mauvais choix.", emotion: "P" },
      { texte: "J'ai suivi ce que je pensais être juste, c'est le principal.", emotion: "C" },
      { texte: "J'ai fait ce dont j'avais envie.", emotion: "E" },
      { texte: "Ça va être bien, c'est le principal !", emotion: "J" }
    ]
  },
  {
    texte: "Tu as la possibilité de réaliser un rêve, mais cela implique de renoncer à quelque chose de confortable. Que fais-tu ?",
    reponses: [
      { texte: "Je réfléchis à ce que je risque de perdre.", emotion: "P" },
      { texte: "Je prends le risque, ça ne peut pas être si terrible.", emotion: "C" },
      { texte: "Je ne peux pas risquer de passer à côté de ça !", emotion: "E" },
      { texte: "J'y vais ! On improvisera !", emotion: "J" }
    ]
  },
  {
    texte: "Quel regret te ferait le plus de peine ?",
    reponses: [
      { texte: "Avoir pris une mauvaise décision que j'aurais pu éviter.", emotion: "P" },
      { texte: "Ne pas avoir osé faire quelque chose qui comptait.", emotion: "C" },
      { texte: "Être passé à côté d'une occasion.", emotion: "E" },
      { texte: "Avoir laissé mes obligations prendre le dessus sur le reste.", emotion: "J" }
    ]
  },
  {
    texte: "Tes amis hésitent à faire quelque chose. Comment réagis-tu ?",
    reponses: [
      { texte: "Quelles sont les conséquences ?", emotion: "P" },
      { texte: "Il faut essayer, ce n'est pas si terrible !", emotion: "C" },
      { texte: "Je leur explique tout ce que ça pourrait leur apporter.", emotion: "E" },
      { texte: "On y va !", emotion: "J" }
    ]
  },
  {
    texte: "Si tu pouvais écouter une seule petite voix pour t'aider à choisir, laquelle serait-ce ?",
    reponses: [
      { texte: "Celle qui murmure : « Est-ce que tu en es certain ? »", emotion: "P" },
      { texte: "Celle qui te dit : « N'aie pas peur, ça va aller. »", emotion: "C" },
      { texte: "Celle qui te souffle : « Imagine tout ce que tu pourrais vivre ! »", emotion: "E" },
      { texte: "Celle qui crie : « On peut au moins essayer ! »", emotion: "J" }
    ]
  },
  {
    texte: "Tu arrives à un carrefour. Qu'est-ce qui te fait choisir un chemin plutôt qu'un autre ?",
    reponses: [
      { texte: "Celui qui semble sûr, avec de la lumière et des gens.", emotion: "P" },
      { texte: "Celui qui demande du courage.", emotion: "C" },
      { texte: "Celui qui me rapproche le plus de ma destination.", emotion: "E" },
      { texte: "Celui qui me permettra de découvrir mille choses !", emotion: "J" }
    ]
  }
];

function afficherQuestion() {
  const question = questions[questionActuelle];

  const reponsesMelangees = [...question.reponses].sort(() => Math.random() - 0.5);

  zoneQuiz.innerHTML = `
    <div class="progression-quiz">
      <p class="compteur-question">Question ${questionActuelle + 1} / ${questions.length}</p>
      <div class="barre-progression">
        <div class="barre-remplissage" style="width: ${((questionActuelle + 1) / questions.length) * 100}%"></div>
      </div>
    </div>

    <h2>${question.texte}</h2>

    <div id="reponses">
      ${reponsesMelangees.map((reponse, index) => `
        <button class="reponse" data-index="${index}">
          ${reponse.texte}
        </button>
      `).join("")}
    </div>
  `;

  document.querySelectorAll(".reponse").forEach(bouton => {
    bouton.addEventListener("click", function() {
      const choix = reponsesMelangees[Number(this.dataset.index)];
      scores[choix.emotion]++;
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
  const scoreMaximum = Math.max(...Object.values(scores));

  const gagnants = Object.keys(scores).filter(
    emotion => scores[emotion] === scoreMaximum
  );

  zoneQuiz.hidden = true;
  zoneResultat.hidden = false;

  if (gagnants.length === 1) {
    afficherEmotion(gagnants[0]);
  } else {
    afficherQuestionDepartage(gagnants);
  }
}

function afficherEmotion(emotion) {
  const resultat = emotions[emotion];

  zoneResultat.innerHTML = `
    <div class="quiz-card">
      <h2>${resultat.nom}</h2>
      <p>${resultat.description}</p>

      <div class="boutons-resultat">
        <button id="recommencer" class="quiz-button">Recommencer</button>
        <a href="index.html" class="retour-accueil">Retour à l'accueil</a>
      </div>
    </div>
  `;

  document.getElementById("recommencer").addEventListener("click", recommencerQuiz);
}

function afficherQuestionDepartage(gagnants) {
  const reponsesDepartage = [
    { emotion: "P", texte: "Je préfère savoir exactement à quoi m'attendre avant de me lancer." },
    { emotion: "C", texte: "Même sans connaître la suite, je veux pouvoir dire que j'ai essayé." },
    { emotion: "E", texte: "Je ne voudrais surtout pas passer à côté d'une possibilité qui me tient à cœur." },
    { emotion: "J", texte: "Je choisis ce qui me donne envie de sourire, tout simplement !" }
  ];

  const choixPossibles = reponsesDepartage.filter(
    reponse => gagnants.includes(reponse.emotion)
  );

  zoneResultat.hidden = false;

  zoneResultat.innerHTML = `
    <div class="quiz-card">
      <h2>Une dernière question pour te départager…</h2>
      <p>Un nouveau chemin s'ouvre devant toi, sans que tu saches où il mène. Qu'est-ce qui compte le plus à cet instant ?</p>

      <div id="reponses">
        ${choixPossibles.map((reponse, index) => `
          <button class="reponse" data-index="${index}">
            ${reponse.texte}
          </button>
        `).join("")}
      </div>
    </div>
  `;

  document.querySelectorAll("#quiz-result .reponse").forEach(bouton => {
    bouton.addEventListener("click", function() {
      const choix = choixPossibles[Number(this.dataset.index)];
      afficherEmotion(choix.emotion);
    });
  });
}

function recommencerQuiz() {
  questionActuelle = 0;
  scores = { P: 0, C: 0, E: 0, J: 0 };

  zoneResultat.hidden = true;
  zoneIntro.hidden = false;
  zoneQuiz.hidden = true;
}

boutonCommencer.addEventListener("click", function() {
  zoneIntro.hidden = true;
  zoneQuiz.hidden = false;
  document.body.classList.add("quiz-en-cours");
  afficherQuestion();
});
