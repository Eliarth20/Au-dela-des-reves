
const boutonCommencer = document.getElementById("start-quiz");
const introduction = document.getElementById("quiz-intro");
const zoneQuiz = document.getElementById("quiz-content");
const zoneResultat = document.getElementById("quiz-result");

let questionActuelle = 0;

const personnages = {
  Peter: {
    titre: "Tu ressembles à Peter !",
    texte: "Curieux et émerveillé, tu as soif de découvertes. Tu aimes apprendre, explorer et sortir de la routine. Parfois maladroit, tu es surtout sincère et tu t'attaches facilement aux autres."
  },
  Lea: {
    titre: "Tu ressembles à Léa !",
    texte: "Énergique et spontanée, tu aimes rire, bouger et profiter de chaque instant. Tu apportes de la joie autour de toi et tu sais faire preuve de détermination quand il le faut."
  },
  Morphee: {
    titre: "Tu ressembles à Morphée !",
    texte: "Rêveur et imaginatif, tu sais transformer les petites choses en mondes extraordinaires. Sensible et attentif, tu prends les choses à cœur, mais tu sais aussi te montrer chaleureux et joueur."
  },
  Selene: {
    titre: "Tu ressembles à Séléné !",
    texte: "Mystérieux et attentif, tu comprends souvent les choses sans qu'on ait besoin de te les expliquer. Tu veilles sur les autres et sais les guider avec douceur."
  },
  Helios: {
    titre: "Tu ressembles à Hélios !",
    texte: "Calme et discret, tu es une présence constante sur laquelle les autres peuvent compter. Tu sais écouter, observer et accompagner sans chercher à prendre toute la place."
  },
  Iselos: {
    titre: "Tu ressembles à Isélos !",
    texte: "Rusé et espiègle, tu aimes taquiner les autres et jouer avec leurs réactions. Tu sais apporter une touche d'humour même lorsque les choses se compliquent."
  },
  Dimble: {
    titre: "Tu ressembles à Dimble !",
    texte: "Expressif et débrouillard, tu aimes accompagner les autres dans leurs découvertes. Tu es joyeux, spontané et tu as toujours besoin de mouvement et de nouvelles aventures."
  }
};

const questions = [
  {
    question: "Tu arrives dans un endroit que tu ne connais pas, que fais-tu en premier ?",
    reponses: [
      { texte: "J’ai envie de découvrir chaque détail", scores: { Peter: 2, Lea: 1 } },
      { texte: "Je rencontre les gens et je profite de ce qui se présente", scores: { Lea: 2, Dimble: 1 } },
      { texte: "J’observe en imaginant tout ce qu’il peut cacher", scores: { Morphee: 2, Selene: 1 } }
    ]
  },
  {
    question: "La situation se complique, personne ne sait quoi faire. Tu réagis comment ?",
    reponses: [
      { texte: "Je prends du recul pour comprendre la situation", scores: { Morphee: 2, Selene: 1 } },
      { texte: "Je fais de mon mieux pour que les choses puissent avancer", scores: { Helios: 2, Selene: 1 } },
      { texte: "Je cherche une astuce pour m’en sortir. À chaque problème une solution.", scores: { Lea: 2, Dimble: 1 } },
      { texte: "Je pose des questions, il faut comprendre pour résoudre", scores: { Peter: 2, Lea: 1 } }
    ]
  },
  {
    question: "Avec tes amis, tu es…",
    reponses: [
      { texte: "Celui qui met l’ambiance, propose des activités", scores: { Dimble: 2, Lea: 1 } },
      { texte: "J’écoute et observe. J’analyse tout ce qui se passe", scores: { Selene: 2, Helios: 1 } },
      { texte: "On sait qu’on peut compter sur moi même si je ne dis pas grand-chose", scores: { Helios: 2, Morphee: 1 } },
      { texte: "Je taquine les autres. Tout est une occasion pour rire", scores: { Iselos: 2, Dimble: 1 } }
    ]
  },
  {
    question: "On te propose de participer à quelque chose que tu n’as jamais fait.",
    reponses: [
      { texte: "Avec plaisir ! C’est une nouvelle expérience !", scores: { Peter: 2, Dimble: 1 } },
      { texte: "Y’aura qui ? Je ne m’engage pas sans savoir les moindres détails de ce bourbier", scores: { Morphee: 2, Dimble: 1 } },
      { texte: "Ça va être amusant ?", scores: { Iselos: 2, Dimble: 1 } }
    ]
  },
  {
    question: "Tu as une journée de libre, tu fais quoi ?",
    reponses: [
      { texte: "Me plonger dans mon imagination. J’ai besoin de créer.", scores: { Morphee: 2, Peter: 1 } },
      { texte: "Je dois occuper les autres autant que moi, on va trouver une activité !", scores: { Iselos: 2, Dimble: 1 } },
      { texte: "Je dois terminer quelque chose, on profitera plus tard", scores: { Helios: 2, Selene: 1 } },
      { texte: "On sort ?", scores: { Dimble: 2, Lea: 1 } }
    ]
  },
  {
    question: "Une personne qui compte pour toi traverse une mauvaise période, tu fais quoi ?",
    reponses: [
      { texte: "Je reste près d’elle et j’essaie de comprendre ce qu’elle ressent", scores: { Morphee: 3 } },
      { texte: "Je cherche à comprendre ce qu’elle ne dit pas", scores: { Selene: 3 } },
      { texte: "Je lui change les idées. Rien de mieux qu’un fou rire !", scores: { Lea: 3 } },
      { texte: "Je lui laisse de l’espace, mais elle peut compter sur moi dès que besoin", scores: { Helios: 3 } }
    ]
  },
  {
    question: "On te confie une mission importante. Ta priorité ?",
    reponses: [
      { texte: "Je dois faire les choses correctement", scores: { Morphee: 2, Helios: 1 } },
      { texte: "On mobilise les autres, je dois organiser les choses", scores: { Lea: 2, Dimble: 1 } },
      { texte: "Je dois réussir, même si ce n’est pas par le chemin classique", scores: { Selene: 2, Peter: 1 } },
      { texte: "Anticiper les dangers", scores: { Morphee: 2, Iselos: 1 } }
    ]
  },
  {
    question: "Qu’est-ce qui te donne le plus envie d’avancer ?",
    reponses: [
      { texte: "La liberté de vivre ce que je veux et de profiter du moment présent", scores: { Peter: 2, Dimble: 1 } },
      { texte: "La possibilité de découvrir quelque chose de nouveau à chaque fois", scores: { Peter: 2, Lea: 1 } },
      { texte: "Les petites choses qui peuvent être extraordinaires", scores: { Morphee: 2, Helios: 1 } },
      { texte: "Savoir que ce que je fais sert à quelqu’un ou à quelque chose", scores: { Helios: 2, Selene: 1 } }
    ]
  },
  {
    question: "Deux personnes de ton entourage se disputent, comment tu réagis ?",
    reponses: [
      { texte: "Je détends l’atmosphère, il faut rire pour décharger !", scores: { Iselos: 2, Lea: 1 } },
      { texte: "Je leur parle, il faut trouver un compromis", scores: { Helios: 2, Dimble: 1 } },
      { texte: "J’observe la situation pour comprendre ce qu’il se passe derrière", scores: { Morphee: 2, Selene: 1 } },
      { texte: "Je donne mon avis, il faut se dire les choses", scores: { Peter: 2, Dimble: 1 } }
    ]
  },
  {
    question: "Tu découvres quelque chose que tu ne comprends pas, tu…",
    reponses: [
      { texte: "Je cherche à comprendre. Il y a forcément des indices", scores: { Lea: 2, Peter: 1 } },
      { texte: "Je le replace dans son contexte et à l’échelle du monde, il doit avoir des conséquences", scores: { Morphee: 2, Selene: 1 } },
      { texte: "Qui ne tente rien n’a rien ? Je veux savoir ce que c’est, je l’approche, je le teste", scores: { Peter: 2, Dimble: 1 } }
    ]
  },
  {
    question: "Quelle qualité te représente le mieux ?",
    reponses: [
      { texte: "Je comprends les autres sans qu’ils n’aient à s’expliquer", scores: { Selene: 2, Helios: 1 } },
      { texte: "J’apporte de la joie même quand c’est difficile", scores: { Iselos: 2, Lea: 1 } },
      { texte: "Je crée facilement des liens, je m’adapte et entraîne les autres avec moi", scores: { Lea: 2, Dimble: 1 } },
      { texte: "Je suis curieux et sincère", scores: { Peter: 2, Morphee: 1 } }
    ]
  },
  {
    question: "Qu’aimerais-tu laisser derrière toi dans la vie des autres ?",
    reponses: [
      { texte: "Le sentiment qu’ils ont pu continuer leur chemin avec un soutien discret et précieux", scores: { Helios: 2, Selene: 1 } },
      { texte: "Une nouvelle façon de voir le monde", scores: { Morphee: 2, Peter: 1 } },
      { texte: "Des souvenirs amusants et des fous rires inoubliables", scores: { Iselos: 2, Lea: 1 } },
      { texte: "Le sentiment d’avoir été compris et accompagné au bon moment", scores: { Selene: 2, Helios: 1 } }
    ]
  },
  {
    question: "Quel film te correspond le mieux ?",
    reponses: [
      { texte: "Soul", scores: { Peter: 3 } },
      { texte: "Le Petit Prince", scores: { Morphee: 3 } },
      { texte: "Là-haut", scores: { Lea: 3 } },
      { texte: "Ernest et Célestine", scores: { Helios: 3 } }
    ]
  }
];

let scores = {
  Peter: 0,
  Lea: 0,
  Morphee: 0,
  Selene: 0,
  Helios: 0,
  Iselos: 0,
  Dimble: 0
};

boutonCommencer.addEventListener("click", function() {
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

      for (const personnage in choix.scores) {
        scores[personnage] += choix.scores[personnage];
      }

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

  // S'il n'y a qu'un seul gagnant, on affiche directement son résultat
  if (gagnants.length === 1) {
    afficherPersonnage(gagnants[0]);
    return;
  }

  // Sinon, on affiche la question de départage
  afficherQuestionDepartage(gagnants);
}

function afficherQuestionDepartage(gagnants) {
  zoneQuiz.hidden = false;
  zoneResultat.hidden = true;

  const reponsesDepartage = [
    { personnage: "Peter", texte: "Une carte vers l'inconnu. Je veux découvrir ce qui se cache au-delà de l'horizon." },
    { personnage: "Lea", texte: "Une bande de compagnons prêts à me suivre dans toutes mes idées !" },
    { personnage: "Morphee", texte: "Un carnet rempli de rêves, d'histoires et de possibilités infinies." },
    { personnage: "Selene", texte: "Une lumière capable de me montrer ce que les autres ne voient pas." },
    { personnage: "Helios", texte: "Une boussole pour toujours savoir où aller, même lorsque le chemin devient difficile." },
    { personnage: "Iselos", texte: "Un objet mystérieux dont personne ne connaît les pouvoirs… histoire de voir ce qui va se passer !" },
    { personnage: "Dimble", texte: "Un compagnon de voyage qui ne refuse jamais une aventure, même la plus improbable !" }
  ];

  const choixPossibles = reponsesDepartage.filter(
    reponse => gagnants.includes(reponse.personnage)
  );

  zoneQuiz.innerHTML = `
    <h2>Une dernière question pour te départager…</h2>
    <p>Si tu devais choisir une seule chose pour te guider dans tes aventures, laquelle serait-ce ?</p>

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
      Selene: 0,
      Helios: 0,
      Iselos: 0,
      Dimble: 0
    };

    zoneResultat.hidden = true;
    introduction.hidden = false;
  });
}

