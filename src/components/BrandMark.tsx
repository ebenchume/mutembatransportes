interface BrandMarkProps {
  inverted?: boolean;
}

export function BrandMark({ inverted = false }: BrandMarkProps) {
  const baseUrl = import.meta.env.BASE_URL;

  if (inverted) {
    return (
      <img
        src={`${baseUrl}logo-mtsl-footer.png`}
        alt="MTSL – Mutemba Transportes e Serviços, Lda."
        width={720}
        height={305}
        className="h-14 sm:h-16 w-auto object-contain shrink-0"
      />
    );
  }

  return (
    <>
      <img
        src={`${baseUrl}logo-mtsl.png`}
        alt="MTSL – Mutemba Transportes e Serviços, Lda."
        width={720}
        height={305}
        className="h-11 sm:h-12 w-auto object-contain shrink-0 dark:hidden"
      />
      <img
        src={`${baseUrl}logo-mtsl-footer.png`}
        alt="MTSL – Mutemba Transportes e Serviços, Lda."
        width={720}
        height={305}
        className="hidden h-11 sm:h-12 w-auto object-contain shrink-0 dark:block"
      />
    </>
  );
}
