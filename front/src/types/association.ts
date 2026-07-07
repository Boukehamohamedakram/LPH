export interface DomaineIntervention {
  id: number;
  name: string;
}
export interface Territoire {
  id: number;
  name: string;
}

export interface Association {
  id: number;
  nom: string;
  domaine_intervention: DomaineIntervention;
  lieu: string;
  description: string;
  fondee: string;
  pays_intervention: string;
  partenaire_depuis: string;
  recu_fiscal: boolean;
  discover_url?: string;
  territoires: Territoire[];
  site_url: string;
  logo : string; 
}
