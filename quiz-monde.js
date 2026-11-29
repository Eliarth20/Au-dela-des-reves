const boutonCommencer = document.getElementById("start-quiz");
const introduction = document.getElementById("quiz-intro");
const zoneQuiz = document.getElementById("quiz-content");

boutonCommencer.addEventListener("click", function() {
  introduction.hidden = true;
  zoneQuiz.hidden = false;
});

function afficherQuestion(texte) {
  zoneQuiz.innerHTML = texte;
}

const questions = [
  {
    question: "Si tu pouvais passer une journée libre, tu ferais quoi ?",
    reponses: [
      { texte: "Retrouver les personnes que j’aime", H: 2, N: 0, E: 1 },
      { texte: "Partir dans un monde inconnu", H: 0, N: 2, E: 1 },
      { texte: "Avoir une journée tranquille, loin du bruit", H: 1, N: 0, E: 2 }
    ]
  }
];
