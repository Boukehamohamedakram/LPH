import InfoBox from "../../ui/InfoBox";
import SelectCard from "../../ui/SelectCard";
import { type CalendarType } from "../types";
import { useCalendarContent } from "../../../hooks/useCalculatorContent";

interface Props {
  calendar: CalendarType | null;
  setCalendar: (c: CalendarType) => void;
}

export default function Calendar({ calendar, setCalendar }: Props) {
  const { content } = useCalendarContent();

  if (!content) return null;

  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="text-center mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#36394E] mb-2">
          {content.calendar_page_title}
        </h2>
        <p className="text-sm sm:text-base text-gray-500">
          {content.calendar_page_subtitle}
        </p>
      </div>

      <InfoBox
        icon={
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <circle cx="12" cy="12" r="10" strokeWidth={2} />
            <path strokeLinecap="round" d="M12 16v-4M12 8h.01" strokeWidth={2} />
          </svg>
        }
        title={content.calendar_infobox_title}
      >
        <span dangerouslySetInnerHTML={{ __html: content.calendar_infobox_body }} />
      </InfoBox>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SelectCard
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
            </svg>
          }
          title={content.calendar_lunar_title}
          subtitle={content.calendar_lunar_subtitle}
          selected={calendar === "lunaire"}
          onClick={() => setCalendar("lunaire")}
        />
        <SelectCard
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <circle cx="12" cy="12" r="5" strokeWidth={2} />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          }
          title={content.calendar_solar_title}
          subtitle={content.calendar_solar_subtitle}
          selected={calendar === "solaire"}
          onClick={() => setCalendar("solaire")}
        />
      </div>
    </div>
  );
}