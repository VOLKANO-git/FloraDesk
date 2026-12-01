export let plantes = [];

export async function chargerPlantes() {
  const res = await fetch('data/plants.json');
  plantes = await res.json();
}

export function trouver(id) {
  return plantes.find((p) => p.id === id);
}

export function ajouter(p) {
  plantes.push({ id: crypto.randomUUID(), ...p });
}

export function modifier(id, p) {
  plantes = plantes.map((x) => (x.id === id ? { ...p, id } : x));
}

export function supprimer(id) {
  plantes = plantes.filter((x) => x.id !== id);
}
 