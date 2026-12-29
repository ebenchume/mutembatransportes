interface BrandMarkProps {
  inverted?: boolean;
}

export function BrandMark({ inverted = false }: BrandMarkProps) {
  const baseUrl = import.meta.env.BASE_URL;
  const src = inverted ? `${baseUrl}logo-mtsl-footer.png` : `${baseUrl}logo-mtsl.png`;

  return (
    <img
      src={src}
      alt="MTSL – Mutemba Transportes e Serviços, Lda."
      width={720}
      height={305}
      className={`w-auto object-contain shrink-0 ${
        inverted ? 'h-14 sm:h-16' : 'h-11 sm:h-12'
      }`}
    />
  );
}
