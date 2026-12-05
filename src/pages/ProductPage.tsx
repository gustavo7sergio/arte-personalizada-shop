import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { lazy, Suspense, useState, useMemo } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Search, ShoppingCart, Package, Tag, CreditCard, ChevronRight as ChevronRightIcon } from "lucide-react";
import { products, type Product } from "@/data/products";
import { productImages } from "@/data/productImages";
import { productPageBySlug, prazoShortLine, type ProductColorOption } from "@/data/productPages";
import { buildGallery } from "@/data/productGalleries";
import { getProductResponsiveImage } from "@/data/productResponsiveImages";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductImage from "@/components/ProductImage";
import ProductBadges from "@/components/ProductBadges";
import MascotImage from "@/components/MascotImage";
import { ProductViewTracking } from "@/components/MetaTracking";


import DeferUntilVisible from "@/components/DeferUntilVisible";

const ProductSuggestions = lazy(() => import("@/components/ProductSuggestions"));
const SocialProofSection = lazy(() => import("@/components/SocialProofSection"));
const ImageZoom = lazy(() => import("@/components/ImageZoom"));
const ProductVideo = lazy(() => import("@/components/ProductVideo"));


import { getRelatedProducts, getComplementaryProducts } from "@/lib/productSuggestions";

const formatCurrency = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

interface FlatVariant {
  product: Product;
  variantIndex: number;
  label: string;
  dimensions?: string;
}

// Grupo de amostras visuais de cor (mostruário) usado na página do produto.
const ColorSwatchGroup = ({
  title,
  options,
}: {
  title: string;
  options: ProductColorOption[];
}) => (
  <div>
    <p className="text-xs font-body font-semibold text-foreground mb-3 uppercase tracking-wider">{title}</p>
    <ul className="flex flex-wrap gap-x-4 gap-y-3">
      {options.map((c) => (
        <li key={c.name} className="flex flex-col items-center gap-1.5 w-14">
          <span
            className="h-9 w-9 rounded-full border border-border shadow-sm"
            style={{ backgroundColor: c.hex }}
            aria-hidden="true"
          />
          <span className="text-[11px] font-body text-muted-foreground text-center leading-tight">{c.name}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ProductPage = () => {
  const { productSlug } = useParams<{ productSlug: string }>();
  const config = productPageBySlug(productSlug ?? "");

  const sourceProducts = useMemo(
    () => (config ? config.productIds.map((id) => products.find((p) => p.id === id)).filter(Boolean) as Product[] : []),
    [config]
  );

  const normalizeX = (s?: string) => (s ? s.replace(/×/g, "x") : s);

  const flatVariants: FlatVariant[] = useMemo(() => {
    const arr: FlatVariant[] = [];
    sourceProducts.forEach((p) => {
      p.variants.forEach((v, i) => {
        const subtitleLabel = p.subtitle && sourceProducts.length > 1 ? p.subtitle : v.label;
        arr.push({ product: p, variantIndex: i, label: normalizeX(subtitleLabel) || "", dimensions: normalizeX(v.dimensions) });
      });
    });
    return arr;
  }, [sourceProducts]);



  const [activeFlat, setActiveFlat] = useState(0);
  const [selectedQtyIndex, setSelectedQtyIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const { addItem } = useCart();
  

  if (!config) return <Navigate to="/" replace />;
  if (sourceProducts.length === 0) return <Navigate to={`/categoria/${config.categorySlug}`} replace />;

  const current = flatVariants[activeFlat];
  const currentVariant = current.product.variants[current.variantIndex];
  const selected = currentVariant.prices[selectedQtyIndex] ?? currentVariant.prices[0];

  // Gallery: mockup(s) principal(is) + imagens extras (medidas, frente/verso, fotos, detalhes)
  const mockupSources: string[] = sourceProducts.flatMap((p) => {
    const raw = productImages[p.id];
    return Array.isArray(raw) ? raw : raw ? [raw] : [];
  });
  const gallery = buildGallery(config.slug, mockupSources, config.displayName);
  const heroImage = gallery[imageIndex]?.src ?? gallery[0]?.src;
  const heroAlt = gallery[imageIndex]?.alt ?? config.displayName;
  const firstGalleryImage = gallery[0];
  const firstResponsiveImage = firstGalleryImage ? getProductResponsiveImage(firstGalleryImage.src) : undefined;
  const heroResponsiveImage = heroImage ? getProductResponsiveImage(heroImage) : undefined;

  const minPrice = Math.min(
    ...sourceProducts.flatMap((p) => p.variants.flatMap((v) => v.prices.map((r) => r.cash))).filter((n) => n > 0)
  );

  const specs = sourceProducts[0].specs;
  const additionals = sourceProducts[0].additionals;
  const material = sourceProducts[0].material;

  const handleVariantSwitch = (i: number) => {
    setActiveFlat(i);
    setSelectedQtyIndex(0);
    const mapped = config.variantImageMap?.[i];
    if (typeof mapped === "number" && mapped >= 0 && mapped < gallery.length) {
      setImageIndex(mapped);
    }
  };

  const handleAddToCart = () => {
    addItem({
      productId: current.product.id,
      productName: current.product.name,
      subtitle: current.product.subtitle,
      variantLabel: currentVariant.label,
      qty: selected.qty,
      cashPrice: selected.cash,
      installmentPrice: selected.installment,
      unitPrice: selected.unitPrice,
      image: heroImage,
    });
    toast.success("Adicionado ao carrinho! 🛒", {
      description: `${current.product.name} · ${currentVariant.label} · ${selected.qty} uni`,
    });
  };

  const canonical = `/produto/${config.slug}`;
  const absoluteUrl = `https://www.gscartoes.com${canonical}`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: config.displayName,
    description: config.seoDescription,
    brand: { "@type": "Brand", name: "GS Cartões" },
    category: config.categoryLabel,
    material,
    image: firstGalleryImage ? [`https://www.gscartoes.com${firstGalleryImage.src}`] : undefined,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "BRL",
      lowPrice: minPrice.toFixed(2),
      offerCount: flatVariants.reduce((acc, fv) => acc + fv.product.variants[fv.variantIndex].prices.length, 0),
      availability: "https://schema.org/InStock",
      url: absoluteUrl,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://www.gscartoes.com/" },
      { "@type": "ListItem", position: 2, name: config.categoryLabel, item: `https://www.gscartoes.com/categoria/${config.categorySlug}` },
      { "@type": "ListItem", position: 3, name: config.displayName, item: absoluteUrl },
    ],
  };

  const faqJsonLd = config.faqs && config.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  } : null;

  const absoluteHeroImage = firstGalleryImage ? `https://www.gscartoes.com${firstGalleryImage.src}` : undefined;
  const socialImageAlt = firstGalleryImage?.alt ?? config.displayName;

  return (
    <div className="min-h-screen bg-background">
      <ProductViewTracking ids={config.productIds} name={config.displayName} />
      <Helmet>
        <title>{config.seoTitle}</title>
        <meta name="description" content={config.seoDescription} />
        <link rel="canonical" href={absoluteUrl} />
        {firstGalleryImage && (
          <link
            rel="preload"
            as="image"
            href={firstGalleryImage.src}
            imageSrcSet={firstResponsiveImage?.mainSrcSet}
            imageSizes="(min-width: 1024px) 45vw, calc(100vw - 3rem)"
            fetchPriority="high"
          />
        )}
        <meta property="og:site_name" content="GS Cartões" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:title" content={config.seoTitle} />
        <meta property="og:description" content={config.seoDescription} />
        <meta property="og:url" content={absoluteUrl} />
        <meta property="og:type" content="product" />
        {absoluteHeroImage && <meta property="og:image" content={absoluteHeroImage} />}
        {absoluteHeroImage && <meta property="og:image:secure_url" content={absoluteHeroImage} />}
        {absoluteHeroImage && <meta property="og:image:type" content="image/jpeg" />}
        {absoluteHeroImage && <meta property="og:image:alt" content={socialImageAlt} />}
        {absoluteHeroImage && <meta property="og:image:width" content="1200" />}
        {absoluteHeroImage && <meta property="og:image:height" content="1200" />}
        {/* Open Graph Product (Facebook / Pinterest Rich Pins) */}
        <meta property="product:brand" content="GS Cartões" />
        <meta property="product:availability" content="in stock" />
        <meta property="product:condition" content="new" />
        <meta property="product:price:amount" content={minPrice.toFixed(2)} />
        <meta property="product:price:currency" content="BRL" />
        <meta property="product:category" content={config.categoryLabel} />
        <meta property="product:retailer_item_id" content={config.slug} />
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={config.seoTitle} />
        <meta name="twitter:description" content={config.seoDescription} />
        {absoluteHeroImage && <meta name="twitter:image" content={absoluteHeroImage} />}
        {absoluteHeroImage && <meta name="twitter:image:alt" content={socialImageAlt} />}
        {/* Pinterest */}
        <meta name="pinterest-rich-pin" content="true" />
        {absoluteHeroImage && <meta property="pinterest:image" content={absoluteHeroImage} />}
        <meta name="pinterest:description" content={config.seoDescription} />
        <script type="application/ld+json">{JSON.stringify(productJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
        {faqJsonLd && <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>}
      </Helmet>


      <Navbar />

      <main className="pt-32 md:pt-36 pb-16 md:pb-24">
        <div className="container mx-auto px-6">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs md:text-sm font-body text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground transition-colors">Início</Link></li>
              <li aria-hidden="true"><ChevronRightIcon className="h-3.5 w-3.5" /></li>
              <li>
                <Link to={`/categoria/${config.categorySlug}`} className="hover:text-foreground transition-colors">
                  {config.categoryLabel}
                </Link>
              </li>
              <li aria-hidden="true"><ChevronRightIcon className="h-3.5 w-3.5" /></li>
              <li className="text-foreground font-medium" aria-current="page">{config.displayName}</li>
            </ol>
          </nav>

          <Link
            to={`/categoria/${config.categorySlug}`}
            className="inline-flex items-center gap-2 text-sm font-body font-bold text-muted-foreground hover:text-foreground transition-colors mb-6 group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Voltar à categoria
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Galeria */}
            <div className="space-y-3">
              {heroImage && (
                <>
                  <div
                    className="aspect-square bg-muted/20 rounded-2xl overflow-hidden border border-border relative group"
                  >
                    <ProductImage
                      src={heroImage}
                      alt={heroAlt}
                      className="w-full h-full object-contain p-6"
                      priority={imageIndex === 0}
                      srcSet={heroResponsiveImage?.mainSrcSet}
                      sizes="(min-width: 1280px) 544px, (min-width: 1024px) calc(45vw - 3rem), calc(100vw - 3rem)"
                    />
                    <div className="absolute top-3 right-3 bg-card/80 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Search className="h-4 w-4 text-foreground" />
                    </div>
                    <button
                      type="button"
                      onClick={() => setZoomOpen(true)}
                      aria-label={`Ampliar imagem de ${config.displayName}`}
                      className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                    />
                    {gallery.length > 1 && (
                      <>
                        <button
                          onClick={(e) => { e.stopPropagation(); setImageIndex((i) => (i - 1 + gallery.length) % gallery.length); }}
                          aria-label="Imagem anterior"
                          className="absolute z-20 left-3 top-1/2 -translate-y-1/2 bg-card/80 backdrop-blur-sm rounded-full p-2 hover:bg-card"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); setImageIndex((i) => (i + 1) % gallery.length); }}
                          aria-label="Próxima imagem"
                          className="absolute z-20 right-3 top-1/2 -translate-y-1/2 bg-card/80 backdrop-blur-sm rounded-full p-2 hover:bg-card"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>
                  {zoomOpen && (
                    <Suspense fallback={null}>
                      <ImageZoom src={heroImage} alt={heroAlt} open={zoomOpen} onOpenChange={setZoomOpen} />
                    </Suspense>
                  )}


                  {gallery.length > 1 && (
                    <div className="grid grid-cols-4 gap-2">
                      {gallery.map((img, i) => (
                        <button
                          key={i}
                          onClick={() => setImageIndex(i)}
                          aria-pressed={i === imageIndex}
                          className={cn(
                            "aspect-square bg-muted/20 rounded-lg overflow-hidden border-2 transition-colors",
                            i === imageIndex ? "border-primary" : "border-border hover:border-primary/50"
                          )}
                          aria-label={`Ver imagem ${i + 1}`}
                        >
                          <ProductImage
                            src={img.src}
                            srcSet={getProductResponsiveImage(img.src)?.thumbnailSrcSet}
                            sizes="(min-width: 1280px) 130px, (min-width: 1024px) 11vw, calc((100vw - 4.5rem) / 4)"
                            alt={img.alt}
                            width={240}
                            height={240}
                            className="w-full h-full object-contain p-1.5"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Info + compra */}
            <div className="space-y-5">
              <div>
                <span className="text-xs font-body text-primary tracking-[0.18em] uppercase">
                  {config.categoryLabel}
                </span>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2 leading-tight">
                  {config.displayName}
                </h1>
                <ProductBadges productIds={config.productIds} className="mt-3" />

                <p className="text-sm font-body text-muted-foreground mt-2">
                  A partir de <strong className="text-primary">{formatCurrency(minPrice)}</strong> no PIX
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="bg-primary/10 text-primary text-xs font-body font-bold px-3 py-1 rounded-full">10% OFF no PIX</span>
                <span className="bg-accent text-accent-foreground text-xs font-body font-bold px-3 py-1 rounded-full">6x sem juros</span>
              </div>

              {/* Seletor de variantes (tamanhos) */}
              {flatVariants.length > 1 && (
                <div>
                  <p className="text-xs font-body font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
                    Tamanho
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {flatVariants.map((fv, i) => (
                      <button
                        key={i}
                        onClick={() => handleVariantSwitch(i)}
                        aria-pressed={activeFlat === i}
                        className={cn(
                          "px-3 py-2 rounded-lg text-sm font-body font-medium transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                          activeFlat === i
                            ? "bg-primary text-primary-foreground border-primary shadow-sm"
                            : "bg-card text-foreground border-border hover:border-primary/60"
                        )}
                      >
                        {fv.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentVariant.dimensions && (
                <p className="text-xs text-muted-foreground font-body flex items-center gap-1.5">
                  <Package className="h-3.5 w-3.5" />
                  {currentVariant.dimensions}
                </p>
              )}

              {/* Quantidade */}
              <div>
                <p className="text-xs font-body font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
                  Quantidade
                </p>
                <div className="flex flex-wrap gap-2">
                  {currentVariant.prices.map((row, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedQtyIndex(i)}
                      aria-pressed={selectedQtyIndex === i}
                      className={cn(
                        "px-3 py-2 rounded-lg text-sm font-body font-medium transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                        selectedQtyIndex === i
                          ? "bg-primary text-primary-foreground border-primary shadow-sm"
                          : "bg-card text-foreground border-border hover:border-primary/60"
                      )}
                    >
                      {row.qty.toLocaleString("pt-BR")} uni
                    </button>
                  ))}
                </div>
              </div>

              {/* Box de preço */}
              <div className="rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-card to-accent/10 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="bg-primary/10 rounded-full p-1.5">
                      <Tag className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <span className="text-xs font-body text-muted-foreground font-medium">PIX / À vista <strong>10% OFF</strong></span>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-display font-bold text-primary">{formatCurrency(selected.cash)}</p>
                    {(() => {
                      const unit =
                        selected.unitPrice && selected.unitPrice > 0
                          ? selected.unitPrice
                          : selected.qty > 0
                            ? selected.cash / selected.qty
                            : 0;
                      return unit > 0 ? (
                        <p className="text-xs text-muted-foreground font-body">
                          {formatCurrency(unit)} / unidade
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
                  <p className="text-base font-body font-semibold text-foreground">{formatCurrency(selected.installment)}</p>
                </div>
              </div>

              <Button
                onClick={handleAddToCart}
                className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-body gap-2"
              >
                <ShoppingCart className="h-4 w-4" />
                Adicionar ao carrinho
              </Button>

              {/* Mostruário de cores */}
              {(config.colorOptions?.length ?? 0) + (config.logoColorOptions?.length ?? 0) > 0 ? (
                <div className="pt-4 space-y-4">
                  {(config.colorOptions?.length ?? 0) > 0 && (
                    <ColorSwatchGroup title="Cores da fita" options={config.colorOptions!} />
                  )}
                  {(config.logoColorOptions?.length ?? 0) > 0 && (
                    <ColorSwatchGroup title="Cores da logo" options={config.logoColorOptions!} />
                  )}
                  <p className="text-[11px] font-body text-muted-foreground italic">As tonalidades podem variar levemente entre lotes.</p>
                </div>
              ) : null}

              {/* Descrição longa */}
              {config.longDescription && (
                <div className="pt-4 space-y-3">
                  {config.longDescription.map((p, i) => (
                    <p key={i} className="text-sm font-body text-muted-foreground leading-relaxed">{p}</p>
                  ))}
                </div>
              )}

              {/* Especificações */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={`rounded-xl border border-border bg-card/50 p-4 ${!additionals || additionals.length === 0 ? "sm:col-span-2" : ""}`}>
                  <div className="flex items-end gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-body font-semibold text-foreground mb-2 uppercase tracking-wider">Informações técnicas</p>
                      <ul className="space-y-1">
                        {specs.map((s, i) => {
                          const kit = s.match(/^Kit inclui:\s*(.+)$/i);
                          if (kit) {
                            const parts = kit[1].split(/\s*\+\s*/).filter(Boolean);
                            return (
                              <li key={i} className="text-xs font-body text-muted-foreground pt-1">
                                <div className="flex gap-1.5"><span className="text-primary mt-0.5">•</span><span className="font-semibold text-foreground">Kit inclui:</span></div>
                                <ul className="mt-1.5 ml-3 space-y-1 border-l border-border pl-3">
                                  {parts.map((part, j) => (
                                    <li key={j} className="leading-relaxed">{part.replace(/×/g, "x")}</li>
                                  ))}
                                </ul>
                              </li>
                            );
                          }
                          return (
                            <li key={i} className="text-xs font-body text-muted-foreground flex gap-1.5">
                              <span className="text-primary mt-0.5">•</span>{s.replace(/×/g, "x")}
                            </li>
                          );
                        })}
                        <li className="text-xs font-body text-muted-foreground flex gap-1.5">
                          <span className="text-primary mt-0.5">•</span>{prazoShortLine(config).replace(/×/g, "x")}
                        </li>
                      </ul>
                    </div>
                    <MascotImage pose="caminhao" className="w-20 shrink-0 sm:w-24" />
                  </div>
                </div>
                {additionals && additionals.length > 0 && (
                  <div className="rounded-xl border border-border bg-card/50 p-4">
                    <p className="text-xs font-body font-semibold text-foreground mb-2 uppercase tracking-wider">Acabamentos adicionais</p>
                    <ul className="space-y-1">
                      {additionals.map((a, i) => (
                        <li key={i} className="text-xs font-body text-muted-foreground flex gap-1.5">
                          <span className="text-primary mt-0.5">+</span>{a.replace(/×/g, "x")}
                        </li>
                      ))}
                    </ul>
                    <p className="text-[11px] font-body text-muted-foreground mt-2 italic">Acabamentos sob consulta.</p>
                  </div>
                )}
              </div>

              {/* FAQ */}
              {config.faqs && config.faqs.length > 0 && (
                <div className="pt-6 space-y-3">
                  <h2 className="text-xl font-display font-semibold text-foreground">Dúvidas frequentes</h2>
                  {config.faqs.map((f, i) => (
                    <details key={i} className="group border-b border-border/60 pb-3">
                      <summary className="cursor-pointer text-sm font-body font-medium text-foreground flex items-start justify-between gap-3 list-none">
                        <span>{f.q}</span>
                        <ChevronRightIcon className="h-4 w-4 mt-0.5 shrink-0 transition-transform group-open:rotate-90 text-muted-foreground" />
                      </summary>
                      <p className="text-sm font-body text-muted-foreground mt-2 leading-relaxed whitespace-pre-line">{f.a}</p>
                    </details>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Vídeo do produto */}
          {config.youtubeVideoId && (
            <div className="mt-10 lg:mt-14">
              <DeferUntilVisible minHeight={360}>
                <ProductVideo videoId={config.youtubeVideoId} />
              </DeferUntilVisible>
            </div>
          )}

          <DeferUntilVisible minHeight={560}>
            <SocialProofSection />
          </DeferUntilVisible>

          <DeferUntilVisible minHeight={420}>
            <ProductSuggestions
              title="Outros modelos"
              subtitle="Veja outros tamanhos e formatos da mesma categoria"
              items={getRelatedProducts(config.slug, 6)}
            />
          </DeferUntilVisible>

          <DeferUntilVisible minHeight={420}>
            <ProductSuggestions
              title="Combine com"
              subtitle="Produtos que finalizam sua identidade visual"
              items={getComplementaryProducts(config.slug, 6)}
            />
          </DeferUntilVisible>
        </div>
      </main>


      <Footer />
    </div>
  );
};

export default ProductPage;
