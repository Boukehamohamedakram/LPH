import Card from "../ui/Card";
import { DynamicIcon } from "../../utils/icons"

interface CardProp { title: string; desc: string; icon: string; }
interface ConditionsProps {
  title: string;
  subtitle: string;
  card1: CardProp;
  card2: CardProp;
  card3: CardProp;
}

export default function Conditions({ title, subtitle, card1, card2, card3 }: ConditionsProps) {
  return (
    <section className="w-full section-soft-bg pt-6 md:pt-16 px-4 md:px-14">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col items-center text-center">

        <h2 className="text-3xl md:text-3xl font-bold text-[#36394E] mb-6 leading-tight">
          {title}
        </h2>

        <p className="md:text-lg max-w-3xl font-semibold bg-[#0B8964] bg-clip-text text-transparent mb-2">
          {subtitle}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 m-10 w-full">
          {[card1, card2, card3].map((card, i) => (
            <Card
              key={i}
              icon={<DynamicIcon name={card.icon} />}
              title={card.title}
              description={card.desc}
            />
          ))}
        </div>

      </div>
    </section>
  );
}