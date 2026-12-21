/**
 * Ce que seule l'équipe Nanvo peut dire. Remplacer chaque `null` par le texte.
 * Tant qu'il en reste un, le site refuse d'être fabriqué avec ADRESSE_SITE.
 */
export const responsable: Record<string, string | null> = {
  societe: null,
  rccm: null,
  adresse: null,
  email: null,
  hebergeur: null,
  ageMinimum: null,
  dureeHistorique: null,
  dureePieces: null,
  delaiReponse: null,
};

const manquants = Object.keys(responsable).filter((nom) => !responsable[nom]);
if (import.meta.env.SITE && manquants.length) {
  throw new Error(`À compléter dans src/donnees/responsable.ts avant de publier : ${manquants.join(", ")}`);
}

export const misAJour = "21 décembre 2026";
