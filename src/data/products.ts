export interface PriceRow {
  qty: number;
  installment: number;
  cash: number;
  unitPrice?: number;
}

export interface ProductVariant {
  label: string;
  dimensions?: string;
  prices: PriceRow[];
}

export interface Product {
  id: string;
  name: string;
  subtitle?: string;
  category: string;
  material: string;
  specs: string[];
  additionals?: string[];
  variants: ProductVariant[];
  highlights?: string[]; // e.g. "10% PIX", "6x sem juros"
  image?: string;
}

export const products: Product[] = [
  // ─── SACOLINHAS ───────────────────────────────────────────────────
  {
    id: "sacolinha-acessorios-couche",
    name: "Sacolinha para Acessórios",
    subtitle: "16,5 × 12 × 4,5 cm",
    category: "Sacolinhas",
    material: "Papel couchê 300g (10, 25 e 50 unidades) / 250g (a partir de 100 unidades)",
    specs: [
      "Papel couchê 300g, sem verniz: 10, 25 e 50 unidades",
      "Papel couchê 250g: a partir de 100 unidades",
      "Não acompanha laço",
      "Colorido na parte externa",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "Única",
        dimensions: "16,5 x 12 x 4,5 cm",
        prices: [
          { qty: 10, installment: 129.00, cash: 116.10, unitPrice: 11.61 },
          { qty: 25, installment: 289.00, cash: 260.10, unitPrice: 10.40 },
          { qty: 50, installment: 489.00, cash: 440.10, unitPrice: 8.80 },
          { qty: 100, installment: 694.00, cash: 624.60, unitPrice: 6.25 },
          { qty: 250, installment: 1133.00, cash: 1019.70, unitPrice: 4.08 },
          { qty: 500, installment: 1577.00, cash: 1419.30, unitPrice: 2.84 },
          { qty: 1000, installment: 2182.00, cash: 1963.80, unitPrice: 1.96 },
          { qty: 2000, installment: 4148.00, cash: 3733.20, unitPrice: 1.87 },
        ],
      },
    ],
  },
  {
    id: "sacolinha-acessorios-cartao",
    name: "Sacolinha para Acessórios",
    subtitle: "Papel Cartão",
    category: "Sacolinhas",
    material: "Papel cartão 300g",
    specs: [
      "Papel cartão 300g",
      "Colorido na parte externa",
      "Sem enobrecimento",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "Tamanho P",
        dimensions: "6 x 15,4 x 10 cm (Larg × Alt × Comp)",
        prices: [
          { qty: 25, installment: 319.00, cash: 287.10, unitPrice: 11.48 },
          { qty: 50, installment: 439.00, cash: 395.10, unitPrice: 7.90 },
          { qty: 100, installment: 669.00, cash: 602.10, unitPrice: 6.02 },
        ],
      },
      {
        label: "Tamanho M",
        dimensions: "7,2 x 18,5 x 13 cm (Larg × Alt × Comp)",
        prices: [
          { qty: 25, installment: 399.00, cash: 359.10, unitPrice: 14.36 },
          { qty: 50, installment: 529.00, cash: 476.10, unitPrice: 9.52 },
          { qty: 100, installment: 839.00, cash: 755.10, unitPrice: 7.55 },
        ],
      },
    ],
  },
  {
    id: "sacola-plastica",
    name: "Sacolas Plásticas",
    subtitle: "Alça Vazada",
    category: "Sacolinhas",
    material: "Polietileno PEAD 0,13mm",
    specs: [
      "Polietileno PEAD 0,13mm",
      "Sem enobrecimento",
      "Colorido na parte externa",
      "NÃO trabalhamos com fidelização de cores",
      "Informações apenas na frente",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "16 x 22 cm",
        prices: [
          { qty: 50, installment: 224.00, cash: 201.60, unitPrice: 4.03 },
          { qty: 100, installment: 262.00, cash: 235.80, unitPrice: 2.36 },
          { qty: 250, installment: 382.00, cash: 343.80, unitPrice: 1.38 },
          { qty: 500, installment: 577.00, cash: 519.30, unitPrice: 1.04 },
          { qty: 1000, installment: 999.00, cash: 899.10, unitPrice: 0.90 },
        ],
      },
      {
        label: "20 x 30 cm",
        prices: [
          { qty: 50, installment: 235.00, cash: 211.50, unitPrice: 4.23 },
          { qty: 100, installment: 288.00, cash: 259.20, unitPrice: 2.59 },
          { qty: 250, installment: 459.00, cash: 413.10, unitPrice: 1.65 },
          { qty: 500, installment: 738.00, cash: 664.20, unitPrice: 1.33 },
          { qty: 1000, installment: 1320.00, cash: 1188.00, unitPrice: 1.19 },
        ],
      },
      {
        label: "25 x 35 cm",
        prices: [
          { qty: 50, installment: 239.00, cash: 215.10, unitPrice: 4.30 },
          { qty: 100, installment: 297.00, cash: 267.30, unitPrice: 2.67 },
          { qty: 250, installment: 496.00, cash: 446.40, unitPrice: 1.79 },
          { qty: 500, installment: 824.00, cash: 741.60, unitPrice: 1.48 },
          { qty: 1000, installment: 1495.00, cash: 1345.50, unitPrice: 1.35 },
        ],
      },
      {
        label: "30 x 40 cm",
        prices: [
          { qty: 50, installment: 259.00, cash: 233.10, unitPrice: 4.66 },
          { qty: 100, installment: 338.00, cash: 304.20, unitPrice: 3.04 },
          { qty: 250, installment: 605.00, cash: 544.50, unitPrice: 2.18 },
          { qty: 500, installment: 1038.00, cash: 934.20, unitPrice: 1.87 },
          { qty: 1000, installment: 1919.00, cash: 1727.10, unitPrice: 1.73 },
        ],
      },
    ],
  },
  {
    id: "sacola-acessorios-21x15x7",
    name: "Sacola para Acessórios",
    subtitle: "21 × 15 × 7 cm",
    category: "Sacolinhas",
    material: "Papel sulfite 150g",
    specs: [
      "Sulfite 150g",
      "Sem verniz",
      "Ilhós e cordão",
      "Colorido na parte externa",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "21 × 15 × 7 cm",
        dimensions: "21 x 15 x 7 cm (Alt × Larg × Prof)",
        prices: [
          { qty: 100, installment: 1264.00, cash: 1137.60, unitPrice: 11.38 },
          { qty: 250, installment: 3034.00, cash: 2730.60, unitPrice: 10.92 },
          { qty: 500, installment: 4040.00, cash: 3636.00, unitPrice: 7.27 },
          { qty: 1000, installment: 5411.00, cash: 4869.90, unitPrice: 4.87 },
        ],
      },
    ],
  },
  {
    id: "sacola-acessorios-12x12x6",
    name: "Sacola para Acessórios",
    subtitle: "12 × 12 × 6 cm",
    category: "Sacolinhas",
    material: "Papel sulfite 150g",
    specs: [
      "Sulfite 150g",
      "Sem verniz",
      "Ilhós e cordão",
      "Colorido na parte externa",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "12 × 12 × 6 cm",
        dimensions: "12 x 12 x 6 cm (Alt × Larg × Prof)",
        prices: [
          { qty: 100, installment: 1127.00, cash: 1014.30, unitPrice: 10.14 },
          { qty: 250, installment: 2658.00, cash: 2392.20, unitPrice: 9.57 },
          { qty: 500, installment: 3739.00, cash: 3365.10, unitPrice: 6.73 },
          { qty: 1000, installment: 4906.00, cash: 4415.40, unitPrice: 4.42 },
        ],
      },
    ],
  },
  {
    id: "embalagem-almofada",
    name: "Embalagem Almofada",
    subtitle: "8 × 8,5 cm",
    category: "Sacolinhas",
    material: "Papel couchê 300g",
    specs: [
      "Papel couchê 300g",
      "Colorido na parte externa",
      "Sem enobrecimento",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8 × 8,5 cm",
        dimensions: "8 x 8,5 cm",
        prices: [
          { qty: 100, installment: 319.00, cash: 287.10, unitPrice: 2.87 },
          { qty: 250, installment: 519.00, cash: 467.10, unitPrice: 1.87 },
          { qty: 500, installment: 979.00, cash: 881.10, unitPrice: 1.76 },
          { qty: 1000, installment: 1079.00, cash: 971.10, unitPrice: 0.97 },
          { qty: 2000, installment: 1709.00, cash: 1538.10, unitPrice: 0.77 },
        ],
      },
    ],
  },

  {
    id: "fita-de-cetim",
    name: "Fita de Cetim Personalizada",
    subtitle: "Rolo com 50 metros",
    category: "Sacolinhas",
    material: "Fita de cetim",
    specs: [
      "Rolo com 50 metros",
      "Larguras de 15 mm ou 22 mm",
      "Impressão em 1 cor",
      "Cores da logo: dourado ou prata",
      "8 dias de produção",
      "Não acompanha a caixa",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "15 mm",
        dimensions: "Rolo com 50 m · 15 mm de largura",
        prices: [
          { qty: 1, installment: 195.00, cash: 175.50, unitPrice: 175.50 },
        ],
      },
      {
        label: "22 mm",
        dimensions: "Rolo com 50 m · 22 mm de largura",
        prices: [
          { qty: 1, installment: 225.00, cash: 202.50, unitPrice: 202.50 },
        ],
      },
    ],
  },

  // ─── CAIXINHAS ────────────────────────────────────────────────────
  {
    id: "caixinha-acessorios-p",
    name: "Caixinha para Acessórios",
    subtitle: "6,3 × 6,3 × 3 cm (L × C × A)",
    category: "Sacolinhas",
    material: "Papel cartão 300g",
    specs: [
      "Papel cartão 300g",
      "Colorido na parte externa",
      "Sem enobrecimento",
      "Não acompanha berço interno",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "6,3 × 6,3 × 3 cm",
        prices: [
          { qty: 100, installment: 800.00, cash: 720.00, unitPrice: 7.20 },
          { qty: 250, installment: 1416.00, cash: 1274.40, unitPrice: 5.10 },
          { qty: 500, installment: 2147.00, cash: 1932.30, unitPrice: 3.86 },
          { qty: 1000, installment: 3904.00, cash: 3513.60, unitPrice: 3.51 },
        ],
      },
    ],
  },
  {
    id: "caixinha-acessorios-m",
    name: "Caixinha para Acessórios",
    subtitle: "8,3 × 8,3 × 5 cm (L × C × A)",
    category: "Sacolinhas",
    material: "Papel cartão 300g",
    specs: [
      "Papel cartão 300g",
      "Colorido na parte externa",
      "Sem enobrecimento",
      "Não acompanha berço interno",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8,3 × 8,3 × 5 cm",
        prices: [
          { qty: 100, installment: 882.00, cash: 793.80, unitPrice: 7.94 },
          { qty: 250, installment: 1562.00, cash: 1405.80, unitPrice: 5.62 },
          { qty: 500, installment: 2367.00, cash: 2130.30, unitPrice: 4.26 },
          { qty: 1000, installment: 4323.00, cash: 3890.70, unitPrice: 3.89 },
        ],
      },
    ],
  },
  {
    id: "caixinha-acessorios-maleta",
    name: "Caixinha para Acessórios",
    subtitle: "4,4 × 7,3 × 5,6 cm (L × C × A)",
    category: "Sacolinhas",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Colorido externamente",
      "Sem brilho de 100 a 200 unidades",
      "Com brilho de 500 a 5000 unidades",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "7,3 × 5,6 × 4,4 cm",
        prices: [
          { qty: 100, installment: 320.00, cash: 288.00, unitPrice: 2.88 },
          { qty: 200, installment: 439.00, cash: 395.10, unitPrice: 1.98 },
          { qty: 300, installment: 520.00, cash: 468.00, unitPrice: 1.56 },
          { qty: 500, installment: 645.00, cash: 580.50, unitPrice: 1.16 },
          { qty: 1000, installment: 958.00, cash: 862.20, unitPrice: 0.86 },
          { qty: 2000, installment: 1452.00, cash: 1306.80, unitPrice: 0.65 },
          { qty: 3000, installment: 2017.00, cash: 1815.30, unitPrice: 0.61 },
          { qty: 5000, installment: 3002.00, cash: 2701.80, unitPrice: 0.54 },
        ],
      },
    ],
  },

  // ─── TAGS ─────────────────────────────────────────────────────────
  {
    id: "tag-braceletes",
    name: "Tag para Braceletes",
    subtitle: "8 × 9,94 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 300g",
    specs: [
      "Papel couchê 300g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 250g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8 × 9,94 cm",
        prices: [
          { qty: 100, installment: 254.00, cash: 228.60, unitPrice: 2.29 },
          { qty: 250, installment: 337.00, cash: 303.30, unitPrice: 1.21 },
          { qty: 500, installment: 445.00, cash: 400.50, unitPrice: 0.80 },
          { qty: 1000, installment: 529.00, cash: 476.10, unitPrice: 0.48 },
          { qty: 2000, installment: 1015.00, cash: 913.50, unitPrice: 0.46 },
        ],
      },
    ],
  },
  {
    id: "tag-trio-brincos-m",
    name: "Tag de Trio de Brincos",
    subtitle: "5,5 × 4,8 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "5,5 × 4,8 cm",
        prices: [
          { qty: 100, installment: 188.00, cash: 169.20, unitPrice: 1.69 },
          { qty: 250, installment: 246.00, cash: 221.40, unitPrice: 0.89 },
          { qty: 500, installment: 265.00, cash: 238.50, unitPrice: 0.48 },
          { qty: 1000, installment: 299.00, cash: 269.10, unitPrice: 0.27 },
        ],
      },
    ],
  },
  {
    id: "tag-trio-brincos-p",
    name: "Tag de Trio de Brincos",
    subtitle: "4,8 × 4,1 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "4,8 × 4,1 cm",
        prices: [
          { qty: 200, installment: 194.00, cash: 174.60, unitPrice: 0.87 },
          { qty: 500, installment: 243.00, cash: 218.70, unitPrice: 0.44 },
          { qty: 1000, installment: 271.00, cash: 243.90, unitPrice: 0.24 },
          { qty: 2000, installment: 519.00, cash: 467.10, unitPrice: 0.23 },
        ],
      },
    ],
  },
  {
    id: "tag-trio-brincos-g",
    name: "Tag de Trio de Brincos",
    subtitle: "8 × 6,5 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8 × 6,5 cm",
        prices: [
          { qty: 100, installment: 217.00, cash: 195.30, unitPrice: 1.95 },
          { qty: 250, installment: 252.00, cash: 226.80, unitPrice: 0.91 },
          { qty: 500, installment: 310.00, cash: 279.00, unitPrice: 0.56 },
          { qty: 1000, installment: 396.00, cash: 356.40, unitPrice: 0.36 },
        ],
      },
    ],
  },
  {
    id: "tag-trio-brincos-88x48",
    name: "Tag de Trio de Brincos",
    subtitle: "8,8 × 4,8 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8,8 × 4,8 cm",
        prices: [
          { qty: 100, installment: 188.00, cash: 169.20, unitPrice: 1.69 },
          { qty: 250, installment: 246.00, cash: 221.40, unitPrice: 0.89 },
          { qty: 500, installment: 265.00, cash: 238.50, unitPrice: 0.48 },
          { qty: 1000, installment: 299.00, cash: 269.10, unitPrice: 0.27 },
        ],
      },
    ],
  },
  {
    id: "tag-semaninha",
    name: "Tag Semaninha",
    subtitle: "8,8 × 4,8 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8,8 × 4,8 cm",
        prices: [
          { qty: 100, installment: 266.00, cash: 239.40, unitPrice: 2.39 },
          { qty: 250, installment: 300.00, cash: 270.00, unitPrice: 1.08 },
          { qty: 500, installment: 353.00, cash: 317.70, unitPrice: 0.64 },
          { qty: 1000, installment: 379.00, cash: 341.10, unitPrice: 0.34 },
        ],
      },
    ],
  },
  {
    id: "tag-brincos-colar-g",
    name: "Tag de Brincos e Colar",
    subtitle: "9,94 × 6 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "9,94 × 6 cm",
        prices: [
          { qty: 100, installment: 194.00, cash: 174.60, unitPrice: 1.75 },
          { qty: 250, installment: 229.00, cash: 206.10, unitPrice: 0.82 },
          { qty: 500, installment: 296.00, cash: 266.40, unitPrice: 0.53 },
          { qty: 1000, installment: 381.00, cash: 342.90, unitPrice: 0.34 },
          { qty: 2000, installment: 708.00, cash: 637.20, unitPrice: 0.32 },
        ],
      },
    ],
  },
  {
    id: "tag-brincos-colar-p",
    name: "Tag de Brincos e Colar",
    subtitle: "8,8 × 4,8 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8,8 × 4,8 cm",
        prices: [
          { qty: 100, installment: 175.00, cash: 157.50, unitPrice: 1.58 },
          { qty: 250, installment: 212.00, cash: 190.80, unitPrice: 0.76 },
          { qty: 500, installment: 273.00, cash: 245.70, unitPrice: 0.49 },
          { qty: 1000, installment: 285.00, cash: 256.50, unitPrice: 0.26 },
          { qty: 3000, installment: 687.00, cash: 618.30, unitPrice: 0.21 },
        ],
      },
    ],
  },
  {
    id: "tag-brincos-colar-especial",
    name: "Tag de Brincos e Colar",
    subtitle: "Formato Especial",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Escolha qualquer formato dentro das medidas de até 8,8 × 4,8 cm",
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "Até 8,8 × 4,8 cm",
        prices: [
          { qty: 100, installment: 169.00, cash: 152.10, unitPrice: 1.52 },
          { qty: 250, installment: 198.00, cash: 178.20, unitPrice: 0.71 },
          { qty: 500, installment: 255.00, cash: 229.50, unitPrice: 0.46 },
          { qty: 1000, installment: 272.00, cash: 244.80, unitPrice: 0.24 },
          { qty: 3000, installment: 621.00, cash: 558.90, unitPrice: 0.19 },
        ],
      },
    ],
  },
  {
    id: "tag-trio-brincos-colar-g",
    name: "Tag Trio de Brincos e Colar",
    subtitle: "9 × 6,5 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "9 × 6,5 cm",
        prices: [
          { qty: 100, installment: 248.00, cash: 223.20, unitPrice: 2.23 },
          { qty: 250, installment: 288.00, cash: 259.20, unitPrice: 1.04 },
          { qty: 500, installment: 355.00, cash: 319.50, unitPrice: 0.64 },
          { qty: 1000, installment: 511.00, cash: 459.90, unitPrice: 0.46 },
        ],
      },
    ],
  },
  {
    id: "tag-trio-brincos-colar-p",
    name: "Tag Trio de Brincos e Colar",
    subtitle: "8,8 × 4,8 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8,8 × 4,8 cm",
        prices: [
          { qty: 100, installment: 219.00, cash: 197.10, unitPrice: 1.97 },
          { qty: 250, installment: 257.00, cash: 231.30, unitPrice: 0.93 },
          { qty: 500, installment: 303.00, cash: 272.70, unitPrice: 0.55 },
          { qty: 1000, installment: 330.00, cash: 297.00, unitPrice: 0.30 },
        ],
      },
    ],
  },
  {
    id: "mini-tag-anel",
    name: "Mini Tag de Anel",
    subtitle: "3,9 × 1,7 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "3,9 × 1,7 cm",
        prices: [
          { qty: 200, installment: 149.00, cash: 134.10, unitPrice: 0.67 },
          { qty: 400, installment: 174.00, cash: 156.60, unitPrice: 0.39 },
          { qty: 1000, installment: 198.00, cash: 178.20, unitPrice: 0.18 },
          { qty: 2000, installment: 238.00, cash: 214.20, unitPrice: 0.11 },
          { qty: 4000, installment: 375.00, cash: 337.50, unitPrice: 0.08 },
          { qty: 8000, installment: 693.00, cash: 623.70, unitPrice: 0.08 },
        ],
      },
    ],
  },
  {
    id: "tag-anel",
    name: "Tag de Anel",
    subtitle: "7 × 3 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "7 × 3 cm",
        prices: [
          { qty: 100, installment: 158.00, cash: 142.20, unitPrice: 1.42 },
          { qty: 250, installment: 197.00, cash: 177.30, unitPrice: 0.71 },
          { qty: 500, installment: 255.00, cash: 229.50, unitPrice: 0.46 },
          { qty: 1000, installment: 269.00, cash: 242.10, unitPrice: 0.24 },
          { qty: 3000, installment: 677.00, cash: 609.30, unitPrice: 0.20 },
        ],
      },
    ],
  },
  {
    id: "tag-acessorios",
    name: "Tag de Acessórios",
    subtitle: "8,8 × 4,8 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "Frente e verso – 8,8 × 4,8 cm",
        prices: [
          { qty: 100, installment: 175.00, cash: 157.50, unitPrice: 1.58 },
          { qty: 250, installment: 209.00, cash: 188.10, unitPrice: 0.75 },
          { qty: 500, installment: 273.00, cash: 245.70, unitPrice: 0.49 },
          { qty: 1000, installment: 285.00, cash: 256.50, unitPrice: 0.26 },
          { qty: 3000, installment: 684.00, cash: 615.60, unitPrice: 0.21 },
        ],
      },
      {
        label: "Apenas frente – 8,8 × 4,8 cm",
        prices: [
          { qty: 100, installment: 169.00, cash: 152.10, unitPrice: 1.52 },
          { qty: 250, installment: 205.00, cash: 184.50, unitPrice: 0.74 },
          { qty: 500, installment: 235.00, cash: 211.50, unitPrice: 0.42 },
          { qty: 1000, installment: 271.00, cash: 243.90, unitPrice: 0.24 },
          { qty: 3000, installment: 636.00, cash: 572.40, unitPrice: 0.19 },
        ],
      },
    ],
  },

  // ─── ADESIVOS ─────────────────────────────────────────────────────
  {
    id: "adesivo-anel",
    name: "Adesivo para Anel",
    subtitle: "7 × 1,7 cm",
    category: "Adesivos",
    material: "Papel couchê 90g",
    specs: [
      "Papel couchê 90g",
      "Frente colorida",
      "Sem brilho",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "7 × 1,7 cm (com alça de 2,35 cm)",
        prices: [
          { qty: 30, installment: 114.00, cash: 102.60, unitPrice: 3.42 },
          { qty: 150, installment: 254.00, cash: 228.60, unitPrice: 1.52 },
          { qty: 300, installment: 295.00, cash: 265.50, unitPrice: 0.89 },
          { qty: 750, installment: 443.00, cash: 398.70, unitPrice: 0.53 },
          { qty: 1500, installment: 638.00, cash: 574.20, unitPrice: 0.38 },
          { qty: 3000, installment: 1100.00, cash: 990.00, unitPrice: 0.33 },
        ],
      },
    ],
  },


  {
    id: "mini-tag-brincos-p",
    name: "Mini Tag de Brincos",
    subtitle: "4,8 × 4,25 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "4,8 × 4,25 cm",
        prices: [
          { qty: 100, installment: 149.00, cash: 134.10, unitPrice: 1.34 },
          { qty: 200, installment: 174.00, cash: 156.60, unitPrice: 0.78 },
          { qty: 500, installment: 198.00, cash: 178.20, unitPrice: 0.36 },
          { qty: 1000, installment: 238.00, cash: 214.20, unitPrice: 0.21 },
          { qty: 2000, installment: 375.00, cash: 337.50, unitPrice: 0.17 },
          { qty: 4000, installment: 693.00, cash: 623.70, unitPrice: 0.16 },
        ],
      },
    ],
  },
  {
    id: "tag-brincos-p",
    name: "Tag de Brincos",
    subtitle: "4 × 2,5 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "4 × 2,5 cm",
        prices: [
          { qty: 200, installment: 178.00, cash: 160.20, unitPrice: 0.80 },
          { qty: 500, installment: 224.00, cash: 201.60, unitPrice: 0.40 },
          { qty: 1000, installment: 252.00, cash: 226.80, unitPrice: 0.23 },
          { qty: 2000, installment: 365.00, cash: 328.50, unitPrice: 0.16 },
          { qty: 4000, installment: 680.00, cash: 612.00, unitPrice: 0.15 },
        ],
      },
    ],
  },
  {
    id: "tag-brincos-m",
    name: "Tag de Brincos",
    subtitle: "8,8 × 4,8 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furos e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8,8 × 4,8 cm",
        prices: [
          { qty: 100, installment: 179.00, cash: 161.10, unitPrice: 1.61 },
          { qty: 250, installment: 212.00, cash: 190.80, unitPrice: 0.76 },
          { qty: 500, installment: 273.00, cash: 245.70, unitPrice: 0.49 },
          { qty: 1000, installment: 291.00, cash: 261.90, unitPrice: 0.26 },
          { qty: 3000, installment: 698.00, cash: 628.20, unitPrice: 0.21 },
        ],
      },
    ],
  },
  {
    id: "tag-brincos-g",
    name: "Tag de Brincos",
    subtitle: "6 × 6 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "6 × 6 cm",
        prices: [
          { qty: 100, installment: 197.00, cash: 177.30, unitPrice: 1.77 },
          { qty: 250, installment: 234.00, cash: 210.60, unitPrice: 0.84 },
          { qty: 500, installment: 303.00, cash: 272.70, unitPrice: 0.55 },
          { qty: 1000, installment: 392.00, cash: 352.80, unitPrice: 0.35 },
          { qty: 2000, installment: 718.00, cash: 646.20, unitPrice: 0.32 },
        ],
      },
    ],
  },
  {
    id: "tag-brincos-gg",
    name: "Tag de Brincos Grande",
    subtitle: "17,9 × 4,8 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "17,9 × 4,8 cm",
        prices: [
          { qty: 100, installment: 179.00, cash: 161.10, unitPrice: 1.61 },
          { qty: 250, installment: 216.00, cash: 194.40, unitPrice: 0.78 },
          { qty: 500, installment: 299.00, cash: 269.10, unitPrice: 0.54 },
          { qty: 1000, installment: 439.00, cash: 395.10, unitPrice: 0.40 },
          { qty: 2000, installment: 796.00, cash: 716.40, unitPrice: 0.36 },
        ],
      },
    ],
  },

  // ─── CARTÕES ──────────────────────────────────────────────────────
  {
    id: "certificado-garantia",
    name: "Certificado de Garantia",
    subtitle: "8,8 × 4,8 cm",
    category: "Cartões",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8,8 × 4,8 cm",
        prices: [
          { qty: 100,   installment: 103.00, cash: 92.70 },
          { qty: 250,   installment: 114.00, cash: 102.60 },
          { qty: 500,   installment: 139.00, cash: 125.10 },
          { qty: 1000,  installment: 175.00, cash: 157.50 },
          { qty: 2000,  installment: 299.00, cash: 269.10 },
          { qty: 3000,  installment: 399.00, cash: 359.10 },
        ],
      },
    ],
  },
  {
    id: "certificado-garantia-mini",
    name: "Mini Certificado de Garantia",
    subtitle: "4,8 × 4,25 cm",
    category: "Cartões",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "4,8 × 4,25 cm",
        prices: [
          { qty: 200,   installment: 112.00, cash: 100.80 },
          { qty: 500,   installment: 130.00, cash: 117.00 },
          { qty: 1000,  installment: 167.00, cash: 150.30 },
          { qty: 2000,  installment: 218.00, cash: 196.20 },
        ],
      },
    ],
  },
  {
    id: "certificado-garantia-dobrado",
    name: "Certificado de Garantia",
    subtitle: "Formato Dobrado",
    category: "Cartões",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "Fechado: 8,8 × 4,8 cm",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8,8 × 4,8 cm (aberto: 8,8 × 9,6 cm)",
        prices: [
          { qty: 100,   installment: 163.00, cash: 146.70 },
          { qty: 250,   installment: 192.00, cash: 172.80 },
          { qty: 500,   installment: 214.00, cash: 192.60 },
          { qty: 1000,  installment: 234.00, cash: 210.60 },
          { qty: 3000,  installment: 555.00, cash: 499.50 },
        ],
      },
    ],
  },

  {
    id: "certificado-garantia-7x10",
    name: "Certificado de Garantia",
    subtitle: "7 × 10 cm",
    category: "Cartões",
    material: "Papel couchê 120g",
    specs: [
      "Papel couchê 120g",
      "Frente colorida, verso branco",
      "Sem verniz",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "7 × 10 cm",
        dimensions: "7 x 10 cm",
        prices: [
          { qty: 200,   installment: 89.00,  cash: 80.10 },
          { qty: 500,   installment: 159.00, cash: 143.10 },
          { qty: 1000,  installment: 249.00, cash: 224.10 },
          { qty: 2000,  installment: 379.00, cash: 341.10 },
          { qty: 5000,  installment: 489.00, cash: 440.10 },
        ],
      },
    ],
  },
  {
    id: "certificado-garantia-10x14",
    name: "Certificado de Garantia",
    subtitle: "10 × 14 cm",
    category: "Cartões",
    material: "Papel couchê 120g",
    specs: [
      "Papel couchê 120g",
      "Frente colorida, verso branco",
      "Sem verniz",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "10 × 14 cm",
        dimensions: "10 x 14 cm",
        prices: [
          { qty: 100,   installment: 79.00,  cash: 71.10 },
          { qty: 250,   installment: 119.00, cash: 107.10 },
          { qty: 500,   installment: 179.00, cash: 161.10 },
          { qty: 1000,  installment: 219.00, cash: 197.10 },
        ],
      },
    ],
  },

  // ─── TAGS (continuação) ────────────────────────────────────────────
  {
    id: "tag-acessorios-grande",
    name: "Tag de Acessórios",
    subtitle: "Formato Grande – 8,8 × 9,94 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "Frente e verso – 8,8 × 9,94 cm",
        prices: [
          { qty: 100, installment: 208.00, cash: 187.20, unitPrice: 1.87 },
          { qty: 250, installment: 240.00, cash: 216.00, unitPrice: 0.86 },
          { qty: 500, installment: 294.00, cash: 264.60, unitPrice: 0.53 },
          { qty: 1000, installment: 381.00, cash: 342.90, unitPrice: 0.34 },
          { qty: 2000, installment: 767.00, cash: 690.30, unitPrice: 0.35 },
        ],
      },
      {
        label: "Apenas frente – 8,8 × 9,94 cm",
        prices: [
          { qty: 100, installment: 197.00, cash: 177.30, unitPrice: 1.77 },
          { qty: 250, installment: 228.00, cash: 205.20, unitPrice: 0.82 },
          { qty: 500, installment: 269.00, cash: 242.10, unitPrice: 0.48 },
          { qty: 1000, installment: 342.00, cash: 307.80, unitPrice: 0.31 },
          { qty: 2000, installment: 687.00, cash: 618.30, unitPrice: 0.31 },
        ],
      },
    ],
  },
  {
    id: "tag-acessorios-redonda",
    name: "Tag de Acessórios",
    subtitle: "Formato Redondo – 8,4 × 9,8 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "Frente e verso – 8,4 × 9,8 cm",
        prices: [
          { qty: 100, installment: 231.00, cash: 207.90, unitPrice: 2.08 },
          { qty: 250, installment: 263.00, cash: 236.70, unitPrice: 0.95 },
          { qty: 500, installment: 322.00, cash: 289.80, unitPrice: 0.58 },
          { qty: 1000, installment: 400.00, cash: 360.00, unitPrice: 0.36 },
          { qty: 2000, installment: 781.00, cash: 702.90, unitPrice: 0.35 },
        ],
      },
      {
        label: "Apenas frente – 8,4 × 9,8 cm",
        prices: [
          { qty: 100, installment: 222.00, cash: 199.80, unitPrice: 2.00 },
          { qty: 250, installment: 251.00, cash: 225.90, unitPrice: 0.90 },
          { qty: 500, installment: 293.00, cash: 263.70, unitPrice: 0.53 },
          { qty: 1000, installment: 372.00, cash: 334.80, unitPrice: 0.33 },
          { qty: 2000, installment: 703.00, cash: 632.70, unitPrice: 0.32 },
        ],
      },
    ],
  },
  {
    id: "tag-acessorios-dupla",
    name: "Tag de Acessórios",
    subtitle: "13 × 4,8 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "Frente e verso – 13 × 4,8 cm",
        prices: [
          { qty: 100, installment: 215.00, cash: 193.50, unitPrice: 1.94 },
          { qty: 250, installment: 249.00, cash: 224.10, unitPrice: 0.90 },
          { qty: 500, installment: 305.00, cash: 274.50, unitPrice: 0.55 },
          { qty: 1000, installment: 424.00, cash: 381.60, unitPrice: 0.38 },
          { qty: 2000, installment: 787.00, cash: 708.30, unitPrice: 0.35 },
        ],
      },
      {
        label: "Apenas frente – 13 × 4,8 cm",
        prices: [
          { qty: 100, installment: 207.00, cash: 186.30, unitPrice: 1.86 },
          { qty: 250, installment: 238.00, cash: 214.20, unitPrice: 0.86 },
          { qty: 500, installment: 275.00, cash: 247.50, unitPrice: 0.50 },
          { qty: 1000, installment: 346.00, cash: 311.40, unitPrice: 0.31 },
          { qty: 2000, installment: 639.00, cash: 575.10, unitPrice: 0.29 },
        ],
      },
    ],
  },
  {
    id: "tag-acessorios-padronizada-p",
    name: "Tag de Acessórios",
    subtitle: "Formato Padronizado Pequeno",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
      "NÃO É POSSÍVEL MUDAR CORTES E FUROS NESSAS TAGS",
      "Formatos disponíveis: 4,25×4,8cm / 4×4cm / 4×3cm",
    ],
    additionals: ["Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "4,25×4,8 cm / 4×4 cm / 4×3 cm",
        prices: [
          { qty: 100, installment: 149.00, cash: 134.10, unitPrice: 1.34 },
          { qty: 200, installment: 174.00, cash: 156.60, unitPrice: 0.78 },
          { qty: 500, installment: 198.00, cash: 178.20, unitPrice: 0.36 },
          { qty: 1000, installment: 238.00, cash: 214.20, unitPrice: 0.21 },
          { qty: 2000, installment: 375.00, cash: 337.50, unitPrice: 0.17 },
          { qty: 4000, installment: 693.00, cash: 623.70, unitPrice: 0.16 },
        ],
      },
    ],
  },
  {
    id: "tag-acessorios-padronizada-m",
    name: "Tag de Acessórios",
    subtitle: "Formato Padronizado Médio",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
      "NÃO É POSSÍVEL MUDAR CORTES E FUROS NESSAS TAGS",
      "Formatos disponíveis: 8,7×4,8cm / 8,8×4,8cm / 7×4,8cm",
    ],
    additionals: ["Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8,7×4,8 cm / 8,8×4,8 cm / 7×4,8 cm",
        prices: [
          { qty: 50, installment: 149.00, cash: 134.10, unitPrice: 2.68 },
          { qty: 100, installment: 174.00, cash: 156.60, unitPrice: 1.57 },
          { qty: 250, installment: 198.00, cash: 178.20, unitPrice: 0.71 },
          { qty: 500, installment: 238.00, cash: 214.20, unitPrice: 0.43 },
          { qty: 1000, installment: 278.00, cash: 250.20, unitPrice: 0.25 },
          { qty: 2000, installment: 451.00, cash: 405.90, unitPrice: 0.20 },
          { qty: 5000, installment: 892.00, cash: 802.80, unitPrice: 0.16 },
        ],
      },
    ],
  },
  {
    id: "tag-hot-stamping-p",
    name: "Tag de Acessórios Hot Stamping",
    subtitle: "Formato Padronizado Pequeno",
    category: "Tags de Acessórios",
    material: "Papel couchê 300g",
    specs: [
      "Papel couchê 300g",
      "Fosco frente e verso",
      "Hot stamping na cor de sua escolha",
      "NÃO trabalhamos com fidelização de cores",
      "NÃO É POSSÍVEL MUDAR CORTES E FUROS NESSAS TAGS",
      "Arte 100% personalizada",
      "Formatos disponíveis: 4,25×4,8cm / 4×4cm / 4×3cm",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "4,25×4,8 cm / 4×4 cm / 4×3 cm",
        prices: [
          { qty: 1000, installment: 726.00, cash: 653.40, unitPrice: 0.65 },
          { qty: 2000, installment: 1095.00, cash: 985.50, unitPrice: 0.49 },
        ],
      },
    ],
  },
  {
    id: "tag-hot-stamping-m",
    name: "Tag de Acessórios Hot Stamping",
    subtitle: "Formato Padronizado Médio",
    category: "Tags de Acessórios",
    material: "Papel couchê 300g",
    specs: [
      "Papel couchê 300g",
      "Fosco frente e verso",
      "Hot stamping na cor de sua escolha",
      "NÃO trabalhamos com fidelização de cores",
      "NÃO É POSSÍVEL MUDAR CORTES E FUROS NESSAS TAGS",
      "Arte 100% personalizada",
      "Formatos disponíveis: 8,8×4,8cm / 7×4,8cm",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8,8×4,8 cm / 7×4,8 cm",
        prices: [
          { qty: 500, installment: 649.00, cash: 584.10, unitPrice: 1.17 },
          { qty: 1000, installment: 913.00, cash: 821.70, unitPrice: 0.82 },
          { qty: 2000, installment: 1606.00, cash: 1445.40, unitPrice: 0.72 },
          { qty: 5000, installment: 2531.00, cash: 2277.90, unitPrice: 0.46 },
        ],
      },
    ],
  },
  {
    id: "tag-anel-3-3x2-6",
    name: "Tag de Anel",
    subtitle: "3,3 × 2,6 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "3,3 × 2,6 cm",
        prices: [
          { qty: 200, installment: 178.00, cash: 160.20, unitPrice: 0.80 },
          { qty: 500, installment: 224.00, cash: 201.60, unitPrice: 0.40 },
          { qty: 1000, installment: 252.00, cash: 226.80, unitPrice: 0.23 },
          { qty: 2000, installment: 365.00, cash: 328.50, unitPrice: 0.16 },
          { qty: 4000, installment: 680.00, cash: 612.00, unitPrice: 0.15 },
        ],
      },
    ],
  },
  {
    id: "tag-anel-padronizada-pequena",
    name: "Tag de Anel",
    subtitle: "4 × 4 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "4 × 4 cm",
        prices: [
          { qty: 200, installment: 178.00, cash: 160.20, unitPrice: 0.80 },
          { qty: 500, installment: 224.00, cash: 201.60, unitPrice: 0.40 },
          { qty: 1000, installment: 252.00, cash: 226.80, unitPrice: 0.23 },
          { qty: 2000, installment: 365.00, cash: 328.50, unitPrice: 0.16 },
          { qty: 4000, installment: 680.00, cash: 612.00, unitPrice: 0.15 },
        ],
      },
    ],
  },
  {
    id: "tag-anel-padronizada-media",
    name: "Tag de Anel",
    subtitle: "Formato Padronizado – 6,5 × 2,3 cm",
    category: "Tags de Acessórios",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
      "NÃO É POSSÍVEL MUDAR CORTES E FUROS NESSAS TAGS",
    ],
    additionals: ["Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "6,5 × 2,3 cm",
        prices: [
          { qty: 100, installment: 149.00, cash: 134.10, unitPrice: 1.34 },
          { qty: 200, installment: 174.00, cash: 156.60, unitPrice: 0.78 },
        ],
      },
    ],
  },
  {
    id: "kit-600-tags",
    name: "Kit de 600 Tags",
    subtitle: "Formatos Padronizados",
    category: "Kits",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "Arte 100% personalizada",
      "NÃO trabalhamos com fidelização de cores",
      "NÃO É POSSÍVEL MUDAR CORTES E FUROS NESSAS TAGS",
      "Kit inclui: 100 uni 4,25×4,8cm + 100 uni 8,8×4,8cm + 200 uni 3,9×1,7cm + 100 uni 8,8×4,8cm + 100 uni 4,25×4,8cm",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "600 unidades (mix de formatos)",
        prices: [
          { qty: 600, installment: 746.00, cash: 671.40, unitPrice: 1.12 },
        ],
      },
    ],
  },

  // ─── KITS ─────────────────────────────────────────────────────────
  {
    id: "kit-800-materiais-g",
    name: "Kit de 800 Materiais G.",
    subtitle: "Formatos Padronizados",
    category: "Kits",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "Arte 100% personalizada",
      "NÃO trabalhamos com fidelização de cores",
      "NÃO É POSSÍVEL MUDAR CORTES E FUROS NESSAS TAGS",
      "Kit inclui: 100 uni 4,25×4,8cm + 200 uni certif. 4,25×4,8cm + 100 uni 8,8×4,8cm + 200 uni mini tag 3,9×1,7cm + 100 uni 8,8×4,8cm + 100 uni 4,25×4,8cm",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "800 unidades (mix de formatos)",
        prices: [
          { qty: 800, installment: 831.00, cash: 747.90, unitPrice: 0.93 },
        ],
      },
    ],
  },
  {
    id: "kit-5000-tags",
    name: "Kit de 5 Mil Tags",
    subtitle: "Formatos Padronizados",
    category: "Kits",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "Arte 100% personalizada",
      "NÃO trabalhamos com fidelização de cores",
      "NÃO É POSSÍVEL MUDAR CORTES E FUROS NESSAS TAGS",
      "Kit inclui: 1000 uni 4,25×4,8cm + 1000 uni 8,8×4,8cm + 1000 uni mini tag 3,9×1,7cm + 1000 uni 8,8×4,8cm + 1000 uni 4,25×4,8cm",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "5.000 unidades (mix de formatos)",
        prices: [
          { qty: 5000, installment: 1182.00, cash: 1063.80, unitPrice: 0.21 },
        ],
      },
    ],
  },
  {
    id: "kit-6000-materiais-g",
    name: "Kit de 6 Mil Materiais G.",
    subtitle: "Formatos Padronizados",
    category: "Kits",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "Arte 100% personalizada",
      "NÃO trabalhamos com fidelização de cores",
      "NÃO É POSSÍVEL MUDAR CORTES E FUROS NESSAS TAGS",
      "Kit inclui: 1000 uni 4,25×4,8cm + 1000 uni certif. 4,25×4,8cm + 1000 uni 8,8×4,8cm + 1000 uni mini tag 3,9×1,7cm + 1000 uni 8,8×4,8cm + 1000 uni 4,25×4,8cm",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "6.000 unidades (mix de formatos)",
        prices: [
          { qty: 6000, installment: 1325.00, cash: 1192.50, unitPrice: 0.20 },
        ],
      },
    ],
  },
  {
    id: "kit-essencial-1",
    name: "Kit Essencial 1",
    subtitle: "Formatos Padronizados",
    category: "Kits",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "Arte 100% personalizada",
      "NÃO trabalhamos com fidelização de cores",
      "NÃO É POSSÍVEL MUDAR CORTES E FUROS NESSAS TAGS",
      "Kit inclui: 100 uni 4,25×4,8 cm + 100 uni 8,8×4,8 cm + 100 uni 8,8×4,8 cm",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "300 unidades (mix de formatos)",
        prices: [{ qty: 300, installment: 482.00, cash: 433.80, unitPrice: 1.45 }],
      },
    ],
  },
  {
    id: "kit-essencial-2",
    name: "Kit Essencial 2",
    subtitle: "Formatos Padronizados",
    category: "Kits",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "Arte 100% personalizada",
      "NÃO trabalhamos com fidelização de cores",
      "NÃO É POSSÍVEL MUDAR CORTES E FUROS NESSAS TAGS",
      "Kit inclui: 100 uni 4,25×4,8 cm + 100 uni 4,25×4,8 cm + 100 uni 8,8×4,8 cm",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "300 unidades (mix de formatos)",
        prices: [{ qty: 300, installment: 454.00, cash: 408.60, unitPrice: 1.36 }],
      },
    ],
  },
  {
    id: "kit-essencial-3",
    name: "Kit Essencial 3",
    subtitle: "Formatos Padronizados",
    category: "Kits",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "Arte 100% personalizada",
      "NÃO trabalhamos com fidelização de cores",
      "NÃO É POSSÍVEL MUDAR CORTES E FUROS NESSAS TAGS",
      "Kit inclui: 200 uni mini tag 3,9×1,7 cm + 100 uni 4,25×4,8 cm + 100 uni 8,8×4,8 cm",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "400 unidades (mix de formatos)",
        prices: [{ qty: 400, installment: 454.00, cash: 408.60, unitPrice: 1.02 }],
      },
    ],
  },
  {
    id: "kit-essencial-4",
    name: "Kit Essencial 4",
    subtitle: "Formatos Padronizados",
    category: "Kits",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "Arte 100% personalizada",
      "NÃO trabalhamos com fidelização de cores",
      "NÃO É POSSÍVEL MUDAR CORTES E FUROS NESSAS TAGS",
      "Kit inclui: 100 uni tag de brincos 4,25×4,8 cm + 100 uni tag de trio de brincos e colar 8,8×4,8 cm + 100 uni tag de trio de brincos 4,25×4,8 cm",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "300 unidades (mix de formatos)",
        prices: [{ qty: 300, installment: 436.00, cash: 392.40, unitPrice: 1.31 }],
      },
    ],
  },

  // ─── ADESIVOS (continuação) ────────────────────────────────────────

  {
    id: "adesivo-redondo-3",
    name: "Adesivo Redondo",
    subtitle: "3 × 3 cm",
    category: "Adesivos",
    material: "Papel couchê 80g",
    specs: [
      "Papel couchê 80g",
      "Frente colorida",
      "Sem brilho",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "3 × 3 cm",
        prices: [
          { qty: 50,    installment: 65.00, cash: 58.50 },
          { qty: 100,   installment: 79.00, cash: 71.10 },
          { qty: 250,   installment: 95.00, cash: 85.50 },
          { qty: 500,   installment: 109.00, cash: 98.10 },
          { qty: 1000,  installment: 149.00, cash: 134.10 },
          { qty: 2500,  installment: 249.00, cash: 224.10 },
        ],
      },
    ],
  },
  {
    id: "adesivo-redondo-4-8",
    name: "Adesivo Redondo",
    subtitle: "4,8 × 4,8 cm",
    category: "Adesivos",
    material: "Papel couchê 80g",
    specs: [
      "Papel couchê 80g",
      "Frente colorida",
      "Sem brilho",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "4,8 × 4,8 cm",
        prices: [
          { qty: 24,    installment: 57.00, cash: 51.30 },
          { qty: 100,   installment: 86.00, cash: 77.40 },
          { qty: 250,   installment: 103.00, cash: 92.70 },
          { qty: 500,   installment: 169.00, cash: 152.10 },
          { qty: 1000,  installment: 259.00, cash: 233.10 },
          { qty: 2500,  installment: 549.00, cash: 494.10 },
        ],
      },
    ],
  },
  {
    id: "adesivo-fecha-sacola-couche",
    name: "Adesivo Fecha Sacola",
    subtitle: "Papel Couchê – 10 × 4 cm",
    category: "Adesivos",
    material: "Papel couchê 80g",
    specs: [
      "Papel couchê 80g",
      "Frente colorida",
      "Sem brilho",
      "10 × 4 cm (aberto)",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "10 × 4 cm (aberto)",
        prices: [
          { qty: 100,   installment: 99.00, cash: 89.10 },
          { qty: 250,   installment: 134.00, cash: 120.60 },
          { qty: 500,   installment: 179.00, cash: 161.10 },
          { qty: 1000,  installment: 296.00, cash: 266.40 },
          { qty: 2000,  installment: 367.00, cash: 330.30 },
        ],
      },
    ],
  },
  {
    id: "adesivo-fecha-sacola-sulfite",
    name: "Adesivo Fecha Sacola",
    subtitle: "Papel Sulfite – 10 × 5 cm",
    category: "Adesivos",
    material: "Papel sulfite 80g",
    specs: [
      "Papel sulfite 80g",
      "Frente colorida",
      "Sem brilho",
      "10 × 5 cm (aberto)",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "10 × 5 cm (aberto)",
        prices: [
          { qty: 100, installment: 97.00, cash: 87.30 },
          { qty: 250, installment: 151.00, cash: 135.90 },
          { qty: 500, installment: 242.00, cash: 217.80 },
          { qty: 1000, installment: 435.00, cash: 391.50 },
          { qty: 2000, installment: 827.00, cash: 744.30 },
        ],
      },
    ],
  },

  // ─── CARTÕES (continuação) ─────────────────────────────────────────
  {
    id: "cartao-agradecimento-g",
    name: "Cartão de Agradecimento",
    subtitle: "8,8 × 9,94 cm",
    category: "Cartões",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar", "Papel couchê 300g", "Acabamento fosco"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8,8 × 9,94 cm",
        prices: [
          { qty: 100,   installment: 140.00, cash: 126.00 },
          { qty: 250,   installment: 155.00, cash: 139.50 },
          { qty: 500,   installment: 199.00, cash: 179.10 },
          { qty: 1000,  installment: 280.00, cash: 252.00 },
          { qty: 2000,  installment: 515.00, cash: 463.50 },
        ],
      },
    ],
  },
  {
    id: "cartao-agradecimento-p",
    name: "Cartão de Agradecimento",
    subtitle: "4,8 × 4,25 cm",
    category: "Cartões",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar", "Papel couchê 300g", "Acabamento fosco"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "4,8 × 4,25 cm",
        prices: [
          { qty: 200,   installment: 112.00, cash: 100.80 },
          { qty: 500,   installment: 130.00, cash: 117.00 },
          { qty: 1000,  installment: 167.00, cash: 150.30 },
          { qty: 2000,  installment: 218.00, cash: 196.20 },
        ],
      },
    ],
  },
  {
    id: "cartao-visitas",
    name: "Cartão de Visitas",
    subtitle: "8,8 × 4,8 cm",
    category: "Cartões",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "8,8 × 4,8 cm",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Papel couchê 300g", "Acabamento fosco"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8,8 × 4,8 cm",
        prices: [
          { qty: 100,   installment: 103.00, cash: 92.70 },
          { qty: 250,   installment: 114.00, cash: 102.60 },
          { qty: 500,   installment: 139.00, cash: 125.10 },
          { qty: 1000,  installment: 175.00, cash: 157.50 },
          { qty: 2000,  installment: 299.00, cash: 269.10 },
          { qty: 3000,  installment: 399.00, cash: 359.10 },
        ],
      },
    ],
  },
  {
    id: "cartao-visitas-verniz",
    name: "Cartão de Visitas",
    subtitle: "Verniz Localizado – Linha Premium",
    category: "Cartões",
    material: "Papel couchê 300g",
    specs: [
      "Papel couchê 300g",
      "Frente e verso coloridos",
      "Fosco com verniz localizado",
      "8,8 × 5,1 cm",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Papel couchê 300g", "Acabamento fosco"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8,8 × 5,1 cm",
        prices: [
          { qty: 100,   installment: 182.00, cash: 163.80 },
          { qty: 500,   installment: 202.00, cash: 181.80 },
          { qty: 1000,  installment: 216.00, cash: 194.40 },
        ],
      },
    ],
  },

  // ─── TAGS (etiqueta de roupas) ─────────────────────────────────────
  {
    id: "etiqueta-roupas",
    name: "Etiqueta de Roupas",
    subtitle: "8,8 × 4,8 cm",
    category: "Etiquetas de Roupas",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "8,8 × 4,8 cm",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "8,8 × 4,8 cm",
        prices: [
          { qty: 100, installment: 127.00, cash: 114.30 },
          { qty: 250, installment: 146.00, cash: 131.40 },
          { qty: 500, installment: 204.00, cash: 183.60 },
          { qty: 1000, installment: 263.00, cash: 236.70 },
          { qty: 2000, installment: 439.00, cash: 395.10 },
          { qty: 3000, installment: 648.00, cash: 583.20 },
          { qty: 5000, installment: 1010.00, cash: 909.00 },
        ],
      },
    ],
  },

  // ─── TAGS (etiquetas de roupas – continuação) ──────────────────────
  {
    id: "mini-etiqueta-roupas",
    name: "Mini Etiqueta de Roupas",
    subtitle: "4,8 × 4,25 cm",
    category: "Etiquetas de Roupas",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "4,8 × 4,25 cm",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "4,8 × 4,25 cm",
        prices: [
          { qty: 250, installment: 125.00, cash: 112.50 },
          { qty: 500, installment: 183.00, cash: 164.70 },
          { qty: 1000, installment: 204.00, cash: 183.60 },
          { qty: 2000, installment: 276.00, cash: 248.40 },
        ],
      },
    ],
  },
  {
    id: "etiqueta-roupas-especial",
    name: "Etiqueta de Roupas",
    subtitle: "Formato Especial",
    category: "Etiquetas de Roupas",
    material: "Papel couchê 250g",
    specs: [
      "Escolha o tamanho da tag até 8,8 × 4,8 cm",
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "Até 8,8 × 4,8 cm",
        prices: [
          { qty: 100, installment: 169.00, cash: 152.10 },
          { qty: 250, installment: 206.00, cash: 185.40 },
          { qty: 500, installment: 273.00, cash: 245.70 },
          { qty: 1000, installment: 285.00, cash: 256.50 },
          { qty: 2000, installment: 479.00, cash: 431.10 },
        ],
      },
    ],
  },
  {
    id: "tag-lacos-tiaras-p1",
    name: "Tag de Laços e Tiaras",
    subtitle: "9 × 6,5 cm",
    category: "Tags de Laços e Tiaras",
    material: "Papel couchê 300g",
    specs: [
      "Papel couchê 300g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "9 × 6,5 cm",
        prices: [
          { qty: 100, installment: 209.00, cash: 188.10 },
          { qty: 250, installment: 271.00, cash: 243.90 },
          { qty: 500, installment: 355.00, cash: 319.50 },
          { qty: 1000, installment: 443.00, cash: 398.70 },
          { qty: 2000, installment: 828.00, cash: 745.20 },
        ],
      },
    ],
  },
  {
    id: "tag-lacos-tiaras-p2",
    name: "Tag de Laços e Tiaras",
    subtitle: "7,5 × 9,5 cm",
    category: "Tags de Laços e Tiaras",
    material: "Papel couchê 300g",
    specs: [
      "Papel couchê 300g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "7,5 × 9,5 cm",
        prices: [
          { qty: 100, installment: 209.00, cash: 188.10 },
          { qty: 250, installment: 271.00, cash: 243.90 },
          { qty: 500, installment: 355.00, cash: 319.50 },
          { qty: 1000, installment: 443.00, cash: 398.70 },
          { qty: 2000, installment: 828.00, cash: 745.20 },
        ],
      },
    ],
  },
  {
    id: "tag-lacos-tiaras-m",
    name: "Tag de Laços e Tiaras",
    subtitle: "15 × 4,82 cm",
    category: "Tags de Laços e Tiaras",
    material: "Papel couchê 300g",
    specs: [
      "Papel couchê 300g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "15 × 4,82 cm",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "15 × 4,82 cm",
        prices: [
          { qty: 100, installment: 179.00, cash: 161.10 },
          { qty: 250, installment: 216.00, cash: 194.40 },
          { qty: 500, installment: 282.00, cash: 253.80 },
          { qty: 1000, installment: 399.00, cash: 359.10 },
          { qty: 2000, installment: 749.00, cash: 674.10 },
        ],
      },
    ],
  },
  {
    id: "tag-lacos-tiaras-g1",
    name: "Tag de Laços e Tiaras",
    subtitle: "15 × 8,8 cm",
    category: "Tags de Laços e Tiaras",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "15 × 8,8 cm",
        prices: [
          { qty: 100, installment: 270.00, cash: 243.00 },
          { qty: 250, installment: 303.00, cash: 272.70 },
          { qty: 500, installment: 382.00, cash: 343.80 },
          { qty: 1000, installment: 453.00, cash: 407.70 },
          { qty: 2000, installment: 885.00, cash: 796.50 },
        ],
      },
    ],
  },
  {
    id: "tag-lacos-tiaras-g2",
    name: "Tag de Laços e Tiaras",
    subtitle: "12,5 × 8,8 cm",
    category: "Tags de Laços e Tiaras",
    material: "Papel couchê 250g",
    specs: [
      "Papel couchê 250g",
      "Frente e verso coloridos",
      "Brilho total na frente",
      "NÃO trabalhamos com fidelização de cores",
    ],
    additionals: ["Furo de pendurar e cortes", "Papel couchê 300g", "Acabamento fosco", "Verniz localizado"],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "12,5 × 8,8 cm",
        prices: [
          { qty: 100, installment: 270.00, cash: 243.00 },
          { qty: 250, installment: 303.00, cash: 272.70 },
          { qty: 500, installment: 382.00, cash: 343.80 },
          { qty: 1000, installment: 453.00, cash: 407.70 },
          { qty: 2000, installment: 885.00, cash: 796.50 },
        ],
      },
    ],
  },

  // ─── OUTROS ────────────────────────────────────────────────────────
  {
    id: "bloco-pedidos",
    name: "Bloco de Pedidos",
    subtitle: "15 × 10 cm",
    category: "Outros",
    material: "Papel Sulfite 75g (P&B) / 90g (Colorido)",
    specs: [
      "Tamanho: 15 × 10 cm",
      "100 folhas destacáveis por bloco",
      "Impressão somente na frente",
      "Arte 100% personalizada",
      "Versão colorida em papel sulfite 90g",
      "Versão preto e branco em papel sulfite 75g",
      "NÃO trabalhamos com fidelização de cores",
      "Prazo de produção: 5 a 6 dias úteis após a aprovação da arte",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "Colorido – Papel Sulfite 90g",
        prices: [
          { qty: 1, installment: 113.00, cash: 101.70 },
          { qty: 2, installment: 173.00, cash: 155.70 },
          { qty: 5, installment: 318.00, cash: 286.20 },
        ],
      },
      {
        label: "Preto e Branco – Papel Sulfite 75g",
        prices: [
          { qty: 1, installment: 100.00, cash: 90.00 },
          { qty: 2, installment: 149.00, cash: 134.10 },
          { qty: 5, installment: 162.00, cash: 145.80 },
        ],
      },
    ],
  },
  {
    id: "panfleto",
    name: "Panfleto",
    subtitle: "10 × 15 cm / 10 × 14 cm",
    category: "Outros",
    material: "Papel couchê 120g (até 500 uni) / 90g (1000+ uni)",
    specs: [
      "Até 500 uni: 10 × 15 cm, papel couchê 120g, frente colorida sem brilho",
      "De 1000 uni: 10 × 14 cm, papel couchê 90g, frente colorida sem brilho",
      "Frete Grátis a partir de 1000 unidades",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "10 × 15 cm / 10 × 14 cm",
        prices: [
          { qty: 100, installment: 129.00, cash: 116.10 },
          { qty: 250, installment: 205.00, cash: 184.50 },
          { qty: 500, installment: 279.00, cash: 251.10 },
          { qty: 1000, installment: 359.00, cash: 323.10 },
          { qty: 2500, installment: 429.00, cash: 386.10 },
        ],
      },
    ],
  },
  {
    id: "display-pix-10x15",
    name: "Display PIX Personalizado",
    subtitle: "10 × 15 cm",
    category: "Outros",
    material: "Acrílico cristal 2mm",
    specs: [
      "Acrílico cristal 2mm",
      "Formato L — base dobrada de 5 cm",
      "Arte personalizada com sua logo e QR code",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "10 × 15 cm",
        dimensions: "10 x 15 cm",
        prices: [
          { qty: 1, installment: 50.00, cash: 45.00, unitPrice: 45.00 },
          { qty: 5, installment: 202.00, cash: 181.80, unitPrice: 36.36 },
          { qty: 10, installment: 361.00, cash: 324.90, unitPrice: 32.49 },
        ],
      },
    ],
  },

  {
    id: "banner",
    name: "Banner",
    category: "Outros",
    material: "Lona 280g",
    specs: [
      "Lona 280g",
      "Frente colorida",
      "Sem brilho",
      "Acompanha bastão e barbante",
      "Tamanhos disponíveis: 40×60, 50×70, 60×90, 70×120, 90×120, 90×180 cm",
      "NÃO trabalhamos com fidelização de cores",
    ],
    highlights: ["10% OFF NO PIX", "6x SEM JUROS"],
    variants: [
      {
        label: "Consulte o tamanho desejado",
        prices: [
          { qty: 1, installment: 0, cash: 0 },
        ],
      },
    ],
  },

];

export const categories = [
  "Todos",
  "Tags de Acessórios",
  "Sacolinhas",
  "Cartões",
  "Adesivos",
  "Tags de Laços e Tiaras",
  "Etiquetas de Roupas",
  "Kits",
  "Outros",
];
