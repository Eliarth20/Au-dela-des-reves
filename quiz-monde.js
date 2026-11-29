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
  },
  {
    question: "On te propose de partir dans une destination inconnue, quelle est ta réaction ?",
    reponses: [
      { texte: "Oui j’en meurs d’envie !", H: 0, N: 2, E: 1 },
      { texte: "Avec qui ? Vers où ?", H: 1, N: 0, E: 2 },
      { texte: "Je ne suis pas sûr, j’aime bien mes repères.", H: 2, N: 0, E: 1 },
      { texte: "Pourquoi pas ?", H: 0, N: 1, E: 2 }
    ]
  }
];
