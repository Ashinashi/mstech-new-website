import logoImg from "@/assets/logo.png";

export const Logo = ({
  className = "",
  size = 120, // increased default size
}: {
  className?: string;
  size?: number;
}) => (
  <div className={`flex items-center gap-4 ${className}`}>
    <img
      src={logoImg}
      alt="MS TECH Logo"
      style={{ width: size, height: size }}
      className="object-contain"
    />

    <div className="leading-none">
      <div className="font-display text-2xl font-extrabold tracking-[0.25em]">
        MS TECH
      </div>

      <div className="text-[11px] uppercase tracking-[0.4em] text-primary-glow/80 mt-1">
        Group of Industries
      </div>
    </div>
  </div>
);