const firstCardIds = [
  "cartao-visitas",
  "certificado-garantia",
  "cartao-agradecimento-p",
  "certificado-garantia-mini",
];

export function cardCategoryPriority(id: string): number {
  const index = firstCardIds.indexOf(id);
  return index < 0 ? firstCardIds.length : index;
}