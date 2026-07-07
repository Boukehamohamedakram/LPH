import { useEffect, useRef } from "react";
import MagnifyerIcon from "../../assets/icons/magnifyer.svg";
import type { WPCategory } from "../../hooks/useWP";

interface BlogSidebarProps {
  categories: WPCategory[];
  totalCount: number;
  categoriesLoading?: boolean;
  search: string;
  onSearch: (value: string) => void;
  selectedSlug: string | null;
  onCategory: (slug: string | null) => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function SideBarCategory({
  categories,
  totalCount,
  categoriesLoading,
  search,
  onSearch,
  selectedSlug,
  onCategory,
  mobileOpen = false,
  onMobileClose,
}: BlogSidebarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (mobileOpen) setTimeout(() => inputRef.current?.focus(), 150);
  }, [mobileOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onMobileClose?.();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onMobileClose]);

  const content = (
    <div className="space-y-6 mr-6">
      <div className="flex items-center gap-2 bg-[#F5F5F5] rounded-lg px-3 py-2.5 border-2 border-transparent  cursor-text">
        <img
          src={MagnifyerIcon}
          alt="Rechercher"
          className="w-4 h-4 flex-shrink-0 opacity-40"
        />
        <input
          ref={inputRef}
          type="text"
          placeholder="Rechercher un article…"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full text-sm bg-transparent text-[#36394E] placeholder-gray-400 focus:outline-none"
        />
        {search && (
          <button
            onClick={() => onSearch("")}
            className="text-gray-400 cursor-pointer hover:text-gray-600 text-lg leading-none flex-shrink-0 transition"
            aria-label="Effacer la recherche"
          >
            x
          </button>
        )}
      </div>

      <div>
        <h3 className="text-lg font-bold text-[#36394E] mb-3">Catégories</h3>
        {categoriesLoading ? (
          <div className="space-y-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-10 rounded-lg bg-gray-100 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-1">
            <button
              onClick={() => onCategory(null)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition cursor-pointer ${
                selectedSlug === null
                  ? "bg-[#F0FAF7] text-[#0B8964]"
                  : "hover:bg-[#F5F5F5] text-[#36394E]"
              }`}
            >
              <span className="font-semibold">Tous les articles</span>
              <span className={`font-semibold text-sm ${selectedSlug === null ? "text-[#0B8964]" : "text-[#0DA781]"}`}>
                {totalCount}
              </span>
            </button>

            {categories.map((cat) => {
              const isSelected = selectedSlug === cat.slug;
              return (
                <button
                  key={cat.id}
                  onClick={() => onCategory(cat.slug)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition cursor-pointer group ${
                    isSelected
                    ? "bg-[#F0FAF7] text-[#0B8964]"
                    : "hover:bg-[#F5F5F5] text-[#36394E]"
                }`}
                >
                  <span className="flex items-center gap-2">
                    <span className={`text-xs transition ${isSelected ? "text-[#0B8964]" : "text-gray-400 group-hover:text-[#0B8964]"}`}>
                      ›
                    </span>
                    <span className="font-normal">{cat.name}</span>
                  </span>
                  <span className={`font-semibold text-sm ${isSelected ? "text-[#0B8964]" : "text-[#0DA781]"}`}>
                    {cat.article_count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden md:block">{content}</aside>

      <div
        className={`md:hidden fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onMobileClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filtres"
        className={`md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl shadow-2xl
          transition-transform duration-300 ease-out
          ${mobileOpen ? "translate-y-0" : "translate-y-full"}`}
      >

        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-gray-300" />
        </div>

        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
          <h2 className="font-bold text-[#36394E] text-base">Filtrer les articles</h2>
          <button
            onClick={onMobileClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none transition"
            aria-label="Fermer"
          >
            X
          </button>
        </div>


        <div className="px-5 py-4 max-h-[70vh] overflow-y-auto overscroll-contain">{content}</div>

        <div className="px-5 pb-6 pt-3 border-t border-gray-100">
          <button
            onClick={onMobileClose}
            className="w-full bg-[#0DA781] hover:bg-[#0B8964] text-white font-semibold py-3 rounded-xl transition"
          >
            Appliquer les filtres
          </button>
        </div>
      </div>
    </>
  );
}