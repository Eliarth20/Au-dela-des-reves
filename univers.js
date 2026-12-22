
const livre = document.getElementById("livre");
const boutonOuvrir = document.getElementById("ouvrir-livre");

boutonOuvrir.addEventListener("click", function() {
  livre.classList.add("ouvert");

  boutonOuvrir.style.display = "none";
});
