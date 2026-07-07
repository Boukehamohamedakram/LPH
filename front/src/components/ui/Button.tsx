type ButtonVariant = "primary" | "secondaryWhite" | "secondaryGreen" | "card";

type ButtonProps = {
  children: React.ReactNode;
  variant?: ButtonVariant;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
};

export default function Button({
  children,
  variant = "primary",
  onClick,
  className = "",
  disabled = false,
  type = "button",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ease-in-out cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed";

  const variants: Record<ButtonVariant, string> = {
    primary: `
      text-white
      bg-[#0B8964]
      shadow-[0_1px_2px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.15)]
      hover:bg-[#0DA781]
      hover:shadow-[0_4px_12px_rgba(11,137,100,0.35)]
      active:scale-[0.98]
      active:shadow-none
    `,
    secondaryWhite: `
      text-white
      border border-white/40
      bg-white/10
      backdrop-blur-sm
      hover:bg-white/20
      hover:border-white/60
      active:scale-[0.98]
    `,
    secondaryGreen: `
      text-[#0B8964]
      border border-[#C3E8D9]
      bg-white
      hover:bg-[#E8F5E9]
      hover:border-[#0DA781]
      active:scale-[0.98]
    `,
    card: `
      text-[#0B8964]
      border border-[#C3E8D9]
      bg-white
      hover:bg-[#0B8964]
      hover:text-white
      hover:border-[#0B8964]
      active:scale-[0.98]
    `,
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}