import { useState } from "react";
import calendar from "../../assets/icons/calendarGreen.svg";

interface HawlProps {
  description: string;
  image: string | null;
}

export default function Hawl({ description, image }: HawlProps) {
  const [isLunar, setIsLunar] = useState(true);

  return (
    <section className="w-full section-soft-bg pt-6 md:pt-16 px-4 md:px-14">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[60%_40%] gap-6 items-stretch">

          {/* ── Carte gauche ── */}
          <div className="bg-white rounded-3xl p-8 md:p-10 flex flex-col justify-between shadow-sm border border-gray-100">
            <div>
              <h2 className="text-3xl md:text-3xl font-bold text-[#36394E] leading-tight mb-5">
                Qu'est-ce que le{" "}
                <span className="text-[#0B8964]">Hawl</span>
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
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex-1">

              {/* Toggle */}
              <div className="flex items-center justify-center mb-5">
                <div className="relative flex items-center bg-gray-100 rounded-full p-1 w-full max-w-[220px]">
                  <div
                    className="absolute top-1 bottom-1 rounded-full transition-all duration-400 ease-in-out"
                    style={{
                      width: "calc(50% - 4px)",
                      left: isLunar ? "4px" : "calc(50%)",
                      background: "linear-gradient(135deg, #0B8964 0%, #0DA781 100%)",
                      boxShadow: "0 2px 8px rgba(11,137,100,0.30)",
                    }}
                  />
                  <button
                    onClick={() => setIsLunar(true)}
                    className={`relative z-10 cursor-pointer flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-full text-sm font-semibold transition-colors duration-300 ${
                      isLunar ? "text-white" : "text-gray-400"
                    }`}
                  >
                    Lunaire
                  </button>
                  <button
                    onClick={() => setIsLunar(false)}
                    className={`relative z-10 cursor-pointer flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-full text-sm font-semibold transition-colors duration-300 ${
                      !isLunar ? "text-white" : "text-gray-400"
                    }`}
                  >
                    Solaire
                  </button>
                </div>
              </div>

              {/* Période */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <img src={calendar} alt="calendar icon" className="w-8 h-8" />
                  <h3 className="text-gray-800 font-bold text-base">
                    Période du Hawl
                  </h3>
                </div>
                <div className="text-center py-2">
                  <p className="text-5xl font-extrabold text-[#0B8964] transition-all duration-500">
                    {isLunar ? 354 : 365}
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    jours (année {isLunar ? "lunaire" : "solaire"})
                  </p>
                </div>
              </div>

              <hr className="border-gray-100 mb-5" />

              {/* Détails */}
              <div>
                <div className="flex items-center justify-between bg-[#F0FAF6] rounded-xl px-4 py-3 mb-4">
                  <span className="text-gray-700 font-semibold text-sm">Taux de Zakat</span>
                  <span className="font-black text-base text-[#0B8964]">
                    {isLunar ? "2,5%" : "2,577%"}
                  </span>
                </div>
                <p className="text-gray-400 text-xs italic text-center">
                  L'année lunaire est plus courte de ~11 jours
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}