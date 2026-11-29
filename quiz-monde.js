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

afficherQuestion("Coucou, ceci est notre première question !");
