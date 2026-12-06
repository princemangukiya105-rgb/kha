import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { categories, CategorySlug } from '../data/categories';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'alpha-asc';

export const Shop: React.FC = () => {
  useDocumentMeta({
    title: 'Shop Khakhra Varieties | Shubh Live Khakhra Studio (Demo)',
    description:
      'Browse Regular, Masala, Methi, Jeera, Millet, and Special Khakhra demo varieties with category filters and sorting.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') as CategorySlug | null;
  const initialSearch = searchParams.get('search') ?? '';

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>(
    initialCat && categories.some((c) => c.id === initialCat) ? initialCat : 'all'
  );
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync URL params when navigating from Navbar/Footer/Category cards
  useEffect(() => {
    const paramCat = searchParams.get('category') as CategorySlug | null;
    const paramSearch = searchParams.get('search') ?? '';

    if (paramCat && categories.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat);
    } else if (!paramCat) {
      setSelectedCategory('all');
    }
    setSearchQuery(paramSearch);
  }, [searchParams]);

  const applyCategory = (cat: CategorySlug | 'all') => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    setSearchParams(next, { replace: true });
    setMobileFilterOpen(false);
  };

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.variants[0].price - b.variants[0].price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.variants[0].price - a.variants[0].price);
        break;
      case 'alpha-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return sorted;
  }, [selectedCategory, searchQuery, sortBy]);

  const activeCategoryName =
    selectedCategory === 'all'
      ? 'All Khakhra Varieties'
      : categories.find((c) => c.id === selectedCategory)?.name ?? 'All Varieties';

  const hasActiveFilters =
    selectedCategory !== 'all' || searchQuery.trim() !== '' || sortBy !== 'featured';

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-lg font-semibold text-[#38251D]">Categories</h2>
        <div className="mt-3 space-y-1.5">
          <button
            type="button"
            onClick={() => applyCategory('all')}
            className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#B95632] text-white'
                : 'text-[#38251D]/85 hover:bg-[#F0E3D2]/70'
            }`}
          >
            <span>All Khakhra</span>
            <span className="text-xs opacity-80">{products.length}</span>
          </button>

          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => applyCategory(cat.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#B95632] text-white'
                    : 'text-[#38251D]/85 hover:bg-[#F0E3D2]/70'
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-xs opacity-80">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full rounded-xl border border-[#38251D]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#38251D] hover:border-[#B95632] hover:text-[#B95632] transition-colors"
        >
          Clear All Filters
        </button>
      )}

      <div className="rounded-2xl border border-[#38251D]/10 bg-[#F0E3D2]/55 p-4 text-xs text-[#38251D]/80 leading-relaxed">
        <p className="font-semibold text-[#38251D]">Illustrative Demo Catalogue</p>
        <p className="mt-1">
          All pack weights (200g, 400g, 500g) and INR prices are sample values created for client
          presentation.
        </p>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Header */}
      <div className="border-b border-[#38251D]/10 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B95632]">
          Demo Storefront Catalogue
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#38251D] sm:text-4xl">
          {activeCategoryName}
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#38251D]/75">
          Explore crisp Gujarati khakhra across traditional wheat, aromatic herb, spice, and millet
          varieties. *All products and prices shown are illustrative demo content.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex w-full items-center gap-2.5 md:flex-1 md:max-w-md">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#38251D]/45"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter flavours..."
              aria-label="Search khakhra products"
              className="w-full rounded-xl border border-[#38251D]/15 bg-white py-2.5 pl-10 pr-3 text-sm text-[#38251D] placeholder:text-[#38251D]/45 focus:border-[#B95632] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#38251D]/15 bg-white px-3.5 py-2.5 text-sm font-medium text-[#38251D] lg:hidden hover:border-[#B95632]"
          >
            <Filter className="h-4 w-4 text-[#B95632]" />
            Filters
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 md:justify-end">
          <p className="text-xs font-medium text-[#38251D]/70">
            Showing <span className="font-semibold text-[#38251D]">{filteredProducts.length}</span>{' '}
            {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#38251D]/55 hidden sm:block" />
            <label htmlFor="sort-select" className="sr-only">
              Sort products
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-xl border border-[#38251D]/15 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#38251D] focus:border-[#B95632] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="alpha-asc">Alphabetical: A – Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 rounded-2xl border border-[#38251D]/10 bg-white p-5">
            <FilterPanel />
          </div>
        </aside>

        {/* Products */}
        <div className="min-w-0 lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#38251D]/12 bg-white p-10 text-center">
              <h2 className="font-serif text-xl font-semibold text-[#38251D]">
                No matching khakhra found
              </h2>
              <p className="mt-2 text-sm text-[#38251D]/70">
                Try clearing your filters or searching for another flavour.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 rounded-xl bg-[#B95632] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#a04727] transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Filter khakhra products"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-[#38251D]/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-[#FFF9F0] p-6 shadow-2xl overflow-y-auto"
            >
              <div className="mb-5 flex items-center justify-between border-b border-[#38251D]/10 pb-3">
                <span className="font-serif text-lg font-semibold text-[#38251D]">
                  Filter Catalogue
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="rounded-lg p-1.5 text-[#38251D]/70 hover:bg-[#F0E3D2]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <FilterPanel />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
