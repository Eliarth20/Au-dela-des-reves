
const apercu = document.getElementById("marque-page-apercu");
const boutonsCouleur = document.querySelectorAll(".couleur");
const boutonOuvrir = document.getElementById("ouvrir-mon-grimoire");

let couleurChoisie =
  localStorage.getItem("couleurMarquePage") || "#668b9c";

function appliquerCouleur(couleur) {
  couleurChoisie = couleur;

  // Change la couleur de l'aperçu
  apercu.style.backgroundColor = couleur;

  // Change le contour du bouton sélectionné
  boutonsCouleur.forEach(function(bouton) {
    bouton.classList.toggle(
      "selectionnee",
      bouton.dataset.couleur === couleur
    );
  });

  // Sauvegarde le choix
  localStorage.setItem("couleurMarquePage", couleur);
}

// Activation des boutons de couleur
boutonsCouleur.forEach(function(bouton) {
  bouton.addEventListener("click", function() {
    appliquerCouleur(bouton.dataset.couleur);
  });
});

// Ouverture du grimoire
boutonOuvrir.addEventListener("click", function() {
  window.location.href = "univers.html";
});

// Affichage de la couleur enregistrée
appliquerCouleur(couleurChoisie);
