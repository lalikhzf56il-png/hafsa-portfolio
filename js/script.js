console.log("script chargé");

const body = document.querySelector("body");
const boutonSombre = document.querySelector(".btn-sombre");

console.log(body, boutonSombre);

function basculer() {
  if (!body || !boutonSombre) {
    return;
  }

  body.classList.toggle("sombre");

  if (body.classList.contains("sombre")) {
    boutonSombre.textContent = "Mode clair";
  } else {
    boutonSombre.textContent = "Mode sombre";
  }
}

if (boutonSombre) {
  boutonSombre.addEventListener("click", basculer);
}


const projets = ["Projet 1", "Projet 2", "Projet 3"];
const titreProjets = document.querySelector("#titre-projets");

if (titreProjets) {
  titreProjets.textContent = `Mes projets (${projets.length})`;
}


function saluer(prenom) {
  const heure = new Date().getHours();
  if (heure < 12) {
    return `Bonjour ${prenom}`;
  }
  if (heure < 18) {
    return `Bon après-midi ${prenom}`;
  }
  return `Bonsoir ${prenom}`;
}

console.log(saluer("Hafsa"));