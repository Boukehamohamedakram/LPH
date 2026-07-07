import Stat from "../ui/Stat";
import Media, { hasMedia } from "../../utils/Media";
import type { LandingContent } from "../../hooks/useLandingContent";

interface Props { content: LandingContent; }

function Labelisees({ content }: Props) {
  const withMedia = hasMedia(content.labelisees_media);

  return (
    <section className="w-full section-soft-bg pt-6 md:pt-16 px-4 md:px-14">
      <div className="max-w-7xl mx-auto md:px-8">
        <div className={`flex flex-col gap-12 ${withMedia ? 'md:flex-row-reverse items-center' : 'items-center text-center'}`}>
          {withMedia && (
            <div className="flex-1">
              <Media media={content.labelisees_media} />
            </div>
          )}
          <div className={withMedia ? 'flex-1' : 'max-w-2xl'}>
            <h3 className={`text-ml md:text-xl font-semibold bg-gradient-to-r from-[#0DA781] to-[#0B8964] bg-clip-text text-transparent mb-2 ${withMedia ? 'md:text-left text-center' : ''}`}>
              {content.labelisees_label}
            </h3>
            <h2 className={`text-3xl font-bold text-[#36394E] mb-6 leading-tight ${withMedia ? 'md:text-left text-center' : ''}`}>
              {content.labelisees_title}
            </h2>
            <p className={`text-[#36394E] mb-10 leading-relaxed ${withMedia ? 'md:text-left text-center' : ''}`}>
              {content.labelisees_text}
            </p>
            {content.labelisees_stats.length > 0 && (
              <div className="grid gap-6 w-full" style={{ gridTemplateColumns: `repeat(${content.labelisees_stats.length}, minmax(0, 1fr))` }}>
                {content.labelisees_stats.map((s, i) => (
                  <Stat key={i} number={s.number} label={s.label} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Labelisees;