import {
  chargerPlantes,
  plantes,
  ajouter,
  modifier,
  supprimer,
  trouver,
  valider,
} from "./data.js";
import { $, afficher, erreur, remplir } from "./ui.js";

const form = $("form-plante");
const CHAMPS = ["nom", "nomScientifique", "quantite", "prix", "image"];
let idEnEdition = null;

function rafraichir() {
  afficher(plantes);
}

function reset() {
  idEnEdition = null;
  form.reset();
  CHAMPS.forEach((c) => erreur(c, ""));
  $("titre-ajouter").textContent = "Ajouter une plante";
  $("btn-submit").textContent = "Ajouter à l'inventaire";
  $("btn-annuler").hidden = true;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = Object.fromEntries(new FormData(form));

  let ok = true;
  CHAMPS.forEach((c) => {
    const message = valider(c, v[c]);
    erreur(c, message);
    if (message) ok = false;
  });
  if (!ok) return;

  const p = {
    nom: v.nom.trim(),
    nomScientifique: v.nomScientifique.trim(),
    categorie: v.categorie,
    exposition: v.exposition,
    quantite: Number(v.quantite),
    prix: Number(v.prix),
    image: v.image.trim(),
  };

  if (idEnEdition) {
    modifier(idEnEdition, p);
  } else {
    ajouter(p);
  }
  reset();
  rafraichir();
});

form.addEventListener("input", (e) => {
  const champ = e.target.name;
  if (CHAMPS.includes(champ)) erreur(champ, valider(champ, e.target.value));
});

$("btn-annuler").addEventListener("click", reset);

$("liste-plantes").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const p = trouver(btn.dataset.id);

  if (btn.dataset.action === "modifier") {
    idEnEdition = p.id;
    remplir(form, p);
    $("titre-ajouter").textContent = "Modifier la plante";
    $("btn-submit").textContent = "Enregistrer les modifications";
    $("btn-annuler").hidden = false;
    $("nom").focus();
  }

  if (
    btn.dataset.action === "supprimer" &&
    confirm(`Supprimer « ${p.nom} » ?`)
  ) {
    if (idEnEdition === p.id) reset();
    supprimer(p.id);
    rafraichir();
  }
});

// Démarrage
chargerPlantes()
  .then(rafraichir)
  .catch(() => {
    $("liste-plantes").innerHTML =
      '<p class="empty-state">Impossible de charger les plantes. Lancez le projet avec npx serve.</p>';
  });
