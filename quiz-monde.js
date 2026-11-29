const boutonCommencer = document.getElementById("start-quiz");
const introduction = document.getElementById("quiz-intro");
const quiz = document.getElementById("quiz-content");

boutonCommencer.addEventListener("click", function() {
  introduction.hidden = true;
  quiz.hidden = false;
});
const zoneQuiz = document.getElementById("quiz-content");

function afficherQuestion(texte) {
  zoneQuiz.innerHTML = texte;
}
afficherQuestion("Coucou, ceci est notre première question !");
