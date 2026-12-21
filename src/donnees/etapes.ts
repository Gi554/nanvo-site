import objectif from "../images/ecrans/coffre.webp";
import poser from "../images/ecrans/poser.webp";
import tontine from "../images/ecrans/tontine.webp";

/** Ce que fait l'application. La couleur « fond » est celle de la charte. */
export const etapes = [
  {
    fond: "mais",
    titre: "Posez votre pièce du jour.",
    texte:
      "Choisissez un montant, puis confirmez sur votre téléphone. Ça marche avec MTN Mobile Money, Moov Money et Celtiis Cash. Les jours sans, vous ne posez rien.",
    ecran: poser,
    description: "Écran Poser ma pièce, avec les montants de 100 à 5 000 FCFA.",
  },
  {
    fond: "ciel",
    titre: "Donnez un but à vos pièces.",
    texte:
      "L’école, une moto, une fête. Vous voyez ce qu’il reste à poser. Et si la tentation est forte, le coffre-fort garde l’argent fermé jusqu’à la date que vous choisissez.",
    ecran: objectif,
    description: "Écran d’un objectif : 160 000 FCFA mis de côté pour une moto.",
  },
  {
    fond: "palme",
    titre: "Une tontine où tout le monde voit clair.",
    texte:
      "Qui a payé, combien il y a dans la cagnotte, à qui c’est le tour. Chacun suit la ronde sur son téléphone, et reçoit la cagnotte sur son compte Mobile Money.",
    ecran: tontine,
    description: "Écran d’une tontine : c’est votre tour de recevoir la cagnotte.",
  },
];
