import Image from "next/image";

interface LogoProps {
  className?: string;
  variant?: "dark" | "light" | "symbol";
  context?: "nav" | "footer";
}

export function Logo({ className = "", variant = "dark", context = "nav" }: LogoProps) {
  const dimensions = context === "footer" 
    ? { width: 320, height: 100, maxH: "max-h-[80px] md:max-h-[100px]" }
    : { width: 160, height: 40, maxH: "max-h-[42px] md:max-h-[48px]" };

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image
        src="/HLogo.png"
        alt="Marketing Flash"
        width={dimensions.width}
        height={dimensions.height}
        className={`object-contain w-auto h-auto ${dimensions.maxH}`}
        priority
      />
    </div>
  );
}
