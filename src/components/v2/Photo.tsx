/* eslint-disable @next/next/no-img-element -- static export: <picture> serves AVIF with a WebP fallback. */

/** Approved, licence-checked photography from /public/photos (AVIF + WebP, lazy by default). */
export default function Photo({
  name,
  alt,
  aspect = "aspect-[3/2]",
  priority = false,
  sizes = "100vw",
  className = "",
  position = "object-center",
}: {
  name: string;
  alt: string;
  aspect?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  position?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-[#EAF5FF] ${aspect} ${className}`}>
      <picture>
        <source srcSet={`/photos/${name}.avif`} type="image/avif" sizes={sizes} />
        <img
          src={`/photos/${name}.webp`}
          alt={alt}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover ${position}`}
        />
      </picture>
    </div>
  );
}
