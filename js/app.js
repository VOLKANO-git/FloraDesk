import {
  chargerPlantes,
  plantes,
  ajouter,
  modifier,
  supprimer,
  trouver,
  valider,
} from "./data.js";
import { meteoVille } from "./api.js";
import {
  $,
  afficherKpis,
  afficherListe,
  afficherMeteo,
  afficherMeteoMessage,
  erreur,
  remplir,
} from "./ui.js";

const form = $("form-plante");
const CHAMPS = ["nom", "nomScientifique", "quantite", "prix", "image"];
const filtres = { recherche: "", categorie: "", tri: "nom-az" };
const tris = {
  "nom-az": (a, b) => a.nom.localeCompare(b.nom, "fr"),
  "nom-za": (a, b) => b.nom.localeCompare(a.nom, "fr"),
  "prix-asc": (a, b) => a.prix - b.prix,
  "prix-desc": (a, b) => b.prix - a.prix,
  "quantite-asc": (a, b) => a.quantite - b.quantite,
  "quantite-desc": (a, b) => b.quantite - a.quantite,
};
let idEnEdition = null;

function rafraichir() {
  afficherKpis(plantes);

  const mot = filtres.recherche.trim().toLowerCase();
  const liste = plantes
    .filter((p) => !filtres.categorie || p.categorie === filtres.categorie)
    .filter((p) =>
      (p.nom + " " + p.nomScientifique).toLowerCase().includes(mot),
    )
    .sort(tris[filtres.tri]);

  const message = plantes.length
    ? "Aucun résultat pour cette recherche."
    : "Aucune plante dans l'inventaire.";
  afficherListe(liste, message);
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

  const erreurs = CHAMPS.filter((c) => {
    const message = valider(c, v[c]);
    erreur(c, message);
    return message;
  });
  if (erreurs.length > 0) return;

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
  } else if (confirm(`Supprimer « ${p.nom} » ?`)) {
    if (idEnEdition === p.id) reset();
    supprimer(p.id);
    rafraichir();
  }
});

const changerFiltre = (cle) => (e) => {
  filtres[cle] = e.target.value;
  rafraichir();
};
$("recherche").addEventListener("input", changerFiltre("recherche"));
$("filtre-categorie").addEventListener("change", changerFiltre("categorie"));
$("tri").addEventListener("change", changerFiltre("tri"));

$("form-meteo").addEventListener("submit", async (e) => {
  e.preventDefault();
  const ville = $("ville").value.trim();
  if (!ville) return afficherMeteoMessage("Saisissez le nom d'une ville.");

  afficherMeteoMessage("Chargement…");
  try {
    afficherMeteo(await meteoVille(ville));
  } catch (err) {
    afficherMeteoMessage(err.message);
  }
});

chargerPlantes()
  .then(rafraichir)
  .catch(() => {
    $("liste-plantes").innerHTML =
      '<p class="empty-state">Impossible de charger les plantes. Lancez npx serve.</p>';
  });
