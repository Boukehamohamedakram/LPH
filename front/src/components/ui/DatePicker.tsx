import React, { useState, useEffect, useRef } from "react";

interface DateGridPickerPopoverProps {
  value: string;
  onChange: (date: string) => void;
}

const DAYS_OF_WEEK = ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"];
const MONTHS_FR = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
const MONTHS_SHORT = ["Jan","Fév","Mar","Avr","Mai","Juin","Juil","Aoû","Sep","Oct","Nov","Déc"];
const MIN_YEAR = 2000;

function isFutureDate(str: string): boolean {
  const [d, m, y] = str.split("-").map(Number);
  const inputDate = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return inputDate > today;
}

function isValidDate(str: string): boolean {
  if (!/^\d{2}-\d{2}-\d{4}$/.test(str)) return false;
  const [d, m, y] = str.split("-").map(Number);
  if (m < 1 || m > 12 || d < 1) return false;
  return d <= new Date(y, m, 0).getDate();
}

function formatInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  return `${digits.slice(0, 2)}-${digits.slice(2, 4)}-${digits.slice(4)}`;
}

type HeaderMode = "days" | "months" | "years";

export default function DatePicker({ value, onChange }: DateGridPickerPopoverProps) {
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState(value || "");
  const [inputError, setInputError] = useState(false);
  const [headerMode, setHeaderMode] = useState<HeaderMode>("days");
  const ref = useRef<HTMLDivElement>(null);
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();

  useEffect(() => { setInputVal(value || ""); }, [value]);

  // ✅ Fix 1 : value ajouté dans les dépendances
  useEffect(() => {
    if (isOpen && isValidDate(value)) {
      const [, m, y] = value.split("-").map(Number);
      setYear(y);
      setMonth(m - 1);
    }
    if (!isOpen) setHeaderMode("days");
  }, [isOpen, value]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const prevAction = () => {
    if (headerMode === "days") {
      if (year === MIN_YEAR && month === 0) return;
      if (month === 0) { setMonth(11); setYear((y) => y - 1); }
      else setMonth((m) => m - 1);
    } else if (headerMode === "months") {
      if (year <= MIN_YEAR) return;
      setYear((y) => y - 1);
    } else {
      setYear((y) => Math.max(MIN_YEAR, y - 12));
    }
  };

  const nextAction = () => {
    if (headerMode === "days") {
      // Pas de navigation au-delà du mois courant
      if (year === currentYear && month === currentMonth) return;
      if (month === 11) { setMonth(0); setYear((y) => y + 1); }
      else setMonth((m) => m + 1);
    } else if (headerMode === "months") {
      // ✅ Fix 3 : limite à l'année courante
      if (year >= currentYear) return;
      setYear((y) => y + 1);
    } else {
      setYear((y) => y + 12);
    }
  };

  const handleDayClick = (day: number) => {
    const str = `${String(day).padStart(2, "0")}-${String(month + 1).padStart(2, "0")}-${year}`;
    onChange(str);
    setInputVal(str);
    setInputError(false);
    setIsOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatInput(e.target.value);
    setInputVal(formatted);
    setInputError(false);

    if (formatted.length === 10) {
      if (!isValidDate(formatted) || isFutureDate(formatted)) {
        setInputError(true);
        return;
      }
      // ✅ Fix 2 : _d pour la variable non utilisée
      const [_d, m, y] = formatted.split("-").map(Number);
      if (y < MIN_YEAR) { setInputError(true); return; }
      onChange(formatted);
      setYear(y);
      setMonth(m - 1);
      setIsOpen(false);
    }
  };

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const yearRange = Array.from({ length: 12 }, (_, i) => year - 5 + i)
    .filter((y) => y >= MIN_YEAR && y <= currentYear);

  return (
    <div className="relative" ref={ref}>
      <div className="relative">
        <input
          type="text"
          value={inputVal}
          placeholder="JJ-MM-AAAA"
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          className={`w-full p-3 pr-10 border rounded-xl focus:ring-2 outline-none text-gray-700 bg-white transition-colors cursor-text
            ${inputError ? "border-red-400 focus:ring-red-200" : "border-gray-200 focus:ring-[#0DA781]"}`}
          onBlur={() => {
            // ✅ Fix 2 : on extrait seulement y, les autres sont ignorés
            if (inputVal.length === 10) {
              const y = Number(inputVal.split("-")[2]);
              if (!isValidDate(inputVal) || isFutureDate(inputVal) || y < MIN_YEAR) {
                setInputError(true);
              }
            }
          }}
        />
        <button
          type="button"
          onClick={() => setIsOpen((o) => !o)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0DA781] hover:text-[#0B8964] transition-colors cursor-pointer"
        >
          <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="2" y="4" width="16" height="14" rx="2.5" />
            <path d="M2 8h16M6 2v4M14 2v4" />
          </svg>
        </button>
      </div>

      {inputError && (
        <p className="text-red-400 text-xs mt-1 pl-1">Date invalide — format attendu : JJ-MM-AAAA</p>
      )}

      {isOpen && (
        <div className="absolute z-50 mt-2 w-72 p-4 bg-white border border-[#0DA781] rounded-2xl shadow-lg">
          <div className="flex justify-between items-center mb-3">
            <button
              onClick={prevAction}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-[#0DA781] hover:bg-[#E8F5E9] transition-colors font-bold text-lg cursor-pointer"
            >‹</button>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setHeaderMode(headerMode === "months" ? "days" : "months")}
                className={`font-semibold capitalize text-sm px-2 py-0.5 rounded-lg hover:bg-[#E8F5E9] transition-colors cursor-pointer
                  ${headerMode === "months" ? "text-[#0B8964] bg-[#E8F5E9]" : "text-gray-700"}`}
              >
                {MONTHS_FR[month]}
              </button>
              <button
                onClick={() => setHeaderMode(headerMode === "years" ? "days" : "years")}
                className={`font-semibold text-sm px-2 py-0.5 rounded-lg hover:bg-[#E8F5E9] transition-colors cursor-pointer
                  ${headerMode === "years" ? "text-[#0B8964] bg-[#E8F5E9]" : "text-[#0B8964]"}`}
              >
                {year}
              </button>
            </div>

            <button
              onClick={nextAction}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-[#0DA781] hover:bg-[#E8F5E9] transition-colors font-bold text-lg cursor-pointer"
            >›</button>
          </div>

          {headerMode === "months" && (
            <div className="grid grid-cols-3 gap-1.5">
              {MONTHS_SHORT.map((m, i) => {
                const isDisabled = year === currentYear && i > currentMonth;
                return (
                  <button
                    key={i}
                    disabled={isDisabled}
                    onClick={() => { if (!isDisabled) { setMonth(i); setHeaderMode("days"); } }}
                    className={`py-2 rounded-lg text-xs font-semibold transition-all
                      ${i === month ? "bg-[#0DA781] text-white" : isDisabled ? "text-gray-300 cursor-not-allowed" : "hover:bg-[#E8F5E9] text-gray-700 cursor-pointer"}`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          )}

          {headerMode === "years" && (
            <div className="grid grid-cols-3 gap-1.5">
              {yearRange.map((y) => (
                <button
                  key={y}
                  onClick={() => { setYear(y); setHeaderMode("days"); }}
                  className={`py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer
                    ${y === year ? "bg-[#0DA781] text-white" : "hover:bg-[#E8F5E9] text-gray-700"}`}
                >
                  {y}
                </button>
              ))}
            </div>
          )}

          {headerMode === "days" && (
            <>
              <div className="grid grid-cols-7 gap-1 text-center mb-1">
                {DAYS_OF_WEEK.map((d, i) => (
                  <div key={i} className="text-gray-400 font-medium text-xs py-1">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: offset }).map((_, i) => <div key={`e-${i}`} />)}
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                  const str = `${String(day).padStart(2, "0")}-${String(month + 1).padStart(2, "0")}-${year}`;
                  const currentDate = new Date(year, month, day);
                  const todayMidnight = new Date();
                  todayMidnight.setHours(0, 0, 0, 0);
                  const isDisabled = currentDate > todayMidnight || year < MIN_YEAR;
                  const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
                  const isSelected = str === value;

                  return (
                    <button
                      key={day}
                      disabled={isDisabled}
                      onClick={() => !isDisabled && handleDayClick(day)}
                      className={`h-8 w-full rounded-lg flex items-center justify-center text-xs font-medium transition-all
                        ${isDisabled
                          ? "text-gray-300 cursor-not-allowed"
                          : isSelected
                            ? "bg-[#0DA781] text-white cursor-pointer"
                            : isToday
                              ? "border border-[#0DA781] text-[#0B8964] hover:bg-[#E8F5E9] cursor-pointer"
                              : "hover:bg-[#E8F5E9] text-gray-700 cursor-pointer"}`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}