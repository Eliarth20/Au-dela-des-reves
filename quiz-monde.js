const boutonCommencer = document.getElementById("start-quiz");
const introduction = document.getElementById("quiz-intro");
const quiz = document.getElementById("quiz-content");

boutonCommencer.addEventListener("click", function() {
  introduction.hidden = true;
  quiz.hidden = false;
});
