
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

// ELEMENTS DU CARNET PERSONNEL
// On les déclare AVANT l'affichage des pages.

const boutonCarnet = document.getElementById("bouton-carnet");
const carnetPanneau = document.getElementById("carnet-panneau");
const fermerCarnet = document.getElementById("fermer-carnet");
const annotationPage = document.getElementById("annotation-page");
const supprimerAnnotation = document.getElementById("supprimer-annotation");
const carnetSauvegarde = document.getElementById("carnet-sauvegarde");

// RÉCUPÉRER LES ANNOTATIONS ENREGISTRÉES

let annotations = JSON.parse(
  localStorage.getItem("annotationsGrimoire") || "{}"
);

// AFFICHER L'ANNOTATION DE LA DOUBLE-PAGE ACTUELLE

function afficherAnnotation() {
  if (annotationPage) {
    annotationPage.value = annotations[pageActuelle] || "";
  }
}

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

// OUVRIR LE LIVRE

boutonOuvrir.addEventListener("click", function() {
  livre.classList.add("ouvert");
  boutonOuvrir.style.display = "none";
});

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

  const pageAnimee = direction === 1 ? pageDroite : pageGauche;

  const classeAnimation = direction === 1
    ? "page-qui-tourne"
    : "page-qui-tourne-retour";

  pageAnimee.classList.remove(
    "page-qui-tourne",
    "page-qui-tourne-retour"
  );

  void pageAnimee.offsetWidth;

  pageAnimee.classList.add(classeAnimation);

  setTimeout(function() {

    pageAnimee.classList.remove(classeAnimation);

    pageActuelle = nouvellePage;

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

// MARQUE-PAGE

const boutonMarquePage = document.getElementById("bouton-marque-page");

if (boutonMarquePage) {
  boutonMarquePage.addEventListener("click", function() {
    const visible = boutonMarquePage.classList.toggle("visible");

    boutonMarquePage.setAttribute("aria-expanded", visible);
  });
}

// CARNET PERSONNEL

if (boutonCarnet && carnetPanneau) {

  // OUVRIR LE CARNET

  boutonCarnet.addEventListener("click", function() {
    carnetPanneau.classList.add("ouvert");
    carnetPanneau.setAttribute("aria-hidden", "false");
    afficherAnnotation();
  });

  // FERMER LE CARNET

  if (fermerCarnet) {
    fermerCarnet.addEventListener("click", function() {
      carnetPanneau.classList.remove("ouvert");
      carnetPanneau.setAttribute("aria-hidden", "true");
    });
  }

  // ENREGISTRER AUTOMATIQUEMENT LES MODIFICATIONS

  if (annotationPage) {
    annotationPage.addEventListener("input", function() {
      annotations[pageActuelle] = annotationPage.value;

      localStorage.setItem(
        "annotationsGrimoire",
        JSON.stringify(annotations)
      );

      if (carnetSauvegarde) {
        carnetSauvegarde.textContent = "Annotation sauvegardée !";
      }
    });
  }

  // SUPPRIMER L'ANNOTATION

  if (supprimerAnnotation) {
    supprimerAnnotation.addEventListener("click", function() {
      delete annotations[pageActuelle];

      localStorage.setItem(
        "annotationsGrimoire",
        JSON.stringify(annotations)
      );

      if (annotationPage) {
        annotationPage.value = "";
      }

      if (carnetSauvegarde) {
        carnetSauvegarde.textContent = "Annotation effacée.";
      }
    });
  }
}

// AFFICHAGE INITIAL

afficherPages();
