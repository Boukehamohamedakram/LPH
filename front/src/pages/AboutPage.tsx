import Header from "../components/section/Header";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Card from "../components/ui/Card";
import Media, {hasMedia} from "../utils/Media";
import { useAboutContent } from "../hooks/useAboutContent";
import { DynamicIcon } from "../utils/icons";
import Loader from "../components/ui/Loader";

export default function About() {
  const { content, loading } = useAboutContent();

  if (loading || !content) return (
    <Loader/>
  );

  const section1HasMedia = hasMedia(content.section_1_media);
  const section2HasMedia = hasMedia(content.section_2_media);

  return (
    <>
      <Navbar />
      <Header title={content.header_title} subtitle={content.header_subtitle} />

      <section className="w-full section-soft-bg pt-6 md:pt-16 px-4 md:px-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className={`flex flex-col gap-12 ${section1HasMedia ? 'md:flex-row items-center' : 'items-center text-center'}`}>
            <div className={section1HasMedia ? 'flex-1' : 'max-w-2xl'}>
              <h3 className={`text-ml md:text-xl font-semibold bg-gradient-to-r from-[#0DA781] to-[#0B8964] bg-clip-text text-transparent mb-2 ${section1HasMedia ? 'md:text-left text-center' : ''}`}>
                {content.section_1_label}
              </h3>
              <h2 className={`text-3xl font-bold text-[#36394E] mb-6 leading-tight ${section1HasMedia ? 'md:text-left text-center' : ''}`}>
                {content.section_1_title}
              </h2>
              <p className={`text-[#36394E] mb-10 leading-relaxed ${section1HasMedia ? 'md:text-left text-center' : ''}`}>
                {content.section_1_text}
              </p>
            </div>
            {section1HasMedia && (
              <div className="flex-1">
                <Media media={content.section_1_media} />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="w-full section-soft-bg pt-6 md:pt-16 px-4 md:px-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold text-[#36394E] mb-6 leading-tight">
            {content.cards_title}
          </h2>
          <p className="md:text-lg max-w-3xl font-semibold text-[#0B8964] mb-6">
            {content.cards_subtitle}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full my-10">
            <Card icon={<DynamicIcon name={content.card1_icon} />} title={content.card1_title} description={content.card1_desc} />
            <Card icon={<DynamicIcon name={content.card2_icon} />} title={content.card2_title} description={content.card2_desc} />
            <Card icon={<DynamicIcon name={content.card3_icon} />} title={content.card3_title} description={content.card3_desc} />
          </div>
        </div>
      </section>

      <section className="w-full section-soft-bg pt-6 md:pt-16 px-4 md:px-14 mb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className={`flex flex-col gap-12 ${section2HasMedia ? 'md:flex-row-reverse items-center' : 'items-center text-center'}`}>
            <div className={section2HasMedia ? 'flex-1' : 'max-w-2xl'}>
              <h3 className={`text-ml md:text-xl font-semibold bg-gradient-to-r from-[#0DA781] to-[#0B8964] bg-clip-text text-transparent mb-2 ${section2HasMedia ? 'md:text-left text-center' : ''}`}>
                {content.section_2_label}
              </h3>
              <h2 className={`text-3xl font-bold text-[#36394E] mb-6 leading-tight ${section2HasMedia ? 'md:text-left text-center' : ''}`}>
                {content.section_2_title}
              </h2>
              <p className={`text-[#36394E] mb-10 leading-relaxed ${section2HasMedia ? 'md:text-left text-center' : ''}`}>
                {content.section_2_text}
              </p>
            </div>
            {section2HasMedia && (
              <div className="flex-1">
                <Media media={content.section_2_media} />
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}