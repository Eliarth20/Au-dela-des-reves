const couleurMarquePage =
localStorage.getItem("couleurMarquePage") || "#b3d5e1";
document.documentElement.style.setProperty(
  "--couleur-marque-page",
  couleurMarquePage
);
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

// RÉCUPÉRER LA DERNIÈRE PAGE LUE

const pageSauvegardee = Number(
  localStorage.getItem("pageGrimoire")
);

let pageActuelle =
  localStorage.getItem("pageGrimoire") !== null &&
  Number.isInteger(pageSauvegardee) &&
  pageSauvegardee >= 0 &&
  pageSauvegardee < chapitres.length
    ? pageSauvegardee
    : 0;

// OUVRIR LE LIVRE

boutonOuvrir.addEventListener("click", function() {
  console.log("Le bouton fonctionne !");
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
// ANIMATION DE TOURNAGE DES PAGES

let animationEnCours = false;

pageActuelle = nouvellePage;

// SAUVEGARDER LA PAGE ACTUELLE

localStorage.setItem("pageGrimoire", pageActuelle);

afficherPages();
  const nouvellePage = pageActuelle + direction;

  if (
    animationEnCours ||
    nouvellePage < 0 ||
    nouvellePage >= chapitres.length
  ) {
    return;
  }

  animationEnCours = true;

  // Choisir la page qui va tourner
  const pageAnimee = direction === 1 ? pageDroite : pageGauche;

  // Choisir le sens de l'animation
  const classeAnimation = direction === 1
    ? "page-qui-tourne"
    : "page-qui-tourne-retour";

  // Relancer l'animation
  pageAnimee.classList.remove(
    "page-qui-tourne",
    "page-qui-tourne-retour"
  );

  void pageAnimee.offsetWidth;

  pageAnimee.classList.add(classeAnimation);

  // Changer le contenu après l'animation
  setTimeout(function() {

    pageAnimee.classList.remove(classeAnimation);

    pageActuelle = nouvellePage;
    afficherPages();

    animationEnCours = false;

  }, 900);
}

// PAGE SUIVANTE

boutonSuivant.addEventListener("click", function() {
  changerPage(1);
});

// PAGE PRECEDENTE

boutonPrecedent.addEventListener("click", function() {
  changerPage(-1);
});

afficherPages();

const boutonMarquePage = document.getElementById("bouton-marque-page");

if (boutonMarquePage) {
  boutonMarquePage.addEventListener("click", function () {
    const visible = boutonMarquePage.classList.toggle("visible");

    boutonMarquePage.setAttribute("aria-expanded", visible);
  });
}
