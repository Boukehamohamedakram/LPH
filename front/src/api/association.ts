import type { Association, DomaineIntervention, Territoire } from "../types/association";
import client from './index';

const mockDomaines: DomaineIntervention[] = [
  { id: 1, name: "Aide sociale" },
  { id: 2, name: "Éducation" },
  { id: 3, name: "Santé" },
];

const mockTerritoires: Territoire[] = [
  { id: 1, name: "France" },
  { id: 2, name: "International" },
  { id: 3, name: "Europe" },
];

const mockAssociations: Association[] = [
  {
    id: 1,
    nom: "Association Lumière",
    domaine_intervention: mockDomaines[0],
    lieu: "Île-de-France",
    description: "Soutien aux familles et actions sociales locales.",
    fondee: "2012",
    pays_intervention: "France",
    partenaire_depuis: "2024",
    recu_fiscal: true,
    territoires: [mockTerritoires[0]],
    site_url: "https://example.com/lumiere",
    logo: "https://via.placeholder.com/150?text=Association+1",
  },
  {
    id: 2,
    nom: "Solidarité Ensemble",
    domaine_intervention: mockDomaines[1],
    lieu: "Lyon",
    description: "Projets éducatifs pour les jeunes et les familles.",
    fondee: "2015",
    pays_intervention: "France",
    partenaire_depuis: "2023",
    recu_fiscal: true,
    territoires: [mockTerritoires[0]],
    site_url: "https://example.com/solidarite",
    logo: "https://via.placeholder.com/150?text=Association+2",
  },
  {
    id: 3,
    nom: "Coeur Solidaire",
    domaine_intervention: mockDomaines[2],
    lieu: "Marseille",
    description: "Accompagnement sanitaire et prévention.",
    fondee: "2010",
    pays_intervention: "France",
    partenaire_depuis: "2022",
    recu_fiscal: false,
    territoires: [mockTerritoires[0]],
    site_url: "https://example.com/coeur",
    logo: "https://via.placeholder.com/150?text=Association+3",
  },
];

type GetAssociationsParams = {
  search?: string;
  domaines?: string;
  territoires?: string;
  recu_fiscal?: string;
};

export const getAssociations = async (params?: GetAssociationsParams): Promise<Association[]> => {
  try {
    const res = await client.get(`api/associations/`, { params });
    return Array.isArray(res.data) && res.data.length > 0 ? res.data : mockAssociations;
  } catch {
    return mockAssociations;
  }
};

export const getAssociationsPreviews = async (): Promise<Association[]> => {
  try {
    const res = await client.get(`api/associations/previews/`);
    return Array.isArray(res.data) && res.data.length > 0 ? res.data : mockAssociations;
  } catch {
    return mockAssociations;
  }
};

export const getDomainesIntervention = async (): Promise<DomaineIntervention[]> => {
  try {
    const res = await client.get(`api/associations/domaines-intervention/`);
    return Array.isArray(res.data) && res.data.length > 0 ? res.data : mockDomaines;
  } catch {
    return mockDomaines;
  }
};

export const getTerritoires = async (): Promise<Territoire[]> => {
  try {
    const res = await client.get(`api/associations/territoires/`);
    return Array.isArray(res.data) && res.data.length > 0 ? res.data : mockTerritoires;
  } catch {
    return mockTerritoires;
  }
};
