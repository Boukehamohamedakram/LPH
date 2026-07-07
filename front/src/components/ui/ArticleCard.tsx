import Calendar from "../../assets/icons/calendar.svg";
import Clock from "../../assets/icons/clock.svg";

interface ArticleCardProps {
  image?: string;           
  date?: string;            
  time?: string;           
  title: string;
  description: string;
  link: string;
}

export default function ArticleCard({
  image,
  date,
  time,
  title,
  description,
  link,
}: ArticleCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300 mb-2">
      
      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover"
        />
      )}

      <div className="p-6 flex flex-col gap-3">
        {(date || time) && (
          <div className="flex items-center gap-4 text-[#36394E] text-xs opacity-70">
            {date && (
              <span className="flex items-center gap-1">
                <img src={Calendar} alt="Calendar" className="w-4 h-4" />
                {date} 
              </span>
            )}
            {date && time && (
              <span className="flex items-center ">
              |              </span>
            )}
            {time && (
              <span className="flex items-center gap-1">
                <img src={Clock} alt="Clock" className="w-4 h-4" />
                {time}
              </span>
            )}
          </div>
        )}

        <h3 className="text-[#36394E] font-bold text-lg">{title}</h3>

        <p className="text-gray-600 text-sm line-clamp-3">{description}</p>

        <a
          href={link}
          className="mt-2 text-[#0DA781] font-semibold hover:underline inline-flex items-center gap-1"
        >
          Lire l'article →
        </a>
      </div>
    </div>
  );
}