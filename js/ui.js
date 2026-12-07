export const $ = (id) => document.getElementById(id);

const echap = (t) =>
  String(t).replace(/[<>&"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function afficherKpis(plantes) {
  const somme = (f) => plantes.reduce((total, p) => total + f(p), 0);
  $("kpi-references").textContent = plantes.length;
  $("kpi-quantite").textContent = somme((p) => p.quantite);
  $("kpi-valeur ").textContent = somme((p) => p.quantite * p.prix) + " DH";
}
export function afficherListe(liste, message) {
  $("liste-vide").textContent = message;
  $("liste-vide").hidden = liste.length > 0;
  $("liste-plantes").innerHTML = liste.map(carte).join("");
}

function carte(p) {
  const badge =
    p.quantite <= 5 ? '<span class="badge-critique">Stock critique</span>' : "";
  const image = p.image
    ? `<img src="${echap(p.image)}" alt="" width="120">`
    : "";
  return `
    <article class="plant-card">
      ${badge}${image}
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
  $("meteo-resultat").innerHTML = `
    <div class="meteo-card">
      <h3>${echap(m.ville)}</h3>
      <p>Température : ${m.temperature} °C · Humidité : ${m.humidite} % · Vent : ${m.vent} km/h</p>
      <p>Pluie : ${m.pluie} mm</p>
      <p class="conseil">${echap(m.conseil)}</p>
    </div>`;
}
export function afficherMeteoMessage(message) {
  $("meteo-resultat").innerHTML =
    `<p class="empty-state">${echap(message)}</p>`;
}
export function remplir(form, p) {
  [
    "nom",
    "nomScientifique",
    "categorie",
    "exposition",
    "quantite",
    "prix",
    "image",
  ].forEach((c) => {
    form.elements[c].value = p[c];
  });
}
export function erreur(champ, message) {
  $(champ + "-erreur").textContent = message;
  $(champ).setAttribute("aria-invalid", message ? "true" : "false");
}
