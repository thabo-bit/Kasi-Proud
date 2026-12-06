import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS, ProductCategory, ProductItem } from '../data/catalog';
import ProductCard from './ProductCard';

interface CatalogSectionProps {
  savedIds: string[];
  onToggleSave: (productId: string) => void;
  onSelectProduct: (product: ProductItem) => void;
}

const CATEGORIES: ProductCategory[] = [
  'All',
  'Tees',
  'Hoodies & Crewnecks',
  'Tracksuits & Sets',
  'Headwear & Gear',
];

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export default function CatalogSection({
  savedIds,
  onToggleSave,
  onSelectProduct,
}: CatalogSectionProps) {
  const [category, setCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.shortDesc.toLowerCase().includes(query) ||
        item.fabric.toLowerCase().includes(query) ||
        item.colorways.some((c) => c.name.toLowerCase().includes(query))
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceZar - b.priceZar);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceZar - a.priceZar);
    }
    return list;
  }, [category, searchQuery, sortBy]);

  return (
    <section id="collection" className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium" style={{ color: 'var(--kp-muted)' }}>
              01. Product Catalog · South African Rand (ZAR)
            </p>
            <h2
              className="font-display text-balance mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: 'var(--kp-ink)' }}
            >
              Season Drop & Everyday Garments
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed" style={{ color: 'var(--kp-muted)' }}>
            Select any garment for full GSM fabric specifications, multi-angle photography,
            and sizing charts.
          </p>
        </div>

        {/* Filter Bar & Controls */}
        <div
          className="mt-8 flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between"
          style={{
            backgroundColor: 'var(--kp-surface)',
            border: '1px solid var(--kp-border)',
          }}
        >
          {/* Category Segmented Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className="rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--kp-accent)' : 'transparent',
                    color: active ? 'var(--kp-accent-fg)' : 'var(--kp-muted)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex-1 sm:w-64 sm:flex-none">
              <span className="sr-only">Search garments</span>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                style={{ color: 'var(--kp-subtle)' }}
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tees, fleece, colors..."
                className="h-10 w-full rounded-lg pl-9 pr-3 text-xs outline-none transition-colors"
                style={{
                  backgroundColor: 'var(--kp-elevated)',
                  color: 'var(--kp-ink)',
                  border: '1px solid var(--kp-border)',
                }}
              />
            </label>

            <div className="flex items-center gap-2">
              <SlidersHorizontal
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: 'var(--kp-muted)' }}
                aria-hidden="true"
              />
              <select
                aria-label="Sort collection"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 rounded-lg px-3 text-xs font-medium outline-none cursor-pointer"
                style={{
                  backgroundColor: 'var(--kp-elevated)',
                  color: 'var(--kp-ink)',
                  border: '1px solid var(--kp-border)',
                }}
              >
                <option value="featured">Featured Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                isSaved={savedIds.includes(product.id)}
                onToggleSave={onToggleSave}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div
            className="mt-8 flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center"
            style={{
              backgroundColor: 'var(--kp-surface)',
              border: '1px solid var(--kp-border)',
            }}
          >
            <p className="font-display text-lg font-semibold" style={{ color: 'var(--kp-ink)' }}>
              No pieces matched "{searchQuery}"
            </p>
            <p className="mt-1.5 text-sm" style={{ color: 'var(--kp-muted)' }}>
              Clear your search filter or switch back to all categories to view the full drop.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: 'var(--kp-accent)',
                color: 'var(--kp-accent-fg)',
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
