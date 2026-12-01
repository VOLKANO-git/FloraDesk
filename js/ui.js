export const $ = (id) => document.getElementById(id);

const echap = (t) =>
  String(t).replace(/[<>&"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function afficher(liste) {
  $("kpi-references").textContent = liste.length;
  $("kpi-quantite").textContent = liste.reduce((s, p) => s + p.quantite, 0);
  $("kpi-valeur").textContent =
    liste.reduce((s, p) => s + p.quantite * p.prix, 0) + " DH";

  $("liste-vide").hidden = liste.length > 0;
  $("liste-plantes").innerHTML = liste.map(carte).join("");
}

function carte(p) {
  return `
    <article class="plant-card">w
      ${p.quantite <= 5 ? '<span class="badge-critique">Stock critique</span>' : ""}
      ${p.image ? `<img src="${echap(p.image)}" alt="" width="120">` : ""}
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
export function remplir(form, p) {
  for (const champ of [
    "nom",
    "nomScientifique",
    "categorie",
    "exposition",
    "quantite",
    "prix",
    "image",
  ]) {
    form.elements[champ].value = p[champ];
  }
}
export function erreur(champ, message) {
  $(champ + "-erreur").textContent = message;
  $(champ).setAttribute("aria-invalid", message ? "true" : "false");
}
