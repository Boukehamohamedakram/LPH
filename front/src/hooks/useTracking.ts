import { useRef } from "react";
import client from "../api/index";

type TrackMeta = Record<string, string | number | boolean | null>;

function makeTracker(endpoint: string) {
  return function useTracker() {
    const hasSent = useRef(false);

    return (meta?: TrackMeta) => {
      if (hasSent.current) return;
      hasSent.current = true;

      client
        .post(endpoint, { meta: meta ?? {} })
        .catch((err) => console.error(`[tracking] Erreur ${endpoint} :`, err));
    };
  };
}

/** Bouton "Verser ma Zakat" affiché dans Result après le calcul. */
export const useTrackVoirAssociationsResult = makeTracker("api/historique/verser-apres-calcul");

/** Bouton "Visiter le site" d'une association. */
export const useTrackVisiteSiteAssociation = makeTracker("api/historique/visiter-site-association");

/** Bouton "Calculer ma Zakat" sur la homepage. */
export const useTrackCalculerZakatHomepage = makeTracker("api/historique/calculer-zakat");

/** Bouton "Voir les associations partenaires" sur la homepage. */
export const useTrackVoirPartenairesHomepage = makeTracker("api/historique/consulter-associations");