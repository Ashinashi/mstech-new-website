import logoImg from "@/assets/logo.png";
import msTechLogo from "@/assets/mstech-logo.png";

export const Logo = ({
  className = "",
  size = 100, // slightly reduced size
  isDark = false,
}: {
  className?: string;
  size?: number;
  isDark?: boolean;
}) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <img
      src={isDark ? msTechLogo : logoImg}
      alt="MS TECH Logo"
      style={{ width: size, height: size }}
      className={`object-contain`}
    />

    <div className="flex flex-col justify-center uppercase">
      <div className={`font-display text-2xl font-black leading-none tracking-[0.15em] ${isDark ? "text-black" : "text-white"}`}>
        MS TECH
      </div>
      <div className={`text-[0.65rem] font-bold leading-none mt-1 ${isDark ? "text-black/80" : "text-white"}`} style={{ letterSpacing: '0.205em' }}>
        Group of Industries
      </div>
    </div>
  </div>
);