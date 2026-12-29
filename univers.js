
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

const pageSauvegardee = localStorage.getItem("pageGrimoire");

let pageActuelle =
  pageSauvegardee !== null &&
  Number.isInteger(Number(pageSauvegardee)) &&
  Number(pageSauvegardee) >= 0 &&
  Number(pageSauvegardee) < chapitres.length
    ? Number(pageSauvegardee)
    : 0;

// OUVRIR LE LIVRE

boutonOuvrir.addEventListener("click", function() {
  livre.classList.add("ouvert");
  boutonOuvrir.style.display = "none";
});

// AFFICHER LES PAGES

function afficherPages() {
  pageGauche.innerHTML = chapitres[pageActuelle].gauche;
  pageDroite.innerHTML = chapitres[pageActuelle].droite;
if (carnetPanneau && carnetPanneau.classList.contains("ouvert")) {
  afficherAnnotation();
}
  boutonPrecedent.style.visibility =
    pageActuelle === 0 ? "hidden" : "visible";

  boutonSuivant.style.visibility =
    pageActuelle === chapitres.length - 1 ? "hidden" : "visible";
}

// ANIMATION DE TOURNAGE DES PAGES

let animationEnCours = false;

function changerPage(direction) {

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

    // SAUVEGARDER LA DERNIÈRE PAGE LUE

    localStorage.setItem("pageGrimoire", pageActuelle);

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

// AFFICHAGE INITIAL

afficherPages();

// MARQUE-PAGE

const boutonMarquePage = document.getElementById("bouton-marque-page");

if (boutonMarquePage) {
  boutonMarquePage.addEventListener("click", function() {
    const visible = boutonMarquePage.classList.toggle("visible");

    boutonMarquePage.setAttribute("aria-expanded", visible);
  });
}
// CARNET PERSONNEL

const boutonCarnet = document.getElementById("bouton-carnet");
const carnetPanneau = document.getElementById("carnet-panneau");
const fermerCarnet = document.getElementById("fermer-carnet");
const annotationPage = document.getElementById("annotation-page");
const supprimerAnnotation = document.getElementById("supprimer-annotation");
const carnetSauvegarde = document.getElementById("carnet-sauvegarde");

// Récupérer les annotations enregistrées

let annotations = JSON.parse(
  localStorage.getItem("annotationsGrimoire") || "{}"
);

// Afficher l'annotation de la double-page actuelle

function afficherAnnotation() {
  annotationPage.value = annotations[pageActuelle] || "";
}

// Ouvrir le carnet

boutonCarnet.addEventListener("click", function() {
  carnetPanneau.classList.add("ouvert");
  carnetPanneau.setAttribute("aria-hidden", "false");
  afficherAnnotation();
});

// Fermer le carnet

fermerCarnet.addEventListener("click", function() {
  carnetPanneau.classList.remove("ouvert");
  carnetPanneau.setAttribute("aria-hidden", "true");
});

// Enregistrer automatiquement les modifications

annotationPage.addEventListener("input", function() {
  annotations[pageActuelle] = annotationPage.value;

  localStorage.setItem(
    "annotationsGrimoire",
    JSON.stringify(annotations)
  );

  carnetSauvegarde.textContent = "Annotation sauvegardée !";
});

// Supprimer l'annotation de la page actuelle

supprimerAnnotation.addEventListener("click", function() {
  delete annotations[pageActuelle];

  localStorage.setItem(
    "annotationsGrimoire",
    JSON.stringify(annotations)
  );

  annotationPage.value = "";
  carnetSauvegarde.textContent = "Annotation effacée.";
});
