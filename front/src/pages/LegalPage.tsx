import Navbar from "../components/layout/Navbar.tsx";
import Footer from "../components/layout/Footer.tsx";
import { useLegalContent } from "../hooks/useLegalContent";
import Loader from "../components/ui/Loader.tsx";

function LegalPage() {
  const { content, loading } = useLegalContent();

  if (loading || !content) return (
    <Loader/>
  );

  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 mt-10 md:mt-18">

        <h2 className="text-3xl font-bold text-[#36394E] leading-tight mb-10">
          {content.title}
        </h2>

        {content.sections.map((section, i) => (
          <div key={i} className="mb-10">
            <h3 className="text-xl font-semibold text-[#36394E] mb-4">
              {section.subtitle}
            </h3>
            {section.content
              .split(/\n\n+/)
              .filter(Boolean)
              .map((paragraph, j) => (
                <p key={j} className="text-[#36394E] leading-relaxed mb-3">
                  {paragraph.trim()}
                </p>
              ))}
          </div>
        ))}

      </div>
      <Footer />
    </div>
  );
}

export default LegalPage;