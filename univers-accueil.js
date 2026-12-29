
const apercu = document.getElementById("marque-page-apercu");
const boutonsCouleur = document.querySelectorAll(".couleur");
const boutonOuvrir = document.getElementById("ouvrir-mon-grimoire");

let couleurChoisie = localStorage.getItem("couleurMarquePage") || "#668b9c";

function appliquerCouleur(couleur) {
  couleurChoisie = couleur;
  apercu.style.backgroundColor = couleur;

  boutonsCouleur.forEach(function(bouton) {
    bouton.classList.toggle(
      "selectionnee",
      bouton.dataset.couleur === couleur
    );
  });

  localStorage.setItem("couleurMarquePage", couleur);
}

boutonsCouleur.forEach(function(bouton) {
  bouton.addEventListener("click", function() {
    appliquerCouleur(bouton.dataset.couleur);
  });
});

boutonOuvrir.addEventListener("click", function() {
  window.location.href = "univers.html";
});

appliquerCouleur(couleurChoisie);
