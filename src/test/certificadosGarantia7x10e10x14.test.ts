import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { productPageBySlug } from "@/data/productPages";
import { productImages } from "@/data/productImages";

const priceOf = (id: string, qty: number) =>
  products
    .find((p) => p.id === id)
    ?.variants[0].prices.find((r) => r.qty === qty);

describe("Certificado de Garantia 7x10 cm", () => {
  it("cadastra as quantidades e os valores da tabela", () => {
    expect(priceOf("certificado-garantia-7x10", 200)).toMatchObject({
      installment: 89.0,
      cash: 80.1,
    });
    expect(priceOf("certificado-garantia-7x10", 500)).toMatchObject({
      installment: 159.0,
      cash: 143.1,
    });
    expect(priceOf("certificado-garantia-7x10", 1000)).toMatchObject({
      installment: 249.0,
      cash: 224.1,
    });
    expect(priceOf("certificado-garantia-7x10", 2000)).toMatchObject({
      installment: 379.0,
      cash: 341.1,
    });
    expect(priceOf("certificado-garantia-7x10", 5000)).toMatchObject({
      installment: 489.0,
      cash: 440.1,
    });
  });

  it("informa couchê 120g, frente colorida, verso branco e sem verniz", () => {
    const product = products.find((p) => p.id === "certificado-garantia-7x10");
    expect(product?.material).toBe("Papel couchê 120g");
    expect(product?.specs).toContain("Frente colorida, verso branco");
    expect(product?.specs).toContain("Sem verniz");
  });

  it("tem página própria na categoria Cartões", () => {
    const page = productPageBySlug("certificado-de-garantia-personalizado-7x10-cm");
    expect(page?.productIds).toEqual(["certificado-garantia-7x10"]);
    expect(page?.categorySlug).toBe("cartoes-personalizados-para-semijoias");
    expect(page?.faqs[0].q).toBe("Qual o prazo de produção?");
  });

  it("usa a foto enviada pelo proprietário", () => {
    expect(productImages["certificado-garantia-7x10"]).toContain(
      "certificadodegarantia7x10cm",
    );
  });
});

describe("Certificado de Garantia 10x14 cm", () => {
  it("cadastra as quantidades e os valores da tabela", () => {
    expect(priceOf("certificado-garantia-10x14", 100)).toMatchObject({
      installment: 79.0,
      cash: 71.1,
    });
    expect(priceOf("certificado-garantia-10x14", 250)).toMatchObject({
      installment: 119.0,
      cash: 107.1,
    });
    expect(priceOf("certificado-garantia-10x14", 500)).toMatchObject({
      installment: 179.0,
      cash: 161.1,
    });
    expect(priceOf("certificado-garantia-10x14", 1000)).toMatchObject({
      installment: 219.0,
      cash: 197.1,
    });
  });

  it("informa couchê 120g, frente colorida, verso branco e sem verniz", () => {
    const product = products.find((p) => p.id === "certificado-garantia-10x14");
    expect(product?.material).toBe("Papel couchê 120g");
    expect(product?.specs).toContain("Frente colorida, verso branco");
    expect(product?.specs).toContain("Sem verniz");
  });

  it("tem página própria na categoria Cartões", () => {
    const page = productPageBySlug("certificado-de-garantia-personalizado-10x14-cm");
    expect(page?.productIds).toEqual(["certificado-garantia-10x14"]);
    expect(page?.categorySlug).toBe("cartoes-personalizados-para-semijoias");
    expect(page?.faqs[0].q).toBe("Qual o prazo de produção?");
  });

  it("usa a foto enviada pelo proprietário", () => {
    expect(productImages["certificado-garantia-10x14"]).toContain(
      "certificadodegarantia10x14cm",
    );
  });
});
