import { useState, useRef } from "react";
import StepIndicator, { type Step } from "../ui/StepIndicator";
import Button from "../ui/Button";
import { useMetalRates } from "../../hooks/useMetals";
import { useZakatYears } from "../../hooks/useZakatYears";
import type { CalendarType, AnniversaryType, NisabType, Assets, Debts, ForeignCurrency, GoldSilverReserves } from "./types";
import Step1 from "./steps/Calendar";
import Step2 from "./steps/Date";
import Step3 from "./steps/Nissab";
import Step4 from "./steps/Assets";
import Step5 from "./steps/GoldSilver";
import Step6 from "./steps/Debts";
import Step7 from "./steps/ForeignCurrency";
import Step8 from "./steps/Result";

const LUNAR_RATE = 0.025;
const SOLAR_RATE = 0.02577;

interface Props{
  url : string,
}

export default function ZakatCalculateur({url} : Props) {
  const topRef = useRef<HTMLDivElement | null>(null);
  const [step, setStep] = useState<Step>(1);
  const [calendar, setCalendar] = useState<CalendarType | null>(null);
  const [anniversary, setAnniversary] = useState<AnniversaryType | null>(null);
  const [nisabType, setNisabType] = useState<NisabType>("silver");
  const [assets, setAssets] = useState<Assets>({ cash: 0, gold: 0, silver: 0, investments: 0, business: 0, crypto: 0 });
  const [debts, setDebts] = useState<Debts>({ loans: 0, mortgageBalance: 0, otherDebts: 0 });
  const [zakatDate, setZakatDate] = useState<string | null>(null);
  const [currencies, setCurrencies] = useState<ForeignCurrency>({ usd: 0, gbp: 0, other: 0 });
  const [reserves, setReserves] = useState<GoldSilverReserves>({ goldGrams: 0, silverGrams: 0 });

  const { years: zakatYears, loading: loadingZakatYears, error: errorZakatYears } = useZakatYears();
  const { gold, silver, loading } = useMetalRates();

  const updateCurrency = (key: keyof ForeignCurrency, val: number) =>
    setCurrencies((c) => ({ ...c, [key]: val }));

  const updateReserve = (key: keyof GoldSilverReserves, grams: number) =>
    setReserves((r) => ({ ...r, [key]: grams }));

  const GOLD_NISAB_EUR = gold ? gold * 85 : 0;
  const SILVER_NISAB_EUR = silver ? silver * 595 : 0;
  const rate = calendar === "lunaire" ? LUNAR_RATE : SOLAR_RATE;
  const nisabThreshold = nisabType === "silver" ? SILVER_NISAB_EUR : GOLD_NISAB_EUR;

  const totalReserves =
    (reserves.goldGrams * (gold ?? 0)) +
    (reserves.silverGrams * (silver ?? 0));

  const totalConverted = Object.values(currencies).reduce((a, b) => a + b, 0);
  const totalAssets = Object.values(assets).reduce((a, b) => a + b, 0) + totalConverted + totalReserves;
  const totalDebts = Object.values(debts).reduce((a, b) => a + b, 0);
  const netWealth = Math.max(0, totalAssets - totalDebts);
  const zakatDue = netWealth >= nisabThreshold ? netWealth * rate : 0;
  const isZakatDue = zakatDue > 0;

const next = () => {
  setStep((s) => Math.min(8, s + 1) as Step);
  topRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};

const back = () => {
  setStep((s) => Math.max(1, s - 1) as Step);
  topRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};
  const updateAsset = (key: keyof Assets, val: number) => setAssets((a) => ({ ...a, [key]: val }));
  const updateDebt = (key: keyof Debts, val: number) => setDebts((d) => ({ ...d, [key]: val }));

  const handleReset = () => {
    setStep(1);
    setAssets({ cash: 0, gold: 0, silver: 0, investments: 0, business: 0, crypto: 0 });
    setDebts({ loans: 0, mortgageBalance: 0, otherDebts: 0 });
    setReserves({ goldGrams: 0, silverGrams: 0 });
    setCurrencies({ usd: 0, gbp: 0, other: 0 });
  };


  return (
    <section className="min-h-screen section-soft-bg flex items-start justify-center py-8 px-4">
      <div ref={topRef} className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col items-center text-center">
        <h2 className="text-3xl md:text-3xl font-bold text-[#36394E] leading-tight">
          Calculez le montant de votre Zakat
        </h2>

        <StepIndicator current={step} />

        <div className="w-full max-w-2xl mx-auto">
          {step === 1 && <Step1 calendar={calendar} setCalendar={setCalendar} />}
          {step === 2 && (
            <Step2
              calendar={calendar}
              anniversary={anniversary}
              setAnniversary={setAnniversary}
              zakatDate={zakatDate}
              setZakatDate={setZakatDate}
              zakatYears={zakatYears}
              loadingZakatYears={loadingZakatYears}
              errorZakatYears={errorZakatYears}
              onChangeCalendar={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <Step3
              nisabType={nisabType}
              setNisabType={setNisabType}
              gold={gold}
              silver={silver}
              loading={loading}
              GOLD_NISAB_EUR={GOLD_NISAB_EUR}
              SILVER_NISAB_EUR={SILVER_NISAB_EUR}
            />
          )}
          {step === 4 && (
            <Step4 assets={assets} totalAssets={totalAssets} updateAsset={updateAsset} />
          )}
          {step === 5 && (
            <Step5
              reserves={reserves}
              totalReserves={totalReserves}
              goldRate={gold}
              silverRate={silver}
              loading={loading}
              updateReserve={updateReserve}
            />
          )}
          {step === 6 && (
            <Step6 debts={debts} totalDebts={totalDebts} updateDebt={updateDebt} />
          )}
          {step === 7 && (
            <Step7
              currencies={currencies}
              totalConverted={totalConverted}
              updateCurrency={updateCurrency}
            />
          )}
          {step === 8 && (
            <Step8
              isZakatDue={isZakatDue}
              zakatDue={zakatDue}
              rate={rate}
              netWealth={netWealth}
              calendar={calendar}
              zakatDate={zakatDate}
              nisabType={nisabType}
              nisabThreshold={nisabThreshold}
              totalAssets={totalAssets}
              totalDebts={totalDebts}
              onReset={handleReset}
              url={url}
            />
          )}

          <div className={`flex mt-8 gap-3 ${step === 1 ? "justify-end" : "justify-between"}`}>
            {step > 1 && (
              <Button variant="secondaryGreen" onClick={back} className="flex items-center">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <p>Retour</p>
              </Button>
            )}
            {step < 8 && (
              <Button variant="primary" onClick={next} className="flex items-center">
                <p>{step === 7 ? "Voir les résultats" : "Continuer"}</p>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}