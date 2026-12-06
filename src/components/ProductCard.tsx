import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Plus, ShoppingBag } from 'lucide-react';
import { ProductItem } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatINR } from '../utils/formatters';

interface ProductCardProps {
  product: ProductItem;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);
  const baseVariant = product.variants[0];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#38251D]/10 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B95632]/30 hover:shadow-lg">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-[#F0E3D2]/60">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Top badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isBestseller && (
            <span className="rounded-full bg-[#38251D]/90 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#FFF9F0]">
              Demo Bestseller
            </span>
          )}
          <span className="rounded-full bg-[#FFF9F0]/90 px-2.5 py-1 text-[11px] font-medium text-[#38251D] border border-[#38251D]/10">
            {baseVariant.weight}
          </span>
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
            wishlisted
              ? 'border-[#B95632] bg-[#B95632] text-white shadow-sm'
              : 'border-[#38251D]/10 bg-[#FFF9F0]/90 text-[#38251D] hover:bg-white hover:text-[#B95632]'
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Desktop Quick Add Hover Overlay */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 hidden translate-y-2 opacity-0 transition-all duration-300 lg:block group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => addItem(product, baseVariant.weight, 1, true)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#38251D]/95 px-4 py-2.5 text-xs font-semibold text-[#FFF9F0] shadow-lg backdrop-blur-xs hover:bg-[#B95632] transition-colors"
          >
            <Plus className="h-4 w-4" />
            Quick Add ({baseVariant.weight}) — {formatINR(baseVariant.price)}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-wider text-[#B95632]">
          <span className="truncate">{product.categoryLabel}</span>
          <span className="shrink-0 text-[#38251D]/55">{product.spiceLevel}</span>
        </div>

        <Link to={`/product/${product.slug}`} className="mt-1.5 block">
          <h3 className="font-serif text-lg font-semibold text-[#38251D] group-hover:text-[#B95632] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 text-sm text-[#38251D]/72 line-clamp-2 min-h-[2.6rem] leading-relaxed">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between border-t border-[#38251D]/10 pt-3.5">
            <div>
              <span className="font-serif text-lg font-bold text-[#38251D]">
                {formatINR(baseVariant.price)}
              </span>
              <span className="ml-1 text-xs text-[#38251D]/65">/ {baseVariant.weight}</span>
            </div>
            <span className="rounded-md bg-[#F0E3D2]/80 px-2 py-0.5 text-[10px] font-medium text-[#38251D]/75">
              Sample Price
            </span>
          </div>

          <div className="mt-3 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => addItem(product, baseVariant.weight, 1, true)}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#B95632] px-3 py-2.5 text-xs font-semibold text-white hover:bg-[#a04727] transition-colors"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
              Add to Cart
            </button>
            <Link
              to={`/product/${product.slug}`}
              className="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-[#38251D]/20 bg-[#FFF9F0] px-3 py-2.5 text-xs font-semibold text-[#38251D] hover:border-[#B95632] hover:text-[#B95632] transition-colors"
            >
              View Details
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
