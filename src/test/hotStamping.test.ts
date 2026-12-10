import { describe, expect, it } from "vitest";
import { products } from "@/data/products";

describe("Tabelas de Hot Stamping das imagens 61 e 62", () => {
  it.each([
    ["tag-hot-stamping-p", [[1000, 726, 653.4], [2000, 1095, 985.5]]],
    ["tag-hot-stamping-m", [[500, 649, 584.1], [1000, 913, 821.7], [2000, 1606, 1445.4], [5000, 2531, 2277.9]]],
  ])("%s mantém quantidades e valores exatos", (id, expected) => {
    const product = products.find((item) => item.id === id);
    expect(product?.variants[0].prices.map(({ qty, installment, cash }) => [qty, installment, cash])).toEqual(expected);
  });
});