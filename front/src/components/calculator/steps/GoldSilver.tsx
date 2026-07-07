import { useState } from "react";
import type { GoldSilverReserves } from "../types";

interface Props {
  reserves: GoldSilverReserves;
  totalReserves: number;
  goldRate: number | null;
  silverRate: number | null;
  loading: boolean;
  updateReserve: (key: keyof GoldSilverReserves, grams: number) => void;
}

interface ValueEntry {
  label: string;
  grams: number;
}

const CATEGORIES = [
  {
    key: "goldGrams" as keyof GoldSilverReserves,
    label: "Or physique",
    hint: "Lingots, pièces, bijoux de thésaurisation (hors parure)",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <circle cx="12" cy="12" r="9" strokeWidth={2} />
        <text x="12" y="16.5" textAnchor="middle" fontSize="13" fontWeight="bold" fill="currentColor" stroke="none">1</text>
      </svg>
    ),
    purityNote: "Cours basé sur l'or 24 carats (€/g)",
  },
  {
    key: "silverGrams" as keyof GoldSilverReserves,
    label: "Argent physique",
    hint: "Lingots, pièces d'argent pur détenus en réserve",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <circle cx="12" cy="12" r="9" strokeWidth={2} />
        <text x="12" y="16.5" textAnchor="middle" fontSize="13" fontWeight="bold" fill="currentColor" stroke="none">2</text>
      </svg>
    ),
    purityNote: "Cours basé sur l'argent pur (€/g)",
  },
];

export default function GoldSilverStep({
  reserves, totalReserves, goldRate, silverRate, loading, updateReserve,
}: Props) {
  const [openKey, setOpenKey] = useState<keyof GoldSilverReserves | null>(null);
  const [entries, setEntries] = useState<ValueEntry[]>([]);

  const openCategory = CATEGORIES.find((c) => c.key === openKey);
  const getRate = (key: keyof GoldSilverReserves) => key === "goldGrams" ? goldRate : silverRate;

  const gramsToEur = (key: keyof GoldSilverReserves, grams: number) => {
    const rate = getRate(key);
    return rate ? grams * rate : 0;
  };

  const handleOpen = (key: keyof GoldSilverReserves) => {
    setOpenKey(key);
    const current = reserves[key];
    setEntries(current > 0 ? [{ label: "", grams: current }] : [{ label: "", grams: 0 }]);
  };

  const handleClose = () => setOpenKey(null);

  const handleAdd = () => {
    setEntries([...entries, { label: "", grams: 0 }]);
  };

  const handleChangeLabel = (i: number, label: string) => {
    const updated = [...entries];
    updated[i] = { ...updated[i], label };
    setEntries(updated);
  };

  const handleChangeGrams = (i: number, grams: number) => {
    const updated = [...entries];
    updated[i] = { ...updated[i], grams };
    setEntries(updated);
  };

  const handleRemove = (i: number) => setEntries(entries.filter((_, idx) => idx !== i));

  const handleSave = () => {
    if (!openKey) return;
    updateReserve(openKey, entries.reduce((a, b) => a + (b.grams || 0), 0));
    setOpenKey(null);
  };

  const subtotalGrams = entries.reduce((a, b) => a + (b.grams || 0), 0);
  const subtotalEur = openKey ? gramsToEur(openKey, subtotalGrams) : 0;
  const rate = openKey ? getRate(openKey) : null;

  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="text-center mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#36394E] mb-2">Or & Argent en réserve</h2>
        <p className="text-sm sm:text-base text-gray-500">
          Saisissez vos grammes d'or et d'argent physique.
        </p>
      </div>

      {/* Info taux */}
      <div className="flex items-start gap-2 bg-[#F0FAF6] border border-[#C3E8D9] rounded-xl px-4 py-3 mb-5 text-xs text-[#0B8964]">
        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth={2} />
          <path strokeLinecap="round" d="M12 16v-4M12 8h.01" strokeWidth={2} />
        </svg>
        <p>
          {loading
            ? "Chargement des cours"
            : `Or : ${goldRate?.toFixed(2)} €/g · Argent : ${silverRate?.toFixed(2)} €/g`}
        </p>
      </div>

      {/* Category cards */}
      <div className="grid grid-cols-1 gap-3 mb-5">
        {CATEGORIES.map((cat) => {
          const grams = reserves[cat.key];
          const value = gramsToEur(cat.key, grams);
          const filled = grams > 0;
          return (
            <button
              key={cat.key}
              onClick={() => handleOpen(cat.key)}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 hover:shadow-md cursor-pointer group
                ${filled ? "border-[#0DA781] bg-[#F0FAF6]" : "border-gray-100 bg-white hover:border-gray-200"}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110
  ${filled ? "bg-[#0B8964] text-white" : "bg-[#F0FAF6] text-[#0B8964]"}`}>
                    {cat.icon}
                  </div>
                  <div>
                    <p className={`font-semibold text-sm ${filled ? "text-[#0B8964]" : "text-[#36394E]"}`}>
                      {cat.label}
                    </p>
                    <p className="text-xs text-gray-400">{cat.hint}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {filled ? (
                    <div className="text-right">
                      <p className="font-bold text-[#0B8964] text-sm">
                        {value.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                      </p>
                      <p className="text-xs text-gray-400">{grams} g</p>
                    </div>
                  ) : (
                    <span className="text-xs text-gray-400 border border-gray-200 rounded-lg px-2 py-1">
                      +
                    </span>
                  )}
                  {filled && (
                    <div className="w-5 h-5 bg-[#0DA781] rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Total */}
      <div className="bg-[#F0FAF6] border border-[#C3E8D9] rounded-2xl p-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-[#36394E]">Valeur totale des métaux</span>
        <span className="text-lg font-black text-[#0B8964]">
          {totalReserves.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
        </span>
      </div>

      {/* Modal */}
      {openKey && openCategory && (
        <div className="fixed inset-0 bg-black/40 flex items-end sm:items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl max-h-[90vh] flex flex-col">

            {/* Modal header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8F5E9] text-[#0B8964] rounded-xl flex items-center justify-center text-xl">
                  {openCategory.icon}
                </div>
                <div>
                  <h3 className="font-bold text-[#36394E] text-base">{openCategory.label}</h3>
                  <p className="text-xs text-gray-400">{openCategory.hint}</p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Cours actuel */}
            <div className="mx-5 mt-4 flex items-center justify-between bg-[#F0FAF6] border border-[#C3E8D9] rounded-xl px-4 py-2.5">
              <span className="text-xs text-[#0B8964]">{openCategory.purityNote}</span>
              <span className="text-xs font-black text-[#0B8964]">
                {loading ? "..." : `${rate?.toFixed(2)} €/g`}
              </span>
            </div>

            {/* Modal body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {entries.map((entry, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <div className="flex-1 space-y-1.5">
                    <input
                      type="text"
                      value={entry.label}
                      onChange={(e) => handleChangeLabel(i, e.target.value)}
                      placeholder="Désignation (ex: Lingot 100g)"
                      className="w-full text-xs border border-gray-200 rounded-xl px-3 py-2 text-gray-600 placeholder-gray-300 outline-none focus:ring-2 focus:ring-[#0DA781]/30 focus:border-[#0DA781]"
                    />
                    <div className="relative">
                      <input
                        type="number"
                        min={0}
                        step={0.1}
                        value={entry.grams || ""}
                        onChange={(e) => handleChangeGrams(i, parseFloat(e.target.value) || 0)}
                        placeholder="0"
                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 pr-8 text-sm font-semibold text-[#36394E] outline-none focus:ring-2 focus:ring-[#0DA781]/30 focus:border-[#0DA781]"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#0DA781]">g</span>
                    </div>
                    {/* Valeur convertie en € */}
                    {entry.grams > 0 && rate && (
                      <div className="flex items-center justify-between bg-[#F0FAF6] rounded-xl px-3 py-1.5 border border-[#C3E8D9]">
                        <span className="text-xs text-gray-400">
                          {entry.grams} g × {rate.toFixed(2)} €/g
                        </span>
                        <span className="text-xs font-bold text-[#0B8964]">
                          = {gramsToEur(openKey, entry.grams).toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                        </span>
                      </div>
                    )}
                  </div>
                  {entries.length > 1 && (
                    <button
                      onClick={() => handleRemove(i)}
                      className="mt-6 w-8 h-8 rounded-xl bg-[#E8F5E9] hover:bg-[#C3E8D9] flex items-center justify-center flex-shrink-0 transition-colors cursor-pointer"
                    >
                      <svg className="w-3.5 h-3.5 text-[#0B8964]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}

              {/* Bouton Ajouter */}
              <button
                onClick={handleAdd}
                className="w-full py-2.5 rounded-xl border border-dashed border-[#C3E8D9] text-[#0B8964] text-xs font-semibold hover:bg-[#F0FAF6] transition-colors cursor-pointer"
              >
                + Ajouter
              </button>
            </div>

            {/* Modal footer */}
            <div className="p-5 border-t border-gray-100 space-y-3">
              <div className="flex items-center justify-between bg-[#F0FAF6] rounded-xl px-4 py-2.5">
                <span className="text-sm text-[#36394E] font-medium">
                  Sous-total ({subtotalGrams} g)
                </span>
                <span className="font-black text-[#0B8964]">
                  {subtotalEur.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleClose}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 py-2.5 rounded-xl bg-[#0B8964] hover:bg-[#0DA781] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  Enregistrer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}