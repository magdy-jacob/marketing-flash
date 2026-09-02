import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

const logos = [
  { name: "Coca-Cola", src: "/logos/coca-cola.svg" },
  { name: "Pepsi", src: "/logos/pepsi.svg" },
  { name: "Nike", src: "/logos/nike.svg" },
  { name: "Adidas", src: "/logos/adidas.svg" },
  { name: "Samsung", src: "/logos/samsung.svg" },
  { name: "Spotify", src: "/logos/spotify.svg" },
  { name: "Airbnb", src: "/logos/airbnb.svg" },
  { name: "Netflix", src: "/logos/netflix.svg" },
  { name: "McDonald's", src: "/logos/mcdonalds.svg" },
  { name: "Amazon", src: "/logos/amazon.svg" },
];

interface ClientLogosSectionProps {
  className?: string;
  label?: string;
}

export function ClientLogosSection({ className, label }: ClientLogosSectionProps) {
  return (
    <section className={cn("bg-brand-white py-12 md:py-16 overflow-hidden", className)}>
      <Container>
        {label && (
          <p className="text-center text-sm md:text-base text-brand-gray mb-8 uppercase tracking-wider font-medium">
            {label}
          </p>
        )}
        
        {/* Marquee container with fade edges */}
        <div 
          className="relative flex overflow-hidden group"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)"
          }}
          dir="ltr"
        >
          {/* First track */}
          <div className="flex animate-marquee gap-8 pr-8 w-max shrink-0 items-center group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            {logos.map((logo, idx) => (
              <div 
                key={`logo-1-${idx}`} 
                className="relative h-12 w-28 md:h-16 md:w-36 shrink-0 opacity-40 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 flex items-center justify-center text-brand-black"
                aria-hidden="true"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </div>

          {/* Second track (duplicate for seamless loop) */}
          <div 
            className="flex animate-marquee gap-8 pr-8 w-max shrink-0 items-center group-hover:[animation-play-state:paused] motion-reduce:hidden"
            aria-hidden="true"
          >
            {logos.map((logo, idx) => (
              <div 
                key={`logo-2-${idx}`} 
                className="relative h-12 w-28 md:h-16 md:w-36 shrink-0 opacity-40 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 flex items-center justify-center text-brand-black"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
