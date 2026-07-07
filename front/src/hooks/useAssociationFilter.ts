import { useState, useEffect } from "react";
import type { Association } from "../types/association";

export function useAssociationFilter(associations: Association[], itemsPerPage: number) {
  const [search, setSearch] = useState("");
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [recuFiscalOnly, setRecuFiscalOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = associations.filter(a => {
    const matchSearch =
      a.nom.toLowerCase().includes(search.toLowerCase()) ||
      a.domaine_intervention.name.toLowerCase().includes(search.toLowerCase());
    const matchDomain = selectedDomains.length === 0 || selectedDomains.includes(a.domaine_intervention.name);
    const matchLocation = selectedLocations.length === 0 || a.territoires.some(t => selectedLocations.includes(t.name));
    const matchRecu = !recuFiscalOnly || a.recu_fiscal;
    return matchSearch && matchDomain && matchLocation && matchRecu;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  useEffect(() => { setCurrentPage(1); }, [search, selectedDomains, selectedLocations, recuFiscalOnly]);

  const toggleSelection = (value: string, selected: string[], setSelected: (arr: string[]) => void) => {
    if (selected.includes(value)) setSelected(selected.filter(v => v !== value));
    else setSelected([...selected, value]);
  };

  return {
    search, setSearch,
    selectedDomains, setSelectedDomains,
    selectedLocations, setSelectedLocations,
    recuFiscalOnly, setRecuFiscalOnly,
    currentPage, setCurrentPage,
    filtered, paginated, totalPages, toggleSelection
  };
}