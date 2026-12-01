export let plantes = [];

export async function chargerPlantes() {
  const res = await fetch('data/plants.json');
  plantes = await res.json();
}

