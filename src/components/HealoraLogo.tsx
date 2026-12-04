export interface HealoraLogoProps {
  variant?: "light" | "dark";
}

export function HealoraLogo({ variant = "light" }: HealoraLogoProps) {
  const textColor = variant === "dark" ? "text-[#FFFFFF]" : "text-[#17243B]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src="/images/healora-symbol.png"
        alt="Healora symbol"
        className="w-8 h-8 object-contain shrink-0"
      />
      <span
        className={`font-display text-2xl font-semibold tracking-tight leading-none ${textColor}`}
      >
        Healora
      </span>
    </span>
  );
}
