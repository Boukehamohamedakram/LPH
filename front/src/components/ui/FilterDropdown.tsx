import { forwardRef } from "react";
import type { Ref } from "react";
import DropdownCheckbox from "./DropdownCheckBox";

interface FilterDropdownProps {
  label: string;
  options: string[];
  selected: string[];
  open?: boolean;
  setOpen?: (open: boolean) => void;
  toggleSelection: (value: string) => void;
  clear?: () => void;
}

const FilterDropdown = forwardRef<HTMLDivElement, FilterDropdownProps>(({
  label, options, selected, open = false, setOpen, toggleSelection, clear
}, ref: Ref<HTMLDivElement>) => {

  const btnClass = `flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition border cursor-pointer ${
    selected.length > 0
      ? "bg-[#0DA781] text-white border-[#0DA781]"
      : "bg-[#F5F5F5] text-[#36394E] border-[#F5F5F5] hover:border-gray-300"
  }`;

  return (
    <div ref={ref} className="relative">
      <button className={btnClass} onClick={() => setOpen?.(!open)}>
        {label}
        {selected.length > 0 && (
          <span className="bg-white text-[#0DA781] rounded-full w-4 h-4 flex items-center justify-center text-xs font-bold">
            {selected.length}
          </span>
        )}
        {options.length > 0 && <span className="text-xs opacity-70">▼</span>}
      </button>

      {open && options.length > 0 && (
        <div className="absolute mt-2 w-64 bg-white border border-gray-100 rounded-xl shadow-xl z-[1000]">
          <div className="max-h-56 overflow-auto p-1.5">
            {options.map((opt) => (
              <DropdownCheckbox
                key={opt}
                value={opt}
                checked={selected.includes(opt)}
                onChange={() => toggleSelection(opt)}
              />
            ))}
          </div>
          {selected.length > 0 && clear && (
            <div className="px-3 py-2 border-t border-gray-100">
              <button
                onClick={clear}
                className="text-xs text-gray-400 hover:text-[#0DA781] cursor-pointer transition"
              >
                Effacer ({selected.length})
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
});

export default FilterDropdown;