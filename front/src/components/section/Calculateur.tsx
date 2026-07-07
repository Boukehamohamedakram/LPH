import { useNavigate } from "react-router-dom";
import Button from "../ui/Button";
import check from "../../assets/icons/check.svg";
import type { LandingContent } from "../../hooks/useLandingContent";

interface CalculateurProps { content: LandingContent; }

export default function Calculateur({ content }: CalculateurProps) {
    const navigate = useNavigate();
    return (
        <section className="w-full section-soft-bg flex flex-col items-center pt-6 md:pt-16 px-4 md:px-20">

            <div
                style={{ background: "linear-gradient(135deg, #36394E, #0B8964)" }}
                className="rounded-3xl p-8 md:py-12 md:px-26 max-w-6xl w-full shadow-2xl relative overflow-hidden"
            >

                <div className="grid grid-cols-1 md:grid-cols-[55%_45%] gap-3 items-center">

                    <div className="flex-1 text-white">
                        <h2 className="text-3xl md:text-3xl font-bold mb-6 text-center md:text-left leading-tight">
                            {content.calculateur_title}
                        </h2>
                        <p className="text-white/60 text-sm text-center md:text-left leading-relaxed mb-6">
                            {content.calculateur_subtitle}
                        </p>
                        <div className="flex flex-col md:items-start items-center text-center md:text-left">
                            <ul className="space-y-3 mb-8 px-2">
                                {(content.calculateur_features ?? []).map((item, i) => (
                                    <li key={i} className="flex items-center gap-2 text-white/80 text-sm">
                                        <img src={check} alt="Check" className="w-5 h-5" />
                                        {item.label}
                                    </li>
                                ))}
                            </ul>
                            <Button variant="primary" onClick={() => { navigate("/calculateur-de-zakat") }}>
                                {content.calculateur_btn}
                            </Button>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl rotate-1  hidden md:block">
                        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                            <div className="flex items-center gap-2 mb-3">
                                <p className="text-sm font-bold text-[#36394E]">Vos avoirs</p>
                            </div>
                            {[
                                { label: "Liquidités & Épargne", value: "2 000 €", filled: true },
                                { label: "Or & Argent", value: "5 100 €", filled: true },
                                { label: "Investissements", value: "+ Ajouter", filled: false },
                            ].map((row) => (
                                <div
                                    key={row.label}
                                    className={`flex items-center justify-between px-3 py-2 rounded-xl mb-1.5 border-2 text-xs
                                    ${row.filled ? "border-[#0DA781] bg-[#F0FAF6]" : "border-gray-100 bg-white"}`}
                                >
                                    <span className={`font-semibold ${row.filled ? "text-[#0B8964]" : "text-gray-400"}`}>
                                        {row.label}
                                    </span>
                                    <span className={`font-black ${row.filled ? "text-[#0B8964]" : "text-gray-300"}`}>
                                        {row.value}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white rounded-2xl my-2 p-4 border-2 border-[#0DA781] shadow-sm">
                            <p className="text-xs font-semibold text-[#0B8964] mb-1">Montant de votre Zakat</p>
                            <p className="text-3xl font-black text-[#0B8964]">178 <span className="text-2xl">€</span></p>
                            <p className="text-xs text-[#0DA781] mt-1">à 2,5% sur une richesse nette de 7 100 €</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}