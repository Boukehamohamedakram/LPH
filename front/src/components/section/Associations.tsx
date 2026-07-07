import Card from "../ui/Card";
import { DynamicIcon } from "../../utils/icons";
import x from "../../assets/icons/x.svg";

import { getAssociationsPreviews } from "../../api/association";
import type { Association } from "../../types/association";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/swiper-bundle.css";
import { useEffect, useState } from "react";
import type { notGaranteedItem } from "../../hooks/useAssociationsContent";

interface CardProp { title: string; desc: string; icon: string; }

interface AssociationsProps {
    cardsTitle: string;
    cardsSubtitle: string;
    card1: CardProp;
    card2: CardProp;
    card3: CardProp;
    notGuaranteedTitle: string;
    notGuaranteedItems: notGaranteedItem[];
}

export default function Associations({
    cardsTitle, cardsSubtitle,
    card1, card2, card3,
    notGuaranteedTitle, notGuaranteedItems
}: AssociationsProps) {

    const [associations, setAssociations] = useState<Association[]>([]);

    useEffect(() => {
        getAssociationsPreviews().then((data) => setAssociations(data));
    }, []);

    return (
        <section className="w-full section-soft-bg pt-6 md:pt-16 px-4 md:px-14">
            <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col items-center text-center">

                <h2 className="text-3xl md:text-3xl font-bold text-[#36394E] mb-6 leading-tight">
                    {cardsTitle}
                </h2>

                <p className="md:text-lg max-w-3xl font-semibold text-[#0B8964] mb-6">
                    {cardsSubtitle}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full my-10">
                    {[card1, card2, card3].map((card, i) => (
                        <Card
                            key={i}
                            icon={<DynamicIcon name={card.icon} />}
                            title={card.title}
                            description={card.desc}
                        />
                    ))}
                </div>

                <div className="bg-white rounded-xl shadow-md w-full p-6 text-left mb-12">
                    <h4 className="text-lg font-bold text-[#36394E] mb-4">
                        {notGuaranteedTitle}
                    </h4>

                    <ul className="space-y-3 font-semibold">
                        {notGuaranteedItems.map((item, i) => (
                            <li key={i} className="flex items-center gap-2 text-[#36394E] text-sm">
                                <img src={x} alt="X" className="w-3 h-3" />
                                {item.label}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="w-full">
                    <Swiper
                        modules={[Autoplay, FreeMode]}
                        loop={true}
                        speed={3000}
                        spaceBetween={15}
                        freeMode={true}
                        autoplay={{
                            delay: 0,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        allowTouchMove={false}
                        breakpoints={{
                            0: { slidesPerView: 2 },
                            640: { slidesPerView: 3 },
                            1024: { slidesPerView: 4 },
                            1280: { slidesPerView: 6 },
                        }}
                    >
                        {associations.map((association, i) => (
                            <SwiperSlide key={i}>
                                <a
                                    href={association.site_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block bg-white rounded-xl shadow-md p-4 flex flex-col items-center text-center
             hover:shadow-lg hover:scale-105 transition-transform transition-shadow duration-300 mb-4 w-36 md:w-42 flex-1"
                                >
                                    <img
                                        src={association.logo}
                                        alt={association.nom}
                                        className="w-24 h-24 object-cover rounded-md mb-4"
                                    />
                                    <h3 className="text-lg font-bold text-[#36394E]">
                                        {association.nom}
                                    </h3>
                                </a>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

            </div>
        </section>
    );
}