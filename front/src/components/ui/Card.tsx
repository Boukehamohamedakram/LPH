import type { ReactNode } from "react";

interface CardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}

export default function Card({ icon, title, description, className = "" }: CardProps) {
  return (
        <div
      className={`
        group bg-white rounded-2xl border border-gray-100 p-6
        flex flex-row md:flex-col items-start md:items-center text-left md:text-center
        shadow-[0_2px_8px_rgba(0,0,0,0.06)]
        ${className}
      `}>

      <div className="bg-white rounded-full p-4 mr-4 md:mr-0 md:mb-4 flex items-center justify-center shadow shrink-0">
        {icon}
      </div>

      <div>
        <h3 className="text-xl font-bold text-[#36394E] mb-2">{title}</h3>
        <p className="text-[#36394E] text-sm">{description}</p>
      </div>

    </div>
  );
}