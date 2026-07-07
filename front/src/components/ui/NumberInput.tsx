export default function NumberInput({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {hint && <p className="text-xs text-gray-400 mb-1.5">{hint}</p>}
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">€</span>
        <input
          type="number"
          min={0}
          value={value || ""}
          placeholder="0.00"
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="cursor-pointer w-full border border-gray-200 rounded-xl pl-8 pr-4 py-3 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#0DA781] focus:border-[#0B8964] transition-all bg-white"
        />
      </div>
    </div>
  );
}