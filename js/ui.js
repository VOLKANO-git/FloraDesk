export const $ = (id) => document.getElementById(id);

const page = {
  references: $("kpi-references"),
  quantite: $("kpi-quantite"),
  valeur: $("kpi-valeur"),
  listeVide: $("liste-vide"),
  liste: $("liste-plantes"),
  meteo: $("meteo-resultat"),
};
const echap = (texte) =>
  String(texte).replace(/[<>&"]/g, (c) => `&#${c.charCodeAt(0)};`);
const CHAMPS = [
  "nom",
  "nomScientifique",
  "categorie",
  "exposition",
  "quantite",
  "prix",
  "image",
];

export function afficherKpis(plantes) {
  const somme = (calcul) => plantes.reduce((total, p) => total + calcul(p), 0);

  page.references.textContent = plantes.length;
  page.quantite.textContent = somme((p) => p.quantite);
  page.valeur.textContent = somme((p) => p.quantite * p.prix) + " DH";
}
export function afficherListe(liste, message) {
  page.listeVide.textContent = message;
  page.listeVide.hidden = liste.length > 0;
  page.liste.innerHTML = liste.map(carte).join("");
}

function carte(p) {
  const badge =
    p.quantite <= 5 ? '<span class="badge-critique">Stock critique</span>' : "";
  const image = p.image
    ? `<img src="${echap(p.image)}" alt="" width="120">`
    : "";

  return `
    <article class="plant-card">
      ${badge}
      ${image}
      <h3>${echap(p.nom)}</h3>
      <p class="latin">${echap(p.nomScientifique)}</p>
      <p>${echap(p.categorie)} · ${echap(p.exposition)}</p>
      <p>Quantité : ${p.quantite} · Prix : ${p.prix} DH</p>
      <div class="card-actions">
        <button class="btn" data-action="modifier" data-id="${p.id}">Modifier</button>
        <button class="btn btn-danger" data-action="supprimer" data-id="${p.id}">Supprimer</button>
      </div>
    </article>`;
}

export function afficherMeteo(m) {
  page.meteo.innerHTML = `
    <div class="meteo-card">
      <h3>${echap(m.ville)}</h3>
      <p>Température : ${m.temperature} °C · Humidité : ${m.humidite} % · Vent : ${m.vent} km/h</p>
      <p>Pluie : ${m.pluie} mm</p>
      <p class="conseil">${echap(m.conseil)}</p>
    </div>`;
}
export function afficherMeteoMessage(message) {
  page.meteo.innerHTML = `<p class="empty-state">${echap(message)}</p>`;
}
export function remplir(form, p) {
  CHAMPS.forEach((champ) => {
    form.elements[champ].value = p[champ];
  });
}
export function erreur(champ, message) {
  $(champ + "-erreur").textContent = message;
  $(champ).setAttribute("aria-invalid", message ? "true" : "false");
}
