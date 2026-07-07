import { useState } from "react";
import ArrowDownIcon from "../../assets/icons/arrowdown.svg";
import type { FAQAssociation, FAQZakat } from "../../types/faq.ts";

interface FAQEntries {
  title: string;
  text: string;
  items: FAQAssociation[] | FAQZakat[];
}

export default function FAQ({ title, text, items }: FAQEntries) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full section-soft-bg py-8 md:py-16 px-4 md:px-14">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#36394E] mb-4 leading-tight">
            {title}
          </h2>
          <p className="text-[#0B8964] text-center text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {text}
          </p>
        </div>

        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl border border-[#D7EEE7] bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-[#1F2937] text-base md:text-lg">
                  {item.question}
                </span>
                <img
                  src={ArrowDownIcon}
                  alt="Toggle"
                  className={`w-4 h-4 transition-transform duration-200 ${openIndex === index ? "rotate-180" : ""}`}
                />
              </button>

              <div className={`transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-96 pb-5" : "max-h-0"}`}>
                <div className="px-5 text-[#4B5563] text-sm leading-7">
                  {item.reponse}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}