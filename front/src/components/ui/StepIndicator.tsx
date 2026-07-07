const STEPS = ["Hawl", "Date", "Nissab", "Avoirs", "Or & Argent", "Dettes", "Devises", "Résultat"];

export type Step = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export default function StepIndicator({ current }: { current: Step }) {
  return (
    <div className="flex items-center justify-center gap-0 my-6 sm:my-10 overflow-x-auto px-1 sm:px-2 w-full">
      {STEPS.map((label, i) => {
        const stepNum = (i + 1) as Step;
        const done = stepNum < current;
        const active = stepNum === current;
        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[10px] sm:text-sm font-semibold transition-all duration-300 ${
                  done
                    ? "bg-[#0DA781] text-white shadow-md"
                    : active
                    ? "bg-[#0B8964] text-white shadow-lg shadow-[rgba(11, 137, 100, 0.1)]"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {done ? (
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  stepNum
                )}
              </div>
              <span
                className={`text-[10px] sm:text-[16px] font-medium tracking-wide ${
                  active ? "text-[#0B8964]" : done ? "text-[#0DA781]" : "text-gray-400"
                }`}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                // Ligne plus courte sur mobile (w-3) et ajustement du margin-bottom (mb-3) pour rester bien centrée par rapport au cercle plus petit
                className={`w-3 sm:w-8 h-0.5 mb-3 sm:mb-4 mx-0.5 transition-all duration-500 ${
                  stepNum < current ? "bg-[#0DA781]" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}