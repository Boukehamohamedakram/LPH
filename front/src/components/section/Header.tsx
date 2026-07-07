interface HeaderProps {
  title: string;
  subtitle: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <section className="relative">
      <div
        style={{ background: "linear-gradient(to bottom, #36394E, #0DA781)" }}
        className="mt-10 md:mt-18 py-8 md:py-16 px-4 sm:px-6 lg:px-10"
      >
        <div className="flex flex-col items-center justify-center text-center">
          <h1 className="text-3xl md:text-3xl font-bold text-white leading-tight mb-2">
            {title}
          </h1>
          <p className="text-white/80 text-base md:text-lg max-w-xl">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}