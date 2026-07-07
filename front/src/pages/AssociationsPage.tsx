import Navbar from "../components/layout/Navbar.tsx";
import Footer from "../components/layout/Footer.tsx";
import FAQ from "../components/section/Faq.tsx";
import AssociationRecherche from "../components/section/AssociationRecherche.tsx";
import { getFAQAssociations } from "../api/faq.ts";
import type { FAQAssociation } from "../types/faq.ts";
import { useEffect, useState } from "react";

export default function AssociationsPage() {
  const [faqData, setFaqData] = useState<FAQAssociation[]>([]);

  useEffect(() => {
    getFAQAssociations().then(setFaqData);
  }, []);

  return (
    <div className="bg-white">
      <Navbar />

      <main className="font-sans">
        <section className="bg-[#F5FBF9] py-14 px-4 sm:px-6 lg:px-10">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-base font-semibold text-[#0DA781] mb-4">A vos côtés pour</p>
            <h1 className="text-4xl md:text-5xl font-bold text-[#36394E] mb-4 leading-tight text-center">
              Mieux donner
            </h1>
            <p className="text-base md:text-lg text-[#4B5563] max-w-3xl mx-auto leading-relaxed text-center">
              La plateforme de l’Humanitaire vous accompagne dans votre acte de générosité. Celui-ci commence par la découverte des associations qui agissent au quotidien sur les causes qui vous tiennent à coeur.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <img
                src="https://humanitaire.lesmusulmans.fr/wp-content/uploads/2024/11/pikaso_text-to-image_Candid-image-photography-natural-textures-highly-r-2.jpeg"
                alt="Humanitaire"
                className="w-full h-72 object-cover rounded-3xl shadow-lg"
              />
              <img
                src="https://humanitaire.lesmusulmans.fr/wp-content/uploads/2024/11/european-currency-banknotes-coins-scaled.jpg"
                alt="Donation"
                className="w-full h-72 object-cover rounded-3xl shadow-lg"
              />
            </div>
          </div>
        </section>

        <section className="section-soft-bg py-16 px-4 md:px-14">
          <div className="max-w-5xl mx-auto">
            <p className="text-sm uppercase tracking-[0.3em] text-[#0DA781] mb-4">LES ASSOCIATIONS</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#36394E] mb-3">
              Engagées vers l’excellence
            </h2>
            <p className="text-base md:text-lg text-[#4B5563] mb-8">
              avec la plateforme de l'Humanitaire
            </p>

            <div className="grid gap-4 md:grid-cols-2 mb-10">
              <div className="rounded-3xl bg-white p-6 shadow-sm border border-gray-100">
                <p className="font-semibold text-[#36394E]">Engagée pour un meilleur impact</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-sm border border-gray-100">
                <p className="font-semibold text-[#36394E]">Engagées pour une meilleure efficacité</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-sm border border-gray-100">
                <p className="font-semibold text-[#36394E]">Engagées pour une meilleure conformité</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-sm border border-gray-100">
                <p className="font-semibold text-[#36394E]">Engagées pour une meilleure éthique</p>
              </div>
            </div>

            <div className="space-y-6 text-[#4B5563] leading-relaxed mb-10">
              <p>
                L’appellation « Engagée vers l’excellence » est décernée aux associations qui choisissent de nous soutenir par le biais de leur engagement aux côtés de la plateforme de l’Humanitaire. En s’engageant à nos côtés, elles bénéficient des services développés par la plateforme de l’Humanitaire, ainsi elles contribuent activement à la montée en compétences du secteur de la philanthropie islamique. <strong>Ce titre honore leur engagement à nos côtés, reflétant leur volonté de promouvoir et de s’engager vers l’excellence et l’efficacité au sein de leurs initiatives humanitaires,</strong> sans pour autant engager la responsabilité de la plateforme de l’Humanitaire sur la conformité et l’impact positif de leurs projets.
              </p>
              <p>
                <strong>En devenant « Engagées vers l’excellence », ces associations s’inscrivent dans une dynamique de partage d’expériences.</strong> Elles contribuent ainsi à l’identification des besoins et des pratiques des acteurs. Leur contribution au fil des échanges avec la plateforme de l’Humanitaire, aide à identifier les solutions à développer pour mener à bien les actions de solidarité, en toute conformité et efficacité.
              </p>
              <p>
                <strong>Leur engagement témoigne d’une sincère volonté d’oeuvrer au développement positif du secteur.</strong> Elles jouent un rôle crucial pour l’avenir de la philanthropie islamique en France in sha Allah.
              </p>
            </div>

            <div className="mt-12 rounded-3xl bg-[#0DA781] px-6 py-10 text-white shadow-lg">
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <span>💚</span>
                Découvrez les associations partenaires engagées vers l’excellence
              </h3>
            </div>
          </div>
        </section>

        <AssociationRecherche
          title=""
          subtitle="Trouvez une association qui correspond à vos priorités de don."
        />

        <section className="bg-[#F5FBF9] py-16 px-4 md:px-14">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#36394E] mb-4 flex flex-wrap items-center gap-3">
              <span>💡</span>
              Des conseils pour bien donner !
              <span>🫶</span>
            </h2>
            <p className="text-base md:text-lg text-[#4B5563] max-w-3xl leading-relaxed">
              Découvrez notre sélection de conseils, podcasts et articles pour mieux comprendre l’impact de votre don et maximiser son efficacité. Parce que chaque geste compte, nous vous aidons à donner en toute confiance et à faire la différence. Swipez pour en savoir plus !
            </p>
          </div>
        </section>

        <FAQ
          title="Questions les plus fréquentes"
          text="Retrouvez les réponses aux questions les plus fréquentes concernant les associations partenaires et le processus de don."
          items={faqData}
        />
      </main>

      <Footer />
    </div>
  );
}
