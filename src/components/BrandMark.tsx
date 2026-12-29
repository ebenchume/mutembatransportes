interface BrandMarkProps {
  inverted?: boolean;
}

/**
 * Renders the MTSL wordmark. When the official logo file is attached,
 * replace this return with the unmodified <img> pointing to the attached asset.
 */
export function BrandMark({ inverted = false }: BrandMarkProps) {
  return (
    <span
      className={`font-display text-xl font-bold tracking-tight whitespace-nowrap shrink-0 ${
        inverted ? 'text-white' : 'text-[#0F2D59]'
      }`}
    >
      MTSL
    </span>
  );
}
