
const zoneIntro = document.getElementById("quiz-intro");
const zoneQuiz = document.getElementById("quiz-content");
const zoneResultat = document.getElementById("quiz-result");
const boutonCommencer = document.getElementById("start-quiz");

let questionActuelle = 0;

let scores = {
  R: 0,
  F: 0,
  V: 0,
  S: 0
};

const reves = {
  R: {
    nom: "Un rêve de richesse",
    description: "Tu es ambitieux et tu aimes le confort, le luxe et les responsabilités. Tu veux accomplir de grandes choses et avoir les moyens de réaliser tes projets."
  },
  F: {
    nom: "Un rêve entouré de ceux que tu aimes",
    description: "Ce qui compte le plus pour toi, ce sont les moments partagés avec les personnes que tu aimes. Les souvenirs que tu construis avec eux ont bien plus de valeur que tout le reste."
  },
  V: {
    nom: "Un rêve de voyage",
    description: "Tu as soif de découvertes et d'aventures. Tu veux explorer le monde, rencontrer de nouvelles personnes et multiplier les expériences. Il te reste tant de choses à découvrir !"
  },
  S: {
    nom: "Un rêve de coucher de soleil",
    description: "Tu recherches le calme, la sérénité et une vie paisible. Tu sais apprécier les petits instants, prendre ton temps et profiter de ce qui t'entoure."
  }
};

const questions = [
  {
    texte: "Si Morphée pouvait t'offrir une vie idéale, que choisirais-tu ?",
    reponses: [
      { texte: "Une vie qui te permettrait d'accomplir tes plus grandes ambitions et de ne manquer de rien.", reve: "R" },
      { texte: "Une vie entourée des personnes que tu aimes.", reve: "F" },
      { texte: "Une vie remplie de découvertes et d'aventures.", reve: "V" },
      { texte: "Une vie paisible.", reve: "S" }
    ]
  },
  {
    texte: "Quel serait le plus beau souvenir que tu pourrais créer ?",
    reponses: [
      { texte: "Le jour où tu réaliserais quelque chose dont tu as toujours rêvé.", reve: "R" },
      { texte: "Un repas qui s'éternise avec tous ceux qui te sont chers.", reve: "F" },
      { texte: "Un paysage magnifique découvert au détour d'un voyage.", reve: "V" },
      { texte: "Un instant suspendu, hors du temps.", reve: "S" }
    ]
  },
  {
    texte: "Si tu pouvais vivre dans un endroit de tes rêves, lequel choisirais-tu ?",
    reponses: [
      { texte: "Une grande demeure magnifique.", reve: "R" },
      { texte: "Une maison chaleureuse.", reve: "F" },
      { texte: "Une petite maison dans un pays lointain.", reve: "V" },
      { texte: "Une maison isolée, entourée par la mer et la nature.", reve: "S" }
    ]
  },
  {
    texte: "Qu'aimerais-tu ne jamais avoir à regretter ?",
    reponses: [
      { texte: "Ne pas avoir osé.", reve: "R" },
      { texte: "Ne pas avoir passé suffisamment de temps avec mes proches.", reve: "F" },
      { texte: "Ne pas avoir découvert tout ce que le monde pouvait m'offrir.", reve: "V" },
      { texte: "Ne pas avoir pris le temps de profiter de la vie.", reve: "S" }
    ]
  },
  {
    texte: "On te donne la possibilité de réaliser un seul souhait. Lequel choisis-tu ?",
    reponses: [
      { texte: "Avoir les moyens de réaliser toutes mes ambitions.", reve: "R" },
      { texte: "Pouvoir réunir tous ceux que j'aime.", reve: "F" },
      { texte: "Pouvoir partir n'importe où.", reve: "V" },
      { texte: "Pouvoir vivre chaque jour sans stress.", reve: "S" }
    ]
  },
  {
    texte: "Quelle image te donne le sentiment d'être heureux ?",
    reponses: [
      { texte: "Une vie confortable, remplie de réussites et d'expériences.", reve: "R" },
      { texte: "Des rires, un repas et une série avec ceux que j'aime.", reve: "F" },
      { texte: "Une vue magnifique depuis un sommet.", reve: "V" },
      { texte: "Le soleil qui se couche près de la mer.", reve: "S" }
    ]
  },
  {
    texte: "Si tu pouvais arrêter le temps pendant une journée, que ferais-tu ?",
    reponses: [
      { texte: "Profiter de tout ce que la vie peut offrir.", reve: "R" },
      { texte: "Passer la journée avec mes amis.", reve: "F" },
      { texte: "Partir très loin.", reve: "V" },
      { texte: "Ne rien prévoir et savourer l'instant présent.", reve: "S" }
    ]
  },
  {
    texte: "Quelle phrase te ressemble le plus ?",
    reponses: [
      { texte: "« Je veux voir jusqu'où je peux aller. »", reve: "R" },
      { texte: "« Le bonheur n'a de sens que s'il est partagé. »", reve: "F" },
      { texte: "« Il me reste tant de choses à découvrir. »", reve: "V" },
      { texte: "« Parfois, le plus beau rêve est de ne manquer de rien. »", reve: "S" }
    ]
  }
];

function afficherQuestion() {
  const question = questions[questionActuelle];

  const reponsesMelangees = [...question.reponses].sort(
    () => Math.random() - 0.5
  );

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

  document.querySelectorAll("#quiz-content .reponse").forEach(bouton => {
    bouton.addEventListener("click", function() {
      const choix = reponsesMelangees[Number(this.dataset.index)];
      scores[choix.reve]++;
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
    reve => scores[reve] === scoreMaximum
  );

  zoneQuiz.hidden = true;
  zoneResultat.hidden = false;

  if (gagnants.length === 1) {
    afficherReve(gagnants[0]);
  } else {
    afficherQuestionDepartage(gagnants);
  }
}

function afficherReve(reve) {
  const resultat = reves[reve];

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
    {
      reve: "R",
      texte: "Pouvoir réaliser un projet qui me tient à cœur et être fier du chemin parcouru."
    },
    {
      reve: "F",
      texte: "Retrouver les personnes qui me sont chères et partager un moment avec elles."
    },
    {
      reve: "V",
      texte: "Découvrir un endroit où je n'ai encore jamais mis les pieds."
    },
    {
      reve: "S",
      texte: "M'installer quelque part où je me sens bien et regarder le temps passer."
    }
  ];

  const choixPossibles = reponsesDepartage.filter(
    reponse => gagnants.includes(reponse.reve)
  );

  zoneResultat.hidden = false;

  zoneResultat.innerHTML = `
    <div class="quiz-card">
      <h2>Une dernière question pour te départager…</h2>
      <p>Morphée s'apprête à faire naître ton rêve. Quel serait le premier sentiment que tu aimerais éprouver en le découvrant ?</p>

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
      afficherReve(choix.reve);
    });
  });
}

function recommencerQuiz() {
  questionActuelle = 0;
  scores = { R: 0, F: 0, V: 0, S: 0 };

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
