import { useState } from "react";
import type { Assets } from "../types";

interface Props {
  assets: Assets;
  totalAssets: number;
  updateAsset: (key: keyof Assets, val: number) => void;
}

interface ValueEntry {
  label: string;
  amount: number;
}

const CATEGORIES = [
  {
    key: "cash" as keyof Assets,
    label: "Zakat de l'argent et des fonds",
    hint: "Argent liquide, comptes bancaires, épargne",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <rect x="2" y="7" width="20" height="14" rx="2" strokeWidth={2} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11a4 4 0 11-8 0M2 11h20" />
      </svg>
    ),
    suggestions: ["Compte courant", "Livret d'épargne", "Espèces", "Fonds disponibles"],
  },
  {
    key: "business" as keyof Assets,
    label: "Zakat des activités commerciales",
    hint: "Marchandises, créances recouvrables, trésorerie",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    suggestions: ["Valeur stock (marchandises)", "Créances clients", "Trésorerie entreprise"],
  },
  {
    key: "investments" as keyof Assets,
    label: "Zakat des actions et obligations",
    hint: "Valeur boursière + dividendes/bénéfices",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    suggestions: ["Valeur des actions", "Bénéfices/Dividendes", "Obligations"],
  },
];

export default function Assets({ assets, totalAssets, updateAsset }: Props) {
  const [openKey, setOpenKey] = useState<keyof Assets | null>(null);
  const [entries, setEntries] = useState<ValueEntry[]>([]);

  const openCategory = CATEGORIES.find((c) => c.key === openKey);

  const handleOpen = (key: keyof Assets) => {
    setOpenKey(key);
    const current = assets[key];
    setEntries(current > 0 ? [{ label: "", amount: current }] : [{ label: "", amount: 0 }]);
  };

  const handleClose = () => setOpenKey(null);

  const handleAdd = (suggestion?: string) => {
    setEntries([...entries, { label: suggestion ?? "", amount: 0 }]);
  };

  const handleChangeLabel = (i: number, label: string) => {
    const updated = [...entries];
    updated[i] = { ...updated[i], label };
    setEntries(updated);
  };

  const handleChangeAmount = (i: number, amount: number) => {
    const updated = [...entries];
    updated[i] = { ...updated[i], amount };
    setEntries(updated);
  };

  const handleRemove = (i: number) => {
    setEntries(entries.filter((_, idx) => idx !== i));
  };

  const handleSave = () => {
    if (!openKey) return;
    const sum = entries.reduce((a, b) => a + (b.amount || 0), 0);
    updateAsset(openKey, sum);
    setOpenKey(null);
  };

  const subtotal = entries.reduce((a, b) => a + (b.amount || 0), 0);

  return (
    <div className="max-w-3xl mx-auto w-full">
      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-[#36394E] mb-2">Vos avoirs imposables</h2>
        <p className="text-gray-500">Détaillez vos biens pour calculer le Nissab.</p>
      </div>

      {/* Category cards */}
      <div className="grid grid-cols-1 gap-3 mb-5">
        {CATEGORIES.map((cat) => {
          const value = assets[cat.key];
          const filled = value > 0;
          return (
            <button
              key={cat.key}
              onClick={() => handleOpen(cat.key)}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 hover:shadow-md cursor-pointer group
                ${filled
                  ? "border-[#0DA781] bg-[#F0FAF6]"
                  : "border-gray-100 bg-white hover:border-gray-200"
                }`}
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
                    <span className="font-bold text-[#0B8964] text-sm">
                      {value.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                    </span>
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
        <span className="text-sm font-semibold text-[#36394E]">Assiette totale de la Zakat</span>
        <span className="text-lg font-black text-[#0B8964]">
          {totalAssets.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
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

            {/* Modal body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {entries.map((entry, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <div className="flex-1 space-y-1.5">
                    <input
                      type="text"
                      value={entry.label}
                      onChange={(e) => handleChangeLabel(i, e.target.value)}
                      placeholder="Désignation (ex: Marchandise stock)"
                      className="w-full text-xs border border-gray-200 rounded-xl px-3 py-2 text-gray-600 placeholder-gray-300 outline-none focus:ring-2 focus:ring-[#0DA781]/30 focus:border-[#0DA781]"
                    />
                    <div className="relative">
                      <input
                        type="number"
                        min={0}
                        value={entry.amount || ""}
                        onChange={(e) => handleChangeAmount(i, parseFloat(e.target.value) || 0)}
                        placeholder="0"
                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 pr-8 text-sm font-semibold text-[#36394E] outline-none focus:ring-2 focus:ring-[#0DA781]/30 focus:border-[#0DA781]"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#0DA781]">€</span>
                    </div>
                  </div>
                  {entries.length > 1 && (
                    <button onClick={() => handleRemove(i)} className="mt-6 w-8 h-8 rounded-xl bg-[#E8F5E9] hover:bg-[#E8F5E9] flex items-center justify-center flex-shrink-0 transition-colors cursor-pointer">
                      <svg className="w-3.5 h-3.5 text-[#0B8964]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}

              <div className="pt-1">
                <p className="text-xs text-gray-400 mb-2">Composants fréquents :</p>
                <div className="flex flex-wrap gap-2">
                  {openCategory.suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => handleAdd(s)}
                      className="text-xs px-3 py-1.5 rounded-xl border border-[#C3E8D9] text-[#0B8964] bg-[#F0FAF6] hover:bg-[#E8F5E9] transition-colors cursor-pointer"
                    >
                      + {s}
                    </button>
                  ))}
                  <button
                    onClick={() => handleAdd()}
                    className="text-xs px-3 py-1.5 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    + Autre
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-5 border-t border-gray-100 space-y-3">
              <div className="flex items-center justify-between bg-[#F0FAF6] rounded-xl px-4 py-2.5">
                <span className="text-sm text-[#36394E] font-medium">Sous-total</span>
                <span className="font-black text-[#0B8964]">
                  {subtotal.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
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