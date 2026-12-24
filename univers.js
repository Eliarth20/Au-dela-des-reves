
const livre = document.getElementById("livre");
const boutonOuvrir = document.getElementById("ouvrir-livre");

const pageGauche = document.getElementById("page-gauche");
const pageDroite = document.getElementById("page-droite");

const boutonPrecedent = document.getElementById("precedent");
const boutonSuivant = document.getElementById("suivant");

// LES DIFFERENTES DOUBLES PAGES

const chapitres = [
  {
    gauche: "",
    droite: `
      <div class="contenu-page">
        <h2>Bienvenue dans Nyx</h2>
        <p>
         Un monde enchanté, pleins de quêtes et de mystère,
                  Rejoins ses personnages et leurs aventures
                  pour découvrir ce qu'il te cache encore.
        </p>
      </div>
    `
  },

  {
    gauche: `
      <div class="contenu-page">
        <h2>Chapitre I</h2>
        <p>Le début d'une nouvelle aventure...</p>
      </div>
    `,
    droite: `
      <div class="contenu-page">
        <h2>Une histoire à découvrir</h2>
        <p>Ton premier récit commencera ici.</p>
      </div>
    `
  }
];

let pageActuelle = 0;

// OUVRIR LE LIVRE

boutonOuvrir.addEventListener("click", function() {
  livre.classList.add("ouvert");
  boutonOuvrir.style.display = "none";
});

// AFFICHER LES PAGES

function afficherPages() {
  pageGauche.innerHTML = chapitres[pageActuelle].gauche;
  pageDroite.innerHTML = chapitres[pageActuelle].droite;

  boutonPrecedent.style.visibility =
    pageActuelle === 0 ? "hidden" : "visible";

  boutonSuivant.style.visibility =
    pageActuelle === chapitres.length - 1 ? "hidden" : "visible";
}

// PAGE SUIVANTE

boutonSuivant.addEventListener("click", function() {
  if (pageActuelle < chapitres.length - 1) {
    pageActuelle++;
    afficherPages();
  }
});

// PAGE PRECEDENTE

boutonPrecedent.addEventListener("click", function() {
  if (pageActuelle > 0) {
    pageActuelle--;
    afficherPages();
  }
});

afficherPages();
