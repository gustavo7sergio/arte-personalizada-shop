import { describe, expect, it } from "vitest";
import { products } from "@/data/products";

const sacolinha = products.find((product) => product.id === "sacolinha-acessorios-couche");

describe("Quantidades da sacolinha de couchê conforme tabela", () => {
  it.each([
    [10, 129, 116.1, 11.61],
    [25, 289, 260.1, 10.4],
    [50, 489, 440.1, 8.8],
    [100, 694, 624.6, 6.25],
    [250, 1133, 1019.7, 4.08],
    [500, 1577, 1419.3, 2.84],
    [1000, 2182, 1963.8, 1.96],
    [2000, 4148, 3733.2, 1.87],
  ])("%i unidades com valores parcelado, PIX e unitário corretos", (qty, installment, cash, unitPrice) => {
    expect(sacolinha?.variants[0].prices.find((row) => row.qty === qty)).toEqual({
      qty, installment, cash, unitPrice,
    });
  });
});