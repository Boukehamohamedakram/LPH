import { useState } from "react";
import type { ForeignCurrency } from "../types";

interface Props {
  currencies: ForeignCurrency;
  totalConverted: number;
  updateCurrency: (key: keyof ForeignCurrency, val: number) => void;
}

interface CurrencyEntry {
  label: string;
  amount: number;
  rate: number;
}

const CURRENCY_CATEGORIES = [
  {
    key: "usd" as keyof ForeignCurrency,
    label: "Dollar américain",
    symbol: "$",
    flag: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
    hint: "USD — Dollars détenus en cash ou en compte",
    defaultRate: 0.92,
    suggestions: ["Compte USD", "Espèces USD", "Compte épargne USD"],
  },
  {
    key: "gbp" as keyof ForeignCurrency,
    label: "Livre sterling",
    symbol: "£",
flag: (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <circle cx="12" cy="12" r="9" strokeWidth={2} />
    <text
      x="12" y="16.5"
      textAnchor="middle"
      fontSize="13"
      fontWeight="bold"
      fill="currentColor"
      stroke="none"
    >£</text>
  </svg>
),
    hint: "GBP — Livres détenues en cash ou en compte",
    defaultRate: 1.17,
    suggestions: ["Compte GBP", "Espèces GBP"],
  },
  {
    key: "other" as keyof ForeignCurrency,
    label: "Autres devises",
    symbol: "¤",
    flag: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <circle cx="12" cy="12" r="10" strokeWidth={2}/>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      </svg>
    ),
    hint: "Toute autre devise convertie en EUR",
    defaultRate: 1,
    suggestions: ["Dirham (AED)", "Rial saoudien (SAR)", "Dinar algérien (DZD)", "Franc suisse (CHF)"],
  },
];

export default function Step6ForeignCurrency({ currencies, totalConverted, updateCurrency }: Props) {
  const [openKey, setOpenKey] = useState<keyof ForeignCurrency | null>(null);
  const [entries, setEntries] = useState<CurrencyEntry[]>([]);

  const openCategory = CURRENCY_CATEGORIES.find((c) => c.key === openKey);

  const handleOpen = (key: keyof ForeignCurrency) => {
    const cat = CURRENCY_CATEGORIES.find((c) => c.key === key)!;
    setOpenKey(key);
    const current = currencies[key];
    setEntries(
      current > 0
        ? [{ label: "", amount: current, rate: cat.defaultRate }]
        : [{ label: "", amount: 0, rate: cat.defaultRate }]
    );
  };

  const handleClose = () => setOpenKey(null);

  const handleAdd = (suggestion?: string) => {
    setEntries([...entries, { label: suggestion ?? "", amount: 0, rate: openCategory?.defaultRate ?? 1 }]);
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

  const handleChangeRate = (i: number, rate: number) => {
    const updated = [...entries];
    updated[i] = { ...updated[i], rate };
    setEntries(updated);
  };

  const handleRemove = (i: number) => setEntries(entries.filter((_, idx) => idx !== i));

  const handleSave = () => {
    if (!openKey) return;
    const totalEur = entries.reduce((sum, e) => sum + (e.amount || 0) * (e.rate || 1), 0);
    updateCurrency(openKey, totalEur);
    setOpenKey(null);
  };

  const subtotalEur = entries.reduce((sum, e) => sum + (e.amount || 0) * (e.rate || 1), 0);

  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-[#36394E] mb-2">Devises étrangères</h2>
        <p className="text-gray-500">Ajoutez vos avoirs en devises étrangères. Ils seront convertis en euros.</p>
      </div>

      {/* Info taux */}
      <div className="flex items-start gap-2 bg-[#F0FAF6] border border-[#C3E8D9] rounded-xl px-4 py-3 mb-5 text-xs text-[#0B8964]">
        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth={2} />
          <path strokeLinecap="round" d="M12 16v-4M12 8h.01" strokeWidth={2} />
        </svg>
        <p>
          Les taux de conversion sont indicatifs. Vous pouvez les ajuster manuellement.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 mb-5">
        {CURRENCY_CATEGORIES.map((cat) => {
          const value = currencies[cat.key];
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
  {cat.flag}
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
                      <p className="text-xs text-gray-400">converti</p>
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

      <div className="bg-[#F0FAF6] border border-[#C3E8D9] rounded-2xl p-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-[#36394E]">Total converti en €</span>
        <span className="text-lg font-black text-[#0B8964]">
          {totalConverted.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
        </span>
      </div>

      {/* Modal */}
      {openKey && openCategory && (
        <div className="fixed inset-0 bg-black/40 flex items-end sm:items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl max-h-[90vh] flex flex-col">

            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8F5E9] text-[#0B8964] rounded-xl flex items-center justify-center text-xl">
                  {openCategory.flag}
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

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {entries.map((entry, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <div className="flex-1 space-y-1.5">
                    <input
                      type="text"
                      value={entry.label}
                      onChange={(e) => handleChangeLabel(i, e.target.value)}
                      placeholder="Description (ex: Compte USD)"
                      className="w-full text-xs border border-gray-200 rounded-xl px-3 py-2 text-gray-600 placeholder-gray-300 outline-none focus:ring-2 focus:ring-[#0DA781] focus:border-[#0DA781]"
                    />
                    {/* Montant + Taux sur la même ligne */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="relative">
                        <input
                          type="number"
                          min={0}
                          value={entry.amount || ""}
                          onChange={(e) => handleChangeAmount(i, parseFloat(e.target.value) || 0)}
                          placeholder={`0 ${openCategory.symbol}`}
                          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 pr-8 text-sm font-semibold text-[#36394E] outline-none focus:ring-2 focus:ring-[#0DA781] focus:border-[#0DA781]"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#0B8964]">
                          {openCategory.symbol}
                        </span>
                      </div>
                      <div className="relative">
                        <input
                          type="number"
                          min={0}
                          step={0.001}
                          value={entry.rate || ""}
                          onChange={(e) => handleChangeRate(i, parseFloat(e.target.value) || 0)}
                          placeholder="taux"
                          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 pr-8 text-sm font-semibold text-[#36394E] outline-none focus:ring-2 focus:ring-[#0DA781] focus:border-[#0DA781]"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#0B8964]">€</span>
                      </div>
                    </div>
                    {/* Résultat converti */}
                    {entry.amount > 0 && (
                      <div className="flex items-center justify-between bg-[#F0FAF6] rounded-xl px-3 py-1.5 border border-[#C3E8D9]">
                        <span className="text-xs text-gray-400">
                          {entry.amount.toLocaleString("fr-FR")} {openCategory.symbol} × {entry.rate}
                        </span>
                        <span className="text-xs font-bold text-[#0B8964]">
                          = {(entry.amount * entry.rate).toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                        </span>
                      </div>
                    )}
                  </div>
                  {entries.length > 1 && (
                    <button onClick={() => handleRemove(i)} className="mt-6 w-8 h-8 rounded-xl bg-[#E8F5E9] hover:bg-[#C3E8D9] flex items-center justify-center flex-shrink-0 transition-colors cursor-pointer">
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

            {/* Footer */}
            <div className="p-5 border-t border-gray-100 space-y-3">
              <div className="flex items-center justify-between bg-[#E8F5E9] rounded-xl px-4 py-2.5">
                <span className="text-sm text-[#36394E] font-medium">Sous-total converti</span>
                <span className="font-black text-[#0B8964]">
                  {subtotalEur.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                </span>
              </div>
              <div className="flex gap-2">
                <button onClick={handleClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors cursor-pointer">
                  Annuler
                </button>
                <button onClick={handleSave} className="flex-1 py-2.5 rounded-xl bg-[#0DA781] hover:bg-[#0B8964] text-white text-sm font-bold transition-colors cursor-pointer">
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