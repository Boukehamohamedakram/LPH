import InfoBox from "../../ui/InfoBox";
import SelectCard from "../../ui/SelectCard";
import DatePicker from "../../ui/DatePicker";
import type { CalendarType, AnniversaryType } from "../types";
import type { ZakatYear } from "../../../hooks/useZakatYears";
import { useDateContent } from "../../../hooks/useCalculatorContent";

interface Props {
  calendar: CalendarType | null;
  anniversary: AnniversaryType | null;
  setAnniversary: (a: AnniversaryType) => void;
  zakatDate: string | null;
  setZakatDate: (d: string | null) => void;
  zakatYears: ZakatYear[];
  loadingZakatYears: boolean;
  errorZakatYears: string | null;
  onChangeCalendar: () => void;
}

export default function Date({
  calendar, anniversary, setAnniversary,
  zakatDate, setZakatDate,
  zakatYears, loadingZakatYears, errorZakatYears,
  onChangeCalendar,
}: Props) {
  const { content } = useDateContent();

  if (!content) return null;

  return (
    <div className="max-w-3xl mx-auto w-full text-left">
      <div className="text-center mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#36394E] mb-2">
          {content.date_page_title}
        </h2>
        <p className="text-sm sm:text-base text-gray-500">
          {content.date_page_subtitle}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 mb-5 text-sm text-gray-600">
        <span>Utilisation du calendrier</span>
        <strong className="text-[#36394E]">
          {calendar === "lunaire" ? "Lunaire" : "Solaire"}
        </strong>
        <span>—</span>
        <button onClick={onChangeCalendar} className="text-[#0B8964] font-semibold hover:underline cursor-pointer">
          Modifier
        </button>
      </div>

      <InfoBox
        icon={
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <circle cx="12" cy="12" r="10" strokeWidth={2} />
            <path strokeLinecap="round" d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01" strokeWidth={2} />
          </svg>
        }
        title={content.date_infobox_title}
      >
        {content.date_infobox_body}
      </InfoBox>

      <div className="flex flex-col gap-3">
        <SelectCard
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth={2}/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 2v4M8 2v4M3 10h18"/>
            </svg>
          }
          title={content.date_known_date_title}
          subtitle={content.date_known_date_subtitle}
          selected={anniversary === "known"}
          onClick={() => setAnniversary("known")}
        />

        {anniversary === "known" && (
          <div className="mt-2">
            <label className="block text-sm font-semibold text-[#36394E] mb-2 text-left">
              Sélectionnez votre date anniversaire :
            </label>
            <DatePicker value={zakatDate ?? ""} onChange={setZakatDate} />
          </div>
        )}

        <SelectCard
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
            </svg>
          }
          title={content.date_ramadan_title}
          subtitle={content.date_ramadan_subtitle}
          selected={anniversary === "ramadan"}
          onClick={() => setAnniversary("ramadan")}
        />

        {anniversary === "ramadan" && (
          <div className="mt-2 p-4 bg-white border border-[#0DA781] rounded-2xl shadow-sm animate-in fade-in slide-in-from-top-2">
            <label className="block text-sm font-semibold text-[#36394E] mb-3">
              Choisissez l'année concernée :
            </label>
            <div className="grid grid-cols-1 gap-3">
              {loadingZakatYears && <p className="text-sm text-gray-400">Chargement des années Ramadan...</p>}
              {errorZakatYears && <p className="text-sm text-red-500">Erreur : {errorZakatYears}</p>}
              {!loadingZakatYears && zakatYears.map((y) => {
                const isSelected = zakatDate === y.end;
                return (
                  <button
                    key={y.label}
                    onClick={() => setZakatDate(y.end)}
                    className={`text-left cursor-pointer rounded-2xl border-2 p-4 transition-all duration-200 hover:shadow-md ${
                      isSelected ? "border-[#0DA781] bg-[#E8F5E9] shadow-md" : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1 gap-2 flex-wrap">
                      <span className="font-semibold text-[#36394E] text-sm">{y.label}</span>
                      {y.tag && (
                        <span className="text-xs bg-[#0DA781] text-white px-2 py-0.5 rounded-full shrink-0">
                          {y.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500">{y.start} → {y.end}</p>
                  </button>
                );
              })}
            </div>
            {zakatDate && (
              <p className="mt-3 text-xs text-gray-400 italic">Date sélectionnée : {zakatDate}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}