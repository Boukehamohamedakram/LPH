import Button from "../ui/Button";
import { useNavigate } from "react-router-dom";
import type { LandingContent } from "../../hooks/useLandingContent";

interface Props { content: LandingContent; }

function isExternal(url: string) {
  return url.startsWith("http://") || url.startsWith("https://");
}

export default function Hero({ content }: Props) {
  const navigate = useNavigate();

  const handleClick = (link: string) => {
    if (isExternal(link)) {
      window.open(link, "_blank", "noopener,noreferrer");
    } else {
      navigate(link);
    }
  };

  return (
    <section
      style={{ background: "linear-gradient(to bottom, #36394E, #0DA781)" }}
      className="w-full mt-10 md:mt-18 py-8 md:py-16 px-4 sm:px-6 lg:px-10"
    >
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
        <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
          {content.hero_title_1}
        </h1>
        <h1
          style={{ backgroundImage: "linear-gradient(to right, #0DA781, #0B8964)" }}
          className="text-3xl md:text-5xl font-bold [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent] text-transparent"
        >
          {content.hero_title_2}
        </h1>
        <p className="text-white/80 text-base md:text-lg max-w-xl">
          {content.hero_subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <Button variant="primary" onClick={() => handleClick(content.hero_btn_primary_link)}>
            {content.hero_btn_primary}
          </Button>
          <Button variant="secondaryWhite" onClick={() => handleClick(content.hero_btn_secondary_link)}>
            {content.hero_btn_secondary}
          </Button>
        </div>
      </div>
    </section>
  );
}