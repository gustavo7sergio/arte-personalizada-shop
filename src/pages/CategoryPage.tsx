import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, MessageCircle, Package, Tag, CreditCard, ShoppingCart, Search, ArrowRight } from "lucide-react";
import { useState } from "react";
import { products, type Product } from "@/data/products";
import { productImages } from "@/data/productImages";
import { productPageByProductId } from "@/data/productPages";
import { productGalleryExtras } from "@/data/productGalleries";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import ImageZoom from "@/components/ImageZoom";
import ProductImage from "@/components/ProductImage";
import ProductBadges from "@/components/ProductBadges";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { categoryContent } from "@/data/categoryContent";
import { cardCategoryPriority } from "@/lib/cardCategoryOrder";

const formatCurrency = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function PriceSelector({ product, image }: { product: Product; image?: string }) {
  const [activeVariant, setActiveVariant] = useState(0);
  const [selectedQtyIndex, setSelectedQtyIndex] = useState(0);
  const { addItem } = useCart();
  
  const variant = product.variants[activeVariant];
  const selected = variant.prices[selectedQtyIndex];

  const handleVariantChange = (i: number) => {
    setActiveVariant(i);
    setSelectedQtyIndex(0);
  };

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      productName: product.name,
      subtitle: product.subtitle,
      variantLabel: variant.label,
      qty: selected.qty,
      cashPrice: selected.cash,
      installmentPrice: selected.installment,
      unitPrice: selected.unitPrice,
      image,
    });
    toast.success("Adicionado ao carrinho! 🛒", {
      description: `${product.name}${product.subtitle ? " – " + product.subtitle : ""} · ${selected.qty} uni`,
    });
  };

  return (
    <div className="flex flex-col gap-4">
      {product.variants.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {product.variants.map((v, i) => (
            <button
              key={i}
              onClick={() => handleVariantChange(i)}
              aria-pressed={activeVariant === i}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-body font-medium transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                activeVariant === i
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-muted-foreground border-border hover:border-primary/50"
              )}
            >
              {v.label}
            </button>
          ))}
        </div>
      )}

      {variant.dimensions && (
        <p className="text-xs text-muted-foreground font-body flex items-center gap-1">
          <Package className="h-3 w-3" />
          {variant.dimensions}
        </p>
      )}

      {variant.prices[0]?.cash !== 0 && (
        <div>
          <p className="text-xs font-body font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
            Selecione a quantidade
          </p>
          <div className="flex flex-wrap gap-2">
            {variant.prices.map((row, i) => (
              <button
                key={i}
                onClick={() => setSelectedQtyIndex(i)}
                aria-pressed={selectedQtyIndex === i}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-body font-medium transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  selectedQtyIndex === i
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-card text-foreground border-border hover:border-primary/60 hover:bg-accent/30"
                )}
              >
                {row.qty.toLocaleString("pt-BR")} uni
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price box */}
      {selected.cash === 0 ? (
        <div className="rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-card to-accent/10 p-5 text-center space-y-2">
          <Tag className="h-6 w-6 text-primary mx-auto" />
          <p className="font-display font-semibold text-foreground">Preço sob consulta</p>
          <p className="text-xs font-body text-muted-foreground">
            Entre em contato para receber seu orçamento personalizado com base no tamanho escolhido.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-card to-accent/10 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-primary/10 rounded-full p-1.5">
                <Tag className="h-3.5 w-3.5 text-primary" />
              </div>
              <span className="text-xs font-body text-muted-foreground font-medium">PIX / À vista <strong>10% OFF</strong></span>
            </div>
            <div className="text-right">
              <p className="text-2xl font-display font-bold text-primary">
                {formatCurrency(selected.cash)}
              </p>
              {(() => {
                const unit = selected.unitPrice ?? (selected.cash > 0 && selected.qty > 0 ? +(selected.cash / selected.qty).toFixed(2) : undefined);
                return unit ? (
                  <p className="text-xs text-muted-foreground font-body">
                    {formatCurrency(unit)} / uni
                  </p>
                ) : null;
              })()}
            </div>
          </div>

          <div className="h-px bg-border/60" />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-accent rounded-full p-1.5">
                <CreditCard className="h-3.5 w-3.5 text-accent-foreground" />
              </div>
              <span className="text-xs font-body text-muted-foreground font-medium">6x sem juros</span>
            </div>
            <p className="text-base font-body font-semibold text-foreground">
              {formatCurrency(selected.installment)}
            </p>
          </div>
        </div>
      )}

      <Button
        onClick={handleAddToCart}
        className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-body gap-2"
      >
        <ShoppingCart className="h-4 w-4" />
        Adicionar ao carrinho
      </Button>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [expanded, setExpanded] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const rawImage = productImages[product.id];
  const images = Array.isArray(rawImage) ? rawImage : rawImage ? [rawImage] : [];
  const image = images[imageIndex] || images[0];

  const pilotPage = productPageByProductId(product.id);

  // "A partir de" — menor preço cash > 0
  const minCash = Math.min(
    ...product.variants.flatMap((v) => v.prices.map((r) => r.cash)).filter((n) => n > 0)
  );
  const hasPrice = Number.isFinite(minCash);

  const rawDimension =
    product.variants[0]?.dimensions ?? product.variants[0]?.label ?? product.subtitle;
  const mainDimension = rawDimension ? rawDimension.replace(/×/g, "x") : rawDimension;


  const hoverImage =
    pilotPage && productGalleryExtras[pilotPage.slug]?.[0]?.src
      ? productGalleryExtras[pilotPage.slug][0].src
      : images[1] && images[1] !== image
      ? images[1]
      : undefined;

  const CardImage = (
    <div className="overflow-hidden bg-muted/20 relative group aspect-[4/3]">
      <ProductBadges productId={product.id} overlay />
      <ProductImage
        src={image}
        alt={product.name + (product.subtitle ? " – " + product.subtitle : "")}
        className="w-full h-full object-contain p-2"
      />

      {hoverImage && (
        <img
          src={hoverImage}
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="hidden md:block absolute inset-0 w-full h-full object-contain p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        />
      )}
      {!pilotPage && images.length > 1 && (
        <>
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setImageIndex((p) => (p - 1 + images.length) % images.length); }}
            aria-label="Imagem anterior"
            className="absolute z-20 left-2 top-1/2 -translate-y-1/2 bg-card/80 backdrop-blur-sm rounded-full p-1.5 shadow-sm hover:bg-card transition-colors"
          >
            <ChevronLeft className="h-4 w-4 text-foreground" />
          </button>
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setImageIndex((p) => (p + 1) % images.length); }}
            aria-label="Próxima imagem"
            className="absolute z-20 right-2 top-1/2 -translate-y-1/2 bg-card/80 backdrop-blur-sm rounded-full p-1.5 shadow-sm hover:bg-card transition-colors"
          >
            <ChevronRight className="h-4 w-4 text-foreground" />
          </button>
        </>
      )}
    </div>
  );

  const displayName = pilotPage?.displayName ?? product.name;

  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-card hover:shadow-hover transition-shadow duration-300 flex flex-col">
      {image && (
        pilotPage ? (
          <Link to={`/produto/${pilotPage.slug}`} aria-label={`Ver ${displayName}`}>
            {CardImage}
          </Link>
        ) : (
          <>
            <div className="relative">
              {CardImage}
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label={`Ampliar imagem de ${displayName}`}
                className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
              />
            </div>
            <ImageZoom
              src={image}
              alt={product.name + (product.subtitle ? " – " + product.subtitle : "")}
              open={zoomOpen}
              onOpenChange={setZoomOpen}
            />
          </>
        )
      )}

      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="min-w-0">
          <h3 className="font-display font-semibold text-base md:text-lg text-foreground leading-tight">
            {pilotPage ? (
              <Link to={`/produto/${pilotPage.slug}`} className="hover:text-primary transition-colors">
                {displayName}
              </Link>
            ) : (
              displayName
            )}
          </h3>
        </div>

        {hasPrice && (
          <div className="flex items-center gap-2 flex-wrap">
            <div>
              <p className="text-[11px] font-body text-muted-foreground uppercase tracking-wider">A partir de</p>
              <p className="text-xl font-display font-bold text-primary leading-tight">{formatCurrency(minCash)}</p>
            </div>
            <span className="bg-primary/10 text-primary text-[10px] font-body font-bold px-2 py-0.5 rounded-full whitespace-nowrap shrink-0">
              10% OFF no PIX
            </span>
          </div>
        )}

        {pilotPage ? (
          <Button asChild className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-body gap-2 mt-auto">
            <Link to={`/produto/${pilotPage.slug}`}>
              Ver produto
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        ) : (
          <Button
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
            variant={expanded ? "outline" : "default"}
            className={cn(
              "w-full rounded-full font-body gap-2 mt-auto",
              !expanded && "bg-primary hover:bg-primary/90 text-primary-foreground"
            )}
          >
            {expanded ? (
              <>Recolher <ChevronUp className="h-4 w-4" /></>
            ) : (
              <>Ver opções e comprar <ChevronDown className="h-4 w-4" /></>
            )}
          </Button>
        )}
      </div>

      {!pilotPage && expanded && (
        <div className="px-5 pb-5 pt-1 border-t border-border/60 space-y-4 bg-accent/10">
          <div>
            <p className="text-xs font-body font-semibold text-foreground mb-1 mt-3">Informações:</p>
            <ul className="space-y-0.5">
              {product.specs.map((s, i) => (
                <li key={i} className="text-xs font-body text-muted-foreground flex gap-1.5">
                  <span className="text-primary mt-0.5">•</span>{s}
                </li>
              ))}
            </ul>
            {product.additionals && product.additionals.length > 0 && (
              <>
                <p className="text-xs font-body font-semibold text-foreground mb-1 mt-3">Adicionais:</p>
                <ul className="space-y-0.5">
                  {product.additionals.map((a, i) => (
                    <li key={i} className="text-xs font-body text-muted-foreground flex gap-1.5">
                      <span className="text-primary mt-0.5">+</span>{a}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <PriceSelector product={product} image={image} />
        </div>
      )}
    </div>
  );
}

const CategoryPage = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();

  const slugToCategory: Record<string, string> = {
    "tags-personalizadas-para-semijoias": "Tags de Acessórios",
    "cartoes-personalizados-para-semijoias": "Cartões",
    "sacolinhas-personalizadas-para-semijoias": "Sacolinhas",
    "adesivos-personalizados-para-semijoias": "Adesivos",
    "tags-personalizadas-para-lacos-e-tiaras": "Tags de Laços e Tiaras",
    "etiquetas-personalizadas-para-roupas": "Etiquetas de Roupas",
    "kits-de-tags-para-semijoias": "Kits",
    "papelaria-personalizada": "Outros",
  };

  const slugToDisplayName: Record<string, string> = {
    "tags-personalizadas-para-semijoias": "Tags Personalizadas para Semijoias",
    "cartoes-personalizados-para-semijoias": "Cartões Personalizados para Semijoias",
    "sacolinhas-personalizadas-para-semijoias": "Sacolinhas Personalizadas para Semijoias",
    "adesivos-personalizados-para-semijoias": "Adesivos Personalizados para Semijoias",
    "tags-personalizadas-para-lacos-e-tiaras": "Tags Personalizadas para Laços e Tiaras",
    "etiquetas-personalizadas-para-roupas": "Etiquetas Personalizadas para Roupas",
    "kits-de-tags-para-semijoias": "Kits de Tags para Semijoias",
    "papelaria-personalizada": "Papelaria Personalizada",
  };

  const categoryName = slugToCategory[categorySlug ?? ""] ?? categorySlug;
  const displayName = slugToDisplayName[categorySlug ?? ""] ?? categoryName;

  const getGroupKey = (product: Product) => {
    const name = product.name.toLowerCase();
    const subtitle = (product.subtitle ?? "").toLowerCase();
    const full = name + " " + subtitle;

    // Destaque: Caixinha Personalizada para Semijoias 4,4 x 7,3 x 5,6 cm.
    if (full.includes("caixinha") && (full.includes("4,4") || full.includes("4.4")) && (full.includes("7,3") || full.includes("7.3"))) {
      return "01-caixinha-destaque";
    }

    if (name.includes("trio") && name.includes("colar")) return "05-trio-brincos-colar";
    if (name.includes("brincos") && name.includes("colar")) return "04-brincos-colar";
    if (name.includes("trio") && name.includes("brincos")) return "03-trio-brincos";
    if (name.includes("brincos")) return "02-brincos";
    if (name.includes("anel")) return "06-anel";
    if (name.includes("pulseira")) return "07-pulseira";
    if (name.includes("laços") || name.includes("tiaras")) return "08-lacos";
    if (name.includes("semaninha")) return "09-semaninha";
    if (name.includes("acessórios") || name.includes("acessorios")) return "10-acessorios";
    return "99-" + name;
  };

  const categoryProducts = products
    .filter((p) => p.category === categoryName)
    .filter((p) => {
      // Dedupe: piloto pages consolidam vários produtos em uma única página.
      // Mantém apenas o primeiro id (representante) para não duplicar o card.
      const page = productPageByProductId(p.id);
      return !page || page.productIds[0] === p.id;
    })
    .sort((a, b) => {
      if (categoryName === "Cartões") {
        const priority = cardCategoryPriority(a.id) - cardCategoryPriority(b.id);
        if (priority !== 0) return priority;
      }
      return getGroupKey(a).localeCompare(getGroupKey(b));
    });

  const content = categoryContent[categorySlug ?? ""];
  const pageTitle = content?.seoTitle ?? `${displayName} | GS Cartões`;
  const pageDesc =
    content?.seoDescription ??
    `Tabela de preços de ${displayName?.toLowerCase()} com sua marca. Envio para todo o Brasil.`;
  const canonical = `/categoria/${categorySlug}`;


  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: pageTitle,
      description: pageDesc,
      url: `https://www.gscartoes.com${canonical}`,
    },
  ];
  if (content?.faqs?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={`https://www.gscartoes.com${canonical}`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={`https://www.gscartoes.com${canonical}`} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <Navbar />

      <main className="pt-44 pb-20 md:pt-44 md:pb-28">
        <div className="container mx-auto px-6">
          {/* Breadcrumb */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-body font-bold text-muted-foreground hover:text-foreground transition-colors mb-3 group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Voltar a home
          </Link>

          {/* Header */}
          <div className="mb-4">
            <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground">
              {displayName}
            </h1>
          </div>

          {/* SEO intro */}
          {content?.intro && content.intro.length > 0 && (
            <section className="mb-6 max-w-3xl">
              <div className="space-y-4">
                {content.intro.map((p, i) => (
                  <p key={i} className="text-muted-foreground font-body leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          )}

          {/* Products */}
          {categoryProducts.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground font-body">
              <Package className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p>Produtos dessa categoria em breve!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <h2 className="sr-only">Produtos da categoria {categoryName}</h2>
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* FAQ */}
          {content?.faqs && content.faqs.length > 0 && (
            <section className="mt-16 max-w-3xl">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-6">
                Perguntas frequentes sobre {categoryName}
              </h2>
              <div className="space-y-5">
                {content.faqs.map((f, i) => (
                  <div key={i} className="border-b border-border/60 pb-5">
                    <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                      {f.q}
                    </h3>
                    <p className="text-muted-foreground font-body leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}



          <div className="flex justify-center mt-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-body font-bold text-muted-foreground hover:text-foreground transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Voltar a home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;
