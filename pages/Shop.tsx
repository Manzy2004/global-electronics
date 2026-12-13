import React, { useMemo, useState } from 'react';
import { PRODUCTS } from '../constants';
import { Product, RequestReport } from '../types';
import BentoCard from '../components/BentoCard';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import ProductGrid from '../components/ProductGrid';
import ProductFilters, {
  DEFAULT_PRODUCT_FILTERS,
  ProductFilterState,
  countActiveFilters
} from '../components/ProductFilters';
import ProductDetailModal from '../components/ProductDetailModal';
import { Search, Sliders, X } from '../components/Icons';
import { isInverterProduct } from '../constants';

type TabType = 'home' | 'shop' | 'services' | 'checkout' | 'dashboard';

interface ShopProps {
  onAddToCart: (p: Product) => void;
  onBack: () => void;
  canBack: boolean;
  onAddRequest: (req: Omit<RequestReport, 'id' | 'timestamp'>) => void;
  onNavigate: (tab: TabType) => void;
}

const Shop: React.FC<ShopProps> = ({ onAddToCart, onBack, canBack, onAddRequest, onNavigate }) => {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<ProductFilterState>(DEFAULT_PRODUCT_FILTERS);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const brands = useMemo(
    () => Array.from(new Set(PRODUCTS.map((product) => product.brand))),
    []
  );
  const types = useMemo(
    () => Array.from(new Set(PRODUCTS.map((product) => product.type))),
    []
  );

  const activeCount = useMemo(() => countActiveFilters(filters), [filters]);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const term = search.trim().toLowerCase();
      const matchesSearch =
        term.length === 0 ||
        product.name.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term) ||
        product.type.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term);

      if (!matchesSearch) return false;
      if (filters.brand !== 'All' && product.brand !== filters.brand) return false;
      if (filters.type !== 'All' && product.type !== filters.type) return false;

      if (filters.capacity === 'up-to-12000' && product.btu > 12000) return false;
      if (filters.capacity === '12001-18000' && (product.btu <= 12000 || product.btu > 18000)) return false;
      if (filters.capacity === '18001-24000' && (product.btu <= 18000 || product.btu > 24000)) return false;
      if (filters.capacity === 'above-24000' && product.btu <= 24000) return false;

      if (filters.price === 'under-3m' && product.price >= 3000000) return false;
      if (filters.price === '3m-3.5m' && (product.price < 3000000 || product.price > 3500000)) return false;
      if (filters.price === 'over-3.5m' && product.price <= 3500000) return false;

      if (filters.inverter === 'inverter' && !isInverterProduct(product)) return false;
      if (filters.inverter === 'non-inverter' && isInverterProduct(product)) return false;

      if (filters.availability === 'in-stock' && product.stock <= 0) return false;

      return true;
    });
  }, [filters, search]);

  const featureFirst = filtered.length > 0;

  return (
    <div className="bg-page">
      <section className="section-sm">
        <div className="shell">
          <Reveal>
            <BentoCard tone="dark" className="tech-dark relative overflow-hidden">
              <div className="red-glow -right-24 -top-28 h-80 w-80" />
              <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="card-pad">
                  <p className="eyebrow eyebrow-on-dark">Catalogue</p>
                  <h1 className="display display-lg mt-5 text-white">
                    Find your ideal
                    <span className="block text-white/65">cooling solution.</span>
                  </h1>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-white/55">
                    Explore McCOY air conditioning systems for homes, offices, and commercial
                    spaces. Request a quote with verified product details — no direct checkout.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <button type="button" onClick={() => onNavigate('services')} className="btn btn-on-dark">
                      Book installation or service
                    </button>
                    {canBack ? (
                      <button type="button" onClick={onBack} className="btn btn-ghost text-white/70 hover:text-white">
                        Back
                      </button>
                    ) : null}
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <BentoCard tone="charcoal" className="h-full">
                    <div className="card-pad flex h-full flex-col justify-between">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">
                          Search the catalogue
                        </p>
                        <div className="relative mt-3">
                          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
                          <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search by model, brand, type..."
                            className="field bg-white/[0.02] border-white/12 text-white placeholder:text-white/35"
                          />
                        </div>
                      </div>
                      <div className="mt-6 flex items-center justify-between text-[11px] text-white/45">
                        <span>
                          Showing {filtered.length} of {PRODUCTS.length} systems
                        </span>
                        <span>Price on request / quotation</span>
                      </div>
                    </div>
                  </BentoCard>
                </div>
              </div>
            </BentoCard>
          </Reveal>
        </div>
      </section>

      <section className="section pt-0">
        <div className="shell">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[11px] text-muted">
              Use filters to narrow by brand, capacity, inverter, and availability.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="btn btn-outline btn-sm lg:hidden"
              >
                <Sliders className="h-4 w-4" />
                Filters
                {activeCount > 0 ? <span className="text-brand">({activeCount})</span> : null}
              </button>
              {activeCount > 0 ? (
                <button
                  type="button"
                  onClick={() => setFilters(DEFAULT_PRODUCT_FILTERS)}
                  className="btn btn-ghost btn-sm"
                >
                  <X className="h-3.5 w-3.5" />
                  Reset
                </button>
              ) : null}
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
            <aside className="hidden lg:block">
              <ProductFilters
                filters={filters}
                onChange={(patch) => setFilters((current) => ({ ...current, ...patch }))}
                onReset={() => setFilters(DEFAULT_PRODUCT_FILTERS)}
                brands={brands}
                types={types}
                activeCount={activeCount}
              />
            </aside>

            <div>
              {filtered.length === 0 ? (
                <BentoCard className="p-10 text-center sm:p-14">
                  <p className="font-display text-2xl font-bold tracking-[-0.04em] text-body">
                    No systems match your filters.
                  </p>
                  <p className="mt-2 text-sm muted">
                    Adjust search or reset filters to see available McCOY units.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      setFilters(DEFAULT_PRODUCT_FILTERS);
                    }}
                    className="btn btn-dark mt-5"
                  >
                    Reset filters
                  </button>
                </BentoCard>
              ) : (
                <Reveal>
                  <ProductGrid
                    products={filtered}
                    onView={(product) => setSelectedProduct(product)}
                    onAddToCart={onAddToCart}
                    featureFirst={featureFirst}
                  />
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </section>

      {mobileFiltersOpen ? (
        <div className="fixed inset-0 z-[95] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-[rgba(6,6,8,0.72)]"
            aria-label="Close filters"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-2xl bg-[var(--surface)]">
            <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand">Filters</p>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="btn btn-ghost btn-icon btn-sm"
                aria-label="Close filters"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4">
              <ProductFilters
                filters={filters}
                onChange={(patch) => setFilters((current) => ({ ...current, ...patch }))}
                onReset={() => setFilters(DEFAULT_PRODUCT_FILTERS)}
                brands={brands}
                types={types}
                activeCount={activeCount}
              />
            </div>
            <div className="border-t border-hairline px-5 py-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="btn btn-primary w-full"
              >
                View {filtered.length} results
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {selectedProduct ? (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={onAddToCart}
          onAddRequest={onAddRequest}
        />
      ) : null}
    </div>
  );
};

export default Shop;
