import { useEffect, useRef } from "react";
import type { CalendarType, NisabType } from "../types";
import { useTrackVoirAssociationsResult } from "../../../hooks/useTracking";

interface Props {
  isZakatDue: boolean;
  zakatDue: number;
  rate: number;
  netWealth: number;
  calendar: CalendarType | null;
  zakatDate: string | null;
  nisabType: NisabType;
  nisabThreshold: number;
  totalAssets: number;
  totalDebts: number;
  onReset: () => void;
  url: string;
}

const fmt = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2 });

export default function Result({
  isZakatDue, zakatDue, rate, netWealth,
  calendar, zakatDate, nisabType, nisabThreshold,
  totalAssets, totalDebts, onReset, url
}: Props) {

  const hasSent = useRef(false);

  useEffect(() => {
    if (hasSent.current) return; 
    hasSent.current = true;

    fetch("/api/historique/zakat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        zakat_due: zakatDue,
        is_zakat_due: isZakatDue,
        net_wealth: netWealth,
        total_assets: totalAssets,
        total_debts: totalDebts,
        nisab_type: nisabType,
        nisab_threshold: nisabThreshold,
      }),
    }).catch((err) => console.error("Erreur envoi zakat:", err));
  }, []);


  const track = useTrackVoirAssociationsResult();

  const rows = [
    {
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="3" y="4" width="18" height="18" rx="2" strokeWidth={2} /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 2v4M8 2v4M3 10h18" /></svg>,
      label: "Calendrier",
      value: calendar === "lunaire" ? "Lunaire (Islamique)" : "Solaire (Grégorien)",
    },
    {
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><circle cx="12" cy="12" r="10" strokeWidth={2} /><path strokeLinecap="round" strokeWidth={2} d="M12 6v6l4 2" /></svg>,
      label: "Date de Hawl",
      value: zakatDate ?? "—",
    },
    {
      icon: nisabType === "silver"
        ? <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><circle cx="12" cy="12" r="9" strokeWidth={2} /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6" /></svg>
        : <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><circle cx="12" cy="12" r="9" strokeWidth={2} /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v8M9 11l3-3 3 3" /></svg>,
      label: "Seuil du Nissab",
      value: `${nisabType === "silver" ? "Argent" : "Or"} — ${fmt(nisabThreshold)} €`,
    },
    {
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
      label: "Total des biens",
      value: `${fmt(totalAssets)} €`,
      valueColor: "text-[#0B8964]",
    },
    {
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17H5m0 0V9m0 8l8-8 4 4 6-6" /></svg>,
      label: "Total des dettes",
      value: `-${fmt(totalDebts)} €`,
      valueColor: "text-red-500",
    },
    {
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>,
      label: "Richesse nette zakatable",
      value: `${fmt(netWealth)} €`,
      bold: true,
    },
  ];
  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="text-center mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#36394E] mb-1">
          {isZakatDue ? "Zakat à payer" : "Aucune Zakat due"}
        </h2>
        <p className="text-sm text-gray-500">
          {isZakatDue
            ? "Votre richesse dépasse le seuil du Nissab."
            : "Votre richesse est en dessous du seuil du Nissab."}
        </p>
      </div>

      {isZakatDue && (
        <div className="bg-[#F0FAF6] border-2 border-[#0DA781] rounded-2xl p-5 sm:p-6 text-center mb-6">
          <p className="text-sm text-[#0B8964] font-medium mb-1">Montant total de votre Zakat</p>
          {/* text-5xl débordait sur petits écrans */}
          <p className="text-3xl sm:text-5xl font-black text-[#0B8964] break-words">
            {fmt(zakatDue)} €
          </p>
          <p className="text-xs text-[#0DA781] mt-2">
            à {(rate * 100).toFixed(3)}% sur une richesse nette de {fmt(netWealth)} €
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 mb-5">
        {rows.map(({ icon, label, value, valueColor, bold }) => (
          <div
            key={label}
            className="w-full p-3 sm:p-4 rounded-2xl border-2 border-gray-100 bg-white flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#F0FAF6] text-[#0B8964] flex items-center justify-center shrink-0">
                {icon}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#36394E] text-left">{label}</p>
            </div>
            <span className={`text-xs sm:text-sm shrink-0 text-right break-words max-w-[45%] ${bold ? "font-black" : "font-semibold"} ${valueColor ?? "text-[#36394E]"}`}>
              {value}
            </span>
          </div>
        ))}
      </div>

      <div className="bg-[#F0FAF6] border border-[#C3E8D9] rounded-2xl p-4 flex items-center justify-between gap-2 mb-5">
        <span className="text-sm font-semibold text-[#36394E]">Taux appliqué</span>
        <span className="text-sm font-black text-[#0B8964] text-right">
          {(rate * 100).toFixed(3)}% ({calendar === "lunaire" ? "lunaire" : "solaire"})
        </span>
      </div>
      {isZakatDue && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full mb-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-semibold text-sm text-white bg-[#0B8964] shadow-[0_1px_2px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.15)] hover:bg-[#0DA781] hover:shadow-[0_4px_12px_rgba(11,137,100,0.35)] active:scale-[0.98] transition-all duration-200 cursor-pointer"
          onClick = {()=>track()}
        >
          <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          Verser ma Zakat maintenant
          <svg className="w-3.5 h-3.5 shrink-0 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      )}
      <button
        onClick={onReset}
        className="w-full border-2 border-gray-100 bg-white hover:bg-gray-50 hover:border-gray-200 text-[#36394E] font-semibold py-3 rounded-2xl transition-all text-sm cursor-pointer flex items-center justify-center gap-2"
      >
        <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Recommencer le calcul
      </button>
    </div>
  );
}