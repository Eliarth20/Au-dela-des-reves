
const introduction = document.getElementById("quiz-intro");
const zoneQuiz = document.getElementById("quiz-content");
const zoneResultat = document.getElementById("quiz-result");

let questionActuelle = 0;

let scores = {
  Peter: 0,
  Lea: 0,
  Morphee: 0,
  Dimble: 0
};

const personnages = {
  Peter: {
    titre: "Ton BFF serait Peter !",
    texte: "Curieux, sincère et parfois maladroit, Peter est le genre d'ami avec qui tu partirais en courant après une bêtise, en riant aux éclats. Vous partageriez vos découvertes et garderiez précieusement vos secrets."
  },

  Lea: {
    titre: "Ta BFF serait Léa !",
    texte: "Hyperactive et pleine d'énergie, Léa serait toujours partante pour rire avec toi. Tout devient une occasion de s'amuser, de sortir et de partir à la découverte d'une mystérieuse légende."
  },

  Morphee: {
    titre: "Ton BFF serait Morphée !",
    texte: "Calme et posé, Morphée serait comme un grand frère. Avec lui, tu pourrais avoir des réflexions profondes sur le monde et sur la vie. Il saurait t'écouter et t'apporter ses meilleurs conseils."
  },

  Dimble: {
    titre: "Ton BFF serait Dimble !",
    texte: "Bavard, imprévisible et débrouillard, Dimble serait le complice idéal de tes bêtises. Chaque catastrophe serait soigneusement réparée et tenue secrète. Avec lui, tu partirais dans des aventures dont tu ne reviendrais peut-être pas tout à fait pareil !"
  }
};

const questions = [
  {
    question: "Ton ami te propose un plan sans savoir ce qu'il va donner…",
    reponses: [
      { texte: "On verra bien ce qu'on découvrira !", personnage: "Peter" },
      { texte: "MAIS OUI ! On va faire plein de trucs !", personnage: "Lea" },
      { texte: "Dis-m'en un peu plus ?", personnage: "Morphee" },
      { texte: "D'acc, tant qu'on ne finit pas en prison !", personnage: "Dimble" }
    ]
  },
  {
    question: "Vous venez de faire une énorme bêtise.",
    reponses: [
      { texte: "On panique à deux, et on en rira plus tard.", personnage: "Peter" },
      { texte: "C'était une mauvaise idée, oui. Mais c'était drôle !", personnage: "Lea" },
      { texte: "Je vous avais prévenus… On fait quoi maintenant ?", personnage: "Morphee" },
      { texte: "J'ai un plan !!! Enfin, presque…", personnage: "Dimble" }
    ]
  },
  {
    question: "Vous devez résoudre un problème. Quelle est la scène la plus probable ?",
    reponses: [
      { texte: "On cherche partout, on pose mille questions et ça ira !", personnage: "Peter" },
      { texte: "On brainstorme, ça va aller !", personnage: "Lea" },
      { texte: "On prend le temps de comprendre ce qu'il se passe.", personnage: "Morphee" },
      { texte: "On va contourner le problème. Si je ne le vois pas, il n'existe pas !", personnage: "Dimble" }
    ]
  },
  {
    question: "Quelle conversation pourriez-vous avoir pendant des heures ?",
    reponses: [
      { texte: "Les choses qu'on ne comprend pas, les endroits à visiter…", personnage: "Peter" },
      { texte: "Nos anecdotes, nos pires bêtises, les gens…", personnage: "Lea" },
      { texte: "Nos peurs, nos souvenirs, nos attentes…", personnage: "Morphee" },
      { texte: "Le meilleur meurtrier ? Et qui mourrait en premier ?", personnage: "Dimble" }
    ]
  },
  {
    question: "En voyage, vous êtes plutôt…",
    reponses: [
      { texte: "On explore tout, surtout les endroits où il n'y a personne.", personnage: "Peter" },
      { texte: "La statue a trop ta tête !", personnage: "Lea" },
      { texte: "On contemple les paysages, on va se poser dans un café… Il faut que ce soit esthétique !", personnage: "Morphee" },
      { texte: "On va se perdre, mais ça va être trop drôle !", personnage: "Dimble" }
    ]
  },
  {
    question: "Quel genre de souvenirs aimerais-tu accumuler avec lui ?",
    reponses: [
      { texte: "Des aventures, des découvertes.", personnage: "Peter" },
      { texte: "Des fous rires, des sorties, des histoires à raconter.", personnage: "Lea" },
      { texte: "Des moments précieux, des discussions et des souvenirs simples.", personnage: "Morphee" },
      { texte: "On va se faire disputer parfois, mais qu'est-ce qu'on aura ri !", personnage: "Dimble" }
    ]
  },
  {
    question: "Vous n'êtes pas d'accord sur quelque chose…",
    reponses: [
      { texte: "Je pose des questions pour comprendre son point de vue.", personnage: "Peter" },
      { texte: "On débat, je râle, et on passe à autre chose !", personnage: "Lea" },
      { texte: "On prend le temps d'en discuter.", personnage: "Morphee" },
      { texte: "Ça ne doit pas être si grave… Après quelques blagues, ça passera !", personnage: "Dimble" }
    ]
  },
  {
    question: "Il est tard, mais la journée ne peut pas se terminer. Alors…",
    reponses: [
      { texte: "On va faire un tour !", personnage: "Peter" },
      { texte: "On doit bien trouver une activité à faire ensemble, j'ai des tas de jeux en tête !", personnage: "Lea" },
      { texte: "On continue de discuter, même s'il faut y passer la nuit.", personnage: "Morphee" },
      { texte: "J'ai une idée ! Les plans, ça me connaît !", personnage: "Dimble" }
    ]
  },
  {
    question: "Tu es dans une situation incontrôlable. Ton BFF…",
    reponses: [
      { texte: "Est avec toi. Vous allez vous en sortir ensemble, sûrement…", personnage: "Peter" },
      { texte: "Te pousse à essayer. Vous improviserez sur place !", personnage: "Lea" },
      { texte: "T'aide à prendre du recul et à réfléchir.", personnage: "Morphee" },
      { texte: "Prétend tout avoir sous contrôle et vous finissez dans une situation encore pire qu'avant !", personnage: "Dimble" }
    ]
  },
  {
    question: "Ton BFF connaît une version de toi que personne ne doit découvrir. Laquelle ?",
    reponses: [
      { texte: "Je m'émerveille de tout et je veux tout découvrir.", personnage: "Peter" },
      { texte: "Je veux juste rire et profiter avant que tout disparaisse.", personnage: "Lea" },
      { texte: "Mes pensées et mes doutes.", personnage: "Morphee" },
      { texte: "Je suis chaotique et être raisonnable ne me plaît pas beaucoup.", personnage: "Dimble" }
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
      scores[choix.personnage]++;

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
    personnage => scores[personnage] === meilleurScore
  );

  if (gagnants.length === 1) {
    afficherPersonnage(gagnants[0]);
    return;
  }

  afficherQuestionDepartage(gagnants);
}

function afficherQuestionDepartage(gagnants) {
  zoneQuiz.hidden = false;
  zoneResultat.hidden = true;

  const reponsesDepartage = [
    { personnage: "Peter", texte: "Une carte vers l'inconnu, pour découvrir ce qui se cache au-delà de l'horizon." },
    { personnage: "Lea", texte: "Une bande de compagnons prêts à me suivre dans toutes mes idées !" },
    { personnage: "Morphee", texte: "Un carnet rempli de rêves, d'histoires et de possibilités infinies." },
    { personnage: "Dimble", texte: "Un compagnon de voyage qui ne refuse jamais une aventure, même la plus improbable !" }
  ];

  const choixPossibles = reponsesDepartage.filter(
    reponse => gagnants.includes(reponse.personnage)
  );

  zoneQuiz.innerHTML = `
    <h2>Une dernière question pour te départager…</h2>
    <p>Pour votre prochaine aventure, que choisirais-tu d'emporter ?</p>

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
      afficherPersonnage(choix.personnage);
    });
  });
}

function afficherPersonnage(personnage) {
  zoneQuiz.hidden = true;
  zoneResultat.hidden = false;

  zoneResultat.innerHTML = `
    <div class="resultat-personnage">
      <h2>${personnages[personnage].titre}</h2>
      <p>${personnages[personnage].texte}</p>
    </div>

    <div class="boutons-resultat">
      <button id="recommencer">Recommencer</button>
      <a href="index.html" class="retour-accueil">Retour à l'univers</a>
    </div>
  `;

  document.getElementById("recommencer").addEventListener("click", function() {
    questionActuelle = 0;

    scores = {
      Peter: 0,
      Lea: 0,
      Morphee: 0,
      Dimble: 0
    };

    zoneResultat.hidden = true;
    introduction.hidden = false;
  });
}
