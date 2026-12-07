import { describe, expect, it } from "vitest";
import { products } from "@/data/products";

const sacolinha = products.find((product) => product.id === "sacolinha-acessorios-couche");

describe("Quantidades da sacolinha de couchê conforme tabela", () => {
  it.each([
    [10, 129, 116.1, 11.61],
    [25, 289, 260.1, 10.4],
    [50, 489, 440.1, 8.8],
    [100, 676, 608.4, 6.08],
    [250, 1106, 995.4, 3.98],
    [500, 1527, 1374.3, 2.75],
    [1000, 2136, 1922.4, 1.92],
    [2000, 4084, 3675.6, 1.84],
  ])("%i unidades com valores parcelado, PIX e unitário corretos", (qty, installment, cash, unitPrice) => {
    expect(sacolinha?.variants[0].prices.find((row) => row.qty === qty)).toEqual({
      qty, installment, cash, unitPrice,
    });
  });
});