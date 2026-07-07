import { useEffect, useRef, useState } from "react";
import AssociationCard from "../ui/AssociationCard";
import MagnifyerIcon from "../../assets/icons/magnifyer.svg";
import FilterDropdown from "../ui/FilterDropdown";
import Pagination from "../layout/Pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";

import type { Association, DomaineIntervention, Territoire } from "../../types/association";
import { getAssociations, getDomainesIntervention, getTerritoires } from "../../api/association";

interface AssociationsProps {
    title: string;
    subtitle: string;
}

export default function AssociationRecherche({
    title, subtitle,
}: AssociationsProps) {

  const topRef = useRef<HTMLDivElement>(null);
  const domainRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);
  const [openDomain, setOpenDomain] = useState(false);
  const [openLocation, setOpenLocation] = useState(false);

  const [associations, setAssociations] = useState<Association[]>([]);
  const [domaines, setDomaines] = useState<DomaineIntervention[]>([]);
  const [territoires, setTerritoires] = useState<Territoire[]>([]);
  const [search, setSearch] = useState("");
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [recuFiscalOnly, setRecuFiscalOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"none" | "recu_fiscal" | "domaine">("none");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const activeFilters = [
    ...(search ? [`Recherche: "${search}"`] : []),
    ...selectedDomains.map((value) => `Domaine: ${value}`),
    ...selectedLocations.map((value) => `Lieu: ${value}`),
    ...(recuFiscalOnly ? ["Reçu fiscal"] : []),
    ...(sortBy === "recu_fiscal" ? ["Trié par reçu fiscal"] : []),
    ...(sortBy === "domaine" ? ["Trié par domaine"] : []),
  ];

  useEffect(() => {
    const loadAssociations = async () => {
      const params: Record<string, string> = {};
      if (search) params.search = search;
      if (selectedDomains.length) params.domaines = selectedDomains.join(",");
      if (selectedLocations.length) params.territoires = selectedLocations.join(",");
      if (recuFiscalOnly) params.recu_fiscal = "true";

      setIsLoading(true);
      try {
        const results = await getAssociations(params);
        setAssociations(results);
      } finally {
        setIsLoading(false);
      }
    };

    loadAssociations();
  }, [search, selectedDomains, selectedLocations, recuFiscalOnly]);

  useEffect(() => { getDomainesIntervention().then(setDomaines); }, []);
  useEffect(() => { getTerritoires().then(setTerritoires); }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedDomains, selectedLocations, recuFiscalOnly]);

  const sortedAssociations = [...associations].sort((a, b) => {
    if (sortBy === "recu_fiscal") {
      return Number(b.recu_fiscal) - Number(a.recu_fiscal);
    }
    if (sortBy === "domaine") {
      return a.domaine_intervention.name.localeCompare(b.domaine_intervention.name, "fr");
    }
    return 0;
  });

  const itemsPerPage = 2;
  const totalPages = Math.max(1, Math.ceil(sortedAssociations.length / itemsPerPage));
  const paginated = sortedAssociations.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const toggleSelection = (value: string, selected: string[], setSelected: (arr: string[]) => void) => {
    if (selected.includes(value)) setSelected(selected.filter(v => v !== value));
    else setSelected([...selected, value]);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (domainRef.current && !domainRef.current.contains(e.target as Node)) setOpenDomain(false);
      if (locationRef.current && !locationRef.current.contains(e.target as Node)) setOpenLocation(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    if (topRef.current) {
      const top = topRef.current.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section className="section-soft-bg py-10 md:px-14 font-sans">
      <div ref={topRef}  className="max-w-7xl md:px-8">

        <div className="text-center mb-8">
          {title ? (
            <h2 className="text-3xl md:text-3xl font-bold text-[#36394E] mb-6 leading-tight">
              {title}
            </h2>
          ) : null}
          <p className="md:text-lg font-semibold text-[#0B8964] max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="space-y-4 mx-4">

          {/* Barre de recherche */}
          <div
            className="flex items-center gap-2 bg-[#F5F5F5] rounded-lg px-3 py-2.5 border-2 border-transparent focus-within:border-[#E0E0E0] transition cursor-text"
            onClick={(e) => (e.currentTarget.querySelector("input") as HTMLInputElement)?.focus()}
          >
            <img src={MagnifyerIcon} alt="Rechercher" className="w-4 h-4 flex-shrink-0 opacity-40" />
            <input
              type="text"
              placeholder="Rechercher une association..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-sm bg-transparent text-[#36394E] placeholder-gray-400 focus:outline-none"
            />
          </div>

          {/* Filtres */}
          <div className="flex gap-2 flex-wrap items-center">
            <FilterDropdown
              ref={domainRef}
              label="Domaines d'intervention"
              options={domaines.map(d => d.name)}
              selected={selectedDomains}
              open={openDomain}
              setOpen={setOpenDomain}
              toggleSelection={(value) => toggleSelection(value, selectedDomains, setSelectedDomains)}
              clear={() => setSelectedDomains([])}
            />
            <FilterDropdown
              ref={locationRef}
              label="Lieux d'intervention"
              options={territoires.map(t => t.name)}
              selected={selectedLocations}
              open={openLocation}
              setOpen={setOpenLocation}
              toggleSelection={(value) => toggleSelection(value, selectedLocations, setSelectedLocations)}
              clear={() => setSelectedLocations([])}
            />
            <button
              className={`px-4 py-2 rounded-full border cursor-pointer text-sm font-medium transition ${
                recuFiscalOnly
                  ? "bg-[#0DA781] text-white border-[#0DA781]"
                  : "bg-[#F5F5F5] text-[#36394E] border-[#F5F5F5] hover:border-gray-300"
              }`}
              onClick={() => setRecuFiscalOnly(!recuFiscalOnly)}
            >
              Reçu fiscal
            </button>
          </div>

          <div className="flex flex-wrap gap-2 items-center text-sm text-[#4B5563]">
            <span className="font-semibold">Trier par :</span>
            <button
              type="button"
              className={`rounded-full px-4 py-2 border text-xs font-semibold transition ${
                sortBy === "none"
                  ? "bg-[#0DA781] text-white border-[#0DA781]"
                  : "bg-[#F5F5F5] text-[#36394E] border-gray-200 hover:bg-[#ECFDF4]"
              }`}
              onClick={() => setSortBy("none")}
            >
              Aucun
            </button>
            <button
              type="button"
              className={`rounded-full px-4 py-2 border text-xs font-semibold transition ${
                sortBy === "recu_fiscal"
                  ? "bg-[#0DA781] text-white border-[#0DA781]"
                  : "bg-[#F5F5F5] text-[#36394E] border-gray-200 hover:bg-[#ECFDF4]"
              }`}
              onClick={() => setSortBy("recu_fiscal")}
            >
              Reçu fiscal
            </button>
            <button
              type="button"
              className={`rounded-full px-4 py-2 border text-xs font-semibold transition ${
                sortBy === "domaine"
                  ? "bg-[#0DA781] text-white border-[#0DA781]"
                  : "bg-[#F5F5F5] text-[#36394E] border-gray-200 hover:bg-[#ECFDF4]"
              }`}
              onClick={() => setSortBy("domaine")}
            >
              Domaine
            </button>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-[#4B5563]">
              {associations.length} association{associations.length > 1 ? "s" : ""} trouvée{associations.length > 1 ? "s" : ""}
              {activeFilters.length > 0 && (
                <span className="block mt-2 text-[#0B8964] font-semibold">
                  Filtres actifs : {activeFilters.join(" • ")}
                </span>
              )}
            </div>
            {activeFilters.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedDomains([]);
                  setSelectedLocations([]);
                  setRecuFiscalOnly(false);
                }}
                className="inline-flex items-center rounded-full border border-[#0DA781] bg-white px-4 py-2 text-xs font-semibold text-[#0B8964] transition hover:bg-[#ECFDF4]"
              >
                Réinitialiser les filtres
              </button>
            )}
          </div>

          {/* ── Desktop ── */}
          <div className="hidden md:block">
            {isLoading ? (
              <div className="h-[400px] flex items-center justify-center text-[#36394E] font-semibold">
                Chargement des associations...
              </div>
            ) : paginated.length === 0 ? (
              <div className="h-[400px] flex flex-col items-center justify-center text-center gap-2">
                <p className="text-[#36394E] font-semibold">Aucune association trouvée</p>
                <p className="text-sm text-gray-400">Essayez de modifier vos filtres ou votre recherche</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {paginated.map((asso) => (
                  <AssociationCard key={asso.id} asso={asso} />
                ))}
              </div>
            )}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                goToPage={goToPage}
              />
            )}
          </div>

          {/* ── Mobile ── */}
          <div className="md:hidden">
            {isLoading ? (
              <div className="h-[300px] flex items-center justify-center text-[#36394E] font-semibold">
                Chargement des associations...
              </div>
            ) : associations.length === 0 ? (
              <div className="h-[300px] flex flex-col items-center justify-center text-center gap-2">
                <p className="text-[#36394E] font-semibold">Aucune association trouvée</p>
                <p className="text-sm text-gray-400">Essayez de modifier vos filtres ou votre recherche</p>
              </div>
            ) : (
              <Swiper
                pagination={{ clickable: true }}
                spaceBetween={16}
                slidesPerView={1.1}
                centeredSlides
                autoHeight
                className="pb-8"
              >
                {associations.map((asso) => (
                  <SwiperSlide key={asso.id}>
                    <AssociationCard asso={asso} />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}