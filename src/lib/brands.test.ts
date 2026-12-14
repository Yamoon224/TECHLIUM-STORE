import { describe, expect, it } from "vitest";
import type { Product } from "./catalog";
import { brandLogo, catalogueBrands, marqueeHalf } from "./brands";

const withBrand = (brand: string) => ({ brand }) as Product;

describe("catalogueBrands", () => {
  it("lists each brand once, the best represented first", () => {
    const products = ["Apple", "Samsung", "apple", "Apple", "Sony", " Sony "].map(withBrand);
    expect(catalogueBrands(products)).toEqual(["Apple", "Samsung", "Sony"]);
  });

  it("ignores empty and generic brands", () => {
    expect(catalogueBrands([withBrand(" "), withBrand("Générique")])).toEqual([]);
  });

  it("puts the brands that have a logo first", () => {
    const products = ["Wiwu", "Wiwu", "Apple"].map(withBrand);
    expect(catalogueBrands(products)).toEqual(["Apple", "Wiwu"]);
  });
});

describe("marqueeHalf", () => {
  it("repeats a short list until it fills the strip", () => {
    expect(marqueeHalf(["A", "B", "C"])).toHaveLength(12);
  });

  it("keeps a long list as it is, and an empty one empty", () => {
    const many = Array.from({ length: 14 }, (_, i) => `B${i}`);
    expect(marqueeHalf(many)).toEqual(many);
    expect(marqueeHalf([])).toEqual([]);
  });
});

describe("brandLogo", () => {
  it("finds the logo of a known brand whatever its spelling", () => {
    expect(brandLogo("JBL")).toBe("/brands/jbl.svg");
    expect(brandLogo("PlayStation")).toBe("/brands/playstation.svg");
    expect(brandLogo("Insta360")).toBe("/brands/insta360.svg");
    expect(brandLogo("Lacoste")).toBe("/brands/lacoste.svg");
  });

  it("handles logos that are not SVG files", () => {
    expect(brandLogo("WIWU")).toBe("/brands/wiwu.png");
    expect(brandLogo("Varta")).toBe("/brands/varta.jpg");
  });

  it("returns null when only the name can be shown", () => {
    expect(brandLogo("Green Lion")).toBeNull();
  });
});
