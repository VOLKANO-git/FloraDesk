export let plantes = [];

export async function chargerPlantes() {
  const res = await fetch("data/plants.json");
  const json = await res.json();
  plantes = json.plants.map((p) => ({
    id: p.id,
    nom: p.name,
    nomScientifique: p.scientificName,
    categorie: p.category,
    exposition: p.exposition,
    quantite: p.quantity,
    prix: p.price,
    image: p.image,
  }));
}

export function trouver(id) {
  return plantes.find((p) => p.id === id);
}
export function ajouter(p) {
  plantes.push({ id: crypto.randomUUID(), ...p });
}
export function modifier(id, p) {
  plantes = plantes.map((x) => (x.id === id ? { ...x, ...p, id } : x));
}
export function supprimer(id) {
  plantes = plantes.filter((x) => x.id !== id);
}

const regles = {
  nom: [/^[A-Za-zÀ-ÿ' -]{2,40}$/, "Entre 2 et 40 lettres."],
  nomScientifique: [
    /^([A-Z][a-z]+( [a-z-]+)*)?$/,
    "Format : Genre espèce (ex. Mentha spicata).",
  ],
  quantite: [/^\d{1,4}$/, "Nombre entier, de 0 à 9999."],
  prix: [/^\d+(\.\d{1,2})?$/, "Prix en DH (ex. 15 ou 15.50)."],
  image: [/^(https:\/\/\S+)?$/, "Lien https complet, ou laisser vide."],
};

export function valider(champ, valeur) {
  const [regex, message] = regles[champ] || [/.*/, ""];
  return regex.test(valeur.trim()) ? "" : message;
}

