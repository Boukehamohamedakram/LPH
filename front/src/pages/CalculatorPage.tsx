import Navbar from "../components/layout/Navbar.tsx";
import Footer from "../components/layout/Footer.tsx";
import FAQ from "../components/section/Faq.tsx";
import Formule from "../components/section/Formule.tsx";
import Conditions from "../components/section/Conditions.tsx";
import Nissab from "../components/section/Nissab.tsx";
import Hawl from "../components/section/Hawl.tsx";
import ZakatCalculateur from "../components/calculator/ZakatCalculateur.tsx";
import WhyLabelisees from "../components/section/WhyLabelisees.tsx";
import { getFAQZakat } from "../api/faq.ts";
import type { FAQZakat } from "../types/faq.ts";
import { useEffect, useState } from "react";
import { useZakatContent } from "../hooks/useZakatContent.ts";

function CalculatorPage() {
  const [faqData, setFaqData] = useState<FAQZakat[]>([]);
  const { content, loading } = useZakatContent();

  useEffect(() => {
    getFAQZakat().then(setFaqData);
  }, []);

  if (loading || !content) return null;

  return (
    <div>
      <Navbar />
      <Formule
        title={content.formule_title}
        subtitle={content.formule_subtitle}
      />
      <Conditions
        title={content.conditions_title}
        subtitle={content.conditions_subtitle}
        card1={{ title: content.condition1_title, desc: content.condition1_desc, icon: content.condition1_icon }}
        card2={{ title: content.condition2_title, desc: content.condition2_desc, icon: content.condition2_icon }}
        card3={{ title: content.condition3_title, desc: content.condition3_desc, icon: content.condition3_icon }}
      />
      <Nissab
        description={content.nissab_description}
        image={content.nissab_image}
      />
      <Hawl
        description={content.hawl_description}
        image={content.hawl_image}
      />
      <ZakatCalculateur url={content.why_btn_url} />
      <WhyLabelisees
        title={content.why_title}
        subtitle={content.why_subtitle}
        boxTitle={content.why_box_title}
        boxText={content.why_box_text}
        btnLabel={content.why_btn_label}
        btnUrl={content.why_btn_url}
        card1={{ title: content.why_card1_title, desc: content.why_card1_desc, icon: content.why_card1_icon }}
        card2={{ title: content.why_card2_title, desc: content.why_card2_desc, icon: content.why_card2_icon }}
        card3={{ title: content.why_card3_title, desc: content.why_card3_desc, icon: content.why_card3_icon }}
        labelTitle={content.why_label_title}
        labelText={content.why_label_text}
        labelMedia={content.why_label_media}
        labelCard1={{ title: content.why_label_card1_title, desc: content.why_label_card1_desc, icon: content.why_label_card1_icon }}
        labelCard2={{ title: content.why_label_card2_title, desc: content.why_label_card2_desc, icon: content.why_label_card2_icon }}
        labelCard3={{ title: content.why_label_card3_title, desc: content.why_label_card3_desc, icon: content.why_label_card3_icon }}
        labelCard4={{ title: content.why_label_card4_title, desc: content.why_label_card4_desc, icon: content.why_label_card4_icon }}
      />
      <FAQ
        title={content.faq_title}
        text={content.faq_subtitle}
        items={faqData}
      />
      <Footer />
    </div>
  );
}

export default CalculatorPage;