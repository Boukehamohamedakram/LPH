interface PaginationProps {
  currentPage: number;
  totalPages: number;
  goToPage: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, goToPage }: PaginationProps) {
  const btnBase = "w-9 h-9 rounded-xl flex items-center justify-center text-sm font-medium transition-all cursor-pointer";
  const btnActive = "bg-[#0B8964] text-white shadow-sm";
  const btnInactive = "bg-white text-[#36394E] border border-gray-200 hover:border-[#0B8964] hover:text-[#0B8964]";
  const btnNav = "bg-white text-[#36394E] border border-gray-200 hover:border-[#0B8964] hover:text-[#0B8964] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer";

  const getPageNumbers = () => {
    const pages: (number | "...")[] = [];
    if (totalPages <= 6) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1, 2, 3);
      if (currentPage > 4) pages.push("...");
      if (currentPage > 3 && currentPage < totalPages - 1) pages.push(currentPage);
      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-2 pt-2">
      <button className={`${btnBase} ${btnNav}`} onClick={() => goToPage(Math.max(1, currentPage - 1))} disabled={currentPage === 1}>←</button>
      {getPageNumbers().map((page, idx) =>
        page === "..." ? (
          <span key={idx} className="w-9 h-9 flex items-center justify-center text-sm text-gray-400">...</span>
        ) : (
          <button key={page} className={`${btnBase} ${currentPage === page ? btnActive : btnInactive}`} onClick={() => goToPage(page as number)}>
            {page}
          </button>
        )
      )}
      <button className={`${btnBase} ${btnNav}`} onClick={() => goToPage(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages}>→</button>
    </div>
  );
}