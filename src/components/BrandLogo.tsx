import symbol from "@/assets/brand/patronix-symbol.png";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  /** Altura do símbolo em classes Tailwind (ex.: "h-8"). */
  symbolClassName?: string;
}

/** Símbolo oficial + nome da Patronix. Fonte única da marca no site. */
const BrandLogo = ({ className, symbolClassName = "h-8" }: BrandLogoProps) => (
  <span className={cn("inline-flex items-center gap-2.5", className)}>
    <img src={symbol} alt="" aria-hidden="true" width={212} height={256} className={cn("w-auto", symbolClassName)} />
    <span className="font-display text-lg font-bold tracking-[0.14em] text-foreground">PATRONIX</span>
  </span>
);

export default BrandLogo;
