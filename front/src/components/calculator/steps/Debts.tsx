import { useState } from "react";
import type { Debts } from "../types";

interface Props {
  debts: Debts;
  totalDebts: number;
  updateDebt: (key: keyof Debts, val: number) => void;
}

interface ValueEntry {
  label: string;
  amount: number;
}

const CATEGORIES = [
  {
    key: "loans" as keyof Debts,
    label: "Prêts personnels",
    hint: "Crédits à court terme dus dans l'année",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
      </svg>
    ),
    suggestions: ["Prêt personnel", "Crédit conso", "Prêt familial"],
  },
  {
    key: "mortgageBalance" as keyof Debts,
    label: "Crédit immobilier",
    hint: "Uniquement la part due cette année",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
      </svg>
    ),
    suggestions: ["Mensualités annuelles", "Remboursement anticipé"],
  },
  {
    key: "otherDebts" as keyof Debts,
    label: "Autres dettes",
    hint: "Cartes de crédit, factures en attente",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
      </svg>
    ),
    suggestions: ["Carte de crédit", "Factures impayées", "Découvert"],
  },
];

export default function Debts({ debts, totalDebts, updateDebt }: Props) {
  const [openKey, setOpenKey] = useState<keyof Debts | null>(null);
  const [entries, setEntries] = useState<ValueEntry[]>([]);

  const openCategory = CATEGORIES.find((c) => c.key === openKey);

  const handleOpen = (key: keyof Debts) => {
    setOpenKey(key);
    const current = debts[key];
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

  const handleRemove = (i: number) => setEntries(entries.filter((_, idx) => idx !== i));

  const handleSave = () => {
    if (!openKey) return;
    updateDebt(openKey, entries.reduce((a, b) => a + (b.amount || 0), 0));
    setOpenKey(null);
  };

  const subtotal = entries.reduce((a, b) => a + (b.amount || 0), 0);

  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-[#36394E] mb-2">Vos dettes</h2>
        <p className="text-gray-500">Déduisez vos passifs immédiats de votre richesse zakatable.</p>
      </div>

      <div className="grid grid-cols-1 gap-3 mb-5">
        {CATEGORIES.map((cat) => {
          const value = debts[cat.key];
          const filled = value > 0;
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
                    <span className="font-bold text-[#0B8964] text-sm">
                      -{value.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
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

      <div className="bg-[#F0FAF6] border border-[#C3E8D9] rounded-2xl p-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-[#36394E]">Total des dettes</span>
        <span className="text-lg font-black text-[#0B8964]">
          −{totalDebts.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
        </span>
      </div>

      {/* Modal */}
      {openKey && openCategory && (
        <div className="fixed inset-0 bg-black/40 flex items-end sm:items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl max-h-[90vh] flex flex-col">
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
              <button onClick={handleClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors cursor-pointer">
                <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {entries.map((entry, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <div className="flex-1 space-y-1.5">
                    <input
                      type="text"
                      value={entry.label}
                      onChange={(e) => handleChangeLabel(i, e.target.value)}
                      placeholder="Description (ex: Crédit conso)"
                      className="w-full text-xs border border-gray-200 rounded-xl px-3 py-2 text-gray-600 placeholder-gray-300 outline-none focus:ring-2 focus:ring-[#0DA781] focus:border-[#0DA781]"
                    />
                    <div className="relative">
                      <input
                        type="number"
                        min={0}
                        value={entry.amount || ""}
                        onChange={(e) => handleChangeAmount(i, parseFloat(e.target.value) || 0)}
                        placeholder="0"
                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 pr-8 text-sm font-semibold text-[#36394E] outline-none focus:ring-2 focus:ring-[#0DA781] focus:border-[#0DA781]"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#0B8964]">€</span>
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
                <p className="text-xs text-gray-400 mb-2">Suggestions :</p>
                <div className="flex flex-wrap gap-2">
                  {openCategory.suggestions.map((s) => (
                    <button key={s} onClick={() => handleAdd(s)} className="text-xs px-3 py-1.5 rounded-xl border border-[#C3E8D9] text-[#0B8964] bg-[#F0FAF6] hover:bg-[#E8F5E9] transition-colors cursor-pointer">
                      + {s}
                    </button>
                  ))}
                  <button onClick={() => handleAdd()} className="text-xs px-3 py-1.5 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors cursor-pointer">
                    + Autre
                  </button>
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-gray-100 space-y-3">
              <div className="flex items-center justify-between bg-[#E8F5E9] rounded-xl px-4 py-2.5">
                <span className="text-sm text-[#36394E] font-medium">Sous-total</span>
                <span className="font-black text-[#0B8964]">
                  −{subtotal.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                </span>
              </div>
              <div className="flex gap-2">
                <button onClick={handleClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors cursor-pointer">
                  Annuler
                </button>
                <button onClick={handleSave} className="flex-1 py-2.5 rounded-xl bg-[#0DA781] hover:bg-[#E8F5E9]0 text-white text-sm font-bold transition-colors cursor-pointer">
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