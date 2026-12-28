// Trois petits comportements, sans dépendance. Le site reste entièrement
// utilisable sans JavaScript : le menu est alors déplié et la carte remplacée
// par un lien.

// Menu repliable sur petit écran.
const bouton = document.querySelector(".menu-bouton");
const menu = document.getElementById("menu");

function basculerMenu(ouvert) {
  bouton.setAttribute("aria-expanded", String(ouvert));
  menu.classList.toggle("menu--ouvert", ouvert);
}

if (bouton && menu) {
  bouton.addEventListener("click", () => basculerMenu(bouton.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (evenement) => {
    if (evenement.key === "Escape" && bouton.getAttribute("aria-expanded") === "true") {
      basculerMenu(false);
      bouton.focus();
    }
  });
}

// Carte Google Maps : chargée seulement quand on la demande.
for (const declencheur of document.querySelectorAll("[data-carte]")) {
  declencheur.addEventListener("click", () => {
    const cadre = document.createElement("iframe");
    cadre.src = declencheur.dataset.carte;
    cadre.title = "Carte Google Maps du studio";
    cadre.loading = "lazy";
    cadre.referrerPolicy = "no-referrer-when-downgrade";
    cadre.allowFullscreen = true;
    declencheur.replaceWith(cadre);
  });
}
