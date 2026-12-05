import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  ZoomIn,
  X,
} from 'lucide-react';
import { getProductBySlug, getProductPrice, products, WeightOption } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatINR } from '../utils/formatters';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { ProductCard } from '../components/ProductCard';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export const ProductDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = slug ? getProductBySlug(slug) : undefined;

  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [selectedWeight, setSelectedWeight] = useState<WeightOption>(
    product?.defaultWeight ?? '200g'
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product?.image ?? '');
  const [zoomOpen, setZoomOpen] = useState(false);
  const [bundleAdded, setBundleAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedWeight(product.defaultWeight);
      setQuantity(1);
      setActiveImage(product.image);
      setBundleAdded(false);
    }
  }, [product]);

  useDocumentMeta({
    title: product
      ? `${product.name} | Shubh Live Khakhra Studio (Demo)`
      : 'Product Not Found | Shubh Live Khakhra Studio',
    description: product?.shortDescription ?? 'Explore artisanal Gujarati khakhra varieties.',
  });

  // JSON-LD Product Structured Data (Demo-safe)
  const productSchema = useMemo(() => {
    if (!product) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: `${product.shortDescription} (Illustrative demo listing)`,
      brand: {
        '@type': 'Brand',
        name: 'Shubh Live Khakhra Studio (Demo)',
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: getProductPrice(product, selectedWeight),
        availability: 'https://schema.org/InStock',
      },
    };
  }, [product, selectedWeight]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#38251D]">Flavour Not Found</h1>
        <p className="mt-3 text-sm text-[#38251D]/75">
          The requested khakhra product could not be located in our demo catalogue.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#B95632] px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Shop
        </Link>
      </div>
    );
  }

  const currentPrice = getProductPrice(product, selectedWeight);
  const wishlisted = isInWishlist(product.id);

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const bundlePartner =
    products.find((p) => p.id !== product.id && p.category !== product.category) ??
    products[0];

  const handleBuyNow = () => {
    addItem(product, selectedWeight, quantity, false);
    navigate('/checkout');
  };

  const handleAddBundle = () => {
    addItem(product, selectedWeight, 1, false);
    addItem(bundlePartner, bundlePartner.defaultWeight, 1, true);
    setBundleAdded(true);
  };

  const singleItemWhatsAppMsg = `Hello Shubh Live Khakhra Studio! I would like to enquire about ${product.name} (${selectedWeight}) x ${quantity} — Sample Price: ${formatINR(
    currentPrice * quantity
  )}. (Demo Storefront Enquiry)`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      )}

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#38251D]/70">
        <Link to="/" className="hover:text-[#B95632]">
          Home
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-[#B95632]">
          Shop
        </Link>
        <span>/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-[#B95632]">
          {product.categoryLabel}
        </Link>
        <span>/</span>
        <span className="font-medium text-[#38251D] truncate">{product.name}</span>
      </nav>

      {/* Main Product Split */}
      <div className="grid gap-10 lg:grid-cols-12">
        {/* LEFT: Gallery + Zoom */}
        <div className="lg:col-span-6 space-y-4">
          <div className="group relative overflow-hidden rounded-3xl border border-[#38251D]/12 bg-[#F0E3D2]">
            <img
              src={activeImage}
              alt={product.name}
              className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-zoom-in"
              onClick={() => setZoomOpen(true)}
            />
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Enlarge product image"
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#38251D]/85 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-xs hover:bg-[#B95632] transition-colors"
            >
              <ZoomIn className="h-3.5 w-3.5" />
              Zoom Preview
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {product.gallery.map((imgUrl, index) => (
              <button
                key={`${imgUrl}-${index}`}
                type="button"
                onClick={() => setActiveImage(imgUrl)}
                className={`overflow-hidden rounded-xl border-2 transition-all ${
                  activeImage === imgUrl
                    ? 'border-[#B95632] shadow-sm'
                    : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${product.name} preview ${index + 1}`}
                  className="aspect-[4/3] w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: Product Controls & Info */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#F0E3D2] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#B95632]">
                {product.categoryLabel}
              </span>
              <span className="rounded-full border border-[#38251D]/15 bg-white px-3 py-1 text-xs font-medium text-[#38251D]/75">
                Illustrative Demo Product
              </span>
            </div>

            <h1 className="mt-3 font-serif text-3xl font-semibold text-[#38251D] sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="font-serif text-3xl font-bold text-[#38251D]">
                {formatINR(currentPrice)}
              </span>
              <span className="text-sm text-[#38251D]/65">/ {selectedWeight} pack</span>
              <span className="rounded-md bg-[#E9B84B]/25 px-2.5 py-0.5 text-xs font-semibold text-[#38251D]">
                Sample Demo Price
              </span>
            </div>

            <p className="mt-4 text-base leading-relaxed text-[#38251D]/80">
              {product.shortDescription}
            </p>
          </div>

          {/* Weight Selector */}
          <div className="border-t border-[#38251D]/10 pt-5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/70">
              Select Pack Weight (Sample Variant Pricing)
            </label>
            <div className="mt-2.5 grid grid-cols-3 gap-3">
              {product.variants.map((variant) => {
                const selected = selectedWeight === variant.weight;
                return (
                  <button
                    key={variant.weight}
                    type="button"
                    onClick={() => setSelectedWeight(variant.weight)}
                    className={`rounded-xl border px-3 py-3 text-center transition-all ${
                      selected
                        ? 'border-[#B95632] bg-[#B95632]/8 text-[#38251D] ring-1 ring-[#B95632]'
                        : 'border-[#38251D]/15 bg-white text-[#38251D]/80 hover:border-[#B95632]/50'
                    }`}
                  >
                    <div className="text-sm font-semibold">{variant.weight}</div>
                    <div className="mt-0.5 text-xs text-[#B95632] font-medium">
                      {formatINR(variant.price)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-xl border border-[#38251D]/20 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 py-3 text-[#38251D] hover:bg-[#F0E3D2] rounded-l-xl"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-10 text-center text-sm font-semibold text-[#38251D]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                  aria-label="Increase quantity"
                  className="px-3.5 py-3 text-[#38251D] hover:bg-[#F0E3D2] rounded-r-xl"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addItem(product, selectedWeight, quantity, true)}
                className="flex flex-1 basis-[190px] items-center justify-center gap-2 rounded-xl bg-[#B95632] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#a04727] transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart — {formatINR(currentPrice * quantity)}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-colors ${
                  wishlisted
                    ? 'border-[#B95632] bg-[#B95632] text-white'
                    : 'border-[#38251D]/20 bg-white text-[#38251D] hover:border-[#B95632] hover:text-[#B95632]'
                }`}
              >
                <Heart className={`h-5 w-5 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleBuyNow}
                className="flex items-center justify-center rounded-xl bg-[#38251D] px-5 py-3 text-sm font-semibold text-[#FFF9F0] hover:bg-[#2a1b15] transition-colors"
              >
                Buy Now (Demo Checkout)
              </button>
              <a
                href={buildWhatsAppUrl(singleItemWhatsAppMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-emerald-700/25 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>

          {/* Ingredients & Storage Placeholders */}
          <div className="space-y-4 rounded-2xl border border-[#38251D]/12 bg-white p-5">
            <div>
              <h2 className="font-serif text-base font-semibold text-[#38251D]">
                Ingredients (Placeholder)
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#38251D]/78">
                {product.ingredientsPlaceholder.map((ing) => (
                  <li key={ing}>{ing}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#38251D]/10 pt-3.5">
              <h2 className="font-serif text-base font-semibold text-[#38251D]">
                Storage Instructions (Placeholder)
              </h2>
              <p className="mt-1 text-sm text-[#38251D]/78">{product.storagePlaceholder}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Below: Full Description & Info + Frequently Bought Together */}
      <div className="mt-14 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-[#38251D]/10 bg-white p-6 sm:p-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#38251D]">
              About This Flavour
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#38251D]/80">
              {product.fullDescription}
            </p>
          </div>

          <div className="border-t border-[#38251D]/10 pt-5">
            <h3 className="font-serif text-lg font-semibold text-[#38251D]">
              Product Information (Illustrative)
            </h3>
            <dl className="mt-3 grid gap-3 sm:grid-cols-2 text-sm">
              <div className="rounded-xl bg-[#FFF9F0] p-3">
                <dt className="text-xs text-[#38251D]/60">Flavour Profile</dt>
                <dd className="font-medium text-[#38251D]">{product.spiceLevel}</dd>
              </div>
              <div className="rounded-xl bg-[#FFF9F0] p-3">
                <dt className="text-xs text-[#38251D]/60">Available Demo Packs</dt>
                <dd className="font-medium text-[#38251D]">200g, 400g, 500g</dd>
              </div>
              <div className="rounded-xl bg-[#FFF9F0] p-3 sm:col-span-2">
                <dt className="text-xs text-[#38251D]/60">Shelf Life Note</dt>
                <dd className="font-medium text-[#38251D]">{product.shelfLifePlaceholder}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Frequently Bought Together */}
        <div className="lg:col-span-5 rounded-2xl border border-[#38251D]/10 bg-[#F0E3D2]/55 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#B95632]">
              Tea-Time Pairing
            </span>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#38251D]">
              Frequently Bought Together
            </h2>

            <div className="mt-5 space-y-3">
              <div className="flex items-center gap-3 rounded-xl bg-white p-3 border border-[#38251D]/10">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-14 w-14 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-sm font-semibold text-[#38251D] truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-[#38251D]/65">
                    {selectedWeight} • {formatINR(currentPrice)}
                  </p>
                </div>
              </div>

              <div className="text-center text-xs font-bold text-[#B95632]">+</div>

              <div className="flex items-center gap-3 rounded-xl bg-white p-3 border border-[#38251D]/10">
                <img
                  src={bundlePartner.image}
                  alt={bundlePartner.name}
                  className="h-14 w-14 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <Link
                    to={`/product/${bundlePartner.slug}`}
                    className="font-serif text-sm font-semibold text-[#38251D] hover:text-[#B95632] truncate block"
                  >
                    {bundlePartner.name}
                  </Link>
                  <p className="text-xs text-[#38251D]/65">
                    {bundlePartner.defaultWeight} •{' '}
                    {formatINR(getProductPrice(bundlePartner, bundlePartner.defaultWeight))}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-[#38251D]/10 pt-4">
            <div className="flex items-center justify-between text-sm font-semibold text-[#38251D]">
              <span>Demo Pair Total</span>
              <span>
                {formatINR(
                  currentPrice + getProductPrice(bundlePartner, bundlePartner.defaultWeight)
                )}
              </span>
            </div>
            <button
              type="button"
              onClick={handleAddBundle}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#38251D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#B95632] transition-colors"
            >
              {bundleAdded ? (
                <>
                  <Check className="h-4 w-4" /> Added Pair to Cart
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" /> Add Both to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-16">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B95632]">
              More From The Studio
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#38251D] sm:text-3xl">
              You May Also Enjoy
            </h2>
          </div>
          <Link to="/shop" className="text-sm font-semibold text-[#B95632] hover:underline">
            View All
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>

      {/* Enlarged Image Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#38251D]/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged product preview"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-[#FFF9F0] p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close zoom preview"
              className="absolute right-4 top-4 z-10 rounded-full bg-[#38251D] p-2 text-white hover:bg-[#B95632]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={activeImage}
              alt={`${product.name} enlarged`}
              className="max-h-[82vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
