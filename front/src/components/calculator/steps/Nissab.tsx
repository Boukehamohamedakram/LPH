import type { NisabType } from "../types";

interface Props {
  nisabType: NisabType;
  setNisabType: (n: NisabType) => void;
  gold: number | null;
  silver: number | null;
  loading: boolean;
  GOLD_NISAB_EUR: number;
  SILVER_NISAB_EUR: number;
}

export default function Nissab({
  nisabType, setNisabType,
  gold, silver, loading,
  GOLD_NISAB_EUR, SILVER_NISAB_EUR,
}: Props) {
  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="text-center mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-[#36394E] mb-2">Seuil du Nissab</h2>
        <p className="text-sm sm:text-base text-gray-500">
          Le Nissab est le montant minimum de richesse que vous devez posséder pendant un an avant que la Zakat ne soit due.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">

        {/* Argent */}
        <button
          onClick={() => setNisabType("silver")}
          className={`group relative cursor-pointer rounded-3xl border-2 p-5 sm:p-6 text-left transition-all duration-300 hover:shadow-xl ${
            nisabType === "silver"
              ? "border-[#0DA781] bg-[#E8F5E9]/30 shadow-lg sm:scale-[1.02]"
              : "border-gray-100 bg-white hover:border-gray-200"
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform shrink-0 group-hover:scale-110
              ${nisabType === "silver" ? "bg-[#0B8964] text-white" : "bg-[#F0FAF6] text-[#0B8964]"}`}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <circle cx="12" cy="12" r="9" strokeWidth={2} />
        <text x="12" y="16.5" textAnchor="middle" fontSize="13" fontWeight="bold" fill="currentColor" stroke="none">2</text>
      </svg>
            </div>
            <span className={`font-bold text-sm sm:text-base ${nisabType === "silver" ? "text-[#0DA781]" : "text-gray-700"}`}>
              Nissab Argent
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-[#36394E] mb-1 break-words">
            {loading ? "..." : `${SILVER_NISAB_EUR.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`}
          </p>
          <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
            595g d'argent pur à {silver?.toFixed(2)}€/g
          </p>
          {nisabType === "silver" && (
            <div className="absolute top-4 right-4 w-5 h-5 bg-[#0DA781] rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </button>

        {/* Or */}
        <button
          onClick={() => setNisabType("gold")}
          className={`group relative cursor-pointer rounded-3xl border-2 p-5 sm:p-6 text-left transition-all duration-300 hover:shadow-xl ${
            nisabType === "gold"
              ? "border-[#0DA781] bg-[#E8F5E9]/30 shadow-lg sm:scale-[1.02]"
              : "border-gray-100 bg-white hover:border-gray-200"
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform shrink-0 group-hover:scale-110
              ${nisabType === "gold" ? "bg-[#0B8964] text-white" : "bg-[#F0FAF6] text-[#0B8964]"}`}>
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <circle cx="12" cy="12" r="9" strokeWidth={2} />
        <text x="12" y="16.5" textAnchor="middle" fontSize="13" fontWeight="bold" fill="currentColor" stroke="none">1</text>
      </svg>
            </div>
            <span className={`font-bold text-sm sm:text-base ${nisabType === "gold" ? "text-[#0DA781]" : "text-gray-700"}`}>
              Nissab Or
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-[#36394E] mb-1 break-words">
            {loading ? "..." : `${GOLD_NISAB_EUR.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`}
          </p>
          <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
            85g d'or pur à {gold?.toFixed(2)}€/g
          </p>
          {nisabType === "gold" && (
            <div className="absolute top-4 right-4 w-5 h-5 bg-[#0DA781] rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </button>

      </div>
    </div>
  );
}