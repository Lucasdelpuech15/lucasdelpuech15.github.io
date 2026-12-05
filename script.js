function afficherDetail(id, bouton) {
    const detail = document.getElementById(id);
    const estOuvert = detail.classList.toggle("active");

    bouton.textContent = estOuvert ? "Masquer" : "Voir le détail";
    bouton.setAttribute("aria-expanded", estOuvert);
    }

    // Fenêtre de détail des expériences
    const fenetre = document.getElementById("fenetre-experience");

    document.querySelectorAll(".experience-card").forEach(function (carte) {
    carte.querySelector(".experience-ouvrir").addEventListener("click", function () {
    const detail = carte.querySelector(".experience-detail");

    document.getElementById("fenetre-date").textContent = carte.querySelector(".experience-date").textContent;
    document.getElementById("fenetre-titre").textContent = carte.querySelector("h3").textContent;
    document.getElementById("fenetre-texte").replaceChildren(detail.content.cloneNode(true));

    fenetre.showModal();
    });
    });

    // Fermeture avec la croix
    document.getElementById("fenetre-fermer").addEventListener("click", function () {
        fenetre.close();
    });

    // Fermeture en cliquant en dehors de la fenêtre (la touche Échap marche aussi)
    fenetre.addEventListener("click", function (evenement) {
        if (evenement.target === fenetre) {
            fenetre.close();
        }
});