export default function SelectCard({
  icon,
  title,
  subtitle,
  selected,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  selected?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left cursor-pointer rounded-2xl border-2 p-4 transition-all duration-200 flex items-start gap-3 hover:shadow-md ${
        selected
          ? "border-[#0B8964] bg-[#E8F5E9] shadow-md"
          : "border-gray-200 bg-white hover:border-gray-300"
      }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors
  ${selected ? "bg-[#0B8964] text-white" : "bg-[#F0FAF6] text-[#0B8964]"}`}>
  {icon}
</div>
      <div className="flex-1 min-w-0">
        <span className="font-semibold text-gray-800 block">{title}</span>
        {subtitle && <p className="text-sm text-gray-500 mt-0.5 whitespace-pre-line">{subtitle}</p>}
      </div>
      {selected && (
        <div className="w-5 h-5 rounded-full bg-[#0B8964] flex items-center justify-center shrink-0 mt-0.5">
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </button>
  );
}