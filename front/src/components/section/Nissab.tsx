import { useMetalRates } from "../../hooks/useMetals";
import { useState } from "react";
import nissabImg from "../../assets/icons/nissab.svg";
import info from "../../assets/icons/info.svg";

interface NissabProps {
  description: string;
  image: string | null;
}

export default function Nissab({ description, image }: NissabProps) {
  const { gold, silver, loading } = useMetalRates();
  const [isGold, setIsGold] = useState(true);

  const nissabGrams = 85;
  const nissabSilverGrams = 595;
  const nissabValue = gold ? gold * nissabGrams : 0;
  const nissabSilverValue = silver ? silver * nissabSilverGrams : 0;

  return (
    <section className="w-full section-soft-bg pt-6 md:pt-16 px-4 md:px-14">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[60%_40%] gap-6 items-stretch">

          {/* ── Carte gauche ── */}
          <div className="bg-white rounded-3xl p-8 md:p-10 flex flex-col justify-between shadow-sm border border-gray-100">
            <div>

              <h2 className="text-3xl md:text-3xl font-bold text-[#36394E] leading-tight mb-5">
                Qu'est ce que le{" "}
                <span className="text-[#0B8964]">Nissab</span>
              </h2>

              <p className="text-gray-500 leading-relaxed mb-8">
                {description}
              </p>
              {image && (
                <img
                  src={image}
                  className="mt-6 rounded-2xl w-full object-cover max-h-48"
                />
              )}
            </div>
          </div>

          {/* ── Carte droite ── */}
          <div className="flex flex-col gap-6">

            {/* Widget Nissab */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex-1">

              {/* Toggle */}
              <div className="flex items-center justify-center mb-5">
                <div className="relative flex items-center bg-gray-100 rounded-full p-1 w-full max-w-[220px]">
                  <div
                    className="absolute top-1 bottom-1 rounded-full transition-all duration-400 ease-in-out"
                    style={{
                      width: "calc(50% - 4px)",
                      left: isGold ? "4px" : "calc(50%)",
                      background: "linear-gradient(135deg, #0B8964 0%, #0DA781 100%)",
                      boxShadow: "0 2px 8px rgba(11,137,100,0.30)",
                    }}
                  />
                  <button
                    onClick={() => setIsGold(true)}
                    className={`relative z-10 cursor-pointer flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-full text-sm font-semibold transition-colors duration-300 ${isGold ? "text-white" : "text-gray-400"
                      }`}
                  >
                    Or
                  </button>
                  <button
                    onClick={() => setIsGold(false)}
                    className={`relative z-10 cursor-pointer flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-full text-sm font-semibold transition-colors duration-300 ${!isGold ? "text-white" : "text-gray-400"
                      }`}
                  >
                    Argent
                  </button>
                </div>
              </div>

              {/* Taux */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <img src={nissabImg} alt="Nissab Icon" className="w-8 h-8" />
                  <h3 className="text-gray-800 font-bold text-base">
                    Taux de {isGold ? "l'or" : "l'argent"} actuel
                    <span className="text-gray-400 ml-1">*</span>
                  </h3>
                </div>
                <div className="text-center py-2">
                  <p className="text-5xl font-extrabold text-[#0B8964] transition-all duration-500">
                    {loading ? "..." : (isGold ? gold : silver)?.toFixed(2)} €
                  </p>
                  <p className="text-gray-400 text-sm mt-1">par gramme</p>
                </div>
              </div>

              <hr className="border-gray-100 mb-5" />

              {/* Valeur Nissab */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <img src={info} alt="Info Icon" className="w-5 h-5" />
                  <h3 className="text-gray-800 font-bold text-base">Valeur du Nissab</h3>
                </div>
                <div className="flex items-center justify-between bg-[#F0FAF6] rounded-xl px-4 py-3 mb-4">
                  <span className="text-gray-700 font-semibold text-sm">
                    {isGold ? nissabGrams : nissabSilverGrams}g d'{isGold ? "or" : "argent"} =
                  </span>
                  <span className="font-black text-base text-[#0B8964]">
                    {loading
                      ? "..."
                      : (isGold ? nissabValue : nissabSilverValue).toLocaleString("fr-FR", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })} €
                  </span>
                </div>
                <p className="text-gray-400 text-xs italic text-center">
                  *Taux mis à jour tous les 24h
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}