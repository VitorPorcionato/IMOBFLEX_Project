import Image from "next/image";

/** Logo original fornecida pela Imobflex, preservada sem alterações. */
export default function BrandLogo({
  className = "",
  sizes = "(max-width: 640px) 90vw, 640px",
  preload = false,
  transparent = false,
}) {
  return (
    <Image
      src={
        transparent
          ? "/brand/imobflex-logo-transparent.png"
          : "/brand/imobflex-logo.png"
      }
      alt="Imobflex Imobiliária"
      width={1774}
      height={887}
      className={className}
      sizes={sizes}
      preload={preload}
    />
  );
}
