import Image from "next/image";

interface KitaLogoProps {
  size?: number;
  className?: string;
  withText?: boolean;
}

export default function KitaLogo({ size = 32, className = "", withText = false }: KitaLogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Image
        src="/kita-logo.png"
        alt="Kita"
        width={size}
        height={size}
        className="object-contain"
        onError={(e) => {
          // Fallback if logo not yet provided
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />
      {withText && (
        <span className="font-semibold text-[#F5F2EB] tracking-tight" style={{ fontSize: size * 0.7 }}>
          Kita
        </span>
      )}
    </div>
  );
}
