import Link from "next/link";
import { brandLogo, marqueeHalf } from "@/lib/brands";

/** The logo in the brand's own colours, or the name when there is none. */
function logo(brand: string) {
  const src = brandLogo(brand);
  if (!src) return brand;

  // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG, nothing to optimise
  return <img src={src} alt="" aria-hidden className="h-10 w-32 object-contain sm:w-36" loading="lazy" />;
}

/**
 * The brands on sale, scrolling sideways in an endless loop. The list is drawn
 * twice and the track slides by half its width, so the loop has no jump. It
 * pauses under the pointer, and holds still (scrollable by hand) for visitors
 * who ask for reduced motion. Each brand (its coloured logo, or its name when there is none) searches the catalogue.
 */
export function BrandMarquee({ brands }: { brands: string[] }) {
  const half = marqueeHalf(brands);
  if (half.length === 0) return null;

  return (
    <section aria-label="Nos marques" className="brand-marquee overflow-hidden rounded-sm bg-surface py-4 shadow-card">
      <div className="brand-marquee-track flex w-max" style={{ animationDuration: `${half.length * 3}s` }}>
        {[0, 1].map((copy) => (
          // The second copy only completes the loop: hidden from assistive technology and the tab order.
          <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 ? true : undefined}>
            {half.map((brand, index) => (
              <li key={`${brand}-${index}`} className="px-6 sm:px-8">
                <Link
                  href={`/?search=${encodeURIComponent(brand)}`}
                  tabIndex={copy === 1 ? -1 : undefined}
                  aria-label={brand}
                  title={brand}
                  className="flex h-10 items-center font-display text-lg font-bold uppercase tracking-wider text-ink-soft opacity-90 transition hover:opacity-100 hover:scale-105 sm:text-xl"
                >
                  {logo(brand)}
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
