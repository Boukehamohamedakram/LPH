interface FormuleProps {
  title: string;
  subtitle: string;
}

export default function Formule({ title, subtitle }: FormuleProps) {
  return (
    <section className="relative">
      <div
        style={{ background: "linear-gradient(to bottom, #36394E, #0DA781)" }}
        className="mt-10 md:mt-18 pt-18 md:pt-16 px-4 sm:px-6 lg:px-10 h-[300px]">
        <div className="flex flex-col items-center justify-center text-center">
          <h1 className="text-3xl md:text-3xl font-bold text-white leading-tight mb-2">
            {title}
          </h1>
          <p className="text-white/80 text-base md:text-lg max-w-xl">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="w-full section-soft-bg h-[400px] md:h-[250px] " />

      <div className="absolute left-1/2 top-[180px] md:top-[160px] -translate-x-1/2 w-full max-w-2xl px-4">
        <div className="bg-white rounded-3xl shadow-2xl px-4 py-10 space-y-8">

          <div className="text-center space-y-5">
            <p className="text-[#36394E] text-sm leading-relaxed max-w-lg mx-auto">
              Votre total d'actifs{" "}
              <span className="font-semibold text-[#36394E] ">(C)</span>, moins vos dettes
              et dépenses immédiates{" "}
              <span className="font-semibold text-[#36394E] ">(D)</span>, correspond à votre
              patrimoine zakatable{" "}
              <span className="font-semibold text-[#36394E] ">(PZ)</span>
            </p>

            <div className="flex items-center justify-center gap-4">
              <div className="w-14 h-14 rounded-xl border-3 border-gray-800 flex items-center justify-center text-gray-800 font-bold text-lg">
                C
              </div>

              <span className="text-2xl text-[#0B8964] font-semibold">-</span>

              <div className="w-14 h-14 rounded-xl border-3 border-gray-800 flex items-center justify-center text-gray-800 font-bold text-lg">
                D
              </div>

              <span className="text-2xl text-[#0B8964] font-semibold">=</span>

              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-lg bg-[#1DAA7A] border-[#0B8964] border-3">
                PZ
              </div>
            </div>
          </div>

          <div className="h-[1px] bg-gradient-to-r 
            from-[rgba(0,0,0,0)] 
            via-[rgba(11,137,100,1)] 
            to-[rgba(0,0,0,0)]" />

          <div className="text-center space-y-5">
            <p className="text-[#36394E]  text-sm leading-relaxed max-w-lg mx-auto">
              Si votre patrimoine zakatable{" "}
              <span className="font-semibold text-[#36394E] ">(PZ)</span> est égal ou
              supérieur au Nisab et que vous le détenez au moins une année lunaire,
              la Zakat <span className="font-semibold text-[#36394E] ">(Z)</span> devient
              obligatoire.
            </p>

            <div className="flex items-center justify-center gap-4">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-lg bg-[#1DAA7A]  border-[#0B8964] border-3">
                PZ
              </div>

              <span className="text-2xl text-[#0B8964] font-semibold">x</span>

              <div className="w-14 h-14 rounded-xl border-3 bg-gray-800 flex items-center justify-center text-white font-bold text-md">
                2.5%
              </div>

              <span className="text-2xl text-[#0B8964] font-semibold">=</span>

              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-lg bg-[#1DAA7A]  border-[#0B8964] border-3">
                Z
              </div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}