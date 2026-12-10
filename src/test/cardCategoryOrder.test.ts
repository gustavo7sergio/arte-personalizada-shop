import { expect, it } from "vitest";
import { products } from "@/data/products";
import { cardCategoryPriority } from "@/lib/cardCategoryOrder";

it("mostra visitas, garantia equivalente, mini agradecimento e mini garantia antes dos demais cartões", () => {
  const cards = products.filter((product) => product.category === "Cartões")
    .sort((a, b) => cardCategoryPriority(a.id) - cardCategoryPriority(b.id));
  expect(cards.slice(0, 4).map((product) => product.id)).toEqual([
    "cartao-visitas", "certificado-garantia", "cartao-agradecimento-p", "certificado-garantia-mini",
  ]);
  expect(cards[0].variants[0].prices).toEqual(cards[1].variants[0].prices);
});