type StatProps = {
  number:     string;
  label:      string;
  size?:      "xs" | "sm" | "md" | "lg";
  labelSize?: "xs" | "sm" | "md" | "lg";
};

export default function Stat({
  number,
  label,
  size      = "md",
  labelSize = "sm",
}: StatProps) {

  const sizeClasses = {
    xs: "text-xs ",
    sm: "text-sm  md:text-base",
    md: "text-lg  md:text-3xl",
    lg: "text-xl md:text-5xl",
  };

  return (
    <div>
      {number && (
        <p className={`${sizeClasses[size]} font-bold text-[#0B8964] leading-tight`}>
          {number}
        </p>
      )}
      <p className={`${sizeClasses[labelSize]} text-[#A0A0A0] leading-snug`}>
        {label}
      </p>
    </div>
  );
}