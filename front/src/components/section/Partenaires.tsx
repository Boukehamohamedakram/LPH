import { useNavigate } from "react-router-dom";
import Button from "../ui/Button";
import { useTrackVoirPartenairesHomepage } from "../../hooks/useTracking";
import type { LandingContent } from "../../hooks/useLandingContent";

interface PartnerCardProps { title: string; description: string; }

function PartnerCard({ title, description }: PartnerCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center">
      <h3 className="text-xl font-semibold text-[#0B8964] mb-2">{title}</h3>
      <p className="text-[#36394E] text-sm">{description}</p>
    </div>
  );
}

interface PartenaireProps { content: LandingContent; }

export default function Partenaires({ content }: PartenaireProps) {
  const navigate = useNavigate();
  const track = useTrackVoirPartenairesHomepage();

  const partners = [
    { title: content.partner1_title, description: content.partner1_description },
    { title: content.partner2_title, description: content.partner2_description },
    { title: content.partner3_title, description: content.partner3_description },
  ];

  return (
    <section className="w-full section-soft-bg pt-6 md:pt-16 px-4 md:px-14">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col items-center text-center">
        <p className="text-ml md:text-xl font-semibold bg-gradient-to-r from-[#0DA781] to-[#0B8964] bg-clip-text text-transparent mb-2">
          {content.partners_label}
        </p>
        <h2 className="text-3xl font-bold text-[#36394E] mb-6 leading-tight">
          {content.partners_title}
        </h2>
        <div className="bg-white rounded-xl shadow-md w-full p-6 text-left mb-12">
          <h4 className="text-lg font-bold text-[#36394E] mb-4">{content.partners_box_title}</h4>
          <p className="text-[#36394E] text-sm">{content.partners_box_text}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-10 w-full">
          {partners.map((p, i) => <PartnerCard key={i} {...p} />)}
        </div>
        <Button variant="primary" className="px-8 py-3" onClick={() => { track(); navigate("/associations"); }}>
          {content.partners_btn}
        </Button>
      </div>
    </section>
  );
}