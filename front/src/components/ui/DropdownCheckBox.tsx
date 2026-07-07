export default function DropdownCheckbox({
  value,
  checked,
  onChange,
}: { value: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-3 px-3 py-2 hover:bg-[#F5F5F5] rounded-lg cursor-pointer group transition">
      <div className={`w-4 h-4 rounded flex-shrink-0 border-2 flex items-center justify-center transition ${checked ? "bg-[#0DA781] border-[#0DA781]" : "border-gray-300 group-hover:border-[#0DA781]"}`}>
        {checked && (
          <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
      <span className={`text-sm transition ${checked ? "text-[#0DA781] font-medium" : "text-[#36394E]"}`}>{value}</span>
      <input type="checkbox" className="hidden" checked={checked} onChange={onChange} />
    </label>
  );
}