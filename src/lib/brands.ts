import type { Product } from "./catalog";

/** Fewest names in one half of the scrolling strip, so it is always wider than the screen. */
const MIN_PER_HALF = 10;

/** Brands whose logo is in public/brands/<slug>.svg (monochrome SVG, drawn in the text colour). */
const BRAND_LOGOS = new Set([
  "apple", "samsung", "jbl", "dji", "hp", "playstation", "xiaomi", "honor", "lenovo",
  "google", "meta", "bose", "fujifilm", "epson", "insta360", "beats", "lacoste",
]);

/** Catch-all brand of products with no identifiable maker: never shown in the strip. */
const GENERIC_BRAND = "générique";

/** Path of the brand's logo, or null when only its name can be shown. */
export function brandLogo(brand: string): string | null {
  const slug = brand.toLowerCase().replace(/[^a-z0-9]/g, "");
  return BRAND_LOGOS.has(slug) ? `/brands/${slug}.svg` : null;
}

/** The catalogue's brands, the best represented first, each once (case-insensitively), those with a logo first. */
export function catalogueBrands(products: readonly Product[]): string[] {
  const counts = new Map<string, { name: string; count: number }>();

  for (const product of products) {
    const name = product.brand.trim();
    if (!name || name.toLowerCase() === GENERIC_BRAND) continue;
    const entry = counts.get(name.toLowerCase()) ?? { name, count: 0 };
    entry.count += 1;
    counts.set(name.toLowerCase(), entry);
  }

  return [...counts.values()]
    .sort((a, b) => Number(brandLogo(b.name) !== null) - Number(brandLogo(a.name) !== null) || b.count - a.count || a.name.localeCompare(b.name))
    .map((entry) => entry.name);
}

/** One half of the endless strip: the brands, repeated if there are too few to fill the width. */
export function marqueeHalf(brands: readonly string[]): string[] {
  if (brands.length === 0) return [];
  const repeats = Math.ceil(MIN_PER_HALF / brands.length);
  return Array.from({ length: repeats }, () => brands).flat();
}
