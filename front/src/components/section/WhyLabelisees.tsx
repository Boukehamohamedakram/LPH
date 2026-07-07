import Card from "../ui/Card";
import Media, { hasMedia } from "../../utils/Media";
import { DynamicIcon } from "../../utils/icons";
import { type MediaField } from "../../hooks/useAboutContent";

interface CardProp {
  title: string;
  desc:  string;
  icon:  string;
}

interface WhyLabeliseesProps {
  title:    string;
  subtitle: string;
  boxTitle: string;
  boxText:  string;
  btnLabel: string;
  btnUrl:   string;
  card1: CardProp;
  card2: CardProp;
  card3: CardProp;
  labelTitle: string;
  labelText:  string;
  labelMedia: MediaField;
  labelCard1: CardProp;
  labelCard2: CardProp;
  labelCard3: CardProp;
  labelCard4: CardProp;
}

export default function WhyLabelisees({
  title, subtitle,
  boxTitle, boxText,
  btnLabel, btnUrl,
  card1, card2, card3,
  labelTitle, labelText, labelMedia,
  labelCard1, labelCard2, labelCard3, labelCard4,
}: WhyLabeliseesProps) {

  const withLabelMedia = hasMedia(labelMedia);

  return (
    <section className="w-full section-soft-bg pt-6 md:pt-16 px-4 md:px-14">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col items-center text-center">

        <h2 className="text-3xl font-bold text-[#36394E] mb-6 leading-tight">
          {title}
        </h2>
        <p className="md:text-lg max-w-3xl font-semibold text-[#0B8964] mb-6">
          {subtitle}
        </p>

        <div className="bg-white rounded-xl shadow-md w-full p-6 text-left mb-12">
          <h4 className="text-lg font-bold text-[#36394E] mb-4">{boxTitle}</h4>
          <p className="text-[#36394E] text-sm">{boxText}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {[card1, card2, card3].map((card, i) => (
            <Card key={i} icon={<DynamicIcon name={card.icon} />} title={card.title} description={card.desc} />
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-10">
        <a
          href={btnUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-[#0B8964] shadow-[0_1px_2px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.15)] hover:bg-[#0DA781] hover:shadow-[0_4px_12px_rgba(11,137,100,0.35)] active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          {btnLabel}
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className={`flex flex-col gap-12 py-8 md:py-16 ${withLabelMedia ? 'md:flex-row items-center' : 'items-center text-center'}`}>
          <div className={withLabelMedia ? 'flex-1' : 'max-w-2xl'}>
            <h2 className={`text-xl md:text-2xl font-bold text-[#36394E] mb-6 leading-tight ${withLabelMedia ? 'md:text-left text-center' : ''}`}>
              {labelTitle}
            </h2>
            <p className={`text-[#36394E] mb-10 leading-relaxed ${withLabelMedia ? 'md:text-left text-center' : ''}`}>
              {labelText}
            </p>
          </div>
          {withLabelMedia && (
            <div className="flex-1">
              <Media media={labelMedia} />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full">
          {[labelCard1, labelCard2, labelCard3, labelCard4].map((card, i) => (
            <Card key={i} icon={<DynamicIcon name={card.icon} />} title={card.title} description={card.desc} />
          ))}
        </div>
      </div>
    </section>
  );
}