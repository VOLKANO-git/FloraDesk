async function getJson(url) {
  let res;
  try {
    res = await fetch(url);
  } catch {
    throw new Error("Pas de connexion : vérifiez internet.");
  }
  if (!res.ok) {
    throw new Error(`Erreur du service météo (${res.status}).`);
  }
  return res.json();
}

function conseil(temperature, pluie) {
  if (pluie >= 5) return "Inutile d'arroser : il pleut.";
  if (temperature >= 30) return "Arroser matin et soir : il fait très chaud.";
  return "Arrosage normal.";
}

export async function meteoVille(ville) {
  const geo = await getJson(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr`,
  );
  if (!geo.results) {
    throw new Error(`Ville introuvable : ${ville}`);
  }
  const { latitude, longitude, name, country } = geo.results[0];
  const data = await getJson(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
      "&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&timezone=auto",
  );
  const actuel = data.current;

  return {
    ville: `${name}, ${country}`,
    temperature: actuel.temperature_2m,
    humidite: actuel.relative_humidity_2m,
    pluie: actuel.precipitation,
    vent: actuel.wind_speed_10m,
    conseil: conseil(actuel.temperature_2m, actuel.precipitation),
  };
}
